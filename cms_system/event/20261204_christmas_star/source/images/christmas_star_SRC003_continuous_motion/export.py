"""Render a continuous full-frame UV deformation from one retained HD texture.

No generated pose substitutions, opacity crossfades, optical-flow texture blends,
or rigidly separated limb sprites. Preview only until the individual clip is reviewed.
"""
from pathlib import Path
import json
import subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SOURCE=Path(__file__).resolve().parent
TEXTURE=SOURCE.parent/'christmas_star_SRC002_motion_flow/character-hd.png'
SIZE=(600,750)
AA=1.5
RENDER=(900,1125)
FPS=24
FRAMES=48
DURATIONS=[42,41,42]*16
cv2.setNumThreads(2)
CLIPS={'idle-1':'待機一｜自然呼吸','idle-2':'待機二｜輕柔擺動','idle-3':'待機三｜歪頭眨眼','anticipation':'開獎期待｜雙手微提','win-1':'中獎一｜開心點頭','win-2':'中獎二｜捧心微笑','win-3':'中獎三｜歡喜輕擺'}

def smoothstep(a,b,x):
    t=np.clip((x-a)/(b-a),0,1)
    return t*t*(3-2*t)

def texture():
    im=Image.open(TEXTURE).convert('RGBA');a=np.array(im)
    ys,xs=np.where((a[:,:,3]>180)&(np.indices(a.shape[:2])[0]>1100)&(a[:,:,0]>a[:,:,1]*1.4))
    sole=ys.max();center=(xs.min()+xs.max())/2;top=np.where(a[:,:,3]>180)[0].min()
    scale=(690-40.5)/(sole-top)*AA
    out=Image.new('RGBA',RENDER)
    out.alpha_composite(im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS),
                        (round(300*AA-center*scale),round(690*AA-sole*scale)))
    a=np.array(out).astype(np.float32)/255
    return np.concatenate((a[:,:,:3]*a[:,:,3:],a[:,:,3:]),axis=-1)

