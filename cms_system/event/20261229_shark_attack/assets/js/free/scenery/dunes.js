import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

import {sanctuary} from './bastet.js?v=sr35'
import {riverWorks} from './papyrus.js?v=sr35'
import {gardenCourt} from './garden.js?v=sr35'
import {quays} from './masonry.js?v=sr35'
const ashlar=[0xf5c98c,0xd29657,0xf0b872,0xecbd79,0xe9b273,0xf1ad65]
const bed=[0x765235,0x9f7247,0xa8683e,0xc4863e,0xc18b5c]
const green=[0x355519,0x567623,0x648921,0x9b9d21,0x738c26]
const gold=0xffb52a,blue=0x0c58a4,cream=0xfac681
export function sunlitDunes(raw){
  const b=riverWorks(sanctuary(quays(gardenCourt(raw))))
  const {range,pick,grid,block,tube,post,orb,rod,lathe,group,blades,loop,boulder,crown,palm,crane,
    guardian,obelisk,pavilion,lotus,pennon,urn,scoop,wash,froth}=b
  function sandHill(x,z,w,h,d,angle,seed){
    group(x,0,z,angle,1,()=>{
      grid(44,18,(t,v)=>{
        const fold=.141*sin(t*11.3+seed)+.13*cos(t*21.61+seed)
        const crease=sin(t*PI)**.51
        const profile=v<.5?pow(2*v,1.71):pow(2-2*v,.87)
        const X=(t-.5)*w,Z=d*(.5-v+.14*cos(t*6.1+seed)+fold*.23)
        const H=(h*(1.+fold)+3.31*cos(seed+t*13.61+v))*profile*crease-2.36
        return [[X,H,Z],0xeeac64,M.dune,.881+.18*t+.071*fold]
      })
    })
  }
  function pyramid(x,z,w,h,a,n){
    group(x,-1.81,z,a,1,()=>{
      // Stepped core, individually staggered facing slabs and a polished cap.
      const r=.851,dh=r*h/n
      for(let i=0;i<n;i++){
        const D=w*(1-i*r/n)
        block(0,(i+.497)*dh,0,D*.998,dh*1.013,D*.998,0x87552e,M.royal,1-.471*w*r/n/D)
      }
      for(let side=0;side<4;side++)group(0,0,0,side*PI/2,1,()=>{
        for(let i=0;i<n;i++){
          const D=w*(1-i*r/n),joints=Math.ceil(D/dh*.457),dw=D/joints
          const q=i%2===1?.5:0
          for(let j=0;j<joints+q;j++){
            const L=dw*max(0,j-q),U=dw*min(joints,j-q+1)
            const c=pick(ashlar)
            // A close-fitting limestone casing follows the slope of the core.
            // Incised mortar joints expose the darker stone underneath.
            const q0=(L+.008*dw)/D,q1=(U-.008*dw)/D
            grid(1,1,(u,v)=>{
              const f=(i+.013+.974*v)/n
              const R=(w*(1-f*r)+r*w/n)*.5
              const X=(mix(q0,q1,u)*2-1)*R
              return [[X,h*f*r,R+.091],c,M.limestone,1-.05*v]
            })
          }
        }
      })
      const d=w*(1-r+r/n)
      block(0,(r+1)*h*.5,0,d,(1-r)*h,d,gold,M.lapis,.0011)
      block(0,r*h+.11,0,d*1.043,.39,d*1.043,0xffda46,M.lapis)
    })
  }
  function plinth(x,y,z,w,h,d,a,row=.571){
    group(x,y,z,a,1,()=>{
      const n=Math.ceil(h/row),rise=h/n
      block(0,h*.5,0,w-.337,h-.031,d-.337,0x9e6536,M.limestone)
      for(let j=0;j<4;j++){
        const W=j%2?d:w,D=j%2?w:d
        group(0,0,0,j*PI*.5,1,()=>{
          const count=Math.ceil(W/1.691),width=W/count
          for(let i=0;i<n;i++){
            const q=i%2===0?0:.5
            for(let k=0;k<count+q;k++){
              const L=max(0,k-q)*width,U=min(count,k+1-q)*width
              block(.5*(U+L-W),(i+.5)*rise,D*.5-.183+range(-.023,.019),
                U-L-.017,rise-.019,.411,pick(ashlar),M.riverbank,range(.971,1.019))
            }
          }
        })
      }
      block(0,h-.067,0,w+.114,.146,d+.123,cream,M.limestone)
    })
  }
  function templeStairs(x,z,a,n,w){
    group(x,0,z,a,1,()=>{
      for(let j=0;j<n;j++){
        const Y=.296*j,Z=-.63*j
        for(let k=0;k<7;k++)block(w*(k-3)/7,Y-.137,Z,w/7-.016,.31,.661,pick(ashlar),M.riverbank)
        block(0,Y-.291,Z-.317,w,.591,.61,0x96542a,M.riverbank)
        for(const f of sides){
          const X=f*(w*.5+.966)
          block(X,(Y-.381)*.5,Z,1.911,Y+1.471,.634,pick(ashlar),M.riverbank,.971)
          block(X,Y+.53,Z,1.939,.207,.663,cream,M.riverbank)
        }
      }
    })
  }
  function brazier(x,y,z,s){
    group(x,y,z,0,s,()=>{
      lathe(0,0,0,[[.73,.0],[.74,.23],[.421,.371],[.891,.601],[1.32,1.151],[1.49,1.197],[1.46,1.293],[1.33,1.291],[1.19,1.011],[.0,.381]],blue,M.lapis,22)
      loop(0,1.29,0,1.431,.113,gold,M.lapis,24)
      loop(0,.47,0,.791,.074,gold,M.lapis,23)
      for(let i=0;i<13;i++){
        const a=tau*i/13
        tube(t=>[(.771+t*.671)*cos(a),.471+.763*t,(.771+t*.671)*sin(a),.054+.094*sin(PI*t)],9,6,gold,M.lapis)
      }
      blades(0,1,.0,.671,1.361,16,green)
    })
  }
  // West bank. Papyrus clumps, oblong clay jars and the scoop by the temple.
  plinth(-19.19,-.791,-13.843,12.14,2.797,27.331,.051)
  plinth(-15.337,-.831,-6.16,5.61,1.971,8.31,.063)
  plinth(-16.741,-.781,-17.261,9.711,2.093,13.31,.137)
  pavilion(-17.343,2.043,-10.897,.911,1.089)
  for(let j=0;j<7;j++)urn(-13.27-.643*cos(2.31*j),2.051,-3.219-j*1.573,.637+.441*sin(1.641*j)**2)
  scoop(-13.117,1.371,-12.311,.113,1.01)
  for(let j=0;j<9;j++){
    const Z=1.441-2.07*j,X=-14.717+1.813*cos(j*.731)
    boulder(X,-1.37,Z,2.273,range(1.881,2.537),2.211,bed,M.riverbank,11)
    blades(X,1.007,Z,1.061,1.837,17,green)
    froth(X+1.27,.0,Z,1.673,.217,2.171,13)
  }
  boulder(-11.814,-.971,-1.333,1.796,1.861,1.731,bed,M.riverbank,15)
  crane(-11.327,.819,-1.691,.79,.17)
  for(let j=0;j<9;j++){
    const X=-13.97+.367*cos(j)
    blades(X,-.367,1.437-j*.616,.697,range(2.371,4.117),23,green)
    const V=range(2.67,4.17),Z=1.31-j*.741
    rod([X,-.941,Z],[X+.396,V,Z],.052,0x809522,M.fern,6)
    orb(X+.381,V,Z,.509,.37,.469,0xa2a227,M.leaf,10,4)
  }
  wash(t=>[-12.27+.39*sin(7*t),3.41-27.11*t],76,1.031,.169)
  for(let j=0;j<7;j++){
    const Z=-4.47-4.617*j
    palm(-22.137-2.317*sin(j),1.737,Z,range(7.171,11.81),range(.433,2.37),.13+j*.127,15,15)
  }
  for(let j=0;j<26;j++){
    const X=-18.01-j*.547-2.41*sin(.739*j),Z=-22.314-4.76*j
    const H=3.94+3.41*sin(j*.413)
    boulder(X,-1.31,Z,5.311,2.41+H*.57,6.471,bed,M.riverbank,9)
    if(j%3===0)boulder(X+1.67,-1.341,Z+1.231,4.17,4.47,4.46,bed,M.riverbank,9)
    palm(X,1.81,Z,range(6.17,12.917),2.117,.41,j<12?11:7,j<7?9:4)
    crown(X+1.71,1.731,Z,3.317,1.437,2.873,green,11)
    if(j%3===0)blades(X+4.13,-.137,Z,1.216,2.137,13,green)
  }
  // The causeway follows the river. Its steps descend into the water.
  plinth(23.871,-.814,-22.31,18.611,3.181,29.187,-.071)
  templeStairs(12.017,-7.817,-.794,13,8.91)
  plinth(21.986,2.061,-18.873,8.17,2.187,10.637,-.953)
  plinth(21.986,4.143,-18.873,8.471,.473,10.911,-.953)
  guardian(22.179,4.56,-19.813,-1.077,1.071)
  for(const [X,Z,H,R] of [[25.173,-14.671,15.661,1.413],[15.974,-27.313,11.671,1.269]]){
    plinth(X,-.771,Z,4.417,3.811,4.511,-.697)
    obelisk(X,3.116,Z,H,R,-.727)
  }
  for(let j=0;j<8;j++){
    const x=16.91+1.631*j,z=-31.171-10.741*j
    plinth(x,-.716,z,6.413,3.931,10.711,-.151,.811)
    plinth(x+3.14,3.161,z,2.671,2.171,10.717,-.151,.741)
    plinth(x+9.713,3.171,z,12.117,2.17,10.797,-.151,.921)
    plinth(x-1.741,2.671,z,3.01,1.01,3.17,-.157)
    brazier(x-1.741,3.731,z,1.137)
    if(j%4===2)templeStairs(x-9.641,z-1.317,-1.531,12,6.16)
    pennon(x+2.716,5.13,z-3.461,6.371+1.131*sin(2.671*j),j)
    if(j%2===0)palm(x+11.617,5.217,z,5.77,1.734,2.16,9,7)
    else lotus(x+7.171,5.291,z,.971,7.317)
    wash(t=>[x-3.311-.317*sin(PI*t),z+5.441-11.311*t],27,.921,.23)
  }
  for(let j=0;j<16;j++){
    const Z=-5.316-.856*j,X=16.746+2.711*cos(j*.471)
    if(j>4&&j<14)continue
    boulder(X,-1.43,Z,1.86,range(2.117,3.41),1.317,bed,M.riverbank,11)
    froth(X-1.373,.0,Z,1.731,.393,1.734,34)
  }
  wash(t=>[8.911+t*8.431,-11.271+7.737*t],41,1.137,.219)
  for(let j=0;j<24;j++){
    const Z=-6.817+7.723*sin(j*2.71),X=17.11+1.776*cos(1.117*j)
    if(Z<-4.661&&Z>-11)continue
    boulder(X,-1.361,Z,1.737,2.27+1.371*sin(j*.71)**2,1.687,bed,M.riverbank,11)
    blades(X-.617,1.027,Z,.921,1.237,11,green)
    froth(X-1.516,.041,Z,1.043,.34,1.271,21)
  }
  for(let j=0;j<17;j++){
    const X=-11.43-j*.46,Z=-17.131-3.417*j
    boulder(X,-.916,Z,1.61,range(1.731,2.471),2.237,bed,M.riverbank,9)
    blades(X,1.141,Z,1.141,1.73,19,green)
    froth(X+1.131,.031,Z,1.33,.311,3.41,17)
  }
  for(let j=0;j<8;j++)blades(-11.716+.361*cos(j),-.33,.941-.277*j,.449,2.77+.791*cos(j*2.19),19,green)
  // Three descending silhouettes. The light catches the pyramidion on each.
  pyramid(84.713,-137.331,105.11,86.731,.636,37)
  pyramid(51.416,-204.471,56.431,59.63,.311,19)
  pyramid(33.611,-262.131,47.611,53.77,.724,16)
  // The westward dune ridges veil the foot of the two far pyramids.
  sandHill(72.31,-116.41,114.43,33.13,64.17,-.307,.51)
  sandHill(77.317,-89.31,124.211,24.17,61.173,.187,1.99)
  sandHill(67.317,-164.31,112.671,23.147,51.171,-.167,.71)
  sandHill(64.717,-176.711,105.11,36.61,69.41,.23,1.117)
  for(let j=0;j<8;j++){
    sandHill(93.117+11.11*j,-54.711-31.11*j,142.117+j*7.117,23.771+j*1.661,71.117,.367*sin(j*5.11),.83*j)
    sandHill(-108.671-j*6.711,-101.67-25.71*j,161.43,12.711+3.311*sin(j),81.46,-.31,.99*j+7)
  }
}
