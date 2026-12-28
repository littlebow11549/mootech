from __future__ import annotations
import argparse, hashlib, json, os
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
import cv2

# Native sources are ImageGen full character poses. Processing only:
# crop sheet cells, preserve alpha; register shared feet anchor, pose interpolation by
# bidirectional full-image DIS displacement, same field for premultiplied RGBA.
# No independent limb transforms, no fake native frames.
W,H=480,600
ANCHOR_X,ANCHOR_Y=W//2,576
TARGET_H=534
cv2.setNumThreads(3)
RSM=Image.Resampling.LANCZOS
def hash_file(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def bbox(a,t=48):
    yy,xx=np.where(a>t)
    if len(xx)==0: raise ValueError('empty pose')
    return (int(xx.min()),int(yy.min()),int(xx.max())+1,int(yy.max())+1)
def clean(im):
    ar=np.array(im.convert("RGBA"))
    a=ar[...,3].copy()
    # Preserve original partially transparent fur; erase only tiny disconnected dust
    # outside the largest silhouette's connected support.
    n,lab,stats,_=cv2.connectedComponentsWithStats((a>128).astype(np.uint8),8)
    if n<=1: raise ValueError('no alpha silhouette')
    inds=sorted(range(1,n),key=lambda i:stats[i,4],reverse=True)
    keep=np.isin(lab,[i for i in inds if stats[i,4]>=30]).astype(np.uint8)
    dist=cv2.distanceTransform(1-keep,cv2.DIST_L2,5)
    falloff=np.clip((3.25-dist)/2.25,0,1)
    ar[...,3]=np.round(a.astype(np.float32)*falloff).astype(np.uint8)
    ar[ar[...,3]==0]=0
    ar[ar[...,3]<2]=0
    return Image.fromarray(ar)
def crop_native(im):
    im=clean(im); box=bbox(np.array(im)[...,3],5)
    pad=6; l,t,r,b=box
    return im.crop((max(0,l-pad),max(0,t-pad),min(im.width,r+pad),min(im.height,b+pad)))
def core_height(im):
    l,t,r,b=bbox(np.array(im)[...,3],128);return b-t
def alignment(im,scale,lift=0):
    im=crop_native(im)
    a=np.array(im)[...,3]; l,t,r,b=bbox(a,128)
    # anchor x from feet, not overall width (side hand gesture shifts bbox)
    y0=int(b-.16*(b-t)); y1=b-2
    yy,xx=np.where(a[max(0,y0):max(y0+1,y1)]>128)
    cx=float(np.median(xx)) if len(xx) else (l+r)/2
    newW,newH=max(1,round(im.width*scale)),max(1,round(im.height*scale))
    resized=im.resize((newW,newH),RSM)
    out=Image.new('RGBA',(W,H))
    dx=round(ANCHOR_X-cx*scale);dy=round(ANCHOR_Y-b*scale-lift)
    out.alpha_composite(resized,(dx,dy))
    box=bbox(np.array(out)[...,3],32)
    if box[0]<=0 or box[1]<=0 or box[2]>=W or box[3]>=H:
        raise ValueError(f'clipped {box} ({im.size=} {scale=})')
    return out
def split_sheet(path,native_dir):
    src=Image.open(path).convert('RGBA')
    ar=np.array(src);a=ar[...,3]
    if np.mean(a<5)<.10: raise ValueError(f'not transparent {path} zero alpha={np.mean(a<5):.3f}')
    n,labels,stats,_=cv2.connectedComponentsWithStats((a>128).astype(np.uint8),8)
    # Six silhouettes via components; fall back to sheet grid if connected by incidental alpha.
    inds=sorted(range(1,n),key=lambda i:stats[i,4],reverse=True)[:6]
    if len(inds)==6 and stats[inds[-1],4] > a.size*.015:
        # sort by y center, then x, crop midpoint boundaries at transparent grid
        ids=sorted(inds,key=lambda i:stats[i,1]+stats[i,3]/2)
        rows=[sorted(ids[:3],key=lambda i:stats[i,0]+stats[i,2]/2),sorted(ids[3:],key=lambda i:stats[i,0]+stats[i,2]/2)]
        crops=[]
        for row in rows:
            for i in row:
                x,y,w,h,_=stats[i]; pad=12
                crops.append(src.crop((max(0,x-pad),max(0,y-pad),min(src.width,x+w+pad),min(src.height,y+h+pad))))
    else:
        crops=[src.crop((round(x*src.width/3),round(y*src.height/2),round((x+1)*src.width/3),round((y+1)*src.height/2))) for y in range(2) for x in range(3)]
    native=[]
    for i,im in enumerate(crops):
        im=crop_native(im);im.save(native_dir/f'native-{i+1:02}.png');native.append(im)
    return native

def premul(im):
    ar=np.array(im,dtype=np.float32)/255
    ar[...,:3]*=ar[...,3:4]
    return ar
def to_image(ar):
    alpha=ar[...,3:4]
    rgb=np.divide(ar[...,:3],np.maximum(alpha,1e-5))
    arr=np.concatenate((np.clip(rgb,0,1),np.clip(alpha,0,1)),axis=-1)
    o=np.round(arr*255).astype('uint8');o[o[...,3]<2]=0
    return Image.fromarray(o,'RGBA')
X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
def gray(p):
    # Composite onto neutral dark backdrop before estimating the same whole-image field.
    x=np.clip((p[...,:3]+(1-p[...,3:4])*.20)*255,0,255).astype(np.uint8)
    return cv2.cvtColor(x,cv2.COLOR_RGB2GRAY)
def flow(a,b):
    d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    d.setUseSpatialPropagation(True)
    d.setVariationalRefinementIterations(10)
    return d.calc(gray(a),gray(b),None)
def warp(ar,f,s):
    return cv2.remap(ar,(X-np.float32(s)*f[...,0]).astype(np.float32),(Y-np.float32(s)*f[...,1]).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=(0,0,0,0))
def interpolate(a,b,t,fa,fb):
    # cosine ease keeps key frames from jerking, especially boundary start/stop.
    if t<=0:return to_image(a)
    if t>=1:return to_image(b)
    u=.5-.5*np.cos(np.pi*t)
    p=warp(a,fa,u);q=warp(b,fb,1-u)
    # reduce doubled semi-transparent limb edges via confidence-weighted blend:
    # intersection is normally well aligned; on low overlap prefer nearer warped sample.
    # colors and coverage retain same weights (premultiplied).
    ap=p[...,3];aq=q[...,3]
    # Reject double limbs when two warped sources still disagree significantly.
    # Use one temporally nearer aligned sample in occlusion regions; smoothly
    # demarcate only the disagreement boundary, never dissolve two distinct hands.
    d_alpha=np.abs(ap-aq)
    d_rgb=np.max(np.abs(p[...,:3]-q[...,:3]),axis=-1)
    disagreement=np.maximum(d_alpha,d_rgb)
    mask=np.clip((disagreement-.07)/.10,0,1).astype(np.float32)
    mask=cv2.dilate(mask,np.ones((3,3),np.uint8))
    # Neighboring aligned/color-consistent pixels retain bidirectional blend;
    # confidence rejects false transparency and visible double shapes.
    preferred=p if u<.5 else q
    smooth=p*(1-u)+q*u
    out=smooth*(1-mask[...,None])+preferred*mask[...,None]
    # If residual occlusion is substantial, use coherent whole-pose optical movement
    # rather than mix self-occluded limbs. Cap warp near native poses, cut at midpoint.
    core=(ap>.4)|(aq>.4)
    if np.mean(disagreement[core]>.22)>.095:
        out=warp(a,fa,min(u,.06)) if u<.5 else warp(b,fb,min(1-u,.06))
    return to_image(out)

def make(name,sheet,base,root):
    folder=root/name; folder.mkdir(parents=True,exist_ok=True)
    native_dir=folder/'native';native_dir.mkdir(exist_ok=True)
    seq_dir=folder/'frames';seq_dir.mkdir(exist_ok=True)
    pose=split_sheet(sheet,native_dir)
    # Native neutral sheet height is the registration ruler; do not rescale every pose
    # individually because crouch/ear movement should stay natural.
    scale=TARGET_H/core_height(pose[0])
    # width/height margin must remain safe for every pose. If large gesture exceeds the
    # safe crop, use one consistent scale for this entire set and note it.
    aligned=None
    for factor in (1,.98,.96,.94,.92,.90,.88):
        try: aligned=[alignment(p,scale*factor,24 if name=="celebration" and i==4 else 0) for i,p in enumerate(pose)]; scale*=factor; break
        except ValueError: continue
    if aligned is None:raise ValueError(f'{name}: impossible safe alignment')
    for i,im in enumerate(aligned):im.save(native_dir/f'aligned-{i+1:02}.png')
    # Native approved base is exact shared first/last. Use each sheet image as a key pose.
    keys=[base]+aligned+[base]
    # 47 intervals, 48 frame records. Timing has quicker rise and measured peak.
    timelines={'idle':[0,5,12,19,27,34,41,47],
               'spinning':[0,4,9,15,25,32,40,47],
               'celebration':[0,4,9,14,23,32,39,47],
               'lose':[0,5,10,16,24,32,40,47]}
    when=timelines[name]
    # The source sheet gives full native poses at rise and peak. Reuse the real
    # intermediate poses on descent, rather than jumping from leap/raised fists
    # straight to neutral. This is whole-pose staged animation, not limb rigs.
    if name=='celebration':
        keys=[base]+[aligned[i] for i in [0,1,2,3,4,3,2,1,5]]+[base]
        when=[0,3,7,11,18,24,29,33,38,43,47]
    elif name=='spinning':
        keys=[base]+[aligned[i] for i in [0,1,2,3,4,2,1,5]]+[base]
        when=[0,4,9,15,23,30,34,39,44,47]
    pm=[premul(k) for k in keys]
    fields=[(flow(a,b),flow(b,a)) for a,b in zip(pm[:-1],pm[1:])]
    frames=[]
    for i in range(48):
        if i==0 or i==47:im=base.copy()
        else:
            k=next(k for k in range(len(when)-1) if when[k]<=i<=when[k+1])
            t=(i-when[k])/(when[k+1]-when[k])
            if t==0:im=keys[k].copy()
            elif t==1:im=keys[k+1].copy()
            else:im=interpolate(pm[k],pm[k+1],t,*fields[k])
        # final check: every fully empty pixel canonical transparent, no clip
        ar=np.array(im)
        ar[ar[...,3]==0]=0
        im=Image.fromarray(ar,'RGBA');frames.append(im); im.save(seq_dir/f'{i:03}.png',compress_level=4)
    times=[round((i+1)*2000/48)-round(i*2000/48) for i in range(48)]
    dest=root/'runtime'/f'{name}.webp'
    frames[0].save(dest,save_all=True,append_images=frames[1:],duration=times,loop=0,quality=93,method=5,exact=True)
    # opaque review GIF only (runtime WebP has true alpha; native PNG retains full alpha)
    bg=Image.new('RGBA',(W,H),(35,29,24,255))
    gf=[Image.alpha_composite(bg,im).convert('RGB') for im in frames]
    gf[0].save(folder/f'{name}-review.gif',save_all=True,append_images=gf[1:],duration=[40]*47+[120],loop=0,disposal=2,optimize=True)
    # Decode WebP and check duration, transparent edge, bounds and frames.
    dec=Image.open(dest);dur=0;bounds=[]
    for k in range(dec.n_frames):
        dec.seek(k);dec.load();dur+=int(dec.info.get('duration',0))
        a=np.array(dec.convert('RGBA'))[...,3]
        coords=bbox(a,32);bounds.append(coords)
        if np.any(a[:,0]>32) or np.any(a[:,-1]>32) or np.any(a[0,:]>32) or np.any(a[-1,:]>32):
            raise ValueError(f'{name} frame {k} alpha touches edge')
    unique=len({hashlib.sha256(np.asarray(im).tobytes()).digest() for im in frames})
    info={'state':name,'native_drawings':6,'input_sheet_size':Image.open(sheet).size,'native_pose_sizes':[im.size for im in pose],
          'master_frames':48,'unique_master_frames':unique,'frame_duration_ms':times,'master_duration_ms':sum(times),
          'webp_frames':dec.n_frames,'webp_duration_ms':dur,'runtime_size':[W,H],'runtime_bytes':dest.stat().st_size,
          'runtime_sha256':hash_file(dest),'common_start_end':np.array_equal(np.asarray(frames[0]),np.asarray(frames[-1])),
          'min_edge_margin':min(min(l,t,W-r,H-b) for l,t,r,b in bounds),'scale':scale,
          'alpha_foot_bands':[min(b for l,t,r,b in bounds),max(b for l,t,r,b in bounds)]}
    if dur!=2000: raise ValueError(f'{name} WebP duration mismatch {dur}')
    (folder/'qa.json').write_text(json.dumps(info,indent=2))
    print(json.dumps(info))
    # eight actual frame storyboard on stage-colored background.
    board=Image.new('RGB',(W*4, H*2+60),(35,29,24));d=ImageDraw.Draw(board)
    for i,f in enumerate([0,7,14,21,28,35,42,47]):
        x=(i%4)*W;y=(i//4)*H+60
        back=Image.new('RGBA',(W,H),(35,29,24,255));back.alpha_composite(frames[f]);board.paste(back.convert('RGB'),(x,y));d.text((x+10,y+8),f'{f:02}/47',(245,215,160))
    d.text((12,12),name+' | actual PNG frames | 2 seconds',(250,228,177))
    board.save(folder/f'{name}-contact.jpg',quality=94)

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--base',required=True);ap.add_argument('--output',required=True);ap.add_argument('sheets',nargs='+')
    args=ap.parse_args();root=Path(args.output);root.mkdir(parents=True,exist_ok=True); (root/'runtime').mkdir(exist_ok=True)
    approved=clean(Image.open(args.base).convert('RGBA'));approved=crop_native(approved)
    base=alignment(approved,TARGET_H/core_height(approved))
    base.save(root/'common-neutral.png')
    base.save(root/'runtime'/'poster.webp',quality=96,method=6,exact=True)
    for item in args.sheets:
        name,path=item.split('=',1);make(name,Path(path),base,root)
if __name__=='__main__':main()

