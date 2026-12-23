"""Override models and walk envelope in the disposable 14 trial only."""
def prepare(event, js, models):
    src = event/'source/3d/meow_palm_SRC017_arenas'
    for k in ('gym','street','forest'):
        models[k] = src/(k+'.glb')
    def patch(module, pairs):
        target = js/(module+'.js')
        text = target.read_text()
        for old,new in pairs:
            if text.count(old)!=1:
                raise ValueError(f'Review {module} near {old}')
            text = text.replace(old,new)
        target.write_text(text)
    patch('app', [
        ("$('tour').hidden=cfg.stages[stageAt].id==='gym'", "$('tour').hidden=false"),
        ("cfg.drag.walk=id!=='gym';","cfg.drag.walk=true;"),
        ("bounds09=id==='street'?8.9:9.4;", "bounds09=id==='gym'?[7.65,8.85,4.72]:id==='street'?[8.9,8.9,8.9]:[9.4,9.4,9.4];"),
        ('const clamp=n=>Math.max(-bounds09,Math.min(bounds09,n));', 'const [w,north,south]=bounds09, clamp=n=>Math.max(-w,Math.min(w,n));'),
        ('const nz=clamp(p.z+(x*Math.sin(a)-f*Math.cos(a))*distance);','const nz=Math.max(-north,Math.min(south,p.z+(x*Math.sin(a)-f*Math.cos(a))*distance));'),
        ('const free=(x,z)=>screen', 'const free=(x,z)=>!blocked14(x,z,.89)&&(screen'),
        ('z)<.87);','z)<.87));'),
        ('cfg.bearing=bearing;', '''function blocked14(x,z,r){
  if(bounds09[0]!==7.65)return false;
  x=Math.abs(x);
  return Math.hypot(x-3.025,z+11.19)<r || Math.hypot(x-6.22,z+9.16)<r ||
    Math.hypot(x-8.81,z+6.01)<r || (x>6.3 && z< -8.5);
}
cfg.bearing=bearing;'''),
        ('const reach=(v,d)=>Math.abs(d)<1e-6?Infinity:(Math.sign(d)*9.65-v)/d;', '''const reach=(v,d,lo,hi)=>Math.abs(d)<1e-6?Infinity:((d<0?lo:hi)-v)/d;
    const gym=bounds09[0]===7.65;'''),
        ('reach(p.x,dx),reach(p.z,dz)','reach(p.x,dx,gym?-8.1:-9.65,gym?8.1:9.65),reach(p.z,dz,gym?-9.73:-9.65,gym?4.84:9.65)'),
        ('const gap=Math.min(1.25','if(blocked14(x,z,1.08))continue;\n    const gap=Math.min(1.25')])
    patch('scene',[
        ('export async function createScene', (src/'ambience.js').read_text()+'\nexport async function createScene'),
        ('s.root.visible = false;', 's.light14=ambience14(s.root,id);s.root.visible = false;'),
        ('clock += dt; yaw = angle;', 'if(stage && !reduced && !frozen)stage.light14.value+=dt;clock += dt; yaw = angle;')])
