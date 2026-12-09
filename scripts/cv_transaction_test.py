#!/usr/bin/env python3
"""Local release tests; HTTP binds loopback only and filesystem fixtures are retained."""
import importlib.util
import contextlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import textwrap
import threading
from types import SimpleNamespace
import unittest
from unittest.mock import patch
import urllib.error
import urllib.request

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


OLD = 'a' * 40
NEW = 'b' * 40
OTHER = 'c' * 40
LIVE_PATH = '/api/trpc/system.health?input=%7B%22json%22%3A%7B%22timestamp%22%3A0%7D%7D'
LIVE_OK = {'result': {'data': {'json': {'ok': True}}}}


class ReleaseHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # The independent liveness route is deliberately healthy even when
        # the release route fails: it must never substitute for release identity.
        if self.path == '/api/health':
            response = (200, b'<html>SPA fallback</html>', {})
        elif self.path == LIVE_PATH:
            response = self.server.liveness_reply
        elif self.path == '/redirect-target':
            response = (200, {'commit': NEW}, {})
        elif self.path == '/__release':
            response = self.server.reply
        else:
            response = (404, {'commit': OLD}, {})
        if (self.path in ('/__release', LIVE_PATH) and self.server.require_user_agent
                and self.headers.get('User-Agent') != 'Mozilla/5.0'):
            response = (403, {'commit': OLD}, {})
        status, payload, headers = response
        self.server.seen.append((self.path, status, payload, dict(self.headers)))
        raw = payload if isinstance(payload, bytes) else json.dumps(payload).encode()
        self.send_response(status)
        for name, value in headers.items():
            self.send_header(name, value)
        self.send_header('Content-Length', str(len(raw)))
        self.end_headers()
        try:
            self.wfile.write(raw)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, *_args):
        pass


class LocalReleaseServerCase(unittest.TestCase):
    def setUp(self):
        self.server = ThreadingHTTPServer(('127.0.0.1', 0), ReleaseHandler)
        self.server.daemon_threads = True
        self.server.seen = []
        self.server.require_user_agent = True
        self.server.reply = (200, {'commit': OLD}, {})
        self.server.liveness_reply = (200, LIVE_OK, {})
        self.thread = threading.Thread(target=self.server.serve_forever, kwargs={'poll_interval': .01}, daemon=True)
        self.thread.start()
        self.url = 'http://127.0.0.1:%d/__release' % self.server.server_port
        self.addCleanup(self.stop_server)

    def stop_server(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=2)


