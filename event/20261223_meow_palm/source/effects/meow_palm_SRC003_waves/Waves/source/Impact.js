import * as T from 'three'
export function finishGold(material){
 const recess=material.name.includes('Bronze')
 material.roughness=recess?.48:.25
 material.metalness=recess?.54:.86
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 float p=dot(normalize(vViewPosition),vec3(3.,-5.,0.))+dot(normal,vec3(.48,.6,.2));
 float gloss=pow(abs(sin(p*2.4+.6)),8.);
 float sweep=smoothstep(.48,.53,fract(p*.48));
 outgoingLight*=.45+.46*sweep+.4*gloss;
 outgoingLight+=vec3(.55,.36,.1)*gloss;
 #include <opaque_fragment>`)}
}
export function splinters(scene,wood,gold){
 let timber,brass
 wood.traverse(o=>{if(o.material?.map&&!timber)timber=o.material.clone()})
 gold.traverse(o=>{if(o.material?.name.includes('Burnish'))brass=o.material})
 timber??=new T.MeshStandardMaterial({color:0xd58540})
 timber.color.multiplyScalar(1.4)
 const bark=new T.MeshStandardMaterial({color:0x823813})
 const bits=Array.from({length:25},(_,i)=>{
  let w=.12+.07*Math.cos(i*35),p=new T.Shape()
  p.moveTo(-.62,w*.56);p.lineTo(.39,w);p.lineTo(.54,w*.33);p.lineTo(.27,w*.1);p.lineTo(.59,-w);p.lineTo(-.45,-w*.7);p.lineTo(-.3,0);p.closePath()
  let g=new T.ExtrudeGeometry(p,{depth:.075,bevelSegments:1,bevelSize:.012,bevelThickness:.011})
  let uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,.5+.65*uv.getX(j),.5+.62*uv.getY(j))
  let m=new T.Mesh(g,[timber,bark]);scene.add(m);return m
 })
 return (origin,t,metal)=>{
  bits.forEach((m,i)=>{
   m.visible=t>=0&&t<.54;if(!m.visible)return
   let a=i*2.4,r=.16+(2.25+2*Math.sin(i*17)**2)*t
   m.position.copy(origin);m.position.x+=Math.cos(a)*r;m.position.y+=Math.sin(a)*r+.72*t-4.9*t*t;m.position.z+=t*(1.2+.8*Math.cos(i))
   m.rotation.set(i*.46+6*t,t*10*Math.cos(i),a+t*5*Math.sin(i))
   m.scale.setScalar((.083+.141*Math.sin(i*7)**2)*Math.min(1,(.54-t)*5))
   m.material[0]=metal?brass:timber;m.material[1]=metal?brass:bark
  })
 }
}
