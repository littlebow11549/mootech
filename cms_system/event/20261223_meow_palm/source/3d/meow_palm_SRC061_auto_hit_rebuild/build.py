import bpy, math, os, json, struct
from mathutils import Vector
from math import sin,cos,pi
out=os.path.dirname(os.path.abspath(__file__))
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
for m in list(bpy.data.materials):bpy.data.materials.remove(m)
def mat(n,c,metal=.0,rough=.4,emit=None,strength=0):
 m=bpy.data.materials.new(n);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emit:p.inputs['Emission Color'].default_value=(*emit,1);p.inputs['Emission Strength'].default_value=strength
 return m
gold=mat('Polished honey gold',(.64,.24,.025),.82,.27)
edge=mat('Champagne bevel',(.92,.52,.12),.85,.23)
dark=mat('Midnight blue enamel',(.022,.041,.082),.6,.35)
dark2=mat('Blue inner lacquer',(.038,.065,.119),.4,.30)
coral=mat('Vermilion enamel',(.32,.018,.006),.48,.34)
glow=mat('Lit amber inlay',(1,.36,.014),.15,.27,(1,.19,.002),2.2)
pad=mat('Pink ember crystal',(.95,.09,.038),.13,.27,(1,.055,.006),.62)
pink=mat('Hot coral center',(1,.082,.025),.06,.31,(1,.038,.002),1.05)
black=mat('Inset shadow',(.009,.015,.033),.45,.4)
def texture(m,name):
 img=bpy.data.images.load(os.path.join(out,name));img.pack()
 tex=m.node_tree.nodes.new('ShaderNodeTexImage');tex.image=img;tex.interpolation='Linear';tex.extension='REPEAT'
 m.node_tree.links.new(tex.outputs['Color'],m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
texture(dark,'navy-weave.png');texture(gold,'gold-brush.png')
objs=[]
def mesh(n,v,f,ms,mi=None,smooth=False):
 me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o)
 for m in ms:me.materials.append(m)
 for i,p in enumerate(me.polygons):
  if mi:p.material_index=mi[i]
  p.use_smooth=smooth
 objs.append(o);return o
# coordinates X horizontal, Y depth (front -Y), Z up. Closed shape with gold bevel steps.
def loft(n,points,rings,ms,origin=(0,0,0),yaw=0,smooth=True):
 v=[];f=[];mi=[];N=len(points);ox,oy,oz=origin
 for scale,depth,idx in rings:
  for x,z in points:
   X=x*scale;Y=depth
   v.append((ox+X*cos(yaw)-Y*sin(yaw),oy+X*sin(yaw)+Y*cos(yaw),oz+z*scale))
 for k in range(len(rings)-1):
  for j in range(N):f.append((k*N+j,k*N+(j+1)%N,(k+1)*N+(j+1)%N,(k+1)*N+j));mi.append(rings[k][2])
 f.extend([tuple(reversed(range(N))),tuple((len(rings)-1)*N+j for j in range(N))]);mi.extend([rings[0][2],rings[-1][2]])
 return mesh(n,v,f,ms,mi,smooth)
def interp(ps,n=32):
 # closed catmull-rom points, sample uniform segment index
 p=[]
 for i in range(n):
  t=i*len(ps)/n;k=int(t);t-=k
  a,b,c,d=[Vector(ps[j%len(ps)]) for j in (k-1,k,k+1,k+2)]
  q=.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
  p.append(tuple(q))
 return p
# exact outline based on turnaround: four rounded lobes, broad heart-shaped palm, narrower neck
outline=interp([(-.12,-.14),(-.205,-.08),(-.24,.015),(-.23,.073),(-.18,.102),(-.17,.166),(-.12,.205),(-.063,.191),(0,.14),(.064,.191),(.12,.207),(.17,.17),(.18,.105),(.23,.075),(.24,.018),(.21,-.073),(.12,-.14),(.08,-.205),(-.08,-.205)],32)
def oval(cx,cz,rx,rz,n=12,ang=0):
 return [(cx+rx*cos(2*pi*i/n)*cos(ang)-rz*sin(2*pi*i/n)*sin(ang),cz+rx*cos(2*pi*i/n)*sin(ang)+rz*sin(2*pi*i/n)*cos(ang)) for i in range(n)]
