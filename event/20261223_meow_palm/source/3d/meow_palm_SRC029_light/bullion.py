"""Refit every matching part of the original gold crate, then cut it with the existing SRC025 planes."""
from pathlib import Path
import numpy as np,struct,json
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
here=Path(__file__).parent
def recast():
    b=bytearray((here.parent/'meow_palm_SRC018_impacts/Crate_Gold.glb').read_bytes())
    n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:n+20])
    def read(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
        return np.frombuffer(b,dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],offset=28+n+v.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*{'VEC3':3,'SCALAR':1}[a['type']]).reshape(a['count'],-1)
    for p in g['meshes'][0]['primitives']:
        mat=g['materials'][p['material']]['name']
        pos=read(p['attributes']['POSITION']);normal=read(p['attributes']['NORMAL'])
        u,index=np.unique(pos.round(5),axis=0,return_inverse=True)
        edges=index.ravel()[read(p['indices']).ravel()].reshape(-1,3)
        count,labels=connected_components(coo_matrix((np.ones(edges.size),(edges.ravel(),np.roll(edges,1,axis=1).ravel())),shape=(len(u),len(u))),directed=False)
        for j in range(count):
            ix=labels[index.ravel()]==j
            q=pos[ix];c=(q.min(0)+q.max(0))*.5
            span=np.ptp(q,axis=0);axis=np.argmax(abs(c))
            scale=np.ones(3);offset=np.zeros(3)
            if min(abs(c))>.38:
                if max(span)>.13:scale[:]=1.28
                else:
                    scale[:]=1.37;scale[axis]=1.04
                    offset[axis]=np.sign(c[axis])*.017
            elif max(abs(c))>.4 and max(span)<.4:
                # Raised paw and inset dark border. Preserve the shape of each toe.
                scale[:]=1.14;scale[axis]=1.22
                offset=c*.14;offset[axis]=np.sign(c[axis])*.012
            elif max(span)>.8:
                scale[span<.2]=1.14
            elif max(span)>.5 and min(span)<.03 and mat=='Burnished edge':
                scale[span<.03]=1.55
            pos[ix]=(q-c)*scale+c+offset
            t=normal[ix]/scale
            normal[ix]=t/np.linalg.norm(t,axis=1)[:,None]
    return b
if __name__=='__main__':
    tool=here.parent/'meow_palm_SRC025_strike/build.py'
    code=tool.read_text().replace("buf=(here.parent/'meow_palm_SRC018_impacts'/('Crate_'+key+'.glb')).read_bytes()","buf=recast()")
    assert 'buf=recast()' in code
    exec(compile(code.split("for key in ['Wood','Gold']")[0],str(tool),'exec'))
    make('Gold')
