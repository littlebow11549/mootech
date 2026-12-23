"""Collection demo, installed on disposable copies of the simulated wallet only."""
from pathlib import Path
import base64,json,mimetypes,shutil,sys,subprocess,tempfile

def patch(file,edits):
    s=file.read_text()
    for a,b in edits:
        if s.count(a)!=1:raise ValueError('Review SRC016 mount near '+a)
        s=s.replace(a,b)
    file.write_text(s)

def install(event,js,uri):
    src=event/'source/effects/meow_palm_SRC016_vault'
    controls=event/'source/images/meow_palm_SRC008_controls/png'
    art=event/'source/images/meow_palm_SRC009_arcade/webp'
    css=(src/'vault.css').read_text()
    for key,path in {'shelf':src/'cabinet.webp','chip':controls/'chip.png','red':controls/'button.png','quiet':controls/'button-quiet.png','arena':src.parent/'meow_palm_SRC015_reveal/arena.webp','deck':art/'deck.webp'}.items():
        css=css.replace('@'+key,uri(path))
    images={k:uri(src/(k+'.webp')) for k in ('glove','belt')}
    images.update({k:uri(art/('badge-'+k+'.webp')) for k in ('gold','silver','bronze')})
    for n in ['show13.js','vault.js']:shutil.copy(src/n,js/n)
    with (js/'config.js').open('a') as f:f.write('\nCONFIG.vaultDemo={glove:1,belt:3};\n')
    patch(js/'state.js',[
      ('badges: s.badges.map','claims: [...(s.claims||[])], badges: s.badges.map'),
      ('    resetForTest(coins)',"""
    claim(id, product) {
      const done=find('claim',id);
      if(done)return {ok:true,replay:true,...done};
      const cost=cfg.vaultDemo[product];
      if(!Number.isInteger(cost)||cost<1||s.claims?.includes(product))return {ok:false,reason:'used'};
      const spent=[];
      for(const tier of ['gold','silver','bronze']){
        const items=s.badges.filter(b=>b.state==='kept'&&b.tier===tier).slice(0,cost);
        if(items.length!==cost)return {ok:false,reason:'missing'};
        spent.push(...items.map(b=>b.id));
      }
      s.badges=s.badges.filter(b=>!spent.includes(b.id));
      (s.claims??=[]).push(product);
      return {ok:true,...write('claim',id,{product,spent})};
    },
    resetForTest(coins)""")])
    patch(js/'wallet.js',[('    redeem: call(', '    claim: call((id, product)=>ledger.claim(id,product)),\n    redeem: call(')])
    return css,"import {makeVault} from './vault.js';\nconst vaultImages="+json.dumps(images)+";\n"

def prepare(event,js,page,uri):
    css,imports=install(event,js,uri)
    f=js/'app.js'
    patch(f,[
      ('const openCoins11=',"""const vault=makeVault({images:vaultImages,cfg,wallet,ask,audio,locale:getLocale,balances});
const openCoins11="""),
      ("function openCollection11(){ $('shop').hidden = false; say('shopNotice'); packs(); $('shopClose').focus(); }","function openCollection11(){if(!starting)vault.open()}"),
      ("document.getElementById('store11').open","vault.active || document.getElementById('store11').open"),
      ("if(pending12)return;pending12=true;", """if(pending12)return;
  if(badge){
    vault.direct(prize,r=>{
      prize.settled=true;drawView();say('drawNotice',r.ok?'draw.converted':'draw.used',r);
    });
    return;
  }
  pending12=true;"""),
      ("say('drawNotice', 'draw.kept'); audio.play('tap');","say('drawNotice', 'draw.kept'); audio.play('tap');vault.open(prize.result);")
    ])
    f.write_text(imports+f.read_text())
    return page.replace('</head>','<style>'+css+'</style></head>')

if __name__=='__main__':
    dest=Path(sys.argv[1]).resolve()
    repo=Path(__file__).resolve().parents[2]
    if dest.exists() or repo in dest.parents:sys.exit('Use a new file outside the repository.')
    event=repo/'event/20261223_meow_palm'
    def uri(p):
        return 'data:'+mimetypes.guess_type(p)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
    with tempfile.TemporaryDirectory() as tmp:
        js=Path(tmp)
        for n in ['config.js','wallet.js','state.js','audio.js']:shutil.copy(event/'assets/js'/n,js/n)
        css,imports=install(event,js,uri)
        sounds={'assets/sounds/'+p.name:uri(p) for p in (event/'assets/sounds').glob('*.mp3') if p.name.split('_SFX')[1][:3] in ['001','002','004','008','015']}
        (js/'preview.js').write_text(imports+"const bank="+json.dumps(sounds)+";"+"""
import {CONFIG as cfg} from './config.js';
import {createLedger} from './state.js';
import {createSimWallet,createIntents} from './wallet.js';
import {createAudio} from './audio.js';
for(const s of Object.values(cfg.sounds))s.files=s.files.map(f=>bank[f]).filter(Boolean);
const store={getItem:()=>null,setItem(){}}, audio=createAudio(cfg,store), $=id=>document.getElementById(id);
let demo;
function reset(){
  $('vault13')?.remove();
  const ledger=createLedger(store,cfg),n=Number($('seed13').value),sim={once:true,fail:$('fail13').value};
  if(n){
    ledger.resetForTest(1);ledger.insertCoin('c');ledger.openRound('r');ledger.settle('r',40*n);
    for(let i=0;i<4*n;i++)ledger.draw('b'+i)
  }
  const wallet=createSimWallet(ledger,cfg,sim);let seq=0;
  const ask=createIntents(wallet,()=>String(++seq),8000);
  demo=makeVault({images:vaultImages,wallet,cfg,ask,audio,locale:()=>$('lang13').value,balances(){},exit(){$('resume13').hidden=false}});
  demo.open();
}
$('start13').onclick=()=>{audio.unlock();reset()};
$('resume13').onclick=()=>demo.open();
reset();
""")
        code=subprocess.check_output(['esbuild',str(js/'preview.js'),'--bundle','--minify'],text=True)
        dest.write_text("""<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<link rel=icon href=data:,><title>喵來神掌 · 13</title><style>
body{background:#040c20;color:white;margin:0;font:16px system-ui}
main{margin:8vh auto;padding:20px;max-width:380px}
main button,main select{box-sizing:border-box;width:100%;padding:12px;margin:8px 0;background:#142446;color:white;border:1px solid #b49161;border-radius:8px;font:inherit}
main #start13{background:#b4170f}
"""+css+"""</style><body><main><h2>喵來神掌 · 收藏櫃試看</h2>
<select id=lang13 aria-label="語言"><option value=zh>繁體中文</option><option value=en>English</option><option value=ko>한국어</option><option value=th>ไทย</option></select>
<select id=seed13 aria-label="預設庫存"><option value=3>金銀銅各三枚</option><option value=1>金銀銅各一枚</option><option value=0>空收藏</option></select>
<select id=fail13 aria-label="模擬情境"><option value="">正常兌換</option><option value=refused>首次請求未送達</option><option value=lost>首次回覆遺失</option></select>
<button id=start13>重新試看</button><button id=resume13 hidden>繼續試看</button>
<p>重新試看會重設庫存。獎品與門檻為示例，所有操作僅在本頁模擬。</p></main>
<script>"""+code.replace('</script','<\\/script')+'</script></body></html>')
