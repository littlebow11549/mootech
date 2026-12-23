"""Retain the original metre-scale meshes. Bake wear, contact colour and expression deltas."""
from pathlib import Path
import json,struct
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
root=Path(__file__).resolve().parent
def read(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    size=3 if a['type']=='VEC3' else 1
    return np.frombuffer(raw,dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],offset=v.get('byteOffset',0)+a.get('byteOffset',0),count=a['count']*size).reshape(-1,3).copy()
def push(a):
    a=np.ascontiguousarray(a,dtype='<f4')
    ix=len(g['accessors'])
    g['accessors'].append(dict(bufferView=len(g['bufferViews']),componentType=5126,count=len(a),type='VEC3',min=a.min(0).tolist(),max=a.max(0).tolist()))
    g['bufferViews'].append(dict(buffer=0,byteOffset=len(raw),byteLength=a.nbytes,target=34962))
    raw.extend(a.tobytes())
    return ix
def expressions(p,xyz,m):
    idx=read(p['indices'])
    count,ids=connected_components(coo_matrix((np.ones(idx.size),(idx.flatten(),idx[:,[1,2,0]].flatten())),shape=(len(xyz),)*2),directed=False)
    shut=np.zeros_like(xyz);wide=shut.copy()
    for i in range(count):
        sel=ids==i
        v=xyz[sel];x,y,z=v.mean(0)
        if (m==1 and len(v)==188) or (m==3 and len(v)==151) or m==4:
            mid=.226 if x<0 else .216
            shut[sel,1]=(mid-v[:,1])*.94
            wide[sel,1]=(v[:,1]-mid)*.23
            wide[sel,0]=(v[:,0]-x)*(.14 if m==1 else -.13)
        elif m==3 and len(v)==70:
            wide[sel,1]=.024;shut[sel,1]=-.012
        elif abs(x)>.11 and y>.24:
            wide[sel,0]=-x*.085;wide[sel,1]=(v[:,1]-.18)*.145
            shut[sel,1]=-(v[:,1]-.19)*.093
        elif (m==5 and y<.15) or (m==3 and len(v)==229):
            wide[sel,1]=(v[:,1]-.16)*.25
    p['targets']=[dict(POSITION=push(shut)),dict(POSITION=push(wide))]
for name in ['Crate_Wood','Crate_Gold','Mouse_Peek']:
    mouse=name.startswith('Mouse')
    path=root.parent/('meow_palm_SRC010_fit' if mouse else 'meow_palm_SRC005_targets/models')/(name+'.glb')
    b=path.read_bytes();n=int.from_bytes(b[12:16],'little')
    g=json.loads(b[20:20+n]);raw=bytearray(b[28+n:])
    mesh=g['meshes'][0]
    if mouse:mesh.update(weights=[0,0],extras={'targetNames':['Blink','Startled']})
    for p in mesh['primitives']:
        m=p['material'];mat=g['materials'][m]['pbrMetallicRoughness']
        pos=read(p['attributes']['POSITION']);x,y,z=pos.T
        normal=read(p['attributes']['NORMAL'])
        if mouse:
            expressions(p,pos,m)
            value=np.clip(.76+.83*y+normal[:,1]*.11,.48,1) if m in (0,1) else np.ones(len(x))
            if m==3:mat.update(roughnessFactor=.21)
        else:
            edge=np.sort(np.abs(pos),axis=1)[:,1]
            detail=np.sin(x*65+z*47+y*91)*np.sin(y*56-x*26+z*44)
            value=np.clip(.86+.24*y+.12*normal[:,1]+.065*detail-.14*(edge>.38),.42,1)
            if name=='Crate_Wood':
                if m==0:mat.update(roughnessFactor=.67,baseColorFactor=[1,.88,.73,1])
                if m==2:mat.update(baseColorFactor=[.52,.39,.32,1])
                if m==3:mat.update(baseColorFactor=[.72,.69,.62,1],metallicFactor=.65,roughnessFactor=.28)
            else:
                mat.update(metallicFactor=[.53,.63,.72][m],roughnessFactor=[.4,.29,.2][m])
        p['attributes']['COLOR_0']=push(np.repeat(value[:,None],3,axis=1))
    g['buffers'][0]['byteLength']=len(raw)
    h=json.dumps(g,separators=(',',':')).encode();h+=b' '*(-len(h)%4)
    (root/(name+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(h)+len(raw),len(h),b'JSON')+h+struct.pack('<I4s',len(raw),b'BIN\0')+raw)
