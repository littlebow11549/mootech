// Node 20+. Deliberately separate onload from decode and HTML from JS readiness.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8')
const startup=read('assets/js/startup.js')
const settle=async()=>{for(let i=0;i<120;i++)await Promise.resolve()}
const course=read('assets/js/free/course.mjs').replace(/^export /gm,'')
const result={}
runInNewContext(course+'\n;result.ids=zones',{result})
const zones=result.ids
let cases=0
function launch(lang,art,chase,options={}){
  const nodes={},urls=[],pending=[],loads=[],removed=[],listeners={},marks=[]
  const elements=chase?[]:['opening','lobby','artretry','artbar','artstatus','loadingScene']
  for(const id of elements)nodes[id]={
    hidden:false,style:{setProperty(){}},querySelectorAll(){return []},
    setAttribute(k,v){this[k]=v},removeAttribute(k){removed.push(k)}
  }
  const env={SharkText:{lang,art,t:k=>k},navigator:{connection:{saveData:options.save}},
    URL:class{constructor(path){this.href=path}},
    performance:{mark:k=>marks.push(k)},setTimeout(){},clearTimeout(){},
    document:{getElementById:id=>nodes[id],baseURI:'https://local.invalid/',
      head:{append(){}},createElement(){return {}}},
    Image:class{
      set src(url){
        this.url=url;urls.push(url)
        Promise.resolve().then(()=>this.onload())
      }
      decode(){
        if(options.fail===this.url)return Promise.reject(Error('lost image'))
        if(options.delay===this.url)return new Promise(r=>pending.push(r))
        return Promise.resolve()
      }
    },
    addEventListener:(k,f)=>listeners[k]=f,
    WebGL2RenderingContext:options.gpu,Worker:options.Worker,
    fetch:async path=>{
      loads.push(path)
      if(path.endsWith('.bin'))return {ok:false}
      return {ok:true,arrayBuffer:async()=>path}
    },
    DecompressionStream:class{}
  }
  env.window=env
  runInNewContext(read('assets/js/config.js'),env)
  const cfg=env.EVENT_CONFIG
  if(options.fail)options.fail=cfg.images[options.fail]
  if(options.delay)options.delay=cfg.images[options.delay]||cfg.logos[options.delay]
  runInNewContext(startup,env)
  return {nodes,urls,env,api:env.SharkAssets,cfg,marks,pending,removed,loads,listeners}
}
for(const lang of ['zh','en','ja','ko','th'])for(const art of [false,true])for(const chase of [false,true]){
  const {api,cfg,nodes,urls,pending,removed,marks}=launch(lang,art,chase,{delay:chase?'chaseLoading':'bonusLoading'})
  api.attachMenu()
  await settle()
  assert.ok(!api.complete&&!removed.includes('inert'))
  assert.equal(pending.length,1)
  assert.equal(cfg.zoneIds.join(','),zones.join(','))
  const expected=chase?[cfg.images.chaseLoading]:
    [cfg.logos[lang],...Object.entries(cfg.images).filter(([k])=>k!=='logo'&&k!=='harbor').map(([,v])=>v)]
  if(art)expected.push(...zones.map(id=>cfg.thumbs[id]))
  assert.equal(urls.slice().sort().join('|'),expected.slice().sort().join('|'))
  assert.ok(chase||!nodes.opening.hidden)
  pending[0]()
  assert.ok(await api.ready)
  assert.ok(api.complete)
  assert.equal(marks.join(','),'shark:art-start,shark:art-ready')
  if(!chase){
    assert.equal(nodes.artbar['aria-valuenow'],'100')
    assert.ok(removed.includes('inert')&&nodes.opening.hidden)
    assert.equal(nodes.loadingScene.src,cfg.images.bonusLoading)
  }
  await Promise.all(expected.map(url=>api.picture(url)))
  assert.equal(urls.length,expected.length)
  cases++
}
{
  const opt={fail:'rescue'}
  const {api,cfg,nodes,urls}=launch('en',false,false,opt)
  await settle()
  assert.ok(!api.complete&&!nodes.artretry.hidden&&!nodes.opening.hidden)
  assert.equal(nodes.artbar['aria-valuenow'],'88')
  opt.fail=null
  nodes.artretry.onclick()
  assert.ok(await api.ready)
  assert.ok(!nodes.opening.hidden)
  api.attachMenu()
  assert.ok(nodes.opening.hidden)
  assert.equal(urls.length,10)
  assert.equal(urls.at(-1),cfg.images.rescue)
  cases++
}
{
  const {api,cfg,nodes,urls,listeners,env,pending}=launch('en',true,false,{delay:'en'})
  api.attachMenu()
  await settle()
  env.SharkText.lang='th'
  listeners['shark:locale']()
  await settle()
  assert.ok(urls.includes(cfg.logos.th)&&nodes.opening.hidden&&api.complete)
  pending[0]()
  await settle()
  assert.equal(nodes.artbar['aria-valuenow'],'100')
  assert.equal(urls.length,zones.length+10)
  cases++
}
{
  const {api,cfg,loads}=launch('ko',true,false,{gpu:true})
  const wrapper=api.wrap({parseAsync:async data=>({data})})
  const [a,b]=await Promise.all([wrapper.loadAsync(cfg.models.coast),wrapper.loadAsync(cfg.models.coast)])
  assert.ok(a!==b&&a.data===b.data&&a.data===cfg.models.coast)
  assert.equal(loads.length,4)
  for(const path of [cfg.packedCoast,...Object.values(cfg.models)])assert.equal(loads.filter(k=>k===path).length,1)
  cases++
}
{
  const {api,loads}=launch('zh',true,false,{gpu:true,save:true})
  await api.ready
  assert.equal(loads.length,0)
  cases++
}
for(const mode of ['ready','slow','denied','error','corrupt','save','lobby']){
  let started=0,stopped=0
  class Worker{
    constructor(){
      started++
      if(mode==='denied')throw Error('denied')
    }
    postMessage({art}){
      if(mode==='error')return this.onerror({preventDefault(){}})
      if(mode==='slow')return
      const bytes=mode==='corrupt'?8:1048576
      this.onmessage({data:{wave:new Uint8Array(bytes),surface:art?new Uint8Array(bytes):null}})
    }
    terminate(){stopped++}
  }
  const {api}=launch('zh',true,!['save','lobby'].includes(mode),{gpu:true,Worker,save:mode==='save'})
  assert.ok(await api.ready)
  assert.equal(!!api.pattern('wave'),mode==='ready')
  assert.equal(!!api.pattern('surface'),mode==='ready')
  assert.equal(started,['save','lobby'].includes(mode)?0:1)
  assert.equal(stopped,['denied','save','lobby'].includes(mode)?0:1)
  cases++
}
console.log('Startup image/cache cases passed',cases)
