// Serve the CMS tree locally and pass the event base URL. Use a separate browser
// context per size so one case's decoded images cannot mask the next failure.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const base=process.argv[2]||'http://127.0.0.1:9725/event/20261229_shark_attack/'
const browser=await chromium.launch({
  ...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),
  args:['--enable-unsafe-swiftshader','--no-sandbox']
})
try{
  for(const [width,height,lang] of [[390,844,'zh'],[360,720,'en'],[320,568,'ja'],[844,390,'th'],[1280,720,'ko']]){
    const mobile=width<1000
    const p=await browser.newPage({viewport:{width,height},screen:{width,height},
      reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile,
      ...(mobile?{userAgent:'Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'}:{})})
    const faults=[]
    p.on('pageerror',e=>faults.push(e.message))
    let retries=0
    await p.route('**/*IMG015_bonus-loading.jpg*',route=>++retries===1?route.abort():route.continue())
    await p.goto(new URL('play.html?standalone=1&lang='+lang,base).href,{waitUntil:'domcontentloaded'})
    await p.waitForSelector('#artretry',{state:'visible'})
    const held=await p.evaluate(()=>{
      const el=document.getElementById('opening')
      const s=getComputedStyle(el)
      const btn=document.getElementById('artretry').getBoundingClientRect()
      const bar=document.getElementById('artbar')
      return {inert:document.getElementById('lobby').inert,shade:s.backgroundColor,
        border:s.borderTopWidth,fill:s.backgroundImage,pad:s.paddingTop,
        retryVisible:btn.bottom<=innerHeight&&btn.top>0&&btn.width>0,
        progress:Number(bar.getAttribute('aria-valuenow'))}
    })
    assert.equal(held.inert,true)
    assert.equal(held.shade,'rgba(0, 0, 0, 0)')
    assert.equal(held.fill,'none')
    assert.equal(held.border,'0px')
    assert.equal(held.pad,'0px')
    assert.ok(held.retryVisible,JSON.stringify([lang,held]))
    assert.ok(held.progress>0&&held.progress<100)
    await p.click('#artretry')
    await p.waitForSelector('#opening',{state:'hidden'})
    assert.equal(await p.getAttribute('#artbar','aria-valuenow'),'100')
    assert.equal(await p.locator('#lobby').evaluate(el=>el.inert),false)
    assert.ok(await p.locator('#freeLink').isVisible())
    assert.equal(await p.getAttribute('#prizeLink','aria-disabled'),'true')
    assert.equal(retries,2)
    assert.deepEqual(faults,[])
    console.log(width,height,lang,'transparent, retry in bounds, decoded then unlocked')
    await p.close()
  }
}finally{await browser.close()}
