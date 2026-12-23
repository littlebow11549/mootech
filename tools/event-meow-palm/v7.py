"""Build the V7 candidate from the architecture checkout, without enabling production assets."""
import json,base64,sys,re,mimetypes,shutil,subprocess,tempfile
from pathlib import Path
root=Path(__file__).resolve().parents[2]
event=root/'event/20261223_meow_palm'
# V7 and SRC023 predate the architecture's integrated batch 15. Avoid applying its effects twice.
snapshot=tempfile.TemporaryDirectory()
base='dece82bcf73106dba20455fcfac740972f41da86'
relative=event.relative_to(root)
archive=subprocess.check_output(['git','archive',base,str(relative/'index.html'),
                                str(relative/'assets'),'event/shared'],cwd=root)
subprocess.run(['tar','-xf','-','-C',snapshot.name],input=archive,check=True)
snapshot_event=Path(snapshot.name)/relative
(snapshot_event/'source').symlink_to(event/'source',target_is_directory=True)
event=snapshot_event
src=event/'source'
v7=src/'3d/meow_palm_SRC021_v7_trial'
out=Path(sys.argv[1]).resolve()
if root in out.parents or out.exists():raise ValueError('Use a new file outside the checkout')
def uri(p):
    return 'data:'+(mimetypes.guess_type(p)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
def css(m):
    f=event/m[1]
    return '<style>'+re.sub(r'url\(["\x27]?([^)"\x27]+)["\x27]?\)',lambda n:'url("'+uri(f.parent/n[1])+'")',f.read_text())+'</style>'
page=(event/'index.html').read_text()
page=re.sub('<link rel="preload".*?>','',page)
page=re.sub('<link rel="stylesheet" href="(.*?)">',css,page)
page=page.replace('<script src="../shared/records/pager.js"></script>','<script>'+(event/'../shared/records/pager.js').read_text()+'</script>')
panel=(v7/'panel.html').read_text().replace('GYM',uri(src/'images/meow_palm_SRC009_arcade/cards/gym.webp')).replace('LOGO',uri(src/'images/meow_palm_SRC012_logo/title.zh.webp'))
page=page.replace('</main>',panel+'</main>')
with tempfile.TemporaryDirectory() as tmp:
    js=Path(tmp)/'js'
    shutil.copytree(event/'assets/js',js)
    def edit(name,*pairs):
        p=js/(name+'.js')
        s=p.read_text()
        for a,b in pairs:
            if s.count(a)!=1:raise ValueError((name,a,s.count(a)))
            s=s.replace(a,b)
        p.write_text(s)
    shutil.copy(v7/'rig.js',js/'character.js')
    shutil.copy(v7/'view.js',js/'portrait.js')
    models={k:src/('3d/meow_palm_SRC017_arenas/'+k+'.glb') for k in ['street','gym','forest']}
    models.update({k:src/('effects/meow_palm_SRC003_waves/Waves/art/Paw_'+k[-1]+'.glb') for k in ['pawL','pawR']})
    edit('scene',('const n = calm() ? 4 : 14;', 'const n = reduced ? 4 : 14;'))
    import impact15,skills16
    impact15.prepare(event,js,models,uri)
    skills16.prepare(event,js)
    if '--scene23' in sys.argv:
        env=src/'3d/meow_palm_SRC023_environments'
        models.update({k:env/(k+'.glb') for k in ('gym','street','forest')})
        ambience=(src/'3d/meow_palm_SRC017_arenas/ambience.js').read_text()
        hook='if(!vertex&&!frag&&!falls)return;'
        assert ambience.count(hook)==1
        ambience=ambience.replace(hook,'const [v23,f23]=finish23(id,name,mat);vertex+=v23;frag+=f23;'+hook)
        edit('scene',('export async function createScene',(env/'lighting.js').read_text()+'\n'+ambience+'\nexport async function createScene'),
             ('side * 0.2, -0.17, -1.05','side * 0.278, -0.375, -1.05'),
             ('s.root.visible = false;', 's.envClock=ambience14(s.root,id);s.root.visible = false;'),
             ('clock += dt; yaw = angle;', 'if(stage&&!frozen&&!calm())stage.envClock.value+=dt;clock += dt; yaw = angle;'))

    edit('scene',('const css =','let reduced=calm();const css ='),('clock += dt; yaw = angle;', 'reduced=calm();clock += dt; yaw = angle;'),
         ('h.target.position||anchorPos(h.target.band,h.target.yaw)','spot(h.target)'),
         ('const release=a.config.launch','const release=.16'),
         ('const t=a.t;',"const t=a.id==='wave'?Math.max(0,a.t-17/30+.16):a.t;"),
         ('limits16,t=a.t,mid=',"limits16,t=a.id==='wave'?Math.max(0,a.t-17/30+.16):a.t,mid="),
         ('const swing=p.side>0?',"const swing=p.side===(character.pose.name==='Palm_L'?-1:1)?"),
         ('screen(paws[1].root',"screen(paws[character.pose.name==='Palm_L'?0:1].root"))
    edit('stages',("new URL('.', new URL(url, document.baseURI)).href","''"))
    edit('app',("const batch = query.get('trial') === '1' ? cfg.trial.latest : query.get('trial');","import {preview} from './portrait.js';let portrait;const batch='11';"),
        ('cfg.trial.hosts.includes(location.hostname)','true'),
        ("if (view) view.character.say(LINE);","portrait?.reveal();"),
        ('const picture = gone =>','portrait=preview(view.character,getLocale(),audio);const picture = gone =>'),
        ('view.cast(id, r.band, r.hits);',"if(id==='wave')portrait.wave();view.cast(id, r.band, r.hits);"),
        ('view.update(dt, angle, frozen);','portrait.step(dt);view.update(dt, angle, frozen);'),
        ('cfg, ledger, wallet, sim, menu,','get portrait(){return portrait;},cfg, ledger, wallet, sim, menu,'),
        ('view.strike(p.point, claim',"""const target=round.targets.find(t=>t.id===p.id);
  if(target&&!claim&&seenFrom(seat(),target).r>cfg.strike.range){
    const pop=document.createElement('span');pop.className='mp-pop is-gold';
    pop.style.cssText='left:50%;top:37%;font-size:19px;white-space:nowrap';
    pop.textContent=({zh:'再靠近',en:'Move closer',ko:'더 가까이',th:'ขยับเข้าใกล้'})[getLocale()]+' '+(Math.ceil((seenFrom(seat(),target).r-cfg.strike.range)*10)/10).toFixed(1)+' m';
    $('pops').querySelector('[data-range]')?.remove();pop.dataset.range='1';$('pops').append(pop);setTimeout(()=>pop.remove(),750);
  }
  view.strike(p.point, claim"""))
    edit('state', ('nextSpawn = 0.4','nextSpawn = .12'),('nextSpawn = r.t + phase.every;', 'nextSpawn=r.t+(r.targets.length<3?.14:phase.every);'),
         ('target.claimed = true;\n      const at','if(seenFrom(viewer(view),locate(target,cfg)).r>cfg.strike.range)return null;target.claimed = true;\n      const at'),
         ('const inView = free.filter',"""const close=r.targets.filter(t=>!t.claimed).map(t=>seenFrom(at,t)).filter(s=>s.r<=cfg.strike.range&&Math.abs(s.yaw)<19);
    const slots=[-12,12].filter(y=>!close.some(s=>Math.abs(s.yaw-y)<20));
    if(slots.length&&close.length<2)free=slots.map(yaw=>({band:'near',yaw}));
    const inView = free.filter"""))
    edit('i18n',("sessionStorage.getItem(ZH) === '1'","!new URLSearchParams(location.search).has('lang')"))
    images={str(p.relative_to(event)):uri(p) for p in (src/'images').glob('*/*') if p.is_file() and p.suffix=='.webp' and re.search('SRC0(08|12|13|14)_',str(p))}
    for folder in ['008_controls/png','009_arcade/webp','009_arcade/cards','009_arcade/sound']:
        for p in (src/('images/meow_palm_SRC'+folder)).glob('*'):
            if p.suffix in ['.png','.webp']:images[str(p.relative_to(event))]=uri(p)
    edit('art',('i.src = src;', 'i.src = ('+json.dumps(images)+')[src]||src;'))
    with (js/'config.js').open('a') as f:
        print("""CONFIG.wallet.startCoins=5;CONFIG.storageKey='mp-v7-candidate';
CONFIG.stages[1].walk={bound:4.35,crates:4.78};
CONFIG.strike.range=3.2;Object.assign(CONFIG.mp,{wood:10,gold:20,comboCap:5});
CONFIG.bands.near.yaws=[-62,-37,-12,12,37,62];
CONFIG.phases.forEach((p,i)=>Object.assign(p,{max:[7,8,9,10,12][i],every:[.4,.36,.32,.28,.24][i],life:4.2}));
Object.assign(CONFIG.skills[0],{launch:17/30,impact:17/30,freeze:1.14});
""",file=f)
        if '--scene23' in sys.argv:print("CONFIG.storageKey='mp-env23';CONFIG.camera.fov=88;CONFIG.walk.pitch.start=-12;",file=f)
        print('CONFIG.character.glb="'+uri(next((src/'3d/meow_palm_SRC020_miao_mp01').glob('*.glb')))+'";CONFIG.character.voice="'+uri(v7/'call.mp3')+'";',file=f)
        for k,p in models.items():
            field=f"CONFIG.stages.find(s=>s.id==='{k}').glb" if k in ('gym','street','forest') else 'CONFIG.props.'+k
            print(field+'='+json.dumps(uri(p))+';',file=f)
        sounds={'assets/sounds/'+p.name:uri(p) for p in (event/'assets/sounds').glob('*.mp3')}
        print('const bank='+json.dumps(sounds)+';for(const s of new Set(Object.values(CONFIG.sounds)))s.files=s.files.map(u=>bank[u]||u);',file=f)
    code=subprocess.check_output(['esbuild',str(js/'app.js'),'--bundle','--format=esm','--minify','--legal-comments=inline'],text=True)
    page=page.replace('<script type="module" src="assets/js/app.js"></script>', '<script type="module">'+code.replace('</script','<\\/script')+'</script>')
    out.write_text(page+'\n<!-- '+(js/'vendor/THREE-LICENSE.txt').read_text()+' -->')
