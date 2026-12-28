import os,sys,json,hashlib,math,shutil,io,zipfile
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'pydeps'))
import cv2, numpy as np
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
from collections import Counter
cv2.setNumThreads(2)
BASE=Path(__file__).parent
OUT=BASE/'out'
W,H=600,750
# Runtime contract existing body at approx y40..690; maintain neutral 650 pixel tall.
NEUTRAL=Path('/workspace/scratch/1c6b0a45a654/host2d-review/christmas-approved.png')
ACT={
'idle1':(2000,48,0),'idle2':(2000,48,0),'wave':(1333.3333333333333,32,0),
'idle3':(2000,48,0),'tree':(1333.3333333333333,32,0),'beat':(1333.3333333333333,32,0),
'eyes':(2000,48,0),'wish':(2000,48,0),'yes':(1333.3333333333333,32,17),
'jump':(1333.3333333333333,32,19),'clap':(1333.3333333333333,32,12),'lose':(2000,48,0)}
def isolate(im):
 a=np.array(im.convert('RGBA')); mask=(a[:,:,3]>=12).astype(np.uint8)
 n,lab,stats,cent=cv2.connectedComponentsWithStats(mask,8)
 if n<2: raise ValueError('no foreground')
 ix=1+np.argmax(stats[1:,cv2.CC_STAT_AREA]); core=(lab==ix).astype(np.uint8)
 # When imagegen emits an alpha fog covering the cell, use the high-confidence alpha
 # silhouette, not color difference, as the separation channel.
 fog=stats[ix,cv2.CC_STAT_WIDTH] > .90*im.width and stats[ix,cv2.CC_STAT_HEIGHT] > .90*im.height
 if fog:
  hi=(a[:,:,3]>=245).astype(np.uint8)
  n,lab,stats,cent=cv2.connectedComponentsWithStats(hi,8)
  ix=1+np.argmax(stats[1:,cv2.CC_STAT_AREA]);core=(lab==ix).astype(np.uint8)
  core=cv2.morphologyEx(core,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
  support=cv2.dilate(core,np.ones((3,3),np.uint8))
  alpha=np.clip((a[:,:,3].astype(np.float32)-220)/25*255,0,255).astype(np.uint8)
  a[:,:,3]=np.where(support.astype(bool),alpha,0)
 else:
  support=cv2.dilate(core,np.ones((7,7),np.uint8))
  a[:,:,3]=np.where(support.astype(bool),a[:,:,3],0)
 a[a[:,:,3]<=5]=0
 ys,xs=np.where(a[:,:,3]>=12); box=(int(xs.min()),int(ys.min()),int(xs.max()+1),int(ys.max()+1))
 return Image.fromarray(a).crop(box),box
def normalize(im,scale,dx=0,up=0):
 nw,nh=(max(1,round(im.width*scale)),max(1,round(im.height*scale)))
 if nw>W-40: scale*=(W-40)/nw;nw,nh=(round(im.width*scale),round(im.height*scale))
 if nh>H-25: scale*=(H-25)/nh;nw,nh=(round(im.width*scale),round(im.height*scale))
 im=im.resize((nw,nh),Image.Resampling.LANCZOS)
 canvas=Image.new('RGBA',(W,H))
 canvas.alpha_composite(im,(round(W/2-nw/2+dx),max(5,round(690-nh-up))))
 return canvas
nf,_=isolate(Image.open(NEUTRAL)); common=normalize(nf,650/nf.height)
def premul(im):
 a=np.asarray(im,dtype=np.float32)/255.;a[:,:,:3]*=a[:,:,3,None];return a
def rgba(a):
 alpha=a[:,:,3].copy();z=np.zeros_like(a);z[:,:,3]=alpha;z[:,:,:3]=np.divide(a[:,:,:3],np.maximum(alpha[:,:,None],1e-6),out=np.zeros_like(a[:,:,:3]),where=alpha[:,:,None]>1e-6);z[alpha<.015]=0;return np.uint8(np.clip(z*255+.5,0,255))
Gx,Gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
def flow_pair(x,y):
 a,b=premul(x),premul(y)
 # luminance on neutral mid-gray, alpha participates in full silhouette motion.
 def lum(q):
  g=cv2.cvtColor(q[:,:,:3],cv2.COLOR_RGB2GRAY)+.43*(1-q[:,:,3]);return (g*255).astype(np.uint8)
 ga,gb=lum(a),lum(b)
 dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);dis.setFinestScale(1)
 f=dis.calc(ga,gb,None);g=dis.calc(gb,ga,None)
 # optical flows smoothed lightly to avoid sawtooth silhouette motion.
 f=cv2.GaussianBlur(f,(5,5),0);g=cv2.GaussianBlur(g,(5,5),0)
 return a,b,f,g
