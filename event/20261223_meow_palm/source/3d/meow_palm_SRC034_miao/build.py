"""blender -b V7.blend -P build.py -- output_directory"""
import bpy,sys,math,os
from mathutils import Vector,Quaternion,Matrix
from math import sin,cos,pi,exp
from pathlib import Path
out=Path(sys.argv[-1]).resolve()
m=bpy.data.objects['Miao_Body']; a=bpy.data.objects['Miao_Rig']
scene=bpy.context.scene
scene.render.fps=30
bpy.context.preferences.filepaths.save_version=0
def sat(t):return max(0,min(1,t))
def smooth(t):
    t=sat(t);return t*t*(3-2*t)
def q(axis,angle):return Quaternion(Vector(axis),angle)
def rotate(b,world):
    R=b.bone.matrix_local.to_quaternion()
    b.rotation_quaternion=R.inverted()@world@R
def put(b,d):
    b.location=b.bone.matrix_local.to_quaternion().inverted()@Vector(d)
def assign(o,i,weights):
    for g in list(o.data.vertices[i].groups):o.vertex_groups[g.group].remove([i])
    for k,val in weights.items():
        if val>1e-7:o.vertex_groups[k].add([i],val,'REPLACE')
# Fit the existing four lobes. Project down the tilted palm toward the fingertips.
# Each root fades into the continuous palm. No additional spheres or old exposed pads.
coords=[(.256,.357),(.281,.338),(.309,.339),(.336,.36)]
sides=[('L',1),('R',-1)]
for v in m.data.vertices:
    x,y,z=v.co;side='L' if x>0 else 'R';x=abs(x)
    if x<.195 or z>.54 or z<.30:continue
    names=[m.vertex_groups[j.group].name for j in v.groups]
    if not any(n.startswith(('hand','forearm','finger')) for n in names):continue
    if x<.22 and z<.39:continue
    along=(x-.282)*.34+(.433-z)*.94
    if along<-.084:continue
    w=sat((along+.068)/.108)
    blend=smooth((along+.084)/.032)
    remain={m.vertex_groups[j.group].name:j.weight*(1-blend) for j in v.groups if j.weight>.00001}
    for name,k in [('forearm.',1-w),('hand.',w)]:
        key=name+side;remain[key]=remain.get(key,0)+k*blend
    distances=[(x-u)**2+((z-h)*.85)**2 for u,h in coords]
    j=distances.index(min(distances))
    flex=smooth((coords[j][1]+.024-z)/.033)*smooth((.033-distances[j]**.5)/.017)
    if flex>0:
        # Smooth the crease between neighbours. Retain each individual tip.
        amp=[exp(-d/.000165) for d in distances]
        near=sorted(range(4),key=lambda n:-amp[n])[:2]
        remain={k:w*(1-flex) for k,w in remain.items()}
        for n in near:
            remain['finger%02d.%s'%(n+1,side)]=flex*amp[n]/sum(amp[l] for l in near)
        offset=Vector(((x-.295)*.065*(1 if side=="L" else -1),0,.0024*(1-amp[j]/sum(amp))-.002*amp[j]))*flex
        for key in m.data.shape_keys.key_blocks:key.data[v.index].co+=offset
    assign(m,v.index,remain)
# Keep toes, heel and sole together; blend the thigh into the hip over a broad band.
for v in m.data.vertices:
    x,y,z=v.co
    if y>.128 or z>.365 or abs(x)>.223:continue
    side='L' if x>0 else 'R'
    if any(m.vertex_groups[g.group].name.startswith(('tail','hand','forearm','finger')) for g in v.groups if g.weight>.18):continue
    hip=smooth((z-.186)/.154)
    foot=1-smooth((z-.068)/.069)
    shin=(1-foot)*(1-smooth((z-.121)/.098))
    outer=smooth((abs(x)-.003)/.052)
    lower=(1-smooth((z-.09)/.066)*(1-outer))*(1-smooth((y-.067)/.045))
    base={'hips':1-lower*(1-hip),'foot.'+side:foot*lower,'shin.'+side:shin*lower*(1-hip),'thigh.'+side:(1-foot-shin)*lower*(1-hip)}
    if z>.30:
        k=smooth((z-.3)/.065)
        base={key:w*(1-k) for key,w in base.items()}
        for g in v.groups:
            key=m.vertex_groups[g.group].name;base[key]=base.get(key,0)+k*g.weight
    assign(m,v.index,base)
