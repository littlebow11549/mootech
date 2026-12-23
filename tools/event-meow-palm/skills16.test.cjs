// Offline art-trial checks. Inject only the test layout, not the score or cast results.
// Run with node tools/event-meow-palm/skills16.test.cjs ../MeowTrial16.html
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const path=resolve(process.argv[2]);
async function check(browser,reduced){
  const p=await browser.newPage({viewport:{width:360,height:640},reducedMotion:reduced?'reduce':'no-preference'});
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e).slice(0,200)));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-260))});
  await p.route('http://localhost:3916/**',route=>route.fulfill({path,contentType:'text/html'}));
  p.setDefaultTimeout(90000);
  await p.goto('http://localhost:3916/?dev=1');
  await p.waitForFunction(()=>window.MeowPalm?.view);
  await p.locator('#coin').click();
  await p.waitForFunction(()=>MeowPalm.screen==='select');
  await p.evaluate(()=>{
    const m=MeowPalm;
    m.manual(true);m.choose(1);m.seed(316);
    m.cfg.phases[0].max=0;m.audio.set(false);
  });
  await p.locator('#start').click();
  await p.waitForFunction(()=>MeowPalm.screen==='play');
  await p.keyboard.down('w');
  const walked=await p.evaluate(()=>{
    const m=MeowPalm;m.turner.set(2.15);m.step(.1);
    return m.view.camera.position.lengthSq()-m.cfg.camera.height**2;
  });
  await p.keyboard.up('w');
  assert.ok(walked>.1);
  for(const [id,cost] of [['beam',50],['wave',20],['flurry',100]]){
    const result=await p.evaluate(({id,cost})=>{
      const m=MeowPalm,v=m.view,r=m.round;
      const old=v.renderer.render;
      const tick=(t,render=false)=>{if(!render)v.renderer.render=()=>{};m.step(t);v.renderer.render=old;};
      v.clear();r.targets.length=0;r.mp=cost-1;
      const count=v.scene.children.length,before=r.score;
      m.cast(id);if(r.freeze!==0||r.mp!==cost-1)throw Error('low MP');
      for(let i=0;i<3;i++){
        const t={id:30+i,band:'far',yaw:i*9-9,kind:i===1?'gold':'wood',rider:i===0,claimed:false,born:r.t,dies:r.t+8};
        r.targets.push(t);v.spawn(t);
      }
      r.mp=100;tick(.23);
      const btn=document.querySelector('[data-skill="'+id+'"]');
      btn.click();m.cast(id);
      if(r.freeze<=0||r.mp!==100-cost)throw Error('duplicate cast or wrong cost');
      const layer=document.getElementById('view').nextElementSibling.nextElementSibling;
      const ctx=layer.getContext('2d');
      let foot=false,ink=0,bad=0;
      for(let i=0;i<92;i++){
        const sample=[7,12,16,22].includes(i);tick(1/24,sample);
        if(!sample)continue;
        foot||=v.camera.getObjectByName('KickFootPreview').visible;
        const top=document.getElementById('hudTop').getBoundingClientRect().bottom;
        const end=document.getElementById('hudBottom').getBoundingClientRect().top;
        const pix=ctx.getImageData(0,0,layer.width,layer.height).data;
        for(let k=3;k<pix.length;k+=4){
          if(!pix[k])continue;
          const y=Math.floor(k/4/layer.width);
          if(y<Math.floor(top)||y>=Math.ceil(end))bad++;
          ink++;
        }
      }
      tick(.01,true);
      const residue=ctx.getImageData(0,0,layer.width,layer.height).data.some((x,i)=>i%4===3&&x>0);
      return {id,award:r.score-before,mp:r.mp,foot,ink,bad,residue,extra:v.scene.children.length-count};
    },{id,cost});
    console.log(reduced?'reduced':'full',result);
    assert.equal(result.award,12);assert.equal(result.mp,100-cost);
    assert.equal(result.foot,!reduced&&id==='beam');
    assert.ok(result.ink>0);assert.equal(result.bad,0);assert.equal(result.residue,false);assert.equal(result.extra,0);
  }
  assert.deepEqual(errors,[]);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
  try{for(const reduced of [false,true])await check(browser,reduced);console.log('PASS')}
  finally{await browser.close()}
})().catch(e=>{console.error(String(e).slice(0,800));process.exitCode=1});
