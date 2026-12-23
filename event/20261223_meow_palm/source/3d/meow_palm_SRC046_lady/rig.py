import bpy, math, sys, json
from mathutils import Vector, Quaternion
from pathlib import Path
p=Path(__file__).resolve().parent
def active(o):
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
def mat(name,c,metal=0,rough=.55):
 m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough;return m
def smooth(o):
 for f in o.data.polygons:f.use_smooth=True
def apply_trans(o):
 active(o);bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
def boneweight(o,name,idx,w=1):
 g=o.vertex_groups.get(name) or o.vertex_groups.new(name=name);g.add(idx,w,'REPLACE')
def bind(o,a):
 mod=o.modifiers.new('CharacterSkin','ARMATURE');mod.object=a;o.parent=a
def uv_sphere(name,loc,size,material,segments=8,rings=4,normal=None):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=rings,radius=1,location=loc);o=bpy.context.object;o.name=name;o.scale=size
 if normal is not None:o.rotation_mode='QUATERNION';o.rotation_quaternion=Vector(normal).to_track_quat('Z','Y')
 o.data.materials.append(material);smooth(o);apply_trans(o);return o
def new_rig(base,kind,h,offset):
 data=bpy.data.armatures.new(kind+'_Skeleton');arm=bpy.data.objects.new(kind+'_Rig',data);bpy.context.collection.objects.link(arm);active(arm);bpy.ops.object.mode_set(mode='EDIT')
 def add(n,head,tail,parent=None):
  b=data.edit_bones.new(n);b.head=Vector(head);b.tail=Vector(tail)
  if parent:b.parent=data.edit_bones[parent]
  return b
 def c(x,y,z):return (x*h,y*h,offset+z*h)
 add('Root',c(0,0,0),c(0,0,.13))
 add('Hips',c(0,0,.22),c(0,0,.37),'Root');add('Spine',c(0,0,.37),c(0,0,.57),'Hips');add('Head',c(0,0,.61),c(0,0,.91),'Spine')
 for side,s in [('L',1),('R',-1)]:
  armz=.60 if kind=='lady' else .545
  add('UpperArm.'+side,c(s*.14,0,armz),c(s*.25,0,armz),'Spine')
  add('Forearm.'+side,c(s*.25,0,armz),c(s*.32,0,armz),'UpperArm.'+side)
  add('Hand.'+side,c(s*.32,0,armz),c(s*.37,0,armz),'Forearm.'+side)
  add('Thigh.'+side,c(s*.087,0,.27),c(s*.091,0,.12),'Hips')
  add('Shin.'+side,c(s*.091,0,.12),c(s*.091,-.012,.04),'Thigh.'+side)
  add('Foot.'+side,c(s*.091,-.012,.04),c(s*.091,-.055,.025),'Shin.'+side)
 # tail is on viewer's left, positive y (behind); classify by y and lateral location
 add('TailBase',c(0,.10,.26),c(-.13,.17,.29),'Hips');add('TailTip',c(-.13,.17,.29),c(-.25,.16,.45),'TailBase')
 bpy.ops.object.mode_set(mode='OBJECT');arm.show_in_front=True
 def mix(a,b,t):return [(a,1-t),(b,t)]
 def smoothstep(x):return max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
 groups={b.name:base.vertex_groups.new(name=b.name) for b in data.bones}
 for v in base.data.vertices:
  x,y,z=v.co; x/=h;y/=h;z=(z-offset)/h;s='L' if x>0 else 'R';ax=abs(x)
  if z>.64: ws=mix('Spine','Head',smoothstep((z-.61)/.055))
  elif ax>.145 and ((.55<z<.65 and abs(y)<.10) if kind=='lady' else (.49<z<.575 and abs(y)<.08)):
   if ax<.18:ws=mix('Spine','UpperArm.'+s,smoothstep((ax-.145)/.035))
   elif ax<.275:ws=mix('UpperArm.'+s,'Forearm.'+s,smoothstep((ax-.22)/.055))
   else:ws=mix('Forearm.'+s,'Hand.'+s,smoothstep((ax-.285)/.045))
  elif y>.115 and ax>.13 and .11<z<.62: ws=mix('TailBase','TailTip',smoothstep((ax-.1)/.2))
  elif z<.20:
   if z<.085:ws=mix('Foot.'+s,'Shin.'+s,smoothstep((z-.035)/.05))
   else:ws=mix('Shin.'+s,'Thigh.'+s,smoothstep((z-.085)/.095))
  elif z<.33:ws=mix('Thigh.'+s,'Hips',smoothstep((z-.20)/.13))
  else:ws=mix('Hips','Spine',smoothstep((z-.33)/.1))
  for n,w in ws:
   if w>0:groups[n].add([v.index],w,'REPLACE')
 bind(base,arm);return arm
