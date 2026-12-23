const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const path=resolve(process.argv[2]);
async function check(browser,stage){
  const p=await browser.newPage({viewport:{width:360,height:640},reducedMotion:'no-preference'});
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e).slice(0,200)));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-260))});
  await p.route('http://localhost:3916/**',route=>route.fulfill({path,contentType:'text/html'}));
  p.setDefaultTimeout(90000);
  await p.goto('http://localhost:3916/?dev=1');
  await p.waitForFunction(()=>window.MeowPalm?.view);
  await p.locator('#coin').click();
  await p.waitForFunction(()=>MeowPalm.screen==='select');
  await p.evaluate(stage=>{
    const m=MeowPalm;
    m.manual(true);m.choose(stage%3);m.seed(316);
    m.audio.set(false);
    if(stage===3)m.cfg.phases[0].max=0;
  },stage);
  await p.locator('#start').click();
  await p.waitForFunction(()=>MeowPalm.screen==='play');
  if(stage===3){
    await p.evaluate(()=>{
      const {view:v,round:r}=MeowPalm;
      const t={id:901,kind:'wood',band:'mid',yaw:0,born:0,dies:5,claimed:false};
      r.targets.push(t);v.spawn(t);
      MeowPalm.step(.35);
    });
    await p.keyboard.down('w');
    const walk=await p.evaluate(()=>{
      const m=MeowPalm,t=m.round.targets[0];
      const tap=()=>{
        const {x,y}=m.view.project(t.position);
        const hit=m.hitAt(x,y);
        return [m.cfg.distanceTo(t),hit.id,hit.claimed];
      };
      m.step(.5);
      const far=tap(),hint=document.querySelector('[data-range]')?.textContent;
      m.step(.2);
      const near=tap();
      m.step(.15);
      return {far,hint,near,mp:m.round.mp,score:m.round.score};
    });
    await p.keyboard.up('w');
    console.log(walk);
    assert.ok(walk.far[0]>3.2&&walk.far[1]===901&&!walk.far[2]&&walk.hint);
    assert.ok(walk.near[0]<=3.2&&walk.near[1]===901&&walk.near[2]);
    assert.equal(walk.mp,10);assert.equal(walk.score,1);
    assert.deepEqual(errors,[]);
    await p.close();
    return;
  }
  const result=await p.evaluate(()=>{
    const m=MeowPalm,v=m.view,r=m.round,c=m.cfg;
    const strikes=['wave','beam','flurry'],casts=[0,0,0];
    let peak=0,at=2.5,index=0,steps=0,checked=false,normal=0;
    v.render=()=>{};
    while(!r.over&&steps++<3500){
      m.step(.05);
      peak=Math.max(peak,r.targets.length);
      if(r.freeze||r.over)continue;
      if(!checked){
        const t=r.targets.find(t=>c.distanceTo(t)>3.2);
        if(t){
          if(r.strike(t.id)||t.claimed)throw Error('Distance bypass');
          checked=true;
        }
      }
      if(r.t<at)continue;
      at=r.t+.55;
      const i=index%3;
      if(r.mp>=c.skills[i].cost&&r.targets.length>=2&&
          (i!==0||r.targets.some(t=>Math.abs(c.bearing(t))<15))){
        m.cast(strikes[i]);
        if(r.freeze){casts[i]++;index++;}
        continue;
      }
      for(const t of r.targets){
        if(c.distanceTo(t)>3.2||r.t-t.born<.23)continue;
        const {x,y,front}=v.project(t.position);
        if(!front||x<0||x>1||y<.09||y>.8||v.pick(x,y).part!=='box')continue;
        if(m.hitAt(x,y)?.claimed)normal++;
        break;
      }
    }
    return {stage:m.stage,checked,normal,peak,casts,time:r.t,counts:r.counts,score:r.score};
  });
  console.log(result);
  assert.equal(result.time,60);
  assert.ok(result.checked&&result.peak<=12&&result.casts.every(n=>n>0));
  assert.deepEqual(errors,[]);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
  try{for(const stage of [3,0,1,2])await check(browser,stage);console.log('PASS')}
  finally{await browser.close()}
})().catch(e=>{console.error(String(e).slice(0,800));process.exitCode=1});