# center local transform shared by all pads
def paw(label,s,origin,yaw):
 def basepts(pts):return [(x*s,z*s) for x,z in pts]
 loft(label+' gold casting',basepts(outline if label.startswith("Central") else outline[::1]),[(.94,.033*s,3),(1,.019*s,1),(1,-.025*s,0),(.84,-.043*s,2)],[gold,edge,coral,dark],origin,yaw,True)
 # paw pad stones separate physical meshes, gold trim and luminous face
 def stone(name,cx,cz,rx,rz,ang,n=9):
  pts=oval(0,0,rx*s,rz*s,n,ang);ox,oy,oz=origin;off=cx*s;oc=(ox+off*cos(yaw),oy+off*sin(yaw),oz+cz*s)
  loft(label+name,pts,[(1,-.044*s,0),(.91,-.058*s,1),(.66,-.071*s,3)],[glow,gold,pad,pink],oc,yaw,True)
 stone(' Left small digit',-.151,.027,.043,.052,-.36)
 stone(' Left high digit',-.075,.128,.045,.066,.24)
 stone(' Right high digit',.075,.128,.045,.066,-.24)
 stone(' Right small digit',.151,.027,.043,.052,.36)
 # heart-like palm pad with crown and low indentation
 pts=interp([(-.105,-.057),(-.115,-.018),(-.088,.032),(-.04,.053),(0,.058),(.04,.053),(.088,.032),(.115,-.018),(.105,-.057),(.063,-.078),(0,-.06),(-.063,-.078)],12)
 ox,oy,oz=origin;loft(label+' Main pad',basepts(pts),[(1,-.044*s,0),(.91,-.058*s,1),(.69,-.076*s,3)],[glow,gold,pad,pink],(ox,oy,oz-.038*s),yaw,True)
 # rear engraved speed streak, with inset glow, recognizable when spinning
 pts=[(-.033,-.104),(-.009,-.041),(-.027,-.010),(.032,.072),(.012,.005),(.035,-.024)]
 loft(label+' rear inlaid streak',basepts(pts),[(1,.034*s,0),(1,.039*s,0)],[glow],origin,yaw,False)
 
# three overlapping palms
paw('Left satellite',.68,(-.235,.062,.40),-.18)
paw('Right satellite',.68,(.235,.062,.40),.18)
paw('Central crest',.94,(0,-.005,.485),0)
# base stepped annular sculpted plinth
def lathe(n,rings,N,materials):
 v=[];f=[];mi=[]
 for r,z,idx in rings:
  for i in range(N):
   a=2*pi*i/N;v.append((r*cos(a),r*sin(a)*.79,z))
 for k in range(len(rings)-1):
  for j in range(N):f.append((k*N+j,k*N+(j+1)%N,(k+1)*N+(j+1)%N,(k+1)*N+j));mi.append(rings[k][2])
 f.extend([tuple(reversed(range(N))),tuple((len(rings)-1)*N+j for j in range(N))]);mi.extend([0,0])
 return mesh(n,v,f,materials,mi,True)
lathe('Machined stepped trophy base',[(.208,.005,0),(.25,.02,1),(.26,.055,0),(.238,.080,2),(.224,.143,2),(.208,.21,0),(.19,.226,1)],16,[gold,edge,dark])
# orbit halo, actual open ring cross section, inclined about X
N=24;v=[];f=[];mi=[];profiles=[(.288,.016,0),(.279,.034,1),(.252,.034,0),(.243,.018,0),(.253,-.011,1),(.28,-.011,0)]
for r,z,_ in profiles:
 for j in range(N):
  a=2*pi*j/N;x=r*cos(a);y=r*sin(a)*.80;v.append((x,y,.217+z+y*.31))
for k in range(len(profiles)):
 for j in range(N):f.append((k*N+j,k*N+(j+1)%N,((k+1)%len(profiles))*N+(j+1)%N,((k+1)%len(profiles))*N+j));mi.append(profiles[k][2])
