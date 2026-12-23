"""Archive unretouched Chromium frames, engine audio and the corresponding portable build."""
import hashlib,sys,json,subprocess,shutil
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
src=Path(__file__).resolve().parents[2]/'event/20261223_meow_palm/source'
folder=src/'3d/meow_palm_SRC024_courts'
out=folder/'review'
out.mkdir(exist_ok=True)
page,main,hero=map(Path,sys.argv[1:])
def run(*args):subprocess.run(args,check=True)
def copy(f):shutil.copy(f,out/f.name)
for scene in ['gym','street','forest']:
    copy(main/f'{scene}Play.jpg')
    run('montage',*[main/f'{scene}{i}.jpg' for i in range(8)],'-tile','4x2','-geometry','312x675+2+2','-background','#0a101c','-quality','95',out/f'{scene}Tour.jpg')
copy(main/'gym.json')
shutil.copy(hero/'gymF15.jpg',out/'Contact.jpg')
info=json.loads((main/'gym.json').read_text())
assert len(info['trace'])==96 and info['trace'][-1][1]>info['trace'][0][1]
assert len((main/'gym.raw').read_bytes())==44100*4*4
assert any(name=='wood' for _,name in info['sounds'])
run('ffmpeg','-y','-loglevel','error','-framerate','24','-i',main/'gymF%02d.jpg','-f','f32le','-ar','44100','-ac','1','-i',main/'gym.raw','-af','alimiter=limit=.93:latency=1','-c:v','libx264','-crf','14','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',out/'Gym24.mp4')
with ZipFile(out/'Meow-Courts24.zip','w',compression=ZIP_DEFLATED,compresslevel=4) as z:
    z.write(page,'Meow-Courts24.html')
with ZipFile(out/'Meow-Courts24.zip') as z:
    assert z.read('Meow-Courts24.html')==page.read_bytes()
(out/'SHA256SUMS').write_text(''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+str(f.relative_to(folder))+'\n' for f in sorted(folder.rglob('*')) if f.is_file() and f.name!='SHA256SUMS'))
