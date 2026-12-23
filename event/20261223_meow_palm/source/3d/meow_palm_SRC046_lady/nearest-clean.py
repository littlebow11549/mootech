import bpy, numpy as np, math, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import barycentric_transform
from pathlib import Path
p=Path(__file__).resolve().parent
for name in sys.argv[sys.argv.index('--')+1:]:
 bpy.ops.wm.open_mainfile(filepath=str(p/f'{name}-rebaked.blend'))
 lo=next(o for o in bpy.context.scene.objects if o.type=='MESH')
 bpy.ops.import_scene.gltf(filepath=str(p.parent/'tripo-downloads'/f'{name}-preserve.glb'));hi=next(o for o in bpy.context.selected_objects if o.type=='MESH')
 hm=hi.data;hm.calc_loop_triangles();lm=lo.data;lm.calc_loop_triangles()
 hv=[hi.matrix_world@v.co for v in hm.vertices];lv=np.array([lo.matrix_world@v.co for v in lm.vertices]);ht=[tuple(t.vertices) for t in hm.loop_triangles];hu=[tuple(Vector((*hm.uv_layers.active.data[i].uv,0)) for i in t.loops) for t in hm.loop_triangles]
 tree=BVHTree.FromPolygons(hv,ht,all_triangles=True)
 tex=np.load(p/f'{name}-source-albedo.npy');th,tw,_=tex.shape;s=1024 if name=='lady' else 512;out=np.zeros((s,s,4),np.uint8)
 def sample(uv):
  xx=max(0,min(tw-1,uv.x*tw-.5));yy=max(0,min(th-1,uv.y*th-.5));x=int(xx);y=int(yy);u=xx-x;v=yy-y
  return ((1-u)*(1-v)*tex[y,x]+u*(1-v)*tex[y,min(x+1,tw-1)]+(1-u)*v*tex[min(y+1,th-1),x]+u*v*tex[min(y+1,th-1),min(x+1,tw-1)]).astype(np.uint8)
 for k,t in enumerate(lm.loop_triangles):
  uv=np.array([lm.uv_layers.active.data[i].uv[:] for i in t.loops])*s-.5
  x0=max(0,int(np.ceil(uv[:,0].min())));x1=min(s-1,int(np.floor(uv[:,0].max())));y0=max(0,int(np.ceil(uv[:,1].min())));y1=min(s-1,int(np.floor(uv[:,1].max())))
  if x0>x1 or y0>y1:continue
  a,b,c=uv;den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
  if abs(den)<1e-8:continue
  xx,yy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w0=((b[1]-c[1])*(xx-c[0])+(c[0]-b[0])*(yy-c[1]))/den;w1=((c[1]-a[1])*(xx-c[0])+(a[0]-c[0])*(yy-c[1]))/den;w2=1-w0-w1;sel=(w0>=-1e-6)&(w1>=-1e-6)&(w2>=-1e-6)
  v0,v1,v2=lv[list(t.vertices)]
  points=w0[sel,None]*v0+w1[sel,None]*v1+w2[sel,None]*v2
  for x,y,point in zip(xx[sel],yy[sel],points):
   loc,n,idx,dist=tree.find_nearest(Vector(point))
   if idx is None:continue
   ia,ib,ic=ht[idx]
   uvv=barycentric_transform(loc,hv[ia],hv[ib],hv[ic],*hu[idx])
   col=sample(uvv)
   if name=='rat' and (.08<point[2]<.68 or (point[2]>.78 and abs(point[1])>.15)):
    c=col.astype(float);low=c.mean();chroma=c.max()-c.min()
    if chroma<70 and low<165:
     w=.9*max(0,1-chroma/95);col=np.clip(c+w*(165-low),0,255).astype(np.uint8)
   out[y,x,:3]=col;out[y,x,3]=255
  if k%5000==0:print(name,k,len(lm.loop_triangles),flush=True)
 np.save(p/f'{name}-nearest.npy',out);print('DONE',name,np.count_nonzero(out[:,:,3]),flush=True)
