import json,struct,copy,hashlib,math
from pathlib import Path
import numpy as np
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation
P=Path(__file__).resolve().parent
DT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32};DIM={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(p):
 f=p.open('rb');h=f.read(20);l=struct.unpack_from('<I',h,12)[0];j=json.loads(f.read(l));b=f.read(8);return j,np.memmap(p,dtype='uint8',mode='r',offset=28+l,shape=(struct.unpack_from('<I',b)[0],))
def arr(j,b,a):
 v=j['accessors'][a];bv=j['bufferViews'][v['bufferView']];d=np.dtype(DT[v['componentType']]);dim=DIM[v['type']];offset=bv.get('byteOffset',0)+v.get('byteOffset',0);stride=bv.get('byteStride',d.itemsize*dim)
 x=np.ndarray((v['count'],dim),dtype=d,buffer=b,offset=offset,strides=(stride,d.itemsize))
 if v.get('normalized') and np.issubdtype(d,np.integer):return x.astype(np.float32)/np.iinfo(d).max
 return x
def quatmat(q):return Rotation.from_quat(q).as_matrix()
def node_matrix(n):
 if 'matrix'in n:return np.array(n['matrix'],float).reshape(4,4).T
 m=np.eye(4);m[:3,:3]=quatmat(n.get('rotation',[0,0,0,1]))@np.diag(n.get('scale',[1,1,1]));m[:3,3]=n.get('translation',[0,0,0]);return m
def write(kind):
 original=P/'originals'/f'{kind}-original.glb';ref=P/'decoded'/('archived-lady.glb' if kind=='lady' else 'rat-weight-reference.glb');j,b=load(original);r,rb=load(ref)
 raw_pr=j['meshes'][0]['primitives'][0];ref_mesh=next(m for m in r['meshes'] if 'tripo_mesh' in m.get('name',''));pr=ref_mesh['primitives'][0]
 raw=arr(j,b,raw_pr['attributes']['POSITION']);pos=arr(r,rb,pr['attributes']['POSITION']);J=arr(r,rb,pr['attributes']['JOINTS_0']).astype(np.uint8);W=arr(r,rb,pr['attributes']['WEIGHTS_0']).astype(np.float32)
 skin=r['skins'][0]; bones=skin['joints'];nJ=len(bones);height=1.2 if kind=='lady' else .5
 # World transform to prior rig dimensions; raw data itself is never re-written.
 N=node_matrix(j['nodes'][0]);M=np.eye(4);s=height/(raw[:,1].max()-raw[:,1].min());M[:3,:3]=s*np.array([[0,0,-1],[0,1,0],[1,0,0]]);M[:3,3]=[0,-raw[:,1].min()*s,-(.09 if kind=='lady' else .045)]
 query_transform=M@N;tree=cKDTree(pos)
 outJ=np.zeros((len(raw),4),dtype=np.uint8);outW=np.zeros((len(raw),4),dtype='<f4')
 nearest=[]
 for k in range(0,len(raw),100000):
  n=min(100000,len(raw)-k);q=raw[k:k+n].astype(np.float32)@query_transform[:3,:3].T+query_transform[:3,3]
  # Previous lady reference shortened arms; match in weight lookup only, not on rendered geometry.
  if kind=='lady':q[:,0]=np.sign(q[:,0])*np.where(abs(q[:,0])>.23,.23+(abs(q[:,0])-.23)*.78,abs(q[:,0]))
  d,ii=tree.query(q,k=3,workers=5);nearest.append(np.quantile(d[:,0],[.5,.95,.99]).tolist())
  wt=1/(d+.001)**2;wt/=wt.sum(axis=1,keepdims=True)
  accum=np.zeros((n,nJ),np.float32);rows=np.repeat(np.arange(n),12)
  np.add.at(accum,(rows,J[ii].reshape(-1)),(W[ii]*wt[:,:,None]).reshape(-1))
  ids=np.argsort(accum,axis=1)[:,-4:][:,::-1];w=np.take_along_axis(accum,ids,axis=1)
  w/=w.sum(axis=1,keepdims=True)
  outJ[k:k+n]=ids;outW[k:k+n]=w
 print(kind,'weights assigned',len(raw),'median chunk dist',np.median(nearest,axis=0),flush=True)
 extra=bytearray()
 # Preserve the entire original BIN chunk and all existing accessor indices; append skin data only.
 def add(data,ct,ty,count,target=None):
  pad=(-len(extra))%4;extra.extend(b'\0'*pad);off=len(b)+len(extra);data=bytes(data);extra.extend(data)
  v={'buffer':0,'byteOffset':off,'byteLength':len(data)}
  if target:v['target']=target
  j['bufferViews'].append(v);idx=len(j['bufferViews'])-1;j['accessors'].append({'bufferView':idx,'componentType':ct,'count':count,'type':ty});return len(j['accessors'])-1
 raw_pr['attributes']['JOINTS_0']=add(outJ,5121,'VEC4',len(raw),34962);raw_pr['attributes']['WEIGHTS_0']=add(outW,5126,'VEC4',len(raw),34962)
 # Bone hierarchy under a root that converts the canonical skeleton to original Tripo space.
 remap={i:len(j['nodes'])+k for k,i in enumerate(bones)}
 for i in bones:
  node=copy.deepcopy(r['nodes'][i]);node.pop('mesh',None);node.pop('skin',None)
  if 'children'in node:node['children']=[remap[x] for x in node['children'] if x in remap]
  j['nodes'].append(node)
 bone_set=set(bones);children={x for i in bones for x in r['nodes'][i].get('children',[]) if x in bone_set};roots=[i for i in bones if i not in children]
 rig_root=len(j['nodes']);j['nodes'].append({'name':kind+'_OriginalSkinRoot','matrix':np.linalg.inv(M).T.reshape(-1).tolist(),'children':[remap[x] for x in roots]})
 # At bind, jointGlobal * inverseBind equals the unmodified mesh world transform N.
 # Recompute inverse bind from canonical joint globals for exact alignment.
 parents={c:i for i in bones for c in r['nodes'][i].get('children',[]) if c in bone_set}
 def world(i): return (world(parents[i]) if i in parents else np.eye(4))@node_matrix(r['nodes'][i])
 ib=np.stack([(np.linalg.inv(np.linalg.inv(M)@world(i))@N).T for i in bones]).astype('<f4')
 err=max(float(np.max(np.abs((np.linalg.inv(M)@world(i))@ib[k].T-N))) for k,i in enumerate(bones))
 assert err<1e-5,err
 invacc=add(ib,5126,'MAT4',nJ);j['skins']=[{'name':kind+'_OriginalQualitySkin','joints':[remap[i] for i in bones],'inverseBindMatrices':invacc,'skeleton':remap[roots[0]]}]
 j['nodes'][0]['skin']=0;j['scenes'][0]['nodes'].append(rig_root)
 # An isolated 1.6-second rig check: rest, forearm/shoulder bends, rest.
 # This is a QA pose, not a replacement for the game's existing dance animations.
 times=np.array([0,.8,1.6],dtype='<f4');timeacc=add(times,5126,'SCALAR',3);j['accessors'][timeacc]['min']=[0];j['accessors'][timeacc]['max']=[1.6]
 channels=[];samplers=[]
 for name,angles in [('UpperArm.L',[0,0,-35]),('Forearm.L',[25,0,0]),('UpperArm.R',[0,0,25]),('Head',[0,12,0])]:
  i=next(n for n in bones if r['nodes'][n].get('name')==name);start=np.array(r['nodes'][i].get('rotation',[0,0,0,1]),float);mid=(Rotation.from_quat(start)*Rotation.from_euler('xyz',angles,degrees=True)).as_quat()
  vals=np.array([start,mid,start],dtype='<f4');acc=add(vals,5126,'VEC4',3);samplers.append({'input':timeacc,'output':acc,'interpolation':'LINEAR'});channels.append({'sampler':len(samplers)-1,'target':{'node':remap[i],'path':'rotation'}})
 j['animations']=[{'name':'Rig_Check','channels':channels,'samplers':samplers}]
 j['asset']['generator']='Tripo original preserved; existing 18-joint rig weight transfer, Meow Palm QA'
 j['asset'].setdefault('extras',{})['originalSha256']=hashlib.sha256(original.read_bytes()).hexdigest()
 extra.extend(b'\0'*(-len(extra)%4));j['buffers'][0]['byteLength']=len(b)+len(extra);js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
 dst=P/f'{kind}-original-rigged.glb'
 with dst.open('wb') as f:f.write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(b)+len(extra)));f.write(struct.pack('<I4s',len(js),b'JSON'));f.write(js);f.write(struct.pack('<I4s',len(b)+len(extra),b'BIN\0'));f.write(b);f.write(extra)
 # Independently verify entire original BIN bytes (all original position/normal/UV/index/image material bytes) are unchanged.
 jj,bb=load(dst);assert np.array_equal(bb[:len(b)],b)
 assert np.allclose(outW.sum(axis=1),1,atol=1e-6)
 print(kind,dst.stat().st_size,'original BIN identical',len(b), 'max bind error',err,'joints',nJ,flush=True)
 return dict(kind=kind,rawVertices=len(raw),triangles=jj['accessors'][raw_pr['indices']]['count']//3,joints=nJ,skin='transferred from archived 18-joint reference; not Tripo Auto Rig',bindError=err,rawBinPreserved=True,rawSHA=j['asset']['extras']['originalSha256'],file=dst.name,fileBytes=dst.stat().st_size,nearestMedian=np.median(nearest,axis=0).tolist())
import sys
results=[]
for k in sys.argv[1:] or ['lady','rat']:results.append(write(k))
(P/'rig-audit.json').write_text(json.dumps(results,indent=2))
