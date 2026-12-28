from PIL import Image
from pathlib import Path
import sys,json
p,old=map(Path,sys.argv[1:]); olds=old/'stage/event/20261111_lucky_wheel/assets/images/mascot'; new=p/'stage/event/20261111_lucky_wheel/assets/images/mascot'; files=[next(olds.glob('*IMG071*')),next(new.glob('*IMG075*')),next(olds.glob('*IMG073*')),next(new.glob('*IMG076*'))]
q=json.loads((p/'qa-2dv6.json').read_text()); out=[]
for f in files:
 im=Image.open(f);boxes=[]
 for i in range(im.n_frames):
  im.seek(i); a=im.convert('RGBA').getchannel('A'); boxes.append(a.point(lambda v:255 if v>24 else 0).getbbox())
 bound=[min(b[0] for b in boxes),min(b[1] for b in boxes),max(b[2] for b in boxes),max(b[3] for b in boxes)]
 e={'file':f.name,'frames':im.n_frames,'bbox':bound,'viewport':[]}
 for c in q['cases']:
  if c.get('preview') and 'lucky' in c['event']:
   w=c['w']; h=c['idle']['host']; rect=[h['x']+bound[0]/im.width*h['w'],h['y']+bound[1]/im.height*h['h'],h['x']+bound[2]/im.width*h['w'],h['y']+bound[3]/im.height*h['h']];e['viewport'].append({'w':w,'bounds':rect,'clipped_pixels':max(0,rect[2]-w)})
 out.append(e)
print(json.dumps(out,indent=2)); (p/'alpha-geometry.json').write_text(json.dumps(out,indent=2))
