#!/usr/bin/env python3
"""Verify a dist-only same-run artifact and bind protected production dependencies.

Run as root only after the checkout has been moved to a root-private directory.
No production files are written. The transport hash is not build attestation.
"""
from collections import deque
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import tarfile

HEADROOM_BYTES = 536870912
HEADROOM_INODES = 10000
MAX_ENTRIES = 1000000
VIDEO_ROOT = ('dist', 'public', 'videos')
MAX_METADATA_BYTES = 16384


def fail(code):
    raise ValueError(code)


def sha256_file(f):
    h = hashlib.sha256()
    for chunk in iter(lambda: f.read(1024 * 1024), b''):
        h.update(chunk)
    return h.hexdigest()


def valid_path(name):
    if not name or name.startswith('/') or '\\' in name or any(ord(c) < 32 or ord(c) == 127 for c in name):
        fail('HOSTED_ARCHIVE_PATH_INVALID')
    parts = name.rstrip('/').split('/')
    if any(p in ('', '.', '..') for p in parts):
        fail('HOSTED_ARCHIVE_PATH_INVALID')
    if parts[0] not in ('dist', 'build-metadata.json'):
        fail('HOSTED_ARCHIVE_ROOT_INVALID')
    if parts[0] == 'build-metadata.json' and len(parts) != 1:
        fail('HOSTED_ARCHIVE_PATH_INVALID')
    return tuple(parts)


def inspect(members):
    if len(members) > MAX_ENTRIES:
        fail('HOSTED_ARCHIVE_TOO_MANY_ENTRIES')
    by_path = {}
    for m in members:
        parts = valid_path(m.name)
        if parts in by_path:
            fail('HOSTED_ARCHIVE_DUPLICATE_PATH')
        if not (m.isfile() or m.isdir()):
            fail('HOSTED_ARCHIVE_SPECIAL_OR_LINK')
        if m.size < 0 or (not m.isfile() and m.size != 0):
            fail('HOSTED_ARCHIVE_SIZE_INVALID')
        by_path[parts] = m
    for parts in by_path:
        for i in range(1, len(parts)):
            parent = by_path.get(parts[:i])
            if parent is None or not parent.isdir():
                fail('HOSTED_ARCHIVE_PARENT_INVALID')
    if ('dist',) not in by_path or not by_path[('dist',)].isdir():
        fail('HOSTED_ARCHIVE_MISSING_ROOT')
    meta = by_path.get(('build-metadata.json',))
    if not meta or not meta.isfile() or meta.size > MAX_METADATA_BYTES:
        fail('HOSTED_ARCHIVE_METADATA_INVALID')
    return by_path


def validate_video_contract(metadata):
    mode = metadata.get('video_mode')
    entries = metadata.get('omitted_videos')
    if mode not in ('include', 'exclude') or not isinstance(entries, list):
        fail('HOSTED_VIDEO_CONTRACT_INVALID')
    if mode == 'include':
        if entries: fail('HOSTED_VIDEO_CONTRACT_INVALID')
        return
    seen = {}
    for item in entries:
        if not isinstance(item, dict) or item.get('type') not in ('file', 'dir'):
            fail('HOSTED_VIDEO_CONTRACT_INVALID')
        p = item.get('path')
        if not isinstance(p, str) or (p != '.' and (not p or p.startswith('/') or '\\' in p or
                any(c in ('', '.', '..') for c in p.split('/')) or
                any(ord(c) < 32 or ord(c) == 127 for c in p))):
            fail('HOSTED_VIDEO_CONTRACT_INVALID')
        keys = {'path', 'type'} if item['type'] == 'dir' else {'path', 'type', 'size', 'sha256'}
        if set(item) != keys or p in seen:
            fail('HOSTED_VIDEO_CONTRACT_INVALID')
        if item['type'] == 'file' and (type(item['size']) is not int or item['size'] < 0 or
                not isinstance(item['sha256'], str) or not re.fullmatch(r'[0-9a-f]{64}', item['sha256'])):
            fail('HOSTED_VIDEO_CONTRACT_INVALID')
        seen[p] = item
    if seen.get('.') != {'path': '.', 'type': 'dir'} or not any(x['type'] == 'file' for x in entries):
        fail('HOSTED_VIDEO_CONTRACT_INVALID')
    for p in seen:
        if p == '.': continue
        parent = p.rpartition('/')[0] or '.'
        if parent not in seen or seen[parent]['type'] != 'dir':
            fail('HOSTED_VIDEO_CONTRACT_INVALID')


