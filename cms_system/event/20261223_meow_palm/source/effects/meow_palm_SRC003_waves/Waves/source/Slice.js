import * as T from 'three'
export function slicing(scene,renderer,wood,gold){
 renderer.localClippingEnabled=true
 const halves=[]
 for(let i=0;i<3;i++)for(let sign of [-1,1]){
  let mesh=(i===2?gold:wood).clone(true),plane=new T.Plane()
  mesh.traverse(o=>{
   if(!o.material)return
   const m=o.material.clone();m.clippingPlanes=[plane];m.onBeforeCompile=o.material.onBeforeCompile;o.material=m
  })
  const cut=new T.Mesh(new T.BoxGeometry(.966,.026,.966),new T.MeshBasicMaterial({color:0xb6ffff}))
  mesh.add(cut);scene.add(mesh)
  halves.push({mesh,plane,sign,cut,i})
 }
 return (t,delay,active)=>{
  halves.forEach(({mesh,plane,sign,cut,i})=>{
   const a=t-(i?delay:0),side=[0,-1,1][i],u=Math.max(0,a-.029)
   mesh.visible=active&&a<.69
   if(!mesh.visible)return
   let scale=[.82,.79,.79][i]*Math.min(1,(.69-a)/.24)
   mesh.scale.setScalar(scale)
   mesh.position.set(side*1.022+u*(side*.46+sign*.35),1.09+sign*(u*2.96+.016*(u>0))-4.8*u*u,-5.58+u*(sign*.45-.82))
   mesh.rotation.set(.044+sign*u*2.3,-.175*side+.12+u*sign,.034*side+sign*u*(side||-.6)*1.68)
   mesh.updateMatrixWorld()
   plane.setFromNormalAndCoplanarPoint(new T.Vector3(0,sign,0).applyQuaternion(mesh.quaternion),mesh.position)
   cut.visible=a>=0;cut.position.y=sign*.014
   cut.material.color.setHex(a<.17?0xcaffff:i===2?0xffbd42:0xaf5c2d)
  })
 }
}
