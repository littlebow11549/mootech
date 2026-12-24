exec(open('bind-original.py').read().split('import sys\nresults=')[0])
results=[]
for kind in ('lady','rat'):
 j,b=load(P/f'{kind}-original-rigged.glb'); orig,ob=load(P/'originals'/f'{kind}-original.glb')
 pr=j['meshes'][0]['primitives'][0]; attr=pr['attributes']; pos=arr(j,b,attr['POSITION']);nor=arr(j,b,attr['NORMAL']); ids=arr(j,b,attr['JOINTS_0']);w=arr(j,b,attr['WEIGHTS_0']); skin=j['skins'][0]; ib=arr(j,b,skin['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
 parents={c:i for i,n in enumerate(j['nodes']) for c in n.get('children',[])}
 def matrices(k):
  nodes=copy.deepcopy(j['nodes'])
  for ch in j['animations'][0]['channels']:
   sm=j['animations'][0]['samplers'][ch['sampler']];nodes[ch['target']['node']]['rotation']=arr(j,b,sm['output'])[k].tolist()
  def world(i):return (world(parents[i]) if i in parents else np.eye(4))@node_matrix(nodes[i])
  return np.linalg.inv(world(0))@np.stack([world(i) for i in skin['joints']])@ib
 rest=matrices(0);mid=matrices(1);end=matrices(2);dp=np.empty_like(pos);dn=np.empty_like(nor);max_rest=0;max_end=0;max_move=0;moved=0;h=float(np.ptp(pos[:,1]))
 for k in range(0,len(pos),80000):
  endk=min(len(pos),k+80000);sl=slice(k,endk);p=pos[sl];n=nor[sl];ii=ids[sl];ww=w[sl]
  def skinpos(m):
   t=np.einsum('nk,nkij->nij',ww,m[ii]);return np.einsum('nij,nj->ni',t[:,:3,:3],p)+t[:,:3,3],t
  r,_=skinpos(rest);e,_=skinpos(end);d,t=skinpos(mid);nn=np.einsum('nij,nj->ni',t[:,:3,:3],n);nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)
  max_rest=max(max_rest,float(np.max(np.linalg.norm(r-p,axis=1))));max_end=max(max_end,float(np.max(np.linalg.norm(e-p,axis=1))));delta=np.linalg.norm(d-p,axis=1);max_move=max(max_move,float(delta.max()));moved+=int((delta>h*.01).sum());dp[sl]=d;dn[sl]=nn
 assert max_rest/h<1e-5 and max_end/h<1e-5 and moved>0
 # Pose proof only, original geometry stored untouched in original-rigged GLB.
 raw=bytearray(ob)
 for label,data in [('POSITION',dp),('NORMAL',dn)]:
  a=orig['accessors'][attr[label]];v=orig['bufferViews'][a['bufferView']];x=np.ndarray(data.shape,dtype='<f4',buffer=raw,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',12),4));x[:]=data
  if 'min' in a:a['min']=data.min(axis=0).tolist()
  if 'max' in a:a['max']=data.max(axis=0).tolist()
 js=json.dumps(orig,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
 with (P/f'{kind}-pose-proof.glb').open('wb') as f:f.write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(raw)));f.write(struct.pack('<I4s',len(js),b'JSON'));f.write(js);f.write(struct.pack('<I4s',len(raw),b'BIN\0'));f.write(raw)
 result=dict(kind=kind,vertices=len(pos),restMaxRelative=max_rest/h,endMaxRelative=max_end/h,peakDisplacementRelative=max_move/h,verticesMovedOver1Percent=moved,weightSumMaxError=float(np.max(abs(w.sum(axis=1)-1))),originalBinaryPreserved=bool(np.array_equal(b[:len(ob)],ob)))
 print(result,flush=True);results.append(result)
 (P/'skin-verification.json').write_text(json.dumps(results,indent=2))
