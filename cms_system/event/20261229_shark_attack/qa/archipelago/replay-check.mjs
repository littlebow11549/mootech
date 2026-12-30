// node --experimental-default-type=module qa/archipelago/replay-check.mjs
// Recorded inputs and announced demo phases. No recorder, WebGL or account needed.
import assert from 'node:assert/strict'
import {playback} from '../../assets/js/free/playback.js'
import {hz} from '../../assets/js/free/run-log.js'
import {zones,lapLength} from '../../assets/js/free/course.mjs'

for(const bonus of [false,true])for(const full of [false,true]){
  const track=playback(bonus,full),regions=[],cues=[],actions=new Set(),loot=new Set()
  let prev=-1
  for(let i=0;i<=track.frames;i++){
    const sample=track.at(i/hz)
    const {run,phase,shot,distance}=sample
    assert.ok(!run.ended&&distance>=prev&&Number.isFinite(run.distance))
    if(!regions.length||regions.at(-1)!==run.zone){
      regions.push(run.zone)
      cues.push(i)
    }
    if(bonus){
      actions.add(phase)
      assert.ok(Number.isFinite(shot.speed))
      if(['ready','countdown','pending'].includes(phase))assert.equal(shot.patrol,1)
    }else{
      actions.add(run.attack.type)
      if(run.supply)loot.add(run.supply.kind)
    }
    prev=distance
  }
  assert.equal(regions.join(),[...zones.keys(),0].join())
  assert.equal(track.zones.join(),cues.join())
  assert.equal(actions.size,bonus?10:12)
  if(!bonus)assert.equal(loot.size,14)
  for(let i=zones.length;i>0;i--){
    const target=track.cue(i)
    assert.ok(target<track.zones[i]/hz)
    assert.equal(track.at(target).run.zone,i-1)
    assert.equal(track.at(track.zones[i]/hz).run.zone,i%zones.length)
  }
  const first=track.at(0)
  assert.equal(first.distance,0)
  const final=track.at(track.duration)
  assert.ok(final.done&&final.distance>=lapLength&&final.run.zone===0)
  console.log({bonus,full,duration:track.duration,frames:track.frames,arrivals:cues.length})
}
