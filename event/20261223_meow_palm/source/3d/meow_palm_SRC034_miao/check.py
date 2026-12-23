"""Blender 4.3 background geometry diagnostic, imported GLB only. No file writes."""
import bpy,sys,collections
from mathutils.bvhtree import BVHTree
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
bpy.ops.import_scene.gltf(filepath=sys.argv[-1])
body=next(x for x in bpy.context.scene.objects if x.type=='MESH' and x.data.shape_keys and 'jawOpen' in x.data.shape_keys.key_blocks)
arm=next(x for x in bpy.context.scene.objects if x.type=='ARMATURE')
print('BONES',list(arm.data.bones.keys()))
print('ACTIONS',[a.name for a in bpy.data.actions])
print('MORPHS',list(body.data.shape_keys.key_blocks.keys()))
groups=[body.vertex_groups[max(v.groups,key=lambda g:g.weight).group].name for v in body.data.vertices]
for obj in bpy.context.scene.objects:
    if obj.type=='MESH':print('FINGERS',obj.name,collections.Counter(obj.vertex_groups[max(v.groups,key=lambda g:g.weight).group].name for v in obj.data.vertices if v.groups and any('finger' in obj.vertex_groups[g.group].name for g in v.groups)))
tri=[tuple(f.vertices) for f in body.data.polygons]
labels=[collections.Counter(groups[v] for v in face).most_common(1)[0][0] for face in tri]
def inspect(label):
    bpy.context.view_layer.update()
    mesh=body.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    points=[v.co.copy() for v in mesh.vertices]
    tree=BVHTree.FromPolygons(points,tri,all_triangles=True)
    counts=collections.Counter()
    for i,j in tree.overlap(tree):
        if i>=j or not set(tri[i]).isdisjoint(tri[j]):continue
        if any((points[s]-points[t]).length<1e-6 for s in tri[i] for t in tri[j]):continue
        counts[tuple(sorted([labels[i],labels[j]]))]+=1
    print('WRIST',label,sum(n for pair,n in counts.items() if any(k.startswith('forearm') for k in pair) and any(k.startswith('hand') for k in pair)),flush=True)
    print('SCAN',label,sum(counts.values()),counts.most_common(8),flush=True)
for a in bpy.data.actions:
    if 'Mouth' in a.name:continue
    arm.animation_data.action=a
    for frame in range(1,int(a.frame_range[1])+1):
        bpy.context.scene.frame_set(frame)
        inspect(a.name+'@'+str(frame))
arm.animation_data.action=next(a for a in bpy.data.actions if 'Idle' in a.name)
body.data.shape_keys.animation_data_clear()
for weights in [(0,0,0),(.79,.13,0),(.16,0,.72),(.55,.39,0),(.42,.33,.1),(.86,.12,0)]:
    for k,w in zip(['jawOpen','mouthWide','mouthRound'],weights):
        body.data.shape_keys.key_blocks[k].value=w
    inspect(str(weights))
sweep=next((a for a in bpy.data.actions if 'Sweep' in a.name),None)
if sweep:
    arm.animation_data.action=sweep
    feet=[]
    for i in range(1,41):
        bpy.context.scene.frame_set(i)
        feet.append([arm.pose.bones['foot.'+side].head.copy() for side in ['L','R']])
    print('STANCE_MAX_M',max((b-feet[0][1]).length for _,b in feet))
    print('SWEEP_X_M',min(a.x for a,_ in feet),max(a.x for a,_ in feet))
    # Isolate each digit against its own palm, remove movement inherited from the hand.
    for side in ['L','R']:
        arm.animation_data.action=next(a for a in bpy.data.actions if 'Paw_Test_'+side in a.name)
        angles=[]
        for frame in range(1,33):
            bpy.context.scene.frame_set(frame)
            angles.append([arm.pose.bones['finger%02d.%s'%(j,side)].matrix_basis.to_quaternion().angle for j in range(1,5)])
        for j in range(4):
            peak=max(range(32),key=lambda f:angles[f][j])
            print('ISOLATE',side,j+1,peak+1,[round(x,5) for x in angles[peak]])
            assert angles[peak][j]>.44 and max(x for k,x in enumerate(angles[peak]) if k!=j)<.001
    for key in ('blinkL','blinkR','browL','browR'):
        delta=body.data.shape_keys.key_blocks[key].data
        affected=[v.co.x for v in body.data.vertices if (v.co-delta[v.index].co).length>.00001]
        print('FACE',key,len(affected),min(affected),max(affected))
        assert affected and (min(affected)>0 if key.endswith('L') else max(affected)<0)
