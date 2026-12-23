// Writes Lady_Pose, five looping seconds of posing, into a lady GLB with the skeleton of source/3d/meow_palm_SRC046_lady: hand on
// the hip and hip sway, a stroke past the ear, a look over the shoulder with a tail swish, a blown kiss. The feet stay planted.
// npm i @gltf-transform/core@4 @gltf-transform/extensions@4 three@0.170, then: node lady-pose.mjs <in.glb> <out.glb>
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder,MeshoptEncoder} from 'meshoptimizer';import * as T from 'three';import fs from 'fs';
const [src,out]=process.argv.slice(2);await MeshoptDecoder.ready;await MeshoptEncoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder}),d=await io.read(src),r=d.getRoot();
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),joints=r.listSkins()[0].listJoints(),B={},of=new Map();
for(const j of joints){const o=new T.Object3D();o.name=j.getName();o.position.fromArray(j.getTranslation());o.quaternion.fromArray(j.getRotation());o.scale.fromArray(j.getScale());B[o.name]=o;of.set(j,o)}
const top=new T.Object3D();for(const j of joints){const p=j.getParentNode();(of.get(p)||top).add(of.get(j))}
top.updateMatrixWorld(true);const rest={};for(const k in B)rest[k]={q:B[k].quaternion.clone(),p:B[k].position.clone(),w:B[k].getWorldQuaternion(new T.Quaternion())};
const BASE=B.Root.position.y;const FOOT={L:B['Foot.L'].getWorldPosition(V()),R:B['Foot.R'].getWorldPosition(V())};console.log('feet',FOOT.L.toArray().map(x=>x.toFixed(3)).join());
// Rest of the tail and hands as in the waving clip.
const wave=r.listAnimations().find(a=>a.getName()==='Lady_Idle'),first=(n,path)=>{const c=wave.listChannels().find(c=>c.getTargetNode().getName()===n&&c.getTargetPath()===path);return c.getSampler().getOutput().getElement(0,[])};
const handR=new T.Quaternion().fromArray(first('Hand.R','rotation')),tail0=new T.Quaternion().fromArray(first('TailBase','rotation')),tip0=new T.Quaternion().fromArray(first('TailTip','rotation'));
// t; hx: hips to her left; roll: hips; sp: chest roll, tw: chest twist; head tilt z, turn y, nod x; yaw: whole body; hands in body space; palm: how much the right palm shows; tail swing.
const L0=[.225,1.35,.09],K=[
 [0,   {hx:.045,roll:.13,sp:-.17,tw:.10,hz:.13,hy:-.08,hn:.02,yaw:0,L:L0,R:[-.30,1.36,.10],palm:.1,tail:.35}],
 [.75, {hx:-.045,roll:-.13,sp:.15,tw:-.08,hz:-.08,hy:.05,hn:0,yaw:0,L:L0,R:[-.33,1.52,.12],palm:.4,tail:-.35}],
 [1.3, {hx:.05,roll:.14,sp:-.17,tw:.14,hz:-.20,hy:.16,hn:.05,yaw:-.08,L:L0,R:[-.275,1.70,.10],palm:.2,tail:.4}],
 [1.85,{hx:.02,roll:.08,sp:-.08,tw:.10,hz:-.22,hy:.20,hn:-.05,yaw:-.08,L:L0,R:[-.29,1.71,-.01],palm:.2,tail:-.1}],
 [2.25,{hx:-.045,roll:-.13,sp:.14,tw:-.14,hz:.16,hy:-.22,hn:-.10,yaw:.05,L:L0,R:[-.39,1.58,.06],palm:.8,tail:-.45}],
 [2.9, {hx:.03,roll:.11,sp:-.12,tw:-.12,hz:.14,hy:-.50,hn:0,yaw:.80,L:L0,R:[-.27,1.36,.08],palm:.1,tail:.5}],
 [3.25,{hx:-.03,roll:-.11,sp:.12,tw:-.12,hz:.18,hy:-.56,hn:.03,yaw:.86,L:L0,R:[-.27,1.36,.08],palm:.1,tail:-.5}],
 [3.6, {hx:.03,roll:.11,sp:-.10,tw:-.10,hz:.12,hy:-.42,hn:.02,yaw:.62,L:L0,R:[-.24,1.42,.14],palm:.3,tail:.45}],
 [4.1, {hx:-.03,roll:-.09,sp:.09,tw:.06,hz:-.10,hy:.02,hn:.10,yaw:.02,L:L0,R:[-.10,1.575,.225],palm:.5,tail:-.2}],
 [4.35,{hx:-.025,roll:-.08,sp:.08,tw:.06,hz:-.12,hy:.02,hn:.12,yaw:0,L:L0,R:[-.10,1.58,.225],palm:.5,tail:-.05}],
 [4.62,{hx:.02,roll:.07,sp:-.07,tw:-.10,hz:.10,hy:-.03,hn:-.07,yaw:0,L:L0,R:[-.27,1.58,.23],palm:1,tail:.25}],
 [5,   null]];K.at(-1)[1]=K[0][1];
