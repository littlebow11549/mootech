// Run with Node.js from any directory. Does not require WebGL, network or a saved profile.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {Race,zones,lapLength,items,events} from '../../assets/js/free/race.mjs'
import {attacks} from '../../assets/js/free/challenge.mjs'
import {route,relativeArc,focusAt} from '../../assets/js/free/course.mjs'

function loadScript(name,context){
  context.window=context
  runInNewContext(readFileSync(new URL('../../assets/js/'+name,import.meta.url),'utf8'),context)
}

const caught=new Race(()=>.2)
caught.tick(caught.left-.3)
assert.ok(caught.input(caught.attack.side))
caught.tick(.31)
assert.ok(caught.ended)
assert.equal(caught.coins,0)
const first=new Race(()=>.2)
first.tick(first.left-.3)
assert.ok(first.input(-first.attack.side))
first.tick(.31)
assert.equal(first.coins,10)
assert.ok(first.energy>0&&first.dodges===1)

const data=new Map([['shark-rush:local:v1','{"accounts":[{"points":10000}]}']])
const storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
function openGame(){
  const ctx={localStorage:storage,sessionStorage:storage,navigator:{},Event:class {},addEventListener(){},dispatchEvent(){}}
  loadScript('coins.js',ctx)
  return ctx.SharkCoins
}
const wallet=openGame(),purchase={token:'a',stake:10}
function receipt(expected,amount){
  return (success,balance)=>{assert.equal(success,expected);assert.equal(balance,amount)}
}
assert.equal(wallet.balance(),0)
assert.equal(wallet.unlocked(),false)
wallet.spend(purchase,receipt(false,0))
wallet.earn('run',first.coins,receipt(true,10))
openGame().earn('run',first.coins,receipt(true,10))
assert.equal(wallet.unlocked(),true)
wallet.spend(purchase,receipt(true,0))
openGame().spend(purchase,receipt(true,0))
assert.equal(wallet.unlocked(),false)
wallet.settle(purchase,20,receipt(true,20))
openGame().settle(purchase,20,receipt(true,20))
wallet.settle(purchase,30,receipt(false,20))
wallet.spend({token:'b',stake:20},receipt(true,0))
wallet.settle({token:'b',stake:20},0,receipt(true,0))
assert.equal(openGame().unlocked(),false)

const profiles=[
 ['iPhone',5,true,true],['Android Mobile',5,true,true],['Macintosh',5,false,false],['iPad',5,false,false],
 ['Android Tablet',5,false,false],['Windows NT',2,false,false],['Linux x86_64',0,false,false],['',5,undefined,true]
]
for(const [ua,n,mobile,wide] of profiles){
  const viewport={dataset:{},style:{setProperty(){}}},listeners={}
  const ctx={innerWidth:390,innerHeight:844,screen:{width:390,height:844,orientation:{type:'portrait-primary'}},
    document:{querySelector:()=>viewport},navigator:{userAgent:ua,maxTouchPoints:n,userAgentData:{mobile}},
    addEventListener:(k,fn)=>listeners[k]=fn,matchMedia:()=>({matches:n>0})}
  loadScript('view.js',ctx)
  let playing=false
  const fit=ctx.bindGameView(()=>{},()=>playing)
  assert.equal(viewport.dataset.wide,'false')
  ctx.innerHeight=235;listeners.resize()
  assert.equal(viewport.dataset.wide,'false','soft keyboard')
  ctx.innerWidth=844;ctx.innerHeight=336;ctx.screen.orientation.type='landscape-secondary';listeners.resize()
  assert.equal(viewport.dataset.wide,'false',ua+' stays portrait on the picker')
  playing=true
  fit()
  assert.equal(viewport.dataset.wide,String(wide),ua+' enters a game while sideways')
  playing=false
  fit()
  assert.equal(viewport.dataset.wide,'false',ua+' comes back to the picker without resize')
  playing=true
  fit()
  assert.equal(viewport.dataset.wide,String(wide),ua+' enters again')
  ctx.innerWidth=390;ctx.innerHeight=844;ctx.screen.orientation.type='portrait-primary';listeners.pageshow()
  assert.equal(viewport.dataset.wide,'false')
}

assert.equal(new Set(zones).size,20)
assert.equal(lapLength,15000)
assert.deepEqual(zones.slice(-3),['mesa','rail','regatta'])
assert.deepEqual(route.map(x=>x.index),[...zones.keys()])
assert.equal(route.at(-1).landmark,'finish')
assert.equal(route.at(-1).weather,'rainbow')
assert.equal(route.at(-1).preset,29)
assert.equal(route.filter(port=>port.landmark==='finish').length,1)
assert.equal(relativeArc(0,lapLength-1),1)
for(let i=0;i<route.length;i++)for(const wide of [false,true]){
  first.distance=focusAt(i,wide)
  assert.equal(first.zone,i)
}
for(const hz of [24,60,120]){
  let seed=1203
  const g=new Race(()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  const seen=new Set(),ports=new Set(),moves=new Set()
  let frame=0
  while(g.distance<lapLength+10){
    assert.ok(++frame<1200*hz&&!g.ended)
    ports.add(g.zone);moves.add(g.attack.type)
    if(g.canSteer){
      seen.add(g.supply.kind)
      assert.ok(g.input(g.supply.side))
      assert.equal(g.canSteer,false)
    }
    if(g.canDodge)assert.ok(g.input(g.heading(-g.attack.side||1)))
    g.tick(1/hz)
    assert.ok(g.energy>=0&&g.energy<=100&&g.stamina>=0&&g.stamina<=100)
  }
  assert.equal(g.zone,0)
  assert.ok(g.lap===2&&g.rests>0&&g.dodges>0&&g.collected>0&&g.cleared>0)
  assert.equal(ports.size,zones.length)
  assert.equal(moves.size,12)
  for(const name of Object.keys(attacks))assert.ok(moves.has(name),name)
  for(const id of [...items,...events])assert.ok(seen.has(id),id)
  assert.equal(seen.size,14)
}
console.log('Shark Rush · wallet, controls, 20 areas, 12 attacks, 8 items, 6 encounters OK')
