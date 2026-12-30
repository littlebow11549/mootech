// Node 20+. Verify frame readiness independently from GLB latency.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8')
const source=read('assets/js/loading.js')
let cases=0
for(const mode of ['bonus','chase'])for(const photo of [0,300,1100,5000,-1])for(const gpu of [0,650,1600]){
  let now=0,id=0,firstPaint,ended
  const queue=new Map(),nodes={},events=[]
  function schedule(cb,ms){queue.set(++id,{cb,at:now+ms});return id}
  const frame=cb=>schedule(()=>cb(now),16)
  const screen={dataset:{mode},hidden:true}
  const scene={getAttribute(){return null},decode(){
    return new Promise((resolve,reject)=>schedule(()=>{
      if(photo<0)reject(Error('lost art'))
      else{firstPaint=now+16;resolve()}
    },Math.max(0,photo)))
  }}
  Object.assign(nodes,{splash:screen,loadingScene:scene,loading:{},
    loadbar:{setAttribute(k,v){events.push(Number(v))},style:{setProperty(){}}}})
  const ctx={document:{getElementById:k=>nodes[k]},performance:{now:()=>now},addEventListener(){},
    SharkText:{t:()=>mode},requestAnimationFrame:frame,bindGameView:(changed,allowed)=>{
      ctx.sized=true;ctx.rotate=allowed
      return ()=>{ctx.after=allowed()}
    },
    setTimeout:schedule,clearTimeout:key=>queue.delete(key)}
  ctx.window=ctx
  runInNewContext(read('assets/js/config.js'),ctx)
  runInNewContext(source,ctx)
  const api=ctx.SharkLoading
  if(mode==='bonus'){assert.ok(screen.hidden);api.begin()}
  else {assert.ok(ctx.sized);assert.equal(ctx.rotate(),false)}
  assert.ok(!screen.hidden&&scene.src.includes(mode+'-loading.jpg'))
  schedule(()=>{api.update(92);api.end().then(()=>ended=now)},gpu)
  while(queue.size&&ended===undefined){
    const [key,next]=[...queue.entries()].sort((a,b)=>a[1].at-b[1].at)[0]
    now=next.at;queue.delete(key);next.cb()
    for(let j=0;j<16;j++)await Promise.resolve()
  }
  assert.ok(screen.hidden&&ended!==undefined)
  if(mode==='chase')assert.equal(ctx.after,true)
  assert.equal(events[0],5);assert.equal(events.at(-1),100)
  assert.equal(ended,Math.max(gpu,Math.max(0,photo))+16)
  if(photo>=0)assert.ok(ended>=firstPaint,'dismissed before a real frame')
  cases++
}
console.log('Loading cases passed',cases)
