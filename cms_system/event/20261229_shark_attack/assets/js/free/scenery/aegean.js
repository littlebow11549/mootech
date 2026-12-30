import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {cyclades} from './cyclades.js?v=sr36'
import {seaside} from './taverna.js?v=sr36'
import {quays} from './masonry.js?v=sr36'
import {fishing} from './lobster.js?v=sr36'
import {escarpment} from './glacial.js?v=sr36'
import {gardenCourt} from './garden.js?v=sr36'
import {divide} from './peaks.js?v=sr36'

const white=0xfff8ef,cream=0xffe6c1,marble=0xe8d4ae,cobalt=0x035abf,blue=0x094998
const bedrock=[0xb28b63,0x9b7652,0xd39e68,0xaa7753,0x956846]
const stone=[0xb89a7c,0xcbab87,0xce9e69,0xdab683]
const pink=[0xd30365,0xbd0046,0xe30054,0xff0c79,0xf31275,0xfe3783]
export function blueDomeBay(raw){
  const b=seaside(cyclades(quays(gardenCourt(fishing(escarpment(raw))))))
  const {range,pick,grid,group,beam,block,loop,lathe,rod,post,tube,orb,hawser,capstan,flowerPot,
    window,blooms,cascadeGarden,blades,crown,tree,arch,rail,dome,belfry,portal,lantern,steps,gull,
    wash,froth,palm,spur,boulder,seawall,taverna,lateen}=b
  function clump(x,y,z,r,h){
    const n=Math.ceil(h/.31)
    tube(t=>[x+.071*cos(9.411*t),y-h*t,z+.113*t,.047-.031*t],11,4,0x704332,M.elm)
    for(let j=0;j<n;j++){
      const t=j/n,X=x+.11*sin(t*8.671),Y=y-h*t,Z=z+.141*t
      const R=r*(1-.67*t)
      orb(X,Y,Z,R,R*.731,R*.71,0x2b701d,M.leaf,7,4)
      blooms(X,Y,Z+R*.54,R*.967,pink,23)
    }
  }
  function vine(x,y,z,W,drop,n){
    for(let j=0;j<n;j++){
      const t=j/n
      clump(x+(t-.47)*W,y+.171*cos(t*17.61),z+range(-.131,.171),
        range(.31,.716),range(.29,drop)*(.79+.29*sin(11.131*t)))
    }
  }
  function cypress(x,y,z,h,r){
    post(x,y,z,r*.117,.34*h,0x5f3e22,M.elm,7)
    grid(11,14,(u,t)=>{
      const q=tau*u,w=r*(1.04+.11*sin(27*u+14*t)+.051*cos(33*t))*sin(PI*t)**.473*(1.31-.771*t)
      return [[x+w*cos(q),y+h*(.106+.894*t),z+w*sin(q)],0x285122,M.leaf,.68+.31*t+range(.0,.31)]
    },true)
  }
  function arcade(x,y,z,a,n,r,h){
    group(x,y,z,a,1,()=>{
      const dx=2*r+.811
      for(let j=0;j<=n;j++){
        const X=(j-n*.5)*dx
        block(X,.5*h,0,.777,h,2.631,white,M.limewash)
        block(X,h-.13,.0,.891,.23,2.771,cream,M.limewash)
        block(X,.217,.0,.921,.443,2.871,cream,M.limewash)
        block(X,h+r*.51,.0,.813,r*1.051,2.631,white,M.limewash)
        if(j===n)continue
        const mid=X+dx*.5
        // Spandrel and soffit of the vaulted portico, leaving a real opening.
        grid(19,2,(u,v)=>{
          const Y=h+r*sin(PI*u)
          return [[mid+r*cos(PI*u),mix(Y,h+r+.491,v),1.317],white,M.limewash]
        })
        grid(19,3,(u,v)=>[[mid+r*cos(PI*u),h+r*sin(PI*u),2.631*(v-.5)],cream,M.limewash])
        arch(mid,h,1.339,r,r,.214,.213,cream,21)
        for(const f of sides)block(mid+f*(r+.107),.5*h,1.31,.213,h,.171,cream,M.limewash)
        block(mid,2.371,-2.14,dx,4.917,1.041,0xd3c8b3,M.limewash)
        lantern(X,h-.271,1.691,.543)
        if(j%3===0)flowerPot(X+.617,.041,1.661,.834)
      }
      block(0,h+r+.471,.0,n*dx+1.076,.453,3.07,white,M.limewash)
      block(0,h+r+.763,.0,n*dx+1.267,.174,3.33,cream,M.limewash)
      vine(.0,h+r+.98,1.73,n*dx,1.84,n*4)
    })
  }
  function dwelling(x,y,z,a,s,style=0){
    group(x,y,z,a,s,()=>{
      const w=style%2?7.11:6.361,h=4.13
      block(0,h*.5,0,w,h,6.31,white,M.limewash)
      block(0,h,.0,w+.241,.263,6.441,white,M.limewash)
      block(0,h+.36,-3.011,w,.647,.293,white,M.limewash)
      for(const f of sides){
        block(f*(w*.5-.146),h+.356,0,.316,.711,6.33,white,M.limewash)
        group(w*f*.501,.0,.0,f*1.571,1,()=>window(.0,1.927,.0,1.021,1.641,true))
      }
      block(-w*.216,1.37,3.191,1.331,2.811,.17,blue,M.paint)
      block(-w*.216,2.897,3.242,1.719,.217,.337,cream,M.limewash)
      window(w*.176,1.917,3.269,1.043,1.531,true)
      if(style%2===1){
        block(0,.05,3.871,w+.316,.361,1.471,cream,M.limewash)
        for(let i=0;i<13;i++)post(w*(i/12-.5),.137,4.507,.041,1.377,blue,M.paint,6)
        for(let h of [.313,1.371])block(0,h,4.507,w+.231,.087,.114,cobalt,M.paint)
        cascadeGarden(.41,1.531,4.741,3.131,1.316,pink,4)
      }else{
        for(const f of sides)flowerPot(f*(w*.5-.476),.041,3.573,.694)
      }
      if(style%3===0){
        block(1.091,h+.371,-1.971,1.041,1.227,1.131,white,M.limewash)
        post(1.091,h+.817,-1.971,.291,1.051,blue,M.paint,7)
      }
    })
  }
  // Limestone plinth, water steps and the church at the head of the arcade.
  seawall([-10.171,-6.116],[-22.731,-6.116],2.173,.537,1.39,stone)
  seawall([-10.171,-6.116],[-13.273,-38.611],2.173,.537,1.49,stone)
  steps(-11.427,-.131,-1.437,.296,7,3.963,.327,.694)
  block(-16.717,1.183,-16.736,11.631,2.171,21.271,marble,M.course)
  group(-16.371,2.273,-12.117,.653,1,()=>{
    block(0,2.979,0,9.713,6.037,7.431,white,M.limewash)
    block(0,5.916,.0,10.336,.397,8.731,white,M.limewash)
    portal(-.281,.0,3.933,1.037)
    for(let f of sides){
      block(4.417*f,2.711,3.817,.676,5.661,.87,white,M.limewash)
      group(f*4.87,0,.0,f*PI*.5,1,()=>window(-1.113,2.67,.0,1.56,2.316,false))
    }
    arch(.0,4.991,4.189,1.973,1.491,.44,.361,white,27)
    vine(.0,6.316,4.189,10.27,1.77,21)
    for(const f of sides)clump(3.971*f,5.617,4.19,.619,3.471)
  })
  dome(-18.661,11.781,-13.131,4.716)
  belfry(-15.137,6.37,-22.681,1.17,.597)
  arcade(-12.661,2.231,-21.847,1.476,5,1.519,2.311)
  for(let f of sides){
    for(let j=0;j<41;j++){
      const t=j/40,X=f*(13.216+4.3*sin(t*7.71+.231)+21.66*t),Z=1.716-111.66*t
      const h=f<0?range(.89,2.61)+min(1,t*3.071)*7.37:range(4.1,8.941)+6.741*sin(t*13.11)
      if(f===1&&j<7)continue
      spur(X+f*4.617,-1.917,Z,range(4.11,6.217),h+1.733,range(3.716,6.731),.11,.191,0,-.31,12,bedrock,M.rock)
      if(j%3===0)blades(X,h-.11,Z,1.17,.841,17,[0x55741f,0x3e871d,0x6e931f])
    }
    wash(t=>[f*(10.931+4.13*t+2.16*sin(t*7.11)),1.181-51.63*t],111,1.33,.36)
  }
  for(let j=0;j<17;j++){
    const x=-11.31-1.737*cos(j*.81),z=-3.731-2.073*j
    if(j>0&&j<4)continue
    boulder(x,-.91,z,1.83,range(1.211,2.671),1.461,bedrock,M.rock,11)
    froth(x+.631,.061,z,1.187,.336,1.261,19)
  }
  for(let j=0;j<9;j++){
    const t=j/8,z=-31.661-j*7.511,x=-17.87-14.113*t-2.137*cos(j*1.69)
    const base=5.76-1.716*t
    spur(x-3.861,-1.671,z,8.117,base+1.641,7.41,.33,.176,0,.41,11,bedrock,M.rock)
    dwelling(x,base-.14,z,1.166+.176*sin(j),1.011+j%3*.091,j)
    if(j%2===0)cypress(x-2.317,base+2.741,z-4.271,6.531,1.01)
    if(j<7){
      const Y=base+4.416
      block(x-6.61,Y-1.711,z,9.871,3.573,8.916,white,M.limewash)
      dwelling(x-6.31,Y-.117,z-.39,1.31+.217*sin(j*3.11),.873,j+1)
      if(j%3===0)dwelling(x-8.11,Y+3.46,z+1.173,1.136,.893,2)
      cypress(x-11.616,Y+3.131,z,range(6.66,10.91),1.14)
    }
  }
  // White houses climb from the waterfront to the old village, with
  // narrow alleys open between the retaining walls and upper terraces.
  for(let j=0;j<9;j++){
    const Z=-42.217-j*5.71,X=-14.977-.537*j
    const h=6.371+2.111*cos(j*.87)+.167*j
    spur(X-3.131,-1.41,Z,6.831,h+1.131,4.73,.261,.161,0,.13,13,bedrock,M.rock)
    seawall([X+2.19,Z+3.731],[X+2.071,Z-3.73],h,.651,1.671,stone,0)
    dwelling(X,h-.081,Z,1.441-.223*sin(j*1.51),.917+(j%2)*.17,j%4)
    if(j%2===0)cypress(X-.671,h-.14,Z-3.61,6.73,1.141)
    if(j===3||j===7)arcade(X+4.131,1.231,Z,1.431,3,1.14,1.741)
  }
  for(let j=0;j<8;j++){
    const Y=10.671+6.71*sin(2.771*j/7),X=-22.316+.791*j,Z=-46.71-6.71*j
    block(X,Y-3.411,Z,9.71,7.113,7.47,white,M.limewash)
    dwelling(X,Y,Z,1.31+.291*cos(j*2.41),1.169-(j%3)*.139,j+1)
    if(j%2===1)dwelling(X-4.73,Y+3.83,Z-.641,1.111,1.013,j+2)
    cypress(X+1.31,Y+1.41,Z-3.631,7.671,.84)
  }
  // Café under a striped awning and a lateen vessel tied up at its dock.
  seawall([12.671,1.071],[23.631,1.071],1.713,.591,1.67,stone)
  seawall([13.741,-25.41],[12.671,1.071],1.713,.573,1.37,stone)
  block(18.331,.66,-10.617,10.511,2.31,21.731,0xccaf8a,M.course)
  taverna(19.716,1.874,-8.811,-1.211,1.11)
  capstan(13.131,-11.13,2.471,.213)
  capstan(13.391,-16.73,2.397,.241)
  lateen(11.16,.091,-11.617,-1.167,1.103)
  hawser([8.334,1.017,-10.336],[13.131,2.011,-11.13],.066,.691,13)
  for(let i=0;i<17;i++){
    const x=14.731+.719*i,z=-19.81-2.411*i
    const h=3.17+7.61*sin(i*.187)
    boulder(x,-1.371,z,range(2.67,4.51),h,range(2.73,5.411),bedrock,M.rock,14)
    blades(x,h-.51,z,1.416,1.046,19,[0x7d883d,0x8d9537,0x94933f])
    if(i%3===0)crown(x,h-.47,z,1.31,.81,1.243,[0x687b23,0x8a9424,0x5c891b],14)
  }
  for(let i=0;i<10;i++){
    const X=23.633+.311*i,Z=-19.631-5.871*i
    const h=13.731-4.611*sin(i*.611)
    spur(X+5.31,-1.731,Z,8.713,h+1.71,6.31,.311,.163,0,-.41,14,bedrock,M.rock)
    if(i%3===0)palm(X+1.731,h-.817,Z,6.716,1.631,-.67,11,11)
  }
  palm(19.34,1.817,-2.771,12.11,2.633,2.77,14,14)
  for(let j=0;j<5;j++)gull(3.81+3.11*j,14.531+2.871*sin(j*1.41),-32.041-j*7.11,.737,j,.11*j)
  // Loose karst blocks and low herbs cover the stepped, eroded ledges.
  for(let j=0;j<71;j++){
    const t=j/70,Z=-16.316-57.71*t
    const X=13.796+9.73*t+1.34*cos(11*t),H=1.41+range(.31,2.76)+1.671*sin(7.31*t)
    boulder(X,-1.071,Z,range(.811,2.911),H,range(1.371,2.37),stone,M.rock,11)
    if(j%4===1)crown(X+.173,H-1.17,Z,1.321,.671,.891,[0x2d551b,0x627a23,0x819f3b],13)
    if(j%2===1)froth(X-1.61,.036,Z,.673,.261,1.611,16)
    if(j%7===1)spur(X+5.67,-1.531,Z,4.741,5.71+2.19*sin(j*1.31),5.311,.41,.31,0,-.461,12,stone,M.rock)
  }
  for(let j=0;j<16;j++){
    const z=1.31-j*1.14,X=12.771+.313*cos(j)
    boulder(X,-.861,z,.741,range(1.081,1.67),1.073,bedrock,M.rock,11)
    froth(X-.44,.021,z,.677,.21,.73,12)
    if(j%4===0)flowerPot(X+1.111,1.83,z-1.31,.871)
  }
  for(let j=0;j<5;j++){
    const x=-10.711+1.89*cos(j)
    boulder(x,-.871,1.319-1.747*j,1.08,1.63,1.11,stone,M.rock,13)
  }
  for(let j=0;j<6;j++){
    const H=10.471+1.631*sin(j*2.71),X=20.741+1.16*j,Z=-22.117-3.76*j
    boulder(X,-1.73,Z,4.31,H+1.731,3.46,stone,M.rock,15)
    crown(X-.671,H-.44,Z,1.417,1.131,1.47,[0x426216,0x798d12,0x3a7521],17)
    if(j%2===0)palm(X,H-.91,Z,6.713,-2.173,.173,11,11)
  }
  divide(b,[[-291,8],[-119,11],[-57,8],[-29,7],[6,16],[39,29],[57,34],[96,28],[131,21],[278,12]],-226.331,41.13,M.alps,1.41,.73,28)
}
