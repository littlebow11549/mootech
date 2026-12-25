import bpy,sys,time,bmesh
src,out,mid=sys.argv[-3],sys.argv[-2],int(sys.argv[-1])
t=time.time();bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src);o=[x for x in bpy.data.objects if x.type=='MESH'][0]
bpy.context.view_layer.objects.active=o;o.select_set(True)
print('import',len(o.data.polygons),round(time.time()-t),flush=True)
bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6);bm.to_mesh(o.data);bm.free()
print('weld',len(o.data.vertices),len(o.data.polygons),round(time.time()-t),flush=True)
m=o.modifiers.new('d','DECIMATE');m.ratio=mid/len(o.data.polygons)
bpy.ops.object.modifier_apply(modifier='d')
print('mid',len(o.data.polygons),round(time.time()-t),flush=True)
bpy.ops.wm.save_as_mainfile(filepath=out)
