import bpy, math, os, json, sys
from mathutils import Vector, Matrix
from math import sin,cos,pi
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'models')
os.makedirs(OUT,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
for d in list(bpy.data.materials):bpy.data.materials.remove(d)
def mat(name,c,metal=0,rough=.3,em=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF')
 n.inputs['Base Color'].default_value=(*c,1);n.inputs['Metallic'].default_value=metal;n.inputs['Roughness'].default_value=rough
 n.inputs['Emission Color'].default_value=(*c,1);n.inputs['Emission Strength'].default_value=em
 if 'Coat Weight' in n.inputs:n.inputs['Coat Weight'].default_value=.3 if metal<.6 else .12
 return m
red=mat('Lacquer | scarlet',(.45,.013,.008),.48,.22)
wine=mat('Lacquer | deep ruby',(.22,.008,.014),.52,.23)
cream=mat('Enamel | ivory',(.95,.73,.40),.05,.26)
gold=mat('Metal | brushed warm brass',(.67,.35,.10),.85,.24)
pale=mat('Metal | champagne nickel',(.58,.48,.36),.85,.23)
dark=mat('Metal | espresso',(.073,.029,.011),.55,.25)
blue=mat('Sapphire | polished crystal',(.012,.145,.65),.27,.14,.15)
cyan=mat('Core | cyan light',(.027,.65,1),.15,.18,.8)
steel=mat('Metal | graphite nickel',(.23,.235,.25),.82,.23)
silver=mat('Metal | light nickel',(.55,.46,.36),.84,.23)
deep=mat('Sapphire | deep',(.006,.035,.20),.32,.2,.08)
def mesh(name,verts,faces,materials,mi=None,smooth=False):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob)
 for m in materials:me.materials.append(m)
 for i,p in enumerate(me.polygons):p.use_smooth=smooth;p.material_index=mi[i] if mi else 0
 return ob
def orient(obj,axis):obj.rotation_mode='QUATERNION';obj.rotation_quaternion=Vector((0,0,1)).rotation_difference(Vector(axis).normalized())
def cylinder(name,r,depth,loc,material,axis=(0,0,1),n=20,r2=None):
 bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=depth,location=loc)
 o=bpy.context.object;o.name=name;orient(o,axis);o.data.materials.append(material)
 for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
 return o
def ring(name,profile,n,loc=(0,0,0),axis=(0,1,0),mats=None,mi=None,faceted=False):
 # profile rows (axial coordinate, radius). Orient local Z to axis.
 v=[];f=[];midx=[]
 for z,r in profile:
  for i in range(n):
   a=2*pi*i/n+(pi/8 if n==8 else 0)
   v.append((r*cos(a),r*sin(a),z))
 for j in range(len(profile)-1):
  for i in range(n):
   a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n));midx.append(mi[j] if mi else 0)
 f.append(tuple(reversed(range(n))));midx.append(mi[0] if mi else 0)
 f.append(tuple(range((len(profile)-1)*n,len(profile)*n)));midx.append(mi[-1] if mi else 0)
 o=mesh(name,v,f,mats,midx,not faceted);o.location=loc;orient(o,axis)
 for p in o.data.polygons:
  if len(p.vertices)>4:p.use_smooth=False
 return o
def box(name,loc,scale,material,bevel=.007,rot=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
 o=bpy.context.object;o.name=name;o.dimensions=scale;o.rotation_euler[1]=rot;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.data.materials.append(material)
 if bevel:
  mod=o.modifiers.new('machined bevel','BEVEL');mod.width=bevel;mod.segments=1
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)
  o.modifiers.new('weighted normal','WEIGHTED_NORMAL')
  bpy.ops.object.modifier_apply(modifier=o.modifiers[-1].name)
 return o
def poly_extrude(name,pts,depth,loc_y,material,bevel=0,face=None):
 # XZ profile, front y negative. face loops extruded with optional inset bevel via scale about centroid.
 n=len(pts);cx=sum(x for x,z in pts)/n;cz=sum(z for x,z in pts)/n
 # Build concentric profile through Y. The inset profile scales preserve large silhouette.
 rows=[(loc_y-depth/2,1-bevel),(loc_y-depth/2+.007,1),(loc_y+depth/2-.007,1),(loc_y+depth/2,1-bevel)] if bevel else [(loc_y-depth/2,1),(loc_y+depth/2,1)]
 verts=[(cx+(x-cx)*s,y,cz+(z-cz)*s) for y,s in rows for x,z in pts];f=[];mi=[]
 for j in range(len(rows)-1):
  for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i));mi.append(0)
 f.append(tuple(reversed(range(n))));mi.append(1 if face else 0)
 f.append(tuple(range((len(rows)-1)*n,len(rows)*n)));mi.append(0)
 return mesh(name,verts,f,[material]+([face] if face else []),mi,False)
