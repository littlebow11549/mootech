import * as T from 'three'
const sat=x=>Math.max(0,Math.min(1,x))
const ease=x=>sat(x)**2*(3-2*sat(x))
export function kickModel(cam,reference){
 const leg=reference.clone(true)
 leg.name='SweepFoot_Proxy'
 cam.add(leg)
 return function kick(l,r,t,active){
  leg.visible=active&&t>-.68&&t<.64
  if(!leg.visible)return
  let wind=ease((t+.69)/.39),sweep=ease((t+.33)/.395),returning=ease((t-.105)/.545)
  let arc=Math.sin(sweep*Math.PI),k=wind*(1-returning)
  cam.rotation.z+=k*(.088-.20*sweep)
  cam.rotation.y+=.058*k*(.5-sweep)
  for(let [side,hand] of [[-1,l],[1,r]]){
   hand.position.x+=side*k*.096
   hand.position.y+=k*(side===1?.162:.125)
   hand.rotateZ(-side*k*.64)
   hand.scale.multiplyScalar(1-k*.25)
  }
  const x=.345-.69*sweep+.32*returning
  const y=-.554+(.395+.065*arc+.049*sweep)*k
  leg.position.set(x,y,-1.27-.27*arc)
  const dir=leg.position.clone().sub(new T.Vector3(.36,-.58,.055)).normalize()
  leg.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),dir)
  leg.rotateZ(1.24+.77*sweep)
  leg.scale.set(1.43,1.43,1.74)
 }
}
