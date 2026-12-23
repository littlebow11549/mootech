import json,collections
from pathlib import Path
p=Path('scene-texture')
raw=json.load(open(p/'raw-inventory.json'));qa=json.load(open(p/'r2/audit.json'))
added={x['label']:{(n,m):tag for n,m,tag in x['names'] if tag} for x in qa}
fx={'Shade','Radiance','Occlusion','Glare','Bloom29','Contact29','Atmosphere','Motes','Mist','Light_plain','Skylight31','Sunroom','Falls_plain','Falls29','Water31'}
old={'Court_plain','Fence_plain','Hoops_plain','Railworks_plain','NightLeague','SoundDeck','MuralFrame','Aerial','RoofTrim29','Roofs31','Foundry31','Kiln','SpeedBag','Pads','Felt31','Circle_plain','Spring','Tree29','Banks29','Rim31','Bark31','Vault31','Steelwork29'}
mats={'Concrete','Ash','Cloth','Medal','Hide','Stone','Upholstery'}
for k,rows in raw.items():
 for row in rows:
  n,m=row['node'],row['material'];item=next((v for (nn,mm),v in added.get(k,{}).items() if mm==m and (nn==n or nn.startswith(n+'_'))),None)
  row['runtimeDetail']=item
  row['status']='added' if item else 'embedded bitmap' if row['map'] else 'collision only' if n.startswith('COLLIDER') else 'intentional light, water or background effect' if n in fx or m=='Lamp' else 'existing projected bitmap' if n in old or m in mats else 'review'
print({k:collections.Counter(x['status'] for x in v) for k,v in raw.items()})
print('review:',[(k,x['node'],x['material']) for k,v in raw.items() for x in v if x['status']=='review'])
(p/'archive/inventory.json').write_text(json.dumps(raw,ensure_ascii=False,indent=2))
(p/'archive/runtime-qa.json').write_text(json.dumps(qa,ensure_ascii=False,indent=2))