class LoopbackReleaseTests(LocalReleaseServerCase):
    def test_actual_403_then_200_with_observed_headers_and_same_endpoint(self):
        # Reproduce the failure mode with a real HTTP server, not a mock status.
        with self.assertRaises(urllib.error.HTTPError) as caught:
            urllib.request.urlopen(self.url, timeout=4)
        self.assertEqual(caught.exception.code, 403)
        caught.exception.close()
        self.assertEqual(tx.http(self.url), {'commit': OLD})
        first, second = self.server.seen
        self.assertEqual((first[0], first[1]), ('/__release', 403))
        self.assertEqual((second[0], second[1]), ('/__release', 200))
        self.assertEqual(second[3]['User-Agent'], 'Mozilla/5.0')
        self.assertEqual(second[3]['Cache-Control'], 'no-cache')
        self.assertEqual(second[3]['Accept'], 'application/json')

    def test_non_200_fails_even_with_matching_json_and_healthy_other_route(self):
        for status in (201, 403, 404, 500, 503):
            with self.subTest(status=status):
                self.server.reply = (status, {'commit': NEW}, {})
                with self.assertRaisesRegex(tx.Failure, '^HEALTH_HTTP_%d$' % status):
                    tx.http(self.url)
        with self.assertRaisesRegex(tx.Failure, '^HEALTH_FAILED:JSONDecodeError$'):
            tx.http(self.url.replace('/__release', '/api/health'))
        self.assertEqual([row[0] for row in self.server.seen[:-1]], ['/__release'] * 5)
        self.assertEqual(self.server.seen[-1][0], '/api/health')

    def test_redirect_is_not_followed_or_accepted(self):
        for status in (301, 302, 303, 307, 308):
            with self.subTest(status=status):
                self.server.reply = (status, {'commit': NEW}, {'Location': '/redirect-target'})
                with self.assertRaisesRegex(tx.Failure, '^HEALTH_HTTP_%d$' % status):
                    tx.http(self.url)
        self.assertNotIn('/redirect-target', [row[0] for row in self.server.seen])
        self.server.reply = (200, {'commit': NEW}, {'Location': '/redirect-target'})
        with self.assertRaisesRegex(tx.Failure, '^HEALTH_REDIRECT$'):
            tx.http(self.url)

    def test_json_shape_size_and_exact_identity(self):
        for body, error in ((b'not-json', 'HEALTH_FAILED:JSONDecodeError'),
                            ([{'commit': NEW}], 'HEALTH_RESPONSE_INVALID'),
                            (b' ' * 65537, 'HEALTH_RESPONSE_TOO_LARGE')):
            with self.subTest(error=error):
                self.server.reply = (200, body, {})
                with self.assertRaisesRegex(tx.Failure, '^' + error + '$'):
                    tx.http(self.url)
        for payload in ({'commit': OLD}, {'commit': NEW.upper()}, {'gitSha': NEW}):
            with self.subTest(payload=payload):
                self.server.reply = (200, payload, {})
                with self.assertRaisesRegex(tx.Failure, '^HEALTH_VERSION_MISMATCH$'):
                    tx.wait_health(self.url, 'commit', NEW, 0.01)
        self.server.reply = (200, {'commit': NEW}, {})
        tx.wait_health(self.url, 'commit', NEW, 1)

    def test_supervised_liveness_url_and_semantic_response(self):
        liveness = tx.supervised_liveness_url(self.url)
        tx.check_liveness(liveness)
        self.assertEqual(self.server.seen[-1][0], LIVE_PATH)
        self.assertEqual(self.server.seen[-1][3]['User-Agent'], 'Mozilla/5.0')
        self.assertEqual(self.server.seen[-1][3]['Cache-Control'], 'no-cache')
        for payload in ({'ok': True}, {'result': {'data': {'json': {'ok': 1}}}},
                        {'result': {'data': {'json': {'ok': False}}}}):
            with self.subTest(payload=payload):
                self.server.liveness_reply = (200, payload, {})
                with self.assertRaisesRegex(tx.Failure, '^LIVENESS_RESPONSE_INVALID$'):
                    tx.check_liveness(liveness)
        self.server.liveness_reply = (403, LIVE_OK, {})
        with self.assertRaisesRegex(tx.Failure, '^LIVENESS_HEALTH_HTTP_403$'):
            tx.check_liveness(liveness)
        for url in (self.url + '?x=1', self.url + '#x', self.url.replace('/__release', '/api/health'),
                    self.url.replace('http://', 'http://user@')):
            with self.subTest(url=url):
                with self.assertRaisesRegex(tx.Failure, '^HEALTH_URL_INVALID$'):
                    tx.supervised_liveness_url(url)


