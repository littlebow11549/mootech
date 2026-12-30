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
  assert.equal(game.jump(0,4).kind,'safe')
  assert(!game.jump(0,4))
  const restored = new Climb(window.EVENT_CONFIG,JSON.parse(JSON.stringify(s)))
  assert.equal(restored.cash().paid,100*game.rates[0])
  assert.equal(game.jump(1,0).kind,'fall')
  assert.equal(s.coins,9900)
  assert(game.start())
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
  assert.equal(reset.jump(0,4).kind,'safe')
}
const broken=new Climb(config,{level:1,coins:30,stake:10,logs:[null,{kind:'cash',steps:'?'},5]})
assert.deepEqual(broken.state.logs,[])
assert.equal(broken.state.coins,30)
console.log('PASS corrupt saved round / invalid history / preserved valid coins')

const {mountainEvent}=require('../assets/js/climb.js')
for(let row=0;row<7;row++){
  const a=8+2*row,b=12+2*row
  const events=Array.from({length:100},(_,i)=>mountainEvent(config,row,i/100))
  assert.deepEqual(events,[...Array(a).fill('avalanche'),...Array(b).fill('blizzard'),...Array(100-a-b).fill(null)])
}
for(let level=0;level<3;level++){
  const rewards=[]
  for(const roll of [.01,.22,.99]){
    let calls=0
    const g=new Climb(config,null,()=>{calls++;return 0})
    g.state.level=level
    g.start()
    const initial=calls
    g.random=()=>{calls++;return roll}
    assert(g.scout())
    assert.equal(g.jump(0,0),false)
    assert.equal(calls,initial)
    for(let i=0;i<7;i++){
      const result=g.jump(i,4)
      assert.equal(result.run.events[i],mountainEvent(config,i,roll))
      assert.equal(g.jump(i,4),false)
      assert.equal(calls,initial+i+1)
    }
    assert.equal(g.state.logs[0].events.length,7)
    rewards.push(g.state.coins)
    assert(g.start())
    assert.deepEqual(g.state.run.events,[])
  }
  assert.equal(new Set(rewards).size,1)
}
const legacy={coins:9900,level:0,stake:100,logs:[],run:{steps:[1],hazards:Array.from({length:7},()=>[0])}}
const oldGame=new Climb(config,legacy,()=>.13)
assert.deepEqual(oldGame.state.run.events,[null])
assert.equal(oldGame.jump(1,1).kind,'safe')
const reload=new Climb(config,JSON.parse(JSON.stringify(oldGame.state)),()=>0)
assert.deepEqual(reload.state.run.events,[null,'blizzard'])
const failed=reload.jump(2,0)
assert.deepEqual(failed.events,[null,'blizzard','avalanche'])
assert.equal(failed.paid,0)
assert.equal(new Climb(config,reload.state).state.logs[0].events[2],'avalanche')
legacy.run.events=['<img onerror=bad()>','blizzard']
assert.deepEqual(new Climb(config,legacy).state.run.events,[null])
console.log('PASS 700 event intervals / one roll per step / scout / probabilities independent of reward / legacy, reload and history')
