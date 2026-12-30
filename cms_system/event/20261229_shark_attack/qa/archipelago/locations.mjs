// Browser layout contract for the static picker, persistent place and arrival banner.
// Run with an event URL as in opening.mjs. Only the QA page strips the game clock,
// so slow WebGL cannot mask a text overflow by advancing to another district.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const base=process.argv[2]||'http://127.0.0.1:9725/event/20261229_shark_attack/'
const browser=await chromium.launch({
  ...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']
})
try{
  for(const [width,height] of [[320,568],[390,844],[844,390],[1280,720]]){
    const p=await browser.newPage({viewport:{width,height},screen:{width,height},
      isMobile:width<1000,hasTouch:width<1000,...width<1000?{userAgent:'Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'}:{}})
    const requests=[],errors=[]
    p.on('request',r=>requests.push(r.url()))
    p.on('pageerror',e=>errors.push(e.message))
    await p.goto(base+'play.html?standalone=1&lang=zh')
    await p.waitForSelector('#lobby:not([inert])')
    assert.equal(await p.locator('#lobby .wave-cover img').count(),1)
    assert.equal(await p.getAttribute('#viewport','data-wide'),'false')
    assert.equal(await p.locator('#lobby .wave-cover').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),'none')
    assert.equal(await p.locator('#lobby video,#lobby canvas,#lobby .landfall').count(),0)
    assert.equal(await p.locator('#lobby').evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===Infinity).length),0)
    assert.ok(!requests.some(x=>/live\.js|parade\.js|\.mp4|IMG013_|worker\.js|world\.js/.test(x)))
    for(const lang of ['zh','en','ko','ja','th']){
      const ok=await p.evaluate(async lng=>{
        EventI18n.applyLocale(lng)
        const mark=document.querySelector('#lobby .brand')
        await mark.decode()
        const first=document.querySelector('#freeLink'),second=document.querySelector('#prizeLink')
        const visible=[mark,first,second,document.querySelector('#lobby footer')].every(e=>{
          const r=e.getBoundingClientRect()
          return r.left>=0&&r.top>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&r.height>0&&e.scrollWidth<=e.clientWidth+1
        })
        return visible&&first.getBoundingClientRect().bottom<second.getBoundingClientRect().top&&SharkText.lang===lng&&mark.src.endsWith(EVENT_CONFIG.logos[lng])&&second.getAttribute('aria-disabled')==='true'
      },lang)
      assert.ok(ok,lang+' picker '+width)
    }
    await p.route('**/free/app.js*',r=>r.fulfill({status:200,contentType:'text/javascript',body:''}))
    await p.click('#freeLink')
    await p.waitForURL('**/free.html**')
    await p.waitForFunction(()=>window.bindGameView!=null)
    const checks=await p.evaluate(async()=>{
      const [{Race,zones},{renderHud},{makeScreenFX}]=await Promise.all(['race.mjs','hud.js','screen-fx.js'].map(f=>import('./assets/js/free/'+f)))
      const $=s=>document.querySelector(s),fail=[]
      window.bindGameView(()=>{})
      const g=new Race(()=>.57)
      $('#race').dataset.state='play'
      $('#splash').hidden=true
      const arrive=makeScreenFX($('#water'),true)
      const label=$('.landfall em'),tag=$('#zoneName')
      const size=e=>parseFloat(getComputedStyle(e).fontSize)
      const bounds=e=>e.getBoundingClientRect()
      await document.fonts.ready
      let minPopup=100,minTag=100,count=0
      for(const lang of ['zh','en','ko','ja','th']){
        EventI18n.applyLocale(lang)
        for(let i=0;i<zones.length;i++){
          g.distance=750*i+110
          g.fierceAt=i%2?1:null
          renderHud(g);arrive(g,0,0,0)
          for(const a of document.getAnimations())a.currentTime=700
          const expected=SharkText.t(zones[i])
          const check=(cond,key)=>{if(!cond)fail.push([lang,zones[i],key])}
          check(label.textContent===expected&&tag.textContent===expected,'name')
          check(!$('.landfall').hidden&&getComputedStyle(label).color==='rgb(255, 255, 255)','ink')
          check(label.scrollWidth<=label.clientWidth+1,'overflow '+label.clientWidth+'/'+label.scrollWidth)
          check(bounds(label).left>=0&&bounds(label).right<=innerWidth,'bounds')
          minPopup=Math.min(minPopup,size(label));minTag=Math.min(minTag,size(tag))
          arrive(g,3.4,3.4,0)
          check($('.landfall').hidden&&getComputedStyle(tag).visibility==='visible','stale')
          check(bounds(tag).right<=bounds($('#zone')).right+1&&bounds(tag).left>=bounds($('#zone')).left,'name bounds')
          check(size(label)>=15,'tiny label '+size(label));check(size(tag)>=14,'tiny tag')
          count++
        }
      }
      return {fail,minPopup,minTag,count}
    })
    assert.deepEqual(errors,[])
    assert.deepEqual(checks.fail,[])
    console.log(width,height,checks)
    await p.close()
  }
}finally{await browser.close()}
