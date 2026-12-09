#!/usr/bin/env python3
"""Private CI checkout planning; never fetches after action checkout.

The security policy visits every commit in anchor..HEAD, diffing each against
its first parent. Include videos in the deployment checkout if *any* such diff
mentions that path, including reverted changes and discarded merge branches.
"""
import os
from pathlib import Path
import re
import stat
import subprocess
import sys

ANCHOR = '3762e69c7bf5e59b3e6070085f2fbd4b3fb2c8da'
VIDEOS = 'client/public/videos'
BASELINE_READS = ('package.json', 'server/_core/trpc.ts',
                  'server/_core/authorizationPolicy.ts',
                  'server/_core/authenticationRoutes.ts',
                  'scripts/security-privileged-procedures.json')
OFFLINE = ['-c', 'protocol.allow=never', '-c', 'protocol.file.allow=never',
           '-c', 'protocol.http.allow=never', '-c', 'protocol.https.allow=never',
           '-c', 'protocol.git.allow=never', '-c', 'protocol.ssh.allow=never',
           '-c', 'protocol.ext.allow=never']


def git(root, *args):
    env = dict(os.environ, GIT_TERMINAL_PROMPT='0', GIT_OPTIONAL_LOCKS='0',
               GIT_CONFIG_NOSYSTEM='1', GIT_CONFIG_GLOBAL='/dev/null')
    try:
        return subprocess.run(['git', '-C', str(root), *OFFLINE, *args],
                              check=True, stdout=subprocess.PIPE,
                              stderr=subprocess.PIPE, env=env, timeout=30).stdout
    except (subprocess.SubprocessError, OSError) as error:
        raise ValueError('SPARSE_GIT_PROOF_FAILED') from error


def video_mode(root, anchor=ANCHOR, head='HEAD'):
    git(root, 'merge-base', '--is-ancestor', anchor, head)
    commits = git(root, 'rev-list', anchor + '..' + head).splitlines()
    for raw in commits:
        commit = raw.decode('ascii')
        if not re.fullmatch(r'[a-f0-9]{40}', commit):
            raise ValueError('SPARSE_COMMIT_INVALID')
        parents = git(root, 'rev-list', '--parents', '-n', '1', commit).split()
        if len(parents) < 2:
            raise ValueError('SPARSE_ROOT_COMMIT_IN_RELEASE_RANGE')
        # --no-renames makes renames report both sides. The pathspec includes
        # both the directory name itself and all of its descendants.
        paths = git(root, 'diff', '--no-renames', '--name-only', '-z',
                    parents[1].decode('ascii'), commit, '--', VIDEOS)
        if paths:
            return 'include'
    return 'exclude'


def measure(root):
    root = Path(root).resolve(strict=True)
    st = os.statvfs(root)
    block = st.f_frsize or st.f_bsize
    total = count = 0
    def onerror(error):
        raise error
    for directory, dirs, files in os.walk(root, followlinks=False, onerror=onerror):
        if Path(directory) == root:
            dirs[:] = [x for x in dirs if x not in ('dist', 'node_modules')]
            files = [x for x in files if x not in ('dist', 'node_modules')]
        for name in ['.'] + files + [x for x in dirs if os.path.islink(os.path.join(directory, x))]:
            m = os.lstat(os.path.join(directory, name))
            size = m.st_size if stat.S_ISREG(m.st_mode) else 0
            total += ((size + block - 1) // block + 1) * block
            count += 1
    if total <= 0 or count <= 0:
        raise ValueError('SPARSE_BUDGET_INVALID')
    return total, count


def main():
    if len(sys.argv) == 3 and sys.argv[1] == 'plan':
        print(video_mode(sys.argv[2]))
    elif len(sys.argv) == 4 and sys.argv[1] == 'verify':
        root, expected = sys.argv[2:]
        if expected not in ('include', 'exclude') or video_mode(root) != expected:
            raise ValueError('SPARSE_MODE_MISMATCH')
        # The partial clone has no remote at this point. Missing required
        # historical blobs must fail here, not lazy-fetch under root later.
        if git(root, 'remote').strip():
            raise ValueError('SPARSE_REMOTE_STILL_CONFIGURED')
        for file in BASELINE_READS:
            git(root, 'show', ANCHOR + ':' + file)
        print('SPARSE_OFFLINE_BASELINE=PASS')
    elif len(sys.argv) == 3 and sys.argv[1] == 'measure':
        print(*measure(sys.argv[2]))
    else:
        raise ValueError('SPARSE_ARGUMENTS_INVALID')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError) as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
