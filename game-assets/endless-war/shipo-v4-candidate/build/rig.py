import bpy,sys,numpy as np;sys.path.insert(0,'.')
from mathutils import Vector
import skel as K
D='/tmp/claude-0/s/559141923597/scratchpad/shipo/'
bpy.ops.wm.open_mainfile(filepath=D+'body_low.blend');o=bpy.data.objects['lo'];o.name='Shipo_Body';o.data.name='Shipo_Body'
import bmesh
o.data.transform(__import__('mathutils').Matrix.Scale(K.H,4))
zs=min(v.co.z for v in o.data.vertices)
a=bpy.data.armatures.new('Shipo_Rig');ao=bpy.data.objects.new('Shipo_Rig',a);bpy.context.collection.objects.link(ao)
bpy.ops.object.select_all(action='DESELECT');ao.select_set(True);bpy.context.view_layer.objects.active=ao;bpy.ops.object.mode_set(mode='EDIT')
for k in K.ORDER:
    b=a.edit_bones.new('mixamorig:'+k);b.head=K.J[k];c=K.child(k)
    if c:b.tail=K.J[c]
    else:
        p=K.PAR[k];b.tail=Vector(K.J[k])+Vector(K.J[k]-K.J[p]).normalized()*.02
    if k in K.PAR:b.parent=a.edit_bones['mixamorig:'+K.PAR[k]]
    b.use_deform=not(k.endswith('End') or k[-1]=='4')
bpy.ops.object.mode_set(mode='OBJECT')
for g in list(o.vertex_groups):o.vertex_groups.remove(g)
bpy.ops.object.select_all(action='DESELECT');o.select_set(True);ao.select_set(True);bpy.context.view_layer.objects.active=ao
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
names=[g.name[10:] for g in o.vertex_groups];n=len(o.data.vertices);W=np.zeros((n,len(names)))
for v in o.data.vertices:
    for g in v.groups:W[v.index,g.group]=g.weight
P=np.array([v.co for v in o.data.vertices])/K.H
print('unweighted',(W.sum(1)<.01).sum(),'of',n)
ix={k:i for i,k in enumerate(names)}
# rigid head above the chin; no hair following the neck
hd=(P[:,2]>.885)&(np.abs(P[:,0])<.09);W[hd]=0;W[hd,ix['Head']]=1
# boots: sole ahead of the ball bends, the rest is stiff
for S,s in(('Left',1),('Right',-1)):
    m=(P[:,0]*s>0)&(P[:,2]<.06);t=np.clip((-.048-P[m,1])/.03,0,1);W[m]=0;W[m,ix[S+'ToeBase']]=t;W[m,ix[S+'Foot']]=1-t
    up=[i for k,i in ix.items() if k.startswith(('Left' if S=='Right' else 'Right')) and ('Leg' in k or 'Foot' in k)]
    side=(P[:,0]*s>.012)&(P[:,2]<.5);W[np.ix_(side,up)]=0
# limit 4 influences + normalise
for i in range(n):
    r=W[i];
    if r.sum()<.01:
        d=[np.linalg.norm(P[i]*K.H-K.J[k]) for k in names];r[int(np.argmin(d))]=1
    q=np.argsort(r)[:-4];r[q]=0;r[r<.02]=0;r/=r.sum()
for g in list(o.vertex_groups):o.vertex_groups.remove(g)
for j,k in enumerate(names):
    g=o.vertex_groups.new(name='mixamorig:'+k)
    for i in np.nonzero(W[:,j])[0]:g.add([int(i)],float(W[i,j]),'REPLACE')
M=o.data.materials[0];M.name='Shipo_Body';N=M.node_tree
for nd in list(N.nodes):
    if nd.type in('TEX_IMAGE',):N.nodes.remove(nd)
def mat(M,c,nn,rough,metal):
    N=M.node_tree;b=[x for x in N.nodes if x.type=='BSDF_PRINCIPLED'][0];b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    t=N.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(c);N.links.new(t.outputs[0],b.inputs[0])
    t=N.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(nn);t.image.colorspace_settings.name='Non-Color';m=N.nodes.new('ShaderNodeNormalMap');N.links.new(t.outputs[0],m.inputs[1]);N.links.new(m.outputs[0],b.inputs['Normal'])
from PIL import Image
for k in('body','shield'):
    for s in 'cn':Image.open(f'{D}{k}_{s}.png').convert('RGB').save(f'{D}{k}_{s}.jpg',quality=90 if s=='c' else 88,subsampling=0 if s=='c' else 0)
mat(M,D+'body_c.jpg',D+'body_n.jpg',.82,.0)
bpy.ops.wm.save_as_mainfile(filepath=D+'rig.blend');print('rig ok',len(a.bones),'bones; min z',round(zs,4),'height',round(max(v.co.z for v in o.data.vertices)-zs,3))
