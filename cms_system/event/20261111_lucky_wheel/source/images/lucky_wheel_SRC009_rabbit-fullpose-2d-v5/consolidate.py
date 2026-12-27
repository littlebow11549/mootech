from pathlib import Path
import shutil,hashlib,json
from PIL import Image,ImageDraw
import numpy as np
root=Path('/workspace/scratch/1c6b0a45a654'); p=root/'rabbit2d'; out=p/'candidate';out.mkdir(exist_ok=True);(out/'runtime').mkdir(exist_ok=True);(out/'source').mkdir(exist_ok=True)
choice={'idle':('final','exec-61e9fa12-135e-4e27-acfb-35c262365687.png',{}),'spinning':('staged-return','exec-f5f415c3-fc4f-4b6e-a338-8b8bfa9cbb8d.png',{7:8,42:43}), 'celebration':('staged-return','exec-4a0a938e-889f-4c62-8199-1bc4d6e388c2.png',{14:13,41:42}), 'lose':('lose-clean','exec-7aea26d7-ad3e-4b1b-80e5-10d80f1b165f.png',{35:34,36:37})}
shutil.copy2(root/'host2d-review/rabbit-approved.png',out/'source/approved-neutral-rabbit.png');shutil.copy2(root/'generated_images/exec-3ee75b6f-ccdd-4500-a44e-3cdfd99d39a8.png',out/'source/approved-neutral-combined.png');shutil.copy2(root/'host2d-review/rabbit-original.png',out/'source/original-reference.png');shutil.copy2(p/'build_motion.py',out/'source/build_motion.py');shutil.copy2(p/'consolidate.py',out/'source/consolidate.py')
shutil.copy2(p/'final/common-neutral.png',out/'source/common-neutral-render.png');shutil.copy2(p/'final/runtime/poster.webp',out/'runtime/poster.webp');report={}
for name,(src,raw,patches) in choice.items():
 d=out/'source'/name;d.mkdir(exist_ok=True)
 shutil.copytree(p/src/name/'native',d/'native',dirs_exist_ok=True);shutil.copytree(p/src/name/'frames',d/'frames',dirs_exist_ok=True)
 shutil.copy2(root/'generated_images'/raw,d/'original-sheet.png')
 # Visually inspected residual optical-flow artifacts: replace the whole frame
 # by adjacent intact whole-body frame, not patch fingers or face.
 for f,s in patches.items():shutil.copy2(d/'frames'/f'{s:03}.png',d/'frames'/f'{f:03}.png')
 frames=[Image.open(f).convert('RGBA') for f in sorted((d/'frames').glob('*.png'))];assert len(frames)==48
 times=[round((i+1)*2000/48)-round(i*2000/48) for i in range(48)]
 fp=out/'runtime'/f'{name}.webp';frames[0].save(fp,save_all=True,append_images=frames[1:],duration=times,loop=0,quality=93,method=5,exact=True)
 b=Image.new('RGBA',(480,600),(35,29,24,255));gf=[Image.alpha_composite(b,im).convert('RGB') for im in frames];gf[0].save(d/'review.gif',save_all=True,append_images=gf[1:],duration=[40]*47+[120],loop=0,disposal=2,optimize=True)
 dec=Image.open(fp);duration=0;margins=[]
 for i in range(dec.n_frames):
  dec.seek(i);dec.load();duration+=int(dec.info['duration']);a=np.asarray(dec.convert('RGBA'))[...,3];y,x=np.where(a>32);margins.append(min(x.min(),y.min(),479-x.max(),599-y.max()));assert min(margins)>0
 info=json.loads((p/src/name/'qa.json').read_text());info.update({'master_frames':48,'unique_master_frames':len({hashlib.sha256(np.asarray(im).tobytes()).digest() for im in frames}),'webp_frames':dec.n_frames,'webp_duration_ms':duration,'runtime_bytes':fp.stat().st_size,'runtime_sha256':hashlib.sha256(fp.read_bytes()).hexdigest(),'common_start_end':np.array_equal(np.asarray(frames[0]),np.asarray(frames[-1])),'min_edge_margin':int(min(margins)),'review_whole_pose_frame_substitutions':patches,'source_sheet_sha256':hashlib.sha256((d/'original-sheet.png').read_bytes()).hexdigest()});assert duration==2000 and info['common_start_end'];(d/'qa.json').write_text(json.dumps(info,indent=2));report[name]=info
 # actual full-frame grid, stage-size render 160×200; no source re-generation
 board=Image.new('RGB',(160*8,218*6),(38,29,25));draw=ImageDraw.Draw(board)
 for i,im in enumerate(frames):
  im=im.resize((160,200),Image.Resampling.LANCZOS);xy=((i%8)*160,(i//8)*218);board.paste(im,xy,im);draw.text((xy[0]+5,xy[1]+200),f'{i:02}',fill='white')
 board.save(d/'actual-frame-grid.jpg',quality=94)
 # separate eight-frame board used by parent per action.
 board=Image.new('RGB',(480*4,600*2+48),(35,29,24));draw=ImageDraw.Draw(board)
 for i,k in enumerate([0,7,14,21,28,35,42,47]):
  im=frames[k];xy=((i%4)*480,(i//4)*600+48);board.paste(im,xy,im);draw.text((xy[0]+8,xy[1]+6),f'{k:02}',fill='white')
 draw.text((10,10),name+' | actual frames',fill=(244,217,157));board.save(d/'contact.jpg',quality=94)
 print(name,info['unique_master_frames'],info['webp_frames'],duration,fp.stat().st_size,flush=True)
(out/'source/qa-all.json').write_text(json.dumps(report,indent=2));
# compact combined board using selected actual key phases on stage-sized background
ims=[Image.open(out/'source/common-neutral-render.png').convert('RGBA')]+[Image.open(out/'source'/name/'frames'/f'{k:03}.png').convert('RGBA') for name,k in [('idle',27),('spinning',23),('celebration',24),('lose',24)]]
labels=['Approved neutral','Idle','Anticipation','Celebration','Lose recovery']
board=Image.new('RGB',(1500,850),(38,29,25));draw=ImageDraw.Draw(board)
old=Image.open(out/'source/original-reference.png').convert('RGBA').resize((300,375));board.paste(old,(12,38),old);draw.text((12,12),'Original 2D',fill='white')
for i,(im,lab) in enumerate(zip(ims,labels)):
 x=310+i*235;y=40;im=im.resize((230,288),Image.Resampling.LANCZOS);board.paste(im,(x,y),im);draw.text((x,y-25),lab,fill='white')
 # stage-size 160x200 lower comparison
 im=im.resize((160,200),Image.Resampling.LANCZOS);board.paste(im,(x+35,430),im)
draw.text((310,365),'Same real PNG frames at 160x200 stage-size proof',fill='white');board.crop((0,0,1500,660)).save(out/'source/Rabbit-v5-review-board.jpg',quality=96)
