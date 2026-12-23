import json,struct,collections
from pathlib import Path
p=Path('scene-texture/runtime/event/20261223_meow_palm/assets/3d/models');audit={}
for id,k in [('street','001'),('gym','002'),('forest','003')]:
 fn=p/f'meow_palm_3D{k}_stage-{id}.glb';f=fn.open('rb');f.read(12);sz,_=struct.unpack('<II',f.read(8));g=json.loads(f.read(sz));print('\n',id,'nodes',len(g['nodes']),'meshes',len(g['meshes']),'materials',len(g['materials']),'images',len(g.get('images',[])))
 entries=[]; group=collections.defaultdict(list)
 for node in g['nodes']:
  if 'mesh'not in node:continue
  mesh=g['meshes'][node['mesh']]
  for primitive in mesh['primitives']:
   m=g['materials'][primitive['material']];name=node.get('name',mesh.get('name','?'));pbr=m.get('pbrMetallicRoughness',{});row=dict(node=name,material=m.get('name'),map='baseColorTexture'in pbr,normal='normalTexture'in m,mr='metallicRoughnessTexture'in pbr,uv='TEXCOORD_0'in primitive['attributes'],tri=g['accessors'][primitive['indices']]['count']//3);entries.append(row);group[(row['material'],row['map'],row['uv'])].append(name)
 for key,names in group.items():
  print(key, len(names),','.join(list(dict.fromkeys(names))[:12]))
 audit[id]=entries
Path('scene-texture/raw-inventory.json').write_text(json.dumps(audit,indent=2))
