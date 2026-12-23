from pathlib import Path
import json,struct
b=Path('models/Gym.glb').read_bytes();n=int.from_bytes(b[12:16],'little');j=json.loads(b[20:20+n])
ext='KHR_materials_unlit';j.setdefault('extensionsUsed',[]).append(ext)
for mat in j['materials']:
 name=mat['name'];a=mat['pbrMetallicRoughness']
 if name in ['Sun mist','Trees','Stone','Indigo mat','Indigo mat B','Upholstery']:
  mat['extensions']={ext:{}};a.pop('metallicFactor',None);a.pop('roughnessFactor',None)
  if name=='Sun mist':mat['alphaMode']='BLEND'
 if name=='Trees':a['baseColorFactor']=[1,1,1,1]
 if name in ('Iron','Chrome','Brass','Medal'):a['metallicFactor']=.41
 if name=='Iron':mat['emissiveFactor']=[.009,.012,.022]
 if name=='Slate':mat['emissiveFactor']=[.014,.015,.021]
 if name=='Cloth':a['roughnessFactor']=.67;mat['emissiveTexture']=a['baseColorTexture'];mat['emissiveFactor']=[.54,.42,.32]
 if name=='Hide':a['roughnessFactor']=.34;mat['emissiveTexture']=a['baseColorTexture'];mat['emissiveFactor']=[.95,.16,.15]
for mesh in j['meshes']:
 if mesh['name']=='Glow':print(mesh)
print([i['name'] for i in j['materials']])
a=json.dumps(j,separators=(',',':')).encode();a+=b' '*(-len(a)%4)
Path('models/Gym.glb').write_bytes(b[:8]+struct.pack('<II',len(b)-n+len(a),len(a))+b'JSON'+a+b[20+n:])

import json,struct
from pathlib import Path
for p in [Path('models/Gym.glb')]:
 b=p.read_bytes();n=int.from_bytes(b[12:16],'little');j=json.loads(b[20:20+n]);bin=b[28+n:]
 if 'animations' in j:
  j['animations'][0]['name']='Wood_Burst'
  if 30 in j['nodes'][31]['children']: j['nodes'][31]['children'].remove(30);j['scenes'][0]['nodes'].append(30)
 else:
  ac=[];used=set()
  for m in j['meshes']:
   for prim in m['primitives']:
    if 'baseColorTexture' not in j['materials'][prim['material']]['pbrMetallicRoughness']:prim['attributes'].pop('TEXCOORD_0',None)
    used.update(prim['attributes'].values());used.add(prim['indices'])
  acc=sorted(used)
  for m in j['meshes']:
   for prim in m['primitives']:
    prim['attributes']={k:acc.index(v) for k,v in prim['attributes'].items()};prim['indices']=acc.index(prim['indices'])
  j['accessors']=[j['accessors'][i] for i in acc]
  bufs=sorted({a['bufferView'] for a in j['accessors']+j.get('images',[])})
  raw=bytearray()
  for i in bufs:
   v=j['bufferViews'][i];off=v.get('byteOffset',0);v['byteOffset']=len(raw);raw+=bin[off:off+v['byteLength']];raw+=bytes(-len(raw)%4)
  for a in j['accessors']+j.get('images',[]):a['bufferView']=bufs.index(a['bufferView'])
  j['bufferViews']=[j['bufferViews'][i] for i in bufs];bin=bytes(raw);j['buffers'][0]['byteLength']=len(bin)
  if 'textures' in j and len(j['textures'])==2 and j['textures'][0]==j['textures'][1]:
   for m in j['materials']:
    if 'baseColorTexture' in m['pbrMetallicRoughness']:m['pbrMetallicRoughness']['baseColorTexture']['index']=0
   j['textures']=j['textures'][:1]
 a=json.dumps(j,separators=(',',':')).encode();a+=b' '*(-len(a)%4)
 p.write_bytes(b[:8]+struct.pack('<II',28+len(bin)+len(a),len(a))+b'JSON'+a+struct.pack('<I',len(bin))+b'BIN\x00'+bin)
