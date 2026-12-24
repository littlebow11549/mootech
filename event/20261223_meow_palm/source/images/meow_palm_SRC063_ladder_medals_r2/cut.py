from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageEnhance,ImageOps
import numpy as np
from scipy import ndimage as nd
import hashlib,json
d=Path(__file__).parent;out=d/'exports';out.mkdir(exist_ok=True)
coins=Image.open(d/'coins-r2-concept.png').convert('RGBA');ladder=Image.open(d/'ladder-r2-concept.png').convert('RGBA')
def extract(im,box,halo=6,threshold=32):
 a=np.array(im.crop(box));alpha=a[:,:,3];lab,n=nd.label(alpha>threshold);sz=np.bincount(lab.ravel());sz[0]=0;piece=lab==sz.argmax()
 # Only keep actual object with a few AA pixels/nearby intentional halo, remove detached speckle.
 keep=nd.binary_dilation(piece,iterations=halo)
 alpha[~keep]=0;alpha[(alpha>=250)]=255
 a[alpha==0,:3]=0
 return Image.fromarray(a,'RGBA')
def fit(im,size,scale=1):
 bbox=im.getchannel('A').getbbox();im=im.crop(bbox);w,h=size
 sw,sh=im.size;ratio=min(w/sw,h/sh)*scale;im=im.resize((round(sw*ratio),round(sh*ratio)),Image.Resampling.LANCZOS)
 canvas=Image.new('RGBA',size);canvas.alpha_composite(im,((w-im.width)//2,(h-im.height)//2));return canvas
def save(n,im):
 im.save(out/(n+'.png'));im.save(out/(n+'.webp'),lossless=True,quality=82,method=3)
 return im
exports={}
for i,n in enumerate(['bronze','silver','gold']):
 # One image per coin with identical optical size. User-approved exact source.
 im=extract(coins,(i*724,0,(i+1)*724,724),halo=5,threshold=40)
 exports['badge-'+n]=save('badge-'+n,fit(im,(232,232),.98))
raw=extract(ladder,(24,115,1750,251),halo=5,threshold=40)
raw=raw.crop(raw.getchannel('A').getbbox())
# Actual original station centers in generated file, mapped to existing rail width.
# Keep slim rail upper 154px with lower transparent 66px reserved for existing live threshold text.
r=Image.new('RGBA',(1280,220));r.alpha_composite(raw.resize((1280,154),Image.Resampling.LANCZOS),(0,0));exports['ladder-rail']=save('ladder-rail',r)
fill=extract(ladder,(43,335,1733,422),halo=8,threshold=50);fill=fill.crop(fill.getchannel('A').getbbox()).resize((1196,36),Image.Resampling.LANCZOS)
b=Image.new('RGBA',(1200,40));b.alpha_composite(fill,(2,2));exports['ladder-fill']=save('ladder-fill',b)
for n,box,halo in [('locked',(180,451,580,850),4),('next',(650,440,1110,867),12),('done',(1190,450,1590,855),5)]:
 v=extract(ladder,box,halo=halo,threshold=75 if n=='next' else 45)
 # preserve true open centre even on next-state glow, ensure ring + check in correct asset.
 a=np.array(v);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w];cx,cy={'locked':(377-box[0],650-box[1]),'next':(881-box[0],650-box[1]),'done':(1389-box[0],650-box[1])}[n]
 interior=(xx-cx)**2+(yy-cy)**2<141**2
 a[interior,3]=0;a[interior,:3]=0
 v=Image.fromarray(a);exports['ladder-seat-'+n]=save('ladder-seat-'+n,fit(v,(192,192),.98))
# verify dimensions and opacity, and PNG -> WebP pixel equivalence where alpha > 0.
spec={'badge-bronze':(232,232),'badge-silver':(232,232),'badge-gold':(232,232),'ladder-rail':(1280,220),'ladder-fill':(1200,40),'ladder-seat-locked':(192,192),'ladder-seat-next':(192,192),'ladder-seat-done':(192,192)}
audit={}
for n,im in exports.items():
 assert im.size==spec[n]
 a=np.array(im);web=np.array(Image.open(out/(n+'.webp')).convert('RGBA'))
 assert a[:,:,3].min()==0 and a[:,:,3].max()>248
 assert np.array_equal(a[:,:,3],web[:,:,3]) and np.array_equal(a[a[:,:,3]>0],web[a[:,:,3]>0])
 if 'seat-' in n:assert a[96,96,3]==0
 p=out/(n+'.png');audit[n]={'dimensions':list(im.size),'rgba':True,'center_alpha':int(a[im.height//2,im.width//2,3]),'alpha_bbox':im.getchannel('A').getbbox(),'sha256_png':hashlib.sha256(p.read_bytes()).hexdigest(),'sha256_webp':hashlib.sha256((out/(n+'.webp')).read_bytes()).hexdigest()}
(d/'audit.json').write_text(json.dumps(audit,indent=2))
# Actual small-size visual check against two backgrounds; no gameplay changes or fake screenshot.
# For source-only repro, all deliverable exports and audit are now complete.
proof=Image.new('RGBA',(760,360),'#08182e');draw=ImageDraw.Draw(proof)
for col,bg in enumerate(['#0a1b32','#d9e2e4']):
 x=col*380;panel=Image.new('RGBA',(380,360),bg)
 for i,n in enumerate(['bronze','silver','gold']):
  img=exports['badge-'+n]
  for j,s in enumerate([96,48,32]):
   panel.alpha_composite(img.resize((s,s),Image.Resampling.LANCZOS),(x*0+20+i*120+(96-s)//2,16+j*100))
 for i,n in enumerate(['locked','next','done']):
  img=exports['ladder-seat-'+n].resize((54,54),Image.Resampling.LANCZOS);panel.alpha_composite(img,(43+i*120,275))
 proof.alpha_composite(panel,(x,0))
proof.convert('RGB').save(d/'small-proof.jpg',quality=94)
# exact exported assets mobile-size layout preview with native overlay labels. No changes to in-game assets.
# Optional preview inputs: copy original IMG027 to chest.webp and SRC060 390x844 proof PNG to ../party-rebuild/rebuild-390-0.png.
if not (d/'chest.webp').exists() or not (d.parent/'party-rebuild/rebuild-390-0.png').exists():
    raise SystemExit(0)
def display(bg,context):
 im=Image.open(bg).convert('RGBA').resize((390,844),Image.Resampling.LANCZOS) if context else Image.new('RGBA',(390,95),bg)
 y=74 if context else 10
 base=exports['ladder-rail'].resize((390,67),Image.Resampling.LANCZOS);im.alpha_composite(base,(0,y))
 # shader/progress is represented by actual separate bar clipped at next threshold
 fr=exports['ladder-fill'].resize((363,6),Image.Resampling.LANCZOS);im.alpha_composite(fr.crop((0,0,214,6)),(13,y+20))
 th=[20,50,100,150,200,300]
 # native 6 equal-spacing centers; preserve 6 stations aligned with base. 
 centers=[39,101,163,225,287,350]
 chest=fit(Image.open(d/'chest.webp').convert('RGBA'),(33,33),.98)
 font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',12)
 dr=ImageDraw.Draw(im)
 dr.rounded_rectangle((10,y+48,380,y+67),radius=7,fill=(7,17,33,229),outline=(88,110,125,130),width=1)
 for i,(x,t) in enumerate(zip(centers,th)):
  state='done' if i<3 else 'next' if i==3 else 'locked'
  ring=exports['ladder-seat-'+state].resize((45,45),Image.Resampling.LANCZOS);im.alpha_composite(ring,(x-22,y+1))
  icon=chest if i==0 else exports['badge-'+['bronze','silver','gold','gold','gold'][i-1]].resize((33,33),Image.Resampling.LANCZOS)
  if i>=4:
   aa=icon.getchannel('A');icon=ImageEnhance.Brightness(ImageOps.grayscale(icon.convert('RGB')).convert('RGB')).enhance(.48).convert('RGBA');icon.putalpha(aa)
  im.alpha_composite(icon,(x-16,y+8))
  dr.text((x,y+57),str(t),font=font,anchor='mm',fill='#ffe4af' if i<3 else '#a5ffe6' if i==3 else '#94a5b9',stroke_width=1,stroke_fill='#071223')
 if context:return im.crop((0,y-20,390,y+84))
 return im
a=display(d.parent/'party-rebuild/rebuild-390-0.png',True);b=display('#bdd6db',False)
p=Image.new('RGBA',(390,a.height+b.height));p.alpha_composite(a,(0,0));p.alpha_composite(b,(0,a.height));p.convert('RGB').save(d/'ladder-production-proof.jpg',quality=94)
