import bpy
from pathlib import Path
p=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(p.parent/'restored'/'rat-rig-source.blend'));o=bpy.data.objects['rat_Fur']
with bpy.data.libraries.load(str(p/'rat-morph.blend'),link=False) as (src,dst):
 dst.materials=[n for n in src.materials if n.startswith('tripo_mat')]
o.data.materials.clear();o.data.materials.append(dst.materials[0])
bpy.data.orphans_purge(do_local_ids=True,do_linked_ids=True,do_recursive=True);bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=str(p/'rat-rig-source.blend'),compress=True)
