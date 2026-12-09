#!/usr/bin/env python3
import hashlib
import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile
import textwrap
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('hosted', Path(__file__).with_name('cv_hosted_artifact.py'))
hosted = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hosted)
tx_spec = importlib.util.spec_from_file_location('hosted_tx', Path(__file__).with_name('cv_transaction.py'))
tx = importlib.util.module_from_spec(tx_spec)
tx_spec.loader.exec_module(tx)
sparse_spec = importlib.util.spec_from_file_location('sparse', Path(__file__).with_name('cv_sparse_checkout.py'))
sparse = importlib.util.module_from_spec(sparse_spec)
sparse_spec.loader.exec_module(sparse)


class DependencyLinkPolicyTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='cv-link-policy-test-')
        self.addCleanup(self.tmp.cleanup)
        self.deps = Path(self.tmp.name) / 'node_modules'
        self.deps.mkdir()

    def check_both(self, link, expected):
        self.assertEqual(hosted.dependency_link_error(self.deps, link), expected)
        self.assertEqual(tx.dependency_link_error(self.deps, link), expected)

    def test_contained_existing_and_missing_targets_and_chains(self):
        (self.deps / 'inside').mkdir()
        (self.deps / 'inside/file').write_text('file')
        (self.deps / 'existing').symlink_to('inside/file')
        (self.deps / 'missing').symlink_to('inside/no/such/file')
        (self.deps / 'chain').symlink_to('missing')
        (self.deps / 'inside/relative').symlink_to('../missing')
        for name in ('existing', 'missing', 'chain', 'inside/relative'):
            with self.subTest(name=name): self.check_both(self.deps / name, None)
        m = tx.manifest(self.deps, internal_links=True)
        self.assertEqual(m['missing']['target'], 'inside/no/such/file')
        self.assertEqual(m['chain']['target'], 'missing')
        (self.deps / 'inside/no/such').mkdir(parents=True)
        (self.deps / 'inside/no/such/file').write_text('now present')
        self.assertNotEqual(tx.manifest(self.deps, internal_links=True), m)

    def test_absolute_lexical_and_resolved_escapes_are_rejected(self):
        (self.deps / 'inner').mkdir()
        (self.deps / 'absolute').symlink_to(self.deps / 'missing')
        (self.deps / 'lexical').symlink_to('../outside/missing')
        (self.deps / 'portal').symlink_to('../outside')
        (self.deps / 'indirect').symlink_to('portal/missing')
        # Lexical normalization alone would hide this escape and re-entry.
        (self.deps / 'reentry').symlink_to('portal/../node_modules/missing')
        for name in ('absolute', 'lexical', 'portal', 'indirect', 'reentry'):
            with self.subTest(name=name): self.check_both(self.deps / name, 'escape')
        with self.assertRaisesRegex(tx.Failure, 'DEPENDENCY_LINK_ESCAPES'):
            tx.manifest(self.deps, internal_links=True)

    def test_loops_and_loops_hidden_after_missing_components_fail_closed(self):
        (self.deps / 'self').symlink_to('self')
        (self.deps / 'a').symlink_to('b')
        (self.deps / 'b').symlink_to('a')
        (self.deps / 'hidden').symlink_to('missing/../a')
        for name in ('self', 'a', 'b', 'hidden'):
            with self.subTest(name=name): self.check_both(self.deps / name, 'invalid')
        with self.assertRaisesRegex(tx.Failure, 'DEPENDENCY_LINK_INVALID'):
            tx.manifest(self.deps, internal_links=True)

    def test_forty_links_allowed_but_forty_one_are_rejected(self):
        for i in range(41):
            (self.deps / ('l%d' % i)).symlink_to('l%d' % (i + 1) if i < 40 else 'missing')
        self.check_both(self.deps / 'l1', None)
        self.check_both(self.deps / 'l0', 'invalid')

    def test_inspection_errors_and_non_directory_parent_fail_closed(self):
        (self.deps / 'link').symlink_to('denied/file')
        original = Path.lstat
        def deny(path, *args, **kwargs):
            if path == self.deps / 'denied': raise PermissionError('test')
            return original(path, *args, **kwargs)
        with patch.object(Path, 'lstat', deny): self.check_both(self.deps / 'link', 'invalid')
        (self.deps / 'denied').write_text('not a directory')
        self.check_both(self.deps / 'link', 'invalid')


class HostedArtifactTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='cv-hosted-artifact-test-')
        self.root = Path(self.tmp.name)
        self.ws = self.root / 'workspace'
        self.ws.mkdir(mode=0o700)
        (self.ws / 'package.json').write_bytes(b'package')
        (self.ws / 'pnpm-lock.yaml').write_bytes(b'lock')
        self.env = {'GITHUB_SHA': 'a' * 40, 'GITHUB_RUN_ID': '123', 'GITHUB_RUN_ATTEMPT': '1', 'SPARSE_MODE': 'include'}
        self.metadata = {'commit': 'a' * 40, 'run_id': '123', 'run_attempt': '1',
                         'ref': 'refs/heads/main', 'platform': 'linux', 'arch': 'x64', 'node': 'v20.20.0',
                         'package_sha256': hashlib.sha256(b'package').hexdigest(),
                         'lock_sha256': hashlib.sha256(b'lock').hexdigest(),
                         'video_mode': 'include', 'omitted_videos': []}
        self.archive = self.root / 'artifact.tar.gz'

    def tearDown(self):
        self.tmp.cleanup()

    def make(self, additions=(), metadata=None):
        with tarfile.open(self.archive, 'w:gz') as tf:
            def add(name, kind='file', data=b'', link=''):
                item = tarfile.TarInfo(name)
                item.mode = 0o755 if kind == 'dir' else 0o644
                if kind == 'dir': item.type = tarfile.DIRTYPE
                elif kind == 'link': item.type = tarfile.SYMTYPE; item.linkname = link
                elif kind == 'hard': item.type = tarfile.LNKTYPE; item.linkname = link
                else: item.size = len(data)
                tf.addfile(item, io.BytesIO(data) if item.isfile() else None)
            add('dist', 'dir'); add('dist/public', 'dir')
            add('dist/public/release.json', data=b'{}')
            add('build-metadata.json', data=json.dumps(metadata or self.metadata).encode())
            for args in additions: add(*args)
        return hashlib.sha256(self.archive.read_bytes()).hexdigest()

    def run_extract(self, digest):
        hosted.extract(self.archive, self.ws, digest, self.env)

    def test_roundtrip_dist_only(self):
        self.run_extract(self.make())
        self.assertEqual((self.ws / 'dist/public/release.json').read_bytes(), b'{}')
        self.assertFalse((self.ws / 'node_modules').exists())
        self.assertFalse((self.ws / 'build-metadata.json').exists())
        self.assertEqual(json.loads((self.ws / 'dist/.hosted-build-metadata.json').read_text()), self.metadata)

    def test_real_gnu_tar_roundtrip(self):
        source = self.root / 'source'; (source / 'dist/public').mkdir(parents=True)
        (source / 'dist/public/release.json').write_bytes(b'{}')
        (source / 'build-metadata.json').write_text(json.dumps(self.metadata))
        subprocess.run(['tar', '--hard-dereference', '--format=pax', '-czf', str(self.archive),
                        '-C', str(source), 'dist', 'build-metadata.json'], check=True)
        self.run_extract(hashlib.sha256(self.archive.read_bytes()).hexdigest())
        self.assertEqual((self.ws / 'dist/public/release.json').read_bytes(), b'{}')

    def test_real_tar_exclusion_and_include_fallback_with_exact_metadata(self):
        src=self.root/'source'; (src/'dist/public/videos/sub').mkdir(parents=True)
        (src/'dist/public/videos/sub/a.mp4').write_bytes(b'video bytes')
        (src/'dist/public/other').write_bytes(b'other public data')
        (src/'dist/public/uploads').mkdir(); (src/'dist/public/uploads/baseline').write_bytes(b'baseline upload')
        m=src/'build-metadata.json'; base=dict(self.metadata); base.pop('video_mode'); base.pop('omitted_videos')
        for mode in ('exclude','include'):
            m.write_text(json.dumps(base)); hosted.write_video_contract(mode,m,src/'dist')
            args=['tar','--hard-dereference','--format=pax']
            if mode=='exclude': args+=['--anchored','--no-wildcards','--exclude=dist/public/videos']
            args+=['-czf',str(self.archive),'-C',str(src),'dist','build-metadata.json']
            subprocess.run(args,check=True)
            hosted.check_video_contract(m,src/'dist')
            with tarfile.open(self.archive) as tf:
                names=tf.getnames(); self.assertIn('dist/public/uploads/baseline',names)
                self.assertEqual('dist/public/videos/sub/a.mp4' in names,mode=='include')
            self.env['SPARSE_MODE']=mode
            ws=self.root/('ws-'+mode); ws.mkdir(); (ws/'package.json').write_bytes(b'package'); (ws/'pnpm-lock.yaml').write_bytes(b'lock')
            hosted.extract(self.archive,ws,hashlib.sha256(self.archive.read_bytes()).hexdigest(),self.env)
            self.assertEqual((ws/'dist/.hosted-build-metadata.json').read_bytes(),m.read_bytes())
            self.assertEqual((ws/'dist/public/videos/sub/a.mp4').exists(),mode=='include')

    def test_omission_tampering_invalid_paths_and_inconsistent_mode_fail(self):
        entries=[{'path':'.','type':'dir'},{'path':'a.mp4','type':'file','size':1,'sha256':hashlib.sha256(b'a').hexdigest()}]
        meta=dict(self.metadata,video_mode='exclude',omitted_videos=entries)
        self.env['SPARSE_MODE']='exclude'; good=self.make(metadata=meta)
        with self.assertRaisesRegex(ValueError,'HASH_MISMATCH'): self.run_extract('0'*64)
        self.env['SPARSE_MODE']='include'
        with self.assertRaisesRegex(ValueError,'MODE_MISMATCH'): self.run_extract(good)
        self.env['SPARSE_MODE']='exclude'
        with self.assertRaisesRegex(ValueError,'PRESENT_IN_ARCHIVE'):
            self.run_extract(self.make([('dist/public/videos','dir',b'','')],metadata=meta))
        for path in ('../a','/absolute','x/../a','x\\a'):
            bad=dict(meta,omitted_videos=[entries[0],dict(entries[1],path=path)])
            with self.subTest(path=path):
                with self.assertRaisesRegex(ValueError,'CONTRACT_INVALID'): self.run_extract(self.make(metadata=bad))
        with self.assertRaisesRegex(ValueError,'METADATA_DESTINATION_EXISTS'):
            self.run_extract(self.make([('dist/.hosted-build-metadata.json','file',b'fake','')],metadata=meta))

    def test_build_inventory_detects_changes_and_symlinks(self):
        root=self.root/'dist/public/videos'; root.mkdir(parents=True); f=root/'x.mp4'; f.write_bytes(b'x')
        meta=self.root/'metadata.json'; meta.write_text('{}')
        hosted.write_video_contract('exclude',meta,self.root/'dist')
        hosted.check_video_contract(meta,self.root/'dist'); f.write_bytes(b'y')
        with self.assertRaisesRegex(ValueError,'BUILT_VIDEO_CHANGED'): hosted.check_video_contract(meta,self.root/'dist')
        f.unlink(); f.symlink_to('/etc/passwd')
        with self.assertRaisesRegex(ValueError,'BUILT_VIDEO_INVALID'): hosted.video_inventory(self.root/'dist')

    def test_hash_identity_manifest_and_size_mismatch(self):
        self.make()
        with self.assertRaisesRegex(ValueError, 'HASH_MISMATCH'): self.run_extract('0' * 64)
        for key, val in [('run_attempt', '2'), ('commit', 'b' * 40), ('lock_sha256', 'f' * 64), ('package_sha256', 'f' * 64)]:
            with self.subTest(key=key):
                with self.assertRaises(ValueError): self.run_extract(self.make(metadata=dict(self.metadata, **{key: val})))
                self.assertFalse((self.ws / 'dist').exists())

    def test_reject_traversal_links_dependency_tree_and_duplicates(self):
        attacks = [('../escape', 'file', b'bad', ''), ('/absolute', 'file', b'bad', ''),
                   ('dist/evil', 'link', b'', '../outside'), ('dist/evil', 'hard', b'', 'dist/public/release.json'),
                   ('node_modules', 'dir', b'', ''), ('dist/public/release.json', 'file', b'x', ''),
                   ('dist/missing/child', 'file', b'x', '')]
        for entry in attacks:
            with self.subTest(entry=entry):
                with self.assertRaises(ValueError): self.run_extract(self.make([entry]))
                self.assertFalse((self.ws / 'dist').exists())

    def test_existing_destination_and_insufficient_extraction_capacity(self):
        digest = self.make(); fake = SimpleNamespace(f_frsize=4096, f_bsize=4096, f_bavail=1, f_favail=1)
        with patch.object(hosted.os, 'statvfs', return_value=fake):
            with self.assertRaisesRegex(ValueError, 'CAPACITY_INSUFFICIENT'): self.run_extract(digest)
        self.assertFalse((self.ws / 'dist').exists())
        (self.ws / 'node_modules').symlink_to('/not/present')
        with self.assertRaisesRegex(ValueError, 'DESTINATION_EXISTS'): self.run_extract(digest)

    def test_entry_limit_stops_during_scan_before_extraction(self):
        digest = self.make([('dist/extra', 'file', b'x', '')])
        with patch.object(hosted, 'MAX_ENTRIES', 4):
            with self.assertRaisesRegex(ValueError, 'TOO_MANY_ENTRIES'): self.run_extract(digest)
        self.assertFalse((self.ws / 'dist').exists())

    @unittest.skipUnless(os.geteuid() == 0, 'root required for private-runtime fixture')
    def test_private_copy_rejects_wrong_hash_and_size_and_never_reads_env(self):
        digest = self.make(); self.env['ARCHIVE_BYTES'] = str(self.archive.stat().st_size)
        with self.assertRaisesRegex(ValueError, 'HASH_MISMATCH'):
            hosted.prepare(self.archive, self.ws, '0' * 64, self.env)
        self.assertFalse((self.ws / 'dist').exists())
        (self.root / 'workspace.artifact.tar.gz').unlink()
        self.env['ARCHIVE_BYTES'] = '1'
        with self.assertRaisesRegex(ValueError, 'ARCHIVE_FILE_INVALID'):
            hosted.prepare(self.archive, self.ws, digest, self.env)
        self.env['ARCHIVE_BYTES'] = str(self.archive.stat().st_size)
        hosted.prepare(self.archive, self.ws, digest, self.env)
        self.assertFalse((self.root / 'workspace.artifact.tar.gz').exists())


