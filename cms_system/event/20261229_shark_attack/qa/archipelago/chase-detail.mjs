// node --experimental-default-type=module qa/archipelago/chase-detail.mjs
// Exercise the actual model parts, not an image comparison or a GPU benchmark.
import assert from 'node:assert/strict'
import * as T from '../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {items,events,attacks} from '../../assets/js/free/challenge.mjs'
import {lacquer} from '../../assets/js/free/workshop.js'
import {supplyModel} from '../../assets/js/free/supplies.js'
import {eventModel} from '../../assets/js/free/encounters.js'
import {choreography} from '../../assets/js/free/choreography.js'
import {take} from '../../assets/js/free/study.js'
import {wavePattern,engrave} from '../../assets/js/free/surface-patterns.js'
import {createHash} from 'node:crypto'

const wave=wavePattern(512),relief=engrave(wave)
const sha=data=>createHash('sha256').update(data).digest('hex')
assert.equal(sha(wave),'dc90614403b253e4ed768bd6e86b59753088931b2fa292f8694d329ce0493c92')
assert.equal(sha(relief),'9c21a1c39d528f5bd6ebb2bad7d2d1ad7396d2fed2aa9bf25ace963ea2b299de')
const shader=lacquer()
let types=0,geometry=0,faces=0,frames=0
for(const [keys,make] of [[items,supplyModel],[events,eventModel]])for(const kind of keys){
  const group=new T.Group()
  const animate=make(group,shader,kind)
  const sizes=new T.Vector3()
  for(let i=0;i<=60;i++){
    animate(i/25,i/60,i<30?-1:1)
    group.updateMatrixWorld()
    group.traverse(o=>{
      assert.ok(o.matrixWorld.elements.every(Number.isFinite),kind)
      if(!i&&o.isMesh){
        const g=o.geometry
        for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),kind)
        faces+=(g.index?.count||g.attributes.position.count)/3
        geometry++
      }
    })
  }
  new T.Box3().setFromObject(group).getSize(sizes)
  assert.ok(Math.min(sizes.x,sizes.y,sizes.z)>.04,kind)
  types++
}
assert.equal(types,14)
const flat={pose:[0,0,0,0,0,0,0]}
for(const wide of [false,true])for(const id of Object.keys(attacks)){
  const demo=take('move-'+id,wide),attempts=new Set()
  for(let i=0;i<360;i++){
    demo(1/30,wide,(race,dt,crash)=>{
      const pose=choreography(race,race.time,crash,flat,wide,false)
      const still=choreography(race,race.time,crash,flat,wide,true)
      assert.ok(Object.values(pose).flat().every(Number.isFinite),id)
      assert.ok(pose.spray<=2.45&&pose.hit<=1&&pose.hit>=0,id)
      assert.ok(!still.stageRoll&&!still.up&&!still.surge,id)
      assert.equal(race.ended,false)
      if(!race.last&&!race.warning)assert.equal(pose.side,0)
      if(race.warning)attempts.add(race.attack.side)
      frames++
    })
  }
  assert.equal(attempts.size,id==='front'?1:2)
}
console.log({types,geometry,faces,frames})
