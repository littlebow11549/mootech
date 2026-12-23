import {kickModel} from './Kick.js'
import {slicing} from './Slice.js'
import {move,ink} from './Kinetics.js'
import {onset,flurry} from './Flurry.js'
import {finishGold,splinters} from './Impact.js'
import {cast,pose,delay} from './Skills.js'
import {status} from './Status.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {interfaceLayer} from './HUD.js'
const V=(...x)=>new T.Vector3(...x)
window.start=async (assets,ratio=2)=>{
 const W=390,H=844,s=new T.Scene(),cam=new T.PerspectiveCamera(65,W/H,.02,160),ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 ren.setSize(W*ratio,H*ratio,false);document.getElementById('stage').append(ren.domElement)
 let layer=()=>{let c=document.createElement('canvas');c.width=W*ratio;c.height=H*ratio;document.getElementById('stage').append(c);return c}
 let bg=layer(),ui=layer(),fx=bg.getContext('2d');fx.scale(ratio,ratio)
 cam.position.y=1.55;cam.rotation.order='YXZ';cam.rotation.x=-12*Math.PI/180;s.add(cam)
 s.background=new T.Color(0x515b71);s.fog=new T.Fog(0x657794,26,110)
 const img=new Image();img.src='data:image/png;base64,'+assets.Dials;await img.decode()
 let hud=interfaceLayer(ui,img)
 let loader=new GLTFLoader()
 const [gym,wood,gold,mouse,l,r,burst]=await Promise.all(['Gym','Crate_Wood','Crate_Gold','Mouse_Peek','Paw_L','Paw_R','Wood_Burst'].map(n=>loader.parseAsync(Uint8Array.from(atob(assets[n]),x=>x.charCodeAt(0)).buffer,'')))
 gym.scene.position.z=-3.4;s.add(gym.scene);cam.add(l.scene,r.scene)
 let rt=new T.PMREMGenerator(ren).fromScene(new RoomEnvironment(),.025,.1,100,{size:64})
 for(let a of [wood,gold,mouse])a.scene.traverse(o=>{if(o.material){o.material.envMap=rt.texture;o.material.envMapIntensity=a===gold?.95:.31;if(a===wood)o.material.color.multiplyScalar(.68);if(a===gold){o.material.metalness=.91;o.material.roughness=.226;o.material.emissiveIntensity=.22;finishGold(o.material)}}})
 for(let paw of [l,r])paw.scene.traverse(o=>{if(o.material){o.material.envMap=rt.texture;o.material.envMapIntensity=.24}})
 let ct=document.createElement('canvas');ct.width=ct.height=128;let b=ct.getContext('2d'),g=b.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#000010cc');g.addColorStop(.55,'#00001068');g.addColorStop(1,'#00001000');b.fillStyle=g;b.fillRect(0,0,128,128)
 let shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(ct),transparent:true,depthWrite:false})
 let boxes=[]
 for(let [distance,y,size,angle,kind] of [[3,.56,.9,4,'main'],[5.6,1.05,.85,-10,'mouse'],[5.6,1.32,.79,10,'gold'],[11,1.98,.89,-1.7,'wood'],[10,1.85,1.05,23,'wood'],[5.6,1.05,.85,-46,'gold'],[10,1.85,1.05,-39,'wood'],[5.6,1.05,.85,46,'mouse'],[10,1.85,1.05,39,'gold']]){
  let a=angle*Math.PI/180,obj=(kind==='gold'?gold:wood).scene.clone(true)
  if(kind==='mouse'){let rat=mouse.scene.clone(true);rat.name="Peek";rat.position.y=.5;obj.add(rat)}
  obj.position.set(distance*Math.sin(a),y,-distance*Math.cos(a));obj.scale.setScalar(size)
  obj.rotation.set(.055,-a+(angle>0?-.24:.23),kind==='main'?.16:angle<0?-.125:.104)
  let sh=new T.Mesh(new T.PlaneGeometry(1.7*size,1.27*size),shadow.clone());sh.position.copy(obj.position);sh.position.y=.019;sh.rotation.x=-Math.PI/2
  s.add(obj,sh);boxes.push({obj,sh,y,size,kind})
 }
 let obs=[],o=new T.Vector3(0,1.55,0),ray=new T.Raycaster();s.updateMatrixWorld(true)
