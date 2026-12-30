// Run against a local event URL. A settled receipt in an isolated context
// exercises the overlay even if WebGL is unavailable or motion is reduced.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const root=process.argv[2]||'http://127.0.0.1:9725/event/20261229_shark_attack/'
const browser=await chromium.launch({
  ...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),
  args:['--disable-webgl','--no-sandbox']
})
try{
  for(const [w,h,lang,phase,motion] of [
    [390,844,'zh','won',true],[320,568,'en','ready',true],
    [428,926,'ja','lost',true],[844,390,'ko','won',true],
    [375,812,'th','ready',false]
  ]){
    const viewport={width:w,height:h}
    const p=await browser.newPage({viewport,screen:viewport,
      isMobile:true,hasTouch:true,reducedMotion:motion?'no-preference':'reduce',
      userAgent:'Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36'})
    const faults=[]
    p.on('pageerror',e=>faults.push(e.message))
    await p.addInitScript(phase=>{
      const won=phase==='won',ready=phase==='ready'
      const round={id:421,demo:'random',auto:false,event:false,stake:50,target:200,rate:won?200:134,path:'normal',finished:true,
        time:Date.now(),paid:true,returned:won?100:0,win:won}
      sessionStorage.setItem('shark-rush:voyage:v2',JSON.stringify({
        phase,elapsed:2610,history:[round],round:ready?null:round,scenario:'random',
        target:200,stake:50,rate:ready?100:round.rate,count:5,remaining:0,auto:false,serial:421}))
      localStorage.setItem('shark-rush:coins:v2',JSON.stringify({balance:250,earned:200,runs:[],rounds:[]}))
    },phase)
    await p.goto(new URL('play.html?standalone=1&lang='+lang,root).href)
    await p.waitForSelector('#lobby:not([inert])')
    await p.click('#prizeLink')
    await p.waitForSelector('#game[data-phase="'+phase+'"]')
    const canvas=p.locator('#reefLife')
    assert.equal(await canvas.isVisible(),motion&&w<h)
    if(motion&&w<h){
      const sample=()=>canvas.evaluate(c=>{
        const ctx=c.getContext('2d'),{width:w,height:h}=c
        const d=ctx.getImageData(0,0,w,h).data
        let left=0,center=0,right=0,hash=0
        for(let i=3;i<d.length;i+=4){
          if(!d[i])continue
          const x=(i>>2)%w
          if(x<w*.26)left++
          else if(x>w*.74)right++
          else center++
          hash=Math.imul(hash+1,31)^d[i]^i
        }
        return {left,center,right,hash,touch:getComputedStyle(c).pointerEvents}
      })
      const a=await sample()
      await p.waitForFunction(prev=>{
        const c=document.getElementById('reefLife')
        const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data
        let hash=0
        for(let i=3;i<d.length;i+=4)if(d[i])hash=Math.imul(hash+1,31)^d[i]^i
        return hash!==prev
      },a.hash)
      const b=await sample()
      assert.notEqual(a.hash,b.hash)
      for(const m of [a,b]){
        assert.equal(m.touch,'none')
        assert.equal(m.center,0)
        assert(m.left>40&&m.right>40)
      }
    }
    if(phase!=='ready'){
      await p.click('#receipt')
      assert.equal(await p.locator('#panel').isVisible(),true)
    }
    assert.deepEqual(faults,[])
    console.log('Reef',lang,w,h,phase,motion?'motion allowed':'reduced','PASS')
    await p.close()
  }
}finally{await browser.close()}