def tween(pair,t):
 a,b,f,g=pair
 # temporal easing, consistent at duplicated boundaries.
 t=t*t*(3-2*t)
 def warp(q,m,d):
  # Invert the destination mapping with fixed-point iterations rather than
  # sampling the forward displacement at the wrong destination coordinate.
  d=np.float32(d)
  mx=(Gx-m[:,:,0]*d).astype(np.float32);my=(Gy-m[:,:,1]*d).astype(np.float32)
  for _ in range(3):
   at=cv2.remap(m,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
   nx=(Gx-at[:,:,0]*d).astype(np.float32);ny=(Gy-at[:,:,1]*d).astype(np.float32)
   mx=.5*mx+.5*nx;my=.5*my+.5*ny
  return cv2.remap(q,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0)
 aa,bb=warp(a,f,t),warp(b,g,1-t)
 sa,sb=aa[:,:,3],bb[:,:,3]
 w=np.full_like(sa,t)
 # Where the whole-pose flow cannot reconcile a newly revealed hand or
 # costume region, use the nearer complete source rather than two translucent hands.
 rgb_a=aa[:,:,:3]/np.maximum(sa[:,:,None],1e-6);rgb_b=bb[:,:,:3]/np.maximum(sb[:,:,None],1e-6)
 err=np.mean(np.abs(rgb_a-rgb_b),axis=2)
 disagreement=np.maximum(np.abs(sa-sb),err*np.minimum(sa,sb))
 choose=np.clip((disagreement-.08)/.20,0,1)
 choose=cv2.GaussianBlur(choose,(7,7),1.4)
 nearest=np.float32(0 if t<.5 else 1)
 w=w*(1-choose)+nearest*choose
 z=aa*(1-w[:,:,None])+bb*w[:,:,None]
 return Image.fromarray(rgba(z),'RGBA')
def make(name,p):
 duration,N,peak=ACT[name]
 img=Image.open(p).convert('RGBA'); iw,ih=img.size
 cells=[];boxes=[]
 for i in range(6):
  col,row=i%3,i//3
  tile=img.crop((round(col*iw/3),round(row*ih/2),round((col+1)*iw/3),round((row+1)*ih/2)))
  obj,box=isolate(tile);cells.append(obj);boxes.append(box)
  if obj.height<.5*tile.height or obj.width<.10*tile.width:
   raise ValueError(f'{name}-{i}: too-small or wrong grid {obj.size} / {tile.size}')
 scale=650/np.median([cells[0].height,cells[-1].height])
 dxs={'beat':[0,-18,-32,29,12,0],'yes':[0,-3,10,17,5,0],'tree':[0,-4,-10,-12,-2,0]}.get(name,[0]*6)
 ups={'jump':[0,0,0,0,65,0]}.get(name,[0]*6)
 keys=[common]+[normalize(cells[i],scale,dxs[i],ups[i]) for i in range(1,5)]+[common]
 if name in ('beat','jump'): keys=keys[:-1]+[normalize(cells[5],scale,29 if name=='beat' else 0,0),common]
 # Native center poses are individually painted. Canonical approved neutral anchors both endpoints.
 mdir=OUT/name; mdir.mkdir(parents=True,exist_ok=True);(mdir/'keys').mkdir(exist_ok=True)
 for i,k in enumerate(keys): k.save(mdir/'keys'/f'{i:02d}.png')
 shutil.copyfile(p,mdir/'imagegen-master.png')
 # Stage key distribution: sample smooth 24fps full-frame optical flow between six whole-body pictures.
 tpos=np.array([0,.18,.36,.58,.82,1.]) if len(keys)==6 else np.array([0,.14,.29,.44,.58,.76,1.])
 pairs=[flow_pair(keys[i],keys[i+1]) for i in range(len(keys)-1)]
 frames=[]
 for k in range(N):
  if k==0 or k==N-1: im=common.copy()
  else:
   t=k/(N-1);i=max(0,min(len(pairs)-1,int(np.searchsorted(tpos,t)-1))); u=(t-tpos[i])/(tpos[i+1]-tpos[i]);im=tween(pairs[i],u)
  frames.append(im)
 with zipfile.ZipFile(mdir/'full-rgba-png-sequence.zip','w',zipfile.ZIP_STORED) as z:
  for i,im in enumerate(frames):
   buf=io.BytesIO();im.save(buf,'PNG',compress_level=3);z.writestr(f'{i:03d}.png',buf.getvalue())
 # Runtime multi-atlas 4x4 tiles, no duplicate or dummy slots sampled.
 images=[]
 for q in range(math.ceil(N/16)):
  chunk=frames[q*16:(q+1)*16]; atlas=Image.new('RGBA',(4*W,math.ceil(len(chunk)/4)*H))
  for i,f in enumerate(chunk):atlas.alpha_composite(f,(i%4*W,i//4*H))
  fn=f'{name}-atlas-{q+1:02}.webp';atlas.save(mdir/fn,'WEBP',quality=91,method=4,exact=False);images.append(fn)
 # Animated preview 320-px high actual render, WebP preserving alpha, 24fps.
 short=[f.resize((240,300),Image.Resampling.LANCZOS) for f in frames]
 durations=[round((i+1)*duration/N)-round(i*duration/N) for i in range(N)]
 short[0].save(mdir/'preview.webp','WEBP',save_all=True,append_images=short[1:],duration=durations,loop=0,quality=90,method=4)
 # Frame-count verification and list of raw RGBA hash identities.
 hashes=[hashlib.sha256(np.asarray(f).tobytes()).hexdigest() for f in frames]
 meta={'name':name,'source':str(p),'sourcePixels':[iw,ih], 'nativePoseCount':6,'generatedDistinctIntermediatePoses':len(keys)-2,'commonNeutralEndpoints':True,'nativeCrops':[list(c.size) for c in cells],'tileWidth':W,'tileHeight':H,'columns':4,'rows':4,'frameCount':N,'uniqueRGBA':len(set(hashes)),'durationMs':duration,'frameDurationsMs':durations,'images':images,'celebrationPoseFrame':peak,'method':'whole-pose DIS bidirectional optical flow, premultiplied RGBA; no detached limbs','firstLastEqual':hashes[0]==hashes[-1],'losslessFrameArchive':'full-rgba-png-sequence.zip'}
 json.dump(meta,open(mdir/'metadata.json','w'),indent=2)
 # Contact sheet of exactly 6 canonical frames plus four temporal samples.
 comp=Image.new('RGB',(len(keys)*180,2*245),(30,21,25));d=ImageDraw.Draw(comp)
 for j,seq in enumerate([keys,[frames[round(i*(N-1)/(len(keys)-1))] for i in range(len(keys))]]):
  for i,f in enumerate(seq):
   small=f.resize((180,225),Image.Resampling.LANCZOS); comp.paste(small,(i*180,j*245+20),small);d.text((i*180+5,j*245+5),('Native ' if j==0 else 'Flow ')+str(i+1),fill=(230,220,195))
 comp.save(mdir/'contact.jpg',quality=94)
 return meta
def main():
 name=sys.argv[1]; p=Path(sys.argv[2]); meta=make(name,p); print(json.dumps(meta,ensure_ascii=False))
if __name__=='__main__':main()