# Relax tiny folded triangles around the cuff, preserving uv seams.
# Ease across the small crotch and tail-base islands instead of painting by side alone.
neighbours=[set() for _ in m.data.vertices]
for edge in m.data.edges:
    i,j=edge.vertices;neighbours[i].add(j);neighbours[j].add(i)
zone=[v.index for v in m.data.vertices if v.co.z<.348 and abs(v.co.x)<.214]
for _ in range(5):
    updated={}
    for i in zone:
        if not neighbours[i]:continue
        weights={}
        for j in [i,*neighbours[i]]:
            for g in m.data.vertices[j].groups:
                key=m.vertex_groups[g.group].name
                weights[key]=weights.get(key,0)+g.weight*(.32 if i==j else .68/len(neighbours[i]))
        top=sorted(weights.items(),key=lambda x:x[1],reverse=True)[:4]
        total=sum(w for k,w in top)
        updated[i]={k:w/total for k,w in top}
    for i,w in updated.items():assign(m,i,w)
adj=[set() for _ in m.data.vertices]
for e in m.data.edges:
    i,j=e.vertices;adj[i].add(j);adj[j].add(i)
for _ in range(4):
    shifts={}
    for v in m.data.vertices:
        x,y,z=v.co
        if .19<abs(x)<.37 and .395<z<.495 and adj[v.index]:
            k=.56*smooth((.05-abs(z-.445))/.02)*smooth((abs(x)-.19)/.028)
            shifts[v.index]=k*(sum((m.data.vertices[i].co for i in adj[v.index]),Vector())/len(adj[v.index])-v.co)
    for i,offset in shifts.items():
        m.data.vertices[i].co+=offset
        for key in m.data.shape_keys.key_blocks:key.data[i].co+=offset
# Bind the face controls against the edited basis, never against the unedited arm.
for v in m.data.vertices:v.co=m.data.shape_keys.reference_key.data[v.index].co
for side,sign in sides:
    blink=m.shape_key_add(name='blink'+side,from_mix=False)
    brow=m.shape_key_add(name='brow'+side,from_mix=False)
    for v in m.data.vertices:
        x,y,z=v.co;x*=sign
        if x<0 or x>.16 or y>-.105 or not .71<z<.92:continue
        mask=smooth((x-.012)/.023)*smooth((.146-x)/.034)*smooth((-y-.105)/.036)
        seam=.793+.34*(x-.05)
        t=z-seam
        f=mask*smooth((t-.002)/.014)*exp(-((t-.022)/.024)**2)
        brow.data[v.index].co.z+=.011*f
        brow.data[v.index].co.y-=.002*f
        # A small cheek lift under the moving lid.
        blink.data[v.index].co.z+=.0016*mask*exp(-((t+.024)/.014)**2)
        blink.data[v.index].co.y-=.0007*mask*exp(-((t+.024)/.025)**2)
# Wrap two curved strips per eye over the original skin. The leading edge follows
# the slant of the eye and has a narrow dark lash. All measurements in rest space.
from mathutils.bvhtree import BVHTree
surface=BVHTree.FromPolygons([v.co for v in m.data.vertices],[list(p.vertices) for p in m.data.polygons])
def cloth(name,rgb):
    mat=bpy.data.materials.new(name);mat.diffuse_color=(*rgb,1);mat.roughness=.8;return mat
