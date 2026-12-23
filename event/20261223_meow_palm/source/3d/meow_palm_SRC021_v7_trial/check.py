"""Blender 4.3 background geometry diagnostic, imported GLB only. No file writes."""
import bpy,sys,collections
from mathutils.bvhtree import BVHTree
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
bpy.ops.import_scene.gltf(filepath=sys.argv[-1])
body=next(x for x in bpy.context.scene.objects if x.type=='MESH')
arm=next(x for x in bpy.context.scene.objects if x.type=='ARMATURE')
print('BONES',list(arm.data.bones.keys()))
print('ACTIONS',[a.name for a in bpy.data.actions])
print('MORPHS',list(body.data.shape_keys.key_blocks.keys()))
groups=[body.vertex_groups[max(v.groups,key=lambda g:g.weight).group].name for v in body.data.vertices]
print('FINGERS',collections.Counter(x for x in groups if 'finger' in x))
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
        counts[tuple(sorted([labels[i],labels[j]]))]+=1
    print('SCAN',label,sum(counts.values()),counts.most_common(8),flush=True)
for a in bpy.data.actions:
    if 'Mouth' in a.name:continue
    arm.animation_data.action=a
    for frame in [1,11,18,25,int(a.frame_range[1])]:
        bpy.context.scene.frame_set(frame)
        inspect(a.name+'@'+str(frame))
arm.animation_data.action=next(a for a in bpy.data.actions if 'Idle' in a.name)
body.data.shape_keys.animation_data_clear()
for weights in [(0,0,0),(.79,.13,0),(.16,0,.72),(.55,.39,0),(.42,.33,.1),(.86,.12,0)]:
    for k,w in zip(['jawOpen','mouthWide','mouthRound'],weights):
        body.data.shape_keys.key_blocks[k].value=w
    inspect(str(weights))
