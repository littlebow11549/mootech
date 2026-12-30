// From this event's root with Node 22+, node --experimental-default-type=module qa/archipelago/visual-cues.mjs
import assert from 'node:assert/strict'
import {direct} from '../../assets/js/bonus.js'
import {speedFans} from '../../assets/js/free/screen-fx.js'
import {take} from '../../assets/js/free/study.js'
import {zones} from '../../assets/js/free/course.mjs'
import {items,events,attacks} from '../../assets/js/free/challenge.mjs'

const keys=[...zones,...items.map(k=>'item-'+k),...events.map(k=>'event-'+k),...Object.keys(attacks).map(k=>'move-'+k),
  'boost','boat-turn','expressions','menu-run','landfall','fin-only']
assert.equal(keys.length,62)
for(const phase of ['ready','pending','between','countdown']){
  for(let i=0;i<90;i++)assert.equal(direct(phase,i/10,100,i/10,false).patrol,1)
}
assert.equal(direct('run',.8,100,5.8,false).patrol,0)
for(let i=0;i<240;i++){
  speedFans(i/60,1,(x,y,b,c,d,e,alpha)=>{
    assert.ok([x,y,b,c,d,e,alpha].every(Number.isFinite))
    assert.ok(alpha>=0&&alpha<=1)
    assert.ok(Math.hypot(x-.5,y-.45)>.17,'Boost covers the center')
  })
}
for(const key of keys){
  const play=take(key,true)
  let sampled=false
  for(let i=0;i<80;i++){
    play(i?.097:0,true,(g,dt,t,review,shot)=>{
      assert.ok(!g.ended,key)
      if(key.startsWith('move-'))sampled||=g.last?.type===key.slice(5)
      else if(key.startsWith('item-')||key.startsWith('event-'))sampled||=g.lastPickup?.kind===key.split('-')[1]&&g.lastPickup.contact
      else if(key==='fin-only')sampled||=shot?.patrol===1
      else if(key==='expressions')sampled||=!!review?.bite
      else if(key==='boost')sampled||=g.boost>0
      else if(key==='boat-turn')sampled||=!!g.steer
      else if(key==='menu-run')sampled||=!!shot?.actor
      else if(key==='landfall')sampled||=g.zone===1
      else sampled||=zones[g.zone]===key
    })
  }
  assert.ok(sampled,key)
}
for(const hz of [10,24,60]){
  const seen=new Set(),moves=new Set(),offers=new Set(),frame=take('lap',true)
  let done=false,last=-1
  for(let i=0;i<300*hz&&!done;i++){
    done=frame(1/hz,true,g=>{
      assert.ok(!g.ended)
      if(last!==g.zone){
        assert.equal((last+1)%zones.length,g.zone)
        seen.add(g.zone)
        last=g.zone
      }
      if(g.warning)moves.add(g.attack.type)
      if(g.supply)offers.add(g.supply.kind)
    })
  }
  assert.ok(done)
  assert.equal(last,0)
  assert.equal(seen.size,zones.length)
  assert.equal(moves.size,Object.keys(attacks).length)
  assert.equal(offers.size,items.length+events.length)
}
console.log('62 studies, three frame rates, all 30 sectors and the finish seam passed')