tints=[cloth('Lid honey',(.77,.213,.038)),cloth('Lid amber',(.56,.118,.026)),cloth('Eyeliner',(.057,.012,.006))]
# x, upper and lower lid in the orthographic face fitting window, 4 px per mm.
bounds=[(125,266,290),(139,235,309),(161,216,318),(195,194,322),(238,176,322),(286,154,315),(333,139,305),(378,139,291),(412,149,268),(444,170,246),(472,209,219)]
for side,sign in sides:
    points=[];closed=[];faces=[];mats=[]
    for lower in [False,True]:
        for i in range(41):
            j=min(9,i//4);a0=i/4-j
            x,top,base=[(p+(v-p)*a0)/4000 for p,v in zip(bounds[j],bounds[j+1])]
            start=base if lower else top
            seam=top+.685*(base-top)
            for k in range(11):
                t=k/10
                idx=len(points)
                def lid(h,open_lid):
                    z=.855-h
                    hit=surface.ray_cast(Vector((x*sign,-.34,z)),Vector((0,1,0)))[0]
                    y=hit.y+(.006 if open_lid else -.0031-.001*sin(t*pi)-.0006*lower)
                    return (x*sign,y,z)
                points.append(lid(start+(seam-start)*.065*t,True))
                closed.append(lid(start+(seam-start)*t,False))
                if k and i:
                    face=(idx-12,idx-1,idx,idx-11)
                    faces.append(face if (sign>0)==lower else face[::-1])
                    mats.append(2 if k==10 else (1 if k==9 else 0))
    mesh=bpy.data.meshes.new('EyeLid_'+side)
    mesh.from_pydata(points,[],faces);mesh.update()
    for material in tints:mesh.materials.append(material)
    for poly,mat in zip(mesh.polygons,mats):poly.material_index=mat;poly.use_smooth=True
    lidobj=bpy.data.objects.new(mesh.name,mesh)
    scene.collection.objects.link(lidobj)
    lidobj.shape_key_add(name='Basis')
    key=lidobj.shape_key_add(name='blink'+side,from_mix=False)
    for p,d in zip(key.data,closed):p.co=d
    lidobj.vertex_groups.new(name='head').add(list(range(len(points))),1,'REPLACE')
    lidobj.parent=a;lidobj.modifiers.new('Skin','ARMATURE').object=a
# Tapered whiskers follow the head. Use three individual arcs per cheek, with
# a swaying falloff at the tips, rooted behind the original muzzle surface.

whiskers=bpy.data.curves.new('Miao_WhiskerCurves','CURVE')
whiskers.dimensions='3D'
whiskers.bevel_depth=.00105
whiskers.bevel_resolution=1
whiskers.resolution_u=8
for side,sign in sides:
    for j,(dz,length) in enumerate([(.028,.197),(.004,.221),(-.023,.187)]):
        sp=whiskers.splines.new('POLY')
        sp.points.add(12)
        for i,p in enumerate(sp.points):
            t=i/12
            p.co=(sign*(.043+length*t),-.17-.029*sin(t*pi)-.006*t,.744-.007*j+dz*t+.012*sin(pi*t),1)
            p.radius=(1-t)**.77+.03
obj=bpy.data.objects.new('Miao_Whiskers',whiskers)
scene.collection.objects.link(obj)
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=obj;obj.select_set(True)
bpy.ops.object.convert(target='MESH')
obj=bpy.context.object
mat=bpy.data.materials.new('Champagne');mat.diffuse_color=(.96,.77,.54,1);mat.roughness=.48
obj.data.materials.append(mat)
obj.vertex_groups.new(name='head').add(list(range(len(obj.data.vertices))),1,'REPLACE')
obj.parent=a;obj.modifiers.new('Skin','ARMATURE').object=a
# V7 exposes the back of the head between inner lip seams in the widest vowel.
# Add a dark palate behind the fangs, well inside the cheeks and tongue.
bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=(0,-.158,.715))
throat=bpy.context.object;throat.name='Miao_Palate'
throat.scale=(.09,.036,.046)
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
throat.data.materials.append(cloth('Palate',(.049,.004,.006)))
for face in throat.data.polygons:face.use_smooth=True
throat.vertex_groups.new(name='head').add(list(range(len(throat.data.vertices))),1,'REPLACE')
throat.parent=a;throat.modifiers.new('Skin','ARMATURE').object=a
# Avoid quaternion sign flips through zero on the original 180 degree wrist rotation.
for action in list(bpy.data.actions):
    if 'Mouth' in action.name:continue
    for side,sign in sides:
        path='pose.bones["hand.'+side+'"].rotation_quaternion'
        curves=[action.fcurves.find(path,index=i) for i in range(4)]
        if None in curves:print("no wrist",action.name,len(action.fcurves));continue
        prev=Quaternion()
        for points in zip(*[c.keyframe_points for c in curves]):
            rot=Quaternion([p.co.y for p in points]);rot.make_compatible(prev);prev=rot
            for p,val in zip(points,rot):p.co.y=val
        for c in curves:c.update()