def group(name,make):
 before=set(bpy.data.objects);make()
 objs=[o for o in bpy.data.objects if o not in before and o.type=='MESH']
 # unify into single mesh, apply group scale to bounds center and cap at 0.72 m
 bpy.ops.object.select_all(action='DESELECT')
 for o in objs:o.select_set(True)
 bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();o=bpy.context.object;o.name=name
 bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
 # geometry center calculated in world; keep mesh local origin at true bounding box center
 vv=[o.matrix_world@v.co for v in o.data.vertices];mn=Vector(tuple(min(v[i] for v in vv) for i in range(3)));mx=Vector(tuple(max(v[i] for v in vv) for i in range(3)));center=(mn+mx)*.5;factor=.72/max(mx-mn)
 matrix=o.matrix_world.copy()
 for v in o.data.vertices:v.co=(matrix@v.co-center)*factor
 o.matrix_world=Matrix.Identity(4);o.rotation_mode='XYZ';bpy.context.view_layer.update()
 # explicit triangulation evidence + normals
 import bmesh
 bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bmesh.ops.triangulate(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free()
 o.data.update();bpy.context.view_layer.update();tris=len(o.data.polygons)
 print(name,'TRIANGLES',tris,'DIMENSIONS',tuple(round(v,4) for v in o.dimensions),flush=True)
 assert tris<=2500,(name,tris)
 assert max(o.dimensions)<=.7201
 return o,tris
def time():
 # housing, physical front/back rims and dial (front is -Y)
 ring('red lacquer sculpted case',[(-.085,.213),(-.075,.246),(-.048,.26),(.046,.26),(.079,.244),(.086,.213)],32,axis=(0,1,0),mats=[red,wine],mi=[0,0,0,1,1])
 ring('front brass bevel',[(-.103,.218),(-.098,.251),(-.083,.257),(-.071,.249)],32,axis=(0,1,0),mats=[gold])
 ring('inner brass bezel',[(-.121,.204),(-.116,.225),(-.103,.235)],32,axis=(0,1,0),mats=[pale,gold],mi=[0,1])
 cylinder('ivory face',.206,.012,(0,-.121,0),cream,axis=(0,1,0),n=40)
 cylinder('rear cap',.195,.02,(0,.086,0),wine,axis=(0,1,0),n=24)
 # hands and hour ticks: geometrically raised black-enamel metal, no numerals
 for a in (0,pi/2,pi,3*pi/2):
  x,z=.172*sin(a),.172*cos(a);box('cardinal mark',(x,-.132,z),(.014,.008,.034),dark,bevel=.002,rot=a)
 for name,a,L,W in [('hour',-pi/3,.113,.024),('minute',pi/3.4,.158,.02)]:
  def point(x,z):return (x*cos(a)+z*sin(a),-x*sin(a)+z*cos(a))
  pts=[point(-W/2,0),point(-W*.45,L*.7),point(0,L),point(W*.45,L*.7),point(W/2,0)]
  poly_extrude(name+' hand',pts,.011,-.145,dark,.06)
 cylinder('hub polished brass',.031,.014,(0,-.151,0),gold,axis=(0,1,0),n=20)
 # crown and two angled bell pushers
 ring('crown stem',[(0,.040),(.04,.04),(.07,.05)],16,loc=(0,0,.25),mats=[gold])
 ring('wound crown',[(0,.058),(.012,.073),(.052,.073),(.064,.061)],20,loc=(0,0,.30),mats=[gold])
 # actual knurl with alternate metallic slats (subtle physical detail)
 for i in range(12):
  a=i*2*pi/12
  o=box('crown ridge',(.071*cos(a),.071*sin(a),.334),(.010,.010,.043),pale,bevel=0)
 for s in (-1,1):
  a=Vector((s*.61,0,.79));o=Vector((s*.176,0,.17))
  ring('bell stem',[(0,.039),(.055,.039),(.066,.05)],16,loc=o,axis=a,mats=[gold])
  ring('red bell cap',[(0,.058),(.012,.069),(.038,.065),(.05,.041)],20,loc=o+a*.061,axis=a,mats=[red])
  ax=Vector((s*.50,0,-.866));o=Vector((s*.133,0,-.205))
  ring('brass foot',[(0,.030),(.052,.036),(.075,.027)],16,loc=o,axis=ax,mats=[gold])
def mp():
 # eight sided capsule and step machine caps, front gemstone planes luminous but solid for stable mobile rendering
 ring('faceted sapphire capsule',[(-.281,.12),(-.254,.16),(-.218,.173),(.218,.173),(.254,.16),(.281,.12)],8,axis=(0,0,1),mats=[deep,blue],mi=[0,1,1,1,0],faceted=True)
 for s in (-1,1):
  zz=s*.235
  # endcap stepped in the direction away from center
  ring('hex machined housing '+str(s),[(0,.174),(.035,.19),(.085,.19),(.113,.15),(.132,.145)],8,loc=(0,0,zz),axis=(0,0,s),mats=[steel,silver],mi=[0,1,0,1],faceted=True)
  ring('raised cap '+str(s),[(0,.117),(.011,.126),(.032,.115)],16,loc=(0,0,s*.354),axis=(0,0,s),mats=[pale],faceted=True)
  # little machined inset light windows on front and sides, no islands on back.
  for a in (0,pi/2,pi,3*pi/2):
   rr=.179; xx=rr*sin(a); yy=-rr*cos(a)
   o=box('recessed window',(xx,yy,s*.30),(.115,.014,.045),deep,.006);o.rotation_euler[2]=a
   q=box('glass indicator',(xx+.008*sin(a),yy-.008*cos(a),s*.30),(.086,.012,.030),cyan,.005);q.rotation_euler[2]=a
 # central high-contrast lightning inset on front crystal
 pts=[(-.018,.207),(-.103,-.028),(-.018,-.017),(-.065,-.207),(.104,.052),(.020,.039),(.061,.207)]
 poly_extrude('lightning bevel',[(x*1.08,z*1.06) for x,z in pts],.021,-.169,silver,.04)
 poly_extrude('cyan bolt core',pts,.014,-.186,cyan,.035)
 # add reflective narrow facets, visually distinct metal housing/crystal geometry
 for s in (-1,1):
  box('vertical jewel glint',(s*.118,-.133,0),(.014,.009,.32),cyan,.002,rot=0)
def score():
 # 5 point star, convex bevel layers, solid base and raised face
 pts=[]
 for i in range(10):
  a=pi/2+2*pi*i/10;r=.36 if i%2==0 else .183;pts.append((r*cos(a),r*sin(a)))
 # Round point transitions with actual small bevel segments in the footprint.
 raw=pts;pts=[]
 for i,v in enumerate(raw):
  prev=raw[i-1];nxt=raw[(i+1)%len(raw)]
  amt=.075 if i%2==0 else .045
  pts.extend([(v[0]+(prev[0]-v[0])*amt,v[1]+(prev[1]-v[1])*amt),(v[0]+(nxt[0]-v[0])*amt,v[1]+(nxt[1]-v[1])*amt)])
 def sc(f):return [(x*f,z*f) for x,z in pts]
 poly_extrude('deep ruby star housing',sc(1),.145,0,wine,.055)
 poly_extrude('metal rim',sc(.984),.030,-.075,silver,.035)
 poly_extrude('ruby enamel inner lip',sc(.92),.025,-.094,red,.045)
 poly_extrude('ivory raised star face',sc(.84),.028,-.109,cream,.04)
 # stacked large red upward chevrons; physical bevel and thin metal base
 for idx,(z,w) in enumerate([(.115,.190),(.023,.164),(-.060,.135)]):
  pts2=[(-w/2,z-.030),(0,z+.030),(w/2,z-.030),(w/2,z-.058),(0,z-.002),(-w/2,z-.058)]
  poly_extrude('brushed chevron trim '+str(idx),[(x*1.05,zv) for x,zv in pts2],.018,-.130,gold,.03)
  poly_extrude('coral enamel chevron '+str(idx),pts2,.019,-.142,red,.05)
objects={};audit={}
for k,fn in [('time',time),('mp',mp),('score',score)]:
 o,n=group(k,fn);objects[k]=o;audit[k]={'triangles':n,'dimension_m':list(o.dimensions),'origin':[0,0,0],'forward':'+Z glTF','up':'+Y glTF','textures':'material-only PBR; no external bitmap texture'}
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
 bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,k+'.glb'),export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_materials='EXPORT')