for(const [r,y,size,angles] of [[3,.62,.8,[8,25,42]],[5.6,1.05,.85,[10,28,46]],[10,1.85,1.05,[5,17,39,50]]]){
 for(let side of [-1,1])for(let deg of angles){
 let a=side*deg*Math.PI/180,p=new T.Vector3(r*Math.sin(a),y,-r*Math.cos(a))
 for(let x of [-.5,0,.5])for(let u of [-.5,0,.5]) {
 let pos=p.clone().add(new T.Vector3(size*x*Math.cos(a),size*u,size*x*Math.sin(a))),d=pos.sub(o)
 ray.set(o,d.clone().normalize());ray.far=d.length()-.001
 let hit=ray.intersectObject(gym.scene,true);if(hit.length)obs.push([r,deg*side,x,u,hit[0].object.parent.name])
 }
 }}
console.log('OCCLUSION',JSON.stringify(obs))
 window.blocked=obs;let main=boxes[0].obj
 const leg=kickModel(cam,r.scene)
 const slice=slicing(s,ren,wood.scene,gold.scene)
 const chips=Array.from({length:3},()=>splinters(s,wood.scene,gold.scene))
 const pieces=splinters(s,wood.scene,gold.scene)
 const special=gold.scene.clone(true);s.add(special)
 const mix=new T.AnimationMixer(burst.scene),act=mix.clipAction(burst.animations[0]);act.setLoop(T.LoopOnce);act.clampWhenFinished=true
 s.add(burst.scene);burst.scene.position.copy(main.position);burst.scene.position.z+=.51;burst.scene.scale.setScalar(.84)
 let flash=new T.PointLight(0xff9a22,0,2.8);flash.position.copy(burst.scene.position);flash.position.z+=.39;s.add(flash)
 const xy=p=>{let t=p.clone().project(cam);return [(1+t.x)*195,(1-t.y)*422]}
 function glint(x,y,k){
  fx.save();fx.translate(x,y);fx.scale(k,k)
  let gradient=fx.createRadialGradient(0,0,0,0,0,24);gradient.addColorStop(0,'#fffbd7');gradient.addColorStop(.22,'#ffb41996');gradient.addColorStop(1,'#ffaf1700')
  fx.fillStyle=gradient;fx.fillRect(-24,-24,48,48)
  fx.beginPath();fx.moveTo(0,-16);for(let i=0;i<4;i++){fx.quadraticCurveTo(1,-1,16,0);fx.rotate(Math.PI/2)}fx.fillStyle='#fff';fx.fill();fx.restore()
 }
 function text(str,x,y,size){
  fx.save();fx.translate(x,y);fx.rotate(-.146);fx.transform(.85,0,-.2,1,0,0);fx.textAlign='center';fx.textBaseline='middle';fx.font='1000 '+size+'px "DejaVu Sans"';fx.lineJoin='round'
  let grad=fx.createLinearGradient(0,-size*.45,0,size*.4);grad.addColorStop(0,'#fff');grad.addColorStop(.4,'#fffbdc');grad.addColorStop(.5,'#ffe845');grad.addColorStop(1,'#ff9f00')
  fx.shadowColor='#290312';fx.shadowOffsetY=3;fx.shadowBlur=4
  for(let [color,w] of [['#250410',size*.29],['#af1603',size*.16]]){fx.lineWidth=w;fx.strokeStyle=color;fx.strokeText(str,0,0);fx.shadowColor='transparent'}
  fx.fillStyle=grad;fx.fillText(str,0,0);fx.restore()
 }
 let fixed=V(0,0,-1)
 function arm(mesh,side,k,t){
  let a=V(side*.211,-.205+.005*Math.cos(5*t),-1.065)
  a.lerp(V(.092,-.201,-1.24),k);mesh.position.copy(a)
  let dir=a.clone().sub(V(side*(.45+k*.16),-.78,.06));mesh.quaternion.setFromUnitVectors(fixed,dir.normalize());mesh.rotateZ(-side*.38)
  mesh.scale.setScalar(1.012+.19*k)
 }
 let clamp=t=>Math.max(0,Math.min(t,1))
 window.draw=(t=0,yaw=0,mode=0,state='',lang=1,reduce=false)=>{
  const counter=t;if(state){t=-.5;mode=0}
  let skill=mode>=1&&mode<=3,isGold=mode===4,fright=mode===5
  let storm=mode===3,wave=mode===1||mode===2;if(reduce&&skill)t=storm?.82:.42
  cam.rotation.y=-yaw;cam.rotation.z=0;cam.rotation.x=-Math.PI/15;cam.zoom=1;cam.updateProjectionMatrix()
  let hit=t>=0&&t<.65,k=clamp((t+.16)/.16)*(1-clamp((t-.075)/.24))
  if(t>.68)k=0
  let punch=a=>clamp(1-Math.abs(t-a)/.129)**1.6
  if(storm)k=reduce?0:Math.max(...onset.map(punch))
  arm(l.scene,-1,0,t);arm(r.scene,1,skill||fright?0:k,t)
  let trails=[]
  if(wave&&!reduce)pose(cam,l.scene,r.scene,mode,t)
  
  leg(l.scene,r.scene,t,mode===2&&!reduce)
  for(let [i,o] of boxes.entries()){
   let affected=fright?false:mode===3?i<4:mode===2?(i===1||i===2):i===0
   let scale=affected?(t<0?1:t<.085?1-.8*t:clamp((t-.66)*5)):1
   if(wave&&affected){
    let age=t-(i===2?delay:0)
    scale=1-clamp((age-(mode===1?.083:.04))/.078)**2
   }
   if(storm&&i<4){
    let age=t-onset[i]
    scale=1-clamp((age-(i===0?.078:.037))/.053)**2
   }
   o.obj.visible=scale>.01;o.obj.scale.setScalar(o.size*scale)
   if(i===0){
    special.visible=isGold&&o.obj.visible
    if(isGold)o.obj.visible=false
   }
   if(o.kind==='mouse'){
    let rat=o.obj.getObjectByName('Peek'),u=fright?clamp((t+.4)*4)*(1-clamp((t-.2)*6)):1
    rat.position.y=.055+u*.45+(fright&&t>0?.2*Math.sin(clamp(t*4)*Math.PI):0)
    rat.rotation.z=fright&&t>0?.26*Math.sin(t*32):.07*Math.sin(t*6)
    rat.scale.setScalar(fright&&t>0?1+.15*Math.sin(clamp(t*5)*Math.PI):1)
   }
   o.sh.material.opacity=scale*.93;o.obj.position.y=o.y+.044*Math.sin(t*3+i*3)
  }
  slice(t,delay,mode===2)
  if(mode===2)for(let i of [0,1,2]){
   boxes[i].obj.visible=false
   boxes[i].sh.material.opacity=0
  }
  if(storm&&!reduce)trails=move(cam,boxes,[l.scene,r.scene],t)
  chips.forEach((emit,j)=>{
   let i=j+1
   emit(boxes[i].obj.position.clone().add(V(0,0,.48)),storm&&!reduce?t-onset[i]-.024:mode===2&&!reduce&&i<3?t-delay-.047:-1,i===2)
  })
  special.position.copy(main.position);special.rotation.copy(main.rotation);special.scale.copy(main.scale)
  if(storm){
   let n=t<onset[3]?1:t<onset[2]?3:t<onset[0]?2:0
   burst.scene.position.copy(boxes[n].obj.position);burst.scene.position.z+=.46
   flash.color.setHex(n===0?0xff880e:0x9995ff)
  }else if(mode===2)burst.scene.position.set(0,1.09,-5.17)
  else if(fright)burst.scene.position.set(-.93,1.1,-4.89)
  else burst.scene.position.set(.209,.61,-2.43)
  if(!storm)flash.color.setHex(mode===2?0x38caff:0xff8a19)
  
  flash.position.copy(burst.scene.position);flash.position.z+=.39
  let delta=storm?t-.74:wave?t-.045:t
  pieces(burst.scene.position,fright||reduce?-1:mode===2?t-.055:delta,isGold)
  burst.scene.visible=!skill&&hit&&!fright&&!reduce;flash.intensity=hit?1.2*Math.max(0,1-t*4):0
  if(storm)flash.intensity=reduce?0:k*2.6
  if(wave)flash.intensity=reduce?0:t<0?clamp((t+.7)*2)*1.3:3.8*Math.exp(-10*(mode===2&&t>=delay?t-delay:t))
  if(hit&&!skill){act.reset().play();mix.setTime(t)
   for(let part of burst.scene.getObjectByName('Impact').children){
    if(part.name.startsWith('Flash'))part.scale.multiplyScalar(.46)
    if(part.name.startsWith('Chip')){part.scale.setScalar(.0001)}
   }}
  ren.render(s,cam)
  fx.clearRect(0,0,W,H)
  for(let box of boxes.filter(o=>o.kind==='gold'&&o.obj.visible)){
  if(box.obj.position.clone().applyMatrix4(cam.matrixWorldInverse).z>=0)continue
  let [gx,gy]=xy(box.obj.position)
  if(gx< -40||gx>430)continue
  fx.save();fx.translate(gx,gy);let m=(box.size>1?.73:1);fx.scale(m,m);gx=gy=0
  for(let [dx,dy] of [[47,-54],[-58,30],[36,51],[-28,-44]])glint(gx+dx,gy+dy,.8+.27*Math.cos(t*14+dx))
  text('×10',gx-7,gy-64,26);fx.restore()}
  if(mode===2&&t<delay)text("×10",311,289,24)
  if(isGold&&special.visible&&!hit)text('×10',190,407,29)
  if(storm&&!reduce)ink(fx,trails,t)
  if(storm)flurry(fx,t,boxes.slice(0,4).map(o=>xy(o.obj.position)),reduce)
  else if(wave)cast(fx,mode,t,boxes.slice(0,3).map(o=>xy(o.obj.position)),reduce)
  if(hit&&!fright&&!skill){
   let [x,y]=xy(burst.scene.position)
   fx.save();fx.translate(x-21,y-22)
   let f=.74*clamp(1-t*3.7);fx.globalAlpha=f
   let grad=fx.createRadialGradient(0,0,0,0,0,148);grad.addColorStop(0,'#fffadb');grad.addColorStop(.35,'#ffa20add');grad.addColorStop(1,'#ff620000')
   fx.globalCompositeOperation='lighter';fx.fillStyle=grad;fx.fillRect(-150,-150,300,300)
   for(let i=0;i<55;i++){fx.rotate(2.4);let d=40+Math.sin(i*5)*37+t*385;fx.fillStyle=i%2?'#ffc326':'#ff6523';fx.fillRect(d,0,4+23*Math.sin(i)**4,1.5)}
   fx.restore();fx.globalAlpha=clamp((.61-t)*5);text(isGold?'+10':'+1',x-64,y-84-103*t,44);fx.globalAlpha=1
  }
  if(fright&&hit&&t<.27)text('!!',97,219-t*110,33)
  let cost=[0,20,50,100][mode]||0
  let score=fright?0:isGold?10:mode===2?11:mode===3?13:1
  if(storm){score=onset.reduce((v,a,i)=>v+(t>=a?(i===2?10:1):0),0);if(t>.78&&t<1.38)text("+13",195,reduce?302:384-72*t,41)}
  else if(wave){
   if(mode===1&&t>.11&&t<.75)text('+1',195,378-72*t,41)
   if(mode===2){
    score=t<delay?1:12
    if(t>.083&&t<.71)text('+1',189,260-72*t,29)
    if(t>delay+.09&&t<.78)text('+1',77,282-75*t,29)
    if(t>delay+.09&&t<.91)text('+10',289,276-79*t,36)
   }
  }
  hud(127+(t>=0?score:0),7+(t>=0&&!fright?1:0),skill?100-(t>=(wave?-.24:0)?cost:0):t>=0&&!fright?65:60,state==='over'?'00:00':wave&&t>.09?'00:36':wave&&t<-.91?'00:38':'00:37',lang)
  status(ui,state,lang,mode,counter)
 }
 if(!window.testRatio)window.draw(.41,0,3)
}
