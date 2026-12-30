import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'
import {cryosphere} from './icefield.js?v=sr36'
import {lightworks} from './lightworks.js?v=sr36'
import {outpost} from './outpost.js?v=sr36'
import {penguins} from './polar.js?v=sr36'

// A tunnel through a shelf glacier. The intrados runs all the way through
// to the back of the ice and has a separate, irregular fracture at each end.
function blueGate(b){
  const {grid,range,pick,random,berg,icicle,halo}=b
  const ring=(u,v,off=0)=>{
    const a=-.747+4.624*u,phi=3.6*v+.37*sin(u*26)
    const r=18.6+.53*sin(14.7*u+phi)+.57*sin(u*24.6)+.316*sin(47.3*u-1.8*v)
    const X=-3.86+(r+1.1+off+.73*cos(21.73*u+v))*cos(a)+1.79*v
    const Y=9.31+(r+off*.9)*sin(a)+4.39*max(0,sin(a))**2-1.63*v+.38*sin(phi)
    const Z=-63.46-18.41*v+1.61*sin(u*19.6)+2.31*cos(4.*u+1.21)
    return [X,Y,Z]
  }
  const outer=(u,v)=>{
    const a=-.747+4.624*u
    const w=44.37
    const X=-3.77+w*cos(a)+2.19*v
    const Y=9.87+31.87*sin(a)-.282*X+.57*sin(26*u)+.71*sin(12.81*u)+1.99*v
    return [X,Y,-62.21-19.16*v+2.51*cos(15.6*u)+.58*sin(53.4*u)]
  }
  grid(103,26,(u,v)=>{
    const p=ring(u,v,range(-.381,.324)*sin(PI*v))
    return [p,0x28679b,M.ice,.71+.37*cos(4.6*v)+.21*sin(25.*u),u,v,.17*(1-v)]
  })
  for(const side of [0,1]){
    grid(103,18,(u,v,i,j)=>{
      const p=lerp(ring(u,side),outer(u,side),v)
      const k=sin(PI*v)**.56
      p[0]+=k*(range(-.47,.55)+.59*cos(u*63+v*2.85))
      p[1]+=k*(range(-.31,.68)+1.41*sin(63*u+.44))
      p[2]+=k*(1-2*side)*(.81+1.03*sin(u*93+v)+.51*sin(u*19.14-v*4.66)+range(-.61,.73))
      const thin=exp(-(((p[0]-23.71)/5)**2+((p[1]-16.46)/7.6)**2))+
        exp(-(((p[0]+24.19)/4.21)**2+((p[1]-17.83)/7.61)**2))
      return [p,0x2a75bb,M.ice,.84+range(-.14,.21)+.49*v+.17*sin(u*47.34+3*v),u,v,.963*thin]
    })
  }
  grid(103,14,(u,v)=>[outer(u,v),0x5081c9,M.ice])
  // Windblown, blue-shadowed snowbanks hang down past the cut face.
  const cap=[[-.021,-.144,-.71],[-.029,-.143,.31],[-.046,-.121,1.36],[-.044,-.036,1.68],
    [-.016,.003,1.37],[.029,.046,.84],[.076,.079,.11],[.17,.091,0],[.29,.112,0],[.57,.14,0],[.86,.151,0],[1.04,.089,.17]]
  grid(147,cap.length-1,(u,v,i,j)=>{
    const [e,h,z]=cap[j],p=outer(u,e)
    const lobes=.53+.24*sin(79.11*u)+.17*cos(143.1*u)+.175*sin(201*u)
    p[1]+=h*(h>=0?19:27+24*lobes)+range(-.183,.184)
    p[2]+=z+range(-.15,.15)
    return [p,0xfeffff,M.snow]
  })
  for(let i=0;i<73;i++){
    const u=range(.28,.713),v=range(.003,.49),p=ring(u,v,.32)
    const len=range(.91,4.41)+2.91*(i%6===0)
    icicle(...p,.138+len*.034,len,range(-.241,.13))
  }
  for(let i=0;i<108;i++){
    const [X,Y,Z]=outer(range(.21,.81),-.021)
    icicle(X,Y-1.41,Z+.51,range(.1,.31),range(1.17,4.11))
  }
  for(let s of sides){
    for(let i=0;i<28;i++){
      const x=s*(28.51+range(1.37,13.61))-3.71,h=(s>0?16.4:30.81)-.68*(abs(x)-31)+range(-4.6,3.11)
      berg(x,-2.14,range(-63,-55),range(2.03,4.21),h,range(2.81,5.03),s*range(-1.51,2.44),.24,0,pick([0x2367a2,0x25578a,0x2f5b93]),9)
    }
  }
  for(const [x,y,z,w,h] of [[22.81,17.11,-52.11,5.47,6.81],[-24.39,15.71,-53.47,4.1,9.31],[-21.56,32.11,-56.41,3.31,5.07]]){
    halo(x,y,z,w*1.61,h*1.38,0x02ccff,.331)
  }
}
function easternShelf(b){
  const {range,grid,icicle,shelf,berg,wash,froth,halo}=b
  // The underside of an undercut ice shelf curves back on itself. Water
  // breaks against its toe and the overhanging lip carries a snowy cap.
  const surf=(t,u)=>{
    const X=14.831+13.39*u+1.7*sin(t*PI)-2.69*t**4
    const Y=-1.56+t*9.11+3.41*u
    return [X+.19*sin(19.74*u+t*2.2)+.113*cos(61*u),Y,-22.14+6.1*u-2.66*sin(PI*t)+.79*cos(6.03*u)]
  }
  grid(44,24,(u,v)=>[surf(v,u),0x2188c7,M.ice,range(.78,1.09)+.21*v,u,v,.69*(1-u)])
  for(let i=0;i<42;i++){
    const t=i/41,[x,y,z]=surf(1,t)
    if(i%2===0)berg(x+5.86,-1.41,z-5.97,2.17,y+1.16,2.68,-1.21,.39,0,0x297ac6,12,.073)
    icicle(x,y+.041,z+.17,range(.11,.34),range(.611,2.97))
  }
  const top=[[.26,-.61],[.56,-.19],[.712,.24],[.46,.81],[-.21,1.27],[-3.9,1.69],[-7.46,2.27]]
  grid(47,top.length-1,(u,v,i,j)=>{
    const [x,y,z]=surf(1,u),[w,h]=top[j]
    return [[x-w*.47,y+h+range(-.067,.071),z+w],0xffffff,M.snow]
  })
  grid(11,29,(u,v)=>{
    const [x,y,z]=surf(v,0)
    return [[x+u*(4.71-v*1.3)+range(-.14,.14),y+u*.31,z-8.17*u],0x195ca4,M.ice,.71+.38*u,u,v,.34]
  })
  for(let j=0;j<16;j++){
    const t=j/16
    berg(20.74+5.71*t,-1.69,-32.7+8.66*t,3.8,5.21+t*3.21,4.19,1.03,.41,.46,0x488ac3,11,.21)
  }
  halo(14.81,2.93,-20.6,5.14,5.61,0x12edff,.227)
  for(let i=0;i<5;i++){
    const x=18.63+i*.41,z=-19.81+1.07*i
    wash(t=>[x+5.43*t,z+3.1*sin(t*PI)],56,3.21,1.21)
    froth(x+.46,.27,z,6.01,2.14+i*.71,3.3,164)
  }
}
export function frostPass(raw){
  const b=cryosphere(lightworks(raw))
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {berg,shelf,alpine,icicle}=b
  blueGate(b)
  for(let l=0;l<4;l++)for(let j=0;j<15;j++){
    const x=39.41+5.69*l+5.11*j*.71,z=-72.56+9.1*j*.43+3.77*l
    const h=8.1+4.91*l+8.21*sin(j*.36+1.51)+range(-1.31,2.21)
    berg(x-7.1,-2.41,z,7.06,h+5.13,6.97,-2.51,.89,.29,0x418ac9,21,.063)
  }
  for(let i=0;i<23;i++){
    const u=i/23,x=30.21-5.11*u+range(0,5),z=-52+34.61*u
    const h=.81+3.83*sin(PI*u)+range(-.711,.934)
    berg(x,-1.31,z,range(3.26,5.32),h,6.21,1.63,.56,0,0x548dc4,16,.062)
  }
  for(let j=0;j<26;j++){
    const x=-39.51-1.66*j,z=-45.71-1.67*j
    const h=32.47+11.27*sin(j*.41)+range(1.66,11.81)
    berg(x,-2.33,z,7.27,h,8.41,8.11,1.24,-.47,0x2169bc,16,.12)
  }
  easternShelf(b)
  for(const s of sides){
    for(let i=0;i<27;i++){
      if(i<14)continue
      const u=i/27,x=s*(13.7+35.37*u),z=-2.27-105.34*u
      const h=1.14+1.74*u+range(-1,2.3)
      shelf(x,-1.46,z,range(1.18,3.51),h,range(1.79,4.18),range(-.41,.61),.321,.843,18)
      if(i%3===1)wash(t=>[x+s*2.2*cos(t*tau),z+2.86*sin(t*tau)],26,2.11,.37)
    }
  }
  for(const [x,z,r,h,dx] of [[12,-249,54,44,-9],[31,-208,51,49,4],[-26,-198,53,23,-1],
    [43,-148,74,23,21],[106,-233,61,71,14],[-72,-207,47,64,-13],[39,-103,31,12,6]]){
    alpine(x,-3,z,r,h,.69*r,dx,true,64,23)
  }
  outpost(b)
  shelf(-13.69,-1.029,-.69,3.97,3.17,1.91,.21,.261,.671,37)
  penguins(b)
  wash(t=>[-11.84+2.44*cos(t*tau),-1.44+2.13*sin(t*tau)],97,1.27,.211)
}
