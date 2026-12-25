# sample stock mocap (hurt, fall) from the shared hero skeleton as world deltas
import bpy,numpy as np,sys;sys.path.insert(0,'.');import skel as K
D='/tmp/claude-0/s/559141923597/scratchpad/shipo/'
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath='/home/user/games/03_endless_war/assets/runtime/models/model03.glb')
ao=[x for x in bpy.data.objects if x.type=='ARMATURE'][0];s=bpy.context.scene;out={}
M=ao.matrix_world.copy();pb={b.name[10:]:b for b in ao.pose.bones}
rest={k:np.array((M@b.bone.matrix_local).to_3x3().normalized()) for k,b in pb.items()};rp={k:np.array((M@b.bone.matrix_local).translation) for k,b in pb.items()}
A={}
for k in K.ORDER:
    c=K.child(k)
    if c is None:A[k]=np.eye(3);continue
    from mathutils import Vector
    A[k]=np.array(Vector(K.J[c]-K.J[k]).rotation_difference(Vector(rp[c]-rp[k])).to_matrix())
print('rest arm dir',(rp['LeftForeArm']-rp['LeftArm']).round(2),'hip z',rp['Hips'].round(3))
for nm in('hit_to_body_01','fall','run'):
    act=[a for a in bpy.data.actions if a.name.split('.')[0].startswith(nm)][0];ao.animation_data_create();ao.animation_data.action=act
    if hasattr(ao.animation_data,'action_slot') and act.slots:ao.animation_data.action_slot=act.slots[0]
    f0,f1=act.frame_range;fps=s.render.fps;R=[];T=[];tt=np.arange(0,(f1-f0)/fps+1e-6,1/30)
    for t in tt:
        f=f0+t*fps;s.frame_set(int(f),subframe=f-int(f));m={k:(M@b.matrix) for k,b in pb.items()}
        R.append([np.array(m[k].to_3x3().normalized())@rest[k].T@A[k] for k in K.ORDER]);T.append(np.array(m['Hips'].translation)-rp['Hips'])
    out[nm+'_R']=np.array(R);out[nm+'_T']=np.array(T)*(K.J['Hips'][2]/rp['Hips'][2]);out[nm+'_t']=tt;print(nm,len(tt),np.round(out[nm+'_T'][-1],2))
np.savez(D+'stock.npz',**out)
