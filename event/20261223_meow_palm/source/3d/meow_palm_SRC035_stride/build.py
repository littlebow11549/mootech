"""blender -b Miao_V9.blend -P build.py -- output_directory"""
import bpy,sys,math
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
# Smooth material coordinates through the belly, thigh and ankle.
# Tail and lower body approach within a few mm. Separate them by connectivity.
import numpy as np
verts=m.data.vertices
xyz=np.array([v.co for v in verts])
adj=[[] for v in verts]
for e in m.data.edges:
    i,j=e.vertices;adj[i].append(j);adj[j].append(i)
def region(index,height):
    seen={index};stack=[index]
    while stack:
        for j in adj[stack.pop()]:
            if j not in seen and xyz[j,2]<height:
                seen.add(j);stack.append(j)
    return seen
leg=region(int(xyz[:,2].argmin()),.335)
tail=region(int(xyz[:,1].argmax()),.335)
print('regions',len(leg),len(tail))
assert not leg.intersection(tail)
def ramp(t):return smooth(.5+.5*t)
for i in leg|tail:
    x,y,z=xyz[i];side='L' if x>0 else 'R';x=abs(x)
    if i in tail:
        t=ramp((z-.27)/.085)
        top=ramp((z-.361)/.065)
        ww={'tail_03':1-t,'tail_02':t-top,'tail_01':top}
    else:
        # Wide hip transitions and medial falloff prevent the belly being stuck to the knee.
        outer=ramp((x-.038)/.071)
        sideblend=1-(1-outer)*ramp((z-.122)/.056)
        hip=ramp((z-.249)/.152)
        knee=ramp((z-.157)/.083)
        # Keep the toes and ball with the foot. Do not hinge across the toes.
        foot=1-ramp((z-.098-.54*max(0,-y-.096))/.061)
        bend=(1-foot)*sideblend
        ww={'hips':(1-foot)*(1-sideblend)+bend*knee*hip,'thigh.'+side:bend*knee*(1-hip),'shin.'+side:bend*(1-knee),'foot.'+side:foot}
    k=smooth((z-.295)/.04)
    mix={key:w*(1-k) for key,w in ww.items()}
    for g in verts[i].groups:
        key=m.vertex_groups[g.group].name;mix[key]=mix.get(key,0)+g.weight*k
    assign(m,i,mix)
# Fair the skinning field without smoothing the fur or texture seams.
area=leg|tail
for _ in range(3):
    updated={}
    for i in area:
        w={}
        for j in [i,*adj[i]]:
            for g in verts[j].groups:
                key=m.vertex_groups[g.group].name
                w[key]=w.get(key,0)+g.weight*(.53 if i==j else .47/len(adj[i]))
        w=dict(sorted(w.items(),key=lambda a:-a[1])[:4])
        updated[i]={k:v/sum(w.values()) for k,v in w.items()}
    for i,w in updated.items():assign(m,i,w)

# Relax sliver triangles near the inner thigh without changing the UV layout.
pos=xyz.copy()
for _ in range(4):
    nxt=pos.copy()
    for i in area:
        z=xyz[i,2]
        weight=.51*smooth((z-.043)/.045)*smooth((.335-z)/.043)
        nxt[i]+=weight*(pos[adj[i]].mean(0)-pos[i])
    pos=nxt
for i in area:
    offset=Vector(pos[i]-xyz[i])
    for key in m.data.shape_keys.key_blocks:key.data[i].co+=offset
    verts[i].co=pos[i]

# Soften the transition from the tail stalk into the sacrum at lateral extremes.
for _ in range(12):
    change={}
    for i in np.where((xyz[:,1]>.097)&(xyz[:,2]>.29)&(xyz[:,2]<.45))[0]:
        w={}
        for j in [i,*adj[i]]:
            for g in verts[j].groups:
                key=m.vertex_groups[g.group].name
                w[key]=w.get(key,0)+g.weight*(.36 if i==j else .64/len(adj[i]))
        w=dict(sorted(w.items(),key=lambda a:-a[1])[:4])
        change[i]={k:v/sum(w.values()) for k,v in w.items()}
    for i,w in change.items():assign(m,int(i),w)
# Even out the narrow strip where the tail joins the torso.
surface=[int(i) for i in np.where((xyz[:,1]>.094)&(xyz[:,2]>.29)&(xyz[:,2]<.442))[0]]
prev=pos.copy()
for _ in range(4):
    nxt=prev.copy()
    for i in surface:
        y,z=xyz[i,1:]
        k=.53*smooth((y-.094)/.03)*smooth((z-.29)/.04)*smooth((.442-z)/.048)
        nxt[i]+=k*(prev[adj[i]].mean(0)-prev[i])
    prev=nxt
for i in surface:
    offset=Vector(prev[i]-pos[i])
    for key in m.data.shape_keys.key_blocks:key.data[i].co+=offset
    verts[i].co=prev[i]

