import bpy,os,json,math
from mathutils import Vector
from pathlib import Path
base=Path(__file__).parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(base/'item-auto.glb'))
objs=[o for o in bpy.context.scene.objects if o.type=='MESH'];verts=[o.matrix_world@v.co for o in objs for v in o.data.vertices]
mn=[min(v[i] for v in verts) for i in range(3)];mx=[max(v[i] for v in verts) for i in range(3)];tris=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs)
assert tris<=2500 and abs(max(b-a for a,b in zip(mn,mx))-.72)<.002 and all(abs((a+b)/2)<.0001 for a,b in zip(mn,mx))
audit={'triangles':tris,'blender_xyz_bounds':[mn,mx],'n_meshes':len(objs),'images':[{'name':i.name,'dimensions':list(i.size)} for i in bpy.data.images if i.size[0]>0 and i.type=='IMAGE'],'import':'PASS'}
(base/'import-audit.json').write_text(json.dumps(audit,indent=2))
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=48;scene.cycles.use_denoising=False;scene.render.resolution_x=520;scene.render.resolution_y=520;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.18,.23,.34,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.32;scene.view_settings.view_transform='Standard'
def area(n,pos,power,color):
 bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.size=2.2;o.data.color=color;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
area('warm',(-2,-3,3),250,(1,.77,.48));area('blue',(2,-2,1.5),180,(.55,.78,1));area('rim',(1,2,2),310,(1,.56,.23));bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=.92
for i,pos in enumerate([(0,-2,.1),(1.35,-2,.64),(1.7,1.5,.6)]):
 cam.location=pos;cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler();scene.render.filepath=str(base/f'imported-{i}.png');bpy.ops.render.render(write_still=True)
