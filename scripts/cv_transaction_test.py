#!/usr/bin/env python3
"""Small filesystem-only release tests. All fixtures are retained."""
import importlib.util
import contextlib
import io
import os
from pathlib import Path
import sys
import tempfile
import textwrap
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.dont_write_bytecode = True
sys_path = Path(__file__).resolve().with_name('cv_transaction.py')
spec = importlib.util.spec_from_file_location('cv_transaction_under_test', sys_path)
tx = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tx)


class MediaPublicationTests(unittest.TestCase):
    def setUp(self):
        base = os.environ.get('CV_TRANSACTION_TEST_ROOT')
        self.root = Path(tempfile.mkdtemp(prefix='cv-transaction-test-', dir=base))
        self.src, self.live, self.saved = (self.root / n for n in ('src', 'live', 'saved'))
        for p in (self.src, self.live, self.saved):
            p.mkdir()
        (self.src / 'asset').write_bytes(b'candidate bytes')
        self.cm = tx.regular_media(self.src)

    def test_staging_root_mode_survives_production_umask(self):
        source = self.root / 'source-dist'
        stage = self.root / 'stage-dist'
        source.mkdir()
        source.chmod(0o750)
        original_umask = os.umask(0o077)
        try:
            tx.make_stage_root(source, stage)
        finally:
            os.umask(original_umask)
        self.assertEqual(stage.stat().st_mode & 0o777, 0o750)
        self.assertEqual(tx.manifest(source), tx.manifest(stage))

    def test_new_live_file_does_not_share_retained_snapshot(self):
        tx.add_media(self.src, self.live, self.cm, self.saved)
        snapshot = self.saved / 'retained/asset'
        published = self.saved / 'publish-inode/asset'
        active = self.live / 'asset'
        self.assertEqual(snapshot.read_bytes(), b'candidate bytes')
        self.assertEqual(active.read_bytes(), b'candidate bytes')
        self.assertNotEqual((snapshot.stat().st_dev, snapshot.stat().st_ino),
                            (active.stat().st_dev, active.stat().st_ino))
        self.assertEqual(snapshot.stat().st_nlink, 1)
        self.assertEqual(published.stat().st_ino, active.stat().st_ino)
        active.write_bytes(b'live edit')
        self.assertEqual(snapshot.read_bytes(), b'candidate bytes')
        self.assertEqual((self.src / 'asset').read_bytes(), b'candidate bytes')

    def test_identical_existing_media_is_not_replaced(self):
        existing = self.live / 'asset'
        existing.write_bytes(b'candidate bytes')
        inode = existing.stat().st_ino
        tx.check_media(self.src, self.live, Path('public/uploads'))
        tx.add_media(self.src, self.live, self.cm, self.saved)
        self.assertEqual(existing.stat().st_ino, inode)
        self.assertEqual(existing.read_bytes(), b'candidate bytes')

    def test_changed_existing_media_blocks_and_is_not_overwritten(self):
        existing = self.live / 'asset'
        existing.write_bytes(b'creator bytes')
        inode = existing.stat().st_ino
        with self.assertRaisesRegex(tx.Failure, 'MEDIA_COLLISION'):
            tx.check_media(self.src, self.live, Path('public/uploads'))
        self.assertEqual(existing.stat().st_ino, inode)
        self.assertEqual(existing.read_bytes(), b'creator bytes')

    def test_concurrent_creation_blocks_without_overwrite(self):
        def another_writer(_source, dest, **_kwargs):
            Path(dest).write_bytes(b'concurrent creator bytes')
            raise FileExistsError()
        with patch.object(tx.os, 'link', side_effect=another_writer):
            with self.assertRaisesRegex(tx.Failure, 'MEDIA_CONCURRENT_CREATE'):
                tx.add_media(self.src, self.live, self.cm, self.saved)
        self.assertEqual((self.live / 'asset').read_bytes(), b'concurrent creator bytes')
        self.assertEqual((self.saved / 'retained/asset').read_bytes(), b'candidate bytes')


class DependencyManifestTests(unittest.TestCase):
    def setUp(self):
        base = os.environ.get('CV_TRANSACTION_TEST_ROOT')
        self.temp = tempfile.TemporaryDirectory(prefix='cv-dependency-test-', dir=base)
        self.addCleanup(self.temp.cleanup)
        self.parent = Path(self.temp.name)
        self.root = self.parent / 'deps'
        self.root.mkdir()

    def test_dangling_inside_is_accepted(self):
        (self.root / 'tool').symlink_to('missing/tool')
        self.assertEqual(tx.manifest(self.root, internal_links=True)['tool']['type'], 'symlink')

    def test_existing_inside_is_accepted(self):
        (self.root / 'target').write_bytes(b'fixture')
        (self.root / 'tool').symlink_to('target')
        self.assertEqual(tx.manifest(self.root, internal_links=True)['tool']['type'], 'symlink')

    def test_dangling_outside_is_rejected(self):
        (self.root / 'tool').symlink_to('../missing-target')
        with self.assertRaisesRegex(tx.Failure, 'DEPENDENCY_LINK_ESCAPES'):
            tx.manifest(self.root, internal_links=True)

    def test_existing_outside_is_rejected(self):
        (self.parent / 'outside').write_bytes(b'fixture')
        (self.root / 'tool').symlink_to('../outside')
        with self.assertRaisesRegex(tx.Failure, 'DEPENDENCY_LINK_ESCAPES'):
            tx.manifest(self.root, internal_links=True)

    def test_absolute_is_rejected(self):
        (self.root / 'target').write_bytes(b'fixture')
        (self.root / 'tool').symlink_to(str(self.root / 'target'))
        with self.assertRaisesRegex(tx.Failure, 'DEPENDENCY_LINK_ESCAPES'):
            tx.manifest(self.root, internal_links=True)


class RunnerCapacityTests(unittest.TestCase):
    def check(self, available, inodes):
        workflow = Path(__file__).resolve().parents[1] / '.github/workflows/deploy.yml'
        text = workflow.read_text()
        code = text.split("/usr/bin/python3 -I - <<'PY'\n", 1)[1].split('          PY\n', 1)[0]
        st = SimpleNamespace(f_bavail=available, f_frsize=1, f_bsize=1, f_favail=inodes)
        with patch.object(os, 'statvfs', return_value=st), patch.dict(os.environ, {'GITHUB_WORKSPACE': '/synthetic'}), contextlib.redirect_stdout(io.StringIO()):
            exec(compile(textwrap.dedent(code), '<workflow-capacity-test>', 'exec'), {})

    def test_minimum_bytes_and_inodes_pass_at_boundary(self):
        self.check(6575329280 + 536870912, 200000)

    def test_below_minimum_bytes_or_inodes_stops(self):
        with self.assertRaisesRegex(SystemExit, 'RUNNER_BUILD_CAPACITY_INSUFFICIENT'):
            self.check(6575329280 + 536870912 - 1, 200000)
        with self.assertRaisesRegex(SystemExit, 'RUNNER_BUILD_CAPACITY_INSUFFICIENT'):
            self.check(6575329280 + 536870912, 199999)


if __name__ == '__main__':
    unittest.main(verbosity=2)