# Fair the medial seam across both sides. Keep weight gradients continuous.
center=[i for i in leg if abs(xyz[i,0])<.061 and .135<xyz[i,2]<.238]
for _ in range(5):
    change={}
    for i in center:
        t=.68*smooth((.061-abs(xyz[i,0]))/.039)*smooth((xyz[i,2]-.135)/.034)*smooth((.238-xyz[i,2])/.041)
        w={}
        for j in [i,*adj[i]]:
            for g in verts[j].groups:
                key=m.vertex_groups[g.group].name
                w[key]=w.get(key,0)+g.weight*(1-t if i==j else t/len(adj[i]))
        w=dict(sorted(w.items(),key=lambda a:-a[1])[:4])
        change[i]={k:v/sum(w.values()) for k,v in w.items()}
    for i,w in change.items():assign(m,i,w)
P=a.pose.bones
sides=[('L',1),('R',-1)]
X=(1,0,0);Y=(0,1,0);Z=(0,0,1)
def skin(rest,goal,rot):
    return Matrix.Translation(goal)@rot.to_matrix().to_4x4()@Matrix.Translation(-rest)
def apply(b,parent,desired):
    B=b.bone.matrix_local
    b.matrix_basis=B.inverted()@parent.inverted()@desired@B
def root(delta,r):
    h=P['hips'].bone.head_local
    put(P['hips'],delta);rotate(P['hips'],r)
    return skin(h,h+Vector(delta),r)
def points(s):
    return [Vector((s*.123,y,z)) for y,z in [(-.102,.275),(-.078,.174),(-.063,.082)]]
def plant(side,s,pelvis,dy=0,height=0,pitch=0):
    # Two segment IK. Lock ground contact to the ball of the paw while rolling off.
    H,K,A=points(s)
    h=pelvis@H
    toe=Vector((A.x,-.182,.0))
    Q=q(X,pitch)
    dst=toe+Vector((0,dy,height))+Q@(A-toe)
    axis=dst-h;d=axis.length;axis.normalize()
    l1=(H-K).length;l2=(K-A).length
    along=(l1*l1+d*d-l2*l2)/(2*d)
    tangent=Vector((0,-1,0));tangent=(tangent-axis*tangent.dot(axis)).normalized()
    # Soften IK near extension. Limited stretch avoids a knee snap.
    off=.014+.026*math.tanh(max(0,l1*l1-along*along-.0002)/.0022)
    k=h+axis*along+tangent*off
    r=(K-H).rotation_difference(k-h)
    r2=(A-K).rotation_difference(dst-k)
    thigh=skin(H,h,r)
    shin=skin(K,k,r2)
    foot=skin(A,dst,Q)
    apply(P['thigh.'+side],pelvis,thigh)
    apply(P['shin.'+side],thigh,shin)
    apply(P['foot.'+side],shin,foot)
def clip(name,n,pose):
    action=bpy.data.actions['Miao_'+name]
    for curve in list(action.fcurves):action.fcurves.remove(curve)
    a.animation_data.action=action
    prev={}
    for i in range(n+1):
        for b in P:b.matrix_basis=Matrix.Identity(4);b.rotation_mode='QUATERNION'
        pose(i/n)
        for b in P:
            if b.name in prev:b.rotation_quaternion.make_compatible(prev[b.name])
            prev[b.name]=b.rotation_quaternion.copy()
            for key in ('location','rotation_quaternion','scale'):
                b.keyframe_insert(key,frame=i+1,group=b.name)
    a.animation_data.action=None
def gait(t,run=False):
    u=2*pi*t
    mag=1 if run else .64
    stance=.28 if run else .51
    stride=.9 if run else .424

    bounce=(.022-.019*cos(2*(u-.83))) if run else (-.012-.005*cos(2*u-.5))
    pelvis=root(((.013 if run else .024)*sin(u+.14),0,bounce),q(Z,-.111*mag*cos(u))@q(Y,.034*sin(u-.22)))
    rotate(P['chest'],q(Z,.26*mag*cos(u-.24))@q(X,.235 if run else .06))
    rotate(P['head'],q(X,(-.181 if run else -.044)+.021*sin(2*u-.4))@q(Z,-.14*mag*cos(u-.4)))
    rotate(P['tail_01'],q(X,.17+.17*mag)@q(Z,.16+.19*sin(u-.58)))
    rotate(P['tail_02'],q(X,.14*sin(2*u-.78))@q(Z,.19+.24*sin(u-1.1)))
    rotate(P['tail_03'],q(X,.068*sin(2*u-1.16))@q(Z,.15*sin(u-1.42)))
    for side,s in sides:
        p=(t+(0 if s>0 else .5))%1
        h=p*2*pi
        f=sat((p-stance)/(1-stance))
        dy=stride*(p-stance/2-smooth(f))
        lift=(.027 if run else .022)*sin(pi*f)**2
        pitch=(.107 if run else .088)*sin(pi*f)**2*(1+.52*cos(pi*f))
        plant(side,s,pelvis,dy,lift,pitch)
        rotate(P['upper_arm.'+side],q(X,mag*.75*cos(h+.20)+.072)@q(Y,-.08*s))
        rotate(P['forearm.'+side],q(X,(-.95 if run else -.415)-.185*sin(h-.4)))
        rotate(P['hand.'+side],q(X,-.09+mag*.127*sin(h-.5)))
        rotate(P['ear.'+side],q(X,.07*mag*sin(2*u-.9)))
        for j in range(4):
            rotate(P['finger%02d.%s'%(j+1,side)],q(X,.18*mag+.06*sin(h-.25*j)))
