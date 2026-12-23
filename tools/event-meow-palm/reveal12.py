"""Build only the trial page. Shared wallet, results, i18n, assets and audio."""
from pathlib import Path
import base64, json, mimetypes, subprocess, sys, tempfile, shutil

def prepare(event,js,page,uri):
    root=event/'source/images'
    src=event/'source/effects/meow_palm_SRC015_reveal'
    art=root/'meow_palm_SRC009_arcade/webp'
    controls=root/'meow_palm_SRC008_controls/png'
    css=(src/'reveal.css').read_text()
    for key,file in {'wood':src/'Crate_Wood.webp','gold':src/'Crate_Gold.webp','mouse':src/'Mouse_Peek.webp','arena':src/'arena.webp','deck':art/'deck.webp','red':controls/'button.png','quiet':controls/'button-quiet.png','champion':root/'meow_palm_SRC013_records/champion.webp'}.items():
        css=css.replace('@'+key,uri(file))
    bank={'lid'+str(i):uri(src/'lids'/f'lid{i:02}.webp') for i in range(17)}
    bank.update({k:uri(art/f'badge-{k}.webp') for k in ('gold','silver','bronze')})
    shutil.copy(src/'reveal.js',js/'reveal.js')
    file=js/'app.js'
    code=file.read_text()
    def edit(text,a,b):
        if a not in text:raise ValueError('Review 12 mount at '+a)
        return text.replace(a,b,1)
    code=edit(code,'// --- result',"""import {createReveal} from './reveal.js';
const reveal=createReveal({audio,reduced,t,lang:getLocale,art:"""+json.dumps(bank)+"""});
let pending12=false;
// --- result""")
    code=edit(code,"$('again').disabled = true; say('resultNotice'", "$('toDraw').hidden=true; $('again').disabled = true; say('resultNotice'")
    code=edit(code,"saved = r.ok ? r : null;", "if(r.ok){say('resultNotice');await reveal.score(round.score,r.draws,r.carry)} saved = r.ok ? r : null;")
    code=edit(code,"$('finalScore').textContent = round.score;", "$('finalScore').textContent = 0;")
    code=edit(code,"else say('resultNotice', 'result.unsaved');","else { $('finalScore').textContent=round.score; say('resultNotice', 'result.unsaved'); }")
    code=edit(code,"show('draw'); drawView();","show('draw'); reveal.reset(); drawView();")
    code=edit(code,"const left = wallet.state.draws;", "if(pending12)return; const left = wallet.state.draws;")
    code=edit(code,"$('drawMain').disabled = $('drawKeep').disabled = true;","if(pending12)return;pending12=true; $('drawMain').disabled = $('drawKeep').disabled = true;")
    code=edit(code,"if (r.ok) audio.play(badge ? 'coin' : r.badge ? 'badge' : 'empty');","""if (r.ok && badge) audio.play('coin');
  if(r.ok && !badge) await reveal.play(r.result);
  pending12=false;""")
    file.write_text(code)
    page=edit(page,'</head>','<style>'+css+'</style></head>')
    for name in ('draw','result'):
        start=page.index('<section id="'+name+'"')
        end=page.index('</section>',start)
        block=page[start:end]
        block=edit(block,'<div class="mp-panel" data-art="panel">','')
        block=block[:block.rindex('</div>')]
        if name=='draw':
            label='<p data-i18n="draw.test"></p>'
            block=edit(block,label,'<canvas id="fx12" aria-hidden="true"></canvas>')
            block=edit(block,'<p id="drawNotice"', '<div class="tray12"><p id="drawNotice"')
            block=edit(block,'<button id="drawMain"', '<button id="skip12" hidden></button><div class="actions12"><button id="drawMain"')
            block=edit(block,'<p id="drawLeft">','</div>'+label+'</div><p id="drawLeft">')
        else:
            block=edit(block,'<h2','<div class="hero12"><h2')
            block=edit(block,'<dl','</div><dl')
            block=edit(block,'<p id="resultNotice"', '<div class="tray12"><p id="ratio12"></p><p id="resultNotice"')
            block+='</div>'
        page=page[:start]+block+page[end:]
    return page