def pad_paw(base,arm,skin,offset,h):
 # T pose paw underside: cast toward top and adapt pad in surface tangent.
 pads=[]
 def make(name,origin,direction,radii,bone):
  hit,point,normal,index=base.ray_cast(Vector(origin),Vector(direction),distance=.4)
  if not hit:return False
  if normal.dot(Vector(direction))>0:normal=-normal
  center=point+normal*radii[2]*.27
  o=uv_sphere(name,center,radii,skin,segments=8,rings=4,normal=normal);boneweight(o,bone,list(range(len(o.data.vertices))));bind(o,arm);pads.append(o);return True
 for s,side in [(1,'L'),(-1,'R')]:
  # underside of paw near the hand end, 4 toe beans + broad heel bean
  for i,(x,y,r) in enumerate([(.347,.007,.027),(.376,-.010,.010),(.393,.000,.010),(.393,.015,.010),(.376,.028,.010)]):
   make('PalmPad_'+side+'_'+str(i),(s*x,y,offset+.5),(0,0,1),(r,r*(.83 if i==0 else 1),.010 if i==0 else .0055),'Hand.'+side)
  for i,(x,y,r) in enumerate([(.087,.011,.024),(.059,-.030,.010),(.078,-.039,.010),(.098,-.039,.010),(.119,-.028,.010)]):
   make('FootPad_'+side+'_'+str(i),(s*x,y,offset-.035),(0,0,1),(r,r*.84,.0045),'Foot.'+side)
 return pads
def lathe(name,profile,materials,indices,segments=40):
 vs=[];faces=[];mi=[]
 for r,z in profile:
  for k in range(segments):
   a=2*math.pi*k/segments;vs.append((r*math.cos(a),r*math.sin(a),z))
 for row in range(len(profile)-1):
  for k in range(segments):
   n=(k+1)%segments;faces.append((row*segments+k,row*segments+n,(row+1)*segments+n,(row+1)*segments+k));mi.append(indices[row])
 faces.extend([tuple(reversed(range(segments))),tuple(range((len(profile)-1)*segments,len(profile)*segments))]);mi.extend([0,0])
 me=bpy.data.meshes.new(name);me.from_pydata(vs,[],faces);o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
 for m in materials:me.materials.append(m)
 for f,i in zip(me.polygons,mi):f.material_index=i;f.use_smooth=len(f.vertices)==4
 return o
def pedestal():
 red=mat('Burgundy lacquer',(.19,.012,.034),.32,.3);gold=mat('Rose gold trim',(.68,.36,.29),.8,.26);pink=mat('Rose emblem',(.42,.105,.145),.45,.33)
 objs=[lathe('Rose_Plinth',[(.386,0),(.411,.014),(.411,.039),(.389,.052),(.364,.744),(.390,.755),(.394,.776),(.377,.791),(.355,.8)], [red,gold],[1,1,1,0,1,1,1,0],segments=32)]
 # polished petal medallion as relief; conform around front of cylinder.
 center=Vector((0,-.380,.405))
 for i in range(5):
  ang=2*math.pi*i/5;d=Vector((math.sin(ang),0,math.cos(ang)));loc=center+d*.075
  pet=uv_sphere('Medallion_Petal_'+str(i),loc,(.045,.016,.065),pink,segments=10,rings=5);q=Quaternion((0,1,0),ang)
  for v in pet.data.vertices:v.co=loc+q@(v.co-loc)
  objs.append(pet)
 for side in [-1,1]:
  loc=Vector((side*.18,-.34,.40));leaf=uv_sphere('Medallion_Leaf',loc,(.074,.017,.026),pink,segments=10,rings=5);q=Quaternion((0,1,0),math.radians(-side*25))
  for v in leaf.data.vertices:v.co=loc+q@(v.co-loc)
  objs.append(leaf)
 objs.append(uv_sphere('Medallion_Center',center-(Vector((0,.012,0))),(.032,.018,.032),gold,segments=10,rings=5))
 return objs
