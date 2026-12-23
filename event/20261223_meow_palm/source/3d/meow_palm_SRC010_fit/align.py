"""Rebase the scene root of the archived GLBs in a separate trial copy."""
from pathlib import Path
import json,struct
here=Path(__file__).resolve().parent
for folder,name,dy in [('meow_palm_SRC004_gym','Gym',0.08),('meow_palm_SRC005_targets','Mouse_Peek',0.05)]:
    source=here.parent/folder/'models'/(name+'.glb')
    b=source.read_bytes()
    end=20+struct.unpack_from('<I',b,12)[0]
    d=json.loads(b[20:end])
    s=d['scenes'][d.get('scene',0)]
    i=len(d['nodes'])
    d['nodes'].append(dict(name='PreviewOrigin',translation=[0,dy,0],children=s['nodes']))
    s['nodes']=[i]
    h=json.dumps(d,separators=(',',':')).encode()
    h+=b' '*(-len(h)%4)
    data=struct.pack('<4sIII4s',b'glTF',2,20+len(h)+len(b)-end,len(h),b'JSON')+h+b[end:]
    assert data[20+len(h):]==b[end:]
    (here/source.name).write_bytes(data)
