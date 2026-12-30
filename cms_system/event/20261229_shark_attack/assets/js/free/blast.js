import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {sin,cos,tau,smooth,dice} from './sea.js?v=sr29'

// A single impact envelope drives the light, pressure front and debris. A
// late plume follows the bow without moving the blast centre with the flip.
export function burst(scene,revised=false){
  const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
  const count=reduce?108:revised?488:346,rand=dice(432),obj=new T.Object3D(),color=new T.Color()
  const fire=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial(),count)
  const smokeColor=new T.Color(0x374561),fireColor=new T.Color(0xff3907)
  const flash=new T.PointLight(0xffb64c,0,17)
  const pressure=new T.Mesh(new T.TorusGeometry(1,.047,9,84),
    new T.MeshBasicMaterial({color:0xfff4a7,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  pressure.rotation.x=Math.PI/2
  const impact=new T.Group();impact.add(fire,flash,pressure);scene.add(impact)
  const bowWave=pressure.clone()
  bowWave.material=pressure.material.clone()
  bowWave.material.color.setHex(0x9dfbff)
  bowWave.visible=false
  impact.add(bowWave)
  const seeds=Array.from({length:count},()=>[tau*rand(),rand(),rand(),rand(),rand()])
  let prev=-1
  fire.frustumCulled=false;impact.visible=false
  return (t,boat)=>{
    impact.visible=t>=0&&t<1.6
    if(!impact.visible){prev=-1;return}
    if(prev<0||t<prev)impact.position.set(boat.x,0,boat.z)
    prev=t
    flash.position.set(0,1.13,0)
    flash.intensity=(reduce?12:103)*(1-smooth(.06,.6,t))
    const wave=.3+8.9*(1-Math.exp(-3.5*t))
    pressure.scale.set(wave,wave,1.4)
    pressure.position.y=.18+.31*sin(t*6)
    if(revised&&!reduce){
      const pulse=smooth(.063,.25,t)*(1-smooth(.31,1.04,t))
      bowWave.visible=pulse>.01
      bowWave.material.opacity=pulse*.73
      bowWave.position.y=.075+.86*pulse
      bowWave.scale.setScalar(.2+4.66*(1-Math.exp(-3.41*t)))
      pressure.scale.multiplyScalar(1.19)
      flash.intensity*=1.21
    }
    pressure.material.opacity=(reduce?.27:.88)*(1-smooth(.14,.78,t))
    for(let i=0;i<count;i++){
      const [a,r,h,spin,jitter]=seeds[i],q=i/count
      const smoke=q<.12,flame=q>=.12&&q<.33,foam=q>.76
      const age=Math.max(0,t-(smoke?.17:flame?.12:.055)*r)
      const duration=smoke?1.38:flame?.52+.34*jitter:foam?.76:.89+.43*spin
      const speed=(smoke?2.1:flame?4.5:foam?8.1:9.3)*(.26+.88*r)
      const radius=speed*age*(1-.26*age)*(revised&&!reduce?1.17:1)
      const high=smoke?.42+age*(3.1+h*3.9):.41+(flame?9.45:foam?7.2:13.8)*(.35+.74*h)*age-8.61*age*age
      const shape=(smoke?1.16:flame?.97:foam?.092:.069)*(.52+.78*jitter)
      const size=shape*smooth(0,smoke?.39:.068,age)*(1-smooth(duration*.37,duration,age))*(reduce?.78:revised?1.37:1)
      obj.position.set(radius*cos(a),high,.76*radius*sin(a))
      obj.scale.set(size,size*(foam?1.8:smoke?1.03:flame?1.23:4.5),size)
      obj.rotation.set(.32*spin,spin*age*4,-a);obj.updateMatrix();fire.setMatrixAt(i,obj.matrix)
      color.setHex(foam?0xb7f9ff:smoke?0xff9325:flame?0xffef75:0xfff7bf)
      if(!foam)color.lerp(smoke?smokeColor:fireColor,smooth(.035,duration*.67,age))
      fire.setColorAt(i,color)
    }
    fire.instanceMatrix.needsUpdate=fire.instanceColor.needsUpdate=true
  }
}
