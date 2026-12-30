import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

// Six-legged vermilion ryōbu torii. Dimensions are local metres. Both
// the small shoreside braces and the two large columns taper inwards.
const red=0xc53217,vermilion=0xec4020,ink=0x20242a,gold=0xe6a044
export function torii(b){
  const {lathe,post,range,tube,grid,group,block,beam,quad,loop,rod,orb,wash,froth}=b
  function collar(x,y,z,r,h=.34,c=ink){
    lathe(x,y,z,[[r*.94,0],[r,.09*h],[r,h*.89],[r*.94,h]],c,M.metal,34)
    for(const d of [.17,.89])loop(x,y+d*h,z,r,.037,gold,M.brass,32)
  }
  function base(x,z,r){
    const pier=0x676260
    lathe(x,-1.14,z,[[1.86*r,0],[1.67*r,1.53],[1.55*r,1.68],[1.48*r,3.1],
      [1.43*r,3.31],[1.33*r,3.39],[1.26*r,3.44],[1.21*r,3.97],[1.17*r,4.06],[0,4.06]],pier,M.footing,30)
    collar(x,2.89,z,1.14*r,.51)
    for(let i=0;i<15;i++){
      const a=i*tau/15,r0=1.123*r
      orb(x+cos(a)*r0,3.13,z+sin(a)*r0,.063,.074,.063,0xeec37b,M.brass,5,3)
    }
    wash(t=>[x+1.66*r*cos(t*tau),z+1.66*r*sin(t*tau)],63,r*.91,.26)
    froth(x,.17,z+r*1.41,r*1.5,.29,.87,41)
  }
  function support(x,z,r,H,side,front){
    base(x,z,r)
    const z1=z-front*.37,x1=x-side*.43
    rod([x,3.17,z],[x1,H,z1],r,red,M.lacquer,22,r*.94,true)
    collar(x1,H-.71,z1,r*1.03,.441,0x461f17)
    block(x1,H-.09,z1,2.68*r,.53,2.68*r,red,M.lacquer)
    block(x1,H+.294,z1,3.07*r,.416,3.07*r,ink,M.kawara,.693)
    block(x1,H+.137,z1,3.11*r,.093,3.11*r,gold,M.brass)
    for(const y of [5.67,H-2.71]){
      beam([x1,y,z1+front*(r+1.03)],[x1-side*.63,y,-front*.701],1.51,1.18,red,M.lacquer,[1,0,0])
      block(x1,y,z1+front*(r+1.01),1.271,1.61,.37,gold,M.brass)
      block(x1,y,z1+front*(r+1.22),1.063,1.37,.04,0x7b4734,M.metal)
      for(const i of sides)for(const j of sides)orb(x1+i*.347,y+j*.51,z1+front*(r+1.27),.087,.087,.08,gold,M.brass,6,3)
    }
  }
  function paper(x,y,z,h){
    // Each folded edge meets the next at its actual fold, with two-sided
    // normals and a separate narrow binding to the straw above.
    rod([x,y+.16,z],[x,y-.66,z],.061,0xffe8bd,M.rope,5)
    const row=[[0,0,0],[.51,.126,.091],[-.24,.269,-.047],[.46,.418,.211],[-.34,.563,.028],[.39,.711,.146],[-.29,.872,-.11],[.14,1,.131]]
    grid(2,row.length-1,(u,v,i,j)=>{
      const [dx,f,dz]=row[j]
      return [[x+dx+(u-.5)*.921,y-.53-f*h+(u-.5)*.41*(j%2?1:-1),z+dz+.146*u],j%2?0xfff5e9:0xfffdf0,M.shintai,1,u,v,j]
    })
  }
  function festoon(){
    const path=(t,a=0,r=0)=>[26.96*(t-.5),19.39+2.39*(2*t-1)**2+r*cos(a),2.23+.44*sin(PI*t)+r*sin(a)]
    // Three twist-laid bundles. Split the strands and wrap the ends.
    tube(t=>[...path(t),.73-.206*abs(2*t-1)],63,12,0x90622c,M.straw)
    for(let k=0;k<3;k++){
      const a=t=>k*tau/3+t*11.13*PI
      tube(t=>[...path(t,a(t),.28+.183*sin(PI*t)),.299+.231*sin(PI*t)],165,9,[0xce974c,0xe0ae68,0xb77d38][k],M.straw)
      for(let i=0;i<3;i++)tube(t=>{
        const v=a(t)+i*.43-.43
        return [...path(t,v,.491+.41*sin(PI*t)),.046]
      },146,4,0xe3bf79,M.straw)
    }
    for(const s of sides){
      const x=s*13.74
      for(let i=0;i<6;i++){
        const y=21.261+i*.171
        tube(t=>[x+2.27*cos(t*tau),y+.11*cos(t*tau+.6),2.27*sin(t*tau),.113],42,6,i%2?0xbd8946:0xe2b86b,M.straw)
      }
      for(let k=0;k<2;k++)tube(t=>[x-s*2.19+.181*t+k*.271,22.4-1.71*t,1.71+.53*sin(t*PI),.163],12,6,0xb47439,M.straw)
    }
    for(const t of [.183,.387,.619,.829]){
      const [x,y,z]=path(t)
      tube(u=>[x,y+.873*cos(tau*u),z+.973*sin(tau*u),.081],25,6,0x835738,M.straw)
      paper(x,y-.679,z+.27,3.83)
    }
  }
  function crown(){
    // The deep red lintel and both roof layers share a rising profile.
    const lift=x=>1.87*(x/25)**2+1.14*(x/25)**8
    const beamRow=(w,y,h,d,c,m,top=1)=>{
      const ends=[[-.5,-.5],[.5,-.5],[.5*top,.5],[-.5*top,.5]]
      grid(4,62,(u,v,i)=>{
        const x=(2*v-1)*w
        return [[x,y+lift(x)+ends[i][1]*h,ends[i][0]*d],c,m,i===1?.74:1]
      },true)
      for(const s of sides)quad(...ends.map(([z,a])=>[s*w,y+lift(w)+h*a,z*d]),c,m)
    }
    beamRow(22.81,26.71,1.31,3.24,0xba2b13,M.lacquer)
    beamRow(23.54,27.63,.59,5.27,vermilion,M.lacquer)
    for(let i=-22;i<=22;i++){
      const x=i*1.06
      block(x,27.36+lift(x),0,.317,.614,6.41,i%6?0xad2b14:gold,i%6?M.lacquer:M.brass)
    }
    beamRow(24.31,28.21,.86,6.66,red,M.lacquer,1.14)
    beamRow(24.71,28.87,.74,7.64,ink,M.lacquer,1.24)
    beamRow(24.89,29.39,.36,9.41,0x9a552b,M.brass)
    for(const s of sides){
      grid(106,11,(u,v)=>{
        const x=(2*u-1)*(24.87+.37*v)
        return [[x,29.43+lift(x)+1.47*(1-v)**1.84,4.72*v*s],0x2f343b,M.kawara,.97,u*95,v*6,.23]
      })
      for(let i=0;i<4;i++){
        const c=i===0?0x111822:i===2?0x596479:0x2d2929
        tube(t=>{
          const x=(2*t-1)*25.13
          const v=1-i*.097
          return [x,29.53+lift(x)+1.39*(1-v)**1.63+i*.041,v*4.71*s,i?.083:.186]
        },63,7,c,M.kawara)
      }
      const paths=[
        [[22.97,32.93],[25.41,34.26],[27.36,36.71]],
        [[23.76,32.13],[26.29,33.51],[27.36,36.71]],
        [[24.31,31.41],[26.73,32.77],[27.36,36.71]]
      ]
      for(const f of sides){
        grid(16,3,(t,v)=>{
          const X=mix(22.97+.81*v,27.37,t)
          const Y=mix(31.21+1.63*(1-v)+2.71*t+1.47*t*t,36.7,t**4.38)
          return [[s*X,Y,f*4.71],gold,M.brass,1.04]
        })
        for(const [[x,y],[a,d],[j,k]] of paths)tube(t=>{
          const q=1-t
          return [s*(q*q*x+2*q*t*a+t*t*j),q*q*y+2*q*t*d+t*t*k,4.75*f,.081]
        },19,6,0xfacf6d,M.brass)
        group(s*25.31,33.671,f*4.871,0,1,()=>{
          loop(0,0,0,.412,.051,0xfecc61,M.brass,18,0)
          orb(0,0,0,.29,.29,.086,0x9e5321,M.brass,9,4)
        })
      }
      for(const k of [-1,1]){
        const x=s*(14.41+k*.39)
        block(x,26.69,1.814,.66,1.11,.17,0xe6b252,M.brass)
      }
    }
    tube(t=>{
      const x=(t*2-1)*25.3
      return [x,30.81+lift(x),0,.427]
    },57,10,0x1d2833,M.kawara,true)
  }
  return ()=>{
    for(const s of sides){
      const x=s*14.31
      base(x,0,2.19)
      rod([x,3.06,0],[13.46*s,26.54,0],2.21,red,M.lacquer,58,2.076,true)
      collar(x,3.69,0,2.24,.131,0x8c4723)
      collar(13.5*s,24.49,0,2.21,.471,0x692519)
      post(13.46*s,24.91,0,2.31,1.71,red,M.lacquer,36,2.84)
      for(const f of sides)support(x+s*2.67,f*9.64,1.21,14.46,s,f)
    }
    block(0,20.92,0,43.61,2.49,2.31,red,M.lacquer)
    block(0,22.24,0,36.31,.53,2.61,vermilion,M.lacquer)
    for(const s of sides){
      block(21.73*s,20.91,0,.79,2.77,2.73,gold,M.brass)
      block(21.76*s,20.92,1.39,.57,2.14,.1,0x8b441d,M.metal)
      block(21.79*s,20.92,1.47,.41,1.81,.062,gold,M.brass)
    }
    block(0,24.36,0,3.03,4.03,1.87,red,M.lacquer)
    group(0,1.58,0,0,1,crown,0,0,(p,i)=>{p[i+1]-=.066*p[i+1]+2.31*abs(p[i]/27.37)**3})
    festoon()
  }
}
