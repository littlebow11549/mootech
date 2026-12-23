import json,struct,bpy,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
p=Path(__file__).resolve().parent;f=(p/'porter-original.glb').open('rb');f.read(12);l,_=struct.unpack('<II',f.read(8));j=json.loads(f.read(l));l,_=struct.unpack('<II',f.read(8));b=f.read(l)
pr=j['meshes'][0]['primitives'][0]
def get(i):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];return np.frombuffer(b,dtype=dtype,count=a['count']*n,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n)
v=get(pr['attributes']['POSITION']);tri=get(pr['indices']).reshape(-1,3);norms=get(pr['attributes']['NORMAL']);tree=BVHTree.FromPolygons([Vector(a)for a in v],tri.tolist(),all_triangles=True)
for side in [1,-1]:
 print('SIDE',side)
 for kind,xs,zs,y in [('hands',[.335,.35,.365,.38,.395,.405],[-.045,-.03,-.015,0,.015,.03,.045,.06],.45),('feet',[.065,.085,.105,.125,.145,.16],[-.025,0,.025,.05,.075,.10,.12],-.025)]:
  print(kind,zs)
  for x in xs:
   rr=[]
   for z in zs:
    loc,n,idx,dist=tree.ray_cast(Vector((x*side,y,z)),Vector((0,1,0)),.28)
    rr.append(round(loc.y,3)if loc else '--')
   print(x,rr)
print('MOUTH - Z front positions at x 0');
for yy in np.arange(.66,.81,.01):
 loc,n,idx,d=tree.ray_cast(Vector((0,yy,.4)),Vector((0,0,-1)),.5)
 print(round(yy,3),tuple(round(x,3)for x in loc)if loc else None)
from mathutils.geometry import barycentric_transform
ji=get(pr['attributes']['JOINTS_0']);wt=get(pr['attributes']['WEIGHTS_0'])
if np.issubdtype(wt.dtype,np.integer):wt=wt.astype(float)/np.iinfo(wt.dtype).max
spec=[]
for side in [-1,1]:
 for kind,pts,y in [('hand',[(.362,.006,.021,.024,.0115),(.382,-.016,.009,.009,.0048),(.398,-.003,.009,.010,.0048),(.398,.016,.009,.010,.0048),(.382,.035,.009,.009,.0048)],.45),('foot',[(.105,.045,.028,.026,.006),(.073,.090,.010,.010,.0038),(.094,.105,.010,.011,.0038),(.116,.105,.010,.011,.0038),(.137,.086,.010,.010,.0038)],-.025)]:
  for i,(x,z,rx,rz,depth)in enumerate(pts):
   loc,n,idx,d=tree.ray_cast(Vector((x*side,y,z)),Vector((0,1,0)),.28)
   if loc is None:raise RuntimeError('no surface '+str((side,kind,i)))
   if n.y>0:n=-n
   # pad softly embeds in the actual sole
   center=loc+n*depth*(.50 if kind=='hand' and i==0 else .34)
   a,c,d=tri[idx];bary=barycentric_transform(loc,Vector(v[a]),Vector(v[c]),Vector(v[d]),Vector((1,0,0)),Vector((0,1,0)),Vector((0,0,1)))
   weights={}
   for V,fac in zip([a,c,d],bary):
    for J,W in zip(ji[V],wt[V]):weights[int(J)]=weights.get(int(J),0)+max(0,fac)*float(W)
   top=sorted(weights.items(),key=lambda k:-k[1])[:4];total=sum(x[1]for x in top);joints=[x[0]for x in top];weights=[x[1]/total for x in top]
   while len(joints)<4:joints.append(0);weights.append(0)
   spec.append({'name':f'{kind}_{side}_{i}','at':[round(float(q),6)for q in center],'normal':[round(float(q),6)for q in n],'r':[rx,rz,depth],'j':joints,'w':weights})
(p/'paw-spec.json').write_text(json.dumps(spec,indent=2));print('pads',len(spec))
