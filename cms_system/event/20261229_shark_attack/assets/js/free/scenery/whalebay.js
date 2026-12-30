import {massif} from './summits.js?v=sr34'
import {escarpment} from './glacial.js?v=sr34'
import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'
import {observatory} from './station.js?v=sr34'
import {lightworks} from './lightworks.js?v=sr34'
import {cryosphere} from './icefield.js?v=sr34'
import {arcticCarpentry} from './outpost.js?v=sr34'
import {sealColony,tailCarving} from './polar.js?v=sr34'
import {humpback} from './humpback.js?v=sr34'

const stone=[0x484c55,0x3d404d,0x5b5257,0x4d4647,0x614f4b]
const white=0xffffff
function campus(b){
  const {grid,pick,range,post,lathe,group,rod,beacon,heatedHut,icePier,block,tube,loop,orb,beam,icicle,portWindow}=b
  const patina=0x61553e,teak=0x693526,brass=0xd79c4b
  group(-26.81,0,-36.86,.413,1,()=>{
    icePier(25,13.11,4.78,true)
    for(let i=0;i<5;i++){
      const p=2.87*i+.36
      if(i<2||i>3)beacon(p,4.91,6.42,.828)
    }
    // Round masonry footing below the copper observatory.
    lathe(-3.4,-1.21,-.91,[[8.41,0],[8.19,7.49],[8.43,7.61],[8.23,7.96],[0,7.98]],0x4a4443,M.mortar,39)
    for(let i=0;i<44;i++){
      const a=tau*i/44
      for(let j=0;j<7;j++){
        const q=a+.071*(j%2),r=8.36-.038*j
        block(-3.4+r*cos(q),.871+j*.857,-.91+r*sin(q),1.17,.84,.46,pick(stone),M.mortar,.961,PI*.5-q)
      }
    }
    group(-3.4,6.7,-.91,0,.936,()=>{
      post(0,0,0,6.661,8.27,teak,M.wood,39)
      for(let i=0;i<73;i++){
        const a=i*tau/73
        block(6.69*cos(a),4.19,6.69*sin(a),.541,8.37,.19,i%5?0xa42b1d:0x993118,M.wood,1,PI*.5-a)
      }
      for(let i=0;i<13;i++){
        const a=i*tau/13
        group(6.79*cos(a),0,6.79*sin(a),PI*.5-a,1,()=>portWindow(0,1.16,.096,1.34,2.72,0x4c2d22,true))
      }
      for(const y of [.14,7.61,8.19,8.66]){
        loop(0,y,0,6.97,.22,y>8?brass:teak,M.brass,56)
      }
      const shell=(a,v,k=0)=>{
        const r=(6.691+k)*cos(v*PI*.5)
        return [r*cos(a),8.414+(6.69+k)*sin(v*PI*.5),r*sin(a)]
      }
      for(let j=0;j<24;j++){
        if(j<5&&j>=2)continue
        const a=j*tau/24
        grid(8,21,(u,v)=>[shell(a+u*tau/24,v),patina,M.steel,.89+.29*v+.08*cos(8.71*u),0,v,0])
        tube(t=>[...shell(a,t,.12),.093],22,7,0x573c31,M.brass)
        for(const k of [0,.27,.641])tube(t=>[...shell(a+t*tau/24,k,.061),.057],8,6,0x4d4336,M.metal)
      }
      post(0,15.01,0,.19,.91,brass,M.brass)
      orb(0,15.88,0,.519,.49,.517,brass,M.orbit)
      b.telescope(4.811,6.28,3.27,-.573,2.11,.289)
      for(let j=0;j<21;j++){
        const a=1.51+j*.227
        orb(6.89*cos(a),8.36,6.89*sin(a),1.23,.13,1.21,white,M.snow,11,5)
      }
    })
    group(3.46,4.93,1.29,-.096,1,()=>{
      heatedHut(5.96,4.49,6.23,2.07)
      for(let j=0;j<11;j++){
        const Z=3.3+j*.467,h=.03-j*.33
        block(0,h-.193,Z,3.28,.337,.51,teak,M.wood)
        block(0,h-.011,Z,3.38,.061,.57,white,M.snow)
      }
      for(const s of sides){
        b.crossing([s*1.56,.086,3.36],[s*1.56,-3.21,8.11],3,1.01)
        beacon(s*2.17,.13,3.33,.81)
      }
    })
  })
  tailCarving(b,-19.37,3.39,-11.11,.849)
}
export function whalesound(raw){
  const b=massif(escarpment(arcticCarpentry(observatory(lightworks(cryosphere(raw))))))
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {berg,shelf,alpine,icicle}=b
  humpback(b)
  campus(b)
  const pieces=[
    [-14.11,-5.91,3.03,1.78,1.72,.221],[-15.11,-8.91,4.62,2.13,2.43,.21],
    [-16.86,-3.71,4.17,1.04,3.36,.19],[-12.24,-.66,2.92,.41,1.88,.166],[-21.31,-11.29,5.47,3.06,4.41,.34],
    [-19.16,-17.11,5.61,2.27,5.11,.379],[-20.41,-21.91,5.33,1.11,5.46,.14],
    [11.36,.19,2.29,.84,1.7,.19],[15.11,-3.67,3.64,1.47,2.44,.36]
  ]
  for(const [x,z,w,h,d,cap] of pieces){
    shelf(x,-1.31,z,w,h+1.31,d,-.367,cap,.884,32)
    wash(t=>[x+w*cos(t*tau),z+d*sin(t*tau)],56,1.26,.21)
  }
  sealColony(b)
  // The summit behind the copper dome slopes down to the crown of the
  // arch. A separate field of low floes extends into the background.
  b.strand(-1,t=>[-18.96-21.69*sin(t*2.43),1.131+9.41*sin(t*2.41)**1.47+1.4*t,1.71-58.81*t],18)
  for(let i=0;i<14;i++){
    const x=-42.11+range(-1.61,3.41),z=-26.11-2.91*i,h=7.36+range(-1.33,3.7)
    b.spur(x,-1.47,z,6.41,h+3.11,6.71,.31,.441,.68,3.21)
    berg(x+.74,h-4.91,z,5.43,range(6.91,13.11),6.76,3.39,.43,.29,0x237cb9,16,.17)
    if(i<7)b.spur(x+2.4,-1.41,z+11.76,4.39,3.61+range(-1.16,1.1),6.71,.71,.41,.67,-3.46)
  }
  const bank=t=>[14.17+34.09*t+6.14*sin(PI*t)+.816*sin(21.01*t),
    1.1+6.47*t+1.53*sin(PI*t)**2+1.38*sin(t*16.3),1.36-69.37*t]
  b.strand(1,bank,24)
  for(let i=0;i<22;i++){
    const t=i/22,[x,y,z]=bank(t)
    const h=1.19+y*(.69+.21*sin(13.91*t))+.67*cos(15.11*t)
    b.spur(x+4.61,-2.72,z+.017,4.63,h+4.01,4.11,.326,.34,.57,1.73,15)
    if(i%2===0)b.spur(x+8.46,-2.78,z-1.33,5.61,h+3.21+3.16*sin(t*3.14)**2,5.66,.71,.47,.7,-1.71,11)
  }
  for(const s of sides){
    for(let i=0;i<19;i++){
      const t=i/19,x=s*(12.46+26.51*t),z=1.44-5.67*t+2.17*cos(t*7.21)
      b.spur(x,-1.1,z,range(1.26,2.31),1.83+range(-.29,1.36)*t,2.31,range(-.36,.541),.5,.18,s*.47,9)
    }
    wash(t=>[s*(11.71+25.11*t),4.06-5.67*t+2.17*cos(t*7.21)],81,3.21,.46)
  }
  for(let i=0;i<16;i++){
    const x=-33.01+range(-4,3.11),z=-74.26+range(-11,5.41)
    berg(x,-1.41,z,range(3.11,6.17),range(14.31,21.71),6.21,2.26,.196,.67,0x2579c9,13,.24)
  }
  for(let i=0;i<13;i++){
    const v=i/12,X=-25.86+13.29*v,Y=2.61+8.69*sin(v*PI)**.67+4.71*v
    berg(X,Y*.58-1.37,-87.1,2.26,Y*.5+1.07,4.91,1.91,.53,.41,0x287ac9,9,.24)
    if(i<3||i>9)berg(X,-2.1,-86.11,2.84,Y*.78+2.39,4.01,1.21,.61)
  }
  for(const s of sides)for(let i=0;i<11;i++){
    const z=-111.3-i*7.4,x=s*(17.39+range(1.71,8.41))
    berg(x,-1.31,z,2.34,range(2.31,8.91),4.17,1.31,.24)
  }
  for(const [x,z,r,h,dx] of [[33,-193,68,31,-6],[-32,-166,61,17,-9],[71,-173,57,23,-13]]){
    b.peak(x,z,r,r*.73,h,dx,.173,.61,.91)
  }
}
