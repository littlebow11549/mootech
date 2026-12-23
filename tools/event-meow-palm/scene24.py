"""Bundle the architecture trial with the editable environment overlays. No production activation."""
from pathlib import Path
import json,re,base64,sys,subprocess,mimetypes,shutil,tempfile
root=Path(__file__).resolve().parents[2]
event=root/'event/20261223_meow_palm'
src=event/'source'
env=src/'3d/meow_palm_SRC024_courts'
prev=src/'3d/meow_palm_SRC023_environments'
courts31='--courts31' in sys.argv[2:]
stages29=courts31 or '--stages29' in sys.argv[2:]
fps28=stages29 or '--fps28' in sys.argv[2:]
gym27=fps28 or '--gym27' in sys.argv[2:]
strike25=gym27 or '--strike25' in sys.argv[2:]
out=Path(sys.argv[1]).resolve()
if root in out.parents or out.exists(): raise ValueError('Choose a fresh HTML file outside Git')
def uri(p):
    return 'data:'+(mimetypes.guess_type(p)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
def css(m):
    p=event/m[1]
    return '<style>'+re.sub(r'url\(["\x27]?([^)"\x27]+)["\x27]?\)',lambda n:'url("'+uri(p.parent/n[1])+'")',p.read_text())+'</style>'
page=re.sub('<link rel="preload".*?>','',(event/'index.html').read_text())
page=re.sub('<link rel="stylesheet" href="(.*?)">',css,page)
page=page.replace('</head>','<style>'+(env/'hud.css').read_text()+'</style></head>')
page=page.replace('<script src="../shared/records/pager.js"></script>','<script>'+(event/'../shared/records/pager.js').read_text()+'</script>')
with tempfile.TemporaryDirectory() as folder:
    js=Path(folder)/'js'
    shutil.copytree(event/'assets/js',js)
    def patch(name,*pairs):
        f=js/(name+'.js')
        s=f.read_text()
        for a,b in pairs:
            if s.count(a)!=1: raise ValueError((a,s.count(a)))
            s=s.replace(a,b)
        f.write_text(s)
    patch('app',("const batch = query.get('trial') === '1' ? cfg.trial.latest : query.get('trial');","const batch='28';" if fps28 else "const batch='15';"),('cfg.trial.hosts.includes(location.hostname)','true'),('stageAt = 0, round','stageAt = 1, round'),
        ('const p = view.pick(x, y), claim = p.id && round.strike(p.id, p.part, seat());',"""const p=view.pick(x,y), target=round.targets.find(t=>t.id===p.id);
  if(target && seenFrom(seat(),target).r>cfg.strike.range) {
    const node=document.createElement('span');node.dataset.range='1';node.className='mp-pop is-gold';
    node.style.cssText='top:38%;left:50%;font-size:18px;white-space:nowrap';
    node.textContent=({zh:'再靠近',en:'Move closer',ko:'더 가까이',th:'ขยับเข้าใกล้'})[getLocale()]+' '+(Math.ceil((seenFrom(seat(),target).r-cfg.strike.range)*10)/10).toFixed(1)+' m';
    $('pops').append(node);setTimeout(()=>node.remove(),720);return null;
  }
  const claim=p.id&&round.strike(p.id,p.part,seat());"""))
    patch('stages',("new URL('.', new URL(url, document.baseURI)).href","''"))
    patch('ambience',('if(!vertex&&!frag&&!falls)return;',"""const [v24,f24]=id==='gym'?light24(name,mat):finish23(id,name,mat);
    if(id==='gym'&&frag===gymFloor)frag='';
    vertex+=v24;frag+=f24;
    if(!vertex&&!frag&&!falls)return;"""))
    with (js/'ambience.js').open('a') as f:print((prev/'lighting.js').read_text(),(env/'light.js').read_text(),file=f)
    patch('scene',('const paw = turn > 0 ? paws[1] : paws[0]; turn = -turn; camera.updateMatrixWorld();','''camera.updateMatrixWorld();
    const side24 = camera.worldToLocal(point.clone()).x;
    const paw = (Math.abs(side24)<.05 ? turn : side24)>0 ? paws[1] : paws[0];turn=-paw.side;'''),
        ('if (own) root.add(own);','if(own){contour24(own);root.add(own);}'),
        ('export async function createScene',(env/'strike.js').read_text()+'\nexport async function createScene'),
        ('const at = x.g.position.clone();', '''const at=x.g.position.clone();
    if(!calm()&&!roundGhost24&&x.g.position.distanceTo(camera.position)<3.5){
      const shell=x.g.children[0].clone(true);shell.position.copy(at);shell.quaternion.copy(x.g.quaternion);shell.rotateZ(.196);shell.scale.copy(x.g.scale).multiplyScalar(1.09);scene.add(shell);roundGhost24={shell,t:0};
    }'''),('  function hit(target, kind)', '  let roundGhost24=null;function hit(target, kind)'),('    clock += dt;', '''    if(roundGhost24){const g=roundGhost24;g.t+=dt;if(g.t>.095){scene.remove(g.shell);roundGhost24=null;}else g.shell.scale.multiplyScalar(1.-dt*.74); }
    clock += dt;'''),('clear() { [...live.keys()]','clear() { if(roundGhost24){scene.remove(roundGhost24.shell);roundGhost24=null;} [...live.keys()]'),('camera.aspect = w / h; camera.updateProjectionMatrix();','camera.aspect = w / h; camera.setViewOffset(w,h,0,.154*h,w,h);camera.updateProjectionMatrix();'),
          ('side * 0.2, -0.17, -1.05','side * 0.275, -0.563, -1.02'),('side * 0.36, -0.86, -0.42','side * 0.675, -1.051, -0.43'),
          ('camera.add(root);','root.scale.setScalar(1.26);camera.add(root);'),
          ('sun.position.set(-4, 16, 2)','sun.position.set(9, 14, 3)'),
          ('local.multiplyScalar(1.5 / Math.max(1.5, -local.z))','local.multiplyScalar(.98 / Math.max(.98, -local.z))'))
    patch('scene',('x.spin * (impact ? 0.69 : 1)','x.spin * (impact ? .23 : 1)'),('Math.sin(x.age * 1.7 + id) * 0.06','Math.sin(x.age*1.7+id)*.118'),('new THREE.Vector3(side * 0.275, -0.563','new THREE.Vector3(side * 0.271, -0.569'))
    patch('impact',('export async function createImpact',(env/'contact.js').read_text()+'\nexport async function createImpact'),
          ('const span=diameter;', 'if(!beam)splinters24(c,r,t,gold); const span=diameter;'),
          ('const dist=r*(.19+', 'const dist=r*(.24+'),
('vec3(1.06,1.,.92)','vec3(1.32,1.23,1.18)'),('outgoingLight*=.58+.29*smoothstep(-.25,.32,h);','outgoingLight*=vec3(1.42,.89,.32)*(.44+.51*smoothstep(-.32,.37,h));'),
          ('(.11+.26*key+rim*.26)','(.024+.66*key+rim*.49)'),('vec3(1.,.87,.48)*glint*.31','vec3(1.,.82,.38)*glint*.55'),
          ('opacity:.56','opacity:.77'),('smoothstep(.04,1.,length(radial15))','smoothstep(.16,.82,length(radial15))'),
          ('    for(let i=0;i<3;i++){\n      const a=Math.pow', '''    if(p.x>.04&&p.x<.96&&r>16){
      c.save();c.globalCompositeOperation="source-over";c.translate(p.x*W,Math.max(H*.155,p.y*H-r*.75));c.rotate(-.18);
      const sz=Math.min(34,Math.max(17,r*.43));c.font="italic 1000 "+sz+"px system-ui";c.lineJoin="round";c.textAlign="center";
      const grad=c.createLinearGradient(0,-sz,0,0);grad.addColorStop(0,"#fffde2");grad.addColorStop(.57,"#fff347");grad.addColorStop(1,"#ff9302");
      c.shadowColor="#fa7d00";c.shadowBlur=8;c.strokeStyle="#411007";c.lineWidth=sz*.25;c.strokeText("×10",0,0);
      c.shadowBlur=0;c.fillStyle=grad;c.fillText("×10",0,0);c.restore();
    }
    for(let i=0;i<3;i++){
      const a=Math.pow'''))
    patch('state',('nextSpawn = 0.4','nextSpawn = .12'),('nextSpawn = r.t + phase.every;', 'nextSpawn=r.t+(r.targets.length<3?.14:phase.every);'),
          ('const inView = free.filter',"""const close=r.targets.filter(t=>!t.claimed).map(t=>seenFrom(at,t)).filter(s=>s.r<=(cfg.fps?3.2:cfg.strike.range)&&Math.abs(s.yaw)<19);
    const slots=[-12,12].filter(y=>!close.some(s=>Math.abs(s.yaw-y)<20));
    if(slots.length&&close.length<2)free=slots.map(yaw=>({band:'near',yaw}));
    const inView = free.filter"""))
    patch('i18n',("sessionStorage.getItem(ZH) === '1'","!new URLSearchParams(location.search).has('lang')"))
    sheets={k:uri(next((src/'images/meow_palm_SRC002_arcade/Arcade/art').glob('0?-'+k+'.png'))) for k in ['gym','street','forest']}
    patch('app',('function hud() {', '''const rails24='''+json.dumps(sheets)+''';
function hud() {
  const court=cfg.stages[stageAt].id;
  if($('hud').dataset.court!==court){
    $('hud').dataset.court=court;
    if(rails24[court].startsWith('data:')){const raw=atob(rails24[court].split(',')[1]);rails24[court]=URL.createObjectURL(new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))],{type:'image/png'}));}
    $('hud').style.setProperty('--rail','url("'+rails24[court]+'")');
    $('hud').querySelector('.mp-score small').textContent='SCORE';
  }
  $('score').toggleAttribute('data-long',round.score>=1000);
  $('combo').toggleAttribute('data-long',round.combo>=10);
'''))
    # Since 8a1fc7c the runtime slots use assets/ directly.
    pics={str(p.relative_to(event)):uri(p) for p in (event/'assets/images').rglob('*.webp')}
    legacy='CONFIG.trial[' in (js/'config.js').read_text() or "latest: '15'" in (js/'config.js').read_text()
    for d in list((src/'images').glob('*'))+list((src/'effects').glob('*')):
        if not legacy or not re.search(r'SRC0(08|09|12|13|14|15|16)_',d.name):continue
        for p in d.rglob('*'):
            if (p.suffix=='.webp' or (p.suffix=='.png' and p.parent.name=='png')) and 'review' not in p.parts:
                pics[str(p.relative_to(event))]=uri(p)
    patch('art',('i.src = src;', 'i.src = ('+json.dumps(pics)+')[src]||src;'))

    files={str(p.relative_to(event)):uri(p) for p in (event/'assets/sounds').glob('*.mp3')}
    if not legacy:
        page=page.replace('<body data-screen=', '<body data-trial="08" data-screen=')
        from gym27 import embed
        embed(src,js,uri,files,strike25)
        if stages29:
            gold,=[k for k in files if k.endswith('_gold.glb') and '/models/' in k]
            files[gold]=uri(src/'3d/meow_palm_SRC029_light/Crate_Gold.glb')
    for p in list((src/'3d/meow_palm_SRC018_impacts/fx').glob('*.webp'))+list((src/'3d/meow_palm_SRC018_impacts').glob('*.glb'))+list((src/'effects/meow_palm_SRC003_waves/Waves/art').glob('Paw_?.glb')):
        if not legacy:break
        replacement=src/'3d/meow_palm_SRC025_strike'/p.name
        files[str(p.relative_to(event))]=uri(replacement if strike25 and replacement.is_file() else p)
    with (js/'config.js').open('a') as f:
        print('const bank24='+json.dumps(files)+';',file=f)
        print("""CONFIG.wallet.startCoins=5;CONFIG.storageKey='mp-courts24';CONFIG.camera.fov=88;CONFIG.walk.pitch.start=-8;
CONFIG.strike.range=3.2;Object.assign(CONFIG.mp,{wood:10,gold:20,comboCap:5});
CONFIG.bands.near.yaws=[-62,-37,-12,12,37,62];
CONFIG.phases.forEach((p,i)=>Object.assign(p,{max:[7,8,9,10,12][i],every:[.4,.36,.32,.28,.24][i],life:4.2}));
for(const s of new Set(Object.values(CONFIG.sounds)))s.files=s.files.map(u=>bank24[u]||u);
for(const o of CONFIG.trial['15']?[CONFIG.trial['08'].props,CONFIG.trial['15'].props,CONFIG.trial['15'].impact]:[CONFIG.props,CONFIG.impact])for(const k in o)o[k]=bank24[o[k]]||o[k];""",file=f)
        for k in ('gym','street','forest'):
            model=(src/'3d/meow_palm_SRC031_courts' if courts31 else src/'3d/meow_palm_SRC029_light' if stages29 else env)/(k+'.glb')
            field='CONFIG.trial["14"].stages.'+k if legacy else 'CONFIG.stages.find(o=>o.id==="'+k+'").glb'
            print(field+'='+json.dumps(uri(model if model.exists() else prev/model.name))+';',file=f)
    if strike25:
        from strike25 import install
        install(src,js,patch,uri)
    if not legacy:
        from gym27 import integrate
        integrate(src,js,patch,gym27,strike25)
        if fps28:
            patch('config',("CONFIG.storageKey='mp-gym27'", "CONFIG.storageKey='mp-fps28'"))
    if stages29:
        from stages29 import install as light_stages
        light_stages(src,js,patch)
    if courts31:
        art31=src/'3d/meow_palm_SRC031_courts'
        maps={p.stem:uri(p) for p in sorted((art31/'maps').glob('*.jpg'))}
        patch('scene',('s.air = ambience(s.root, id);','s.air = await ambience(s.root, id);'))
        with (js/'ambience.js').open('a') as f:
            print((art31/'maps.js').read_text().replace('__DETAIL_MAPS_31__',json.dumps(maps)),file=f)
            print((src/'3d/meow_palm_SRC031_courts/finish.js').read_text(),file=f)
        patch('ambience',
              ('export function ambience(root,id){','export async function ambience(root,id){const maps=await surfaces31(root,id);'),
              ('s.uniforms.time14=time;',"""s.uniforms.time14=time;
      if(surface){s.uniforms.surface31={value:surface};s.fragmentShader='uniform sampler2D surface31;\\n'+s.fragmentShader;}"""),
              ('if(!vertex&&!frag&&!falls)return;', """const [v31,f31]=finish31(id,name,mat);
    vertex+=v31;
    const [surface,relief]=relief31(id,name,mat,maps);
    frag+=f31+relief;
    if(!vertex&&!frag&&!falls)return;"""))
    code=subprocess.check_output(['esbuild',str(js/'app.js'),'--bundle','--format=esm','--minify','--legal-comments=inline'],text=True)
    page=page.replace('<script type="module" src="assets/js/app.js"></script>', '<script type="module">'+code.replace('</script','<\\/script')+'</script>')
    out.write_text(page+'\n<!-- '+(js/'vendor/THREE-LICENSE.txt').read_text()+' -->')
