// Serve the event, then run with CHROME=<path> node qa/archipelago/coast-cache.mjs [event-base].
// Prove that the first coast can load alone, and a delayed module worker
// and a host with module workers disabled are both usable. No wallet action.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const base=new URL(process.argv[2]||'http://127.0.0.1:9725/event/20261229_shark_attack/')
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']})
const idle=new URL('qa-scene.html',base).href
try{
  for(const fallback of [false,true]){
    const p=await browser.newPage({ignoreHTTPSErrors:true})
    const files=[],failures=[]
    p.on('pageerror',e=>failures.push(e.message))
    p.on('response',r=>{
      if(r.url().includes('/free/scenery/')){
        const name=new URL(r.url()).pathname.split('/').pop()
        files.push(name)
        if(!r.ok())failures.push(name+' '+r.status())
      }
    })
    await p.route(idle,r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Port cache</title>'}))
    if(fallback)await p.addInitScript(()=>{window.Worker=class {constructor(){throw Error('Host disabled module workers')}}})
    else await p.route('**/scenery/worker.js*',async r=>{
      await new Promise(done=>setTimeout(done,210))
      await r.continue()
    })
    await p.goto(idle)
    const first=await p.evaluate(async()=>{
      const {supply,prime}=await import('./assets/js/free/scenery/supply.js')
      const first=supply(0)
      const [coast,[sky,other]]=await Promise.all([first,prime()])
      window.supply=supply
      return [first===supply(0),coast===other,!!sky.data,coast.faces.length/3]
    })
    assert.deepEqual(first.slice(0,3),[true,true,true])
    assert.ok(first[3]>1000)
    assert.equal(files.includes('worker.js'),!fallback)
    assert.equal(files.filter(f=>f==='sun.js').length,1)
    assert.equal(files.filter(f=>['waterfalls.js','shrine.js','sakura.js','reef.js','lantern.js','junk.js','rigging.js','dragon.js','serpent.js','mills.js','aegean.js','dunes.js','bastet.js','mesa.js','rail.js','trestle.js','regatta.js','victory.js'].includes(f)).length,0)
    const initial=files.length
    const revisit=await p.evaluate(async()=>{
      const at=window.supply(10)
      const same=window.supply(10)
      const port=await at
      const reuse=at===window.supply(10)
      await window.supply(9)
      // Late ports share helpers. Revisiting one while the cache evicts the
      // earlier mesh must not re-fetch the builders or lose the newest job.
      const {detailedCount:count}=await import('./assets/js/free/course.mjs')
      const newest=[count-3,count-2,count-1]
      for(const index of new Set([11,12,13,14,15,16,...newest])){
        const {faces}=await window.supply(index)
        if(!faces.length||faces.length/3>=350000)throw Error('Port mesh budget fired at '+(index+1))
      }
      for(const index of [count-3,11])await window.supply(index)
      const other=window.supply(0)
      await other
      return [same===at,reuse,port.faces.length/3,window.supply(0)===other]
    })
    assert.ok(revisit[0]&&revisit[1]&&revisit[3])
    assert.ok(revisit[2]<350000&&revisit[2]>1000)
    for(const name of ['sakura.js','shrine.js','sun.js','lantern.js','junk.js','dragon.js','serpent.js','riverwood.js','karst.js','mills.js','aegean.js','dunes.js','bastet.js','mesa.js','rail.js','trestle.js','regatta.js','victory.js'])assert.equal(files.filter(f=>f===name).length,1,name)
    assert.deepEqual(failures,[])
    console.log(fallback?'Main-thread fallback':'Worker',initial,'startup modules;',files.length-initial,'deferred; shared mesh, revisit and chart order PASS')
    await p.close()
  }
}finally{await browser.close()}