clip('Walk',30,gait);clip('Run',20,lambda t:gait(t,True))
def kick(t):
    sec=t*1.3
    def ramp(at,duration):return smooth((sec-at)/duration)
    coil=ramp(0,.19)-ramp(.19,.24)
    lift=ramp(.07,.23)-ramp(.76,.32)
    drive=ramp(.22,.19)-ramp(.66,.2)
    cross=ramp(.27,.46)-ramp(.73,.41)
    land=ramp(.81,.21)-ramp(1.02,.28)
    shift=ramp(.025,.27)-ramp(.83,.45)
    twist=.15*coil+.22*lift-.49*cross
    pelvis=root((-.071*shift,.006*shift,-.021*coil-.009*lift-.012*land),q(Z,twist)@q(Y,-.10*lift))
    plant('R',-1,pelvis)
    plant('L',1,pelvis,height=.009*sin(pi*lift))
    joints=[P[name+'.L'] for name in ('thigh','shin','foot')]
    flat=[b.matrix_basis.copy() for b in joints]
    H,K,A=points(1)
    h=pelvis@H+Vector((.018*lift,-.056*lift,.080*math.sqrt(max(lift,0))-.068*lift+.009*sin(pi*lift)))
    yaw=.80*lift-1.41*cross
    thighRot=q(Z,yaw)@q(X,-1.15*lift-.422*drive)
    shinRot=thighRot@q(X,.38*(lift-drive)-.136*drive)
    k=h+thighRot@(K-H)* (1+.23*drive)
    dst=k+shinRot@(A-K)*(1+.19*drive)
    thigh=skin(H,h,thighRot)
    shin=skin(K,k,shinRot)
    foot=skin(A,dst+Vector((0,0,.009*sin(pi*lift))),shinRot@q(X,.06*lift-.097*sin(pi*lift)))
    apply(P['thigh.L'],pelvis,thigh)
    apply(P['shin.L'],thigh,shin)
    apply(P['foot.L'],shin,foot)
    for b,rest in zip(joints,flat):b.matrix_basis=rest.lerp(b.matrix_basis,smooth(lift*2.25))
    rotate(P['chest'],q(Z,-.29*coil-.29*lift+.51*cross)@q(Y,.34*lift)@q(X,-.18*lift+.09*land))
    rotate(P['head'],q(Z,.12*coil+.07*lift-.03*cross)@q(X,.12*lift-.07*land))
    rotate(P['upper_arm.R'],q(Y,.47*lift)@q(X,.25*cross-.27*coil))
    rotate(P['upper_arm.L'],q(X,-.53*lift)@q(Y,-.24*lift))
    rotate(P['forearm.L'],q(X,-.63*lift-.19*coil))
    rotate(P['forearm.R'],q(X,-.41*lift+.18*cross-.32*coil))
    for side,s in sides:
        rotate(P['ear.'+side],q(X,.2*coil-.14*drive+.09*land))
        for j in range(4):rotate(P['finger%02d.%s'%(j+1,side)],q(X,.31*lift-.15*drive))
    rotate(P['tail_01'],q(Z,.28*cross-.29*coil)@q(X,.24*lift))
    rotate(P['tail_02'],q(Z,-.32*(ramp(.23,.39)-ramp(.69,.55)))@q(X,.27*lift))
clip('Sweep',39,kick)
# Preserve upper body animation. Anchor paw soles during the preparatory dip.
for name in ['Charge','Palm_L','Palm_R']:
    action=bpy.data.actions['Miao_'+name]
    a.animation_data.action=action
    for i in range(1,int(action.frame_range[1])+1):
        scene.frame_set(i)
        b=P['hips']
        pelvis=b.matrix@b.bone.matrix_local.inverted()
        if name=='Charge':
            u=(i-1)/45
            power=sin(pi*u)**2
            pelvis=root((.01*power,.002*power,-.020*power),q(Z,-.04*power))
            b.keyframe_insert('location',frame=i,group=b.name)
            b.keyframe_insert('rotation_quaternion',frame=i,group=b.name)
        for side,s in sides:
            plant(side,s,pelvis)
            for joint in ('thigh','shin','foot'):
                b=P[joint+'.'+side]
                for k in ['location','rotation_quaternion','scale']:b.keyframe_insert(k,frame=i,group=b.name)
    a.animation_data.action=None
scene.frame_set(1);scene.frame_end=61
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=a;a.select_set(True)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Miao_V10.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'Miao_V10.glb'),export_format='GLB',export_animation_mode='ACTIONS',export_force_sampling=True,export_frame_range=False,export_morph=True,export_morph_normal=False,export_influence_nb=4,export_yup=True)
