"""Blender 4.3 background geometry diagnostic. Writes only the specified JSON report."""
import bpy,sys
from mathutils.bvhtree import BVHTree
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
bpy.ops.import_scene.gltf(filepath=sys.argv[-1])
body=next(x for x in bpy.context.scene.objects if x.type=='MESH' and x.data.shape_keys and 'jawOpen' in x.data.shape_keys.key_blocks)
arm=next(x for x in bpy.context.scene.objects if x.type=='ARMATURE')
# Test by rest-space region rather than dominant bone, which changes after painting.
# Compare each triangle at the hip/ankle against the full body. Ignore shared edges
# and GLB vertices split on UV seams, even if their imported indices differ.
import numpy as np, json
p=np.array([v.co for v in body.data.vertices])
tri=np.array([list(f.vertices) for f in body.data.polygons])
mid=p[tri].mean(1)
regions=np.full(len(tri),'other',dtype='U8')
mask=(abs(mid[:,0])<.231)&(mid[:,2]<.366)
regions[mask]='hip'
regions[mask&(mid[:,2]<.125)]='ankle'
regions[mask&(mid[:,1]>.093)&(abs(mid[:,0])<.088)]='tail'
tri=tri.tolist()
weld=np.unique(np.round(p,6),axis=0,return_inverse=True)[1].reshape(-1)
edges=[set(weld[list(face)]) for face in tri]
soles=[(p[:,2]<.037)&(s*p[:,0]>0) for s in [1,-1]]
report={}
for name in ['Walk','Run','Sweep','Charge','Palm_L','Palm_R','Idle','Paw_Test_L','Paw_Test_R','Digits']:
    action=next(act for act in bpy.data.actions if act.name.startswith('Miao_'+name+'_'))
    arm.animation_data.action=action
    steps=2 if name in ('Walk','Run','Sweep','Charge') else 1
    rows=[]
    for n in range(steps*int(action.frame_range[1]-1)+1):
        bpy.context.scene.frame_set(1+n//steps,subframe=(n%steps)/steps)
        dg=bpy.context.evaluated_depsgraph_get()
        mesh=body.evaluated_get(dg).data
        xyz=np.empty(len(p)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',xyz)
        xyz=xyz.reshape(-1,3)
        tree=BVHTree.FromPolygons(xyz.tolist(),tri,all_triangles=True)
        counts={'hip':0,'ankle':0,'tail':0}
        for i,j in tree.overlap(tree):
            if i>=j or not edges[i].isdisjoint(edges[j]):continue
            zones=(regions[i],regions[j])
            if 'other'==zones[0]==zones[1]:continue
            if any(np.linalg.norm(xyz[u]-xyz[v])<1e-6 for u in tri[i] for v in tri[j]):continue
            for k in ('ankle','hip','tail'):
                if k in zones:
                    counts[k]+=1;break
        height=[round(float(xyz[mask,2].min()*1000),3) for mask in soles]
        rows.append(dict(frame=1+n/steps,**counts,soleMinMM=height))
    report[name]=rows
    summary={k:max(r[k] for r in rows) for k in counts}
    print('CHECK',name,len(rows),summary,'lowest mm',min(min(r['soleMinMM']) for r in rows),flush=True)
    with open(sys.argv[-2],'w') as f:json.dump(report,f,separators=(',',':'));f.write('\n')
