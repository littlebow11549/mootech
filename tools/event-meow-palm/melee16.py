"""Balance experiment for the disposable trial. Keep the production economy separate."""
def prepare(js):
    def patch(name, changes):
        p=js/(name+'.js')
        text=p.read_text()
        for old,new in changes:
            if text.count(old)!=1:
                raise ValueError(f'Review {name} near {old}')
            text=text.replace(old,new)
        p.write_text(text)

    with (js/'config.js').open('a') as f:
        f.write("""
CONFIG.strike.range=3.2;
Object.assign(CONFIG.mp,{wood:10,gold:20,comboCap:5});
CONFIG.bands.near.yaws=[-62,-37,-12,12,37,62];
CONFIG.phases.forEach((p,i)=>Object.assign(p,{
  max:[7,8,9,10,12][i],every:[.40,.36,.32,.28,.24][i],life:4.2
}));
""")
    patch('app',[
        ('cfg.bearing=bearing;', '''cfg.bearing=bearing;
cfg.distanceTo=t=>{
  const p=view.camera.position;
  return t.position?Math.hypot(t.position.x-p.x,t.position.z-p.z):Infinity;
};
function rangeHint(t){
  const label={zh:'再靠近',en:'Move closer',ko:'더 가까이',th:'ขยับเข้าใกล้'};
  const pop=document.createElement('span');
  pop.className='mp-pop is-gold';
  pop.style.cssText='left:50%;top:37%;white-space:nowrap;font-size:clamp(15px,4.5vw,22px)';
  pop.textContent=label[getLocale()]+' '+(Math.ceil((cfg.distanceTo(t)-cfg.strike.range)*10)/10).toFixed(1)+' m';
  $('pops').querySelector('[data-range]')?.remove();
  pop.dataset.range='1'; $('pops').append(pop);
  setTimeout(()=>pop.remove(),750);
}'''),
        ('view.strike(p.point, claim', '''const target=round.targets.find(t=>t.id===p.id);
  if(target&&!claim&&cfg.distanceTo(target)>cfg.strike.range)rangeHint(target);
  view.strike(p.point, claim'''),
        ('const gap=Math.min(1.25','const gap=Math.min(1.18'),
        ('if(gap>=1.25)', 'if(gap>=1.18)')])
    patch('state',[
        ('nextSpawn = 0.4','nextSpawn = 0.12'),
        ('const inView = free.filter', '''// Reuse a direction after walking away from its previous world anchor.
    const close=r.targets.filter(t=>!t.claimed&&cfg.distanceTo(t)<=cfg.strike.range&&Math.abs(cfg.bearing(t))<19);
    const slots=cfg.bands.near.yaws.filter(y=>Math.abs(y)<=12&&!close.some(t=>Math.abs(cfg.bearing(t)-y)<20));
    if(slots.length && close.length<2)free=slots.map(yaw=>({band:'near',yaw}));
    const inView = free.filter'''),
        ('target.claimed = true;\n      const at', '''if(cfg.distanceTo(target)>cfg.strike.range)return null;
      target.claimed = true;
      const at'''),
        ('nextSpawn = r.t + phase.every;', 'nextSpawn = r.t + (r.targets.length<3 ? .14 : phase.every);')])
