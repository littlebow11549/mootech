"""Archive reproducible scene review evidence from scene23.test.cjs captures."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys,base64,shutil,json,subprocess,hashlib,tempfile
root=Path(__file__).resolve().parents[2]
src=root/'event/20261223_meow_palm/source'
out=src/'3d/meow_palm_SRC023_environments/review'
trial,base,take=map(Path,sys.argv[1:4])
out.mkdir(exist_ok=True)
stages=[('gym','02-gym','練武場'),('street','01-street','美式街頭'),('forest','03-forest','森林')]
def run(*args):
    subprocess.run(args,check=True)
with ZipFile(out/'Meow-Scenes.zip','w',compression=ZIP_DEFLATED,compresslevel=5) as z:
    z.write(trial,'Meow-Scenes.html')
with tempfile.TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    with (tmp/'mix.raw').open('wb') as audio:
        for i,(name,_,_) in enumerate(stages):
            for f in range(60):
                shutil.copy(take/f'{name}F{f:02}.jpg',tmp/f'{i*60+f:03}.jpg')
            raw=(take/f'{name}.raw').read_bytes()
            assert len(raw)==3*44100*4
            audio.write(raw)
            info=json.loads((take/f'{name}.json').read_text())
            assert info['score'] and info['sounds'] and len(info['trace'])==60
            shutil.copy(take/f'{name}.json',out)
    run('ffmpeg','-loglevel','error','-y','-framerate','20','-i',str(tmp/'%03d.jpg'),'-f','f32le','-ar','44100','-ac','1','-i',str(tmp/'mix.raw'),'-af','alimiter=limit=.93:latency=1','-c:v','libx264','-threads','3','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',str(out/'Meow-Scenes.mp4'))
def image(path,title):
    tag='png' if path.suffix=='.png' else 'jpeg'
    data=base64.b64encode(path.read_bytes()).decode()
    return f'<figure><figcaption>{title}</figcaption><img src="data:image/{tag};base64,{data}" alt="{title}"></figure>'
page="""<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>喵來神掌｜三場實機對照</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:1140px;padding:22px 3%;background:#071020;color:#eef4ff;font:16px/1.65 system-ui}
header{border-bottom:1px solid #334465}h1{margin:6px 0;font-size:clamp(22px,4vw,36px)}h2{margin:30px 0 5px}small,figcaption,a{color:#ffd080}
p{color:#b6c7e1}a{margin-right:1.4em}article{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
figure{margin:0}figcaption{padding:6px 0}img{width:100%;display:block}details{margin-top:12px}summary{cursor:pointer;color:#b6c7e1}
aside{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} @media(max-width:640px){article{overflow:auto;grid-template-columns:repeat(3,70vw);scroll-snap-type:x mandatory}figure{scroll-snap-align:start}aside{grid-template-columns:repeat(2,1fr)}}
</style>
<header><small>MEOW FU MASTER　/　MP-02　/　SRC023</small>
<h1>喵來神掌　場景實機對照</h1><a href="#gym">練武場</a><a href="#street">美式街頭</a><a href="#forest">森林</a>
<p>手機可左右滑動比較。核定圖是戰鬥示意。兩版實機均於開局 0.83 秒取景，同起點、同方向、同亂數種子。垂直視角從 65° 加寬至 88°，初始俯角從 6° 調至 12°。介面和角色仍在試接。</p></header>"""
for name,ref,label in stages:
    page+=f'<section id="{name}"><h2>{label}</h2><article>'
    page+=image(src/f'images/meow_palm_SRC002_arcade/Arcade/art/{ref}.png','核定預覽圖')
    page+=image(base/f'{name}Play.jpg','V7 實機')
    page+=image(take/f'{name}Play.jpg','SRC023 實機候選')
    page+='</article><details><summary>展開八方向空景　正面在原點，其餘在右移 2 m、前進 1 m 處</summary><aside>'
    for j in range(8):
        page+=image(take/f'{name}{j}.jpg',str(j*45)+'°')
    page+='</aside></details></section>'
(out/'Compare.html').write_text(page+'</html>')
run('montage',*[str(take/f'{name}Play.jpg') for name,_,_ in stages],'-tile','3x1','-background','#071020','-geometry','390x844+3+0','-quality','96',str(out/'Combat.jpg'))
files=list(out.parent.glob('*.glb'))+[out/'Meow-Scenes.mp4',out/'Meow-Scenes.zip',out/'Compare.html']
(out/'SHA256SUMS').write_text(''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+str(f.relative_to(out.parent))+'\n' for f in sorted(files)))
