import * as T from 'three'
import {writeFileSync} from 'node:fs'
const camera=new T.PerspectiveCamera(65,390/844,.02,160)
camera.position.y=1.55;camera.rotation.order='YXZ';camera.rotation.x=-12*Math.PI/180
function project(p,yaw){
 camera.rotation.y=-yaw;camera.updateMatrixWorld()
 const v=p.clone().project(camera)
 return [(1+v.x)*195,(1-v.y)*422]
}
let records=['distance,angle,x,y,reverseErrorPx']
for(const [r,y,angles] of [[3,.62,[8,25,42]],[5.6,1.05,[10,28,46]],[10,1.85,[5,17,39,50]]]){
 for(const sign of [-1,1])for(const deg of angles){
  const angle=deg*sign*Math.PI/180,pos=new T.Vector3(r*Math.sin(angle),y,-r*Math.cos(angle))
  const [x,v]=project(pos,angle)
  let err=0
  for(let i=0;i<8;i++){
   project(pos,.92);project(pos,-.92)
   const [u,w]=project(pos,angle)
   err=Math.max(err,Math.hypot(x-u,v-w))
  }
  if(Math.abs(x-195)>1||v<65||v>687||err>.01)throw new Error('projection')
  records.push([r,deg*sign,x.toFixed(2),v.toFixed(2),err].join(','))
 }
}
writeFileSync('review/Camera.csv',records.join('\n'))