def video_inventory(dist):
    """Hash the entire fixed built tree, not the source checkout or a Git diff."""
    root = Path(dist) / 'public/videos'
    entries = []
    def walk(p, rel):
        s = p.lstat()
        if stat.S_ISDIR(s.st_mode):
            entries.append({'path': rel, 'type': 'dir'})
            for name in sorted(os.listdir(p)):
                walk(p / name, name if rel == '.' else rel + '/' + name)
        elif stat.S_ISREG(s.st_mode) and s.st_nlink == 1:
            with os.fdopen(os.open(p, os.O_RDONLY | os.O_NOFOLLOW), 'rb') as f:
                before = os.fstat(f.fileno())
                digest = sha256_file(f)
                after = os.fstat(f.fileno())
            identity = lambda x: (x.st_dev, x.st_ino, x.st_size, x.st_mtime_ns, x.st_ctime_ns)
            if identity(s) != identity(before) or identity(before) != identity(after) or identity(after) != identity(p.lstat()):
                fail('HOSTED_BUILT_VIDEO_CHANGED')
            entries.append({'path': rel, 'type': 'file', 'size': before.st_size, 'sha256': digest})
        else:
            fail('HOSTED_BUILT_VIDEO_INVALID')
    walk(root, '.')
    validate_video_contract({'video_mode': 'exclude', 'omitted_videos': entries})
    return entries


def write_video_contract(mode, metadata_file, dist):
    if mode not in ('include', 'exclude'): fail('HOSTED_VIDEO_MODE_INVALID')
    p = Path(metadata_file)
    data = json.loads(p.read_text())
    if not isinstance(data, dict) or 'video_mode' in data or 'omitted_videos' in data:
        fail('HOSTED_VIDEO_CONTRACT_INVALID')
    data['video_mode'] = mode
    data['omitted_videos'] = video_inventory(dist) if mode == 'exclude' else []
    raw = (json.dumps(data, separators=(',', ':')) + '\n').encode()
    if len(raw) > MAX_METADATA_BYTES: fail('HOSTED_ARCHIVE_METADATA_INVALID')
    p.write_bytes(raw)


def check_video_contract(metadata_file, dist):
    data = json.loads(Path(metadata_file).read_text())
    validate_video_contract(data)
    if data['video_mode'] == 'exclude' and data['omitted_videos'] != video_inventory(dist):
        fail('HOSTED_BUILT_VIDEO_CHANGED')


def verify_metadata(metadata, workspace, env):
    wanted = {'commit': env['GITHUB_SHA'], 'run_id': env['GITHUB_RUN_ID'],
              'run_attempt': env['GITHUB_RUN_ATTEMPT'], 'ref': 'refs/heads/main',
              'platform': 'linux', 'arch': 'x64', 'node': 'v20.20.0'}
    if not isinstance(metadata, dict) or any(metadata.get(k) != v for k, v in wanted.items()):
        fail('HOSTED_BUILD_IDENTITY_MISMATCH')
    validate_video_contract(metadata)
    if metadata['video_mode'] != env.get('SPARSE_MODE'):
        fail('HOSTED_VIDEO_MODE_MISMATCH')
    for name, key in (('package.json', 'package_sha256'), ('pnpm-lock.yaml', 'lock_sha256')):
        file = workspace / name
        if not file.is_file() or file.is_symlink():
            fail('HOSTED_CHECKOUT_METADATA_INVALID')
        with file.open('rb') as f:
            if sha256_file(f) != metadata.get(key):
                fail('HOSTED_CHECKOUT_DEPENDENCIES_MISMATCH')