def pose_key(arm,f,vals):
 for b in arm.pose.bones:
  b.rotation_mode='QUATERNION'; angles=vals.get(b.name,(0,0,0)); inv=b.bone.matrix_local.to_3x3().inverted()
  if b.name.startswith(('UpperArm','Forearm','Hand')):
   ang=angles[2]*(-1 if b.name.endswith('.L') else 1); b.rotation_quaternion=Quaternion(inv@Vector((0,1,0)),math.radians(ang))
   if b.name=='Hand.R':b.rotation_quaternion=b.rotation_quaternion@Quaternion((0,1,0),math.radians(78))
  else:
   b.rotation_quaternion=Quaternion(inv@Vector((1,0,0)),math.radians(angles[0]))@Quaternion(inv@Vector((0,1,0)),math.radians(angles[2]))@Quaternion(inv@Vector((0,0,1)),math.radians(angles[1]))
  b.keyframe_insert('rotation_quaternion',frame=f,group=b.name)
def action(arm,name,frames):
 arm.animation_data_create();act=bpy.data.actions.new(name);arm.animation_data.action=act
 for f,vals in frames:pose_key(arm,f,vals)
 act.use_fake_user=True;arm.animation_data.action=None
 tr=arm.animation_data.nla_tracks.new();tr.name=name;st=tr.strips.new(name,1,act);tr.mute=True
 return act,tr