const END=5,N=K.length-1,num=(k,f,i)=>{const at=n=>{const m=((n%N)+N)%N;return [K[m][0]+Math.floor(n/N)*END,f(K[m][1])]};const [t0,a]=at(i-1),[t1,b]=at(i),[t2,c]=at(i+1),[t3,e]=at(i+2),h=t2-t1,u=(k-t1)/h,lim=(x,y)=>x*y<=0?0:Math.sign(x)*Math.min(Math.abs((x+y)/2),2*Math.min(Math.abs(x),Math.abs(y)));
 const s0=(b-a)/(t1-t0),s1=(c-b)/h,s2=(e-c)/(t3-t2),m1=lim(s0,s1)*h,m2=lim(s1,s2)*h,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*b+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c+(u3-u2)*m2};
const at=(t,f)=>{let i=0;while(i<N-1&&K[i+1][0]<=t)i++;return num(t,f,i)};
const Q=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
const wq=o=>o.getWorldQuaternion(new T.Quaternion()),wp=o=>o.getWorldPosition(new T.Vector3());
function point(bone,from,to){ // turns a bone, whose length runs along its Y, toward a point, twisting as little as possible from rest
 const dir=to.clone().sub(from).normalize(),par=wq(bone.parent),moved=par.clone().multiply(rest[bone.name].q),was=V(0,1,0).applyQuaternion(moved);bone.quaternion.copy(par.invert()).multiply(new T.Quaternion().setFromUnitVectors(was,dir).multiply(moved));bone.updateMatrixWorld(true)}
function arm(s,goal,pole){const up=B['UpperArm.'+s],fo=B['Forearm.'+s],a=.132,b=.084+.02,p=wp(up),v=goal.clone().sub(p),D=Math.min(v.length(),(a+b)*.985);v.normalize();const x=(a*a-b*b+D*D)/(2*D),h=Math.sqrt(Math.max(0,a*a-x*x)),side=pole.clone().sub(v.clone().multiplyScalar(pole.dot(v))).normalize(),elbow=p.clone().addScaledVector(v,x).addScaledVector(side,h);
 point(up,p,elbow);point(fo,wp(fo),p.clone().addScaledVector(v,D))}