mesh('Inclined gold orbital hoop',v,f,[gold,edge],mi,True)
# luminous discrete ring insets, front segments
for i,(start,end) in enumerate([(3.45,3.92),(4.08,4.62),(4.82,5.33),(5.50,5.95)]):
 v=[];f=[]
 for j in range(7):
  a=start+(end-start)*j/6
  for r,zz in [(.290,.015),(.290,.025)]:
   x=r*cos(a);y=r*sin(a)*.80;v.append((x,y,.217+zz+y*.31))
 for j in range(6):f.append((2*j,2*j+1,2*j+3,2*j+2))
 mesh('Orbit LED segment '+str(i),v,f,[glow])
# sloped solid blue supports between crest plates and base, visible in rear
for i,(x,y,topz) in enumerate([(-.19,.06,.30),(0,.01,.32),(.19,.06,.30)]):
 pts=[(-.054,-.087),(-.068,.038),(-.043,.09),(.043,.09),(.068,.038),(.054,-.087)]
 loft('Trophy support '+str(i),pts,[(.87,.027,0),(1,.016,1),(1,-.022,0)],[gold,dark],(x,y,topz-.10),0,False)
# front shield and double speed chevron
crest=[(-.104,-.064),(-.104,.073),(-.065,.115),(.065,.115),(.104,.073),(.104,-.064),(.054,-.095),(-.054,-.095)]
loft('Front speed shield',crest,[(.98,-.012,0),(1,-.025,0),(.88,-.04,1)],[edge,dark2],(0,-.188,.235),0,False)
for i in range(2):
 z=.222+i*.058
 pts=[(-.062,-.016),(0,.024),(.062,-.016),(.062,-.037),(0,.003),(-.062,-.037)]
 loft('Rising chevron '+str(i),pts,[(1,-.003,0),(1,-.009,0)],[glow],(0,-.229,z),0,False)
for i,a in enumerate([4.02,4.71,5.40]):
 # small bright base windows clipped by gold rim
 x=.232*cos(a);y=.232*sin(a)*.79
 pts=[(-.043,-.010),(.043,-.010),(.032,.013),(-.032,.013)]
 loft('Base gold lamp '+str(i),pts,[(1,-.001,0),(1,-.006,0)],[glow],(x,y,.040),a+pi/2,False)
# centre and resize all geometry to measured 0.72m maximum physical dimension
allv=[o.matrix_world@v.co for o in objs for v in o.data.vertices]
mn=Vector(tuple(min(v[i] for v in allv) for i in range(3)));mx=Vector(tuple(max(v[i] for v in allv) for i in range(3)));center=(mn+mx)*.5;scale=.72/max(mx-mn)
for o in objs:
 for v in o.data.vertices:v.co=(v.co-center)*scale
 uv=o.data.uv_layers.new(name='MaterialUV')
 for poly in o.data.polygons:
  normal=poly.normal
  axis=max(range(3),key=lambda i:abs(normal[i]))
  axes=[i for i in range(3) if i!=axis]
  for li in poly.loop_indices:
   co=o.data.vertices[o.data.loops[li].vertex_index].co
   uv.data[li].uv=(co[axes[0]]*3.5+.5,co[axes[1]]*3.5+.5)

# ensure outward normals via mesh edit
bpy.ops.object.select_all(action='DESELECT')
for o in objs:o.select_set(True)
bpy.context.view_layer.objects.active=objs[0]
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
# mesh triangulation budget
tri=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs)
print('Triangles',tri,flush=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'item-auto.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'item-auto.glb'),export_format='GLB',use_selection=True,export_animations=False,export_cameras=False,export_lights=False)
print('DONE',flush=True)
# camera render actual authored geometry
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=48;scene.cycles.use_denoising=False;scene.render.resolution_x=520;scene.render.resolution_y=520;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG'
scene.world.color=(.18,.18,.18);scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.18,.23,.34,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.32
scene.view_settings.view_transform='Standard'
def area(name,pos,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
area('Warm key',(-2,-3,3),250,2.4,(1,.77,.48));area('Blue fill',(2,-2,1.5),180,2.3,(.55,.78,1));area('Rim',(1,2,2),310,2,(1,.56,.23))
bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=.92
for i,pos in enumerate([(0,-2,.1),(1.35,-2,.64),(1.7,1.5,.6)]):
 cam.location=pos;cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler();scene.render.filepath=os.path.join(out,'view-'+str(i)+'.png');bpy.ops.render.render(write_still=True)
