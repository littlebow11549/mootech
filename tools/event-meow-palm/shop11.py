"""Bundle SRC014 only in the optional local shop previews."""
from pathlib import Path
import base64,json,mimetypes,subprocess,sys,shutil,tempfile

def install(event,js,uri):
    root=event/'source/images'
    src=root/'meow_palm_SRC014_shop'
    controls=root/'meow_palm_SRC008_controls/png'
    art=root/'meow_palm_SRC009_arcade/webp'
    css=(src/'store.css').read_text()
    for key,path in {'counter':src/'counter.webp','button':controls/'button.png','quiet':controls/'button-quiet.png','deck':art/'deck.webp'}.items():
        css=css.replace('@'+key,uri(path))
    images={p.stem:uri(p) for p in src.glob('p*.webp')}
    images['coin']=uri(art/'coin.webp')
    shutil.copy(src/'store.js',js/'store11.js')
    return css,"import {store11} from './store11.js';\nconst images="+json.dumps(images)+";\n"

def prepare(event,js,page,uri):
    css,header=install(event,js,uri)
    file=js/'app.js'
    app=file.read_text()
    edits={
        "function openShop() { if (starting) return;":"""
const openCoins11=store11({cfg,wallet,ask,balances,locale:getLocale,collection:openCollection11,images});
function openShop(){if(!starting)(fromHub?openCollection11:openCoins11)();}
function openCollection11(){""",
        "$('shopBuy').hidden = fromHub; $('shopTitle').textContent = t(fromHub ? 'badges.title' : 'shop.title');":"$('shopBuy').hidden = true; $('shopTitle').textContent = t('badges.title');",
        "if (manual || !view || document.hidden || lost) return;":"if (manual || !view || document.hidden || lost || document.getElementById('store11').open) return;"
    }
    for old,new in edits.items():
        if old not in app: raise ValueError('Review store mount: '+old)
        app=app.replace(old,new)
    file.write_text(header+app)
    return page.replace('</head>','<style>'+css+'</style></head>')

if __name__=='__main__':
    repo=Path(__file__).resolve().parents[2]
    event=repo/'event/20261223_meow_palm'
    dest=Path(sys.argv[1]).resolve()
    if repo in dest.parents or dest.exists(): sys.exit('Use a new file outside the repository.')
    def uri(p):
        return 'data:'+mimetypes.guess_type(p)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
    with tempfile.TemporaryDirectory() as folder:
        js=Path(folder)
        for n in ('config.js','state.js','wallet.js'):
            shutil.copy(event/'assets/js'/n,js/n)
        css,header=install(event,js,uri)
        (js/'demo.js').write_text(header+"""
import {CONFIG as cfg} from './config.js';
import {createLedger} from './state.js';
import {createSimWallet,createIntents} from './wallet.js';
const language=document.querySelector('select'),scenario=document.querySelector('#scenario');
function start(){
  document.querySelector('#store11')?.remove();
  document.documentElement.lang=language.value;
  const sim={once:true,fail:scenario.value},ledger=createLedger(new Map(),cfg);
  const wallet=createSimWallet(ledger,cfg,sim);
  let id=0;
  if(scenario.value==="declined"){
    const buy=wallet.buy;
    wallet.buy=async(...args)=>{wallet.buy=buy;return {ok:false,reason:"declined"};};
  }
  const ask=createIntents(wallet,()=>String(++id),cfg.wallet.timeoutMs);
  store11({cfg,wallet,ask,balances:()=>{},locale:()=>language.value,images,preview:()=>document.querySelector('button').focus()})();
}
document.querySelector('button').onclick=start;
start();
""")
        code=subprocess.check_output(['esbuild',str(js/'demo.js'),'--bundle','--minify'],text=True)
        dest.write_text("""<!doctype html><html lang="zh"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<link rel="icon" href="data:,"><title>喵來神掌 · 商城試看</title><style>
body{background:#08152d;color:white;font:16px system-ui;margin:0}
main{max-width:370px;margin:15vh auto;padding:20px}main>*{display:block;width:100%;margin:12px 0}
main button,select{font:inherit;border-radius:8px;padding:12px;background:#1c355a;color:white;border:1px solid #6587a9}
main button{background:#ab221c}
"""+css+"""</style><body><main><h2>喵來神掌 · 商城試看</h2>
<select aria-label="語言"><option value="zh">繁體中文</option><option value="en">English</option><option value="ko">한국어</option><option value="th">ไทย</option></select>
<select id="scenario" aria-label="測試情境"><option value="">正常入帳</option><option value="declined">首次交易被拒絕</option><option value="refused">首次未送達</option><option value="lost">已入帳但未收到回覆</option></select>
<button>重新試看</button><p>每次重開從 0 枚開始。全程模擬，不會扣款。</p></main>
<script>"""+code+'</script></body></html>')
