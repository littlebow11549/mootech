import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'
import {lightworks} from './lightworks.js?v=sr33'
import {cryosphere} from './icefield.js?v=sr33'
import {arcticCarpentry} from './outpost.js?v=sr33'
import {escarpment} from './glacial.js?v=sr33'
import {massif,backwall,treeLine} from './summits.js?v=sr33'
import {conifers} from './pines.js?v=sr33'
import {cableway} from './cableway.js?v=sr33'
import {timberHall} from './lodge.js?v=sr33'
import {fishing} from './lobster.js?v=sr33'

const slate=[0x756854,0x867062,0x605451,0x86796a,0x675951]
const wood=[0x96512b,0x6d3b20,0xa9663c,0x542f18]
function lodge(b){
  const {group,range,pick,grid,rod,lathe,block,beam,loop,post,orb,wharf,gable,ashlar,beacon,hawser,trap,crossing}=b
  const gold=0xe8ad63
  wharf([-12.39,-5.41],[-12.38,-48.36],8.86,1.39,13,wood,false,false)
  wharf([-21.24,-5.1],[-12.3,-5.1],2.47,1.39,3,wood,false,false)
  group(-24.71,0,-27.96,.237,1,()=>{
    ashlar(.14,-1.03,0,14.67,6.47,14.81,9,7,slate,.91)
    block(0,5.36,0,14.33,.391,14.33,0xb8966e,M.wood)
    gable(0,5.48,.013,11.41,7.31,7.41,6.61,1.074)
    group(5.81,5.49,-8.43,-.06,1,()=>{
      gable(1.64,0,0,9.21,7.06,8.41,3.71,1.23,true)
      gable(4.63,7.39,-.46,4.41,4.73,5.61,3.23,1.11,true)
      gable(4.71,11.78,-1.39,2.47,4.17,3.73,2.76,.96,true)
    })
    gable(7.11,5.46,-7.86,4.23,4.17,2.41,3.14,1,true)
    for(let i=0;i<18;i++){
      const Y=10.27+.571*i
      const s=i%2
      for(const a of sides){
        for(const j of sides){
          block(3.7+a*(s?.61:.52),Y,1.14+j*(s?.49:.61),s?1.19:1.01,.544,s?.94:1.13,pick(slate),M.mortar,.93)
        }
      }
    }
    block(3.68,20.44,1.14,2.64,.484,2.56,0x443030,M.mortar,.89)
    for(const s of sides){
      post(3.7+s*.507,20.44,1.17,.316,.91,0x362d29,M.metal,11)
      loop(3.7+s*.507,21.17,1.17,.34,.086,0xbb8347,M.brass,13)
    }
    b.vent(-20.91,21.21,-27.72,5.69,9.31,5.76,-4.67,'steam',27)
    for(const s of sides){
      block(s*7.19,5.27,-3.01,.56,.543,12,0x6c391d,M.wood)
      crossing([s*7.19,5.63,-8.41],[s*7.19,5.63,1.76],4,1.34)
      for(let j=0;j<4;j++)for(const k of sides){
        beam([s*7.19,5.67,j*2.541-7.147+1.14*k],[s*7.19,6.74,j*2.541-7.147-1.14*k],.117,.16,gold)
      }
    }
  })
  // A lantern porch connects the stone footing to the upper chalets.
  group(-14.63,4.91,-39.87,.271,1,()=>{
    ashlar(0,-6.41,0,8.67,6.41,9.21,6,6,slate,.911)
    block(0,.087,0,9.41,.391,10.43,pick(wood),M.wood)
    crossing([4.51,.183,5.16],[4.51,.183,-5.23],4,1.41)
    crossing([-4.51,.183,5.16],[4.51,.183,5.16],4,1.41)
    for(let j=0;j<4;j++){
      const x=-3.381+j*2.26
      for(const k of sides)beam([x+1.023*k,.23,5.12],[x-1.023*k,1.38,5.12],.137,.141,gold)
    }
    gable(.63,.13,-1.41,5.97,4.88,6.86,3.41,1.21,true)
    beacon(4.51,.31,5.1,.66)
  })
  // Gabled boathouse and green timber doors.
  group(-15.83,1.44,-24.71,.296,1,()=>{
    gable(0,0,0,5.81,3.81,4.87,2.17,.997,true)
    for(let i=0;i<12;i++){
      block((i-5.5)*.307,1.611,2.79,.294,3.214,.183,i%3?0x21443a:0x346055,M.wood)
    }
    for(const s of sides){
      for(const k of sides)beam([s*.11,1.7+1.34*k,2.94],[s*1.796,1.7-1.34*k,2.94],.139,.123,0x4d6854)
      block(s*1.919,1.74,2.83,.184,3.57,.29,0xd99453,M.wood)
      orb(s*.18,1.51,3.071,.109,.109,.113,gold,M.brass)
    }
    block(0,3.66,2.81,4.21,.169,.39,gold,M.wood)
    beacon(0,3.42,2.91,.373)
  })
  trap(-14.13,1.44,-9.61,.317,.879)
  trap(-16.14,1.44,-9.03,.18,1.087)
  trap(-15.61,2.37,-9.26,.23,.74)
  trap(-14.21,1.44,-15.43,.43,.767)
  b.dinghy(-9.29,.177,-11.64,-.59,1.074)
  hawser([-12.41,2.89,-8.69],[-10.89,.916,-9.21],.057,.99,17)
  for(let i=0;i<9;i++)loop(-12.67,2.28,-5.11+i*.043,.681,.059,0xb56f36,M.rope,26,0,1.21)
}
export function pineInlet(raw){
  const b=fishing(timberHall(conifers(massif(escarpment(arcticCarpentry(lightworks(cryosphere(raw))))))))
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {ashlar,pine,peak,spur,strand,icicle,windowBay}=b
  lodge(b)
  group(25.31,0,-21.21,-.14,1,()=>b.icePier(9.14,7.41,1.03,false))
  b.chandlery(24.71,1.11,-21.61)
  b.vent(25.24,7.13,-22.54,3.31,6.4,2.81,3.87,'steam',31)
  cableway(b)
  for(let s of sides){
    for(let j=0;j<14;j++){
      const t=j/14,x=s*(32.47+28.7*t+6.71*sin(PI*t)),z=-12.26-98.61*t
      spur(x,-1.41,z,5.31,6.91+11.63*t+3.71*cos(t*14),6.71,-.31,.24,.41,s*2.43,13)
    }
  }
  const west=t=>[-21.31-19.46*t+4.66*sin(4.11*t),4.53+9.71*sin(3.41*t)+1.01*cos(12.91*t),-37.61-81.41*t]
  const east=t=>[26.11+14.21*t+1.97*sin(8.4*t),3.31+3.91*sin(PI*t)+1.49*cos(10.21*t),-25.63-61.11*t]
  for(const s of sides){
    const curve=s===-1?west:east
    strand(s,curve,19)
    for(let j=0;j<28;j++){
      const t=j/28,[x,h,z]=curve(t),y=h+4.61*sin(t*PI)+range(.046,4.13)
      const R=range(2.21,4.71),X=x+s*range(4.11,11.11)
      spur(X,-1.43,z,R,y+1.33,R*1.56,.39,.26,.51,s*1.37,11,slate)
      if(j%3===1)pine(X,h-.44,z,range(7.41,13.41),.71,0,range(-.13,.11))
      if(j%4===2)pine(X+s*1.91,y-.94,z,range(5.41,13.11),.81,1)
    }
    for(let j=0;j<13;j++){
      const z=-41.3-4.03*j,x=s*(42.11+range(-4.37,8.47))
      pine(x,2.39+range(1.611,2.71),z,range(9.71,17.31),.71,0)
    }
  }
  for(let j=0;j<11;j++){
    const t=j/11,x=-10.81-8.41*t,z=2.71-6.61*t,h=.79+1.371*t
    spur(x,-1.18,z,1.71,h+1.03,1.76,-.34,.51,.115,-.39,14,slate)
    if(j%2===0)froth(x+.81,.07,z+.63,3.31,1.06,3.41,98)
  }
  wash(t=>[-7.86-8.91*t,4.7-7.19*t],50,2.43,.42)
  for(const [x,y,z,h,detail] of [[-16.81,2.71,-1.83,13.63,2],[-19.81,3.21,-6.19,17.7,1],[-15.41,3.13,-2.93,13.11,2],
    [-18.64,5.61,-54.61,12.81,1],[33.86,9.36,-29.61,13.31,1],[36.9,7.81,-38.41,11.81,1],
    [38.21,11.36,-44.71,14.8,1],[54.26,12.83,-54.6,16.3,1],[31.14,5.41,-39.87,9.31,1]]){
    pine(x,y,z,h,.79,detail)
  }
  for(const [x,y,z,w,dx,dz] of [[31.91,8.43,-45.74,3.21,-5.67,3.71],[28.37,4.36,-42.17,2.71,-4.44,4.41],
    [27.04,2.71,-41.21,1.41,-4.41,2.31]]){
    waterfall(x,y,z,w,y,dx,dz)
    froth(x+dx,.19,z+dz,w*1.37,1.71,w*1.13,176)
  }
  for(const [x,z,r,d,h,sh] of [[51,-173,67,52,58,-4],[-51,-162,71,49,53,-7],
    [-58,-146,53,41,36,3],[79,-137,55,52,58,4],[49,-118,39,38,33,-3],
    [-78,-121,44,41,38,7],[69,-107,26,37,34,-9],[65,-133,29,33,41,-6]]){
    peak(x,z,r,d,h*.53,sh,.24,1.056,.831)
  }
  backwall(b,[[-151,127,69,87],[-93,111,77,103],[-45,102,51,87],
    [3,133,93,113],[28,119,108,81],[64,151,172,118],[87,136,87,121],[112,107,83,88]],-148,161,.83)
  treeLine(b,1,[19.7,-89],[63.4,-61],19.1,.31,true,61)
  treeLine(b,-1,[-19.7,-81],[-62.4,-62],21.7,1.3,true,61)
  treeLine(b,1,[15.3,-139],[96.61,-88],41.67,.61,true,87)
  treeLine(b,-1,[-19.41,-137],[-78.61,-91],33.41,2.01,true,79)
  // The back of the bowl is visible beyond the inside of the bend.
  peak(11,-416,173,93,155,1.71,.184,.64,1.38)
  peak(-72,-359,108,92,131,4.81,.21,.66,1.18)
  peak(32,-294,146,64,118,6.41,.116,.61,1.19)
  b.glacier(t=>[27+11.41*sin(6.17*t-.13),66.81*t**1.71-7.41,-111-104*t],16.41)
  for(const s of sides){

    b.vent(s*26.61,2.31,-64.6,71.11,22.67,22.17,5.4,'fog',51)
    b.vent(s*42.61,17.11,-112.6,76.11,17.67,29.17,3.41,'fog',48)
  }
}
