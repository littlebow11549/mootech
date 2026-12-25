import bpy,sys,json,numpy as np;sys.path.insert(0,'.')
from mathutils import Matrix,Quaternion,Vector
import skel as K,motion as M
D0='/tmp/claude-0/s/559141923597/scratchpad/shipo/'
bpy.ops.wm.open_mainfile(filepath=D0+'rig.blend');ao=bpy.data.objects['Shipo_Rig'];o=bpy.data.objects['Shipo_Body']
n=len(o.data.vertices);W=np.zeros((n,len(K.ORDER)));ix={'mixamorig:'+k:i for i,k in enumerate(K.ORDER)};gn=[ix[g.name] for g in o.vertex_groups]
for v in o.data.vertices:
    for g in v.groups:W[v.index,gn[g.group]]=g.weight
P=np.array([v.co for v in o.data.vertices]);R0=np.array([K.J[k] for k in K.ORDER])
def skin(D,X):
    out=np.zeros_like(P)
    for i,k in enumerate(K.ORDER):
        w=W[:,i]
        if w.any():out+=w[:,None]*((P-R0[i])@D[k].T+X[k])
    return out
# shield
with bpy.data.libraries.load(D0+'shield_low.blend') as (a,b):b.objects=['lo']
sh=b.objects[0];bpy.context.collection.objects.link(sh);sh.name=sh.data.name='Shipo_Shield';SC=.84
c=Vector((0,0,.5));sh.data.transform(Matrix.Rotation(np.pi/2,4,'Z')@Matrix.Scale(SC,4)@Matrix.Translation(-c));sh.matrix_world=Matrix.Identity(4)
import types;src=open('rig.py').read();ns={'bpy':bpy};exec(src[src.index('def mat('):src.index('from PIL')],ns)
m=sh.data.materials[0];m.name='Shipo_Shield'
for nd in list(m.node_tree.nodes):
    if nd.type=='TEX_IMAGE':m.node_tree.nodes.remove(nd)
ns['mat'](m,D0+'shield_c.jpg',D0+'shield_n.jpg',.78,.05)
SP=np.array([v.co for v in sh.data.vertices])  # local: convex to +y (back), up z
BACK=(M.rx(-.10),np.array([0,.40,1.27]))   # rest-space transform, follows Spine2
gD,gX=M.solve(M.guard_hold(0))
ARMW=(M.rz(np.pi)@M.rx(.08),M.V(.06,.66,1.05))  # guard pose world transform, follows LeftForeArm
fa=gD['LeftForeArm'];ARM=(fa.T@ARMW[0],fa.T@(ARMW[1]-gX['LeftForeArm']))
def shield(D,X,w):
    A=(D['Spine2']@BACK[0],X['Spine2']+D['Spine2']@(BACK[1]-K.J['Spine2']));B=(D['LeftForeArm']@ARM[0],X['LeftForeArm']+D['LeftForeArm']@ARM[1])
    return A if w<.5 else B
from mathutils.bvhtree import BVHTree
SBV=BVHTree.FromPolygons([tuple(p) for p in SP],[tuple(p.vertices) for p in sh.data.polygons])
grp={'head':['Head','Neck'],'l_arm':['LeftArm','LeftForeArm'],'r_arm':['RightArm','RightForeArm'],'hands':[k for k in K.ORDER if 'Hand' in k],'legs':[k for k in K.ORDER if 'Leg' in k or 'Foot' in k]}
GV={g:[i for i in range(n) if sum(W[i,K.ORDER.index(k)] for k in ks)>.9][::3] for g,ks in grp.items()}
def pen(v,S):
    out={}
    for g,ii in GV.items():
        q=(v[ii]-S[1])@S[0];d=0
        for p in q:
            p=Vector(p.tolist())
            if abs(p.x)>.3 or abs(p.y)>.36 or abs(p.z)>.43:continue
            odd=0
            for dr in ((.13,.21,1),(-1,.17,.11),(.19,1,-.23)):
                dv=Vector(dr).normalized();c=0;o_=p.copy()
                while c<40:
                    h_=SBV.ray_cast(o_,dv,3)
                    if h_[0] is None:break
                    c+=1;o_=h_[0]+dv*1e-5
                odd+=c%2
            if odd>=2:d=max(d,SBV.find_nearest(p)[3])
        out[g]=d
    return out
ON={'guard_up':1,'guard_hold':1,'guard_bash':1,'arrival':1,'invoke':1}
def push_action(name,Ds,Hx,fps,loop):
    act=bpy.data.actions.new(name);ao.animation_data_create();ao.animation_data.action=act
    prev={}
    for f,(D,hx) in enumerate(zip(Ds,Hx)):
        for k in K.ORDER:
            if k.endswith('End') or k[-1]=='4':continue
            pb=ao.pose.bones['mixamorig:'+k];rest=np.array(pb.bone.matrix_local.to_3x3());dp=D[K.PAR[k]] if k in K.PAR else np.eye(3)
            q=Matrix((rest.T@dp.T@D[k]@rest).tolist()).to_quaternion()
            if k in prev and prev[k].dot(q)<0:q.negate()
            prev[k]=q;pb.rotation_mode='QUATERNION';pb.rotation_quaternion=q;pb.keyframe_insert('rotation_quaternion',frame=f*FPS/fps,group=k)
            if k=='Hips':pb.location=Vector((rest.T@(hx-K.J['Hips'])).tolist());pb.keyframe_insert('location',frame=f*FPS/fps,group=k)
    tr=ao.animation_data.nla_tracks.new();tr.name=name;slot=ao.animation_data.action_slot;st=tr.strips.new(name,0,act)
    try:st.action_slot=slot
    except Exception as e:print('slot',e)
    tr.mute=True;ao.animation_data.action=None