const rate=24,times=[],track={};for(const k in B)track[k]={q:[],p:[]};
for(let n=0;n<=END*rate;n++){const t=n/rate;times.push(t);const g=k=>at(t,o=>o[k]),g3=k=>V(...[0,1,2].map(i=>at(t,o=>o[k][i])));for(const k in B){B[k].quaternion.copy(rest[k].q);B[k].position.copy(rest[k].p)}
 const hx=g('hx')*1.5,roll=g('roll')*1.45,yaw=g('yaw');
 // The feet stay: only the part above the ankles leans, and the whole body turns on its toes.
 B.Root.quaternion.copy(Q(0,yaw,0));B.Hips.position.x+=hx;B.Hips.position.y-=Math.abs(hx)*.14;B.Hips.quaternion.copy(Q(0,0,roll));B.Spine.quaternion.copy(Q(-.03,g('tw'),g('sp')*1.35-roll*.55));B.Head.quaternion.copy(Q(g('hn'),g('hy'),g('hz')));
 top.updateMatrixWorld(true);const by=B.Root.matrixWorld.clone();
 for(const s of ['L','R']){const th=B['Thigh.'+s],sh=B['Shin.'+s],ft=B['Foot.'+s];const f0=FOOT[s].clone().sub(V(0,BASE,0)).applyMatrix4(by),p=wp(th),a=.18,b=.097,v=f0.clone().sub(p),D=Math.min(v.length(),(a+b)*.998);v.normalize();const x=(a*a-b*b+D*D)/(2*D),h=Math.sqrt(Math.max(0,a*a-x*x)),fwd=V(0,0,1).applyQuaternion(wq(B.Root)),side=fwd.sub(v.clone().multiplyScalar(fwd.dot(v))).normalize(),knee=p.clone().addScaledVector(v,x).addScaledVector(side,h);point(th,p,knee);point(sh,wp(sh),p.clone().addScaledVector(v,D));ft.quaternion.copy(wq(sh).invert()).multiply(wq(B.Root)).multiply(rest['Foot.'+s].w);ft.updateMatrixWorld(true)}
 const inBody=v=>v.sub(V(0,.8,0)).applyMatrix4(by),turned=v=>v.applyQuaternion(wq(B.Root));const lean=V(hx*.9,0,0);
 arm('L',inBody(g3('L').add(lean)),turned(V(1,.1,-.55)));const r3=g3('R');arm('R',inBody(r3.clone().add(lean)),turned(V(-1,-.75,-.25)));
 B['Hand.L'].quaternion.copy(rest['Hand.L'].q);B['Hand.R'].quaternion.copy(rest['Hand.R'].q).slerp(handR,Math.max(0,Math.min(1,g('palm'))));
 const w=g('tail');B.TailBase.quaternion.copy(Q(0,0,w*.6)).multiply(tail0);B.TailTip.quaternion.copy(tip0).multiply(Q(0,0,at((t+END-.12)%END,o=>o.tail)*.7));
 for(const k in B){track[k].q.push(B[k].quaternion.clone());track[k].p.push(B[k].position.clone())}}
const buf=r.listBuffers()[0],inp=d.createAccessor().setType('SCALAR').setArray(new Float32Array(times)).setBuffer(buf),anim=d.createAnimation('Lady_Pose');
for(const j of joints){const k=j.getName(),q=track[k].q;for(let i=1;i<q.length;i++)if(q[i].dot(q[i-1])<0)q[i].set(-q[i].x,-q[i].y,-q[i].z,-q[i].w);const add=(path,type,arr)=>{const o=d.createAccessor().setType(type).setArray(new Float32Array(arr)).setBuffer(buf),s=d.createAnimationSampler().setInput(inp).setOutput(o).setInterpolation('LINEAR');anim.addSampler(s).addChannel(d.createAnimationChannel().setTargetNode(j).setTargetPath(path).setSampler(s))};
 add('rotation','VEC4',q.flatMap(x=>x.toArray()));add('translation','VEC3',track[k].p.flatMap(x=>x.toArray()))}
// She stands on the ground: no plinth, and 1.5 m tall instead of 1.2 so the crates do not hide her.
const base=BASE,k=1.5/1.2;for(const n of r.listNodes())if(/^(Rose_Plinth|Medallion_)/.test(n.getName()))n.dispose();for(const m of r.listMeshes())if(!m.listParents().some(p=>p.propertyType==='Node'))m.dispose();for(const m of r.listMaterials())if(!m.listParents().some(p=>p.propertyType==='Primitive'))m.dispose();
r.listNodes().find(n=>n.getName()==='lady_Rig').setTranslation([0,-base*k,0]).setScale([k,k,k]);
fs.mkdirSync(out.replace(/\/[^/]*$/,''),{recursive:true});fs.writeFileSync(out,await io.writeBinary(d));console.log('pose',times.length,'frames; hand reach',times.length);
