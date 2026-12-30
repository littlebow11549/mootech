import {aureole} from './aureole.js?v=sr29'
import {exhaust} from './exhaust.js?v=sr33'
import * as T from '../../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {vertex,fragment} from './materials.js?v=sr36'
import {supply} from './supply.js?v=sr36'
import {anchor,authored,finishPort} from './navigation.js?v=sr36'
import {route,lapLength} from '../course.mjs?v=sr36'

const radius=lapLength/(Math.PI*2)
function createPort(data,index,shared,visibility){
  const {positions,colors,params,normals,faces,size,pixels}=data
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(positions,3))
  geometry.setAttribute('paint',new T.BufferAttribute(colors,4,true))
  geometry.setAttribute('local',new T.BufferAttribute(params,3))
  geometry.setAttribute('normal',new T.BufferAttribute(normals,3,true))
  geometry.setIndex(new T.BufferAttribute(faces,1))
  geometry.computeBoundingSphere()
  const field=new T.DataTexture(pixels,size,size)
  field.magFilter=T.LinearFilter;field.minFilter=T.LinearFilter;field.needsUpdate=true
  const material=new T.ShaderMaterial({
    uniforms:{...shared,railTravel:{value:0},exposure:visibility,field:{value:field}},side:T.DoubleSide,
    alphaToCoverage:true,vertexShader:vertex,fragmentShader:fragment
  })
  const mesh=new T.Mesh(geometry,material)
  mesh.name='Port · '+route[index].id
  mesh.userData.index=index
  mesh.layers.enable(5)
  aureole(mesh,data.glare,shared,visibility)
  for(const cloud of data.clouds)mesh.add(exhaust(cloud,shared,visibility))
  return mesh
}
function release(mesh){
  for(const cloud of mesh.children){
    cloud.geometry.dispose()
    cloud.material.uniforms.gas?.value.dispose()
    cloud.material.dispose()
  }
  mesh.geometry.dispose()
  mesh.material.uniforms.field.value.dispose()
  mesh.material.dispose()
}
// Construction and baking happen off the render thread. Only the current
// port is resident on this WebGL context. We retain the previous draw while
// a gallery seek is pending and only the latest seek can replace the port.
export async function loadPorts(start=0){
  const first=anchor(start)
  const initial=first.active?await supply(first.area):null
  return (scene,shared)=>{
    const visibility={value:1}
    const bay=new T.Group()
    bay.name='Harbours'
    let port,request,requested
    function install(data,index){
      const mesh=createPort(data,index,shared,visibility)
      bay.add(mesh)
      if(port){bay.remove(port);release(port)}
      port=mesh
    }
    if(initial)install(initial,first.area)
    function prepare(distance){
      const {area,active}=anchor(distance)
      if(requested===area)return request
      requested=area
      if(!active||area===port?.userData.index)return request=null
      request=supply(area).then(data=>{
        if(requested===area){install(data,area);request=null}
      }).catch(error=>{
        if(requested===area){requested=undefined;request=null}
        throw error
      })
      return request
    }
    let warm=-1,lastYard=null,heldAt=0
    function update(distance,halfWidth){
      const {area,arc,light,harbor,next,toNext}=anchor(distance)
      if(next!==warm&&next!==area&&next<authored&&toNext<574){
        warm=next
        supply(next).catch(()=>{warm=-1})
      }
      if(area!==requested)prepare(distance)?.catch(console.warn)
      const current=port?.userData.index===area
      bay.visible=current&&light>.001
      if(!bay.visible)return 0
      visibility.value=light
      // The bridge crossing follows the actual run. A view held open in
      // the 3D gallery keeps the train, wheels and stack moving in real time.
      if(area===18){
        const time=shared.seconds.value
        if(lastYard!==arc)heldAt=time
        port.material.uniforms.railTravel.value=arc*.264+(time-heldAt)*4.53
        lastYard=arc
      }else lastYard=null
      const squeeze=Math.min(1,Math.max(0,(.58-halfWidth)/.37))
      const narrow=squeeze*squeeze*(3-2*squeeze)
      // The Bonus camera looks down toward the bow. Recess the grandstand
      // to leave the double pennant and the entire star inside that frame.
      const finishInset=area===finishPort?shared.bonusLens.value*17.3*(1-narrow):0
      const depth=-finishInset-(area===2?111:area===6?116:area===8?61:area===11?46:area===13?57:area===16?81:area===finishPort?53:93)*narrow
      const travel=arc*.708
      const a=travel/radius
      bay.position.set(radius*(Math.cos(a)-1)+depth*Math.sin(a),0,-radius*Math.sin(a)+depth*Math.cos(a))
      bay.rotation.y=a
      bay.scale.set(1-(area===2?.442:area===16?.456:.31)*narrow,1,1)
      return harbor
    }
    bay.userData={visibility,detailed:true,prepare,update}
    scene.add(bay)
    return bay
  }
}