@unittest.skipUnless(os.geteuid() == 0, 'root required for protected-runtime fixture')
class RuntimeBindingTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='cv-runtime-test-')
        self.root = Path(self.tmp.name); self.app = self.root / 'app'; self.ws = self.root / 'workspace'
        self.app.mkdir(); self.ws.mkdir(mode=0o700)
        for p in (self.app, self.ws):
            (p / 'package.json').write_text('{"type":"module"}\n')
            (p / 'pnpm-lock.yaml').write_text('lock\n')
        self.deps = self.app / 'node_modules'; self.deps.mkdir()
        target = self.deps / '.pnpm/probe/node_modules/probe'; target.mkdir(parents=True)
        (target / 'package.json').write_text('{"type":"module","exports":"./index.mjs"}')
        (target / 'index.mjs').write_text('export default "expected-runtime";\n')
        (self.deps / 'probe').symlink_to('.pnpm/probe/node_modules/probe')

    def tearDown(self): self.tmp.cleanup()

    def test_exact_private_link_and_esm_resolution_from_workspace_and_control(self):
        hosted.check_runtime(self.ws, self.app)
        self.assertEqual(os.readlink(self.ws / 'node_modules'), str(self.deps))
        (self.ws / 'dist').mkdir(); (self.app / '.control').mkdir()
        script = 'import value from "probe"; console.log(value);\n'
        for parent in (self.ws / 'dist', self.app / '.control'):
            f = parent / 'controller.mjs'; f.write_text(script)
            result = subprocess.run([os.environ['CV_TEST_NODE'], str(f)], capture_output=True, text=True, check=True)
            self.assertEqual(result.stdout.strip(), 'expected-runtime')
        # The ordinary unprivileged runner cannot traverse the root-private workspace.
        result = subprocess.run(['sudo', '-n', '-u', 'nobody', '/usr/bin/test', '-r', str(self.ws / 'dist/controller.mjs')], capture_output=True)
        self.assertNotEqual(result.returncode, 0)
        with self.assertRaisesRegex(ValueError, 'DESTINATION_EXISTS'): hosted.check_runtime(self.ws, self.app)

    def test_contained_dangling_links_bind_and_manifest_consistently(self):
        (self.deps / 'dangling').symlink_to('.pnpm/missing/node_modules/optional')
        (self.deps / 'dangling-chain').symlink_to('dangling')
        before = tx.manifest(self.deps, internal_links=True)
        hosted.check_runtime(self.ws, self.app)
        self.assertEqual(tx.manifest(self.deps, internal_links=True), before)
        self.assertEqual((self.ws / 'node_modules').resolve(), self.deps)

    def test_mismatch_escape_loop_and_writable_tree_fail_before_binding(self):
        (self.ws / 'package.json').write_text('{"type":"module"}  \n')
        with self.assertRaisesRegex(ValueError, 'MANIFEST_MISMATCH'): hosted.check_runtime(self.ws, self.app)
        (self.ws / 'package.json').write_bytes((self.app / 'package.json').read_bytes())
        (self.ws / 'pnpm-lock.yaml').write_text('other')
        with self.assertRaisesRegex(ValueError, 'MANIFEST_MISMATCH'): hosted.check_runtime(self.ws, self.app)
        (self.ws / 'pnpm-lock.yaml').write_bytes((self.app / 'pnpm-lock.yaml').read_bytes())
        (self.deps / 'loop').symlink_to('loop')
        with self.assertRaisesRegex(ValueError, 'LINK_INVALID'): hosted.check_runtime(self.ws, self.app)
        (self.deps / 'loop').unlink()
        (self.deps / 'escape').symlink_to('../../outside')
        with self.assertRaisesRegex(ValueError, 'LINK_ESCAPE'): hosted.check_runtime(self.ws, self.app)
        (self.deps / 'escape').unlink()
        (self.deps / '.pnpm/probe/node_modules/probe/index.mjs').chmod(0o666)
        with self.assertRaisesRegex(ValueError, 'UNPROTECTED'): hosted.check_runtime(self.ws, self.app)
        self.assertFalse(os.path.lexists(self.ws / 'node_modules'))

    def test_unreadable_subtree_fails_before_binding(self):
        original = os.scandir
        def deny(directory):
            if Path(directory) == self.deps / '.pnpm': raise PermissionError('test')
            return original(directory)
        with patch.object(os, 'scandir', side_effect=deny):
            with self.assertRaisesRegex(ValueError, 'DEPENDENCY_WALK_FAILED'):
                hosted.check_runtime(self.ws, self.app)
        self.assertFalse(os.path.lexists(self.ws / 'node_modules'))


