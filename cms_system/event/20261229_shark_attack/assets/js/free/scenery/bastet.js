import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const sand=0xeeba70,cream=0xf6cf92,shade=0xb57c41,inset=0x764122,ink=0x122337
const gold=0xffb41b,brass=0xe08d17,lapis=0x094790,blue=0x095dba,teal=0x04a89a
// The outline and the stone carving are built in the same coordinate system
// as the paving, including the reverse side visible from the irrigation ditch.
export function sanctuary(b){
  const {range,pick,group,orb,grid,tube,loop,rod,block,lathe,post,beam}=b
  function head(){
    lathe(0,.0,.0,[[.03,-1.83],[.961,-1.72,.877,1.271],[1.631,-1.417,.87,1.69],
      [2.149,-.691,.936,2.13],[2.24,-.161,.977,2.24],[2.236,.141,1,2.22],
      [2.09,.736,1.027,2.12],[1.927,1.121,1.041,1.94],[1.626,1.463,1.031,1.581],
      [1.251,1.64,1.02,1.31],[.751,1.777,1,.961],[.0,1.837]],sand,M.royal,55)
    orb(0,-.856,1.534,1.14,.784,1.084,0xebbb7e,M.royal,32,17)
    for(let f of sides){
      group(f*1.584,1.13,-.467,f*.606,1,()=>{
        const ear=(u,v,facing)=>{
          const width=(1-v)**.617
          const X=(u-.5)*1.931*width+f*v*.236
          const Y=-.351+2.771*v-.367*abs(u-.5)*(1-v)
          const Z=.273*sin(PI*u)*width-.361*v+.361*width
          return [X,Y,Z+facing*(1-v)*.673]
        }
        grid(16,19,(u,v)=>[ear(u,v,-1),sand,M.royal,1-.17*v])
        grid(16,17,(u,v)=>[ear(u,v,.0),color(inset,shade,.39+.57*v),M.royal,1-.071*v])
        for(let sign of [0,1]){
          grid(12,2,(u,v)=>[ear(sign,u,-v),sand,M.royal])
          tube(t=>[...ear(sign,t,0),.241*(1-t)**.574+.041],23,9,cream,M.royal)
          tube(t=>[...ear(sign===0?.101:.899,t,.066),.071*(1-t)+.013],19,6,brass,M.lapis)
        }
      })
      // A stone eyelid over an almond-shaped inlay and blue kohl tail.
      group(f*1.037,.317,1.926,f*.531,1,()=>{
        const lid=(t,k=0)=>[f*(t-.5)*1.54,.142*(t-.5)+k*.313*sin(t*PI),.093-.117*(t*2-1)**2]
        grid(22,8,(u,v)=>{
          const pt=lid(u,2*v-1)
          pt[2]+=.123*sin(PI*u)*sin(PI*v)
          return [pt,0xffdb72,M.lapis,.91+.071*v]
        })
        for(let sign of sides){
          tube(t=>[...lid(t,sign),sign===1?.099:.061],19,7,ink,M.lapis)
        }
        orb(0,.037,.17,.236,.279,.074,teal,M.lapis,19,11)
        orb(-f*.021,.047,.233,.073,.247,.046,ink,M.lapis,15,9)
        orb(.057,.167,.277,.044,.046,.017,0xffefb1,M.light,7,5)
        tube(t=>[f*(.641+.677*t),.136-.311*t,.037-.454*t,.107*(1-t)+.03],13,7,ink,M.lapis)
        tube(t=>[f*(-.83+2.26*t),.301+.45*sin(PI*t)+.066*t,.061-.12*(2*t-1)**2-.623*t**5,
          .154*(1-.917*t**3),.061],23,8,blue,M.lapis)
      })
      orb(.477*f,-.519,2.112,.723,.491,.604,cream,M.royal,27,15)
      tube(t=>[f*t*.907,-.791-.137*sin(PI*t),2.634-.274*t**2,.031],17,6,inset,M.royal)
      for(let i=0;i<4;i++){
        const t=i*.211
        orb(f*(.391+.31*(i%2)),t*.26-.514,2.709-(i%2)*.039,.023,.021,.021,shade,M.royal,6,3)
      }
      tube(t=>[f*(.371-.321*t),-.221-.277*t,2.726-.043*t,.09-.041*t],11,7,shade,M.royal)
    }
    orb(.0,-.241,2.609,.419,.217,.26,0xa35d32,M.royal,25,13)
    rod([0,-.441,2.633],[0,-.786,2.617],.037,inset,M.royal,8)
    // A chased sun disk, nestled between the ears.
    for(let f of sides)tube(t=>[f*(1.481-.963*t),1.221+.73*t-.093*cos(PI*t),1.194-.904*t,.074],19,7,gold,M.lapis)
  }
  function mantle(){
    const shell=(a,v,d=0)=>{
      const w=1.421+.916*v+d
      return [w*cos(a),7.41-1.636*v-max(0,sin(a))**4*(.773+.461*v),.481+w*1.061*sin(a)]
    }
    for(let j=0;j<48;j++){
      const at=t=>tau*(j+t)/48
      for(let k=0;k<2;k++){
        grid(4,5,(u,v)=>[shell(at(u),(k+v)*.5),k===1?(j%3===0?blue:lapis):(j%2===0?lapis:teal),M.lapis])
        tube(t=>[...shell(at(0),(k+t)*.5,.026),.039],4,5,gold,M.lapis)
      }
    }
    for(let v of [0,.467,.564,1])tube(t=>[...shell(t*tau,v,.046),v===0||v===1?.112:.056],64,8,gold,M.lapis)
    group(0,4.887,2.93,0,1,()=>{
      orb(0,0,0,.573,.677,.227,brass,M.lapis,23,13)
      loop(0,0,.137,.527,.081,gold,M.lapis,29,0,1.147)
      orb(0,0,.151,.381,.447,.237,0x0877b4,M.lapis,25,14)
      for(const f of sides)tube(t=>[f*(.13+.24*sin(t*PI)),.253-.437*t,.354-.14*sin(t*PI),.038],17,6,gold,M.lapis)
      orb(0,.0,.379,.169,.217,.054,teal,M.lapis,12,7)
    },-.331)
  }
  function guardian(x,y,z,angle=-1,s=1){
    group(x,y,z,angle,s,()=>{
      orb(0,2.631,-1.224,2.417,2.754,3.461,sand,M.royal,39,19)
      lathe(0,0,.371,[[2.08,0],[2.241,1.13,1,2.76],[2.168,3.631,1,2.337],
        [2.146,4.797],[1.941,5.69],[1.47,6.671],[1.611,7.561],[.0,7.716]],sand,M.royal,37)
      for(const f of sides){
        orb(f*1.213,1.631,-2.441,1.477,1.93,1.961,0xdd9e56,M.royal,22,14)
        group(f*1.291,.0,1.531,0,1,()=>{
          lathe(0,.0,0,[[.791,.0],[.991,.517,.961,1.361],[.81,2.291,1,1.073],
            [.911,3.671,1,1.211],[1.011,4.631,1,1.11],[.71,5.38],[.0,5.791]],sand,M.royal,27)
          orb(0,.543,1.137,1.097,.697,1.883,sand,M.royal,25,15)
          for(let i=-1;i<=1;i++){
            orb(i*.634,.517,2.33-.11*abs(i),.391,.534,.711,cream,M.royal,19,11)
          }
        },.173)
      }
      tube(t=>[2.117+1.091*sin(PI*t)+.591*t,.51+.21*sin(t*6.19),-3.961+4.961*t,.367-.131*t],39,11,sand,M.royal,true)
      mantle()
      group(.0,8.261,.851,.13,1,head,-.089)
    })
  }
  function obelisk(x,y,z,h,r,a){
    group(x,y,z,a,1,()=>{
      const w=r*2
      block(0,.047*h,0,w*1.261,h*.094,w*1.261,0xd29b5c,M.royal,.931)
      block(0,.103*h,0,w*1.29,.021*h,w*1.29,cream,M.royal)
      const n=14
      for(let j=0;j<n;j++){
        const size=w*(1-.371*j/n)
        const H=.776*h/n
        block(0,.113*h+H*(j+.5),0,size,H-.017,size,j%4?sand:0xe5ae61,M.limestone,1-w*.371/size/n)
      }
      for(let j=0;j<4;j++)group(0,0,0,j*PI*.5,1,()=>{
        for(let k=-1;k<=1;k++){
          const X=.581*k*r
          for(let f of sides)tube(t=>[X+f*.261*r*sin(t*PI),h*(.127+.146*t),r*(1-.074*t)+.026,.035*r],13,6,gold,M.lapis)
          grid(7,8,(u,t)=>[[X+(2*u-1)*.261*r*sin(PI*t),h*(.127+.146*t),r*(1-.074*t)+.019],lapis,M.lapis])
        }
      })
      block(0,.887*h,0,.683*w,.017*h,.683*w,brass,M.lapis)
      block(0,.947*h,0,w*.679,.109*h,w*.679,gold,M.lapis,.011)
    })
  }
  return {...b,guardian,obelisk}
}
