const assert = require('node:assert/strict')
global.window = {}
require('../assets/js/config.js')
const {Climb} = require('../assets/js/climb.js')
for (let level=0;level<3;level++) {
  const game = new Climb(window.EVENT_CONFIG,null,()=>0)
  const s = game.state
  s.level = level
  assert(game.start())
  assert.equal(game.start(),false)
  assert.equal(game.cash(),false)
  assert(game.scout())
  assert(!game.scout())
  assert(!game.jump(0,0))
  game.random=()=>.99
  assert.equal(game.jump(0,4).kind,'safe')
  assert(!game.jump(0,4))
  const restored = new Climb(window.EVENT_CONFIG,JSON.parse(JSON.stringify(s)))
  assert.equal(restored.cash().paid,100*game.rates[0])
  assert.equal(game.jump(1,0).kind,'fall')
  assert.equal(s.coins,9900)
  game.random=()=>0
  assert(game.start())
  game.random=()=>.99
  for(let i=0;i<7;i++) assert.equal(game.jump(i,4).kind,i===6?'win':'safe')
  assert.equal(s.coins,9800+100*game.rates[6])
  assert(!game.cash())
  assert.equal(s.logs.length,2)
  s.coins = 0
  assert(!game.start())
}
console.log('PASS start / scout / duplicate / restore / cash / fall / restart / summit / empty')

const config=window.EVENT_CONFIG
for(const invalid of [{},{level:2,coins:1000,stake:100,run:{steps:[2]}},{level:-1,coins:35,stake:10}]) {
  const reset=new Climb(config,invalid,()=>0)
  assert.equal(reset.state.run,null)
  assert(reset.start())
  reset.random=()=>.99
  assert.equal(reset.jump(0,4).kind,'safe')
}
const broken=new Climb(config,{level:1,coins:30,stake:10,logs:[null,{kind:'cash',steps:'?'},5]})
assert.deepEqual(broken.state.logs,[])
assert.equal(broken.state.coins,30)
console.log('PASS corrupt saved round / invalid history / preserved valid coins')


const {mountainEvent,weatherChances}=require('../assets/js/climb.js')
for(let row=0;row<7;row++){
  const a=8+2*row, half=6+row
  assert.deepEqual(weatherChances(config,row),{slide:a,left:half,right:half})
  for(let from=0;from<5;from++){
    const counts={avalanche:0,left:0,right:0,none:0}
    for(let i=0;i<100;i++){
      const event=mountainEvent(config,row,i/100,from)
      if(!event){counts.none++;continue}
      assert.equal(event.row,row)
      assert.equal(event.from,from)
      if(event.kind==='avalanche'){counts.avalanche++;continue}
      assert.equal(event.kind,'blizzard')
      assert(event.to>=0 && event.to<5 && Math.abs(event.to-from)===1)
      counts[event.to<from?'left':'right']++
    }
    assert.deepEqual(counts,{avalanche:a,none:100-a-2*half,left:from===0?0:from===4?2*half:half,
      right:from===4?0:from===0?2*half:half})
  }
}
console.log('PASS 3500 ledge, column and roll combinations, left / right / inside edges / ordinary')
for(let level=0;level<3;level++)for(let row=0;row<7;row++){
  for(const from of [0,1,2,3,4])for(const shift of [-1,1,0,null]){
    let draws=0
    const roll=shift===null?.01:shift===0?.97:(8+2*row+(shift<0?.25:.75)*(12+2*row))/100
    const hazards=Array.from({length:7},()=>Array.from({length:level+1},(_,n)=>n))
    const save={coins:9900,level,stake:100,logs:[],run:{steps:Array(row).fill(4),hazards}}
    const g=new Climb(config,save,()=>{draws++;return roll})
    assert(!g.jump(row+1,from))
    assert.equal(draws,0)
    const r=g.jump(row,from)
    assert.equal(draws,1)
    assert.deepEqual(r.run.hazards,hazards)
    const end=shift===null?null:from===0&&shift?1:from===4&&shift?3:from+shift
    const next=shift===null?Math.max(0,row-1):row+1
    const fall=end!==null&&hazards[row].includes(end)
    const kind=shift===null?'slide':fall?'fall':next===7?'win':'safe'
    assert.equal(r.kind,kind)
    assert.equal(r.run.steps.length,fall?row:next)
    if(fall)assert.equal(r.broken,end)
    else if(shift!==null)assert.equal(r.run.steps.at(-1),end)
    const g2=new Climb(config,JSON.parse(JSON.stringify(g.state)),()=>assert.fail('reroll'))
    assert.deepEqual(g2.state,g.state)
    if(r.kind==='safe'||r.kind==='slide'){
      const expected=next>0?Math.round(g.rates[next-1]*100):0
      assert.equal(g2.reward,expected)
      const result=g2.cash()
      assert.equal(result?result.paid:0,expected)
      assert.equal(g2.state.coins,9900+expected)
      assert(!g2.cash())
    }else{
      assert.equal(r.paid,fall?0:g.rates.at(-1)*100)
      assert.equal(g2.state.coins,9900+r.paid)
      assert(!g2.cash())
    }
  }
}
console.log('PASS 420 direction / fall / slide / restore / coin checks across all levels, one draw per choice')
const legacy={coins:9900,level:0,stake:100,logs:[],run:{steps:[1,2],hazards:Array.from({length:7},()=>[0])}}
const oldGame=new Climb(config,legacy,()=>.01)
assert.deepEqual(oldGame.state.run.events,[null,null])
assert(oldGame.scout())
assert.equal(oldGame.jump(2,1).kind,'slide')
assert.equal(oldGame.reward,120)
const reload=new Climb(config,JSON.parse(JSON.stringify(oldGame.state)),()=>.97)
assert.equal(reload.scout(),false)
assert.equal(reload.jump(1,1).kind,'safe')
assert(!reload.jump(2,0))
reload.random=()=>.135
const failed=reload.jump(2,1)
assert.equal(failed.broken,0)
assert.equal(failed.paid,0)
assert.equal(failed.events.at(-1).kind,'blizzard')
assert.equal(failed.events.at(-1).to,0)
assert.deepEqual(new Climb(config,reload.state).state.logs[0].events,failed.events)
legacy.run.events=['avalanche','blizzard']
const old=new Climb(config,legacy,()=>0)
assert.equal(old.reward,150)
assert.deepEqual(old.state.run.events.map(x=>x.kind),legacy.run.events)
assert.equal(old.state.run.events[0].legacy,true)
legacy.run.events=['<img>','bad',{kind:'avalanche',row:500,from:0},{kind:'blizzard',row:0,from:2,to:'<img>'}]
assert(new Climb(config,legacy).state.run.events.every(x=>!x))
for(let i=0;i<210;i++)assert.equal(old.jump(Math.max(2-i,0),1).kind,'slide')
assert.equal(old.state.coins,9900)
assert.equal(old.reward,0)
assert.equal(old.state.run.events.length,128)
old.random=()=>.97
assert.equal(old.jump(0,3).kind,'safe')
assert.equal(old.cash().paid,120)
console.log('PASS scout survives a slide / blown onto marked ice / legacy / malformed history / repeated camp slides')
