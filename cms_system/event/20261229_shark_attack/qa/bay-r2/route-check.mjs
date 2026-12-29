import {strict as assert} from 'node:assert'
import {Race,lapLength,sectorLength} from '../../assets/js/free/race.mjs'
import {relativeArc} from '../../assets/js/free/circuit.js'
const run=new Race(()=>.1)
for(let i=0;i<3;i++){
  run.tick(run.left-.1)
  assert(run.input(1));run.tick(.1)
  assert.equal(run.fierce,i===2)
}
assert.equal(run.energy,100)
for(const edge of [750,1500,2250,3000,3750,7500]){
  const trial=Object.assign(new Race(()=>.1),run,{distance:edge-4})
  const before=trial.score
  assert(trial.input(0));trial.tick(.1)
  assert.equal(trial.distance,edge+1)
  assert.equal(trial.lap,1+Math.floor(edge/lapLength))
  assert.equal(trial.zone,edge/sectorLength%5)
  assert.equal(trial.score,before+5)
  assert.equal(trial.combo,3);assert(trial.fierce)
  console.log(edge,'boost OK',trial.lap,trial.zone,trial.combo,trial.energy)
}
for(let d=0;d<3750;d+=5){
  for(const marker of [0,280,1160,2470,3080]){
    assert.equal(relativeArc(marker,d),relativeArc(marker,d+lapLength))
  }
}
const before=run.dodges
run.tick(run.left-.1);assert(run.input(0));run.tick(.11)
assert.equal(run.dodges,before)
run.reset();assert(!run.fierce);assert.equal(run.lap,1)
console.log('750 samples × 5 landmarks. Reset and protected hit OK.')
