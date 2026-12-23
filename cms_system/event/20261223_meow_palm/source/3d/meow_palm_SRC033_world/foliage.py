"""Build a small sample library retaining the original position, normal and UV of the CC0 plants."""
import json, os, subprocess, tempfile
from pathlib import Path
import numpy as np

base = Path(__file__).resolve().parent
assets = {'flower_gazania':[2,3,6], 'periwinkle_plant':[1,4], 'fern_02':[2,3], 'grass_medium_02':[0,2]}
raw = bytearray()
directory = {}


def fetch(name, url):
    if os.getenv('MAP_INPUT'):
        return (Path(os.environ['MAP_INPUT']) / name).read_bytes()
    return subprocess.check_output(['curl', '-fsSL', url])


for key, variants in assets.items():
    sources = json.loads(fetch(key+'.json', 'https://api.polyhaven.com/files/'+key))
    asset = sources['gltf']['1k']['gltf']
    gltf = json.loads(fetch(key+'.gltf', asset['url']))
    buf = fetch(key+'.bin', asset['include'][key+'.bin']['url'])

    def array(index):
        a = gltf['accessors'][index]
        v = gltf['bufferViews'][a['bufferView']]
        start = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        dt = {5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']]
        cols = {'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
        return np.frombuffer(buf, dt, count=a['count']*cols, offset=start).reshape(-1,cols)

    directory[key] = []
    for variant in variants:
        node = gltf['nodes'][variant]
        mesh = gltf['meshes'][node['mesh']]['primitives'][0]
        pos, norm, uv = [array(mesh['attributes'][s]) for s in ('POSITION','NORMAL','TEXCOORD_0')]
        indices = array(mesh['indices'])
        x,y,z,w = node.get('rotation',[0,0,0,1])
        a = np.array([[0,-z,y],[z,0,-x],[-y,x,0]])
        rot = np.eye(3) + 2*w*a + 2*a@a
        pos = (pos*node.get('scale',[1,1,1]))@rot.T
        pos[:,1] -= pos[:,1].min()
        pos /= pos[:,1].max()
        directory[key].append([len(raw),len(pos),len(indices)])
        raw.extend(np.hstack((pos,norm@rot.T,uv)).astype('<f4').tobytes())
        raw.extend(indices.astype('<u2').tobytes())
        raw.extend(bytes((-len(raw))%4))
    with tempfile.TemporaryDirectory(dir=base) as tmp:
        folder=Path(tmp)
        for channel,source in [('rgb','Diffuse'),('alpha','Alpha' if 'Alpha' in sources else 'opacity')]:
            (folder/(channel+'.jpg')).write_bytes(fetch(key+'_'+channel+'.jpg',sources[source]['1k']['jpg']['url']))
        subprocess.run(['convert',str(folder/'rgb.jpg'),str(folder/'alpha.jpg'),'-alpha','off',
                        '-compose','CopyOpacity','-composite','-quality','93',str(base/'maps'/(key+'.webp'))],check=True)
(base/'flora.bin').write_bytes(raw)
(base/'variants.js').write_text('export const variants = '+json.dumps(directory,indent=2)+';\n')
for suffix in ['diff','nor_gl']:
    key='river_small_rocks'
    name=key+'_'+suffix
    url='https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/'+key+'/'+name+'_1k.jpg'
    (base/'maps'/(name+'.jpg')).write_bytes(fetch(name+'.jpg',url))
