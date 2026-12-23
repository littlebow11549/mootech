"""Assemble a separate local art trial. No writes to the event or its runtime config."""
from pathlib import Path
from tempfile import TemporaryDirectory
import base64, json, mimetypes, re, shutil, subprocess, sys

repo = Path(__file__).resolve().parents[2]
event = repo / 'event/20261223_meow_palm'
old = event / 'source/images/meow_palm_SRC008_controls'
new = event / 'source/images/meow_palm_SRC009_arcade'
batch, dest = sys.argv[1:]
dest = Path(dest).resolve()
if batch not in ('07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '16b') or repo in dest.parents or dest.exists():
    sys.exit('Use 07, 08, 09, 10, 11, 12, 13, 14, 15, 16 or 16b and an unused HTML filename outside the repository.')

def uri(p):
    return 'data:' + mimetypes.guess_type(p)[0] + ';base64,' + base64.b64encode(p.read_bytes()).decode()

def css(file):
    def embed(m):
        return 'url("' + uri(file.parent / m[1]) + '")'
    return re.sub(r'url\(["\x27]?([^)"\x27]+)["\x27]?\)', embed, file.read_text())

slots = {p.stem:p for p in (old/'png').glob('*.png')}
slots.update({'keyart':old/'keyart.webp', 'title.ko':slots['title.en'], 'title.th':slots['title.en']})
if batch in ('08','09','10','11','12','13','14','15','16','16b'):
    slots = {k:event/v for k,v in json.loads((new/'slots.json').read_text()).items()}
targets = event/'source/3d/meow_palm_SRC005_targets/models'
waves = event/'source/effects/meow_palm_SRC003_waves/Waves/art'
models = dict(gym=event/'source/3d/meow_palm_SRC004_gym/models/Gym.glb', wood=targets/'Crate_Wood.glb',
              gold=targets/'Crate_Gold.glb', rat=targets/'Mouse_Peek.glb', pawL=waves/'Paw_L.glb', pawR=waves/'Paw_R.glb')
fit = event/'source/3d/meow_palm_SRC010_fit'
models.update(gym=fit/'Gym.glb', rat=fit/'Mouse_Peek.glb')
page = (event/'index.html').read_text()
page = re.sub(r'<link rel="stylesheet" href="(.*?)">', lambda m:'<style>'+css(event/m[1])+'</style>',page)
if batch in ('08','09','10','11','12','13','14','15','16','16b'):
    page = page.replace('</head>', '<style>'+css(new/'preview.css')+'</style></head>')
with TemporaryDirectory() as folder:
    js = Path(folder)/'js'
    shutil.copytree(event/'assets/js',js)
    if batch in ('09','10','11','12','13','14','15','16','16b'):
        from arena09 import prepare
        page = prepare(event, js, page, models, slots)
    if batch in ('10','11','12','13','14','15','16','16b'):
        import records10
        page = records10.prepare(event, js, page, uri)
    if batch in ('11','12','13','14','15','16','16b'):
        import shop11
        page = shop11.prepare(event, js, page, uri)
    if batch in ('12','13','14','15','16','16b'):
        import reveal12
        page = reveal12.prepare(event, js, page, uri)
    if batch in ('13','14','15','16','16b'):
        import vault13
        page = vault13.prepare(event, js, page, uri)
    if batch in ('14','15','16','16b'):
        import arena14
        arena14.prepare(event, js, models)
    if batch in ('15','16','16b'):
        import impact15
        impact15.prepare(event, js, models, uri)
    if batch in ('16','16b'):
        import skills16
        skills16.prepare(event, js)
    if batch == '16b':
        import melee16
        melee16.prepare(js)
    conf = js/'config.js'
    with conf.open('a') as f:
        print("\nCONFIG.storageKey='mp-art-trial-"+batch+"'; CONFIG.wallet.startCoins=5;",file=f)
        for key,p in slots.items():
            k,_,lang = key.partition('.')
            field = "CONFIG.art["+json.dumps(k)+"].file" + ('.'+lang if lang else '')
            print(field+'='+json.dumps(uri(p))+';',file=f)
        for k,p in models.items():
            field = f"CONFIG.stages.find(s=>s.id==='{k}').glb" if k in ('gym','street','forest') else 'CONFIG.props.'+k
            print(field+'='+json.dumps(uri(p))+';',file=f)
        sounds = {'assets/sounds/'+p.name:uri(p) for p in (event/'assets/sounds').glob('*.mp3')}
        print('const bank='+json.dumps(sounds)+'; for(const s of Object.values(CONFIG.sounds))s.files=s.files.map(u=>bank[u]||u);',file=f)
    # GLBs are self-contained. Data URLs cannot resolve a relative resource folder.
    p=js/'stages.js'
    p.write_text(p.read_text().replace("new URL('.', new URL(url, document.baseURI)).href", "''"))
    p=js/'i18n.js'
    i18n=p.read_text().replace("ZH = 'event-zh-preview'", "ZH = 'mp-local-preview-zh'").replace("sessionStorage.getItem(ZH) === '1'", "sessionStorage.getItem(ZH) !== '0' && !new URLSearchParams(location.search).has('lang')").replace('sessionStorage.removeItem(ZH)',"sessionStorage.setItem(ZH,'0')")
    if batch in ('08','09','10','11','12','13','14','15','16','16b'):
        i18n+='\nObject.assign(TEXT,'+(new/'hints.json').read_text()+');'
    p.write_text(i18n)
    if batch=="08":
        # Only replace the carousel preview, never the playable stages.
        p=js/'app.js'
        cards={k:uri(new/'cards'/(k+'.webp')) for k in ('street','gym','forest')}
        p.write_text(p.read_text().replace('view.snapshot(cfg.stages[i].id, big);',
            'const cover=new Image();cover.src='+json.dumps(cards)+"[cfg.stages[i].id];await cover.decode();big.getContext('2d').drawImage(cover,0,0,big.width,big.height);"))
    code=subprocess.check_output(['esbuild',str(js/'app.js'),'--bundle','--format=esm','--minify','--legal-comments=inline'],text=True)
    page=page.replace('<script type="module" src="assets/js/app.js"></script>', '<script type="module">'+code.replace('</script','<\\/script')+'</script>')
    page+='\n<!-- '+(js/'vendor/THREE-LICENSE.txt').read_text()+' -->'
    dest.write_text(page)
    print(batch,len(slots),len(models),dest)
