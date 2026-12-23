import * as T from 'three'
import {onset} from './Flurry.js'
const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
export function move(cam,boxes,hands,t){
 let kick=0,lift=0,roll=0,zoom=0
 for(let [i,at] of onset.entries()){
  const dt=t-at,heavy=i===0,amp=heavy?1.9:1,sign=i%2?1:-1
  if(dt<0){zoom-=smooth((dt+.12)/.12)*.014;continue}
  let w=amp*Math.exp(-dt*16)
  kick+=sign*w*.011*Math.sin(dt*102+.6)
  lift+=.023*w*Math.sin(dt*74+.55)
  roll+=sign*w*.016*Math.cos(dt*66)
  zoom+=.068*w
 }
 cam.rotation.z=roll;cam.rotation.x=-Math.PI/15+lift;cam.rotation.y+=kick
 cam.zoom=1+zoom;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 const trail=[]
 for(let [index,hand] of hands.entries()){
  let sign=index?1:-1
  let hits=index?[3,0]:[1,2]
  let id=hits.find(i=>t-onset[i]>=-(i===0?.22:.14)&&t-onset[i]<.29)
  if(id===undefined)continue
  let heavy=id===0,dt=t-onset[id],stop=heavy?.076:.034
  let wind=heavy?.22:.14,travel=heavy?.118:.097
  let extend=sat((dt+travel)/travel)**2*(1-smooth((dt-stop)/(heavy?.22:.18)))
  let pull=smooth((dt+wind)/(wind-travel))*(1-extend)*(1-smooth((dt-stop)/.09))
  let spot=cam.worldToLocal(boxes[id].obj.position.clone())
  let end=spot.multiplyScalar((heavy?1.16:1.38)/-spot.z)
  end.y-=heavy?.088:.081;end.x+=sign*.018
  hand.position.x+=sign*.021*pull;hand.position.y-=.049*pull;hand.position.z+=.058*pull
  hand.position.lerp(end,extend)
  let elbow=new T.Vector3(sign*.46,-.74,.08),v=hand.position.clone().sub(elbow).normalize()
  hand.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),v)
  hand.rotateZ(-sign*(.35+extend*.79));hand.scale.setScalar(1+extend*(heavy?.52:.23))
  const pt=hand.position.clone().applyMatrix4(cam.projectionMatrix)
  trail.push([195*(1+pt.x),422*(1-pt.y),sign,extend,dt,heavy])
 }
 return trail
}
export function ink(c,trail,t){
 c.save();c.beginPath();c.rect(0,68,390,618);c.clip()
 const last=t-.7
 let strength=Math.max(...trail.map(p=>p[3]),0)
 let edge=c.createRadialGradient(195,418,114,195,418,349)
 edge.addColorStop(0,'#12083400');edge.addColorStop(1,'#060223')
 c.globalAlpha=.5*strength;c.fillStyle=edge;c.fillRect(0,0,390,844)
 for(let [x,y,s,k,dt,heavy] of trail){
  if(k<.01)continue
  c.save();c.translate(x,y);c.globalAlpha=k*.86
  for(let j=0;j<106;j++){
   const a=2.4*j,dist=177+(j*19%99)+13*Math.sin(t*44+j),r=dist+(j*27%135)+78
   c.rotate(a);c.beginPath();c.moveTo(dist,0);c.lineTo(r,1+j%4);c.lineTo(r,-1);c.fillStyle=j%4===0?'#fff8be':j%3===0?'#ca98ff88':'#15082bbb';c.fill();c.rotate(-a)
  }
  c.rotate(Math.atan2(657-y,195+s*188-x))
  c.globalCompositeOperation='lighter'
  for(let i of [-1,1]){
   for(let j=0;j<5;j++){
    let w=i*((heavy?71:53)+j*6),l=225+j*29
    c.beginPath();c.moveTo(-35,w*.56);c.quadraticCurveTo(22,w*1.25,l,w*.7);c.quadraticCurveTo(29,w*1.04,-35,w*.56)
    c.fillStyle=j===0?'#fff9bf':j===2?'#ff833b':'#7443fa9d';c.fill()
   }
  }
  c.restore()
 }
 if(last>.07&&last<.46){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=sat(1-(last-.07)/.39)
  for(let i=0;i<47;i++){
   let a=2.4*i,d=41+last*(i*43%440+179)
   c.save();c.translate(237+Math.cos(a)*d,485+Math.sin(a)*d+208*last*last)
   c.rotate(a+last*2);c.fillStyle=i%2?'#ffe451':'#ff9532';c.fillRect(-1,-1,3+i%7,1+i%3);c.restore()
  }c.restore()
 }
 c.restore()
}
