const fs=require('fs'),{chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({executablePath:'/tmp/icon-chrome/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});let audit=[];
for(const [w,h] of [[390,844],[360,740],[430,932]]){
 const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});const page=await ctx.newPage(),error=[],bad=[];page.on('pageerror',e=>error.push(String(e)));page.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()])});await page.goto('http://127.0.0.1:8185/event/20261223_meow_palm/?dev=1&coins=5&lang=zh-TW',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.MeowPalm?.view,null,{timeout:90000});await page.waitForFunction(()=>getComputedStyle(document.querySelector('#keyart')).backgroundImage.includes('IMG001'),null,{timeout:90000});
 const patch=fs.readFileSync('../menu-extension/home.css','utf8').replace('../images/ui/','http://127.0.0.1:8185/event/20261223_meow_palm/assets/images/ui/');
 await page.screenshot({path:w+'-home-before.png'});await page.addStyleTag({content:patch});await page.screenshot({path:w+'-home-after.png'});
 await page.locator('#slot').tap();await page.waitForFunction(()=>MeowPalm.screen==='select');
 await page.locator('#thumbs button').nth(0).tap();await page.evaluate(()=>{MeowPalm.manual(true);MeowPalm.seed(100)});await page.locator('#start').tap();await page.waitForFunction(()=>MeowPalm.screen==='play',null,{timeout:120000});
 // Development fixture in isolated local storage only: display real settle path for 450 points.
 await page.evaluate(()=>{const r=MeowPalm.round;r.score=450;r.counts.wood=1;r.counts.gold=0;r.counts.rat=0;r.over=true;MeowPalm.step(.01)});
 await page.waitForFunction(()=>MeowPalm.screen==='result'&& document.querySelector('#rDraws').textContent!=='–',null,{timeout:60000});
 await page.waitForFunction(()=>document.querySelector('#finalScore').textContent==='450',null,{timeout:30000});
 await page.screenshot({path:w+'-result-before.png'});
 let rect=()=>page.evaluate(()=>[...document.querySelectorAll('#result .mp-tally > div,#result .mp-tray')].map(o=>{const r=o.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}));
 const old=await rect();const vals=await page.evaluate(()=>['finalScore','rWood','rGold','rRat','rDraws','rCarry'].map(id=>document.getElementById(id).textContent));
 const css=fs.readFileSync('result.css','utf8').replaceAll('../images/ui/','http://127.0.0.1:8185/event/20261223_meow_palm/assets/images/ui/');
 await page.addStyleTag({content:css});
 await page.screenshot({path:w+'-result-after.png'});
 const now=await rect(),after=await page.evaluate(()=>['finalScore','rWood','rGold','rRat','rDraws','rCarry'].map(id=>document.getElementById(id).textContent));
 audit.push({w,h,vals,after,sameRect:JSON.stringify(old)===JSON.stringify(now),sameValues:JSON.stringify(vals)===JSON.stringify(after),error,bad,old,now});fs.writeFileSync('audit.json',JSON.stringify(audit,null,2));console.log(JSON.stringify(audit.at(-1)));await ctx.close();
}await browser.close()})().catch(e=>{console.error(e);process.exit(1)})
