// Run with node from the activity folder. No WebGL context or graphics driver needed.
import assert from 'node:assert/strict'
import * as T from '../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {makeCircuit} from '../../assets/js/free/circuit.js'
import {route} from '../../assets/js/free/course.mjs'
import {Race, zones, lapLength, sectorLength} from '../../assets/js/free/race.mjs'
const scene=new T.Scene(),bay=new T.Group(),race=new Race()
bay.userData.visibility={value:1}
const shared={air:{value:new T.Vector4()},optics:{value:new T.Vector4()},zenith:{value:new T.Vector3()},tint:{value:new T.Vector3()},haze:{value:new T.Vector3()},climate:{value:new T.Vector4()},flash:{value:0},seconds:{value:0}}
const update=makeCircuit(scene,bay,shared)
const found=new Set()
let maxVisible=0
function snapshot(distance,wide){
  race.distance=distance
  update(race,wide,new T.PerspectiveCamera(),3)
  const meshes=scene.children.filter(m=>m.isMesh&&m.visible)
  maxVisible=Math.max(maxVisible,meshes.length)
  for(const mesh of meshes)found.add(mesh.name)
  return [shared.air.value.toArray(),shared.optics.value.toArray(),shared.zenith.value.toArray(),
    shared.climate.value.toArray(),shared.tint.value.toArray(),shared.haze.value.toArray(),
    ...meshes.concat(bay).filter(m=>m.visible).map(m=>[m.name,...m.position.toArray(),...m.scale.toArray(),m.rotation.y])]
}
for(const wide of [false,true]){
  for(let d=0;d<lapLength;d+=5){
    const current=snapshot(d,wide)
    assert.deepEqual(current,snapshot(d+lapLength,wide))
    assert.ok(current.length>6)
  }
  for(let i=1;i<=zones.length;i++){
    const edge=sectorLength*i,pre=snapshot(edge-.01,wide),post=snapshot(edge,wide)
    for(let j=0;j<6;j++)pre[j].forEach((x,k)=>assert.ok(Math.abs(x-post[j][k])<1e-6))
  }
  console.log(wide?'Landscape':'Portrait',maxVisible,'visible stations max, lap transforms and environment boundaries OK')
}
// The inbound harbor must stay on center. In portrait a curved approach
// previously brought the camera through the island at 3587 m.
for(const wide of [false,true]){
  for(let d=lapLength-206;d<=lapLength;d++){
    snapshot(d,wide)
    assert.ok(bay.visible)
    assert.equal(Math.abs(bay.position.x),0)
    assert.equal(Math.abs(bay.rotation.y),0)
  }
}
console.log('Inbound quay aligned in both orientations')

assert.equal(zones.length,20)
assert.equal(lapLength,15000)
const expected=new Set(route.flatMap(r=>[r.landmark,r.shore,r.accent,r.horizon]))
assert.deepEqual(found,expected)
assert.equal(found.size,52)
assert(maxVisible<=16)
