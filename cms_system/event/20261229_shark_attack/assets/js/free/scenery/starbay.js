import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'
import {observatory} from './station.js?v=sr33'
import {astronomy} from './astronomy.js?v=sr33'
import {armillary} from './orrery.js?v=sr33'
import {lightworks} from './lightworks.js?v=sr33'
import {quartz} from './quartz.js?v=sr33'
export function astrolabe(tools){
  const b=astronomy(quartz(lightworks(observatory(tools))))
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {hall,viaduct,cluster,beacon,halo,arch,portWindow}=b
  const granite=[0x333045,0x353648,0x423444,0x434452,0x4d494a]
  const landscape=[0x173913,0x315918,0x244725,0x3f5d18,0x56831e]
  const flowers=[0xbb0d3e,0xff1657,0xdc3572,0xff5169]
  // Curve of the covered colonnade. A physical bronze arm joins the
  // rotating instrument to a high window of the observatory.
  hall(46.77,8.21,-61.41,1.108)
  viaduct(42.61,.036,-49.48,1.023,28.21,6,-.18)
  viaduct(41.23,.11,-38.4,.923,26.96,6,-1.17)
  armillary(b,23.36,29.04,-52.71,9.83)
  for(const p of [[42.71,1.91,-58.27,13.37],[52.31,3.14,-60.64,16.62],[35.41,-.71,-71.46,10.62]]){
    const [x,y,z,r]=p
    boulder(x,-1.3,z,r,11.21,r*1.19,granite,M.mortar,11,-.92)
  }
  for(let j=0;j<31;j++){
    const u=j/31,x=23.83+10.13*u,z=-2.67-48.16*u,h=range(1.19,3.12)+2.86*cos(7.21*u)
    boulder(x,-2.1,z,range(2.88,5.12),max(2.71,h+1.72),3.27,granite,M.mortar,9,1.04)
    if(h>1.33&&j%3===1){
      blades(x-1.4,h-.77,z+.9,2.41,1.92,13,landscape)
      blooms(x-1.13,h+.11,z+.91,1.11,flowers,8)
    }
  }
  for(let i=0;i<38;i++){
    const t=i/38,x=65.34+range(-4.1,4.61),z=-112.47+103.36*t,h=16.96+35.41*sin(t*PI)+range(-7.33,11.54)
    boulder(x,-2.91,z,range(4.11,8.78),h+1.36,range(5.78,10.21),granite,M.mortar,9,range(-5.91,4.71))
    if(i%4===1)crown(x-1.41,h-.71,z,5.48,1.96,5.87,landscape,19)
  }
  for(let i=0;i<26;i++){
    const t=i/26,x=29.71+31.06*t,z=-110.61+34.8*t,h=3.16+24.87*t+range(-2.44,5.13)
    boulder(x,-1.91,z,range(2.31,3.71),h+1.51,7.86,granite,M.mortar,9,1.86)
    if(i%3===1)crown(x-.27,h-.53,z,2.22,1.52,2.96,landscape,13)
  }
  for(const [x,y,z,h] of [[42.47,9.71,-44.19,5.46],[46.33,9.82,-39.12,9.18],[39.86,4.1,-27.66,6.72]]){
    palm(x,y,z,h,-1.86,.67,12,15)
  }
  // The lower instrument is sunk into a smaller cliff to the west.
  hall(-46.61,15.84,-58.77,.519,true)
  for(let i=0;i<58;i++){
    const t=i/58,x=-45.3-7.77*sin(PI*t),z=-88.1+68.8*t
    const h=15.41+1.59*sin(t*21)+1.58*sin(t*4.22)
    boulder(x,-2.66,z,range(6.91,10.79),h+2.11,5.71,granite,M.mortar,10)
    if(i%2===0)crown(x+1.47,h-.61,z,3.82,1.71,4.06,landscape,16)
    if(i%7===1)b.cascadeGarden(x+3.42,h-.61,z+1.74,4.03,7.91,flowers,8)
  }
  for(let i=0;i<48;i++){
    const t=i/48,x=-15.97-27.46*t,z=3.51-64.26*t
    const h=1.54+12.67*t+range(-1.1,1.81)
    boulder(x-1.16,-1.77,z,range(2.36,3.77),h+1.84,3.61,granite,M.mortar,9,-.91)
    if(i%3===1)crown(x-1.11,h-.41,z,2.26,1.42,2.31,landscape,14)
    if(i%4===0)blades(x-.37,h-.61,z+1.41,1.42,1.72,12,landscape)
    if(i%7===2)blooms(x-.33,h+.24,z+2.06,1.26,flowers,12)
  }
  for(const [x,y,z,h] of [[-10.32,.41,4.11,2.29],[-18.97,4.7,-3.13,12.3],[-21.61,6.51,-5.39,8.91],[-36.76,11.21,-32.53,5.11],
    [-30.84,9.51,-54.16,8.47],[-27.26,8.88,-49.53,6.63],[-48.63,14.93,-48.37,6.37]]){
    palm(x,y,z,h,range(.6,3.86),-.39,14,h>10?22:13)
  }
  for(const [x,z,h,w] of [[-8.97,5.64,1.14,1.34],[-9.86,2.18,2.77,1.96],[-10.88,-1.17,4.39,1.71],[-11.27,-3.41,3.69,1.92],
    [-11.36,-6.73,4.21,2.14],[-14.32,-9.13,4.96,2.7],[11.73,1.42,1.56,1.72],[12.23,.74,3.11,2.03],
    [13.68,-1.19,4.34,1.91],[15.17,-3.68,2.13,2.73]]){
    boulder(x-.86,-1.32,z,w,h*.641+1.24,w,granite,M.mortar,11)
    if(h>2.73&&h<3.51){
      blades(x-.69,h*.64-.34,z+.32,1.07,1.13,18)
      blooms(x-.74,h*.64+.13,z+.32,.69,flowers,12)
    }
  }
  // A winding flight of stone stairs. Lamps switch sides at each landing.
  const trail=t=>[-17.37-16.39*t-1.33*sin(t*PI*4.77),.34+15.1*t,-12.84-36.31*t]
  for(let i=0;i<68;i++){
    const t=i/68,[x,y,z]=trail(t),[X,Y,Z]=trail(t+.013)
    const a=atan2(x-X,z-Z)*.58
    const w=4.77
    group(x,0,z,a,1,()=>{
      block(0,y*.5,0,w,y,1.59,0x9b958e,M.ivory)
      block(0,y,0,w+.22,.174,1.58,0xf2d287,M.ivory)
      for(const side of sides)block(side*w*.51,y+.087,0,.37,.51,1.38,0xb9ada3,M.ivory)
      if(i%10===4)beacon((i%20===4?-1:1)*w*.5,y+.29,.29,.847)
    })
  }
  for(let i=0;i<21;i++){
    const a=i/21,x=-17.41-12.91*a,z=-27.3-39.37*a
    const h=1.26+11.61*a+range(-1,1.4)
    boulder(x,-1.43,z,2.61,h+1.73,3.1,granite,M.mortar,9,-.92)
    if(i%3===1)crown(x+.37,h-.23,z,2.41,1.07,2.66,landscape,11)
    if(i%5===2)b.cascadeGarden(x+.41,h,z+1.69,2.3,4.4,flowers,6)
  }
  cluster(-13.11,1.21,-.94,4.69)
  cluster(-11.93,1.16,-3.46,3.41,undefined,8)
  cluster(-14.31,.59,-17.83,2.61,undefined,9)
  cluster(-16.81,1.21,-25.63,3.41)
  cluster(-30.11,13.93,-48.81,6.81)
  for(let j=0;j<25;j++){
    const t=j/25,x=-26.81-7.7*sin(t*1.74),z=-38.41-21.46*t,h=11.36+1.81*sin(t*6.6)+range(-.61,1.51)
    boulder(x,-1.44,z,range(2.24,4.16),h+1.31,3.46,granite,M.mortar,7,-1.07)
    if(j%3===2)crown(x+1.51,h-.36,z,2.31,1.16,1.91,landscape,9)
    if(j%5===1)b.cascadeGarden(x+1.11,h-.86,z+1.9,2.71,4.31,flowers,7)
  }
  for(let j=0;j<22;j++){
    const X=-40.3+range(-3.11,2.39),Z=-50+range(-6.42,7.71)
    boulder(X,-1.2,Z,3.51,16.53,4.71,granite,M.mortar,7,-.71)
    if(j%2)crown(X+.03,15.3,Z,1.57,1.51,2.41,landscape,13)
  }
  for(const [x,y,z,h] of [[-14.41,4.6,-2.32,11.41],[-15.8,4.72,-4.69,8.27],[-31.27,10.51,-56.72,5.61]]){
    palm(x,y,z,h,2.51,.43,14,21)
  }
  for(const [x,y,z] of [[-9.91,1.56,2.69],[-10.11,1.67,3.14],[11.26,2.41,1.46],[11.66,2.64,1.79]]){
    blades(x,y-.39,z,1.4,.89,17,landscape)
    blooms(x,y+.13,z,.81,flowers,9)
  }
  // A small arched causeway runs out into the surf below the stairs.
  for(let j=0;j<3;j++){
    const x=-34.61+j*6.89,z=-71.34-.6*j
    arch(x,1.71,z,2.84,2.76,4.13,.963,0x635053,21)
    for(const s of sides)boulder(x+3.33*s,-1.5,z,1.27,4.02,2.88,granite,M.mortar,8)
    for(let l=0;l<9;l++){
      const a=PI*l/8,X=x+3.61*cos(a),h=1.41+3.46*sin(a)
      boulder(X,h-.71,z+.11,1.41,1.43,2.41,granite,M.mortar,7)
      if(l%3===1)crown(X,h,z,1.12,.741,1.91,landscape,13)
    }
  }
  for(const s of sides){
    const trace=t=>[s<0?-7.12-10.51*t-2.76*sin(2.28*t):10.21+25.94*t+.86*sin(11*t),6.51-78.19*t]
    wash(trace,166,2.87,.32)
    for(let i=0;i<29;i++){
      const [x,z]=trace(i/29)
      froth(x,.041,z,range(2.21,4.19),range(.59,1.16),2.87,107)
    }
    for(let i=0;i<19;i++){
      const t=i/19,x=s*(19.31+t*59.29),z=-169+range(-13.1,11)
      const h=1.61+15.71*t+range(-4.41,6.76)
      boulder(x,-1.87,z,range(2.94,5.33),h+1.36,5.7,granite,M.mortar,7,s*1.33)
    }
  }
}
