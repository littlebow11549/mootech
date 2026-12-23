import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const v=(...a)=>new T.Vector3(...a)
export function paw(side){
 let seed=5025,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let root=new T.Group(),pieces=[],h=[],col=[],norm=[], tau=2*Math.PI
 root.name=side<0?'Paw_L':'Paw_R'
 function tuft(p,n,b,length,width,color){
  let w=n.clone().cross(b).normalize().multiplyScalar(width*(.55+rand()*.78))
  let tip=p.clone().addScaledVector(b,length*(.7+rand()*.8)).addScaledVector(n,.002+rand()*.004).addScaledVector(w,(rand()-.5)*5)
  let c=color.clone().multiplyScalar(.57+rand()*.72)
  for(let [point,t] of [[p.clone().sub(w),.85],[p.clone().add(w),.93],[tip,1.28]]){
   h.push(...point);norm.push(...n);col.push(...c.clone().multiplyScalar(t*.67).toArray().map(x=>Math.min(1,x)))
  }
 }
 function skin(geo,fn){
  let pts=geo.attributes.position,colors=[]
  for(let i=0;i<pts.count;i++)colors.push(...fn(v().fromBufferAttribute(pts,i)).multiplyScalar(.67))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.deleteAttribute('uv');pieces.push(geo)
 }
 const white=p=>new T.Color(0xfff3e5).multiplyScalar(.59+.2*Math.min(1,(p.y+.06)/.13))
 function orb(center,size,count,light){
  let geo=new T.SphereGeometry(1,24,16);geo.scale(...size);geo.translate(...center);skin(geo,p=>white(p).multiplyScalar(light))
  for(let i=0;i<count;i++){
   let a=rand()*tau,z=rand()*2-1,r=Math.sqrt(1-z*z),n=v(r*Math.cos(a),r*Math.sin(a),z)
   let p=n.clone().multiply(size).add(center);n.divide(size).normalize()
   let b=v(.1*Math.sin(p.x*220),.08,1).projectOnPlane(n).normalize()
   tuft(p,n,b,.008,.00125,white(p).multiplyScalar(light))
  }
 }
 orb(v(0,0,-.004),v(.087,.066,.096),7900,1)
 for(let i=0;i<4;i++){
  let k=i-1.5
  orb(v(k*.047,.009,-.081+.011*k*k),v(.029,.056,.056),2400,.87)
 }
 let arm=new T.CylinderGeometry(.059,.091,1,36,54,true);arm.rotateX(-Math.PI/2);arm.translate(0,0,.5)
 function tab(p){
  let a=Math.atan2(p.y,p.x),q=p.z+.016*Math.sin(5*a+11*p.z)+.009*Math.cos(2*a+20*p.z)
  let band=Math.cos(q*53+.8*Math.sin(a*3+q*12))
  return new T.Color(q<.068?0xfff4df:0xfa852e).lerp(new T.Color(0x98380d),q<.09?0:T.MathUtils.smoothstep(band,.24,.79)*.91)
 }
 skin(arm,tab)
 for(let i=0;i<9200;i++){
  let a=rand()*tau,z=.046+.48*rand(),n=v(Math.cos(a),Math.sin(a),0),p=n.clone().multiplyScalar(.059+.032*z);p.z=z
  tuft(p,n,v(.09*Math.sin(a*7+z*58),0,1),.016,.00142,tab(p))
 }
 let hair=new T.BufferGeometry()
 for(let [key,a] of [['position',h],['normal',norm],['color',col]])hair.setAttribute(key,new T.Float32BufferAttribute(a,3))
 let base=new T.MeshStandardMaterial({vertexColors:true,roughness:.92})
 let fuzz=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91})
 // Wind the tip triangles consistently to keep outward normals.
 for(let i=0;i<h.length;i+=9){
  let e=v().fromArray(h,i),a=v().fromArray(h,i+3).sub(e),b=v().fromArray(h,i+6).sub(e)
  if(a.cross(b).dot(v().fromArray(norm,i))<0)for(let j=0;j<3;j++) [h[i+j],h[i+3+j]]=[h[i+3+j],h[i+j]]
 }
 hair.attributes.position.array.set(h)
 root.add(new T.Mesh(mergeGeometries(pieces),base),new T.Mesh(hair,fuzz))
 let pad=new T.MeshStandardMaterial({color:0xff887d,roughness:.52})
 for(let i=-1;i<4;i++){
  let k=i-1.5,o=new T.Mesh(new T.SphereGeometry(1,18,12),pad)
  if(i<0){o.scale.set(.049,.019,.038);o.position.set(0,-.071,-.005)}
  else{o.scale.set(.015,.012,.021);o.position.set(.047*k,-.044,-.091+.01*k*k)}
  root.add(o)
 }
 return root
}
