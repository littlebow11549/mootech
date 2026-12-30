import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// Weather station on the windward face of the lava field.
export function observatory(b){
  const {range,pick,group,grid,beam,post,tube,block,rod,orb,lathe,quad,loop,hawser}=b
  const teak=0x9c5732,bark=0x542e1b,pewter=0x535360,gold=0xd98932,copper=0xa25122,tar=0x412721
  function telescope(x,y,z,a,size,tilt=.11){
    group(x,y,z,a,size,()=>{
      lathe(0,0,0,[[.48,0],[.48,.13],[.36,.17],[.28,.32],[.23,2.2],[.264,2.26],
        [.28,2.52],[.199,2.73]],pewter,M.metal,16)
      for(const h of [.23,.71,1.84,2.41])loop(0,h,0,.285,.055,gold,M.brass)
      group(0,2.73,0,0,1,()=>{
        const shaft=(x0,x1,r,R,c,m=M.brass)=>rod([x0,0,0],[x1,0,0],r,c,m,19,R,true)
        shaft(-1.36,-.57,.33,.39,tar)
        shaft(-.58,1.82,.401,.476,gold)
        shaft(1.11,2.17,.553,.594,copper)
        shaft(2.21,2.29,.55,.54,0x12354b,M.window)
        for(const [X,r] of [[-1.36,.41],[-.96,.34],[-.6,.48],[.69,.53],[.82,.52],[1.14,.64],[2.13,.68],[2.28,.66]]){
          shaft(X-.058,X+.061,r,r,X===.69?tar:gold)
        }
        shaft(2.337,2.35,.546,.537,0x0a3457,M.window)
        for(const s of sides){
          rod([0,0,.23*s],[0,0,.68*s],.43,pewter,M.brass,16,.43,true)
          rod([0,0,.67*s],[0,0,.73*s],.34,gold,M.brass,16,.33,true)
          orb(0,0,.74*s,.103,.103,.055,0xffcb50,M.brass)
        }
      },0,tilt)
    })
  }
  function dish(x,y,z,size,turn=-.63){
    group(x,y,z,turn,size,()=>{
      post(0,0,0,.136,1.34,copper,M.metal,10)
      const c=[0,1.74,0]
      for(const s of sides)rod([0,.61,.31*s],c,.066,pewter,M.metal)
      group(...c,0,1,()=>{
        grid(32,12,(u,v)=>{
          const a=tau*u
          return [[v*1.97*cos(a),.653*v*v,v*1.97*sin(a)],copper,M.brass,.79+.41*v]
        },true)
        loop(0,.65,0,1.96,.056,gold,M.brass,41)
        times(14,i=>{
          const a=i*tau/14
          tube(t=>[1.96*t*cos(a),.64*t*t-.08,1.96*t*sin(a),.051-.016*t],7,5,tar,M.metal)
          if(i%4===0)rod([1.91*cos(a),.641,1.91*sin(a)],[0,1.92,0],.024,0xc8ac76,M.metal,4)
        })
        post(0,1.72,0,.153,.49,0xf3b549,M.brass)
      },.21,-.68)
    })
  }
  function station(x,y,z,azimuth,size){
    group(x,y,z,azimuth,size,()=>{
      const N=8
      const radial=(i,r,h)=>[r*cos((i+.5)*tau/N),h,r*sin((i+.5)*tau/N)]
      lathe(0,-.58,0,[[5.98,-.07],[6.11,.07],[6.31,.26],[6.31,.56],[0,.56]],teak,M.wood,N,PI/8)
      for(let i=0;i<N;i++){
        const a=(i+1)*tau/N
        // Each bay of the lookout is a real angled glazed elevation.
        const left=radial(i,4.495,0),right=radial(i+1,4.495,0)
        post(left[0],0,left[2],.206,4.57,bark,M.wood)
        for(const h of [.141,.84,1.62,3.93,4.24])beam(radial(i,4.51,h),radial(i+1,4.51,h),.22,.24,teak)
        quad(left,right,radial(i+1,4.47,1.29),radial(i,4.47,1.29),0x724023,M.wood)
        for(let l=1;l<10;l++){
          const [X,Y,Z]=lerp(left,right,l/10)
          post(X,0,Z,.053,1.19,pick([teak,tar,teak]),M.wood,4)
        }
        group(cos(a)*4.155,0,sin(a)*4.155,PI*.5-a,1,()=>{
          block(0,2.596,0,3.34,2.71,.083,0x295178,M.window)
          for(const h of [1.11,1.31,3.79,3.97])block(0,h,.124,3.51,.124,.231,h===3.97?gold:bark,M.wood)
          for(const u of [-1.49,-.12,1.49])block(u,2.51,.113,.094,2.59,.16,teak,M.wood)
          block(-.81,3.51,.064,1.24,.068,.04,0xd3bba6,M.metal)
          block(.68,3.51,.064,1.31,.068,.04,0xd3bba6,M.metal)
          block(0,2.14,.127,3.25,.087,.13,tar,M.wood)
        })
        const foot=radial(i,6.21,-3.36),rail=radial(i,6.21,1.72)
        rod(foot,rail,.178,teak,M.wood,8,.189,true)
        for(const h of [-1.71,-.44,.29,1.31]){
          const [X,Y,Z]=radial(i,6.21,h)
          loop(X,h,Z,.181,.048,h===.29?gold:pewter,M.metal,12)
        }
        for(const h of [-.39,.54,1.31])beam(radial(i,6.21,h),radial(i+1,6.21,h),.17,.19,h===-.39?bark:teak)
        beam(radial(i,6.01,-2.76),radial(i+.91,5.82,-.61),.24,.23,teak)
        beam(radial(i,6.21,-2.91),radial(i,4.06,-.37),.22,.27,teak)
        // Copper roof, closely spaced folded standing seams, copper ridge caps.
        const face=(u,h)=>lerp(radial(i,mix(5.67,.46,h),4.27+2.37*h),radial(i+1,mix(5.67,.46,h),4.27+2.37*h),u)
        grid(36,5,(u,v,j)=>{
          const P=face(u,v)
          P[1]+=(j%2)*.128*(1.28-v)
          return [P,pick([0x247677,0x0b717a,0x57959a,0x248994]),M.metal,j%2?1.16:.82]
        })
        rod(face(0,0),face(0,1),.104,gold,M.brass,6,.063)
        for(let j=0;j<5;j++){
          const p=face(j/5,.029)
          beam([p[0]*.76,3.76,p[2]*.76],p,.16,.167,teak)
        }
        beam(face(0,0),face(1,0),.243,.223,bark)
      }
      lathe(0,6.44,0,[[.83,0],[.8,.176],[.55,.244],[0,.244]],tar,M.metal,12)
      dish(0,6.41,0,.95,-.19)
      // Anemometer and signal aerial.
      post(4.26,1.84,-2.46,.103,6.63,pewter,M.metal,8)
      post(4.26,6.95,-2.46,.079,2.44,tar,M.metal)
      orb(4.26,9.28,-2.46,.185,.29,.185,0xeb5b1d,M.brass)
      for(let i=0;i<3;i++){
        const a=.31+i*tau/3,x=4.26+1.59*cos(a),z=-2.46+1.59*sin(a)
        rod([4.26,8.08,-2.46],[x,8.08,z],.063,copper,M.metal)
        group(x,8.08,z,PI-a,1,()=>{
          grid(16,7,(u,v)=>{
            const r=.377*sin(1.72*v)
            return [[r*cos(tau*u),r*sin(tau*u),.371*cos(1.72*v)],copper,M.brass]
          },true)
        })
      }
      for(const h of [4.97,5.29,6.46,6.68,7.99])loop(4.26,h,-2.46,.127,.054,gold,M.brass)
      hawser([4.26,6.72,-2.46],[0,6.76,0],.035,.55)
      post(-1.16,6.11,-.61,.043,3.98,pewter,M.metal)
      // Riveted pressure vessel and insulated overhead pipe.
      lathe(-8.34,-3.72,-1.64,[[2.13,0],[2.22,5.61],[2.03,5.89],[1.42,6.16],
        [.51,6.22],[.21,6.24],[0,6.24]],0x9b5032,M.metal,24)
      for(const h of [-2.7,-.51,1.78,2.03])loop(-8.34,h,-1.64,2.21,.106,copper,M.brass)
      tube(t=>[...ease([-7.69,2.19,-1.64],[-7.7,5.84,-1.64],[-7.74,5.56,-1.71],[-3.4,5.54,-1.19],t),.278],
        17,10,copper,M.brass)
      for(const h of [2.42,2.84,3.01,4.13])loop(-7.69,h,-1.64,.31,.076,bark,M.metal)
      orb(-6.61,5.19,-1.52,.423,.51,.392,pewter,M.metal)
      telescope(8.08,-.63,.99,.01,1.01)
      for(let j=0;j<4;j++){
        const x=5.48+j*1.91,z=3.12-.26*j,h=-j*.347
        block(x,h-.24,z-2,2.21,.28,4.71,teak,M.wood)
        post(x,h-2.18,z,.16,3.56,bark,M.wood)
        if(j)for(const l of [.53,1.24])beam([x-1.91,h+l+.347,z+.26],[x,h+l,z],.16,.14,teak)
      }
    })
  }
  return {...b,telescope,dish,station}
}
