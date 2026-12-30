// From the activity root, Node 22+
// node --experimental-default-type=module qa/archipelago/coasts.mjs
// Uses the live scene graph and matrices. It does not measure GPU frame time.
import assert from 'node:assert/strict'
import * as T from '../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {makeCircuit} from '../../assets/js/free/circuit.js'
import {lapLength,route} from '../../assets/js/free/course.mjs'
import {makeWater} from '../../assets/js/free/sea.js'
import {mapFinishes} from '../../assets/js/free/finishes.js'
import {waterMirror} from '../../assets/js/free/reflections.js'

const scene=new T.Scene(),cam=new T.PerspectiveCamera(51,.46,.15,1400)
const {uniforms}=makeWater(scene,true),port=new T.Group()
port.userData.visibility={value:1}
scene.add(port)
uniforms.surfaceMap={value:mapFinishes(uniforms.noiseTex.value)}
assert.equal(uniforms.surfaceMap.value.image.data.length,4*512*512)
const circuit=makeCircuit(scene,port,uniforms,true)
const tested=new Set(),point=new T.Vector3(),ends=[]
let closest=Infinity,peak=0,frames=0,testedVertices=0
for(let d=0;d<=lapLength;d+=7.5){
  for(const ratio of [.45,1.77]){
    cam.aspect=ratio
    cam.fov=ratio>1?50:51
    cam.updateProjectionMatrix()
    cam.position.set(0,5,16)
    cam.lookAt(0,1.56,0)
    circuit({distance:d},ratio>1,cam,d/25)
    const shown=scene.children.filter(o=>o.visible&&o.isMesh&&o.name)
    assert.ok(shown.length>2,'No coastline at '+d)
    if(!d||d===lapLength){
      const state=JSON.stringify([shown.map(o=>[o.name,o.matrix.elements,o.position.toArray()]),
        port.position.toArray(),uniforms.tint.value.toArray(),uniforms.haze.value.toArray()])
      if(!d)ends.push(state)
      else assert.equal(state,ends.shift())
    }
    let total=0
    for(const mesh of shown){
      const {name,geometry:g}=mesh
      assert.ok(mesh.matrix.elements.every(Number.isFinite),name)
      total+=g.index.count/3
      if(!tested.has(name)){
        for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite),name)
        tested.add(name)
      }
      if(name==='Hinterland'||mesh.position.z< -60||Math.abs(mesh.position.x)>80)continue
      const {position,motion}=g.attributes,b=g.boundingSphere
      if(Math.abs(mesh.position.x)>(b.radius+Math.abs(b.center.x))*mesh.scale.x+14)continue
      for(let j=0;j<position.count;j++){
        if(motion?.getX(j)===3)continue // Non-solid water foam.
        point.fromBufferAttribute(position,j).applyMatrix4(mesh.matrix)
        testedVertices++
        if(point.y<-.3||point.y>6||point.z< -10||point.z>17)continue
        closest=Math.min(closest,Math.abs(point.x))
        assert.ok(closest>=5.65,name+' at '+d+' m intrudes into lane')
      }
    }
    peak=Math.max(peak,total)
    frames++
  }
}
for(const zone of route){
  assert.ok(tested.has(zone.landmark),zone.id)
  assert.ok(tested.has('bank-'+zone.index),zone.id)
}
assert.equal(ends.length,0)
assert.ok(peak<350000)
let count=0,target=null,alpha=.47
const rgb=new T.Color(0x1667ab)
const mock={
  getRenderTarget:()=>target,
  setRenderTarget:v=>{target=v},
  getClearAlpha:()=>alpha,
  getClearColor:out=>out.copy(rgb),
  setClearColor:(v,a)=>{alpha=a;rgb.set(v)},
  render:(s,camera)=>{
    assert.equal(s,scene)
    assert.equal(camera.layers.mask,32)
    assert.equal(camera.position.y,-cam.position.y)
    assert.ok(uniforms.mirrorClip.value.elements.every(Number.isFinite))
    assert.ok(target)
    count++
    if(count===3)throw Error('simulated GPU error')
  }
}
const mirror=waterMirror(mock,scene,uniforms)
mirror(cam,0,1)
mirror(cam,.03,1)
mirror(cam,.21,.61)
assert.equal(count,1)
assert.equal(uniforms.mirrorMix.value,0)
mirror(cam,.32,.97)
assert.equal(count,2)
let caught=false
try{mirror(cam,.65,1)}catch(e){caught=e.message==='simulated GPU error'}
assert.ok(caught)
assert.equal(target,null)
assert.equal(alpha,.47)
assert.equal(rgb.getHex(),0x1667ab)
console.log({frames,peak,closest,testedVertices,geometries:tested.size})
