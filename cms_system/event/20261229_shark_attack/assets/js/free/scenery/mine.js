import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const boards=[0x6c3d22,0x835333,0x9c633d,0x814828,0xae7043]
const timber=0x784529,iron=0x3c3029,umber=0x47291c,steel=0x74675e
const rust=[0x9c4829,0xa64f2b,0x8d665b,0xae7352,0x856b61]
export function outcrop(b){
  const {group,range,pick,rod,loop,tube,beam,block,grid,orb,post,lathe,hawser,boulder,halo}=b
  function shack(x,y,z,yaw,s,windows=1){
    group(x,y,z,yaw,s,()=>{
      const w=8.173,d=6.617,H=4.837
      const beamEnd=(f,i)=>[f*4.913,4.431,i]
      block(0,2.097,0,w-.73,4.13,d-.53,0x40291f,M.elm)
      for(let j=0;j<17;j++){
        const X=w*(j-8)/17,Height=4.271+2.37*(1.-abs(X)/4.31)
        block(X,Height*.5,.5*d,w/17-.023,Height,.241,pick(boards),M.elm)
        if(j<13)for(let f of sides)block(f*(w*.5-.131),2.211,d*(j-6)/13,.273,4.41,d/13-.013,pick(boards),M.elm)
        if(j%3===0)for(let f of sides)orb(X,3.971,f*d*.5+.117,.059,.057,.041,iron,M.corroded,6,5)
      }
      for(let f of sides){
        for(let g of sides)post(3.831*f,.0,g*d*.5,.187,4.636,timber,M.elm,8)
        block(3.617*f,2.109,3.716,.317,4.237,.344,timber,M.elm)
        for(let g of sides)beam([f*3.617,3.02,3.717],[f*3.617-1.111*g,4.126,3.717],.217,.187,0x955129,M.elm)
        beam(beamEnd(f,4.116),[.0,6.931,4.116],.337,.43,timber,M.elm)
        for(let j=0;j<10;j++){
          const Z=j*.927-4.91
          const c=pick(rust)
          grid(13,9,(u,v)=>{
            const ridge=.051*cos(v*PI*9)
            return [[f*5.17*u,7.134-2.561*u+ridge,Z+.963*v],c,M.corroded,.946+.183*cos(v*PI*9)]
          })
        }
        for(let h of [.291,4.29])block(0,h,3.731,w+.61,.281,.317,0x91592f,M.elm)
        if(windows){
          const X=f*2.313
          block(X,2.371,3.57,1.411,1.791,.17,0x170f0e,M.window)
          for(const k of [-1,0,1]){
            block(X+.696*k,2.371,3.673,.127,1.931,.139,0x945534,M.elm)
            block(X,2.371+.966*k,3.673,1.53,.127,.163,0x945534,M.elm)
          }
        }else{
          const X=f*2.517
          for(let k=0;k<3;k++)block(X,1.31*k+.697,3.571,2.171,.18,.41,timber,M.elm)
        }
      }
      block(0,1.683,3.633,1.76,3.44,.29,0x1b110e,M.window)
      block(0,3.533,3.817,2.231,.417,.271,0x9f633b,M.elm)
      for(let f of sides)block(.911*f,1.731,3.817,.231,3.51,.241,0x77432a,M.elm)
      if(windows)for(let j=0;j<5;j++)block(.314*(j-2)-.26,1.673,3.871,.31,3.291,.177,pick(boards),M.elm)
      for(let j=0;j<6;j++)block(0,4.617+j*.216,3.61,1.211,.146,.163,0x40281c,M.elm)
      for(let j=0;j<13;j++)block(.0,.013,4.119+j*.27,w+.61,.193,.263,pick(boards),M.elm)
      if(windows){
        for(let f of sides)post(f*3.747,0,7.116,.141,3.431,0x834928,M.elm,8)
        for(let j=0;j<19;j++)beam([.547*(j-9),3.371,7.741],[.547*(j-9),4.311,3.443],.531,.229,pick(boards),M.elm,[0,1,0])
      }
      post(-1.617,5.171,.761,.331,3.267,0x46312b,M.corroded,11)
      post(-1.617,8.13,.761,.391,.143,iron,M.corroded,13)
    })
  }
  // A rope-driven mine skip on crossed oak trestles.
  function gin(x,y,z,a,s){
    group(x,y,z,a,s,()=>{
      function wheel(X,Y,Z,r){
        for(let f of sides){
          loop(X,Y,Z+f*.111,r,.107,iron,M.corroded,26,0)
          loop(X,Y,Z+f*.137,r*.733,.041,steel,M.corroded,21,0)
        }
        for(let j=0;j<8;j++){
          const q=j*PI*.25
          rod([X,Y,Z],[X+r*cos(q),Y+r*sin(q),Z],.067,timber,M.elm,8)
        }
        rod([X,Y,Z-.61],[X,Y,Z+.61],.179,iron,M.corroded,11,.179,true)
        orb(X,Y,Z+.621,.129,.131,.094,0xb39761,M.brass,8,4)
      }
      for(let f of sides){
        for(let l of sides){
          const A=[l*2.713,-.33,f*1.637],B=[-.571,6.811,f*.573]
          beam(A,B,.419,.447,timber,M.elm)
          beam([-.571,6.411,.7*f],[1.917*l,.361,f*1.661],.263,.27,pick(boards),M.elm)
          beam([l*1.721,1.13,f*1.433],[-l*1.337,4.019,f*.976],.217,.211,0x835330,M.elm)
        }
        block(.231,1.131,1.461*f,4.711,.333,.437,0x683d24,M.elm)
        block(-.366,4.078,.975*f,2.916,.337,.31,0x73472b,M.elm)
        for(let i=0;i<6;i++)orb(-1.631+.581*i,1.13,1.717*f,.071,.073,.056,steel,M.corroded,8,5)
        rod([-.616,6.931,f*.181],[1.691,2.37,f*.181],.081,iron,M.corroded,8)
        rod([-.617,6.83,f*.123],[-10.61,2.031,f*.123],.081,iron,M.corroded,8)
      }
      wheel(-.63,6.33,0,.976)
      for(let j=0;j<19;j++)loop(1.741,2.316,.103*(j-9),.911,.103,0x75421e,M.rope,19,0)
      for(let f of sides)wheel(1.741,2.316,f*1.071,1.111)
      wheel(-10.771,1.717,0,.441)
      for(let f of sides){
        rod([-10.741,1.621,0],[-10.736+f*.916,.076,.37],.073,steel,M.corroded,8)
        rod([-10.741,1.621,0],[-10.736+f*.916,.076,-.37],.071,steel,M.corroded,8)
      }
      group(-10.751,-.47,0,-.321,1,()=>{
        block(.0,-.117,.0,1.716,1.331,1.331,0x754125,M.elm,1.37)
        block(.0,.617,0,2.34,.217,1.886,iron,M.corroded)
        for(let j=0;j<11;j++)boulder(range(-.731,.71),.594,range(-.61,.633),.346,.471,.373,[0x714532,0xb36d3d,0x714641],M.butte,7)
        for(let f of sides){
          for(let k of [-1,0,1])beam([.813*k,-.891,.697*f],[1.017*k,.636,.951*f],.177,.121,iron,M.corroded)
          block(0,-.81,.661*f,1.791,.151,.197,steel,M.corroded)
        }
      })
    })
  }
  return {...b,shack,gin}
}
