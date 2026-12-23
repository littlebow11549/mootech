const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const variant=process.argv[2]||'base',trial=variant!=='base',targetLang=process.argv[3]||'*';
const out=(process.env.OUT||process.cwd())+'/'+variant;
fs.mkdirSync(out,{recursive:true});
const base='http://127.0.0.1:3932/event/20261223_meow_palm/?dev=1&coins=5&shop=page'+(trial?'&trial=37':'');
const slots=['coin-lip','nav','gate-panel','gate-title','stick','stick-knob'];
const results=[];
async function run(browser,lang,width,height){
 const mobile=width<600;
 const p=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1,reducedMotion:lang==='ko'?'reduce':'no-preference'});
 p.setDefaultTimeout(11500);
 const id=width+'-'+lang,issues=[],errors=[],row={id,issues,errors};results.push(row);
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+': '+r.url().split('/').slice(-2).join('/'))});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,100))});
 const screenshot=async name=>p.screenshot({path:out+'/'+id+'-'+name+'.png',animations:'disabled'});
 const button=async sel=>mobile?p.tap(sel):p.click(sel);
 const balance=async()=>p.evaluate(()=>[MeowPalm.wallet.state.coins,MeowPalm.wallet.state.credit]);
 const center=async sel=>{const b=await p.locator(sel).boundingBox();return {x:b.x+.5*b.width,y:b.y+.5*b.height,id:8};};
 try{
 if(lang==='zh')await p.addInitScript(()=>sessionStorage.setItem('event-zh-preview','1'));
 await p.goto(base+'&lang='+(lang==='zh'?'zh-TW':lang));
 await p.waitForFunction(()=>window.MeowPalm?.art?.has('coin-slot')&&MeowPalm.screen==='coin'&&document.body.dataset.cards==='ready');
 await p.evaluate(()=>document.fonts.ready);
 const data=await p.evaluate(slots=>{
 const get=sel=>document.querySelector(sel),rect=el=>{const b=el.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(n=>Math.round(n*10)/10)};
 const detect=el=>{const [x,y,w,h]=rect(el);return el.contains(document.elementFromPoint(x+w/2,y+h/2));};
 const bounds=(a,b)=>{const [x,y,w,h]=rect(a),[u,v,W,H]=rect(b);return x>=u-1&&y>=v-1&&x+w<=u+W+1&&y+h<=v+H+1};
 const nav=[...document.querySelectorAll('#nav button')].map(b=>({tab:b.dataset.tab,label:b.innerText,inside:bounds(b.querySelector('span'),b)&&(getComputedStyle(b.querySelector('svg')).display==='none'&&getComputedStyle(b,'::before').backgroundImage.includes(b.dataset.tab+(b.hasAttribute('aria-current')?'-on':'')+'.webp')||bounds(b.querySelector('svg'),b)),click:detect(b),area:rect(b)}));
 const slot=get('#slot'),lip=get('[data-art="coin-lip"]'),notice=get('#coinNotice');
 return {nav,lang:EventI18n.getLocale(),loaded:slots.filter(s=>MeowPalm.art.has(s)),lipCSS:getComputedStyle(lip).backgroundImage.split('/').pop(),navCSS:getComputedStyle(get('#nav')).borderImageSource.split('/').pop(),slot:rect(slot),lip:rect(lip),pointer:getComputedStyle(lip).pointerEvents,click:detect(slot)&&detect(get('#coin')),label:rect(get('#slotText')),notice:rect(notice),noticeInside:bounds(notice,notice.parentElement),navBox:rect(get('#nav')),coinBox:rect(get('#coin')),artFailures:MeowPalm.art.failed,slotLabel:slot.innerText};
 },slots);
 Object.assign(row,data);await screenshot('home');
 assert.equal(data.lang,lang);assert.equal(data.pointer,'none');assert(data.click);assert(data.noticeInside);assert.deepEqual(data.slot,data.lip);assert.equal(data.nav.length,5);assert(data.nav.every(b=>b.inside&&b.click&&b.area[2]>=44&&b.area[3]>=44));assert.deepEqual(data.artFailures,[]);
 if(trial){assert.equal(data.loaded.length,6);assert(data.lipCSS.includes('.webp'));assert(data.navCSS.includes('.webp'));}
 const [sx,sy,sw,sh]=data.slot,[lx,ly,lw,lh]=data.label;
 if(lx<sx+.216*sw||lx+lw>sx+.78*sw||ly<sy+.22*sh-1||ly+lh>sy+.49*sh+1)issues.push('slot title outside clear aperture');
 assert.deepEqual(await balance(),[5,0]);
 if(lang==='zh'||width===390){
  const checked=[];
  for(const name of ['history','collection','rules','settings','home']){
    await button('#nav [data-tab="'+name+'"]');
    if(name==='history'){await p.waitForSelector('#recordsBack');assert.equal(await p.evaluate(()=>MeowPalm.menu.page),'history');await button('#recordsBack');}
    else if(name==='collection'){await p.waitForSelector('#vaultClose');assert.equal(await p.evaluate(()=>MeowPalm.screen),'vault');await button('#vaultClose');}
    else {assert.equal(await p.locator('#nav button[aria-current]').getAttribute('data-tab'),name);if(name!=='home')assert.equal(await p.evaluate(()=>MeowPalm.menu.page),name);if(name==='rules'&&lang==='zh')await screenshot('rules');}
    checked.push(name);
  }
  row.buttons=checked;
 }
 const coin=await center('#coin'),slot=await center('#slot');
 const c=await p.context().newCDPSession(p);
 const touch=async(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
 async function drag(hit,cancel=false){
 const to=hit?{...slot,y:slot.y+23}:{...coin,x:coin.x-95,y:coin.y+2};
 if(mobile){await touch('touchStart',coin);await touch('touchMove',to);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));}
 else {await p.mouse.move(coin.x,coin.y);await p.mouse.down();await p.mouse.move(to.x,to.y,{steps:4});}
 if(hit&&lang==='zh')await screenshot(cancel?'cancel':'insert');
 if(mobile)await touch(cancel?'touchCancel':'touchEnd');else await p.mouse.up();
 }
 if(lang==='zh'){
  await drag(false);await p.waitForTimeout(400);assert.deepEqual(await balance(),[5,0]);assert.equal(await p.evaluate(()=>MeowPalm.screen),'coin');row.offTarget=true;
  if(mobile){await drag(true,true);await p.waitForTimeout(400);assert.deepEqual(await balance(),[5,0]);assert.equal(await p.evaluate(()=>MeowPalm.screen),'coin');row.touchCancel=true;}
 }
 if(lang==='zh'&&width===390){row.used='drag';await drag(true);}
 else if(width===1440){row.used='keyboard';await p.focus('#slot');await p.keyboard.press('Enter');}
 else {row.used=width===360?'slot':'coin';await button('#'+row.used);}
 await p.waitForFunction(()=>MeowPalm.screen==='select');assert.deepEqual(await balance(),[4,1]);row.balance=true;
 if(lang==='zh')await screenshot('select');
 if(lang==='zh'){await button('#selectBack');await p.waitForSelector('#coin');await screenshot('credit');await button('#slot');await p.waitForSelector('#selectBack');assert.deepEqual(await balance(),[4,1]);row.revisit=true;}
 assert.deepEqual(errors,[]);row.passed=true;
 }catch(e){row.failed=String(e).slice(0,180);await screenshot('failure').catch(()=>{});}
 finally{console.log(id,row.passed||row.failed,issues,errors.slice(0,1));fs.writeFileSync(out+'/audit.json',JSON.stringify(results,null,2));await p.close();}
}
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});try{for(const lang of ['zh','en','ko','th'])if(targetLang==='*'||targetLang===lang)for(const [w,h] of [[390,844],[360,640],[1440,900]])await run(browser,lang,w,h);if(results.some(x=>!x.passed))process.exitCode=1;}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
