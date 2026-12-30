import {route,lapLength} from './course.mjs?v=sr36'
// Solid scenery in metres. Local +Z faces the chase lens. Each reusable
// island kit is one indexed geometry, including its motion anchors.
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {dice,tau} from './sea.js?v=sr36'
import {district} from './districts.js?v=sr36'
import {visibility} from './relief.js?v=sr28'
import {destination} from './landmarks.js?v=sr16'
const {sin,cos,PI,pow}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)
const vec=p=>V(...p)
const angles=new Map()
function circle(n){
  if(!angles.has(n))angles.set(n,Array.from({length:n},(_,i)=>[cos(i*tau/n),sin(i*tau/n)]))
  return angles.get(n)
}
const white=0xfff7ce,navy=0x112648,brass=0xffb039,coral=0xfe4553
const stone=[0x9e633f,0xbe8356,0xe8ac73],dark=[0x282038,0x352946,0x4e3443]
const reef=[0x155773,0x1a8495,0x5ecdb9],storm=[0x14243a,0x253957,0x3d5574],lunar=[0x342454,0x454483,0x665ca5]
export function island(kind,seed,area=-1){
  const rng=dice(seed),range=(a,b)=>a+(b-a)*rng(),pick=a=>a[Math.floor(a.length*rng())]
  const pos=[],pigment=[],indices=[],motion=[]
  // motion.x = material family. Other channels hold a local pivot or phase.
  const solid=[0,0,0,0],lit=[1,0,0,0],flow=[2,0,0,0],foam=[3,0,0,0]
  function vertex(x,y,z,c,k,s){
    pos.push(x,y,z);motion.push(k[0],k[1],k[2],k[3])
    pigment.push((c>>16&255)*s/255,(c>>8&255)*s/255,(c&255)*s/255)
  }
  function surface(n,m,fn){
    const base=pos.length/3
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
      const [p,c,k=solid,shade=1]=fn(i/n,j/m,j,i)
      if(p.isVector3)vertex(p.x,p.y,p.z,c,k,shade)
      else vertex(p[0],p[1],p[2],c,k,shade)
      if(i&&j){
        const a=base+j*(n+1)+i
        indices.push(a-n-2,a-n-1,a,a-n-2,a,a-1)
      }
    }
  }
  function rod(a,b,r,c,end=r,k=solid,n=6){
    const p=vec(a),d=vec(b).sub(p),w=d.clone().normalize()
    const h=w.clone().cross(Math.abs(w.y)<.94?V(0,1,0):V(1,0,0)).normalize()
    const l=w.clone().cross(h)
    // A shared ring plus a centre vertex per cap. Avoid allocating four
    // vectors per vertex or degenerate triangles along the axis of a rod.
    if(area>=0){
      const first=pos.length/3,table=circle(n)
      vertex(a[0],a[1],a[2],c,k,.84);vertex(b[0],b[1],b[2],c,k,1)
      for(let j=0;j<n;j++){
        const [cs,sn]=table[j]
        const x=h.x*cs+l.x*sn,y=h.y*cs+l.y*sn,z=h.z*cs+l.z*sn
        vertex(a[0]+r*x,a[1]+r*y,a[2]+r*z,c,k,.84)
        vertex(b[0]+end*x,b[1]+end*y,b[2]+end*z,c,k,1)
        const q=first+2+j*2,t=first+2+(j+1)%n*2
        if(r)indices.push(first,t,q,q,t,t+1)
        if(end)indices.push(first+1,q+1,t+1,q,t+1,q+1)
      }
      return
    }
    surface(n,3,(u,v,j)=>{
      const t=j<2?0:1,s=j===1?r:j===2?end:0
      return [p.clone().addScaledVector(d,t).addScaledVector(h,s*cos(u*tau)).addScaledVector(l,s*sin(u*tau)),c,k,.84+.16*t]
    })
  }
  function dome(x,y,z,w,h,d,c,k=solid,n=9){
    surface(n,Math.ceil(n*.62),(u,v)=>{
      const a=u*tau,b=(v-.5)*PI,r=cos(b)
      return [[x+w*r*cos(a),y+h*sin(b),z+d*r*sin(a)],c,k,.65+.4*v]
    })
  }
  function ring(x,y,z,r,width,c,tilt,k=solid,aspect=1){
    surface(40,6,(u,v)=>{
      const a=tau*u,b=tau*v,s=r+width*cos(b),p=s*sin(a),q=width*sin(b)
      return [[x+s*cos(a),y+aspect*p*cos(tilt)-q*sin(tilt),z+p*sin(tilt)+q*cos(tilt)],c,k]
    })
  }
  function rock(x,y,z,r,h,colors,cap=.37,slant=0,n=10){
    const phase=range(0,tau),c=pick(colors)
    const ribs=Array.from({length:n},()=>range(.83,1.14))
    surface(n,5,(u,v,j,i)=>{
      const a=tau*u+phase, t=[0,.33,.76,.93,1,1][j]
      const s=[1,1,.75+.18*cap,cap+.12,cap,0][j]*r*ribs[i%n]*(1+.09*sin(3*a+4*t))
      return [[x+s*cos(a)+slant*t,y+h*(t+.051*sin(a*3)*s/r),z+.83*s*sin(a)],c,solid,.62+.44*v]
    })
  }
  function shoal(x,z,r,h,colors){
    rock(x,-1,z,r,h+1,colors,.6)
    for(let i=0;i<13;i++){
      const a=i*2.4,b=r*range(.71,1.01)
      rock(x+b*cos(a),-.8,z+.78*b*sin(a),range(.14,.34)*r,1+h*range(.14,.71),colors,.32,0,7)
    }
    surface(44,4,(u,v)=>{
      const a=tau*u,b=r*(1+.43*v+.08*sin(11*a)+.05*cos(19*a))
      return [[x+b*cos(a),.08+.29*(1-v),z+.81*b*sin(a)],0xbdffff,foam,1-v*.4]
    })
  }
  function palm(x,y,z,h,lean){
    for(let i=0;i<10;i++){
      const trunk=t=>[x+lean*t*t,y+h*t,z-.06*h*sin(PI*t)]
      rod(trunk(i/10),trunk((i+1)/10),h*(.037-.0016*i),i%2?0xb77836:0x9c5527,h*(.033-.0016*i))
    }
    for(let i=0;i<13;i++){
      const a=2.4*i,length=range(.39,.52)*h,c=pick([0x6aa11d,0x9ec620,0x389535,0x32863d])
      surface(2,13,(u,v,j)=>{
        const side=(u-.5)*length*sin(PI*v)*(.26+.073*(j%2))
        return [[x+lean+length*v*cos(a)-side*sin(a),y+h+length*v*(1.21-.094*i-v)-Math.abs(side)*.6,z+length*v*sin(a)+side*cos(a)],c,[4,v,i,h],.64+v*.47]
      })
    }
  }
  function strand(x,y,z,h,c,angle,depth){
    const end=[x+h*sin(angle),y+h*cos(angle),z+range(-.14,.14)*h]
    rod([x,y,z],end,.116*h,c,.071*h,solid,5)
    if(depth){
      strand(...end,h*.77,c,angle*.67+.52,depth-1)
      strand(...end,h*.74,c,angle*.68-.59,depth-1)
    }else dome(...end,.23,.28,.23,0xffc180,lit,5)
  }
  function reefGarden(x,y,z){
    for(let j=0;j<36;j++){
      const a=j*2.4,X=x+7*cos(a),Z=z+6*sin(a)
      const c=pick([0x21ab88,0x78d626,0x14b5c5])
      surface(2,7,(u,v)=>{
        const dy=4.4+2.5*cos(a*3)
        return [[X+v*2*cos(a)+.62*sin(6*v+a)+(u-.5)*1.49*sin(PI*v),.8+dy*v,Z+sin(u*PI)*.3+v*sin(a)],c,[4,v,j,8],.42+.65*v]
      })
      dome(X,1.6+cos(a),Z,1.25,1.32,1.19,pick([0xff5455,0xff9948,0x8b3bdf,0x23caae]),solid,7)
    }
    for(let j=0;j<6;j++){
      const a=j*2.4,X=x+5*cos(a),Z=z+3*sin(a)
      strand(X,y,Z,range(2,4.65),pick([0xff3b69,0xff7526,0xff529e,0xe94653]),.35*cos(a),3)
      for(let i=0;i<3;i++){
        const h=range(1.5,5.2),c=pick([0xaa34e3,0xf8409d,0xff7847])
        const top=[X+range(-1.6,1.6),y+h,Z+range(-1,1)]
        rod([X,y,Z],top,.39,c,.58,solid,9)
        ring(...top,.53,.115,0xffb1b2,PI*.5,solid)
        dome(top[0],top[1]+.04,top[2],.39,.06,.39,0x541252)
      }
    }
  }
  function pearl(){
    shoal(0,0,10,3,reef)
    reefGarden(0,1,2)
    for(let k=0;k<2;k++){
      // Ribbed scallop valves with a scalloped rim and an outer shell.
      surface(88,14,(u,v)=>{
        const a=(u-.5)*2.68,flute=.5+.5*cos(u*11*tau)
        const r=(17+flute*1.24)*v
        const y=k?4.5+v*1.25:4.1+r*cos(a)
        const z=k?r*cos(a)*.79:3.7*sin(v*PI)-.28*r
        return [[r*sin(a)*.74,y+(k?1:-.2)*flute*v,z+flute*v],v>.92?0xffddb7:flute>.72?0xffb2b1:0xff6194,solid,.81+flute*.22]
      })
    }
    dome(0,10.2,6.3,4.55,4.55,4.55,0xfff6f5,[5,0,0,0],32)
    for(let j=0;j<9;j++)dome(7*cos(j*.39),5.8,7+4*sin(j*.39),.78,.78,.78,white,[5,0,0,0],10)
  }
  function volcano(){
    const R=35,H=32,crater=7.7
    const radius=(a,v)=>crater+(R-crater)*pow(1-v,1.42)*(1+.087*sin(5*a+2*v)+.036*cos(15*a)+.061*cos(23*a-3*v)+.042*sin(41*a-v*6))
    surface(100,21,(u,v)=>{
      const a=u*tau,r=radius(a,v)
      return [[r*cos(a),H*v-.3+.71*sin(8*a)*v+.47*cos(31*a+v*9),r*sin(a)],0x65394b,[34,0,0,0],.77+.19*v+.15*sin(33*a+v*3)]
    })
    dome(0,H,0,crater,.84,crater,0xffb73c,flow,20)
    for(let j=0;j<13;j++){
      const phase=tau*j/13
      for(let l=0;l<2;l++)surface(4,39,(u,v)=>{
        const a=phase+.065*sin(12*v+j)+.011*cos(41*v)+(.53-u)*(.052+.093*v)*(l?.5:1)
        const r=radius(a,v)+.43+l*.41
        return [[r*cos(a),H*v+.29+.74*sin(phase*8)*v,r*sin(a)],l?0xffb522:0xff3510,flow]
      })
      rock(28*sin(phase),-.5,28*cos(phase),8,range(5,10),dark,.2,range(-3,3))
    }
    for(let i=0;i<64;i++){
      const a=range(0,tau),s=range(.11,.56)
      dome(0,32,0,s,s*1.4,s,0xff8128,[6,a,rng(),range(5,18)],5)
    }
    for(let j=0;j<42;j++){
      const a=j*2.4
      rock(19*sin(a),.1,19*cos(a),range(2,4),range(6,11),dark,.2)
      rock(33*sin(a),-.4,33*cos(a),range(2,5),range(1,5),dark,.24)
      dome(33*sin(a),.22,33*cos(a),4,.27,3,0xff6216,flow,6)
    }
    for(let i=0;i<34;i++){
      const r=range(1.5,4.2)
      dome(-i*.56+range(-3,3),33.3+i*.37,range(-5,4),r*1.4,r,r,0x784452,[7,i,0,0])
    }
  }
  function bridge(){
    for(const side of [-1,1]){
      const head=side*73
      shoal(head,0,20,12.8,storm)
      for(let i=0;i<19;i++){
        const a=i*2.4
        rock(head+side*(7+14*cos(a)),0,12*sin(a),range(4,8),range(12,31),storm,.28,side*4)
      }
      for(const z of [-3,3]){
        rod([side*47,-2,z],[side*47,13,z],1.24,0x3c4868,.89)
        rod([side*47,11,z],[side*37,12.9,z],.39,brass)
        rod([side*47,11,z],[side*57,12.9,z],.39,brass)
      }
      const x=side*23
      shoal(x,0,8,3.2,storm)
      for(const z of [-3,3]){
        rod([x,1,z],[x,32,z],1.67,0x91372d,1.26,solid,5)
        for(const y of [3,14,22,30,32])rod([x,y,z],[x,y+.6,z],1.81,white,1.68,solid,6)
        dome(x,33,z,.66,.74,.66,0xff3512,lit)
        for(let i=0;i<10;i++){
          const y=14+i*1.68
          rod([x,y,z],[x,y+1.6,-z],.2,0xd55328)
        }
      }
    }
    for(const z of [-3,3]){
      const cable=x=>[x,15.6+16*(x/23)**2,z]
      for(let j=-12;j<12;j++){
        const x=j*23/12,p=cable(x)
        rod(p,cable(x+23/12),.28,0xff7531)
        rod([x,13,z],p,.075,white)
        dome(x,14,z,.18,.26,.18,0xffba49,lit,6)
      }
      for(const k of [-1,1])rod([k*23,31.7,z],[k*65,13,z],.26,brass)
      rod([-73,13,z],[73,13,z],.68,0xd4592c)
      rod([-73,14,z],[73,14,z],.09,white)
      rod([-73,12,z],[73,12,z],.46,navy)
    }
    for(let x=-68;x<69;x+=4)rod([x,12,-3],[x,12,3],.42,navy)
    for(let z=-2;z<=2;z++)rod([-73,13,z],[73,13,z],.66,navy)
  }
  function turbine(){
    shoal(0,0,8,3,storm)
    rod([0,1,0],[0,23,0],1.22,white,.59,solid,10)
    rod([0,4,0],[0,6,0],1.2,brass)
    dome(0,23,0,1.03,1,2.3,white)
    dome(0,24,0,.32,.38,.32,0xff4120,lit)
    for(let i=0;i<3;i++){
      const a=tau*i/3
      surface(5,8,(u,v)=>{
        const r=.4+v*10.4,w=(.14+.58*sin(pow(v,.6)*PI))*cos(tau*u)-v*v
        return [[r*sin(a)+w*cos(a),23+r*cos(a)-w*sin(a),1.91+.22*sin(tau*u)],v>.85?coral:white,[8,0,23,0]]
      })
    }
  }
  function crystals(x,y,z,h){
    for(let i=0;i<11;i++){
      const a=2.4*i,l=i?h*range(.33,.79):h
      const c=pick([0x54e7ff,0xa56cff,0x4a8dff,0xff73d2])
      const r=i?range(1,5):0
      surface(6,3,(u,v,j)=>{
        const w=[.17,.126,.11,0][j]*l,t=[0,.45,.79,1][j],f=r*(1+t*.77)
        return [[x+cos(a)*f+w*cos(u*tau),y+l*t,z+sin(a)*f+w*sin(u*tau)],c,[9,t,i,0],.46+.54*t]
      })
    }
  }
  function observatory(){
    shoal(0,0,13,5,lunar)
    for(const side of [-1,1])crystals(9*side,2,1,9)
    rod([0,3,0],[0,12,0],5.3,navy,3.5,solid,24)
    for(let j=0;j<4;j++)ring(0,5+j*2.1,0,5-j*.43,.27,brass,PI/2,lit)
    for(let j=0;j<12;j++){
      const a=j*tau/12
      rod([5*cos(a),4,5*sin(a)],[3.5*cos(a),12,3.5*sin(a)],.31,0x97beff)
    }
    for(let i=0;i<10;i++){
      const a=tau*i/10,x=8*cos(a),z=8*sin(a)
      const h=9.5+1.45*cos(2*a)
      rod([x,2,z],[x,h,z],1.54,0x695eaf,1.22,solid,12)
      for(const y of [4,h-.2])rod([x,y,z],[x,y+.33,z],1.56,brass,1.55,lit,12)
      rod([x,h,z],[x,h+2.9,z],1.71,0x44b9fa,.07,solid,12)
      dome(x,h+3.06,z,.26,.38,.26,white,lit)
      for(let j=0;j<6;j++){
        const b=tau*j/6
        dome(x+1.36*cos(b),h-1.55,z+1.36*sin(b),.24,.72,.24,0xffdf80,lit,6)
      }
    }
    dome(0,18,0,3.5,3.5,3.5,0x85f2ff,[5,0,0,0],20)
    for(let i=0;i<3;i++){
      const k=[10,0,18,.17+i*.085],r=6+i*1.68
      ring(0,18,0,r,.19,i===1?0xa3faff:brass,.59+i*.98,k)
      dome(r,18,0,.77,.77,.77,white,k)
      for(let q=0;q<20;q++){
        const a=q*tau/20,b=.59+i*.98
        dome(r*cos(a),18+r*sin(a)*cos(b),r*sin(a)*sin(b),.21,.21,.21,white,k,5)
      }
    }
  }
  if(kind==='bridge')bridge()
  if(kind==='fan'&&area<0)pearl()
  if(kind==='peak')volcano()
  if(kind==='wind')turbine()
  if(kind==='orbit'&&area<0)observatory()
  if(kind==='atoll'){
    for(let k of [-1,1]){
      shoal(k*21,0,10,4,reef)
      rock(k*21,1,0,6,18,reef,.45,-k*3)
      palm(k*22,4,1,11,k*2)
      for(let i=0;i<11;i++){
        const a=i*2.4
        dome(k*21+6*cos(a),3.5,5*sin(a),2.6,1.9,2.55,pick([0xf4547e,0x18be9c,0xff6938]))
        strand(k*20+5*cos(a),4,6*sin(a),3.1,pick([coral,0xee5599]),.39*cos(a),2)
      }
    }
    for(let j=0;j<25;j++){
      const a=PI*j/24
      const at=b=>[20*cos(b),9+13*sin(b),0]
      const [x,y]=at(a)
      rod(at(a),at(a+PI/24),3.1,0x208495,3.6,solid,9)
      rock(x,y-2.5,0,3.91,6.42,reef,.69)
      if(j%2===0)strand(x,y+2.6,0,2.19,j%4===0?coral:0xff9844,.4*cos(a),2)
      dome(x,y+2.9,0,2.4,1.56,2.4,pick([0xe44194,0xffb01c,0x18bba8]))
      if(j>4&&j<20){
        const l=range(1,4)
        rod([x,y-2.7,0],[x,y-2.7-l,0],.14,0x0a524e)
        dome(x,y-2.8-l,0,.46,.62,.46,0x8efffa,lit,7)
      }
    }
  }
  if(kind==='palm'){
    shoal(0,0,12,4.2,stone)
    for(let j=0;j<6;j++)palm(7*cos(j*2.4),2,6*sin(j*2.4),range(8,16),range(-4,4))
    for(let j=0;j<23;j++)dome(9*cos(j*2.4),2.8+sin(j),7*sin(j*2.4),2.7,2.1,2.9,pick([0x308234,0x6fb822,0x89c72f]),solid,7)
  }
  if(kind==='garden'){
    shoal(0,0,9,3,reef)
    reefGarden(0,2,0)
    for(let i=0;i<7;i++)dome(6*cos(i*1.4),3,5*sin(i*1.4),2.1,1.1,2.4,pick([0xff7743,0xff588b,0xffbf47]))
  }
  if(kind==='spires'){
    shoal(0,0,9,3,lunar)
    crystals(0,1,0,16)
  }
  if(kind==='basalt'||kind==='cliffs'){
    const hot=kind==='basalt'
    shoal(0,0,10,2,hot?dark:storm)
    for(let i=0;i<27;i++){
      const r=range(0,9),a=i*2.4,h=range(.69,1.16)*(1-r*.068)*(hot?15:25)
      const x=r*cos(a),z=r*sin(a)
      rock(x,0,z,range(1.9,3.9),h,hot?dark:storm,hot?.68:.19,hot?0:-h*.21,6)
      if(hot){
        rod([x,.6,z],[x,h*.78,z],1.63,0xff4211,1.4,flow,6)
        dome(x,.6,z,2.5,.31,2.5,0xff5e17,flow,7)
      }
    }
  }
  if(kind==='ridge'){
    for(let j=0;j<20;j++){
      const x=range(-28,28),z=range(-30,30),h=range(9,27)
      rock(x,-2,z,range(6,19),h,[0x476c86,0x456785,0x467986],.13,range(-9,9),8)
    }
  }
  if(kind==='sail'){
    const hull=[11,0,0,0]
    dome(0,.41,0,2.6,1.03,5.3,white,hull,15)
    rod([0,.6,0],[0,11.8,0],.12,brass,.07,hull)
    for(const s of [-1,1]){
      surface(8,8,(u,v)=>{
        const f=(1-v)*u
        return [[s*(.2+4.4*f),1.8+v*(s>0?8.8:7.2),f*s*1.83+1.95*sin(PI*u)*(1-v)],v===.25?brass:s>0?coral:white,hull]
      })
    }
    rod([0,11,0],[2,11,0],.53,coral,.016,hull)
  }
  // Districts with a bespoke primary replace the older generic massing.
  const reach=kind.startsWith('reach-')
  if(!pos.length&&!reach&&![1,4,5,6,7,8,10,11,12,13,15,17,18,19,21,23,25,27,28,29].includes(area))destination(kind,{surface,rod,dome,ring,rock,shoal,palm,crystals,rng,range,pick,solid,lit,flow,foam})
  if(area>=0&&area<route.length)district(area,kind.startsWith('bank-'),{surface,rod,dome,ring,rock,shoal,palm,crystals,rng,range,pick,solid,lit,flow,foam},reach?Number(kind.slice(6)):-1)
  if(reach){
    const radius=lapLength/(Math.PI*2)
    for(let i=0;i<pos.length;i+=3){
      const r=radius+pos[i],theta=pos[i+2]/radius
      pos[i]=r*Math.cos(theta)-radius
      pos[i+2]=r*Math.sin(theta)
    }
  }
  if(!pos.length)throw Error('Missing island geometry: '+kind)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('pigment',new T.Float32BufferAttribute(pigment,3))
  geo.setAttribute('motion',new T.Float32BufferAttribute(motion,4))
  geo.setAttribute('occlusion',new T.Uint8BufferAttribute(area<0?new Uint8Array(pos.length/3*2):visibility(pos,indices,motion,reach),2,true))
  geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
  if(kind==='peak')geo.boundingSphere.radius+=18
  geo.boundingSphere.radius+=kind==='trestle'?42:3
  geo.name=kind
  return geo
}