def build(kind):
 bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=str(p/f'{kind}-rebaked.glb'));base=next(o for o in bpy.context.selected_objects if o.type=='MESH');base.name=kind+'_Fur';active(base)
 nearest=p/f'{kind}-nearest.png'
 if nearest.exists():
  bmat=base.data.materials[0];bs=bmat.node_tree.nodes.get('Principled BSDF');texnode=bs.inputs['Base Color'].links[0].from_node
  texnode.image=bpy.data.images.load(str(nearest));texnode.image.colorspace_settings.name='sRGB';texnode.image.pack()
  bmat.node_tree.links.new(texnode.outputs['Color'],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.12 if kind=='lady' else .16
  for node in bmat.node_tree.nodes:
   if node.type=='NORMAL_MAP':node.inputs['Strength'].default_value=.30 if kind=='rat' else .48
 base.rotation_mode="XYZ";base.rotation_euler[2]=-math.pi/2;apply_trans(base)
 zmin=min(v.co.z for v in base.data.vertices);zmax=max(v.co.z for v in base.data.vertices);h=1.2 if kind=='lady' else .5;offset=.8 if kind=='lady' else 0;s=h/(zmax-zmin)
 for v in base.data.vertices:
  v.co*=s;v.co.z+=offset-zmin*s;v.co.y+=.09 if kind=='lady' else .045
  if kind=='lady' and abs(v.co.x)>.23:v.co.x=math.copysign(.23+(abs(v.co.x)-.23)*.78,v.co.x)
 base.data.update();smooth(base);rig=new_rig(base,kind,h,offset)
 if kind=='lady':
  skin=mat('Natural pink paw pads',(.64,.17,.235),0,.48);pads=pad_paw(base,rig,skin,offset,h);props=pedestal()
  # Limb bones are horizontal in rest; local Z produces an arc in the T-pose plane.
  idle0={'UpperArm.L':(0,0,-63),'Forearm.L':(0,0,5),'UpperArm.R':(0,0,24),'Forearm.R':(0,0,30),'Head':(0,0,-4),'TailTip':(0,8,0)}
  # adjust axes using bone local orientations in actual rendering
  idle1=idle0|{'Hand.R':(0,0,16),'Forearm.R':(0,0,42),'Head':(0,0,3),'TailTip':(0,-8,0)}
  idle2=idle0|{'Hand.R':(0,0,-16),'Forearm.R':(0,0,25),'Head':(0,0,-2),'TailTip':(0,5,0)}
  idle,tr=action(rig,'Lady_Idle',[(1,idle0),(13,idle1),(25,idle2),(37,idle1),(49,idle0)])
  hit,thr=action(rig,'Lady_Hit',[(1,idle0),(5,{'UpperArm.L':(0,0,-30),'UpperArm.R':(0,0,30),'Forearm.L':(0,0,-28),'Forearm.R':(0,0,28),'Head':(12,0,0),'Spine':(-8,0,0)}),(12,{'UpperArm.L':(0,0,-48),'UpperArm.R':(0,0,48),'Head':(-10,0,-6),'Spine':(8,0,0)}),(18,{'UpperArm.L':(0,0,-64),'UpperArm.R':(0,0,64),'Head':(14,0,-6),'Spine':(3,0,0)})])
  bpy.context.scene.render.fps=24;bpy.context.scene.frame_end=49
  # Keep T pose in editable source; NLA tracks exported as separate clips.
  tr.mute=True;thr.mute=True
  for bone in rig.pose.bones:bone.rotation_quaternion=(1,0,0,0)
  bpy.context.scene.frame_set(1)
  bpy.ops.wm.save_as_mainfile(filepath=str(p/'lady-rig.blend'))
  tr.mute=False;thr.mute=False
  bpy.ops.object.select_all(action='SELECT')
  bpy.ops.export_scene.gltf(filepath=str(p/'lady.glb'),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_image_format='AUTO')
  print('LADY PADS',len(pads),flush=True)
 else:
  # Source rig kept, runtime must have no skin. Apply armature with neutral T-pose.
  bpy.ops.wm.save_as_mainfile(filepath=str(p/'rat-rig-source.blend'))
  active(base);bpy.ops.object.modifier_apply(modifier='CharacterSkin');base.parent=None
  bpy.data.objects.remove(rig,do_unlink=True)
  basis=base.shape_key_add(name='Basis');blink=base.shape_key_add(name='Blink');start=base.shape_key_add(name='Startled')
  # Eyes are embedded in the mesh: vertically compress actual eyelid region; keep nose/ears stable.
  for i,v in enumerate(basis.data):
   x,y,z=v.co; ax=abs(x)
   # front eye center at .36 m, x ±.047, modeled face toward -Y
   def fall(d,r,edge): 
    t=max(0,min(1,(d-r)/edge));return 1-t*t*(3-2*t)
   front=max(0,min(1,(-y-.008)/.021));mask=fall(abs(ax-.035),.016,.014)*fall(abs(z-.366),.015,.014)*front
   blink.data[i].co.z=z+(.366-z)*.96*mask
   blink.data[i].co.y=y+.004*mask
   start.data[i].co.z=z+(z-.366)*.30*mask+.003*mask;start.data[i].co.x=x+math.copysign((ax-.035)*.20*mask,x);start.data[i].co.y=y-.006*mask
   jaw=math.exp(-((x/.027)**2+((z-.318)/.021)**2))*front
   start.data[i].co.z-=.009*jaw;start.data[i].co.y-=.003*jaw
  bpy.ops.wm.save_as_mainfile(filepath=str(p/'rat-morph.blend'))
  active(base);bpy.ops.export_scene.gltf(filepath=str(p/'rat.glb'),export_format='GLB',use_selection=True,export_animations=False,export_image_format='AUTO',export_morph=True)
for k in sys.argv[sys.argv.index('--')+1:]:build(k)