def demo(dest):
    repo=Path(__file__).resolve().parents[2]
    if dest.exists() or repo in dest.parents:sys.exit('Use a fresh filename outside the repository.')
    event=repo/'event/20261223_meow_palm'
    def uri(p):
        return 'data:'+mimetypes.guess_type(p)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
    with tempfile.TemporaryDirectory() as folder:
        js=Path(folder)/'js'
        shutil.copytree(event/'assets/js',js)
        conf=js/'config.js'
        sounds={'assets/sounds/'+p.name:uri(p) for p in (event/'assets/sounds').glob('*.mp3')}
        with conf.open('a') as f:
            print('const bank='+json.dumps(sounds)+';for(const s of Object.values(CONFIG.sounds))s.files=s.files.map(u=>bank[u]||u);',file=f)
        file=js/'app.js'
        base=file.read_text()
        file.write_text("""
import {CONFIG as cfg} from './config.js';
import {createLedger} from './state.js';
import {createSimWallet,createIntents} from './wallet.js';
import {createAudio} from './audio.js';
import {t,apply,getLocale} from './i18n.js';
const $=id=>document.getElementById(id), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={getItem:()=>null,setItem:()=>{}},audio=createAudio(cfg,store);
let wallet,roundId='trial',ask,saved=null,seq=0;
const round={score:137,counts:{wood:40,gold:10,rat:1}},turner={cancel(){}},view={clear(){}};
function say(id,key,vars){$(id).textContent=key?t(key,vars):''}
function show(name){for(const k of ['draw','result','lobby12'])$(k).hidden=k!==name;}
function toCoin(){show('lobby12')}function toSelect(){toCoin()}function balances(){}
"""+base[base.index('// --- result'):base.index('// Without a voice file')]+"""
apply();toCoin();
$('language12').value=getLocale();
$('language12').onchange=e=>{location.search='?lang='+e.target.value};
$('launch12').onclick=async()=>{
  $('launch12').disabled=true;audio.unlock();
  cfg.wallet.startCoins=1;
  const ledger=createLedger(store,cfg);
  ledger.insertCoin('test-coin');ledger.openRound(roundId);
  wallet=createSimWallet(ledger,cfg,{delay:140});ask=createIntents(wallet,()=>String(++seq),8000);
  await audio.ready;finish();$('launch12').disabled=false;
};
$('demoBack').onclick=()=>{if(!pending12&&!$('again').disabled)toCoin()};
$('demoBack').textContent=({zh:'重播',en:'Replay',ko:'다시 보기',th:'เล่นซ้ำ'})[getLocale()];
$('launch12').textContent=({zh:'播放結算與抽寶',en:'Play results & draw',ko:'결과 및 뽑기 보기',th:'ดูคะแนนและสุ่มรางวัล'})[getLocale()];
""")
        p=js/'i18n.js'
        src=p.read_text()
        p.write_text(src.replace("export const getLocale = () => zhOn() ? 'zh' : base;", "export const getLocale = () => ['en','ko','th'].includes(new URLSearchParams(location.search).get('lang')) ? base : 'zh';"))
        html=(event/'index.html').read_text()
        page="""<!doctype html><html lang="zh"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<link rel=icon href="data:,"><title>喵來神掌 · 12</title><style>
*{box-sizing:border-box}body{margin:0;background:#030918;color:white;font:16px system-ui,sans-serif}
[hidden]{display:none!important}main{position:relative;width:min(480px,100vw);margin:auto;height:max(560px,100dvh)}
#lobby12{display:grid;align-content:center;justify-items:center;gap:26px;height:100%;background:url(@art) top center/100% auto no-repeat,#061127;padding-top:32%}
#lobby12>*{max-width:76%}#lobby12 img{width:80%;filter:drop-shadow(0 5px 6px #030714)}
#language12,#demoBack{background:#071b3b;color:#ffe38d;border:1px solid #b89154;padding:10px;border-radius:9px;font-weight:bold;min-height:44px}
#demoBack{position:absolute;top:15%;right:1%;z-index:4}#lobby12:not([hidden])~#demoBack,main:has(#result:not([hidden])) #demoBack{display:none}
#lobby12:not([hidden])~#demoBack{display:none}
#prize{display:none}
</style></head><body><main><section id="lobby12"><img alt="Meow Fu Master" id="logo12">
<select id="language12" aria-label="Language"><option value="zh">繁中</option><option value="en">English</option><option value="ko">한국어</option><option value="th">ไทย</option></select><button id="launch12"></button></section>
<button id="demoBack"></button><div id="pops" hidden></div>
"""+html[html.index('<section id="draw"'):html.index('</main>')]+'</main>'
        page=page.replace('@art',uri(event/'source/images/meow_palm_SRC013_records/champion.webp'))
        logos={k:uri(event/('source/images/meow_palm_SRC012_logo/title.'+k+'.webp')) for k in ('zh','en','ko','th')}
        page=prepare(event,js,page,uri)
        with file.open('a') as f:print("\n$('logo12').src="+json.dumps(logos)+"[getLocale()];",file=f)
        code=subprocess.check_output(['esbuild',str(file),'--bundle','--minify'],text=True)
        dest.write_text(page+'<script>'+code.replace('</script','<\\/script')+'</script></body></html>')

if __name__=='__main__':demo(Path(sys.argv[1]).resolve())
