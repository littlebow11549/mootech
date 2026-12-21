#!/usr/bin/env python3
"""Reject theme exports that change the inherited card-pack image contracts."""
import json,re,subprocess
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
EVENT=ROOT/'event/20261202_sweet_kingdom'
lock=json.loads((EVENT/'docs/SPEC_LOCK.json').read_text())
manifest=json.loads((ROOT/'event/ASSET_MANIFEST.json').read_text())
code="const fs=require('fs'),vm=require('vm'),out={};for(const n of ['20261118_card_pack','20261202_sweet_kingdom']){const ctx={window:{}};vm.runInNewContext(fs.readFileSync('event/'+n+'/assets/js/config.js','utf8'),ctx);out[n]=ctx.window.EVENT_CONFIG}console.log(JSON.stringify(out))"
configs=json.loads(subprocess.check_output(['node','-e',code],cwd=ROOT,text=True))
def get(obj,path):
 for part in path.split('.'):
  obj=obj[int(part)] if isinstance(obj,list) else obj[part]
 return obj
errors=[];checked=[]
for spec in lock['slots']:
 source=next(a for a in manifest['assets'] if a['event']==lock['referenceEvent'] and a['id']==spec['id'])
 slots=[s for s in source.get('slots',[]) if ':' not in s and not s.startswith('assetSpecs.')]
 for slot in slots:
  values=get(configs[EVENT.name],slot)
  if not isinstance(values,list):values=[values]
  for value in values:
   path=(EVENT/value.split('?')[0]).resolve()
   if path.suffix=='.svg':
    text=path.read_text();v=re.search(r'viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"',text)
    size=tuple(map(float,v.groups())) if v else (0,0);alpha=True
   else:
    im=Image.open(path);size=im.size;alpha='A' in im.getbands() and im.getchannel('A').getextrema()[0]<255
   expected=(spec['width'],spec['height'])
   if size!=expected:errors.append(f'{slot}: {size} != {expected}')
   if '透明' in spec.get('transparency','') and '不透明' not in spec['transparency'] and not alpha:errors.append(f'{slot}: missing true transparency')
   checked.append({'id':spec['id'],'slot':slot,'actual':str(path.relative_to(ROOT)),'size':size,'alpha':alpha})
assert configs[EVENT.name]['sounds']['tear']==lock['tear'],'Original tear sound must remain shared'
assert configs[EVENT.name]['sceneScale']==configs[lock['referenceEvent']]['sceneScale'],'Keep carousel scale'
assert configs[EVENT.name]['carouselCameraY']==configs[lock['referenceEvent']]['carouselCameraY'],'Keep camera'
if errors:raise SystemExit('\n'.join(errors))
print(f'PASS: {len(checked)} inherited image slots retain exact dimensions/alpha; original tear, carousel scale and camera retained.')