# Key all channels for stable GLB cross fades.
# During the wrist fold elongate the inside of the bend along the two-bone bisector.
# Bake in parent space for linear-blended GLB playback, no runtime constraints.
for action in list(bpy.data.actions):
    if not action.name.startswith(('Miao_Palm','Miao_Paw','Miao_Charge')):continue
    a.animation_data.action=action
    for side,sign in sides:
        b=a.pose.bones['hand.'+side]
        offsets=[]
        for frame in range(1,int(action.frame_range[1])+1):
            scene.frame_set(frame)
            u=b.parent.vector.normalized();v=b.vector.normalized()
            k=smooth((u.angle(v)-.47)/1.13)
            delta=(u+v).normalized()*(.046*k)
            R=b.parent.matrix.to_quaternion()@b.parent.bone.matrix_local.to_quaternion().inverted()@b.bone.matrix_local.to_quaternion()
            offsets.append(b.location.copy()+R.inverted()@delta)
        for frame,xyz in enumerate(offsets,1):
            b.location=xyz;b.keyframe_insert('location',frame=frame,group=b.name)
a.animation_data.action=None
def clip(name,frames,pose):
    action=bpy.data.actions.new('Miao_'+name)
    a.animation_data.action=action
    for i in range(frames+1):
        for b in a.pose.bones:b.matrix_basis=Matrix.Identity(4);b.rotation_mode='QUATERNION'
        pose(i/frames)
        for b in a.pose.bones:
            for k in ['location','rotation_quaternion','scale']:b.keyframe_insert(k,frame=i+1,group=b.name)
    a.animation_data.action=None
    tr=a.animation_data.nla_tracks.new();tr.name=action.name;tr.mute=True;tr.strips.new(action.name,1,action)
P=a.pose.bones
X=(1,0,0);Y=(0,1,0);Z=(0,0,1)
soles={s:[v.co.copy() for v in m.data.vertices if s*v.co.x>0 and v.co.z<.046] for s in (1,-1)}
def gait(t,run=False):
    u=2*pi*t;mag=1 if run else .62
    put(P['hips'],(.021*sin(u),0,(-.011 if not run else .001)-(.011 if not run else .024)*sin(2*u)))
    rotate(P['hips'],q(Z,.12*mag*cos(u))@q(Y,.025*sin(u)))
    rotate(P['chest'],q(Z,-.23*mag*cos(u))@q(X,.14 if run else .035))
    rotate(P['head'],q(X,-.105 if run else -.025)@q(Z,.095*mag*cos(u)))
    rotate(P['tail_01'],q(X,.29 if run else .08)@q(Z,.27*sin(u-.68)))
    rotate(P['tail_02'],q(X,.14*sin(2*u-.7))@q(Z,.19*sin(u-1)))
    for side,s in sides:
        h=u+(0 if s==1 else pi);swing=max(0,-sin(h))
        thigh=-mag*.74*cos(h)-.13-.36*swing
        knee=.18+(.24 if run else .13)*max(0,sin(h))+(.99 if run else .55)*swing
        rotate(P['thigh.'+side],q(X,thigh))
        rotate(P['shin.'+side],q(X,knee))
        rotate(P['foot.'+side],q(X,-thigh-knee-.13*swing))
        rotate(P['upper_arm.'+side],q(X,.66*mag*cos(h)-.12)@q(Y,-.08*s))
        rotate(P['forearm.'+side],q(X,-.56 if run else -.27))
        rotate(P['ear.'+side],q(X,.055*sin(2*u-.9)))
        rotate(P['hand.'+side],q(X,-.1+.12*mag*sin(h)))
        for j in range(4):
            rotate(P['finger%02d.%s'%(j+1,side)],q(X,.18*mag+.06*sin(h-.25*j)))
    # Fit the lowest point of a rigid sole to the ground. Leave a flight phase while running.
    bpy.context.view_layer.update()
    bottom=1
    for side,s in sides:
        foot=P['foot.'+side]
        matrix=foot.matrix@foot.bone.matrix_local.inverted()
        bottom=min(bottom,min((matrix@p).z for p in soles[s]))
    lift=max(0,-bottom) if run else -bottom
    P['hips'].location+=P['hips'].bone.matrix_local.to_quaternion().inverted()@Vector((0,0,lift))
