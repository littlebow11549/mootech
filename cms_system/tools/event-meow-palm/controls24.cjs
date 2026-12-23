const {chromium}=require('playwright'),path=require('path'),assert=require('assert/strict');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
  try{
    const page=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors=[],gym27=process.argv.includes('--gym27');
    if(gym27){
      page.setDefaultTimeout(90000);
      page.on('console',msg=>{if(msg.type()==='error'||msg.text().includes('using the stand-in'))errors.push(msg.text().slice(-160))});
      // Monitor the same Web Audio signal the browser sends to the speakers.
      await page.addInitScript(()=>{
        const link=AudioNode.prototype.connect;
        AudioNode.prototype.connect=function(dest,...rest){
          if(dest===this.context.destination&&this.context instanceof AudioContext){
            const meter=window.meter=this.context.createAnalyser();
            link.call(this,meter);
          }
          return link.call(this,dest,...rest);
        };
        window.level=()=>{
          if(!window.meter)return 0;
          const buf=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(buf);
          return Math.sqrt(buf.reduce((sum,x)=>sum+x*x,0)/buf.length);
        };
      });
    }
    page.on('pageerror',e=>errors.push(String(e)));
    await page.route('http://localhost:3917/**',r=>r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}));
    await page.goto('http://localhost:3917/?dev=1&lang=en');
    await page.waitForFunction(()=>window.MeowPalm?.view);
    await page.tap('#coin');
    await page.waitForFunction(()=>MeowPalm.screen==='select');
    if(gym27||process.argv.includes('--strike25'))await page.waitForFunction(()=>MeowPalm.audio.playing==='menu');
    if(gym27)await page.waitForFunction(()=>level()>.0001);
    await page.tap('#start');
    await page.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:90000});
    assert.equal(await page.evaluate(()=>MeowPalm.stage),'gym');
    if(gym27)await page.waitForFunction(()=>MeowPalm.audio.playing==='gym'&&level()>.0001);
    await page.tap('#btnPause');
    await page.waitForFunction(()=>MeowPalm.screen==='paused');
    const old=await page.evaluate(()=>MeowPalm.round.t);
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(()=>MeowPalm.round.t),old);
    await page.tap('#resume');
    await page.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:90000});
    const box=await page.locator('#stick').boundingBox();
    await page.mouse.move(box.x+41,box.y+12);await page.mouse.down();
    await page.waitForFunction(()=>MeowPalm.walker.z<-.08);
    await page.mouse.up();
    const sample=await page.evaluate(()=>[MeowPalm.stage,MeowPalm.walker.z,document.querySelector('#time').textContent,MeowPalm.art.failed]);
    assert.equal(sample[3].length,0);assert.deepEqual(errors,[]);
    console.log('PASS',sample);
    if(!gym27)return;
    await page.keyboard.down('KeyA');
    await page.waitForFunction(()=>MeowPalm.walker.x<-.025);
    await page.keyboard.up('KeyA');
    await page.evaluate(()=>{window.m=MeowPalm;m.manual(true)});
    for(const [width,height] of [[390,844],[360,780],[1280,900]]){
      await page.setViewportSize({width,height});
      await page.evaluate(()=>m.step(1/30));
      assert(await page.evaluate(()=>{
        const [a,b,c]=['hudTop','hudBottom','view'].map(id=>document.getElementById(id).getBoundingClientRect());
        return a.bottom<b.top&&c.width>0&&a.left>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1;
      }));
      console.log('HUD',width,height);
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>m.calm());
    await page.evaluate(()=>{
      const render=m.view.render;m.view.render=()=>{};
      for(let n=0;n<650&&m.screen==='play';n++)m.step(.1);
      m.view.render=render;
    });
    await page.waitForFunction(()=>m.screen==='result'&&!document.getElementById('again').disabled);
    assert.equal(await page.evaluate(()=>m.round.score),0);
    await page.tap('#again');await page.waitForFunction(()=>m.screen==='coin');
    await page.tap('#coin');await page.waitForFunction(()=>m.screen==='select');
    await page.tap('#start');await page.waitForFunction(()=>m.screen==='play');
    assert(await page.evaluate(()=>m.round.score===0&&m.art.failed.length===0&&m.calm()));
    assert.deepEqual(errors,[]);console.log('PASS Audio, keyboard, reduced motion, no-hit timeout and restart');
  }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,250));process.exitCode=1});