# editable original combined project; originals remain centered as exported; duplicate only for renders.
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'bonus-items.blend'))
for j,k in enumerate(('time','mp','score')):
 o=objects[k];o.location.x=(j-1)*1.05;o.rotation_euler[2]=math.radians(20)
# Lighting/studio render: independent of exported GLBs
world=bpy.context.scene.world;world.use_nodes=True;world.node_tree.nodes.get('Background').inputs[0].default_value=(.17,.19,.25,1);world.node_tree.nodes.get('Background').inputs[1].default_value=.38
def point_camera(o,tar):o.rotation_euler=(Vector(tar)-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(.6,-6.5,1.5));cam=bpy.context.object;point_camera(cam,(0,0,0));cam.data.type='ORTHO';cam.data.ortho_scale=3.5;bpy.context.scene.camera=cam
for name,xyz,power,size,color in [('Key',(-3,-4,5),520,3.0,(1,.84,.67)),('Fill',(3,-2,2),300,3,(.58,.78,1)),('Edge',(0,3,4),600,2.4,(1,.89,.74))]:
 bpy.ops.object.light_add(type='AREA',location=xyz);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;point_camera(o,(0,0,0))
floor=box('studio only',(0,0,-.37),(200,200,.02),mat('Studio slate',(.065,.083,.12),0,.54),0)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=40;scene.cycles.use_denoising=False
scene.render.resolution_x=1300;scene.render.resolution_y=580;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX';scene.render.image_settings.file_format='PNG'
scene.render.filepath=os.path.join(OUT,'bonus-items-preview.png')
bpy.ops.render.render(write_still=True)
with open(os.path.join(OUT,'audit.json'),'w') as f:json.dump(audit,f,indent=2)