def frame(source,t,clip='idle-1'):
    yy,xx=np.mgrid[:RENDER[1],:RENDER[0]].astype(np.float32)
    x,y=xx/AA,yy/AA
    phase=2*np.pi*t
    breath=(1-np.cos(phase))*.5
    head=1-smoothstep(225,315,y)
    chest=np.exp(-((y-345)/135)**2)
    root=1-smoothstep(520,580,y)
    hair=np.exp(-((x-183)/35)**2-((y-315)/105)**2)-np.exp(-((x-422)/35)**2-((y-315)/105)**2)
    dx=(.65*np.sin(phase)*breath*head+1.5*np.sin(phase-.35)*breath*hair)*root
    dy=(-2.8*head-1.6*chest)*breath*root
    u=x-dx;v=y-dy
    roll=lift=smile=pitch=0.0
    blink_time=.6
    wink=False
    if clip=='idle-2':
        roll=1.8*np.sin(phase)*breath;u-=3*np.sin(phase)*breath*root;blink_time=.7
    elif clip=='idle-3':
        roll=-3.0*breath;blink_time=.54
    elif clip=='anticipation':
        roll=-.9*breath;lift=20*breath;v+=2.5*breath*chest*root;blink_time=-1;smile=.4*breath
    elif clip=='win-1':
        pitch=.025*breath;v-=4.5*breath*head;lift=8*breath;smile=breath;blink_time=.58
    elif clip=='win-2':
        roll=-2.4*breath;lift=32*breath;smile=breath;blink_time=.58
    elif clip=='win-3':
        roll=2.6*np.sin(phase)*breath;u-=4*np.sin(phase)*breath*root
        lift=14*breath;v+=3.5*breath*chest*root;smile=breath;blink_time=.56;wink=True
    if roll or pitch:
        angle=np.deg2rad(roll);rx=u-300;ry=v-255
        rotated_u=300+np.cos(angle)*rx+np.sin(angle)*ry
        rotated_v=255+(-np.sin(angle)*rx+np.cos(angle)*ry)/(1-pitch)
        u=u*(1-head)+rotated_u*head;v=v*(1-head)+rotated_v*head
    if lift:
        original=v.copy()
        for _ in range(4):
            hand=np.exp(-((u-300)/115)**4-((v-400)/80)**4)*root
            v=original+lift*hand
    if smile:
        corners=np.exp(-((u-286)/8)**2-((v-215)/6)**2)+np.exp(-((u-316)/8)**2-((v-215)/6)**2)
        v+=1.8*smile*corners
    blink=0.0
    if abs(t-blink_time)<.085:
        blink=float(np.cos((t-blink_time)/.085*np.pi/2)**2)
    if blink:
        # Compress the original eye texture inside a continuous eyelid cage.
        # Pixels surrounding the eyes fill the lid region; the facial texture never changes.
        for cx,cy in ([(270,174)] if wink else [(270,174),(337,174)]):
            wx=np.exp(-((u-cx)/20)**8)
            scale=1-.84*blink*wx
            delta=v-cy;distance=np.abs(delta)
            inner=13*scale;outer=31
            mapped=np.where(distance<=inner,distance/scale,
                            13+(distance-inner)*(outer-13)/(outer-inner))
            eye_y=cy+np.sign(delta)*mapped
            v=np.where(distance<outer,eye_y,v)
    result=cv2.remap(source,(u*AA).astype('float32'),(v*AA).astype('float32'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
    result=cv2.resize(result,SIZE,interpolation=cv2.INTER_AREA)
    alpha=np.clip(result[:,:,3:],0,1)
    rgb=np.divide(result[:,:,:3],alpha,out=np.zeros_like(result[:,:,:3]),where=alpha>.001)
    rgba=np.uint8(np.clip(np.concatenate((rgb,alpha),axis=-1),0,1)*255)
    rgba[rgba[:,:,3]<8]=0
    return Image.fromarray(rgba)

def export():
    source=texture();directory=SOURCE/'idle-1-frames';directory.mkdir(parents=True,exist_ok=True)
    frames=[frame(source,i/(FRAMES-1)) for i in range(FRAMES)]
    frames[-1]=frames[0].copy()
    frames[0].save(SOURCE/'base-frame.png')
    for i,im in enumerate(frames):im.save(directory/f'{i:03d}.png')
    assert sum(DURATIONS)==2000
    assert frames[0].tobytes()==frames[-1].tobytes()
    foot=np.array(frames[0])[610:]
    assert all(np.array_equal(np.array(f)[610:],foot) for f in frames)
    bounds=[f.getchannel('A').point(lambda a:255 if a>16 else 0).getbbox()for f in frames]
    assert all(b[0]>=12 and b[1]>=12 and b[2]<=588 and b[3]<=738 for b in bounds)
    frames[0].save(SOURCE/'idle-1.webp',save_all=True,append_images=frames[1:],duration=DURATIONS,loop=0,lossless=True,method=3)
    preview=Path('/tmp/christmas-idle1-review24');preview.mkdir(exist_ok=True)
    font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',26)
    old=SOURCE.parent/'christmas_star_SRC002_motion_flow/idle-1-frames'
    for repeat in range(3):
        for i,im in enumerate(frames):
            image=Image.new('RGB',(600,840),'#123d31');image.paste(im,(0,80),im)
            ImageDraw.Draw(image).text((300,22),'待機一｜24fps 自然呼吸',font=font,fill='#ffe4a8',anchor='mt')
            image.save(preview/f'{repeat*FRAMES+i:04d}.png')
            comparison=Image.new('RGB',(1200,840),'#123d31')
            before=Image.open(old/f'{i//2:03d}.png').convert('RGBA');comparison.paste(before,(0,80),before);comparison.paste(im,(600,80),im)
            draw=ImageDraw.Draw(comparison);draw.text((300,22),'舊版｜12fps',font=font,fill='#ffe4a8',anchor='mt');draw.text((900,22),'修正版｜24fps 單一紋理',font=font,fill='#ffe4a8',anchor='mt')
            comparison.save(preview/f'compare-{repeat*FRAMES+i:04d}.png')
    target=Path('/workspace/deliverables/christmas-star');target.mkdir(parents=True,exist_ok=True)
    for pattern,name in [('%04d.png','idle-1-single-texture-24fps.mp4'),('compare-%04d.png','idle-1-before-after-24fps.mp4')]:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',str(preview/pattern),'-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(target/name)],check=True)
    report={'clip':'idle-1','reviewStatus':'individual preview; not applied to remaining clips or live site',
            'textureSource':str(TEXTURE.relative_to(SOURCE.parent)),'textureCount':1,'poseImageCrossfades':0,
            'method':'continuous full-frame UV deformation; one image for hair, face, body and boots',
            'fps':FPS,'frames':FRAMES,'durationMs':sum(DURATIONS),'canvas':list(SIZE),
            'sameEndpoints':True,'fixedFootPixels':True,'distinctFrames':len({f.tobytes()for f in frames}),
            'frameDurationsMs':DURATIONS,'previews':[str(target/'idle-1-single-texture-24fps.mp4'),str(target/'idle-1-before-after-24fps.mp4')]}
    (SOURCE/'checks.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(report,ensure_ascii=False,indent=2))

def export_clip(clip):
    source=texture();directory=SOURCE/(clip+'-frames');directory.mkdir(exist_ok=True)
    base=Image.open(SOURCE/'base-frame.png').convert('RGBA')
    frames=[frame(source,i/(FRAMES-1),clip) for i in range(FRAMES)]
    frames[0]=base.copy();frames[-1]=base.copy()
    foot=np.array(base)[610:]
    assert all(np.array_equal(np.array(f)[610:],foot)for f in frames)
    preview=Path('/tmp/christmas-review24')/clip;preview.mkdir(parents=True,exist_ok=True)
    font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',26)
    for i,im in enumerate(frames):
        im.save(directory/f'{i:03d}.png')
        out=Image.new('RGB',(600,840),'#123d31');out.paste(im,(0,80),im)
        ImageDraw.Draw(out).text((300,22),CLIPS[clip]+' 24fps',font=font,fill='#ffe4a8',anchor='mt')
        out.save(preview/f'{i:04d}.png')
    frames[0].save(SOURCE/(clip+'.webp'),save_all=True,append_images=frames[1:],duration=DURATIONS,loop=0,lossless=True,method=3)
    output=Path('/workspace/deliverables/christmas-star')/(clip+'-single-texture-24fps.mp4')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-stream_loop','2','-framerate',str(FPS),'-i',str(preview/'%04d.png'),'-t','6','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(output)],check=True)
    report={'clip':clip,'title':CLIPS[clip],'fps':FPS,'frames':FRAMES,'durationMs':2000,'textureCount':1,'poseImageCrossfades':0,'sameEndpoints':frames[0].tobytes()==frames[-1].tobytes(),'fixedFootPixels':True,'distinctFrames':len({f.tobytes()for f in frames}),'preview':str(output),'status':'separate preview, not applied to live site'}
    (SOURCE/(clip+'-checks.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(report,ensure_ascii=False),flush=True)

if __name__=='__main__':
    import sys
    if '--all' in sys.argv:
        for clip in list(CLIPS)[1:]:export_clip(clip)
    elif '--clip' in sys.argv:export_clip(sys.argv[sys.argv.index('--clip')+1])
    else:export()
