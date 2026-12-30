import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'

import {halls} from './eaves.js?v=sr34'
import {niwaki} from './niwaki.js?v=sr34'
import {lanterns} from './lanterns.js?v=sr34'
import {guild} from './guild.js?v=sr34'
import {watergate} from './watergate.js?v=sr34'
import {karsts} from './karst.js?v=sr34'
import {escarpment} from './glacial.js?v=sr34'
import {rigging} from './rigging.js?v=sr34'
import {barque} from './barque.js?v=sr34'
import {riverwood} from './riverwood.js?v=sr34'
import {sampan} from './sampan.js?v=sr34'

export function jadeSails(raw){
  const b=riverwood(rigging(karsts(watergate(guild(lanterns(niwaki(halls(escarpment(raw)))))))))
  const {range,pick,post,block,group,hawser,beam,wharf,merchant,stalk,blades,pad,spur,needle,needles,riverArch,
    launchNet,wicker,bollard,roof,wash,froth,halo,vase,paper}=b
  const ship=barque(b)
  const boat=sampan(b)
  const stone=[0x6e726c,0x605444,0x4e5965,0x7d7364,0x495053]
  function promontory(x,z,r,h,d,fine=0){
    spur(x,-1.24,z,r,h+1.24,d,.33,.24,0,.09,fine?16:11,stone,M.moss)
    pad(x,h-.15,z,r*.88,h*.087+.23,d*.74,'pine',0)
    if(fine)blades(x,h+.083,z+.27,1.36,.913,21,[0x7da135,0x535c24,0x37651d])
  }
  // The dark red hull points upriver, with the narrow port bow turned
  // towards the chase lane, beside low capped piles at the quay.
  ship(14.16,.0,-18.63,.981,.044,1)
  wharf([12.73,3.761],[12.73,-2.391],-5.331,1.634,3,undefined,false,false)
  for(const [x,y,z] of [[11.931,3.417,-1.613],[12.316,2.89,.719],[12.833,2.481,1.866],[14.73,4.31,-1.76]]){
    bollard(x,-1.161,z,y+1.16,.217)
    froth(x,.031,z,.527,.34,.631,19)
  }
  hawser([14.54,5.23,-3.87],[11.931,2.931,-1.613],.071,1.061,23)
  const rock=[[25.43,-21.47,10.343,4.77,14.11],[30.91,-49.61,9.417,5.13,18.31],
    [-24.41,-14.41,8.67,2.317,13.31],[-24.61,-29.61,9.41,6.91,10.71],
    [-31.76,-51.61,14.41,13.831,13.81],[-35.31,-69.316,14.741,10.431,18.931]]
  for(const piece of rock)promontory(...piece)
  ship(20.91,-.03,-66.741,.537,-1.146,0,1)
  boat(12.93,.01,-71.31,.94,-.971,0)
  // A raised wooden landing with wicker keep-nets and bamboo in front.
  wharf([-11.416,3.31],[-11.416,-23.871],6.11,3.016,9,undefined,false,false)
  merchant(-19.813,3.067,-7.741,.961,1.337,4,1,1,3)
  merchant(-24.41,8.11,-29.31,.94,1.121,4,2,0,1)
  merchant(-28.13,12.66,-46.711,1.139,1.134,5,2,0,4)
  merchant(-32.81,10.291,-68.11,1.231,1.461,5,1,0,2)
  for(const [z,s] of [[.11,1.174],[-2.43,.921],[-5.071,.793],[-6.71,.841],[-9.431,1.087]])wicker(-12.14,3.113,z,s)
  for(let j=0;j<9;j++){
    const z=5.41-j*.447
    promontory(-11.67+.547*cos(j*1.91),z,range(.91,1.881),range(.771,2.431),1.91,j%3===0?1:0)
  }
  for(let i=0;i<4;i++)stalk(-12.21+i*.571,.31,2.971+i*.63,range(8.94,11.731),1.016+i*.71,-.94,.833,1)
  launchNet(-9.61,.0,-10.641,.917,-.156)
  wash(t=>[-10.41+.531*cos(14.21*t),6.241-t*33.41],79,1.617,.41)
  for(let i=0;i<7;i++)froth(-10.31,.013,3.31-1.923*i,.73,.237,1.17,27)
  // A village mounts the far slope under the hanging vegetation.
  for(let i=0;i<8;i++){
    const s=range(.671,1.314),h=range(2.63,10.17),Z=-58.71-8.416*i
    const X=-23.171+3.41*sin(i*.93)
    promontory(X,Z,7.13,h,6.13)
    group(X,h-.296,Z,1.111+.24*cos(i),s,()=>{
      block(0,1.913,0,7.211,4.13,6.31,0x633a25,M.elm)
      for(let j=0;j<7;j++){
        const x=-2.89+.961*j
        block(x,1.913,3.191,.62,2.31,.117,0xe79138,M.plaster)
        post(x+.431,.051,3.51,.094,4.26,0x854326,M.elm,6)
      }
      roof(0,4.131,0,9.641,8.671,3.141,0,.27)
      paper(-2.31,3.31,3.61,.37,.69,0xff6527,0)
    })
  }
  riverArch(11.771,.0,-123.131,9.217,11.71,2.872,.21)
  for(const [x,z,h,r,d,k] of [[23.71,-97.731,39.761,8.91,10.837,1],[42.731,-111.61,48.91,13.841,13.31,1],
    [-39.41,-92.11,50.31,14.31,12.817,1],[-38.41,-123.81,31.873,12.043,14.731,0],
    [-41.31,-57.31,29.43,13.631,9.61,0],[-21.361,-176.31,15.431,6.481,6.717,0]]){
    needle(x,z,h,r,d,x*.077,k)
  }
  for(let j=0;j<5;j++){
    const t=j/4
    needle(-36.3+t*17.31,-92.11-38.41*t,32.31-18.61*t,6.261,6.131,2.71,0)
    promontory(-16.41-t*7.13,-34.761-11.31*t,3.11,range(2.41,6.11),2.91)
  }
  for(const side of sides)for(let j=0;j<8;j++){
    const t=j/7
    needle(side*(26+67*t),-210.77+73.137*t,range(17.71,24.11)+t*29.77,range(6.46,10.617),range(6.41,12.417),side*2.314,0)
  }
}
