import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const clay=0xd38242,baked=0xa45023,gold=0xffb824,brass=0xc2802b,blue=0x105293,azurite=0x124795
const bronze=0x734021,cedar=0x754020,oak=0xa85d23,cream=0xffdd97,teal=0x02b7bf
export function riverWorks(b){
  const {group,range,pick,tube,grid,block,orb,lathe,post,beam,rod,loop,hawser,froth,wash}=b
  function lotus(x,y,z,r,h){
    group(x,y,z,0,r,()=>{
      const H=h/r
      lathe(0,0,0,[[1.413,0],[1.427,.33],[1.16,.47],[1,.61],[.86,H-1.951],
        [.84,H-1.71],[1.171,H-.86],[1.54,H-.41],[1.563,H-.354],[1.34,H-.21],[1.67,H-.07],[1.713,H]],
        0xe9ad60,M.limestone,24)
      for(const Y of [.631,1.071,H-2.61,H-2.21,H-1.816,H-.407])loop(0,Y,0,Y>H-.611?1.571:Y<1.69?1.019:.891,.076,Y===1.071?blue:gold,M.lapis,26)
      for(let j=0;j<17;j++){
        const a=tau*j/17
        grid(6,7,(u,t)=>{
          const k=1-t,angle=a+.183*(2*u-1)*(1-k**5)
          const R=.869+.714*t+.073*sin(PI*u)
          return [[R*cos(angle),H-1.977+1.511*t,R*sin(angle)],j%2?blue:azurite,M.lapis]
        })
        tube(t=>[(.877+.711*t)*cos(a+.184),H-1.971+1.513*t,(.877+.711*t)*sin(a+.184),.043],9,5,gold,M.lapis)
      }
      lathe(0,H-2.36,0,[[.891,0],[.897,.39]],blue,M.lapis,24)
    })
  }
  function urn(x,y,z,s){
    group(x,y,z,0,s,()=>{
      lathe(0,.0,.0,[[.464,0],[.52,.141],[.751,.641],[.826,.967],[.774,1.176],
        [.613,1.313],[.341,1.456],[.346,1.76],[.391,1.81],[.411,1.889],[.343,1.887],[.331,1.72],[.0,1.697]],
        pick([baked,clay,0xc27031]),M.ceramic,26)
      loop(0,1.81,0,.396,.044,brass,M.lapis,21)
      lathe(.0,.0,0,[[.819,.81],[.837,.981],[.817,1.071]],blue,M.lapis,27)
      for(let t of [.821,1.057])loop(.0,t,.0,.818,.021,cream,M.lapis,29)
      for(let j=0;j<16;j++){
        const a=tau*j/16
        grid(2,3,(u,v)=>{
          const q=a+.15*(u-.5)*2*sin(PI*v)
          return [[.84*cos(q),.809+.237*v,.84*sin(q)],gold,M.lapis]
        })
      }
      for(let f of sides)tube(t=>[f*(mix(.31,.67,t)+.213*sin(PI*t)),1.607-.331*t+.047*sin(t*PI),0,.061],12,7,baked,M.ceramic)
    })
  }
  // Counterweighted shaduf tied to two legs on shore. Intermittent strands
  // fall from the lip of the scoop into a patch of ripples.
  function scoop(x,y,z,a,s){
    group(x,y,z,a,s,()=>{
      for(let f of sides){
        rod([-1.231,-1.79,1.097*f],[.0,5.111,.077*f],.236,oak,M.elm,11,.177,true)
        rod([1.631,-1.59,1.176*f],[-.171,5.017,.174*f],.187,cedar,M.elm,9,.163,true)
        rod([-1.14,-.331,1.014*f],[1.341,-.331,1.014*f],.157,cedar,M.elm,8)
      }
      rod([-3.416,3.416,0],[3.87,5.843,0],.213,cedar,M.elm,13,.144,true)
      for(let t of [.031,.41,.501,.87,.93]){
        const X=mix(-3.416,3.87,t),Y=mix(3.416,5.843,t)
        group(X,Y,0,0,1,()=>{
          for(let j=0;j<5;j++)loop(0,.076*j,0,.223,.057,0xe9b775,M.rope,13)
        },0,-1.263)
      }
      for(let i=0;i<5;i++)loop(.0,4.27+.171*i,0,.417,.076,brass,M.rope,13)
      hawser([-3.136,3.497,0],[-3.136,2.469,0],.074,.017,5)
      block(-3.136,2.317,0,.923,.966,1.14,0x7f4220,M.wood,.681)
      const X=3.227
      rod([X,5.611,0],[X,3.717,0],.074,0xc48b54,M.rope,8)
      loop(X,3.827,0,.221,.051,bronze,M.lapis,13,0)
      for(let j=0;j<4;j++)hawser([X,3.83,0],[X+.711*cos(j*PI*.5),2.543,.711*sin(j*PI*.5)],.041,.073,7)
      lathe(X,1.3,0,[[.461,.0],[.713,1.31],[.614,1.319],[.441,.23]],bronze,M.elm,27)
      for(let j=0;j<15;j++){
        const q=j*tau/15
        rod([X+.457*cos(q),1.33,.457*sin(q)],[X+.676*cos(q),2.61,.676*sin(q)],.092,j%2?cedar:oak,M.elm,7,.137,true)
      }
      for(let j=0;j<3;j++)loop(X,1.36+j*.567,0,.517+j*.111,.093,j===1?blue:brass,M.lapis,23)
      for(let j=0;j<9;j++){
        const q=tau*j/9
        grid(5,11,(u,t)=>{
          const w=q+.49*u,R=.479+.24*t*t
          return [[X+R*cos(w),1.357-(1.317+y)*t,R*sin(w)],0xe0edfb,M.rapids,1,u+3*j,t,.31]
        })
      }
      froth(X,-y,.0,2.031,.586,1.531,143)
      wash(t=>[X+.88*cos(tau*t),.77*sin(tau*t),-y],49,.639,.163)
    })
  }
  function pavilion(x,y,z,a,s){
    group(x,y,z,a,s,()=>{
      for(let j=0;j<4;j++){
        const X=(j-1.5)*4.71
        lotus(X,0,0,.826,6.831)
        if(j%2===0)lotus(X,0,-5.137,.837,6.831)
        if(j<3){
          rod([X,6.873,0],[X,5.731,2.951],.113,cedar,M.elm,9,.143,true)
          rod([X,5.419,.61],[X,6.151,1.616],.104,cedar,M.elm,7)
          for(let k=0;k<8;k++){
            const C=k%2?blue:cream
            grid(7,9,(u,v)=>{
              const f=(k+u)/8
              return [[X+f*4.71,6.873-.697*sin(PI*f)-1.133*v+.063*sin(u*PI),v*2.871],C,M.canopy,1,u,v,1]
            })
            grid(7,4,(u,t)=>{
              const f=(k+u)/8
              return [[X+f*4.71,5.74-.697*sin(PI*f)-t*(.251+.184*sin(PI*u)),2.871],t>.871?gold:C,M.canopy,1,u,t,1]
            })
          }
        }
      }
      for(let j=0;j<16;j++)rod([-8.16,6.946,.41-.43*j],[8.11,6.946,.41-.43*j],.24,cedar,M.elm,9,.237,true)
      for(let i=0;i<21;i++)rod([-8.11+i*.817,7.33,1.171],[-8.11+i*.817,7.33,-6.61],.193,oak,M.elm,8,.181,true)
      block(0,2.381,-5.619,14.311,5.391,.963,0xdd9754,M.limestone)
    })
  }
  function pennon(x,y,z,h,seed){
    const r=h*.071
    post(x,y,z,.114,h,brass,M.lapis,11,.073)
    orb(x,y+h,z,.171,.231,.173,gold,M.lapis,11,7)
    rod([x+.216,y+h-.333,z],[x-r*2.871,y+h-.333,z],.076,brass,M.lapis,8)
    grid(13,17,(u,t)=>{
      const X=-u*2.61*r-t**1.74*6.174*r
      const Y=h-.391-r*6.731*t+.341*sin(t*7+seed)
      return [[x+X,y+Y,z+r*sin(5.*t+3.11*u+seed)*.617],u<.937&&u>.067&&t<.941?teal:gold,M.banner,1,t,seed,.741]
    })
  }
  return {...b,urn,lotus,scoop,pavilion,pennon}
}
