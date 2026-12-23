// Fixed shoreline camera in the running Three scene, HUD and hands hidden for inspection.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const [base,out]=process.argv.slice(2);
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
  try {
    const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.25,hasTouch:true,isMobile:true});
    p.setDefaultTimeout(150000);
    p.on('pageerror',e=>console.error(e.message));
    const errors=[];p.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,460))});
    await p.goto(base+'/event/20261223_meow_palm/?dev=1&trial=33');
    await p.waitForFunction(()=>window.MeowPalm?.view && document.body.dataset.cards==='ready');
    fs.mkdirSync(out,{recursive:true});
    await p.evaluate(()=>MeowPalm.manual(true));
    const stats=await p.evaluate(async()=>{
      window.v=MeowPalm.view;
      await v.loadStage('forest');v.useStage('forest');v.idle(true);
      v.resize(390,844);
      v.stand(-.73,-6.52,-16);v.update(.01,.26,false);v.render();
      return v.stats;
    });
    console.log(stats);
    for(let i=0;i<65;i++){
      const jpg=await p.evaluate(()=>{
        v.update(.04,.26,false);v.render();
        return v.renderer.domElement.toDataURL('image/jpeg',.98);
      });
      fs.writeFileSync(path.join(out,'shoreF'+String(i).padStart(3,'0')+'.jpg'),Buffer.from(jpg.split(',')[1],'base64'));
      if(i%20===0)console.log(i);
    }
    if(errors.length)throw Error(errors[0]);
    console.log('PASS fixed camera');
  }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,570));process.exitCode=1});
