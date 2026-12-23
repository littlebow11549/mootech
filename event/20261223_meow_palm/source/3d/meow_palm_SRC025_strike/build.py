"""Split bevelled boards on four oblique planes. Preserve UVs and output indexed 12-part GLBs."""
from pathlib import Path
from collections import defaultdict
import json,struct
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
here=Path(__file__).parent
planes=[([.07,-.12,1],.03),([1,.25,-.08],-.04),([-.17,1,-.03],-.174),([.24,1,.09],.14)]
def cut(faces,axis,h):
    # Per convex board. Intersections form a planar loop including bevels.
    d=np.array(axis);n=d/np.linalg.norm(d)
    out=[[],[]];ring={}
    for f in faces:
        r=f[:,:3]@d-h
        if r.max()<=0 or r.min()>=0:
            out[int(r.max()>0)].append(f);continue
        halves=[[],[]]
        for j,b in enumerate(f):
            a=f[j-1];x,y=r[j-1],r[j]
            if (x>0)!=(y>0):
                v=a+(b-a)*(x/(x-y))
                for s in halves:s.append(v)
                ring[tuple(v[:3].round(6))]=v
            halves[int(y>0)].append(b)
        for k,s in enumerate(halves):
            if len(s)>2:out[k].append(np.array(s))
    if len(ring)>2:
        a=np.array(list(ring.values()));c=a.mean(0)
        u=a[0,:3]-c[:3];v=np.cross(n,u);delta=a[:,:3]-c[:3]
        a=a[np.argsort(np.arctan2(delta@v,delta@u))]
        a[:,8:11]=[1.,.87,.73]
        a[:,-1]=1
        for i in range(2):
            b=a[::1-2*i].copy();b[:,3:6]=n*(1-2*i)
            out[i].append(b)
    return out

def make(key):
    buf=(here.parent/'meow_palm_SRC018_impacts'/('Crate_'+key+'.glb')).read_bytes()
    size=int.from_bytes(buf[12:16],'little');g=json.loads(buf[20:20+size]);data=buf[28+size:]
    old=g['accessors'];views=g['bufferViews'];g['accessors']=[];g['bufferViews']=[];raw=bytearray()
    def read(i):
        a=old[i];v=views[a['bufferView']]
        return np.frombuffer(data,dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],offset=v.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*{'VEC2':2,'VEC3':3,'SCALAR':1}[a['type']]).reshape(a['count'],-1)
    def put(b,target=None):
        j=len(g['bufferViews']);q=dict(buffer=0,byteOffset=len(raw),byteLength=len(b))
        if target:q['target']=target
        g['bufferViews'].append(q);raw.extend(b);raw.extend(bytes(-len(raw)%4));return j
    def attr(a,idx=False):
        a=np.ascontiguousarray(a,dtype='<u2' if idx else '<f4').reshape(len(a),-1);assert np.isfinite(a).all()
        q=dict(bufferView=put(a.tobytes(),34963 if idx else 34962),componentType=5123 if idx else 5126,count=len(a),type={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4'}[a.shape[1]],min=a.min(0).tolist(),max=a.max(0).tolist())
        g['accessors'].append(q);return len(g['accessors'])-1
    for im in g.get('images',[]):
        v=views[im['bufferView']];i=v.get('byteOffset',0);im['bufferView']=put(data[i:i+v['byteLength']])
    # Default scene draws the uncut boards. Only the hit event instantiates scene 1.
    broken=g['meshes'][0]
    g['meshes']=[dict(primitives=[]),broken]
    g['nodes'].append(dict(name='Parts',mesh=1))
    g['scenes'].append(dict(name='Fracture',nodes=[1]))
    chunks=defaultdict(list);total=0
    for p in broken['primitives']:
        a=p['attributes'];pos=read(a['POSITION']);tri=read(p['indices']).ravel().reshape(-1,3)
        q=np.column_stack([pos,read(a['NORMAL']),read(a['TEXCOORD_0']) if 'TEXCOORD_0' in a else np.zeros((len(pos),2)),read(a['COLOR_0'])])
        u,i=np.unique(pos.round(5),axis=0,return_inverse=True);edges=i.ravel()[tri]
        count,comp=connected_components(coo_matrix((np.ones(edges.size),(edges.ravel(),np.roll(edges,1,axis=1).ravel())),shape=(len(u),len(u))),directed=False)
        out=[];grain=np.zeros((len(pos),4))
        for j in range(count):
            vs=u[comp==j];c=(vs.min(0)+vs.max(0))/2
            _,_,basis=np.linalg.svd(vs-c,full_matrices=False)
            uv=(pos-c)@basis[:2].T
            v=np.column_stack([q,uv,np.full(len(q),j+.27),np.zeros(len(q))])
            selected=comp[i.ravel()]==j
            grain[selected]=v[selected,11:15]
            groups=[list(v[tri[comp[edges[:,0]]==j]])]
            for k,(n,d) in enumerate(planes):
                groups=[s for x in groups for s in cut(x,n,d)]
            for k,fs in enumerate(groups):
                part=(k//4)*3+min(2,((k&2)>0)+((k&1)>0))
                for f in fs:
                    for b in range(1,len(f)-1):
                        tr=f[[0,b,b+1]]
                        if np.linalg.norm(np.cross(tr[1,:3]-tr[0,:3],tr[2,:3]-tr[0,:3]))<1e-10:continue
                        out.append(np.column_stack([tr,np.full(3,part)]));chunks[part].extend(tr[:,:3])
        intact=np.column_stack([q,grain])
        base={k:attr(intact[:,a:b]) for k,a,b in [('POSITION',0,3),('NORMAL',3,6),('TEXCOORD_0',6,8),('COLOR_0',8,11),('_GRAIN',11,15)]}
        g['meshes'][0]['primitives'].append(dict(attributes=base,indices=attr(tri.ravel(),True),material=p['material']))
        total+=len(out)
        v,idx=np.unique(np.vstack(out).round(7),axis=0,return_inverse=True)
        assert len(v)<65536
        v[:,3:6]/=np.maximum(1e-7,np.linalg.norm(v[:,3:6],axis=1)[:,None])
        p['attributes']={k:attr(v[:,i:j]) for k,i,j in [('POSITION',0,3),('NORMAL',3,6),('TEXCOORD_0',6,8),('COLOR_0',8,11),('_GRAIN',11,15),('_PIECE',15,16)]}
        p['indices']=attr(idx.ravel(),True)
    assert len(chunks)==12
    g['buffers'][0]['byteLength']=len(raw);hdr=json.dumps(g,separators=(',',':')).encode();hdr+=b' '*(-len(hdr)%4)
    (here/('Crate_'+key+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(hdr)+len(raw),len(hdr),b'JSON')+hdr+struct.pack('<I4s',len(raw),b'BIN\0')+raw)
    print(key,len(chunks),total,len(raw))
for key in ['Wood','Gold']:make(key)