FPS=60;bpy.context.scene.render.fps=FPS
rep={};frames={};fist=[i for i in range(n) if sum(W[i,K.ORDER.index(k)] for k in K.ORDER if 'Hand' in k)>.9]
only=sys.argv[sys.argv.index('--')+1].split(',') if '--' in sys.argv else None
for name,(fn,T,fps,loop) in M.CLIPS.items():
    N=max(2,round(T*fps));Ds=[];Hx=[];mins=[];balls=[];shm=[];hands=[];fz=[];pn={}
    for i in range(N+1):
        t=T*i/N;p=fn(t);D,X=M.solve(p)
        w=ON.get(name,0) and (0 if (name in('guard_up','invoke') and t<.08) or (name=='guard_bash' and t>.42) else 1)
        v=skin(D,X);S=shield(D,X,w);sv=SP@S[0].T+S[1]
        if p.get('ground'):
            lo=min(v[:,2].min(),sv[:,2].min());dz=np.array([0,0,-lo+.0]);X={k:x+dz for k,x in X.items()};v=v+dz;sv=sv+dz
        if i%4==0:
            for g_,d_ in pen(v,S).items():pn[g_]=max(pn.get(g_,0),d_)
        fz.append((round(float(v[fist,2].min()),3),round(t,3)));Ds.append(D);Hx.append(X['Hips']);mins.append(v[:,2].min());shm.append(sv[:,2].min());balls.append([X['LeftToeBase'],X['RightToeBase']]);hands.append([X['LeftHandMiddle1'],X['RightHandMiddle1']])
    ho=sorted(fz)[0];push_action(name,Ds,Hx,fps,loop);balls=np.array(balls);hands=np.array(hands);frames[name]=(Ds,Hx)
    rep[name]=dict(sec=T,frames=N+1,min_z=[round(float(min(mins)),3),round(float(max(mins)),3)],shield_min_z=round(float(min(shm)),3),fist_low=ho,shield_overlap_mm={g_:round(d_*1000) for g_,d_ in pn.items() if d_>.004})
    if name=='run':
        s=balls[:,0];ts=np.arange(N+1)*T/N;pl=ts<=M.ST*T;drift=-s[pl][:,1]+M.VEL*ts[pl];rep[name]['foot_slip_mm']=round(float(np.ptp(drift))*1000,1)
    elif not loop and name not in('roll','arrival'):rep[name]['foot_slide_mm']=[round(float(np.linalg.norm(np.ptp(balls[:,j],axis=0)))*1000) for j in(0,1)]
z=np.load(D0+'stock.npz')
for nm,out,sc in(('hit_to_body_01','hurt',1.),('fall','fall',.45)):
    R,T,tt=z[nm+'_R'],z[nm+'_T'],z[nm+'_t']
    if out=='hurt':q=(tt<=.75);R,T,tt=R[q],T[q],tt[q]
    Ds=[];Hx=[];mn=[]
    for i in range(len(tt)):
        D={k:R[i,j] for j,k in enumerate(K.ORDER)};
        for S,s in(('Left',1),('Right',-1)):
            HR=D[S+'Hand']
            for f in('Index','Middle','Ring','Pinky'):
                c=HR
                for j,a in enumerate((.7,.8,.5,0)):
                    axw=np.cross(c@np.array([s,0,0.]),-(c@np.array([0,0,1.])));c=M.axis(axw,a)@c;D[f'{S}Hand{f}{j+1}']=c
            for j in range(4):D[f'{S}HandThumb{j+1}']=HR
        h=K.J['Hips']+T[i]*np.array([sc,sc,1]);X={'Hips':h}
        for k in K.ORDER[1:]:X[k]=X[K.PAR[k]]+D[K.PAR[k]]@(K.J[k]-K.J[K.PAR[k]])
        v=skin(D,X);S_=shield(D,X,0);lo=v[:,2].min()
        h=h+np.array([0,0,-lo]);Ds.append(D);Hx.append(h);mn.append(lo)
    push_action(out,Ds,Hx,30,False);rep[out]=dict(sec=round(float(tt[-1]),2),frames=len(tt),lift_corrected=[round(min(mn),3),round(max(mn),3)]);frames[out]=(Ds,Hx)
def empty(name,bone,R,t):
    e=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(e);e.parent=ao;e.parent_type='BONE';e.parent_bone='mixamorig:'+bone
    e.matrix_world=Matrix.Translation(t.tolist())@Matrix(R.tolist()).to_4x4();return e
for pb in ao.pose.bones:pb.matrix_basis=Matrix.Identity(4)
bpy.context.view_layer.update()
empty('Shield_Back','Spine2',*BACK);empty('Shield_Arm','LeftForeArm',ARM[0],K.J['LeftForeArm']+ARM[1])
json.dump(rep,open(D0+'report.json','w'),indent=1,default=float);print(json.dumps(rep,default=float))
bpy.ops.wm.save_as_mainfile(filepath=D0+'anim.blend')
bpy.context.view_layer.update()
sel=lambda l:[x.select_set(x in l) for x in bpy.data.objects]
sel([ao,o]+[e for e in bpy.data.objects if e.type=='EMPTY'])
kw=dict(export_format='GLB',use_selection=True,export_yup=True,export_image_format='AUTO',export_tangents=False)
bpy.ops.export_scene.gltf(filepath=D0+'model06.glb',export_animations=True,export_animation_mode='NLA_TRACKS',export_force_sampling=True,export_optimize_animation_size=True,export_def_bones=False,export_anim_single_armature=True,export_rest_position_armature=True,**kw)
sel([sh]);bpy.ops.export_scene.gltf(filepath=D0+'model06-shield.glb',export_animations=False,**kw)