clip('Walk',30,gait);clip('Run',20,lambda t:gait(t,True))
def kick(t):
    sec=t*1.3
    def ramp(x,d):return smooth((sec-x)/d)
    coil=ramp(0,.24)-ramp(.24,.25)
    rise=ramp(.08,.23)-ramp(.74,.38)
    extend=ramp(.25,.15)-ramp(.66,.18)
    turn=ramp(.26,.44)-ramp(.76,.46)
    # Shift the pelvis onto the right supporting foot, counterbalance with chest and arms.
    put(P['hips'],(-.07*rise,-.016*rise,-.033*coil+-.011*extend))
    rotate(P['hips'],q(Z,.13*coil-.17*turn)@q(Y,-.11*rise))
    rotate(P['thigh.L'],q(Z,.84*rise-1.24*turn)@q(X,-1.33*rise-.25*extend))
    rotate(P['shin.L'],q(X,.81*(rise-extend)))
    put(P["thigh.L"],(.026*rise,-.049*rise,-.014*rise))
    put(P["shin.L"],(0,0,-.065*extend))
    rotate(P['foot.L'],q(X,.11*extend-.37*rise))
    rotate(P['thigh.R'],q(Z,-.13*coil+.17*turn)@q(Y,-.21*rise)@q(X,-.42*coil))
    rotate(P['shin.R'],q(X,.72*coil))
    rotate(P['foot.R'],q(X,-.3*coil)@q(Y,.30*rise))
    rotate(P['chest'],q(Z,-.29*coil+.52*turn)@q(Y,.35*rise)@q(X,-.18*rise))
    rotate(P['head'],q(Z,.16*coil-.33*turn)@q(X,.14*rise))
    rotate(P['upper_arm.R'],q(Y,.48*rise)@q(X,.32*turn))
    rotate(P['upper_arm.L'],q(X,-.6*rise)@q(Y,-.34*rise))
    rotate(P['forearm.L'],q(X,-.8*rise))
    rotate(P['forearm.R'],q(X,-.44*rise+.18*turn))
    for side,s in sides:
        rotate(P['ear.'+side],q(X,.23*coil-.15*extend+.07*sin(6*pi*t)*rise))
        for j in range(4):
            rotate(P['finger%02d.%s'%(j+1,side)],q(X,.31*rise-.15*extend))
    rotate(P['tail_02'],q(Z,-.46*(ramp(.23,.39)-ramp(.69,.55)))@q(X,.27*rise))
    rotate(P['tail_01'],q(Z,.74*turn-.57*coil)@q(X,.31*rise))
    bpy.context.view_layer.update()
    stance=P['foot.R'].head
    P['hips'].location+=P['hips'].bone.matrix_local.to_quaternion().inverted()@(Vector((-.119,-.014,.077))-stance)
clip('Sweep',39,kick)
def separate(t):
    for side,s in sides:
        for j in range(4):
            flex=sin(pi*sat(t*4-j))**2
            rotate(P['finger%02d.%s'%(j+1,side)],q(X,.47*flex)@q(Y,s*(1.5-j)*.095*flex))
clip('Digits',60,separate)
# Animate the four digits one by one in the lifted-palm inspection clips.
for side,sign in sides:
    action=bpy.data.actions['Miao_Paw_Test_'+side]
    a.animation_data.action=action
    for j in range(4):
        bone=P['finger%02d.%s'%(j+1,side)]
        for f in range(1,33):
            k=sin(pi*sat((f-1)/31*4-j))**2
            rotate(bone,q(X,.46*k)@q(Y,sign*(1.5-j)*.066*k))
            bone.keyframe_insert('rotation_quaternion',frame=f,group=bone.name)
    a.animation_data.action=None
scene.frame_set(1);scene.frame_end=61
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=a;a.select_set(True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Miao_V9.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'Miao_V9.glb'),export_format='GLB',export_animation_mode='ACTIONS',export_force_sampling=True,export_frame_range=False,export_morph=True,export_morph_normal=False,export_influence_nb=4,export_yup=True)