class TransactionHealthPhaseTests(LocalReleaseServerCase):
    def setUp(self):
        super().setUp()
        base = os.environ.get('CV_TRANSACTION_TEST_ROOT')
        self.root = Path(tempfile.mkdtemp(prefix='cv-health-phase-test-', dir=base))
        self.app = self.root / 'app'
        self.candidate = self.root / 'candidate'
        for parent, marker in ((self.app, OLD), (self.candidate, NEW)):
            (parent / 'dist').mkdir(parents=True)
            (parent / 'dist' / 'marker').write_text(marker)
            (parent / 'package.json').write_text('{}')
            (parent / 'pnpm-lock.yaml').write_text('same')
        (self.app / 'node_modules').mkdir()
        (self.app / 'node_modules' / 'dep').write_text('dependency')
        (self.app / 'node').write_text('synthetic node')
        (self.candidate / 'dist/.hosted-build-metadata.json').write_text(json.dumps({'commit':NEW,'video_mode':'include','omitted_videos':[]}))
        self.txbase = self.app / '.cv-transactions'
        self.txbase.mkdir()
        self.events = []
        self.reload_response = {}
        self.reload_liveness_response = {}
        self.pm = self.make_pm()
        self.config = {'health_url': self.url, 'health_field': 'commit',
                       'candidate_health_value': NEW, 'health_timeout_seconds': 1,
                       'headroom_bytes': 0, 'headroom_inodes': 0, '_supervised': True}

    def make_pm(self):
        test = self

        class SyntheticPM:
            node_path = test.app / 'node'
            node_sha = tx.digest_file(node_path)
            original_env = b'SYNTHETIC=1\0'
            expected = {'fixture': 'synthetic-pm'}

            def __init__(self):
                self.stops = 0
                self.reloads = []

            def inspect(self):
                return 101

            def stop(self):
                self.stops += 1
                test.server.reply = (503, {'commit': 'stopped'}, {})

            def reload(self):
                marker = (test.app / 'dist' / 'marker').read_text()
                self.reloads.append(marker)
                test.server.reply = test.reload_response.get(marker, (200, {'commit': marker}, {}))
                test.server.liveness_reply = test.reload_liveness_response.get(marker, (200, LIVE_OK, {}))
                return 101 + len(self.reloads)

        return SyntheticPM()

    def run_transaction(self):
        def record(_config, event, **_details):
            self.events.append(event)
        with patch.object(tx, 'PM2', return_value=self.pm), patch.object(tx, 'notify', side_effect=record):
            return tx.locked_txn(self.config, self.app, self.candidate, self.app / 'dist',
                                 self.candidate / 'dist', [], self.txbase)

    def test_preflight_denial_never_activates_even_if_liveness_is_healthy(self):
        self.server.reply = (403, {'commit': OLD}, {})
        with self.assertRaisesRegex(tx.Failure, '^HEALTH_HTTP_403$'):
            self.run_transaction()
        self.assertEqual(self.pm.stops, 0)
        self.assertEqual(self.pm.reloads, [])
        self.assertEqual(self.events, [])
        self.assertEqual(list(self.txbase.iterdir()), [])
        self.assertEqual((self.app / 'dist' / 'marker').read_text(), OLD)
        self.assertEqual([row[0] for row in self.server.seen], ['/__release'])

    def test_preflight_missing_old_identity_never_activates(self):
        self.server.reply = (200, {'ok': True}, {})
        with self.assertRaisesRegex(tx.Failure, '^OLD_HEALTH_MARKER_INVALID$'):
            self.run_transaction()
        self.assertEqual(self.pm.stops, 0)
        self.assertEqual(self.events, [])
        self.assertEqual(list(self.txbase.iterdir()), [])

    def test_preflight_liveness_failure_never_activates(self):
        self.server.liveness_reply = (200, {'result': {'data': {'json': {'ok': False}}}}, {})
        with self.assertRaisesRegex(tx.Failure, '^LIVENESS_RESPONSE_INVALID$'):
            self.run_transaction()
        self.assertEqual(self.pm.stops, 0)
        self.assertEqual(self.events, [])
        self.assertEqual(list(self.txbase.iterdir()), [])
        self.assertEqual([r[0] for r in self.server.seen], ['/__release', LIVE_PATH])

    def test_candidate_requires_exact_new_identity_before_commit(self):
        result = self.run_transaction()
        self.assertEqual(result['status'], 'DEPLOYED')
        self.assertEqual(self.pm.reloads, [NEW])
        self.assertEqual(self.events, ['activation_intent', 'ready', 'verify_candidate', 'commit'])
        self.assertEqual((self.app / 'dist' / 'marker').read_text(), NEW)
        self.assertEqual([(r[0], r[1], r[2]['commit']) for r in self.server.seen if r[0] == '/__release'],
                         [('/__release', 200, OLD), ('/__release', 200, NEW)])
        self.assertEqual([r[0] for r in self.server.seen], ['/__release', LIVE_PATH, '/__release', LIVE_PATH])

    def test_contained_dangling_dependencies_survive_activation(self):
        (self.app / 'node_modules/optional').symlink_to('missing/optional')
        result = self.run_transaction()
        self.assertEqual(result['status'], 'DEPLOYED')
        self.assertEqual(self.events, ['activation_intent', 'ready', 'verify_candidate', 'commit'])

    def test_contained_dangling_dependencies_survive_rollback(self):
        (self.app / 'node_modules/optional').symlink_to('missing/optional')
        self.reload_response[NEW] = (200, {'commit': OTHER}, {})
        result = self.run_transaction()
        self.assertEqual(result['status'], 'ROLLED_BACK')
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual((self.app / 'dist/marker').read_text(), OLD)

    def test_materializing_dangling_dependency_before_snapshot_aborts(self):
        deps = self.app / 'node_modules'
        (deps / 'optional').symlink_to('missing')
        original_stop = self.pm.stop
        def mutate_after_stop():
            original_stop()
            (deps / 'missing').write_text('changed')
        with patch.object(self.pm, 'stop', side_effect=mutate_after_stop):
            with self.assertRaisesRegex(tx.Failure, 'LIVE_CHANGED_BEFORE_SNAPSHOT'):
                self.run_transaction()
        self.assertEqual(self.pm.reloads, [OLD])
        self.assertEqual(self.events, ['activation_intent', 'rollback_verified'])
        self.assertEqual((self.app / 'dist/marker').read_text(), OLD)

    def test_candidate_wrong_identity_rolls_back_to_exact_old_identity(self):
        self.reload_response[NEW] = (200, {'commit': OTHER}, {})
        result = self.run_transaction()
        self.assertEqual((result['status'], result['reason']), ('ROLLED_BACK', 'HEALTH_VERSION_MISMATCH'))
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready', 'rollback_verified'])
        self.assertEqual((self.app / 'dist' / 'marker').read_text(), OLD)
        self.assertEqual(self.server.seen[0][2]['commit'], OLD)
        self.assertEqual([r[2]['commit'] for r in self.server.seen if r[0] == '/__release'][-1], OLD)
        self.assertTrue(any(r[0] == '/__release' and r[1] == 200 and r[2]['commit'] == OTHER for r in self.server.seen))
        self.assertEqual(self.server.seen[-1][0], LIVE_PATH)
        self.assertTrue(all(r[0] in ('/__release', LIVE_PATH) for r in self.server.seen))

    def test_candidate_http_403_cannot_pass_with_valid_candidate_body(self):
        self.reload_response[NEW] = (403, {'commit': NEW}, {})
        result = self.run_transaction()
        self.assertEqual((result['status'], result['reason']), ('ROLLED_BACK', 'HEALTH_HTTP_403'))
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready', 'rollback_verified'])
        self.assertTrue(any(r[0] == '/__release' and r[1] == 403 and r[2]['commit'] == NEW for r in self.server.seen))
        self.assertEqual([r[1:3] for r in self.server.seen if r[0] == '/__release'][-1], (200, {'commit': OLD}))
        self.assertEqual(self.server.seen[-1][0], LIVE_PATH)

    def test_candidate_release_right_but_liveness_failure_rolls_back(self):
        self.reload_liveness_response[NEW] = (200, b'<html>SPA fallback</html>', {})
        result = self.run_transaction()
        self.assertEqual((result['status'], result['reason']), ('ROLLED_BACK', 'LIVENESS_HEALTH_FAILED:JSONDecodeError'))
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready', 'rollback_verified'])
        self.assertEqual(self.server.seen[-1][0:3], (LIVE_PATH, 200, LIVE_OK))

    def test_rollback_liveness_failure_is_unconfirmed(self):
        self.reload_response[NEW] = (200, {'commit': OTHER}, {})
        self.reload_liveness_response[OLD] = (503, LIVE_OK, {})
        with self.assertRaisesRegex(tx.Failure, '^ROLLBACK_UNCONFIRMED:HEALTH_VERSION_MISMATCH:LIVENESS_HEALTH_HTTP_503$'):
            self.run_transaction()
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready'])

    def test_standalone_config_preserves_original_marker_only_contract(self):
        self.config.pop('_supervised')
        self.server.liveness_reply = (503, LIVE_OK, {})
        result = self.run_transaction()
        self.assertEqual(result['status'], 'DEPLOYED')
        self.assertEqual([r[0] for r in self.server.seen], ['/__release', '/__release'])

    def test_rollback_wrong_identity_is_unconfirmed_not_success(self):
        self.reload_response[NEW] = (503, {'commit': NEW}, {})
        self.reload_response[OLD] = (200, {'commit': OTHER}, {})
        with self.assertRaisesRegex(tx.Failure, '^ROLLBACK_UNCONFIRMED:HEALTH_HTTP_503:HEALTH_VERSION_MISMATCH$'):
            self.run_transaction()
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready'])
        self.assertEqual((self.app / 'dist' / 'marker').read_text(), OLD)

    def test_rollback_403_with_old_identity_is_unconfirmed(self):
        self.reload_response[NEW] = (200, {'commit': OTHER}, {})
        self.reload_response[OLD] = (403, {'commit': OLD}, {})
        with self.assertRaisesRegex(tx.Failure, '^ROLLBACK_UNCONFIRMED:HEALTH_VERSION_MISMATCH:HEALTH_HTTP_403$'):
            self.run_transaction()
        self.assertEqual(self.pm.reloads, [NEW, OLD])
        self.assertEqual(self.events, ['activation_intent', 'ready'])

    def test_stopped_before_swap_restart_requires_old_identity(self):
        self.reload_response[OLD] = (200, {'commit': OTHER}, {})
        with patch.object(tx, 'copy_immutable', side_effect=tx.Failure('TEST_COPY_FAILURE')):
            with self.assertRaisesRegex(tx.Failure, '^RESTART_UNCONFIRMED:TEST_COPY_FAILURE:HEALTH_VERSION_MISMATCH$'):
                self.run_transaction()
        self.assertEqual(self.pm.reloads, [OLD])
        self.assertEqual(self.events, ['activation_intent'])

    def test_stopped_before_swap_restart_requires_liveness(self):
        self.reload_liveness_response[OLD] = (200, {'result': {'data': {'json': {'ok': False}}}}, {})
        with patch.object(tx, 'copy_immutable', side_effect=tx.Failure('TEST_COPY_FAILURE')):
            with self.assertRaisesRegex(tx.Failure, '^RESTART_UNCONFIRMED:TEST_COPY_FAILURE:LIVENESS_RESPONSE_INVALID$'):
                self.run_transaction()
        self.assertEqual(self.pm.reloads, [OLD])
        self.assertEqual(self.events, ['activation_intent'])

    def test_stopped_before_swap_healthy_restart_preserves_original_failure(self):
        with patch.object(tx, 'copy_immutable', side_effect=tx.Failure('TEST_COPY_FAILURE')):
            with self.assertRaisesRegex(tx.Failure, '^TEST_COPY_FAILURE$'):
                self.run_transaction()
        self.assertEqual(self.pm.reloads, [OLD])
        self.assertEqual(self.events, ['activation_intent', 'rollback_verified'])
        self.assertEqual(self.server.seen[-1][0:3], (LIVE_PATH, 200, LIVE_OK))

    def setup_omitted_video(self):
        import hashlib
        root = self.app/'dist/public/videos'
        (root/'nested').mkdir(parents=True)
        (root/'nested/movie.mp4').write_bytes(b'built video')
        (root/'creator-extra').write_bytes(b'user video')
        uploads = self.app/'dist/public/uploads'; uploads.mkdir()
        (uploads/'user').write_bytes(b'untouched upload')
        (self.app/'dist/public/storage').mkdir()
        (self.candidate/'dist/public').mkdir()
        entries = [{'path':'.','type':'dir'}, {'path':'nested','type':'dir'},
                   {'path':'nested/movie.mp4','type':'file','size':11,'sha256':hashlib.sha256(b'built video').hexdigest()}]
        self.set_contract(NEW, entries)
        return root

    def set_contract(self, commit, entries):
        (self.candidate/'dist/.hosted-build-metadata.json').write_text(json.dumps({'commit':commit,'video_mode':'exclude','omitted_videos':entries}))

    def run_video(self):
        def record(_config, event, **_details): self.events.append(event)
        with patch.object(tx, 'PM2', return_value=self.pm), patch.object(tx, 'notify', side_effect=record):
            return tx.locked_txn(self.config, self.app, self.candidate, self.app/'dist',
                                 self.candidate/'dist', [Path(p) for p in tx.MUTABLE_DEFAULT], self.txbase)

    def test_omitted_video_missing_or_wrong_bytes_fail_before_stop_without_touching_user_media(self):
        root=self.setup_omitted_video(); video=root/'nested/movie.mp4'; upload=self.app/'dist/public/uploads/user'
        inodes=(upload.stat().st_ino,(root/'creator-extra').stat().st_ino)
        for wrong in (b'wrong video', None):
            if wrong is None: video.unlink()
            else: video.write_bytes(wrong)
            with self.assertRaisesRegex(tx.Failure, 'OMITTED_VIDEO_'):
                self.run_video()
            self.assertEqual(self.pm.stops,0); self.assertEqual(list(self.txbase.iterdir()),[])
            self.assertEqual((upload.read_bytes(),(root/'creator-extra').read_bytes()),(b'untouched upload',b'user video'))
            self.assertEqual((upload.stat().st_ino,(root/'creator-extra').stat().st_ino),inodes)

    def test_omitted_video_unchanged_across_two_releases_and_old_media_is_not_backed_up_or_deleted(self):
        root=self.setup_omitted_video(); video=root/'nested/movie.mp4'; inode=video.stat().st_ino
        r1=self.run_video(); self.assertEqual(r1['status'],'DEPLOYED')
        serving=self.app/'dist/public/videos'
        self.assertTrue(serving.is_symlink()); self.assertEqual((serving/'nested/movie.mp4').stat().st_ino,inode)
        self.assertEqual((serving/'creator-extra').read_bytes(),b'user video')
        old=Path(r1['transaction'])/'stage-dist/public/videos'
        self.assertTrue(old.is_dir()); self.assertFalse((Path(r1['transaction'])/'backup/dist/public/videos').exists())
        self.assertEqual((self.app/'dist/public/uploads/user').read_bytes(),b'untouched upload')
        data=json.loads((self.candidate/'dist/.hosted-build-metadata.json').read_text())
        self.set_contract(OTHER,data['omitted_videos']); (self.candidate/'dist/marker').write_text(OTHER)
        self.config['candidate_health_value']=OTHER
        r2=self.run_video(); self.assertEqual(r2['status'],'DEPLOYED')
        self.assertEqual((serving/'nested/movie.mp4').stat().st_ino,inode)
        self.assertEqual((serving/'creator-extra').read_bytes(),b'user video')
        self.assertEqual(serving.resolve(),old.resolve())

    def test_omitted_video_candidate_health_failure_rolls_back_without_touching_media(self):
        root=self.setup_omitted_video(); inode=(root/'nested/movie.mp4').stat().st_ino
        self.reload_response[NEW]=(200,{'commit':OTHER},{})
        result=self.run_video(); self.assertEqual(result['status'],'ROLLED_BACK')
        self.assertEqual((self.app/'dist/public/videos/nested/movie.mp4').stat().st_ino,inode)
        self.assertEqual((self.app/'dist/public/videos/creator-extra').read_bytes(),b'user video')
        self.assertEqual((self.app/'dist/public/uploads/user').read_bytes(),b'untouched upload')

    def test_video_change_after_stop_is_detected_before_exchange(self):
        root=self.setup_omitted_video(); original=self.pm.stop
        def stop_and_change():
            original(); (root/'nested/movie.mp4').write_bytes(b'wrong video')
        with patch.object(self.pm,'stop',side_effect=stop_and_change):
            with self.assertRaisesRegex(tx.Failure,'OMITTED_VIDEO_MISMATCH'): self.run_video()
        self.assertEqual((self.app/'dist/marker').read_text(),OLD)
        self.assertEqual(self.pm.reloads,[OLD])

    def test_omitted_video_descendant_symlink_and_untrusted_metadata_fail_closed(self):
        root=self.setup_omitted_video(); movie=root/'nested/movie.mp4'; movie.unlink(); movie.symlink_to(root/'creator-extra')
        with self.assertRaisesRegex(tx.Failure,'OMITTED_VIDEO_UNAVAILABLE'): self.run_video()
        self.assertEqual(self.pm.stops,0)
        meta=self.candidate/'dist/.hosted-build-metadata.json'; meta.unlink()
        with self.assertRaisesRegex(tx.Failure,'OMITTED_METADATA_INVALID'): self.run_video()
        self.assertEqual(self.pm.stops,0)

    def test_archive_to_activation_end_to_end_preserves_public_paths_and_uploads(self):
        import hashlib, subprocess
        hs=importlib.util.spec_from_file_location('artifact_for_e2e',Path(__file__).with_name('cv_hosted_artifact.py'))
        hosted=importlib.util.module_from_spec(hs); hs.loader.exec_module(hosted)
        root=self.setup_omitted_video(); inode=(root/'nested/movie.mp4').stat().st_ino
        build=self.root/'built'; (build/'dist/public/videos/nested').mkdir(parents=True)
        (build/'dist/public/videos/nested/movie.mp4').write_bytes(b'built video')
        (build/'dist/public/uploads').mkdir(); (build/'dist/public/uploads/baseline').write_bytes(b'baseline')
        (build/'dist/marker').write_text(NEW)
        meta={'commit':NEW,'run_id':'123','run_attempt':'1','ref':'refs/heads/main','platform':'linux','arch':'x64','node':'v20.20.0',
              'package_sha256':hashlib.sha256(b'{}').hexdigest(),'lock_sha256':hashlib.sha256(b'same').hexdigest()}
        mp=build/'build-metadata.json'; mp.write_text(json.dumps(meta)); hosted.write_video_contract('exclude',mp,build/'dist')
        archive=self.root/'build.tar.gz'
        subprocess.run(['tar','--hard-dereference','--format=pax','--anchored','--no-wildcards','--exclude=dist/public/videos',
                        '-czf',str(archive),'-C',str(build),'dist','build-metadata.json'],check=True)
        hosted.check_video_contract(mp,build/'dist')
        self.candidate=self.root/'extracted'; self.candidate.mkdir(mode=0o700)
        (self.candidate/'package.json').write_bytes(b'{}'); (self.candidate/'pnpm-lock.yaml').write_bytes(b'same')
        env={'GITHUB_SHA':NEW,'GITHUB_RUN_ID':'123','GITHUB_RUN_ATTEMPT':'1','SPARSE_MODE':'exclude'}
        hosted.extract(archive,self.candidate,hashlib.sha256(archive.read_bytes()).hexdigest(),env)
        self.assertFalse((self.candidate/'dist/public/videos').exists())
        result=self.run_video(); self.assertEqual(result['status'],'DEPLOYED')
        serving=self.app/'dist/public'
        self.assertEqual((serving/'videos/nested/movie.mp4').read_bytes(),b'built video')
        self.assertEqual((serving/'videos/nested/movie.mp4').stat().st_ino,inode)
        self.assertEqual((serving/'videos/creator-extra').read_bytes(),b'user video')
        self.assertEqual((serving/'uploads/user').read_bytes(),b'untouched upload')
        self.assertEqual((serving/'uploads/baseline').read_bytes(),b'baseline')


if __name__ == '__main__':
    unittest.main(verbosity=2)
