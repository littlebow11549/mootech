// Short-lived geometry in the same lit scene as the runtime boat and shark.
import * as T from '../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {mergeGeometries} from '../../../20261222_porters_surprise/assets/js/vendor/BufferGeometryUtils.js'
import {sin,cos,PI,tau,smooth,dice} from './free/sea.js?v=sr09'

// Loft the keel, gunwale and cabin between transverse sections, stern to bow.
function loft(sections){
  const vertices=[],indices=[]
  for(const [z,bottom,deck,base,beam] of sections){
    const i=vertices.length/3
    vertices.push(-base,bottom,z,base,bottom,z,beam,deck,z,-beam,deck,z)
    if(i)for(let j=0;j<4;j++){
      const a=i+j,b=i+(j+1)%4
      indices.push(a-4,b-4,b,a-4,b,a)
    }
  }
  const i=vertices.length/3-4
  indices.push(0,2,1,0,3,2,i,i+1,i+2,i,i+2,i+3)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(indices)
  return geo.toNonIndexed()
}
function rescueCraft(scene){
  const boat=new T.Group(),parts=[]
  scene.add(boat)
  const white=0xfffbef,orange=0xff420a,navy=0x063077,glass=0x0579ab
  function part(g,c,x=0,y=0,z=0){
    if(g.index)g=g.toNonIndexed()
    g.deleteAttribute('uv')
    g.computeVertexNormals()
    const a=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
    const tint=new T.Color(c)
    for(let i=0;i<a.count;i++)a.setXYZ(i,tint.r,tint.g,tint.b)
    g.setAttribute('color',a);g.translate(x,y,z)
    parts.push(g)
  }
  const box=(color,x,y,z,w,h,l)=>part(new T.BoxGeometry(w,h,l),color,x,y,z)
  part(loft([[-2.64,-.5,.66,.8,1.1],[.55,-.6,.67,.85,1.19],[1.8,-.51,.76,.41,.91],[3.35,.28,.94,.03,.04]]),white)
  part(loft([[-2.68,.34,.54,1.05,1.12],[.56,.34,.56,1.14,1.21],[1.84,.42,.66,.84,.95],[3.38,.7,.88,.05,.07]]),orange)
  part(loft([[-2.71,.61,.72,1.16,1.15],[.57,.62,.73,1.24,1.23],[1.86,.72,.83,.98,.96],[3.4,.89,1,.07,.06]]),navy)
  box(white,0,1,-.14,1.92,.69,2.95)
  part(loft([[-1.56,1.29,2.21,.89,.83],[.46,1.29,2.21,.94,.86],[1.33,1.29,2.21,.75,.62]]),glass)
  for(const x of [-1,1]){
    for(const z of [-1.48,-.43,.47])box(white,x*.885,1.79,z,.1,.95,.11)
    part(new T.TorusGeometry(.283,.09,8,24).rotateY(PI/2),orange,x*.99,1.21,-1.07)
    for(const k of [-1,1])box(white,x,1.21+k*.28,-1.07,.18,.17,.16)
    box(orange,x*.978,1.04,.36,.04,.53,.17)
    box(orange,x*.98,1.04,.36,.04,.17,.52)
    for(const z of [1.35,1.94,2.53]){
      const dx=1.07-(z-1.35)*.49
      box(white,x*dx,1,z,.044,.47,.044)
    }
    part(new T.CylinderGeometry(.035,.035,1.43,8).rotateX(PI/2).rotateY(-.45*x),white,.78*x,1.22,1.9)
  }
  box(white,0,1.75,1.33,.12,.91,.09)
  box(white,0,2.23,-.18,2.15,.16,3.23)
  box(orange,0,2.33,-.23,2,.08,3.05)
  box(navy,0,2.7,-.5,.1,.83,.12)
  box(white,0,2.94,-.5,1.35,.13,.2)
  const hull=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.36}))
  boat.add(hull)
  const beacon=new T.Mesh(new T.SphereGeometry(.22,12,8),new T.MeshBasicMaterial({color:0xff3923}))
  beacon.position.set(0,2.51,.74);boat.add(beacon)
  const spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xdfffff}),150)
  const o=new T.Object3D(),rand=dice(314)
  const jet=Array.from({length:spray.count},()=>[rand(),rand(),rand()])
  spray.frustumCulled=false
  boat.add(spray)
  return (p,time)=>{
    boat.visible=p>=0
    if(!boat.visible)return
    const z=-14+14*smooth(.01,.49,p)+2*p+17*smooth(.64,1,p)
    boat.position.set(5-2.16*sin(PI*p),.09*sin(6*time),z)
    boat.rotation.set(-.055,-.38+.83*p,.078*cos(8*time))
    for(let i=0;i<jet.length;i++){
      const [a,b,c]=jet[i],u=(a+time*1.4)%1,side=i%2?1:-1
      o.position.set(side*(1.05+u*(b+1.24)),.06+sin(u*PI)*.46*b,1.1-c*4-u*4.27)
      o.scale.setScalar((1-u)*(.035+c*.11))
      o.updateMatrix();spray.setMatrixAt(i,o.matrix)
    }
    spray.instanceMatrix.needsUpdate=true
    beacon.material.color.setHex(sin(30*time)>0?0xff2800:0x96faff)
  }
}
function burst(scene){
  const count=122,rand=dice(432),obj=new T.Object3D(),color=new T.Color()
  const chips=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.9,emissive:0x471603}),count)
  const soot=new T.Color(0x3b4a62),flame=new T.Color(0xff3200)
  chips.frustumCulled=false
  const flash=new T.PointLight(0xffa52a,0,11)
  const seeds=Array.from({length:count},()=>[rand()*tau,rand(),rand(),rand()])
  scene.add(chips,flash)
  return (t,boat)=>{
    flash.visible=chips.visible=t>=0&&t<1.13
    if(!chips.visible)return
    flash.position.set(boat.x,1.3,4.5)
    flash.intensity=64*(1-smooth(.06,.52,t))
    for(let i=0;i<count;i++){
      const [a,r,h,spin]=seeds[i],f=Math.max(0,t-.12*r)
      const smoke=i<26,ember=i>63,speed=(smoke?2.1:ember?6:3.4)*(r+.4)
      const size=(smoke?.55:ember?.049:.5)*(.57+h)*smooth(0,.084,f)*(1-smooth(smoke?.45:.11,smoke?1.02:ember?.86:.59,f))
      obj.position.set(boat.x+speed*f*cos(a),.36+(smoke?2.7:7.7)*h*f-(smoke?0:4)*f*f,4.15+speed*f*sin(a))
      obj.scale.set(size,size*(ember?3:.94),size)
      obj.rotation.set(a,spin*t*4,-a);obj.updateMatrix();chips.setMatrixAt(i,obj.matrix)
      color.setHex(smoke?0xffae32:ember?0xfff694:0xffee50)
      color.lerp(smoke?soot:flame,smooth(.11,.46,f))
      chips.setColorAt(i,color)
    }
    chips.instanceMatrix.needsUpdate=chips.instanceColor.needsUpdate=true
  }
}
export function makeEffects(scene){
  const assist=rescueCraft(scene),fire=burst(scene)
  return (shot,time,boat)=>{assist(shot.rescue,time);fire(shot.burst,boat)}
}