class WorkflowArchitectureTests(unittest.TestCase):
    def test_hosted_build_and_guarded_same_run_handoff(self):
        root = Path(__file__).resolve().parents[1]
        workflow = (root / '.github/workflows/deploy.yml').read_text()
        build, deploy = workflow.split('\n  deploy:\n', 1)
        self.assertIn('runs-on: ubuntu-24.04', build)
        self.assertIn('needs: build', deploy)
        self.assertIn('runs-on: [self-hosted, linux, creatorvault-production]', deploy)
        for command in ('pnpm install --frozen-lockfile', 'pnpm test:security', 'pnpm build:server', 'pnpm build:client',
                        'run-consolidation-regressions.sh', 'run-body-cinema-phase-a-tests.sh'):
            self.assertIn(command, build); self.assertNotIn(command, deploy)
        self.assertIn('dist -C "$dir" build-metadata.json', build)
        self.assertNotIn('dist node_modules -C', build)
        self.assertIn('artifact-ids: ${{ needs.build.outputs.artifact_id }}', deploy)
        self.assertIn('EXPECTED_SHA256: ${{ needs.build.outputs.sha256 }}', deploy)
        self.assertIn('retention-days: 1', build); self.assertIn('overwrite: false', build)
        self.assertIn("compgen -A variable | sed -n '/^VITE_/p'", build)
        self.assertIn('.env.production.local', build)
        self.assertNotIn('${{ secrets.', workflow)
        self.assertIn('HOSTED_CHECKOUT_CAPACITY', deploy); self.assertIn('HOSTED_DOWNLOAD_CAPACITY', deploy)
        self.assertNotIn('minimum = 6575329280 + 536870912', deploy)
        self.assertIn('renameat2', deploy); self.assertIn('--bind "$protected"', deploy)
        self.assertIn('bash "$CREATORVAULT_RELEASE_WORKSPACE/deploy_work_to_prod.sh"', deploy)
        self.assertNotIn('continue-on-error', workflow)
        self.assertLess(deploy.index('--bind "$protected"'), deploy.index('Seal verified candidate metadata'))
        self.assertLess(deploy.index('Recheck main tip just before controller'), deploy.index('Verify existing approved additive schema'))
        diagnostics = deploy.split('- name: Read-only VPS release filesystem diagnostics', 1)[1].split('\n      - name:', 1)[0]
        self.assertIn("'/usr/bin/node'", diagnostics)
        self.assertIn("PATH='/usr/bin:/bin'", diagnostics)
        self.assertIn('/usr/bin/node --input-type=module', diagnostics)
        self.assertLess(diagnostics.index('HOSTED_NODE_PATH_UNPROTECTED'), diagnostics.index('/usr/bin/node --input-type=module'))

    def test_capacity_boundaries_and_mount_mismatch(self):
        workflow = (Path(__file__).resolve().parents[1] / '.github/workflows/deploy.yml').read_text().split('\n  deploy:\n', 1)[1]
        def block(step):
            piece = workflow.split('- name: ' + step, 1)[1].split('\n      - name:', 1)[0]
            return textwrap.dedent(piece.split("/usr/bin/python3 -I - <<'PY'\n", 1)[1].split('          PY\n', 1)[0])
        env = {'GITHUB_WORKSPACE': '/work', 'RUNNER_TEMP': '/tmp', 'CHECKOUT_BYTES':'1000', 'CHECKOUT_INODES':'100', 'ARCHIVE_BYTES':'1000'}
        def execute(code, available, inodes, mismatch=False):
            v=SimpleNamespace(f_frsize=1, f_bsize=1, f_bavail=available, f_favail=inodes)
            with patch.object(os, 'statvfs', return_value=v), patch.object(os, 'stat', side_effect=lambda p: SimpleNamespace(st_dev=2 if mismatch and p == '/root' else 1)), patch.dict(os.environ,env), patch('sys.stdout',new_callable=io.StringIO):
                exec(compile(code, '<capacity-test>', 'exec'), {})
        checkout=block('Gate checkout capacity on measured hosted checkout')
        floor=2*1000+2*100+3*1000+128*1024*1024+hosted.HEADROOM_BYTES
        execute(checkout,floor,10200)
        with self.assertRaisesRegex(SystemExit,'CHECKOUT_CAPACITY'): execute(checkout,floor-1,10200)
        with self.assertRaisesRegex(SystemExit,'CHECKOUT_CAPACITY'): execute(checkout,floor,10199)
        with self.assertRaisesRegex(SystemExit,'FILESYSTEM_LAYOUT'): execute(checkout,floor,10200,True)
        download=block('Check artifact download destination')
        floor=3*1000+64*1024*1024+hosted.HEADROOM_BYTES
        execute(download,floor,10016)
        with self.assertRaisesRegex(SystemExit,'DOWNLOAD_CAPACITY'): execute(download,floor-1,10016)
        with self.assertRaisesRegex(SystemExit,'DOWNLOAD_CAPACITY'): execute(download,floor,10015)


class SparseCheckoutTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='cv-sparse-test-')
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / 'repo'
        self.root.mkdir()
        self.run_git('init', '-q', '-b', 'main')
        self.run_git('config', 'user.name', 'Test')
        self.run_git('config', 'user.email', 'test@example.invalid')
        self.video = self.root / 'client/public/videos/a.mp4'
        self.video.parent.mkdir(parents=True)
        self.video.write_bytes(b'old large video data 0123456789')
        (self.root / 'README.md').write_text('base\n')
        self.anchor = self.commit('base')

    def run_git(self, *args):
        return subprocess.run(['git', '-C', str(self.root), *args], check=True,
                              stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout.decode().strip()

    def commit(self, message):
        self.run_git('add', '-A')
        self.run_git('commit', '-qm', message)
        return self.run_git('rev-parse', 'HEAD')

    def test_unchanged_video_excluded_and_changed_then_reverted_included(self):
        (self.root / 'README.md').write_text('next\n'); self.commit('normal')
        self.assertEqual(sparse.video_mode(self.root, self.anchor), 'exclude')
        self.video.write_bytes(b'changed'); self.commit('video change')
        self.video.write_bytes(b'old large video data 0123456789'); self.commit('video revert')
        self.assertEqual(sparse.video_mode(self.root, self.anchor), 'include')
        self.assertEqual(self.run_git('diff', '--name-only', self.anchor, 'HEAD', '--', sparse.VIDEOS), '')

    def test_discarded_side_branch_video_change_is_included(self):
        self.run_git('checkout', '-qb', 'side')
        self.video.write_bytes(b'side'); self.commit('side video')
        self.run_git('checkout', '-q', 'main')
        (self.root / 'README.md').write_text('main\n'); self.commit('main')
        self.run_git('merge', '-q', '--no-ff', '-s', 'ours', 'side', '-m', 'discard side')
        self.assertEqual(self.run_git('diff', '--name-only', self.anchor, 'HEAD', '--', sparse.VIDEOS), '')
        self.assertEqual(sparse.video_mode(self.root, self.anchor), 'include')

    def test_video_rename_out_is_included(self):
        self.run_git('mv', 'client/public/videos/a.mp4', 'moved.mp4')
        self.commit('rename')
        self.assertEqual(sparse.video_mode(self.root, self.anchor), 'include')

    def test_unrelated_anchor_and_missing_history_fail(self):
        (self.root / 'README.md').write_text('next\n'); tip = self.commit('next')
        with self.assertRaisesRegex(ValueError, 'SPARSE_GIT_PROOF_FAILED'):
            sparse.video_mode(self.root, tip, self.anchor)
        with self.assertRaisesRegex(ValueError, 'SPARSE_GIT_PROOF_FAILED'):
            sparse.video_mode(self.root, 'f' * 40)

    def test_no_promisor_remote_means_missing_blob_fails_offline(self):
        bare = Path(self.tmp.name) / 'bare.git'; clone = Path(self.tmp.name) / 'partial'
        subprocess.run(['git', 'clone', '-q', '--bare', str(self.root), str(bare)], check=True)
        subprocess.run(['git', '-C', str(bare), 'config', 'uploadpack.allowFilter', 'true'], check=True)
        subprocess.run(['git', 'clone', '-q', '--no-checkout', '--filter=blob:limit=5',
                        bare.as_uri(), str(clone)], check=True)
        subprocess.run(['git', '-C', str(clone), 'sparse-checkout', 'init', '--no-cone'], check=True)
        subprocess.run(['git', '-C', str(clone), 'sparse-checkout', 'set', '--no-cone', '--stdin'],
                       input=b'/*\n!/client/public/videos/\n', check=True)
        subprocess.run(['git', '-C', str(clone), 'checkout', '-q'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        subprocess.run(['git', '-C', str(clone), 'remote', 'remove', 'origin'], check=True)
        with self.assertRaisesRegex(ValueError, 'SPARSE_GIT_PROOF_FAILED'):
            sparse.git(clone, 'show', self.anchor + ':' + sparse.VIDEOS + '/a.mp4')
        self.assertEqual(sparse.git(clone, 'remote'), b'')

    def test_fixed_patterns_match_on_build_and_deploy(self):
        workflow = (Path(__file__).resolve().parents[1] / '.github/workflows/deploy.yml').read_text()
        build, deploy = workflow.split('\n  deploy:\n', 1)
        for piece in (build, deploy):
            self.assertEqual(piece.count('filter: blob:limit=4194305'), 2)
            self.assertEqual(piece.count('!/client/public/videos/'), 1)
            self.assertEqual(piece.count('sparse-checkout-cone-mode: false'), 2)
            self.assertIn('git remote remove origin' if piece == deploy else 'git -C "$model" remote remove origin', piece)
        self.assertIn('3*int(values[2])', deploy)
        policy = (Path(__file__).with_name('consolidatedReleasePolicy.ts')).read_text()
        self.assertIn('CONSOLIDATED_SECURITY_BASELINE, scopeBase', policy)
        self.assertEqual(policy.count('"protocol.allow=never"'), 2)


if __name__ == '__main__': unittest.main(verbosity=2)
