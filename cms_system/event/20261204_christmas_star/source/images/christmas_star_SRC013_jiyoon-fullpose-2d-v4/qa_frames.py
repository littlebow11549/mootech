from pathlib import Path
from PIL import Image,ImageDraw
import sys,json,numpy as np
p=Path(sys.argv[1]);m=json.loads((p/'metadata.json').read_text());N=m['frameCount']; A=[Image.open(p/i).convert('RGBA') for i in m['images']]
out=Image.new('RGB',(8*150,((N+7)//8)*210),(45,45,50));d=ImageDraw.Draw(out);bboxes=[]
for i in range(N):
 a=A[i//16];k=i%16;f=a.crop((k%4*600,k//4*750,k%4*600+600,k//4*750+750));alpha=np.array(f)[...,3]; y,x=np.where(alpha>=20); bboxes.append([int(x.min()),int(y.min()),int(x.max()),int(y.max())]);f=f.resize((150,188));out.paste(f,((i%8)*150,(i//8)*210+18),f);d.text(((i%8)*150+3,(i//8)*210+4),str(i),fill='white')
out.save(p/'flow-all.jpg',quality=94); (p/'frame-bounds.json').write_text(json.dumps(bboxes));print(p.name,N, 'bounds', tuple((min(x[i] for x in bboxes),max(x[i] for x in bboxes)) for i in range(4)))
