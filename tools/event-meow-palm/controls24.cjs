const {chromium}=require('playwright'),path=require('path'),assert=require('assert/strict');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--no-sandbox']});
  try{
    const page=await b.newPage({viewport:{width:390,height:844},hasTouch:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.route('http://localhost:3917/**',r=>r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}));
    await page.goto('http://localhost:3917/?dev=1&lang=en');
    await page.waitForFunction(()=>window.MeowPalm?.view);
    await page.tap('#coin');
    await page.waitForFunction(()=>MeowPalm.screen==='select');
    if(process.argv.includes('--strike25'))await page.waitForFunction(()=>MeowPalm.audio.playing==='menu');
    await page.tap('#start');
    await page.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:90000});
    assert.equal(await page.evaluate(()=>MeowPalm.stage),'gym');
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
  }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,250));process.exitCode=1});
