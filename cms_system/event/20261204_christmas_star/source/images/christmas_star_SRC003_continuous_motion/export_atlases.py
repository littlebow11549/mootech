"""Export the authorized first smooth revision without oversized GPU textures."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np,json,hashlib
S=Path(__file__).resolve().parent;E=S.parents[2];R=E.parents[1]
clips=['idle-1','idle-2','idle-3','anticipation','win-1','win-2','win-3']
base=Image.open(S/'base-frame.png').convert('RGBA');base.save(E/'assets/images/mascot/christmas_star_IMG019_poster.webp',lossless=True,method=6)
def export(pair):
 j,clip=pair;frames=[Image.open(S/(clip+'-frames')/f'{i:03d}.png').convert('RGBA')for i in range(48)]
 assert frames[0].tobytes()==frames[-1].tobytes()==base.tobytes()
 assert len({x.tobytes()for x in frames})==47
 parts=[];errors=0;pixels=0
 for part,ident in enumerate([45+j,56+j,63+j]):
  atlas=Image.new('RGBA',(2400,3000))
  for local,im in enumerate(frames[part*16:part*16+16]):atlas.paste(im,(local%4*600,local//4*750))
  suffix=''if part==0 else f'-{part+1}';path=E/f'assets/images/mascot/christmas_star_IMG{ident:03d}_{clip}-atlas{suffix}.webp';atlas.save(path,quality=92,method=5)
  decoded=Image.open(path).convert('RGBA')
  for local,im in enumerate(frames[part*16:part*16+16]):
   a=np.array(im);b=np.array(decoded.crop((local%4*600,local//4*750,local%4*600+600,local//4*750+750)));assert np.array_equal(a[:,:,3],b[:,:,3]);mask=a[:,:,3]>32;errors+=np.sum((a[:,:,:3].astype('float32')[mask]-b[:,:,:3].astype('float32')[mask])**2);pixels+=int(mask.sum())*3
  parts.append({'id':f'IMG{ident:03d}','path':str(path.relative_to(E)),'bytes':path.stat().st_size,'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'frameRange':[part*16,part*16+15]})
 report={'clip':clip,'sourcePNGBytes':sum((S/(clip+'-frames')/f'{i:03d}.png').stat().st_size for i in range(48)),'outputFrameSize':[600,750],'partSize':[2400,3000],'parts':parts,'webpBytes':sum(p['bytes']for p in parts),'quality':92,'PSNRonVisibleRGB':round(float(10*np.log10(255**2/(errors/pixels))),2),'alphaExact':True,'samePNGEndpoints':True}
 print(json.dumps(report),flush=True);return report
with ThreadPoolExecutor(max_workers=2)as ex:reports=list(ex.map(export,enumerate(clips)))
(E/'docs/MOTION_COMPRESSION.json').write_text(json.dumps({'revision':'authorized first smooth revision; larger host gestures remain pending','fps':24,'frames':48,'durationMs':2000,'clips':reports},indent=2)+'\n')
p=R/'event/ASSET_MANIFEST.json';m=json.loads(p.read_text());lookup={a['id']:a for a in m['assets']if a['event']=='20261204_christmas_star'}
a=lookup['IMG019'];poster=E/a['path'];a.update(bytes=poster.stat().st_size,sha256=hashlib.sha256(poster.read_bytes()).hexdigest())
for report in reports:
 for j,part in enumerate(report['parts']):
  a=lookup.get(part['id'])
  if a is None:a={'event':'20261204_christmas_star','id':part['id'],'category':'images'};m['assets'].append(a)
  a.update(path=part['path'],bytes=part['bytes'],sha256=part['sha256'],purpose=report['clip']+f' 第一版平滑微動圖集，第{j+1}/3段',width=2400,height=3000,frames=1,transparency='保留 alpha',status='已交付',animationFrames=16,animationFps=24,durationMs=[667,666,667][j],clipFrames=48,clipDurationMs=2000,tileWidth=600,tileHeight=750,sourceCanvas=[600,750],frameRange=part['frameRange'],sourceMethod='Single retained HD texture / continuous UV deformation; authorized first smooth revision, not the later whole-pose redesign')
for g in m['sources']:
 source=R/'event'/g['event']/g['path'];g['files']=1 if source.is_file()else sum(f.is_file()for f in source.rglob('*'))
p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
