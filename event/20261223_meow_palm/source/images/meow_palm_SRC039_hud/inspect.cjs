// Local development utility: actual mounted HUD DOM with fixed data at three viewport sizes.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const base=process.argv[2]||'http://127.0.0.1:3932',dest=process.argv[3];
fs.mkdirSync(dest,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [w,h,id,lang] of [[390,844,'gym','en'],[360,640,'street','th'],[1440,900,'forest','ko'],[390,844,'gym','zh-TW']]){
 const touch=w<1000,p=await b.newPage({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 if(lang==='zh-TW')await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
 await p.goto(base+'/event/20261223_meow_palm/?dev=1&lang='+lang);
 await p.waitForSelector('#skills button',{state:'attached'});
 await p.evaluate(async id=>{
   MeowPalm.manual(true);
   const $=s=>document.querySelector(s);
   for(const n of $('#stage').children)if(n.id!=='hud')n.hidden=true;
   $('#hud').hidden=false;$('#hud').dataset.court=id;
   $('#stage').style.background='#535b6c';
   const a=MeowPalm.art;
   for(const [k,src] of [['top','rail-top-'+id],['bottom','rail-bottom-'+id],['flurry','skill-flurry']]){
     const img=await a.picture(src);$('#hud').style.setProperty('--rail-'+k,'url("'+img.src+'")');
   }
   $('#score').textContent='128';$('#time').textContent='00:37';$('#combo').textContent='8';
   $('#mpText').textContent='MP 65/100';$('#mpFill').style.transform='scaleX(.65)';
   await document.fonts.ready;
 },id);
 const pic=async label=>{
   for(const k of ['Top','Bottom']){
    const box=await p.locator('#hud'+k).boundingBox();
    await p.screenshot({path:path.join(dest,id+'-'+lang+'-'+label+'-'+k+'.png'),clip:box});
   }
 };
 await pic('before');
 await p.addStyleTag({url:base+'/event/20261223_meow_palm/source/images/meow_palm_SRC039_hud/hud39.css'});
 await p.evaluate(async id=>{
   const dir='source/images/meow_palm_SRC039_hud/webp/';
   await Promise.all(['top-'+id,'bottom-'+id,...['wave','beam','flurry'].flatMap(k=>['skill-'+k,'skill-'+k+'-pressed'])].map(file=>{
     const img=new Image();img.src=dir+file+'.webp';return img.decode()
   }));await document.fonts.ready;
 },id);
 await pic('normal');
 const qa=await p.evaluate(()=>{
   const $=s=>document.querySelector(s),g=(el,p)=>getComputedStyle(el,p);
   const btn=[...document.querySelectorAll('#skills button')];
   return {size:[innerWidth,innerHeight],lang:document.documentElement.lang,labels:btn.map(b=>b.querySelector('small').textContent),
     tap:btn.map(b=>Math.round(b.clientWidth)),keys:btn.map(b=>g(b.querySelector('em')).display),
     knobs:btn.map(b=>g(b,'::before').backgroundImage.split('/').pop()),
     text:[...document.querySelectorAll('#score,#combo,#hudCombo small,#time,#mpText')].map(x=>[x.textContent,Math.round(x.getBoundingClientRect().x),Math.round(x.getBoundingClientRect().right)])
   };
 });
 console.log(JSON.stringify(qa));
 assert.equal(qa.lang,lang==='zh-TW'?'zh-Hant':lang);
 assert.deepEqual(qa.labels,['0','50','100']);assert.ok(qa.tap.every(t=>t>=44));assert.ok(qa.keys.every(x=>x===(touch?'none':'grid')));
 await p.evaluate(()=>{score.textContent='1234';score.dataset.long='';combo.textContent='123';combo.dataset.long='3';mpText.textContent='MP 100/100'});
 await pic('long');
 const box=await p.locator('#skills button').last().boundingBox();
 await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();
 await pic('press');
 assert.equal(await p.locator('#skills button').last().evaluate(el=>getComputedStyle(el,'::after').opacity),'1');
 await p.mouse.up();
 assert.deepEqual(errors,[]);
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

