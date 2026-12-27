from pathlib import Path
import shutil, json, zipfile, hashlib
from PIL import Image, ImageDraw
import numpy as np
r=Path('rabbit2d-v6'); root=r/'rebuild'; pkg=r/'package'; event=pkg/'event/20261111_lucky_wheel'; src_rel='source/images/lucky_wheel_SRC010_rabbit-fullpose-2d-v6'; src=event/src_rel; src.mkdir(parents=True,exist_ok=True); rt=event/'assets/images/mascot';rt.mkdir(parents=True,exist_ok=True)
prompt="Precisely retouch this EXISTING 3×2 six-pose game animation sprite sheet. The only alteration: completely erase every eyebrow on every rabbit face, including dark curved eyebrow lines, faint dots or pale raised fur ridges above glasses, replacing them with clean continuous fine white rabbit fur that matches the surrounding forehead. No humanlike eyebrows or brow ridges at all. Keep the colored orange-to-blue eyeglass frame and transparent lenses, eyes, mouth expressions, nose, all poses, ears, paws, clothes, headset microphone, camera, pose scale, exact six cell positions, proportions, visual lighting and alpha as unchanged as possible. Preserve their original gentle expressions via eyes and mouth alone. Do not alter arms, legs, silhouette, costumes, or introduce any symbols or text. High quality white furry premium game mascot, transparent background, six full body poses in original arrangement."
defs=[('spinning','075','exec-858f581a-2515-40db-9a96-f6108a6179a8.png',{6:5,7:8,12:11,41:40,42:43}),('lose','076','exec-3d01a2ce-6342-4b0a-9b5a-668dfdc96d1d.png',{35:34,36:37})]
assets=[];reports={}
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
for name,num,raw,fix in defs:
    d=root/name; dest=src/name; dest.mkdir(exist_ok=True); shutil.copytree(d/'native',dest/'native',dirs_exist_ok=True)
    shutil.copy2(Path('generated_images')/raw,dest/'imagegen-edited-sheet.png')
    if name=='lose':shutil.copy2(r/'lose-sheet.png',dest/'alpha-restored-sheet.png')
    for a,b in fix.items():shutil.copy2(d/'frames'/f'{b:03}.png',d/'frames'/f'{a:03}.png')
    files=sorted((d/'frames').glob('*.png')); frames=[Image.open(p).convert('RGBA') for p in files]; assert len(frames)==48
    f=rt/f'lucky_wheel_IMG{num}_mascot-{name}-2d-v6.webp';times=[round((i+1)*2000/48)-round(i*2000/48) for i in range(48)]
    frames[0].save(f,save_all=True,append_images=frames[1:],duration=times,loop=0,quality=93,method=5,exact=True)
    info=json.loads((d/'qa.json').read_text());dec=Image.open(f);duration=0;margin=[]
    for i in range(dec.n_frames):
        dec.seek(i);dec.load();duration+=dec.info['duration']; a=np.array(dec.convert('RGBA'))[...,3];y,x=np.where(a>32);margin.append(min(x.min(),y.min(),479-x.max(),599-y.max()))
    assert duration==2000 and min(margin)>0 and np.array_equal(np.asarray(frames[0]),np.asarray(frames[-1]));info.update({'webp_frames':dec.n_frames,'webp_duration_ms':duration,'runtime_sha256':sha(f),'runtime_bytes':f.stat().st_size,'min_edge_margin':int(min(margin)),'review_whole_pose_frame_substitutions':fix,'unique_master_frames':len(set(sha(p) for p in files)),'imagegen_raw_sha256':sha(dest/'imagegen-edited-sheet.png'),'alpha_restored_from_prior_sheet':name=='lose'})
    (dest/'qa.json').write_text(json.dumps(info,indent=2));reports[name]=info
    with zipfile.ZipFile(dest/'png-master-48-frames.zip','w',zipfile.ZIP_STORED) as z:
        for p in files:z.write(p,'frames/'+p.name)
    with zipfile.ZipFile(dest/'png-master-48-frames.zip') as z:assert z.testzip() is None and len(z.namelist())==48
    board=Image.new('RGB',(8*160,6*218),(38,29,25));draw=ImageDraw.Draw(board)
    for i,im in enumerate(frames):
        im=im.resize((160,200),Image.Resampling.LANCZOS);xy=((i%8)*160,(i//8)*218);board.paste(im,xy,im);draw.text((xy[0]+5,xy[1]+200),f'{i:02}',fill='white')
    board.save(dest/'actual-frame-grid.jpg',quality=94)
    path=f.relative_to(event).as_posix();assets.append({'event':'20261111_lucky_wheel','id':'IMG'+num,'category':'images','path':path,'bytes':f.stat().st_size,'sha256':sha(f),'width':480,'height':600,'frames':dec.n_frames,'durationMs':duration,'transparency':'保留 alpha','status':'已交付','purpose':'AR-066 V6 兔比無眉毛 '+name+'（候選）','slots':['mascot2dV6.'+name]})
    print(name,info['webp_frames'],duration,min(margin),f.stat().st_size,flush=True)
shutil.copy2('rabbit2d/build_motion.py',src/'build_motion.py');shutil.copy2(r/'package.py',src/'package.py')
(src/'source-prompts.json').write_text(json.dumps({'reference':'SRC009 prior spinning/lose source sheets and approved neutral','edit_prompt':prompt,'tool':'GPT ImageGen','no_new_paid_points':True,'alpha':'lose edited sheet positioned identically; previous exact silhouette alpha restored using ImageMagick CopyOpacity; raw preserved','unchanged':'prior poster, idle, celebration inspected and brow-free'},ensure_ascii=False,indent=2))
(src/'qa-all.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
(src/'README.md').write_text('AR-066 V6 兔比眉毛修正。依原圖使用 GPT ImageGen 重繪期待和失落的六張關鍵姿勢；保留眼鏡、毛絨、表情與身體風格。各 48 PNG 幀、2 秒、24fps。無額外點數。原版保留；待機和慶祝本來無眉毛，直接沿用 V5。原始 ImageGen 及完整 PNG 序列與整體幀切換修正已存。失落原始編輯圖透明度不足，以原圖同位置剪影 alpha 恢復。')
manifest={'assets':assets,'sources':[{'event':'20261111_lucky_wheel','category':'images','path':src_rel,'purpose':'AR-066 兔比無眉毛 V6 兩段重製動作母稿與96張PNG幀、提示詞、QA','files':sum(p.is_file() for p in src.rglob('*'))+1}]};(src/'manifest-fragment.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
with zipfile.ZipFile(r/'Rabbit-2D-V6-NoBrow-Delivery.zip','w',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
    for p in sorted(pkg.rglob('*')):
        if p.is_file():z.write(p,p.relative_to(pkg).as_posix())
with zipfile.ZipFile(r/'Rabbit-2D-V6-NoBrow-Delivery.zip') as z:assert z.testzip() is None
print('PACKAGE',sha(r/'Rabbit-2D-V6-NoBrow-Delivery.zip'),(r/'Rabbit-2D-V6-NoBrow-Delivery.zip').stat().st_size)
