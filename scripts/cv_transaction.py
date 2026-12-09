#!/usr/bin/env python3
"""CreatorVault transaction candidate. Run only with a reviewed, trusted local config.
Linux; Python stdlib only. No schema writes, installs, cleanups or production defaults.
"""
import argparse, ctypes, errno, fcntl, hashlib, json, os, re, shutil, socket, stat, subprocess, sys, time, urllib.request, urllib.error, urllib.parse
from collections import deque
from pathlib import Path

MUTABLE_DEFAULT = ['public/uploads', 'public/videos', 'public/storage']
class Failure(Exception): pass

def require(condition, code):
    if not condition: raise Failure(code)

def digest_file(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for block in iter(lambda: f.read(1024*1024), b''): h.update(block)
    return h.hexdigest()

def canonical(p): return Path(p).resolve(strict=True)

def within(p, root):
    try: Path(p).relative_to(root); return True
    except ValueError: return False

def validate_rel(s):
    p = Path(s)
    require(isinstance(s, str) and s and not p.is_absolute() and all(x not in ('.','..') for x in s.split('/')), 'MUTABLE_PATH_INVALID')
    return p

def dependency_link_error(root, link):
    """Return escape/invalid or None; inspect each component even after ENOENT.

    Missing contained targets are inert only while the protected tree stays
    unchanged. Absolute links, escapes, unreadable paths and loops fail closed.
    """
    root = Path(root).resolve(strict=True)
    link = Path(link).absolute()
    try: parts = list(link.relative_to(root).parts[:-1])
    except ValueError: return 'escape'
    try: target = os.readlink(link)
    except OSError: return 'invalid'
    if os.path.isabs(target) or not within(Path(os.path.normpath(os.path.join(str(link.parent), target))), root):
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

def manifest(root, exclude=(), symlinks=True, internal_links=False):
    """Hash all entries without following symlinks. Refuse special files."""
    root = Path(root); out = {}
    excludes = [Path(x) for x in exclude]
    def walk(p, rel):
        if rel != Path('.') and any(rel == x or x in rel.parents for x in excludes): return
        st = p.lstat(); mode = stat.S_IMODE(st.st_mode)
        rec = {'mode': mode, 'uid': st.st_uid, 'gid': st.st_gid}
        if stat.S_ISREG(st.st_mode):
            rec.update(type='file', size=st.st_size, sha256=digest_file(p))
        elif stat.S_ISDIR(st.st_mode): rec['type'] = 'dir'
        elif stat.S_ISLNK(st.st_mode):
            require(symlinks, 'UNEXPECTED_SYMLINK:'+str(rel))
            target = os.readlink(p); rec.update(type='symlink', target=target)
            if internal_links:
                error = dependency_link_error(root, p)
                require(error is None, ('DEPENDENCY_LINK_ESCAPES:' if error == 'escape' else 'DEPENDENCY_LINK_INVALID:')+str(rel))
        else: raise Failure('UNSUPPORTED_FILE_TYPE:'+str(rel))
        out[str(rel)] = rec
        if rec['type'] == 'dir':
            for child in sorted(p.iterdir(), key=lambda x: x.name): walk(child, rel / child.name)
    walk(root, Path('.'))
    return out

def manifest_hash(m): return hashlib.sha256(json.dumps(m, sort_keys=True, separators=(',',':')).encode()).hexdigest()

def store_manifest(path, m):
    path.write_text(json.dumps(m, sort_keys=True, indent=2)+'\n'); os.chmod(path, 0o600)
    fsync_file(path)

def fsync_file(p):
    fd=os.open(p,os.O_RDONLY); os.fsync(fd); os.close(fd)
def fsync_dir(p): fsync_file(p)

def copy_tree(src, dst):
    """Retain modes, ownership, links and bytes. Dest must be new."""
    src=Path(src); dst=Path(dst); require(not dst.exists() and not dst.is_symlink(), 'DESTINATION_EXISTS')
    def own(s,d):
        st=s.lstat(); os.chown(d, st.st_uid, st.st_gid, follow_symlinks=False)
    def rec(s,d):
        st=s.lstat()
        if stat.S_ISLNK(st.st_mode): os.symlink(os.readlink(s),d); own(s,d)
        elif stat.S_ISDIR(st.st_mode):
            d.mkdir(mode=stat.S_IMODE(st.st_mode))
            for c in sorted(s.iterdir(),key=lambda x:x.name): rec(c,d/c.name)
            shutil.copystat(s,d,follow_symlinks=False); own(s,d)
        elif stat.S_ISREG(st.st_mode):
            with s.open('rb') as a, d.open('xb') as b:
                shutil.copyfileobj(a,b,1024*1024); b.flush(); os.fsync(b.fileno())
            shutil.copystat(s,d,follow_symlinks=False); own(s,d)
        else: raise Failure('UNSUPPORTED_FILE_TYPE:'+str(s))
    rec(src,dst)

def copy_checked(src,dst,expected=None,links=True,internal=False):
    before=manifest(src,symlinks=links,internal_links=internal)
    if expected is not None: require(before==expected,'SOURCE_CHANGED:'+str(src))
    copy_tree(src,dst)
    require(manifest(dst,symlinks=links,internal_links=internal)==before,'COPY_VERIFY_FAILED:'+str(src))
    require(manifest(src,symlinks=links,internal_links=internal)==before,'SOURCE_CHANGED_DURING_COPY:'+str(src))
    return before

def tree_budget(m, block):
    # Conservative logical bytes, directory/symlink block, plus per-entry metadata block.
    return sum(((((r.get('size',0)+block-1)//block)*block if r['type']=='file' else block)+block) for r in m.values()),len(m)

def exchange(a,b):
    libc=ctypes.CDLL(None,use_errno=True); fn=libc.renameat2
    fn.argtypes=[ctypes.c_int,ctypes.c_char_p,ctypes.c_int,ctypes.c_char_p,ctypes.c_uint]; fn.restype=ctypes.c_int
    if fn(-100,os.fsencode(a),-100,os.fsencode(b),2)!=0:
        e=ctypes.get_errno(); raise OSError(e,os.strerror(e))
    fsync_dir(Path(a).parent); fsync_dir(Path(b).parent)

class NoHealthRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def http(url):
    try:
        # Keep the configured public release endpoint; never silently follow a
        # redirect or replace a denied release check with another health route.
        # This is the same User-Agent and cache policy used by the observed
        # successful public release probe, not an authentication credential.
        req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0','Cache-Control':'no-cache','Accept':'application/json'})
        with urllib.request.build_opener(NoHealthRedirect()).open(req,timeout=4) as r:
            require(r.status==200,'HEALTH_HTTP_'+str(r.status))
            require(not r.headers.get('Location'),'HEALTH_REDIRECT')
            body=r.read(65537); require(len(body)<=65536,'HEALTH_RESPONSE_TOO_LARGE')
            payload=json.loads(body); require(isinstance(payload,dict),'HEALTH_RESPONSE_INVALID'); return payload
    except Failure: raise
    except urllib.error.HTTPError as e:
        e.close(); raise Failure('HEALTH_HTTP_'+str(e.code))
    except Exception as e: raise Failure('HEALTH_FAILED:'+type(e).__name__)

def supervised_liveness_url(release_url):
    # The supervised controller configures this exact public release path. Use
    # its same origin for the known read-only tRPC liveness procedure; a 200
    # from the SPA fallback at /api/health is not a health response.
    try: parts=urllib.parse.urlsplit(release_url)
    except ValueError: raise Failure('HEALTH_URL_INVALID')
    require(parts.scheme in ('http','https') and parts.netloc and parts.path=='/__release'
            and not parts.query and not parts.fragment and not parts.username and not parts.password,
            'HEALTH_URL_INVALID')
    query=urllib.parse.urlencode({'input':json.dumps({'json':{'timestamp':0}},separators=(',',':'))})
    return urllib.parse.urlunsplit((parts.scheme,parts.netloc,'/api/trpc/system.health',query,''))

def check_liveness(url):
    try: obj=http(url)
    except Failure as e: raise Failure('LIVENESS_'+str(e))
    result=obj.get('result'); data=result.get('data') if isinstance(result,dict) else None
    value=data.get('json') if isinstance(data,dict) else None
    require(isinstance(value,dict) and value.get('ok') is True,'LIVENESS_RESPONSE_INVALID')

def wait_health(url, field, expected, timeout, liveness_url=None):
    until=time.monotonic()+timeout; last='HEALTH_FAILED'
    while time.monotonic()<until:
        try:
            obj=http(url)
            require(obj.get(field)==expected,'HEALTH_VERSION_MISMATCH')
            if liveness_url: check_liveness(liveness_url)
            return
        except Failure as e: last=str(e); time.sleep(.25)
    raise Failure(last)

class PM2:
    def __init__(self,c,app):
        self.bin=str(canonical(c['pm2_bin'])); self.home=canonical(c['pm2_home']); self.name=c['pm2_name']; self.app=app
        self.env={'PATH':c['path'],'HOME':str(canonical(c['home'])),'PM2_HOME':str(self.home),'LC_ALL':'C','NO_COLOR':'1'}
        if c.get('tmpdir'): self.env['TMPDIR']=str(canonical(c['tmpdir']))
        self.expected={}; self.original_env=None; self.node_path=None; self.node_sha=None
    def run(self,*args):
        # Do not let a dead daemon be automatically replaced by an empty daemon.
        sock=self.home/'rpc.sock'; require(sock.is_socket(),'PM2_DAEMON_UNAVAILABLE')
        probe=socket.socket(socket.AF_UNIX); probe.settimeout(2)
        try: probe.connect(str(sock))
        except OSError: raise Failure('PM2_DAEMON_UNAVAILABLE')
        finally: probe.close()
        try: p=subprocess.run([self.bin,*args],env=self.env,text=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=45)
        except Exception as e: raise Failure('PM2_COMMAND_FAILED:'+type(e).__name__)
        require(p.returncode==0,'PM2_COMMAND_FAILED:'+args[0])
        return p.stdout
    def inspect(self, online=True):
        try: rows=json.loads(self.run('jlist'))
        except (ValueError,TypeError): raise Failure('PM2_JLIST_INVALID')
        matches=[x for x in rows if x.get('name')==self.name]; require(len(matches)==1,'PM2_APP_NOT_UNIQUE')
        row=matches[0]; e=row.get('pm2_env',{}); pid=row.get('pid',0)
        require(e.get('pm_cwd')==str(self.app) and e.get('pm_exec_path')==str(self.app/'dist/index.js'),'PM2_TARGET_MISMATCH')
        require(e.get('exec_mode')=='fork_mode' and str(e.get('instances'))=='1' and not e.get('watch'), 'PM2_MODE_MISMATCH')
        require(e.get('status')==('online' if online else 'stopped'), 'PM2_STATUS_MISMATCH')
        if online:
            require(isinstance(pid,int) and pid>0, 'PM2_PID_INVALID')
            try:
                require(Path('/proc/%d/cwd'%pid).resolve()==self.app,'PM2_CWD_MISMATCH')
                exe=Path('/proc/%d/exe'%pid).resolve(strict=True)
                require(exe.name=='node','PM2_PROCESS_NOT_NODE')
                cmd=Path('/proc/%d/cmdline'%pid).read_bytes().split(b'\0'); text=[x.decode() for x in cmd if x]
                require(text in [[str(exe),str(self.app/'dist/index.js')],['node '+str(self.app/'dist/index.js')]],'PM2_COMMANDLINE_MISMATCH')
                raw=Path('/proc/%d/environ'%pid).read_bytes()
                volatile={'created_at','exit_code','merge_logs','node_version','pm_uptime','prev_restart_delay','restart_time','unstable_restarts','version'}
                pairs=sorted(x for x in raw.split(b'\0') if x and x.split(b'=',1)[0].decode(errors='replace') not in volatile)
                env_hash=hashlib.sha256(b'\0'.join(pairs)).hexdigest()
                node_hash=digest_file(exe)
                if self.original_env is None:
                    self.original_env=raw; self.env_hash=env_hash; self.node_path=exe; self.node_sha=node_hash
                else:
                    require(env_hash==self.env_hash,'PM2_APPLICATION_ENVIRONMENT_CHANGED')
                    require(exe==self.node_path and node_hash==self.node_sha,'NODE_RUNTIME_CHANGED')
            except OSError: raise Failure('PM2_PROCESS_UNAVAILABLE')
        profile={k:e.get(k) for k in ('pm_cwd','pm_exec_path','exec_mode','instances','watch','exec_interpreter','args','node_args','interpreter_args','autorestart')}
        if self.expected: require(profile==self.expected,'PM2_LAUNCH_PROFILE_CHANGED')
        else: self.expected=profile
        return pid
    def stop(self): self.run('stop',self.name); self.inspect(False)
    def reload(self): self.run('reload',self.name); return self.inspect(True)

def schema_gate(c):
    cmd=c['schema_command']; require(isinstance(cmd,list) and cmd and all(isinstance(x,str) and x for x in cmd), 'SCHEMA_COMMAND_INVALID')
    # The caller provisions CV_SCHEMA_INSPECTOR_DATABASE_URL; do not write it to evidence.
    try: p=subprocess.run(cmd,cwd=c['schema_cwd'],text=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=90)
    except Exception as e: raise Failure('SCHEMA_GATE_UNAVAILABLE:'+type(e).__name__)
    if p.returncode:
        # Only accept a fixed-format error code from inspector; never echo connection details.
        import re
        m=re.search(r'BODY_CINEMA_PHASE_A_[A-Z0-9_]+',p.stderr)
        raise Failure('SCHEMA_GATE_FAILED:'+(m.group(0) if m else 'INSPECTION_FAILED'))
    require(p.stdout.strip()=='SCHEMA_VERIFIED_READ_ONLY', 'SCHEMA_GATE_INVALID_RESPONSE')

def app_paths(c):
    app=canonical(c['app_root']); candidate=canonical(c['candidate_root'])
    require(app.is_dir() and candidate.is_dir() and not within(candidate,app) and not within(app,candidate),'PATH_LAYOUT_INVALID')
    live=app/'dist'; source=candidate/'dist'
    require(live.is_dir() and not live.is_symlink() and source.is_dir() and not source.is_symlink(), 'DIST_INVALID')
    mut=[validate_rel(x) for x in c.get('mutable_dist_paths',MUTABLE_DEFAULT)]
    require(set(mut)>=set(map(Path,MUTABLE_DEFAULT)), 'MUTABLE_PATHS_INCOMPLETE')
    for a in mut:
        for b in mut:
            require(a==b or (a not in b.parents and b not in a.parents),'MUTABLE_PATHS_OVERLAP')
    return app,candidate,live,source,mut

def regular_media(root):
    if not root.exists(): return {}
    require(root.is_dir() and not root.is_symlink(),'MEDIA_DIRECTORY_INVALID:'+str(root))
    return manifest(root,symlinks=False)

def media_anchor(live,rel,stage):
    p=live/rel
    # Parent components must be real directories to avoid accidental escape.
    for par in list(rel.parents)[-2::-1]:
        if str(par)=='.': continue
        cur=live/par; require(cur.is_dir() and not cur.is_symlink(),'MEDIA_PARENT_INVALID:'+str(par))
    if p.is_symlink():
        target=p.resolve(strict=True); require(target.is_dir() and not within(target,live),'MEDIA_LINK_INVALID:'+str(rel)); return target, target
    if p.exists(): require(p.is_dir(),'MEDIA_DIRECTORY_INVALID:'+str(rel))
    # Physically present/missing media remain in the old tree, which will move to stage.
    return p,stage/rel

def check_media(source,target,rel):
    cm=regular_media(source); lm=regular_media(target)
    for path,rec in cm.items():
        if path=='.' or path not in lm: continue
        old=lm[path]
        require(rec['type']==old['type'], 'MEDIA_COLLISION:'+str(rel/path))
        if rec['type']=='file': require(rec['sha256']==old['sha256'] and rec['size']==old['size'],'MEDIA_COLLISION:'+str(rel/path))
    return cm,lm

def hosted_video_contract(candidate, c):
    """Read the archive-verified metadata from the protected workspace, not config."""
    p=candidate/'dist/.hosted-build-metadata.json'
    if not os.path.lexists(p) and not c.get('_supervised'): return None, None
    try:
        fd=os.open(p,os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK)
        with os.fdopen(fd,'rb') as f:
            s=os.fstat(f.fileno())
            require(stat.S_ISREG(s.st_mode) and s.st_nlink==1 and s.st_uid==os.geteuid()
                    and not s.st_mode&0o022 and s.st_size<=16384,'OMITTED_METADATA_INVALID')
            raw=f.read(16385)
        data=json.loads(raw)
    except (OSError,ValueError,TypeError): raise Failure('OMITTED_METADATA_INVALID')
    require(isinstance(data,dict) and data.get('commit')==c['candidate_health_value'],'OMITTED_METADATA_INVALID')
    mode=data.get('video_mode'); entries=data.get('omitted_videos')
    require(mode in ('include','exclude') and isinstance(entries,list),'OMITTED_METADATA_INVALID')
    if mode=='include':
        require(not entries,'OMITTED_METADATA_INVALID'); return raw, None
    seen={}
    for item in entries:
        require(isinstance(item,dict) and item.get('type') in ('dir','file'),'OMITTED_METADATA_INVALID')
        p=item.get('path'); typ=item['type']
        require(isinstance(p,str) and (p=='.' or (p and not p.startswith('/') and '\\' not in p
                and all(x not in ('','.','..') for x in p.split('/'))
                and all(ord(x)>=32 and ord(x)!=127 for x in p))),'OMITTED_METADATA_INVALID')
        require(set(item)==({'path','type'} if typ=='dir' else {'path','type','size','sha256'}) and p not in seen,'OMITTED_METADATA_INVALID')
        if typ=='file':
            require(type(item['size']) is int and item['size']>=0 and isinstance(item['sha256'],str)
                    and re.fullmatch(r'[a-f0-9]{64}',item['sha256']) is not None,'OMITTED_METADATA_INVALID')
        seen[p]=item
    require(seen.get('.')=={'path':'.','type':'dir'} and any(x['type']=='file' for x in entries),'OMITTED_METADATA_INVALID')
    for p in seen:
        if p!='.': require(seen.get(p.rpartition('/')[0] or '.',{}).get('type')=='dir','OMITTED_METADATA_INVALID')
    return raw, entries

def verify_omitted_videos(live, source, entries, stage):
    """Read fixed live public/videos; do not follow any descendant link or alter media."""
    if entries is None: return
    rel=Path('public/videos')
    require(not os.path.lexists(source/rel),'OMITTED_CANDIDATE_VIDEO_PRESENT')
    try:
        target,_=media_anchor(live,rel,stage)
        rootfd=os.open(target,os.O_RDONLY|os.O_DIRECTORY|os.O_NOFOLLOW)
        try:
            rootst=os.fstat(rootfd)
            for item in entries:
                if item['path']=='.': continue
                components=item['path'].split('/'); chain=[]; parent=rootfd
                try:
                    for name in components[:-1]:
                        child=os.open(name,os.O_RDONLY|os.O_DIRECTORY|os.O_NOFOLLOW,dir_fd=parent)
                        chain.append((parent,name,child,os.fstat(child))); parent=child
                    name=components[-1]
                    flags=os.O_RDONLY|os.O_NOFOLLOW|os.O_NONBLOCK
                    if item['type']=='dir': flags|=os.O_DIRECTORY
                    fd=os.open(name,flags,dir_fd=parent)
                    try:
                        before=os.fstat(fd)
                        if item['type']=='dir': require(stat.S_ISDIR(before.st_mode),'OMITTED_VIDEO_MISMATCH')
                        else:
                            require(stat.S_ISREG(before.st_mode) and before.st_size==item['size'],'OMITTED_VIDEO_MISMATCH')
                            h=hashlib.sha256()
                            with os.fdopen(os.dup(fd),'rb') as f:
                                for block in iter(lambda:f.read(1024*1024),b''): h.update(block)
                            digest=h.hexdigest()
                            require(digest==item['sha256'],'OMITTED_VIDEO_MISMATCH')
                        after=os.fstat(fd); current=os.stat(name,dir_fd=parent,follow_symlinks=False)
                        identity=lambda s:(s.st_dev,s.st_ino,s.st_mode,s.st_size,s.st_mtime_ns,s.st_ctime_ns)
                        require(identity(before)==identity(after)==identity(current),'OMITTED_VIDEO_CHANGED')
                        for pfd,n,cfd,prior in chain:
                            now=os.stat(n,dir_fd=pfd,follow_symlinks=False)
                            require((prior.st_dev,prior.st_ino)==(now.st_dev,now.st_ino),'OMITTED_VIDEO_CHANGED')
                    finally: os.close(fd)
                finally:
                    for _,_,child,_ in reversed(chain): os.close(child)
            now=os.stat(target,follow_symlinks=False)
            require((rootst.st_dev,rootst.st_ino)==(now.st_dev,now.st_ino),'OMITTED_VIDEO_CHANGED')
            current,_=media_anchor(live,rel,stage)
            currentst=current.stat()
            require((rootst.st_dev,rootst.st_ino)==(currentst.st_dev,currentst.st_ino),'OMITTED_VIDEO_CHANGED')
        finally: os.close(rootfd)
    except OSError as e: raise Failure('OMITTED_VIDEO_UNAVAILABLE') from e

def add_media(src,dst,cm,adds):
    if not dst.exists(): dst.mkdir(parents=True,exist_ok=True)
    # Publish a second inode exclusively: the retained snapshot must never
    # share an inode with a writable live file.
    for path,rec in cm.items():
        if path=='.': continue
        dest=dst/path
        if rec['type']=='dir':
            if not dest.exists(): dest.mkdir(mode=rec['mode'])
            require(dest.is_dir() and not dest.is_symlink(),'MEDIA_COLLISION:'+str(dest))
        else:
            if dest.exists():
                require(not dest.is_symlink() and dest.is_file() and digest_file(dest)==rec['sha256'],'MEDIA_COLLISION:'+str(dest)); continue
            save=adds/'retained'/path; save.parent.mkdir(parents=True,exist_ok=True)
            publish=adds/'publish-inode'/path; publish.parent.mkdir(parents=True,exist_ok=True)
            copy_tree(src/path,save)
            require(digest_file(save)==rec['sha256'],'CANDIDATE_MEDIA_CHANGED')
            copy_tree(save,publish)
            require(digest_file(publish)==rec['sha256'],'CANDIDATE_MEDIA_CHANGED')
            require((save.stat().st_dev,save.stat().st_ino)!=(publish.stat().st_dev,publish.stat().st_ino)
                    and save.stat().st_nlink==1 and publish.stat().st_nlink==1,'MEDIA_COPY_NOT_INDEPENDENT')
            fsync_file(save); fsync_file(publish)
            fsync_dir(save.parent); fsync_dir(publish.parent)
            try: os.link(publish,dest,follow_symlinks=False)
            except FileExistsError: raise Failure('MEDIA_CONCURRENT_CREATE:'+str(dest))
            except OSError as e:
                if e.errno==errno.EXDEV: raise Failure('MEDIA_DIFFERENT_FILESYSTEM:'+str(dest))
                raise
            fsync_dir(dest.parent)

def notify(c,event,**details):
    if not c.get('_supervised'): return
    print(json.dumps(dict(event=event,**details)),flush=True)
    line=sys.stdin.readline()
    require(bool(line),'SUPERVISOR_DISCONNECTED')
    reply=json.loads(line)
    require(reply.get('ok') is True,'SUPERVISOR_REJECTED:'+str(reply.get('code','UNKNOWN')))

def copy_immutable(src,dst,mut):
    # Snapshot replaced bytes only. Mutable roots stay on their original inodes.
    src=Path(src); dst=Path(dst)
    def rec(s,d,rel):
        if rel in mut or any(x in rel.parents for x in mut): return
        st=s.lstat()
        if stat.S_ISDIR(st.st_mode):
            d.mkdir(mode=stat.S_IMODE(st.st_mode)); os.chown(d,st.st_uid,st.st_gid)
            for child in sorted(s.iterdir(),key=lambda x:x.name): rec(child,d/child.name,rel/child.name)
            shutil.copystat(s,d); os.chown(d,st.st_uid,st.st_gid)
        else: copy_tree(s,d)
    rec(src,dst,Path('.'))

def make_stage_root(source,stage):
    meta=source.stat()
    stage.mkdir(mode=stat.S_IMODE(meta.st_mode)); os.chown(stage,meta.st_uid,meta.st_gid)
    os.chmod(stage,stat.S_IMODE(meta.st_mode))  # mkdir's mode is filtered by the supervisor umask.

def txn(c):
    app,candidate,live,source,mut=app_paths(c)
    txbase=app/'.cv-transactions'; txbase.mkdir(mode=0o700,exist_ok=True)
    require(txbase.is_dir() and not txbase.is_symlink(),'TRANSACTION_ROOT_INVALID')
    fd=os.open(txbase/'deployment.lock',os.O_CREAT|os.O_RDWR|os.O_NOFOLLOW,0o600)
    try:
        try: fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError: raise Failure('DEPLOYMENT_LOCK_BUSY')
        if not c.get('_supervised'): schema_gate(c) # supervised controller already ran both real read-only gates under its lock
        return locked_txn(c,app,candidate,live,source,mut,txbase)
    finally: os.close(fd)

def locked_txn(c,app,candidate,live,source,mut,txbase):
    pm=PM2(c,app); old_pid=pm.inspect(); health=c['health_url']; field=c['health_field']
    liveness=supervised_liveness_url(health) if c.get('_supervised') else None
    old_marker=http(health).get(field); require(isinstance(old_marker,str) and old_marker,'OLD_HEALTH_MARKER_INVALID')
    if liveness: check_liveness(liveness)
    expected=c['candidate_health_value']; require(isinstance(expected,str) and expected,'CANDIDATE_HEALTH_MARKER_INVALID')
    video_metadata, omitted_videos=hosted_video_contract(candidate,c)
    if omitted_videos is not None:
        require(Path('public/videos') in mut,'OMITTED_VIDEO_MUTABLE_PATH_REQUIRED')
        verify_omitted_videos(live,source,omitted_videos,txbase/'placeholder')
    for f in ['package.json','pnpm-lock.yaml']:
        a=app/f; b=candidate/f
        require(a.is_file() and not a.is_symlink() and b.is_file() and not b.is_symlink() and a.read_bytes()==b.read_bytes(),'RUNTIME_MANIFEST_MISMATCH:'+f)
    deps=app/'node_modules'; require(deps.is_dir() and not deps.is_symlink(),'DEPENDENCIES_INVALID')
    # Validate current/candidate contents before any app mutation. Other dist symlinks are unsupported.
    live_imm=manifest(live,exclude=mut,symlinks=False); cand_imm=manifest(source,exclude=mut,symlinks=False)
    dependencies=manifest(deps,internal_links=True)
    node_manifest=manifest(pm.node_path)
    src_manifest=manifest(source,symlinks=False)
    media_data=[]
    for rel in mut:
        current,_=media_anchor(live,rel,txbase/'placeholder'); cm,lm=check_media(source/rel,current,rel); media_data.append((rel,cm,lm))
    st=os.statvfs(app); b=st.f_frsize or st.f_bsize
    # One immutable old backup + immutable candidate staging + at most one copy
    # each of retained and published candidate media, while old mutable inodes stay in place.
    sizes=[tree_budget(x,b) for x in [live_imm,cand_imm]+[cm for _,cm,_ in media_data for _ in range(2)]]
    inventory_bytes=2*sum(len(json.dumps(x)) for x in (live_imm,cand_imm,dependencies,src_manifest))
    need_bytes=sum(v[0] for v in sizes)+inventory_bytes+int(c.get('headroom_bytes',536870912))+16*1024*1024
    need_inodes=sum(v[1] for v in sizes)+int(c.get('headroom_inodes',10000))+256
    require(st.f_bavail*b>=need_bytes,'CAPACITY_BYTES_INSUFFICIENT:need=%d:free=%d'%(need_bytes,st.f_bavail*b))
    require(st.f_favail>=need_inodes,'CAPACITY_INODES_INSUFFICIENT:need=%d:free=%d'%(need_inodes,st.f_favail))
    require(int(c.get('headroom_bytes',536870912))>=0 and int(c.get('headroom_inodes',10000))>=0,'CAPACITY_HEADROOM_INVALID')
    tx=txbase/('%d-%s'%(time.time_ns(),os.urandom(4).hex())); tx.mkdir(mode=0o700)
    journal=tx/'events.jsonl'
    def log(event,**fields):
        with journal.open('a') as f:
            f.write(json.dumps(dict(event=event,time_ns=time.time_ns(),**fields),sort_keys=True)+'\n'); f.flush(); os.fsync(f.fileno())
        fsync_dir(tx)
    log('PREFLIGHT',old_pid=old_pid,old_marker=old_marker,available_bytes=st.f_bavail*b,required_bytes=need_bytes,available_inodes=st.f_favail,required_inodes=need_inodes)
    stopped=False; swapped=False; stage=tx/'stage-dist'; backup=tx/'backup'; adds=tx/'media-additions'
    try:
        notify(c,'activation_intent',transaction=str(tx))
        stopped=True; pm.stop(); log('STOPPED')
        require(manifest(live,exclude=mut,symlinks=False)==live_imm and manifest(deps,internal_links=True)==dependencies,'LIVE_CHANGED_BEFORE_SNAPSHOT')
        backup.mkdir(); adds.mkdir()
        copy_immutable(live,backup/'dist',mut)
        require(manifest(backup/'dist',symlinks=False)==live_imm,'COPY_VERIFY_FAILED')
        require(manifest(live,exclude=mut,symlinks=False)==live_imm,'SOURCE_CHANGED_DURING_COPY')
        fd=os.open(backup/'process-environment.bin',os.O_CREAT|os.O_EXCL|os.O_WRONLY,0o600)
        with os.fdopen(fd,'wb') as f: f.write(pm.original_env); f.flush(); os.fsync(f.fileno())
        store_manifest(tx/'pm2-launch-profile.json',pm.expected)
        for name in ('package.json','pnpm-lock.yaml'):
            copy_tree(app/name,backup/name)
            require(digest_file(app/name)==digest_file(backup/name),'MANIFEST_BACKUP_MISMATCH')
        store_manifest(tx/'dist-manifest.json',live_imm); store_manifest(tx/'dependency-manifest.json',dependencies)
        store_manifest(tx/'candidate-manifest.json',src_manifest)
        log('BACKUP_VERIFIED',dist_sha256=manifest_hash(live_imm),dependencies_sha256=manifest_hash(dependencies),node_sha256=pm.node_sha,candidate_sha256=manifest_hash(src_manifest))
        # Staging copies non-mutable content only, preserving candidate files without deleting any fixture.
        make_stage_root(source,stage)
        def stage_rec(s,d,rel):
            if rel in mut: return
            if any(x in rel.parents for x in mut): return
            if s.is_dir():
                d.mkdir(mode=stat.S_IMODE(s.stat().st_mode)); os.chown(d,s.stat().st_uid,s.stat().st_gid)
                for child in sorted(s.iterdir(),key=lambda x:x.name): stage_rec(child,d/child.name,rel/child.name)
                shutil.copystat(s,d); os.chown(d,s.stat().st_uid,s.stat().st_gid)
            else: copy_tree(s,d)
        for child in sorted(source.iterdir(),key=lambda x:x.name): stage_rec(child,stage/child.name,Path(child.name))
        for i,(rel,cm,lm) in enumerate(media_data):
            current,after=media_anchor(live,rel,stage)
            # Roots are created in retained old tree; no old file is replaced.
            if not current.exists(): current.mkdir(parents=True,exist_ok=True)
            add_media(source/rel,current,cm,adds/str(i))
            dest=stage/rel; dest.parent.mkdir(parents=True,exist_ok=True); os.symlink(str(after),dest)
        require(manifest(live,exclude=mut,symlinks=False)==live_imm,'LIVE_IMMUTABLE_CHANGED')
        require(manifest(stage,exclude=mut,symlinks=False)==cand_imm,'CANDIDATE_STAGE_MISMATCH')
        require(manifest(source,symlinks=False)==src_manifest,'CANDIDATE_SOURCE_CHANGED')
        require(manifest(deps,internal_links=True)==dependencies,'DEPENDENCIES_CHANGED')
        for name in ('package.json','pnpm-lock.yaml'): require((app/name).read_bytes()==(candidate/name).read_bytes(),'RUNTIME_MANIFEST_CHANGED')
        st=os.statvfs(app); require(st.f_bavail*(st.f_frsize or st.f_bsize)>=int(c.get('headroom_bytes',536870912)) and st.f_favail>=int(c.get('headroom_inodes',10000)),'CAPACITY_HEADROOM_EXHAUSTED')
        old_inode=live.stat().st_ino; new_inode=stage.stat().st_ino
        log('SWAP_INTENT',old_inode=old_inode,candidate_inode=new_inode,live=str(live),stage=str(stage))
        require(hosted_video_contract(candidate,c)[0]==video_metadata,'OMITTED_METADATA_CHANGED')
        verify_omitted_videos(live,source,omitted_videos,stage)
        exchange(live,stage); swapped=True; log('ACTIVATED')
        verify_omitted_videos(live,source,omitted_videos,stage)
        notify(c,'ready',transaction=str(tx)) # guarded candidate may boot only under matching active supervisor
        stopped=False; new_pid=pm.reload()
        wait_health(health,field,expected,int(c.get('health_timeout_seconds',15)),liveness)
        require(manifest(live,exclude=mut,symlinks=False)==cand_imm,'CANDIDATE_IMMUTABLE_CHANGED')
        require(manifest(deps,internal_links=True)==dependencies,'DEPENDENCIES_CHANGED')
        verify_omitted_videos(live,source,omitted_videos,stage)
        notify(c,'verify_candidate',transaction=str(tx),pid=new_pid)
        log('CANDIDATE_CHECKS_PASSED',new_pid=new_pid,marker=expected)
        notify(c,'commit',transaction=str(tx),pid=new_pid)
        return {'status':'DEPLOYED','transaction':str(tx),'old_pid':old_pid,'new_pid':new_pid}
    except Exception as e:
        reason=str(e)
        # renameat2 may have succeeded even if the following directory fsync failed.
        if not swapped and 'old_inode' in locals() and stage.exists() and live.exists():
            swapped=(stage.stat().st_ino==old_inode and live.stat().st_ino==new_inode)
        try: log('FAILURE',reason=reason,swapped=swapped)
        except Exception: pass  # A full evidence disk must not suppress a recovery attempt.
        if swapped:
            try:
                # Stop candidate before restoring. If stop failed, do not swap under a live writer.
                if not stopped: pm.stop(); stopped=True
                # Preserve both old and new mutable media: restore the retained tree by exchange, never copy backups over it.
                require(stage.stat().st_ino==old_inode and live.stat().st_ino==new_inode,'ROLLBACK_INODE_MISMATCH')
                require(manifest(stage,exclude=mut,symlinks=False)==live_imm,'ROLLBACK_ARTIFACT_CHANGED')
                require(manifest(deps,internal_links=True)==dependencies,'ROLLBACK_DEPENDENCIES_CHANGED')
                try: log('ROLLBACK_INTENT')
                except Exception: pass
                exchange(live,stage); swapped=False
                try: log('RESTORED_ARTIFACT')
                except Exception: pass
                stopped=False; pid=pm.reload()
                wait_health(health,field,old_marker,int(c.get('health_timeout_seconds',15)),liveness)
                require(manifest(live,exclude=mut,symlinks=False)==live_imm,'RESTORE_VERIFY_FAILED')
                log('ROLLBACK_VERIFIED',pid=pid); notify(c,'rollback_verified',transaction=str(tx),pid=pid); return {'status':'ROLLED_BACK','transaction':str(tx),'reason':reason,'pid':pid}
            except Exception as restore:
                try: log('ROLLBACK_UNCONFIRMED',reason=str(restore))
                except Exception: pass
                raise Failure('ROLLBACK_UNCONFIRMED:'+reason+':'+str(restore))
        if stopped:
            try:
                stopped=False; pm.reload(); wait_health(health,field,old_marker,int(c.get('health_timeout_seconds',15)),liveness)
                log('OLD_PROCESS_RESTARTED'); notify(c,'rollback_verified',transaction=str(tx),pid=pm.inspect())
            except Exception as restore:
                try: log('RESTART_UNCONFIRMED',reason=str(restore))
                except Exception: pass
                raise Failure('RESTART_UNCONFIRMED:'+reason+':'+str(restore))
        raise Failure(reason)

def main():
    p=argparse.ArgumentParser(); p.add_argument('config'); a=p.parse_args()
    try:
        if a.config=='supervised':
            c=json.loads(sys.stdin.readline()); c['_supervised']=True
        else:
            with open(a.config) as f: c=json.load(f)
        out=txn(c)
        if c.get('_supervised'): print(json.dumps({'event':'result',**out}),flush=True)
        else: print(json.dumps(out))
        return 0 if out['status']=='DEPLOYED' else 2
    except Exception as e:
        # No credentials or command output in the protocol.
        error=str(e)
        if 'c' in locals() and c.get('_supervised'):
            print(json.dumps({'event':'failure','error':error}),flush=True)
        else: print(json.dumps({'status':'FAILED','error':error}),file=sys.stderr)
        return 1
if __name__=='__main__': sys.exit(main())
