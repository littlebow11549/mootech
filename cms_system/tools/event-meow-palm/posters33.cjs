// Native 2x WebGL renders for the loading screen. No HUD or composited effects.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const [base,out]=process.argv.slice(2);
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
  try {
    const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
    p.setDefaultTimeout(150000);
    p.on('pageerror',e=>console.error(e.message));
    p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,370))});
    await p.goto(base+'/event/20261223_meow_palm/?dev=1&trial=33');
    await p.waitForFunction(()=>window.MeowPalm?.view && document.body.dataset.cards==='ready');
    fs.mkdirSync(out,{recursive:true});
    await p.evaluate(()=>MeowPalm.manual(true));
    for(const id of ['street','gym','forest']){
      const shot=await p.evaluate(async id=>{
        const v=MeowPalm.view;
        await v.loadStage(id);v.useStage(id);v.idle(true);
        v.resize(390,844);
        v.stand(0,id==='forest'?-1.4:0,-6);v.update(.46,0,false);v.render();
        const canvas=v.renderer.domElement;
        if(canvas.width!==780||canvas.height!==1688)throw Error('Unexpected buffer '+canvas.width+'x'+canvas.height);
        return canvas.toDataURL('image/webp',.94);
      },id);
      fs.writeFileSync(path.join(out,id+'.webp'),Buffer.from(shot.split(',')[1],'base64'));
      console.log('Rendered',id);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
