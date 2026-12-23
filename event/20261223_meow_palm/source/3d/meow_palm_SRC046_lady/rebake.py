import bpy, math, sys
from pathlib import Path
p=Path(__file__).resolve().parent
names=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['lady','rat']
for name in names:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=str(p.parent/'tripo-downloads'/f'{name}-preserve.glb')); hi=next(o for o in bpy.context.selected_objects if o.type=='MESH');hi.name='TRIPO_Reference'
 bpy.ops.import_scene.gltf(filepath=str(p.parent/'tripo-downloads'/f'{name}-geometric.glb'));lo=next(o for o in bpy.context.selected_objects if o.type=='MESH');lo.name=name+'_baked'
 bpy.ops.object.select_all(action='DESELECT');lo.select_set(True);bpy.context.view_layer.objects.active=lo
 # weld split seams, then generate independent UV atlas
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=.000005);bpy.ops.object.mode_set(mode='OBJECT')
 for uv in list(lo.data.uv_layers):lo.data.uv_layers.remove(uv)
 lo.data.uv_layers.new(name='BakedUV');bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(89),island_margin=.0006,area_weight=1.0);bpy.ops.object.mode_set(mode='OBJECT')
 # material for target
 mat=bpy.data.materials.new(name+'_PBR');mat.use_nodes=True;lo.data.materials.clear();lo.data.materials.append(mat);nodes=mat.node_tree.nodes;links=mat.node_tree.links;bs=nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.68
 size=1024 if name=='lady' else 512
 im=bpy.data.images.new(name+'_albedo',width=size,height=size,alpha=False);im.colorspace_settings.name='sRGB';tex=nodes.new('ShaderNodeTexImage');tex.image=im;nodes.active=tex
 # high texture directly mapped to emission
 source_mat=hi.data.materials[0];sn=source_mat.node_tree.nodes;sl=source_mat.node_tree.links;source_bs=sn.get('Principled BSDF'); color=source_bs.inputs['Base Color'].links[0].from_socket;old_output=sn.get('Material Output');em=sn.new('ShaderNodeEmission');sl.new(color,em.inputs['Color']);sl.new(em.outputs[0],old_output.inputs['Surface'])
 bpy.context.scene.render.engine='CYCLES';bpy.context.scene.cycles.samples=4;bpy.context.scene.cycles.use_denoising=False
 hi.select_set(True);lo.select_set(True);bpy.context.view_layer.objects.active=lo
 print('BAKING',name,len(hi.data.polygons),len(lo.data.polygons),flush=True)
 bpy.ops.object.bake(type='EMIT',use_selected_to_active=True,cage_extrusion=.015 if name=='lady' else .018,max_ray_distance=.07 if name=='lady' else .07,margin=8)
 im.filepath_raw=str(p/f'{name}-new-albedo.png');im.file_format='PNG';im.save();im.pack()
 links.new(tex.outputs['Color'],bs.inputs['Base Color'])
 # tangent-space normal projection from preserved high model, including material normal texture
 sl.new(source_bs.outputs['BSDF'],old_output.inputs['Surface'])
 nm=bpy.data.images.new(name+'_normal',width=size,height=size,alpha=False);nm.colorspace_settings.name='Non-Color';nt=nodes.new('ShaderNodeTexImage');nt.image=nm;nodes.active=nt
 bpy.ops.object.bake(type='NORMAL',normal_space='TANGENT',use_selected_to_active=True,cage_extrusion=.015 if name=='lady' else .018,max_ray_distance=.07 if name=='lady' else .07,margin=8)
 nm.filepath_raw=str(p/f'{name}-new-normal.png');nm.file_format='PNG';nm.save();nm.pack()
 norm=nodes.new('ShaderNodeNormalMap');norm.inputs['Strength'].default_value=.65;links.new(nt.outputs['Color'],norm.inputs['Color']);links.new(norm.outputs['Normal'],bs.inputs['Normal'])
 bpy.data.objects.remove(hi,do_unlink=True)
 bpy.ops.object.select_all(action='DESELECT');lo.select_set(True);bpy.context.view_layer.objects.active=lo
 bpy.ops.wm.save_as_mainfile(filepath=str(p/f'{name}-rebaked.blend'))
 bpy.ops.export_scene.gltf(filepath=str(p/f'{name}-rebaked.glb'),export_format='GLB',use_selection=True,export_image_format='AUTO')
 print('DONE',name,flush=True)
