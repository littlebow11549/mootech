"""Check the provenance of scene geometry and the selected phone captures before review."""
import json,hashlib,struct,sys,math
from pathlib import Path
from zipfile import ZipFile
root=Path(__file__).resolve().parents[2]
src=root/'event/20261223_meow_palm/source'
env=src/'3d/meow_palm_SRC023_environments'
review=env/'review'
def glb(path):
    b=path.read_bytes()
    magic,v,size,n,chunk=struct.unpack_from('<4s4I',b)
    assert magic==b'glTF' and v==2 and size==len(b) and chunk==0x4e4f534a
    return json.loads(b[20:20+n]),b[n+28:]
def digest(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()
stages=[
 ('gym','02-gym','80b7d0d7cbef75383315ce94ab4c497a6ac06bcb101b1870826dffc53ac3b6f2','Skylight'),
 ('street','01-street','1070735c3c9335796b806eff6320ad5f03b024e30e41a1e616b7fdcd1c48b985','SoundDeck'),
 ('forest','03-forest','3ba694283c79af9d3a270203d86357a22152816e5cf4506ddced56f25b002539','Gorge')]
for name,ref,sha,feature in stages:
    assert digest(src/f'images/meow_palm_SRC002_arcade/Arcade/art/{ref}.png')==sha
    g,raw=glb(env/(name+'.glb'))
    a,old=glb(src/f'3d/meow_palm_SRC017_arenas/{name}.glb')
    assert raw.startswith(old)
    for key in ['meshes','nodes','materials','accessors','images','textures']:
        assert g[key][:len(a[key])]==a[key]
    assert any(n.get('name')==feature for n in g['nodes'])
    def count(p):
        return g['accessors'][p['indices']]['count']//3
    for mesh in g['meshes'][len(a['meshes']):]:
        for p in mesh['primitives']:
            attrs=[g['accessors'][i] for i in p['attributes'].values()]
            assert all(u['count']==attrs[0]['count'] for u in attrs)
            assert all(math.isfinite(v) for u in attrs for v in u['min']+u['max'])
            idx=g['accessors'][p['indices']]
            buf=g['bufferViews'][idx['bufferView']]
            assert idx['componentType']==5123 and idx['count']%3==0
            assert max(struct.unpack_from('<%dH'%idx['count'],raw,buf['byteOffset']))<attrs[0]['count']
    print(name,sum(count(p) for m in g['meshes'] for p in m['primitives']),'triangles')
    if '--geometry' in sys.argv:continue
    info=json.loads((review/f'{name}.json').read_text())
    trace=info['trace']
    assert len(trace)==60 and info['score']==trace[-1][1]>0
    assert all(max(row[i] for row in trace)-min(row[i] for row in trace)>.1 for i in (3,4,5))
    assert any(cue[1]=='wood' for cue in info['sounds'])
if '--geometry' not in sys.argv:
    with ZipFile(review/'Meow-Scenes.zip') as z:
        html=z.read('Meow-Scenes.html')
        for marker in [b'time14',b'windowUV',b'highSky',b'ripple',b'mp-env23']:
            assert marker in html,marker
    assert (review/'Compare.html').read_text().count('<img ')==33
    for line in (review/'SHA256SUMS').read_text().splitlines():
        sha,rel=line.split('  ')
        assert digest(env/rel)==sha
print('Structure and provenance checked. Visual approval remains open.')
