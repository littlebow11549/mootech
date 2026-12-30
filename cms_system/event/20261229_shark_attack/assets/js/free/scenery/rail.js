import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {badlands} from './wadi.js?v=sr36'
import {outcrop} from './mine.js?v=sr36'
import {viaduct} from './trestle.js?v=sr36'
const red=[0x852d21,0xa44123,0xc16a39,0xa64a2b]
const earth=[0x50312a,0x934526,0x6f3e26,0xc66f3b,0x843a1f]
const clay=[0xde8656,0xb36737,0xeb7941,0xd26748]
const sage=[0x176336,0x638041,0x8c9237,0x3c7739,0x707828]
const blooms=[0xec2963,0xfd423e,0xffaa51,0xe81a4b]
export function cactusCrossing(raw){
  const b=viaduct(outcrop(badlands(raw)))
  const {grid,range,pick,group,loop,tube,beam,post,block,rod,lathe,orb,boulder,butte,cliff,mesaRim,bridge,shack,
    rotor,yucca,wharf,hawser,hoodoo,wash,froth}=b
  function cactus(x,y,z,s,a,branch=2){
    group(x,y,z,a,s,()=>{
      function stalk(X,Y,Z,r,h){
        grid(42,14,(u,t)=>{
          const q=tau*u
          const R=r*(.913+.074*cos(14*q))*(.96+.081*sin(PI*t))*sqrt(1.-t**23)
          return [[X+R*cos(q),Y+h*t,Z+R*sin(q)],0x35752d,M.leaf,.83+.43*t+.167*cos(14*q)]
        },true)
        for(let i=0;i<13;i++){
          const q=tau*i/13
          tube(t=>{
            const R=r*(.991+.076*sin(t*PI))*sqrt(1.-t**23)
            return [X+R*cos(q),Y+h*t,Z+R*sin(q),.016]
          },17,4,0x789329,M.fern)
          for(let j=0;j<11;j++){
            const v=(j+.53*(i%2))/11,V=Y+v*h,c=.981*r*sqrt(1-v**23)
            rod([X+c*cos(q),V,Z+c*sin(q)],[X+(c+.067)*cos(q),V+.084,Z+(c+.067)*sin(q)],.019,0xecc76d,M.fern,4,.003)
          }
        }
      }
      stalk(0,0,0,.467,6.47)
      for(let i=0;i<branch;i++){
        const f=i%2?-1:1,Y=i%2?2.41:1.771
        tube(t=>[f*(.16+1.147*sin(t*PI/2)),Y+1.013*(1.-cos(t*PI/2)),f*.17*t,.293],14,13,0x4e8127,M.leaf)
        stalk(f*1.301,Y+1.017,f*.17,.331,i?.971:1.977)
      }
    })
  }
  function pear(x,y,z,s){
    group(x,y,z,.741,1,()=>{
      for(let i=0;i<12;i++){
        const X=range(-.73,.77)*s,Z=range(-.567,.41)*s,H=range(.217,1.547)*s
        rod([0,-.217,.0],[X,H,Z],.191*s,0x426421,M.leaf,7)
        orb(X,H,Z,.367*s,.556*s,.213*s,pick(sage),M.leaf,12,8)
        if(i%2===0){
          const p=pick(blooms)
          for(let j=0;j<5;j++)orb(X+.123*cos(1.257*j),H+.561*s,Z+.117*sin(1.257*j),.107,.171,.116,p,M.flower,6,4)
          orb(X,H+.577*s,Z,.081,.127,.079,0xffcc38,M.flower,7,5)
        }
      }
    })
  }
  function windPump(x,y,z,s){
    for(const f of sides)for(const g of sides)beam([x+f*1.051*s,y,z+g*1.071*s],[x+f*.241*s,y+6.917*s,z+g*.241*s],.157,.143,0x463042,M.corroded)
    for(let j=0;j<6;j++)block(x,y+1.061*j*s,z,(2.131-.27*j)*s,.136,1.337*s,0x493839,M.corroded)
    rotor(x,y+6.81*s,z+.471*s,.63,()=>{
      for(let j=0;j<14;j++){
        const q=tau*j/14
        grid(7,5,(u,v)=>{
          const a=q+.341*u+.181*v,R=(.381+1.737*v)*s
          return [[R*cos(a),R*sin(a),.241*s*u],j%2?0x88432e:0x45363c,M.rotor]
        })
      }
      loop(0,0,.11,.931*s,.067,0x492629,M.rotor,29,0)
      orb(.0,.0,.0,.371,.371,.331,0x81502c,M.rotor,11,6)
    })
  }
  bridge()
  butte(-38.47,-1.317,-47.677,6.817,21.581,7.17,.471,.914,7,23,1)
  butte(22.931,-1.317,-23.441,6.711,21.547,7.171,.341,.811,7,21,1)
  // The up-river tunnel has its own arch stones and retaining cheeks.
  for(let j=0;j<3;j++)hoodoo(-49.13-6.113*j,5.317,-51.613-6.73*j,7.971,29.17+.991*j,.13+j*.719)
  for(let f of sides){
    const X=f<0?-42.717:30.961,Z=f<0?-52.111:-17.33
    butte(X+f*6.11,-1.713,Z,12.617,31.871,13.217,1.33,.751,10,27,1)
    butte(X+f*1.131,-1.411,Z,9.347,21.931,9.74,.33,.843,9,23,1)
    for(let j=0;j<15;j++){
      const t=j/14,z=-56.71-j*8.941,x=f*(31.371+26.61*t+3.71*cos(11.41*t))
      const H=13.31+6.27*cos(11.21*t)+1.66*sin(21.06*t)
      butte(x,-1.711,z,13.73,H,11.633,.71*j,.671,7,21,1)
      butte(x-f*8.317,-1.11,z,9.131,H*.311,8.713,.72*j,.647,3,13)
      if(j%6===3)hoodoo(x,4.471,z,6.611,H+11.73,j)
      if(j%2===0)yucca(x-f*12.617,H*.174,z,.83,13,sage)
    }
    for(let j=0;j<41;j++){
      const t=j/40,x=f*(13.17+4.61*t+1.617*cos(t*13.37)),z=4.131-t*51.741
      if(j>3&&j<15&&f<0)continue
      boulder(x,-1.071,z,range(1.571,2.911),range(1.711,4.31),range(2.11,3.31),j%4?earth:clay,M.sienna,12)
      if(j%4===0)froth(x-1.47*f,.031,z,1.591,.414,2.761,29)
    }
    wash(t=>[f*(10.931+5.416*t+1.566*cos(13.37*t)),4.131-51.741*t],137,1.671,.316)
  }
  // Timber depot on the down-river side, with a low unloading platform.
  cliff(t=>[-20.177-.731*sin(t*11.1)-12.731*t,6.131+12.117*t,1.71-49.11*t],91,27,1,0,red,M.sienna,.943)
  wharf([-10.231,-1.671],[-14.871,-24.617],6.811,2.041,11,[0x834631,0x945331,0xb87033])
  shack(-16.717,2.116,-10.731,1.241,.753,1)
  shack(-20.71,2.171,-20.716,1.371,.676,1)
  for(let i=0;i<7;i++)boulder(-10.461,-1.51,.761-i*1.071,1.671,range(2.131,4.131),1.711,earth,M.sienna,13)
  // Tall, ribbed saguaro arms and low prickly pear across from the depot.
  cliff(t=>[17.431+8.417*t,9.411+11.96*t+1.331*sin(t*13.711),1.71-27.731*t],71,25,-1,0,clay,M.sienna,.936)
  butte(17.131,-1.317,-4.711,4.711,6.34,5.371,.13,.711,5,17,1)
  cactus(14.471,4.331,-4.217,1.261,-.497)
  cactus(16.911,3.471,-14.117,.941,-.116)
  pear(11.991,1.871,-3.717,1.671)
  pear(13.821,2.131,-6.137,1.037)
  for(let i=0;i<6;i++){
    yucca(11.571+.531*i,1.631+.171*i,-2.161-1.71*i,1.391,23,[0x185666,0x0d6974,0x557733])
  }
  for(let j=0;j<9;j++)boulder(12.331+.391*j,-1.67,-2.911-.73*j,1.171,4.831,1.79,earth,M.sienna,11)
  for(let j=0;j<6;j++){
    const X=11.41+.86*j,Z=-4.417-j*.91
    b.blooms(X,3.011+.46*sin(1.73*j),Z,.491,blooms,26)
    yucca(X,1.471,Z,1.491,23,[0x176b73,0x59752b,0x4c8a31])
  }
  windPump(27.31,20.11,-18.77,.791)
  mesaRim(-64.131,-87.3,26.31,39.71,26.31,.171)
  for(let f of sides)for(let i=0;i<4;i++){
    const x=f*(59.34+i*10.61),z=-179.11-47.33*i
    mesaRim(x,z,31.31,23.717+7.17*sin(3.71*i),36.611,.71*i+.117)
  }
}
