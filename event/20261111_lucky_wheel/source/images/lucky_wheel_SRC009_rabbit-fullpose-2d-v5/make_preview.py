from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import subprocess,numpy as np
p=Path('/workspace/scratch/1c6b0a45a654/rabbit2d/candidate');W,H=720,800
fonts=['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'];font=ImageFont.truetype(fonts[1],35);small=ImageFont.truetype(fonts[0],20)
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-','-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','-an',str(p/'source'/'Rabbit-V5-All-Motions.mp4')]
f=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for typ,title in [('idle','01 | IDLE'),('spinning','02 | ANTICIPATION'),('celebration','03 | CELEBRATION'),('lose','04 | RECOVERY')]:
 files=sorted((p/'source'/typ/'frames').glob('*.png'));assert len(files)==48
 for repeat in range(2):
  for i,path in enumerate(files):
   base=Image.new('RGBA',(W,H),(38,29,25,255));d=ImageDraw.Draw(base);d.text((28,20),title,font=font,fill=(248,223,177));d.text((28,66),'Actual 2D animation  |  24 fps  |  Loop '+str(repeat+1)+'/2',font=small,fill=(235,220,205));d.rounded_rectangle((28,118,W-28,H-40),radius=18,outline=(89,71,55),width=2);im=Image.open(path).convert('RGBA');base.alpha_composite(im,((W-im.width)//2,132));d=ImageDraw.Draw(base);d.rectangle((28,H-21,28+round((W-56)*(i+1)/48),H-17),fill=(211,166,87));f.stdin.write(np.asarray(base.convert('RGB')).tobytes())
f.stdin.close();assert f.wait()==0
