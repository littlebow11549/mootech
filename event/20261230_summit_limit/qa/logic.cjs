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
