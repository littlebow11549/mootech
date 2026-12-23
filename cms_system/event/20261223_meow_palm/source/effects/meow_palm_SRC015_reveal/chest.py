"""blender -b -t 4 -P chest.py. Exports transparent samples to the working directory."""
import bpy as b, math as m
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=16;s.cycles.max_bounces=3;s.cycles.use_denoising=False
s.render.resolution_percentage=100;s.render.resolution_x=s.render.resolution_y=480
s.render.film_transparent=True;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Studio');s.world.color=(.28,.22,.21)
def mat(n,c,metal,rough):
 a=b.data.materials.new(n);a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',(*c,1)),('Metallic',metal),('Roughness',rough),('Coat Weight',.35)]:p.inputs[k].default_value=v
 return a
red=mat('Candy apple',(.49,.004,.017),.45,.23)
gold=mat('Gold',(.98,.43,.055),.83,.2)
edge=mat('Champagne',(1,.66,.18),.77,.18)
inset=mat('Garnet',(.082,.001,.008),.12,.42)
def link(n):
 o=b.data.objects.new(n,None);s.collection.objects.link(o);return o
base=link('Case');hinge=link('Lid hinge');hinge.location=(0,.9,1.21);hinge.parent=base
def finish(o,p,a,bevel,top):
 o.parent=hinge if top else base;o.location=Vector(p)-(hinge.location if top else Vector());o.data.materials.append(a)
 if bevel:
  f=o.modifiers.new('Polish','BEVEL');f.width=bevel;f.segments=4
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def box(p,d,a,g=.04,t=False):
 b.ops.mesh.primitive_cube_add(size=1);o=b.context.object
 for v in o.data.vertices:
  for i in range(3):v.co[i]*=d[i]
 return finish(o,p,a,g,t)
def sphere(p,d,a,t=False):
 b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14);o=b.context.object;o.scale=d
 for f in o.data.polygons:f.use_smooth=True
 return finish(o,p,a,0,t)
def arch(x,w,r,a):
 pts=[];faces=[];n=32
 for X in (x-w/2,x+w/2):
  for R in (r,r-.095):
   for j in range(n+1):
    u=m.pi*j/n;pts.append((X,-R*m.cos(u),1.31+R*.82*m.sin(u)))
 N=n+1
 for i,k in [(0,2),(2,3),(3,1),(1,0)]:
  for j in range(n):
   faces.append((i*N+j,k*N+j,k*N+j+1,i*N+j+1))
 faces.extend([(0,N,3*N,2*N),(n,2*N+n,3*N+n,N+n)])
 mesh=b.data.meshes.new('Barrel');mesh.from_pydata(pts,[],faces);mesh.update()
 import bmesh
 bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(mesh);bm.free()
 o=b.data.objects.new('Barrel',mesh);s.collection.objects.link(o);finish(o,(0,0,0),a,.014,True)
box((0,0,.14),(3,1.94,.24),gold,.09)
box((0,0,.29),(2.8,1.68,.22),inset)
for side in [-1,1]:
 box((0,.843*side,.7),(2.9,.145,.92),red)
 box((side*1.39,0,.7),(.16,1.81,.92),red)
 box((side*1.42,0,.7),(.17,1.94,.97),gold)
 for y in [-.87,.87]:
  box((side*1.31,y,.7),(.24,.22,1),gold)
  box((side*1.28,y,.14),(.44,.32,.27),edge,.075)
  for z in [.38,.83,1.11,1.32]:
   sphere((side*1.31,1.005*m.copysign(1,y),z),(.056,.044,.056),edge,z>1.21)
 for z in [.31,.93]:
  box((0,.924*side,z),(2.48,.035,.027),edge,.012)
 for z in [.49,.75]:
  box((.86*side,-.925,z),(.14,.032,.14),gold,.02).rotation_euler.y=.785
 for x in [side*1.395,side*.82]:
  arch(x,.18,.984,gold)
  for j in range(1,10):
   u=m.pi*j/10;sphere((x,-.99*m.cos(u),1.31+.813*m.sin(u)),(.044,)*3,edge,True)
 # End caps
 for j in range(25):
  y=(j-12)*.07;h=.75*m.sqrt(1-(y/.92)**2)
  box((side*1.38,y,1.29+h/2),(.12,.072,h),inset,.003,True)
for z in [1.108,1.315]:
 for side in [-1,1]:
  box((0,.91*side,z),(3.04,.19,.18),gold,.04,z>1.21)
  box((1.432*side,0,z),(.18,1.87,.18),gold,.04,z>1.21)
arch(0,2.79,.926,red)
for r,y,a in [(.51,-1.01,gold),(.445,-1.082,inset)]:
 sphere((0,y,.93),(r,.104,r),a)
sphere((0,-1.196,.845),(.234,.075,.17),edge)
for i in [-1.5,-.5,.5,1.5]:
 sphere((i*.149,-1.18,1.163-i*i*.05),(.069,.054,.092),edge).rotation_euler.y=.35*i
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def light(p,c,w,size):
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;o.data.energy=w;o.data.color=c;o.data.shape='DISK';o.data.size=size;aim(o,(0,0,1));return o
light((-4,-4,6),(1,.86,.62),650,3);light((4,-2,3),(.84,.9,1),430,2)
light((-2,3,5),(.38,.62,1),1100,2);light((0,-5,.25),(1,.6,.26),140,2)
b.ops.object.camera_add(location=(2.55,-10,4.12));s.camera=b.context.object;aim(s.camera,(0,0,1.54));s.camera.data.type='ORTHO';s.camera.data.ortho_scale=4.1
for i in range(17):
 hinge.rotation_euler.x=-m.radians(104)*i/16
 hinge.keyframe_insert('rotation_euler',frame=i+1)
s.frame_end=17
b.ops.wm.save_as_mainfile(filepath=b.path.abspath('//Chest.blend') if b.data.filepath else __import__('os').path.abspath('Chest.blend'))
for i in [0,16,*range(1,16)]:
 s.frame_set(i+1);s.render.filepath=__import__('os').path.abspath('lid%02d.png'%i);b.ops.render.render(write_still=True)
