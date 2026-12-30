// In-memory mobile profile. No user storage is read or changed.
import {strict as assert} from 'node:assert'
import {mkdirSync} from 'node:fs'
import {chromium} from 'playwright'

const base=process.argv[2]||'http://127.0.0.1:9725/event/20261229_shark_attack/'
const out=process.argv[3]
if(out)mkdirSync(out,{recursive:true})
const browser=await chromium.launch({
  executablePath:process.env.CHROME||undefined,
  headless:!process.env.HEADED,
  args:['--no-sandbox','--disable-dev-shm-usage','--enable-gpu','--use-gl=angle',
    '--use-angle='+(process.env.HEADED?'gl':'swiftshader'),'--ignore-gpu-blocklist']
})
try{
  const p=await browser.newPage({viewport:{width:844,height:390},screen:{width:844,height:390},
    isMobile:true,hasTouch:true,deviceScaleFactor:1,ignoreHTTPSErrors:true,locale:'zh-TW',
    reducedMotion:process.env.REDUCE?'reduce':'no-preference',
    userAgent:'Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'})
  const dev=await p.context().newCDPSession(p)
  async function turn(wide,other=false){
    const width=wide?844:390,height=wide?390:844
    await dev.send('Emulation.setDeviceMetricsOverride',{
      width,height,screenWidth:width,screenHeight:height,mobile:true,deviceScaleFactor:1,
      screenOrientation:{type:wide?other?'landscapeSecondary':'landscapePrimary':'portraitPrimary',
        angle:wide?other?270:90:0}
    })
    await p.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
  }
  const faults=[],unexpected=[]
  p.setDefaultTimeout(120000)
  p.on('pageerror',e=>faults.push(e.message))
  p.on('request',r=>{if(/_IMG14[12]_menu-|_VID001_/.test(r.url()))unexpected.push(r.url())})
  async function check(name,wide=false){
    await p.waitForFunction(w=>document.querySelector('#viewport')?.dataset.wide===String(w),wide)
    const result=await p.evaluate(async()=>{
      await document.fonts.ready
      const rect=document.querySelector('#viewport').getBoundingClientRect()
      const menu=document.querySelector('#lobby:not([hidden])')
      const pick=menu?.querySelector('#freeLink')?.getBoundingClientRect()
      const bonus=menu?.querySelector('#prizeLink')?.getBoundingClientRect()
      return {screen:[innerWidth,innerHeight],width:Math.round(rect.width),height:Math.round(rect.height),
        centered:Math.abs(rect.x+.5*rect.width-.5*innerWidth)<1&&Math.abs(rect.y+.5*rect.height-.5*innerHeight)<1,
        stacked:!menu||pick.bottom<bonus.top&&Math.abs(pick.x-bonus.x)<1,
        repeated:!!menu&&getComputedStyle(menu.querySelector('.wave-cover'),'::before').backgroundImage!=='none'}
    })
    console.log(name,result.screen,result.width,result.height)
    assert.equal(result.width>result.height,wide,name)
    assert.ok(result.centered&&result.stacked&&!result.repeated,name)
    if(out)await p.screenshot({path:out+'/'+name+'.jpg',quality:95})
  }
  await p.goto(base+'play.html?lang=zh&standalone=1')
  await turn(true)
  await p.waitForSelector('#lobby:not([inert])')
  await check('menu-landscape')
  assert.equal(await p.getAttribute('#prizeLink','aria-disabled'),'true')
  await p.click('#guide');await turn(false)
  await p.waitForSelector('#panel[open]')
  await p.click('#panel .sheetname button');await check('menu-portrait')
  await turn(true,true)
  await p.click('#logbook');await p.click('#panel .sheetname button')
  await p.evaluate(()=>new Promise(resolve=>SharkCoins.earn('layout-test',10,resolve)))
  await p.waitForSelector('#prizeLink[aria-disabled=false]')
  let release
  const blocked=new Promise(r=>{release=r})
  await p.route('**/bonus.js*',async r=>{await blocked;await r.continue()},{times:1})
  await p.click('#prizeLink')
  await p.waitForSelector('#splash:not([hidden])')
  await check('bonus-loading')
  if(process.env.LATE_RETURN){
    await p.click('#loadBack')
    await p.waitForSelector('#lobby:not([hidden])')
    await check('return-during-load')
    release()
    await p.waitForSelector('#splash[hidden]',{state:'attached'})
    await check('after-late-load')
    await p.click('#prizeLink')
  }else{
    release()
    await p.waitForSelector('#splash[hidden]',{state:'attached'})
  }
  await p.waitForSelector('#stage[data-renderer=webgl]')
  await check('bonus-wide',true)
  await turn(false)
  await check('bonus-portrait')
  await turn(true)
  await check('bonus-wide-again',true)
  await p.click('#toLobby')
  await p.waitForSelector('#lobby:not([hidden])')
  await check('bonus-return')
  let go
  const hold=new Promise(r=>{go=r})
  await p.route('**/free/app.js*',async r=>{await hold;await r.continue()},{times:1})
  await p.click('#freeLink')
  await p.waitForSelector('#splash[data-mode=chase]:not([hidden])')
  await check('chase-loading')
  go()
  await p.waitForSelector('#race[data-state=ready]')
  await check('chase-wide',true)
  await turn(false)
  await check('chase-portrait')
  await turn(true,true)
  await check('chase-wide-again',true)
  await p.click('#classic')
  await p.waitForSelector('#lobby:not([inert])')
  await check('chase-return')
  assert.deepEqual(faults,[])
  assert.deepEqual(unexpected,[])
  console.log('PASS picker, loading, Bonus, Chase, two returns, both rotations',process.env.LATE_RETURN?'with late completion':'with normal completion')
}finally{await browser.close()}
