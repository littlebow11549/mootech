import bpy,sys
from pathlib import Path
p=Path(__file__).resolve().parent;origin=p.parent/'restored'
for name in ['lady','rat']:
 src=origin/('lady-rig.blend' if name=='lady' else 'rat-morph.blend')
 bpy.ops.wm.open_mainfile(filepath=str(src));o=bpy.data.objects[name+'_Fur'];mat=o.data.materials[0];nodes=mat.node_tree.nodes;links=mat.node_tree.links;bs=nodes.get('Principled BSDF');col=bs.inputs['Base Color'].links[0].from_socket
 # Original photographic baked base color is the visual target. Avoid double-shading and hard specular glints.
 for inp in ['Roughness','Metallic','Normal','Emission Color','Base Color']:
  for l in list(bs.inputs[inp].links):links.remove(l)
 mul=nodes.new('ShaderNodeMixRGB');mul.blend_type='MULTIPLY';mul.inputs[0].default_value=1;mul.inputs[2].default_value=(.62,.62,.62,1);links.new(col,mul.inputs[1]);links.new(mul.outputs[0],bs.inputs['Base Color'])
 links.new(col,bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.54
 bs.inputs['Metallic'].default_value=0;bs.inputs['Roughness'].default_value=.73;bs.inputs['Specular IOR Level'].default_value=.18
 # Fine normal map only, no strong relief shadows on the white fur.
 norm=next((n for n in nodes if n.type=='NORMAL_MAP'),None)
 if norm:norm.inputs['Strength'].default_value=.16;links.new(norm.outputs['Normal'],bs.inputs['Normal'])
 # fixed roughness and baked color means the eyes retain clean original highlights.
 if name=='lady':
  # Keep rest T pose and exact rig; soften hand angle and arm proportions in animation using existing action.
  a=bpy.data.objects['lady_Rig']
  for tr in a.animation_data.nla_tracks:tr.mute=True
 else:
  o.data.shape_keys.key_blocks['Blink'].value=0;o.data.shape_keys.key_blocks['Startled'].value=0
 bpy.ops.wm.save_as_mainfile(filepath=str(p/('lady-rig.blend' if name=='lady' else 'rat-morph.blend')),compress=True)
 bpy.ops.object.select_all(action='SELECT')
 if name=='lady':
  for tr in a.animation_data.nla_tracks:tr.mute=False
 bpy.ops.export_scene.gltf(filepath=str(p/f'{name}.glb'),export_format='GLB',use_selection=True,export_animations=name=='lady',export_animation_mode='NLA_TRACKS',export_image_format='AUTO',export_morph=True)
