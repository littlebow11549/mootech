import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const beamColor=0x864224,umber=0x5a301f,walnut=0x63311b,gold=0xe7ac54
const eave=0x202839
// A river shop, teahouse gallery and an upper dwelling share the same
// timber-bay construction. Front is +Z and foundation height is the floor.
export function guild(b){
  const {group,pick,range,post,beam,block,rod,grid,lathe,loop,orb,roof,paper,halo,blades,limb,pad}=b
  function lattice(x,y,z,W,H,detail=1,red=0xffac46){
    block(x,y,z,W,H,.099,red,M.plaster)
    for(const f of sides){
      block(x+f*W*.493,y,z+.086,.093,H+.16,.103,walnut,M.elm)
      block(x,y+f*H*.514,z+.079,W+.16,.094,.103,walnut,M.elm)
    }
    const n=detail?6:2
    for(let i=1;i<n;i++)block(x+W*(i/n-.5),y,z+.063,.036,H,.07,umber,M.elm)
    for(const j of (detail?[-.31,-.21,.237,.337]:[0])){
      block(x,y+j*H,z+.076,W,.041,.076,walnut,M.elm)
    }
    if(detail)for(const f of sides)for(let i=0;i<3;i++)block(x+(i/3-.336)*W,y+f*.338*H,z+.096,.049,.291*H,.063,walnut,M.elm)
  }
  function screen(x,y,z,w){
    // Alternating lattice rails and a central key pattern.
    for(const k of [.117,.271,.883,1.041])block(x,y+k,z,w,.084,.111,k===1.041?0x91491d:umber,M.lattice)
    const n=3
    for(let j=0;j<n;j++){
      const W=w/n,X=x+W*((j+.5)-n*.5)
      for(const f of sides){
        block(X+W*.46*f,y+.564,z,.051,.663,.071,beamColor,M.lattice)
        block(X+W*.24*f,y+.571+.112*f,z,.044,.377,.084,beamColor,M.lattice)
        block(X+W*.11*f,y+.577+.069*f,z,W*.307,.062,.079,beamColor,M.lattice)
      }
    }
  }
  function vase(x,y,z,s,detailed=false){
    group(x,y,z,0,s,()=>{
      const clay=pick([0x244c63,0x995032,0x914321,0x405268,0x784231])
      lathe(0,0,0,[[.307,0],[.354,.096],[.416,.227],[.487,.723],[.449,.883],[.251,.99],[.306,1.141],[.21,1.16],[.173,1.03]],clay,M.ceramic,14)
      for(const [q,r] of [[.25,.431],[.77,.476],[1.123,.279]])loop(0,q,0,r,.033,0xe6b562,M.brass,15)
      if(!detailed)return
      for(let j=0;j<9;j++){
        const X=range(-.951,.948),Y=range(1.77,2.71),Z=range(-.63,.79)
        limb([[0,1.038,0,.037],[X*.19,1.46,Z*.16,.031],[X*.68,Y-.37,Z*1.03,.029],[X,Y,Z,.009]],0)
        pad(X,Y,Z,.367,.241,.297,'sakura',0)
      }
    })
  }
  function merchant(x,y,z,s,azimuth,n=4,floors=2,detail=1,style=0){
    group(x,y,z,azimuth,s,()=>{
      const dx=3.16,W=n*dx
      // Piles, braces, floor joists and grooved planks.
      block(0,-.33,.096,W+.886,.54,8.79,walnut,M.elm)
      for(let i=0;i<=n;i++){
        const X=dx*(i-.5*n)
        for(const f of sides){
          const Z=3.86*f
          post(X,-12.13,Z,.286,11.63,0x413739,M.elm,9)
          post(X,-1.41,Z,.31,.907,0x6c4a36,M.elm,8)
          block(X,-.641,Z,.873,.271,1.41,umber,M.elm)
          block(X,-.333,Z+f*.713,.633,.497,.189,beamColor,M.lattice)
          if(detail&&i<n&&f===1)for(const a of sides)beam([X+dx*(a===1?0:1),-2.083,Z],[X+dx*.48,-.427,Z],.286,.271,walnut,M.elm)
        }
        if(detail)block(X,-.601,.11,.294,.354,9.071,umber,M.elm)
      }
      if(detail)for(let i=0;i<13;i++)block(0,-.073,1.26+i*.245,W+.619,.144,.223,i%2?0x7d472e:0x6d3c26,M.elm)
      for(let j=0;j<floors;j++){
        const y=j*4.611,d=j?.94:1.637,h=4.71
        block(0,y+2.181,(d-3.871)*.5,W+.054,4.58,d+3.871,umber,M.elm)
        if(j)block(0,y+.186,0,W+.381,.491,6.57,beamColor,M.elm)
        for(const f of sides){
          group(f*(W*.5+.074),y,-.71,f*PI*.5,1,()=>{
            for(const u of [-1,1])lattice(u*1.103,2.34,.081,1.677,2.31,0,0xe88729)
          })
        }
        const edge=j?2.51:3.871
        for(let i=0;i<=n;i++){
          const X=dx*(i-.5*n)
          block(X,y+2.364,d+.104,.236,h,.317,beamColor,M.elm)
          if(i<n){
            const q=X+.5*dx
            const active=(style+i+j)%4!==3
            const tone=active?(i%2?0xffae4d:0xe69735):0x66311f
            lattice(q,y+2.22,d+.183,2.43,j?1.94:2.06,detail,tone)
            if(detail&&j===0){
              screen(q,y,4.319,dx)
              for(let k=0;k<2;k++)block(q,y+3.487+k*.146,d+.433,2.76,.092,.113,0xce9531,M.lattice)
              if((style+i)%2)vase(q-.103,y,d+.771,.767)
            }
            if(detail||i%2===1){
              const r=detail?.326:.273
              paper(q,y+3.12,edge+.437,r,r*1.834,(i+style+j)%3?0xffad43:0xfe370b,detail)
              if(detail)halo(q,y+2.74,d+.627,2.76,3.471,0xff9323,.263)
            }
          }
          block(X,y+2.137,edge,.303,4.29,.331,beamColor,M.elm)
          if(detail){
            block(X,y+.361,edge,.41,.731,.41,0x6a6057,M.ironstone)
            for(const t of [3.27,3.61]){
              block(X,y+t,edge+.21,.471,.219,1.541,walnut,M.elm)
              block(X,y+t+.149,edge+.71,.693,.099,.376,gold,M.brass)
              block(X,y+t,edge+1.014,.321,.146,.11,0x9d621f,M.lattice)
            }
          }
        }
        block(0,y+3.911,edge,W+1.041,.411,.53,walnut,M.elm)
        if(detail)block(0,y+4.17,edge+.211,W+.741,.069,.093,gold,M.brass)
        roof(0,y+4.571,0,W+2.431,j?10.21:11.83,j===floors-1?3.11:1.91,detail,.631,eave)
      }
      if(detail){
        vase(-W*.353,0,3.19,1.089,true)
        for(const side of sides)blades(side*W*.43,0,3.481,.561,1.47,13,[0x436424,0x5d8826,0x9a9337])
      }
    })
  }
  return {...b,merchant,vase,lattice,screen}
}