def extract(archive, workspace, expected_hash, env):
    if not re.fullmatch(r'[0-9a-f]{64}', expected_hash):
        fail('HOSTED_EXPECTED_HASH_INVALID')
    if workspace.is_symlink() or workspace.resolve() != workspace or not workspace.is_dir():
        fail('HOSTED_WORKSPACE_INVALID')
    if any(os.path.lexists(workspace / p) for p in ('dist', 'node_modules', 'build-metadata.json')):
        fail('HOSTED_EXTRACTION_DESTINATION_EXISTS')
    with os.fdopen(os.open(archive, os.O_RDONLY | os.O_NOFOLLOW), 'rb') as src:
        before = os.fstat(src.fileno())
        if not stat.S_ISREG(before.st_mode) or before.st_nlink != 1:
            fail('HOSTED_ARCHIVE_FILE_INVALID')
        if sha256_file(src) != expected_hash:
            fail('HOSTED_ARCHIVE_HASH_MISMATCH')
        src.seek(0)
        with tarfile.open(fileobj=src, mode='r:gz') as tf:
            members = []
            for member in tf:
                if len(members) >= MAX_ENTRIES:
                    fail('HOSTED_ARCHIVE_TOO_MANY_ENTRIES')
                members.append(member)
            paths = inspect(members)
            body = tf.extractfile(paths[('build-metadata.json',)])
            if body is None:
                fail('HOSTED_ARCHIVE_METADATA_INVALID')
            metadata_bytes = body.read()
            metadata = json.loads(metadata_bytes)
            verify_metadata(metadata, workspace, env)
            if ('dist', '.hosted-build-metadata.json') in paths:
                fail('HOSTED_METADATA_DESTINATION_EXISTS')
            if metadata['video_mode'] == 'exclude' and any(p[:3] == VIDEO_ROOT for p in paths):
                fail('HOSTED_OMITTED_VIDEO_PRESENT_IN_ARCHIVE')
            st = os.statvfs(workspace)
            block = st.f_frsize or st.f_bsize
            # The download and protected archive copy already consume space.
            # Conservatively charge data rounded per entry plus one metadata block.
            needed = HEADROOM_BYTES + sum(((m.size + block - 1) // block + 1) * block for m in members)
            inodes = HEADROOM_INODES + len(members)
            print(f'HOSTED_EXTRACTION_CAPACITY free_bytes={st.f_bavail * block} needed_bytes={needed} free_inodes={st.f_favail} needed_inodes={inodes}', flush=True)
            if st.f_bavail * block < needed or st.f_favail < inodes:
                fail('HOSTED_EXTRACTION_CAPACITY_INSUFFICIENT')
        for parts, m in sorted(paths.items(), key=lambda row: (len(row[0]), row[0])):
            if m.isdir():
                workspace.joinpath(*parts).mkdir(mode=0o755)
        src.seek(0)
        with tarfile.open(fileobj=src, mode='r|gz') as tf:
            for m in tf:
                parts = valid_path(m.name)
                if parts == ('build-metadata.json',) or not m.isfile():
                    continue
                data = tf.extractfile(m)
                if data is None:
                    fail('HOSTED_ARCHIVE_CONTENT_INVALID')
                mode = 0o755 if m.mode & 0o111 else 0o644
                fd = os.open(workspace.joinpath(*parts), os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, mode)
                with os.fdopen(fd, 'wb') as out:
                    while True:
                        chunk = data.read(1024 * 1024)
                        if not chunk:
                            break
                        out.write(chunk)
        after = os.fstat(src.fileno())
        if (before.st_dev, before.st_ino, before.st_size, before.st_mtime_ns, before.st_ctime_ns) != (after.st_dev, after.st_ino, after.st_size, after.st_mtime_ns, after.st_ctime_ns):
            fail('HOSTED_ARCHIVE_CHANGED')
    # Preserve exactly the metadata bytes already authenticated by the artifact hash.
    fd = os.open(workspace / 'dist/.hosted-build-metadata.json', os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, 'wb') as out:
        out.write(metadata_bytes); out.flush(); os.fsync(out.fileno())
    print('HOSTED_ARTIFACT_VERIFIED_AND_EXTRACTED', flush=True)


def protected_dir(path):
    s = path.lstat()
    if not stat.S_ISDIR(s.st_mode) or s.st_uid != 0 or s.st_gid != 0 or s.st_mode & 0o022 or path.resolve(strict=True) != path:
        fail('HOSTED_PROTECTED_DIRECTORY_INVALID')


def dependency_link_error(root, link):
    """Resolve components without following any escape, even after ENOENT.

    Match the standalone transaction's policy. Missing contained targets are
    inert only while the protected dependency tree remains unchanged.
    """
    root = Path(root).resolve(strict=True)
    link = Path(link).absolute()
    try: parts = list(link.relative_to(root).parts[:-1])
    except ValueError: return 'escape'
    try: target = os.readlink(link)
    except OSError: return 'invalid'
    if os.path.isabs(target) or not Path(os.path.normpath(os.path.join(str(link.parent), target))).is_relative_to(root):
        return 'escape'
    pending = deque(target.split('/')); expansions = 1
    while pending:
        part = pending.popleft()
        if part in ('', '.'): continue
        if part == '..':
            if not parts: return 'escape'
            parts.pop(); continue
        parts.append(part); current = root.joinpath(*parts)
        try: info = current.lstat()
        except FileNotFoundError: continue
        except OSError: return 'invalid'
        if stat.S_ISLNK(info.st_mode):
            parts.pop(); expansions += 1
            if expansions > 40: return 'invalid'
            try: next_target = os.readlink(current)
            except OSError: return 'invalid'
            if os.path.isabs(next_target): return 'escape'
            pending.extendleft(reversed(next_target.split('/')))
    return None


def check_runtime(workspace, app):
    """Before any root Node import, reject unsafe dependency trees, as the transaction does.

    Root-only caller and protected ancestors are mandatory in production. No link
    is followed until the link's parent and its target tree have been inspected.
    """
    for p in (Path('/'), app.parent, app):
        protected_dir(p)
    for name in ('package.json', 'pnpm-lock.yaml'):
        src, dst = app / name, workspace / name
        for f in (src, dst):
            s = f.lstat()
            if not stat.S_ISREG(s.st_mode) or s.st_nlink != 1:
                fail('HOSTED_RUNTIME_MANIFEST_INVALID')
        a = src.lstat()
        if a.st_uid != 0 or a.st_gid != 0 or a.st_mode & 0o022:
            fail('HOSTED_RUNTIME_MANIFEST_UNPROTECTED')
        if src.read_bytes() != dst.read_bytes():
            fail('HOSTED_RUNTIME_MANIFEST_MISMATCH:' + name)
    deps = app / 'node_modules'
    protected_dir(deps)
    device = deps.lstat().st_dev
    links = []
    def walk_error(_error):
        fail('HOSTED_DEPENDENCY_WALK_FAILED')
    for directory, dirs, files in os.walk(deps, followlinks=False, onerror=walk_error):
        for p in [Path(directory)] + [Path(directory) / n for n in dirs + files]:
            s = p.lstat()
            if s.st_uid != 0 or s.st_gid != 0 or s.st_dev != device:
                fail('HOSTED_DEPENDENCY_UNPROTECTED')
            if stat.S_ISLNK(s.st_mode):
                links.append(p)
            elif stat.S_ISREG(s.st_mode) or stat.S_ISDIR(s.st_mode):
                if s.st_mode & 0o022:
                    fail('HOSTED_DEPENDENCY_UNPROTECTED')
            else:
                fail('HOSTED_DEPENDENCY_SPECIAL_FILE')
    for p in links:
        error = dependency_link_error(deps, p)
        if error == 'escape':
            fail('HOSTED_DEPENDENCY_LINK_ESCAPE')
        if error:
            fail('HOSTED_DEPENDENCY_LINK_INVALID')
    link = workspace / 'node_modules'
    if os.path.lexists(link):
        fail('HOSTED_DEPENDENCY_DESTINATION_EXISTS')
    os.symlink(str(deps), link)
    if os.readlink(link) != str(deps) or link.resolve(strict=True) != deps:
        fail('HOSTED_DEPENDENCY_BIND_INVALID')
    print('HOSTED_PROTECTED_RUNTIME_BIND_VERIFIED', flush=True)


def prepare(download, workspace, expected_hash, env):
    """Copy untrusted download to an exclusive root-private file, then verify/extract."""
    if os.getuid() != 0 or os.getgid() != 0:
        fail('HOSTED_ROOT_REQUIRED')
    protected_dir(workspace.parent)
    protected_dir(workspace)
    if workspace.lstat().st_mode & 0o077:
        fail('HOSTED_WORKSPACE_NOT_PRIVATE')
    archive = workspace.parent / (workspace.name + '.artifact.tar.gz')
    # The downloaded file and this protected copy are both reflected in the
    # extraction gate; the pre-download gate budgeted for both plus transport.
    expected_size = env.get('ARCHIVE_BYTES', '')
    if not expected_size.isascii() or not expected_size.isdigit() or int(expected_size) <= 0:
        fail('HOSTED_ARCHIVE_SIZE_INVALID')
    with os.fdopen(os.open(download, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), 'rb') as src:
        s = os.fstat(src.fileno())
        if not stat.S_ISREG(s.st_mode) or s.st_nlink != 1 or s.st_size != int(expected_size):
            fail('HOSTED_ARCHIVE_FILE_INVALID')
        st = os.statvfs(workspace.parent)
        b = st.f_frsize or st.f_bsize
        need = HEADROOM_BYTES + ((s.st_size + b - 1) // b + 1) * b
        if st.f_bavail * b < need or st.f_favail < HEADROOM_INODES + 1:
            fail('HOSTED_COPY_CAPACITY_INSUFFICIENT')
        with os.fdopen(os.open(archive, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600), 'wb') as out:
            h = hashlib.sha256()
            written = 0
            for chunk in iter(lambda: src.read(1024 * 1024), b''):
                written += len(chunk)
                if written > int(expected_size):
                    fail('HOSTED_ARCHIVE_SIZE_CHANGED')
                h.update(chunk)
                out.write(chunk)
            out.flush()
            os.fsync(out.fileno())
        if written != int(expected_size) or h.hexdigest() != expected_hash:
            fail('HOSTED_ARCHIVE_HASH_MISMATCH')
    extract(archive, workspace, expected_hash, env)
    # Only this run's exclusive temporary protected copy is removed, after a
    # complete extraction; no retained release or backup is pruned.
    archive.unlink()


def main():
    if len(sys.argv) == 5 and sys.argv[1] == '--write-video-contract':
        write_video_contract(sys.argv[2], sys.argv[3], sys.argv[4])
    elif len(sys.argv) == 4 and sys.argv[1] == '--check-video-contract':
        check_video_contract(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 3 and sys.argv[1] == '--bind':
        if os.getuid() != 0 or os.getgid() != 0:
            fail('HOSTED_ROOT_REQUIRED')
        workspace = Path(sys.argv[2])
        protected_dir(workspace.parent)
        protected_dir(workspace)
        if workspace.lstat().st_mode & 0o077:
            fail('HOSTED_WORKSPACE_NOT_PRIVATE')
        check_runtime(workspace, Path('/root/creatorvault'))
    elif len(sys.argv) == 4:
        prepare(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], os.environ)
    else:
        fail('HOSTED_ARGUMENTS_INVALID')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, tarfile.TarError, KeyError, json.JSONDecodeError) as e:
        print(f'HOSTED_ARTIFACT_FAILED: {e}', file=sys.stderr)
        sys.exit(1)
