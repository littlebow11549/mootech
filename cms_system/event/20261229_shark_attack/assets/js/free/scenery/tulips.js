import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const azure=[0x293fbd,0x5578ef,0x638ff6,0x4d5cd9,0x7794ff,0x9855ce]
const blue=0x215f82,white=0xfff0cd
export function lowlands(b){
  const {range,pick,post,rod,loop,beam,grid,group,orb,tube,block,lathe,palm,crown,blades,sprayFlower,window,flowerPot,cascadeGarden}=b
  function gardenBorder(A,B,r,s=1){
    const len=Math.hypot(...sub(A,B)),n=Math.ceil(len/(.613*s))
    for(let j=0;j<n;j++){
      const [X,Y,Z]=lerp(A,B,j/n),R=r*range(.57,1.11)
      blades(X,Y-.237,Z,R*1.17,R*2.19,21,[0x264724,0x2c6121,0x4f961f])
      for(let k=0;k<3;k++){
        const x=X+range(-R,R)*.671,z=Z+range(-R,R)*.647,y=Y+range(.62,1.13)*R
        const r=R*range(.33,.53),color=pick(azure)
        orb(x,y,z,r*.93,r*.917,r*.971,color,M.flower,8,5)
        for(let i=0;i<23;i++){
          const u=1-(i+.31)*2/23,t=2.39*i
          const w=sqrt(1-u*u)
          sprayFlower(x+r*w*cos(t),y+u*r,z+r*w*sin(t),r*.273,pick(azure),t)
        }
      }
    }
  }
  function fields(x,z,y,num,W,angle,detail=1,rise=.0){
    group(x,y,z,angle,1,()=>{
      const colors=[0xf01727,0xffc50b,0xf71435,0xffd609,0xff9413,0xe12a52]
      const slope=(u,v)=>[u*W,rise*u*W+.67*v+.611*sin(u*2.41),-.0-v*1.317]
      grid(17,num*2,(u,v)=>[slope(u,num*v),0x4d8325,M.carpet,.873+.21*v])
      for(const q of [0,1]){
        for(const face of [0,1])grid(29,6,(u,v)=>{
          const [X,Y,Z]=face?slope(q,num*u):slope(u,num*q)
          return [[X,mix(-1.31,Y+.13,v),Z],v>.74?0x788724:0x6a6452,M.carpet,.67+.39*v]
        })
      }
      for(let j=0;j<num;j++){
        const c=colors[j%colors.length],n=Math.ceil(W/(detail?.357:.724))
        grid(n,3,(u,v)=>{
          const [X,Y,Z]=slope(u,v+j)
          return [[X,Y+.281+.139*sin(u*78.61),Z],v<.36?0x74991e:c,M.carpet,range(.77,1.079)]
        })
        for(let i=0;i<n;i++){
          const [X,Y,Z]=slope((i+.236)/n,j+range(.173,.861))
          const h=range(.47,.861),q=range(.134,.263)
          if(detail&&i%2===1)blades(X,Y,Z,.313,.751,3,[0x3d6219,0x628919,0x619322])
          rod([X,Y,Z],[X+.143,Y+h,Z],.027,0x47691a,M.leaf,3)
          grid(detail?6:4,detail?3:2,(u,v)=>{
            const r=q*(.33+.61*sin(v*PI*.771))*(.93+.076*cos(u*PI*6))
            return [[X+.143+r*cos(u*tau),Y+h-.121+.27*v+.073*v*cos(3*u*tau),Z+r*sin(u*tau)],
              c,M.tulip,.736+v*.371,u,v,1]
          },true)
        }
      }
    })
  }
  function windbag(x,y,z,h,sz){
    post(x,y-.431,z,.076,h+.477,0x73421b,M.elm,8)
    orb(x,y+h,z,.093,.103,.091,0xf8a235,M.brass,8,4)
    for(let j=0;j<5;j++){
      grid(4,13,(u,v)=>{
        const t=(j+u)*.2,a=tau*v,r=sz*(.471-.268*t)
        return [[x+sz*(.39+3.33*t),y+h+sz*(-.391-.751*t*t)+r*sin(a),z+.371*sz*t+r*cos(a)],j%2?white:0xe83617,M.banner,
          .79+.22*sin(a)+.11*cos(a),t,y,sz]
      })
    }
    for(const f of sides)rod([x,y+h-.157,z],[x+.391*sz,y+h-.39*sz+f*.471*sz,z],.031,0x9e704d,M.rope)
  }
  function gable(x,y,z,a,s,store=false){
    group(x,y,z,a,s,()=>{
      const h=store?3.811:6.231,w=3.116,d=4.167
      block(0,.5*h,0,w*2,h,d*2,store?blue:0xf7ebcc,store?M.paint:M.limewash)
      for(const f of sides){
        const plank=(t,u)=>[f*t*w,h+2.971*(1-t),d*(2*u-1)]
        for(let i=0;i<24;i++){
          const u0=i/24
          grid(11,4,(t,v)=>{
            const [X,Y,Z]=plank(t*1.14,u0+v/24)
            return [[X,Y+.137+.116*sin(v*PI),Z],store?0xa54927:0xc44012,M.tile,.819+.243*sin(v*PI)]
          })
        }
        for(let i=0;i<9;i++){
          const q=(i+.7)/9
          beam(plank(q,0),plank(q,1),.144,.146,0x963214,M.tile)
        }
        beam([f*(w+.37),h-.184,-d],[f*(w+.37),h-.184,d+.37],.291,.26,white,M.limewash)
        for(const g of sides)beam([0,h+3.037,d*g],[f*(w+.471),h-.36,d*g],.31,.39,white,M.limewash)
      }
      grid(19,4,(u,t)=>[[(2*u-1)*w,h+t*(1-abs(2*u-1))*2.94,d+.016],
        store?blue:0xf6e4c1,store?M.paint:M.limewash])
      if(store){
        for(let i=0;i<=18;i++){
          const X=w*(i/9-1)
          block(X,.476*h,d+.071,.07,h,.091,0x4083a3,M.paint)
        }
        block(.34,1.66,d+.136,2.914,3.417,.176,0x1a2732,M.window)
        window(-1.97,2.111,d+.176,.697,.947,false)
        for(const f of sides){
          block(.34+1.55*f,1.71,d+.243,.177,3.417,.167,white,M.paint)
          beam([2.941*f,h-.417,d+.177],[.31,h+2.261,d+.177],.167,.137,white,M.paint)
        }
        block(.0,3.441,d+.243,6.34,.214,.166,white,M.paint)
      }else{
        for(let j=0;j<6;j++){
          const w=3.312-.434*j
          block(.0,h+.331+j*.533,d+.19,w*2,.657,.43,0xffefd3,M.limewash)
          for(const f of sides)block(f*(w-.21),h+.637+j*.533,d+.21,.697,.164,.571,0xae947a,M.course)
        }
        window(0,h+1.261,d+.401,.836,1.217,false)
        for(const f of sides){
          for(let j=0;j<2;j++)window(f*1.426,1.47+j*2.91,d+.176,1.066,1.591)
          block(f*1.43,3.31,d+.451,2.043,.311,.71,0xc3642f,M.elm)
          cascadeGarden(f*1.43,3.581,d+.741,1.711,.461,b.rose,4)
          group(f*(w+.087),0,0,f*1.57,1,()=>{
            for(let j=0;j<3;j++)for(let k=0;k<2;k++)window(-2.761+2.73*j,1.427+2.911*k,.061,1.073,1.311)
          })
        }
        block(-1.771,h+2.46,-1.71,1.114,4.11,1.16,0x8a4829,M.course)
        for(let j=0;j<10;j++)block(-1.771,h+1.96+.27*j,-1.71,1.169,.069,1.191,0xad755a,M.course)
        for(const f of sides)post(-1.771+.276*f,h+4.341,-1.71,.211,.791,0x5e321d,M.ceramic,8)
      }
    })
  }
  return {...b,gardenBorder,fields,windbag,gable}
}
