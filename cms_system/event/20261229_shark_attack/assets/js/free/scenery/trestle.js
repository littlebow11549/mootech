import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {express} from './steam.js?v=sr36'
const dark=0x522e1c,oak=0x865634,cedar=0xbf8142,black=0x261d22,red=0x952117,rust=0xb73923
const iron=0x58362f,steel=0x726149,brass=0xc67f31,stone=[0xa47351,0x6c4735,0x91664e,0xbe9271,0xb78665]
export function viaduct(b){
  const {pick,range,group,beam,block,rod,loop,post,grid,tube,arch,orb,lathe,hawser,halo}=b
  const train=express(b)
  function pier(x){
    group(x,0,0,0,1,()=>{
      for(let j=0;j<8;j++){
        const w=10.77-.481*j
        block(0,.827*j-.39,0,w-.33,.849,w-.33,0x372221,M.limestone)
        for(let k=0;k<4;k++)group(0,0,0,k*PI*.5,1,()=>{
          const seg=5-j%2
          for(let m=0;m<seg;m++)block((m+.5-seg*.5)*w/seg,.827*j-.39,w*.5-.23,w/seg-.019,.806,.471,pick(stone),M.riverbank,.943)
        })
      }
      block(0,5.987,0,7.77,.543,7.761,steel,M.corroded)
      for(const f of sides){
        for(const g of sides){
          beam([3.27*f,6.113,3.333*g],[1.737*f,15.143,1.771*g],.741,.717,oak,M.elm)
          beam([2.27*f,6.113,3.333*g],[1.17*f,15.143,1.771*g],.471,.611,cedar,M.elm)
          beam([3.271*f,6.617,3.471*g],[-1.887*f,14.031,2.017*g],.371,.391,oak,M.elm)
          beam([3.417*f,6.617,3.171*g],[2.041*f,14.031,-1.647*g],.411,.437,cedar,M.elm)
          for(let j=0;j<3;j++)orb(f*(3.117-.631*j),6.913+j*3.41,g*(3.614-.597*j),.093,.097,.091,black,M.corroded,9,5)
        }
      }
      for(let j=0;j<3;j++){
        const H=6.63+j*3.79,D=7.916-j*1.211
        for(const f of sides){
          block(0,H,f*(D*.5-.19),D,.393,.411,oak,M.elm)
          block(f*(D*.5-.19),H,0,.39,.401,D,oak,M.elm)
        }
      }
      block(0,14.667,0,6.331,.721,7.311,cedar,M.elm)
      block(0,15.071,0,6.571,.316,7.511,oak,M.elm)
    })
  }
  function gantry(x,y){
    group(x,y,-1.943,0,1,()=>{
      post(0,-.13,0,.133,5.711,dark,M.elm,11,.111)
      for(let Y of [4.716,5.174]){
        block(0,Y,0,.281,.143,2.317,oak,M.elm)
        for(let Z of [-.946,-.597,.597,.946])post(0,Y+.071,Z,.067,.217,steel,M.corroded,6)
      }
      for(let f of sides)beam([0,3.931,0],[0,4.716,.91*f],.081,.087,iron,M.corroded)
    })
  }
  function bed(){
    for(let f of sides){
      const Z=f*2.316
      for(let y of [15.51,19.947]){
        block(-7.111,y,Z,76.711,.426,.41,red,M.corroded)
        for(let g of sides)block(-7.111,y+g*.239,Z,76.711,.107,.601,rust,M.corroded)
      }
      for(let j=0;j<=17;j++){
        const X=-45.367+4.51*j
        block(X,17.71,Z,.343,4.411,.341,red,M.corroded)
        if(j===17)continue
        const e=j%2===0
        beam([X,e?15.51:19.947,Z],[X+4.51,e?19.947:15.51,Z],.346,.381,rust,M.corroded)
        beam([X,15.51,Z],[X+4.51,15.51,-Z],.281,.211,iron,M.corroded,[0,1,0])
        for(let y of [15.51,19.947]){
          block(X,y,Z+f*.193,.98,1.157,.131,rust,M.corroded)
          for(let k of [-1,0,1])for(let g of sides){
            orb(X+k*.261,y+.321*g,Z+f*.293,.071,.076,.051,iron,M.corroded,6,4)
          }
        }
      }
      for(let j=0;j<57;j++)post(-44.91+j*1.347,19.89,Z,.049,1.731,black,M.corroded,6)
      for(let Y of [20.83,21.56])block(-7,Y,Z,76.417,.081,.093,black,M.corroded)
      block(-7.33,20.516,f*1.233,76.417,.241,.176,steel,M.corroded)
    }
    block(-7.23,19.871,.0,76.633,.37,4.39,black,M.corroded)
    for(let j=0;j<147;j++)block(-45.116+j*.517,20.194,.0,.357,.271,4.613,j%3?oak:dark,M.elm)
    for(let j=0;j<=5;j++){
      const X=-44.211+j*14.116
      gantry(X,20.221)
      if(j>0)for(let Z of [-2.819,-1.017])for(let k of [0,1]){
        tube(t=>[X-14.116*t,25.13+.443*k-(.477+.173*k)*sin(PI*t),Z,.027],19,4,black,M.corroded)
      }
    }
  }
  function portal(x,y,s){
    group(x,y,0,s*PI*.5,1,()=>{
      const r=4.117,h=3.473
      block(0,h*.5,-1.941,8.141,h,3.141,0x0b0911,M.black)
      grid(32,5,(u,v)=>[[r*v*cos(PI*u),h+r*v*sin(PI*u),-.473],0x090810,M.black])
      for(let i=0;i<23;i++){
        const near=PI*(i+.021)/23,far=PI*(i+.976)/23
        const c=pick(stone)
        const point=(u,t,z)=>{
          const a=mix(near,far,u),R=r+1.37*t
          return [R*cos(a),h+R*sin(a),z]
        }
        grid(3,2,(u,v)=>[point(u,v,.33),c,M.footing])
        for(let f of [0,1])grid(3,2,(u,v)=>[point(u,f,.33-v*1.911),c,M.footing,.73])
      }
      for(let f of sides)for(let j=0;j<6;j++)block(4.77*f,(j+.5)*h/6,-.471,1.37,h/6-.033,1.631,pick(stone),M.footing)
    })
  }
  function waterTank(x,y,z,s=1){
    group(x,y,z,0,s,()=>{
      for(let f of sides)for(let g of sides){
        beam([f*2.133,.0,g*2.133],[f*1.737,4.437,g*1.731],.413,.423,oak,M.elm)
        beam([f*2.171,.33,g*2.271],[-f*1.937,4.241,g*1.914],.241,.231,cedar,M.elm)
        beam([f*2.211,.33,g*2.111],[f*1.937,4.241,-g*1.944],.247,.233,cedar,M.elm)
      }
      block(0,4.45,0,5.616,.413,5.67,oak,M.elm)
      for(let j=0;j<34;j++){
        const a=j*tau/34
        block(2.531*sin(a),6.741,2.531*cos(a),.451,4.411,.261,pick([oak,cedar,dark]),M.elm,1,a)
      }
      for(let j=0;j<5;j++)loop(0,4.911+j*.943,0,2.696,.084,black,M.corroded,31)
      lathe(0,8.981,0,[[3.071,0],[3.097,.171],[.131,1.367],[.0,1.673]],iron,M.corroded,33)
      tube(t=>[...ease([-2.311,5.741,.241],[-3.331,5.741,.261],[-3.531,6.341,.261],[-3.531,2.11,.491],t),.171],13,9,steel,M.corroded)
    })
  }
  function bridge(){
    group(0,0,-31,-.446,1,()=>{
      pier(-20.17);pier(18.73);bed()
      portal(-37.73,20.17,1)
      portal(29.17,20.17,-1)
      waterTank(24.17,20.27,-3.471,.827)
    })
    train(.0,20.636,-31,-.446)
  }
  return {...b,bridge,waterTank}
}
