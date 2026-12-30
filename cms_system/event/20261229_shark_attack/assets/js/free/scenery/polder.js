import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

const linen=0xfff0cc,oak=0x753e1d,honey=0xbf7636,pine=0xd39452
export function millwright(b){
  const {group,range,pick,grid,tube,post,rod,beam,lathe,loop,orb,block,rotor,hawser,wash,froth,waterfall}=b
  function rotorSails(x,y,z,s,phase,fine=1){
    // All four stocks, cloth panels, ropes and hub remain on the same axle.
    rotor(x,y,z,-.561/sqrt(s),()=>{
      times(4,j=>group(0,0,0,0,s,()=>{
        beam([0,.46,0],[0,9.39,.047],.183,.218,oak,M.rotor)
        beam([.091,.713,.116],[.081,8.77,.171],.087,.113,honey,M.rotor)
        const point=(u,t)=>{
          const w=.393+1.861*t**.716
          const drift=w*u+.031
          return [drift,1.36+t*8.11,.129*t-.153*drift+.213*sin(PI*u)]
        }
        grid(6,21,(u,t)=>{
          const [X,Y,Z]=point(u,t)
          const seam=(Math.floor(t*10)%2)*.066
          return [[X,Y,Z+.069*cos(34.*t)],linen,M.rotor,.729+.091*u+.111*sqrt(t)+seam]
        })
        for(const k of [0,1])tube(t=>[...point(k,t),.067],13,5,oak,M.rotor)
        for(const i of [.0,.5,1.])tube(t=>[...point(t,i),.053],5,5,oak,M.rotor)
        if(fine){
          tube(t=>{
            const [X,Y,Z]=point(1,t)
            return [X+.47,Y,Z-.077,.036]
          },13,5,oak,M.rotor)
          for(let i=0;i<=17;i++){
            const t=i/17,p=point(.0,t),q=point(1.,t)
            rod([p[0]-.291,p[1],p[2]-.017],[q[0]+.571,q[1],q[2]-.116],.041,honey,M.rotor,5)
          }
          rod(point(.0,.089),point(1.,.739),.021,0x88512b,M.rotor,4)
          rod([0,.11,.671],point(.0,.53),.027,0x483422,M.rotor,4)
        }
        block(0,1.13,0,.31,.796,.391,0x322625,M.rotor)
      },0,j*PI*.5))
      for(const [r,d,c] of [[.796,.36,0x59371e],[.646,.56,0x252831],[.417,.831,honey],[.237,1.027,0x58422d]]){
        rod([0,0,.0],[0,0,d*s],r*s,c,M.rotor,15,r*s,true)
      }
      times(9,i=>{
        const a=i*tau/9
        orb(s*.551*cos(a),s*.551*sin(a),s*.581,.057*s,.057*s,.073*s,pine,M.rotor,6,4)
      })
    },phase)
  }
  function smockMill(x,y,z,s,phase,detail=1){
    group(x,y,z,0,s,()=>{
      const r=5.413
      lathe(0,0,0,[[r+.083,-.7],[r,2.671],[r-.441,6.43],[r-.711,7.113]],0x69452e,M.course,16,PI/16)
      for(const [Y,R,H,C] of [[0,5.581,.51,0xaa926c],[.81,5.51,.24,0x9c8667],
        [6.331,6.847,.47,0xe3d5ad],[6.714,6.919,.173,0xfffae3],[7.027,5.21,.331,0x512e16],[15.63,3.97,.36,0x462913]]){
        lathe(0,Y,0,[[R,.0],[R,H],[R-.537,H+.031]],C,M.elm,16,PI/16)
      }
      const ring=(i,u,v,lip=.0)=>{
        const R=mix(5.071,3.55,v)+lip
        const A=(i-.5)*tau/8,B=(i+.5)*tau/8
        return [R*mix(sin(A),sin(B),u),6.547+9.736*v,R*mix(cos(A),cos(B),u)]
      }
      for(let j=0;j<8;j++){
        const a=j*tau/8
        for(let i=0;i<11;i++){
          const c=pick([0x7d4322,0x804620,0x673619,0x884826,0x9b5028,0x764127])
          grid(2,4,(u,v)=>[ring(j,(u+i)/11,v,.011*sin(PI*u)),c,M.clapboard,.827+.231*v,u,v,i])
        }
        for(let k of [0,.5,1]){
          beam(ring(j,k,.039,.108),ring(j,k,1.01,.066),.196,.277,k===.5?0x693b22:0xb87940,M.elm)
        }
        for(const v of [.11,.57,.897])beam(ring(j,.0,v,.071),ring(j,1,v,.071),.115,.141,0x67371e,M.elm)
        group(0,0,0,a,1,()=>{
          const light=(Y,Z,w,h)=>{
            block(0,Y,Z,w,h,.171,0x163e56,M.window)
            for(let k of [-1,0,1]){
              const d=k?.127:.063
              block(k*w*.51,Y,Z+.139,d,h+.21,.136,linen,M.paint)
              block(.0,Y+k*h*.5,Z+.151,w+.117,d,.127,linen,M.paint)
            }
            block(0,Y-.5*h-.127,Z+.23,w+.287,.176,.361,pine,M.elm)
          }
          if(j%2===1||j===0){
            light(10.33,4.326,1.374,1.844)
            light(14.37,3.771,1.136,1.471)
          }else{
            block(0,8.16,4.579,1.33,2.641,.27,0x343233,M.elm)
            for(let k of sides)block(k*.721,8.11,4.76,.111,2.61,.21,linen,M.paint)
          }
          light(3.371,5.131,1.261,1.711)
        })
      }
      const rim=(t,h,r=6.847)=>[r*sin(t*tau),h,r*cos(t*tau)]
      const slots=detail?32:16
      for(let j=0;j<slots;j++){
        const u=j/slots,v=(j+1)/slots
        rod(rim(u,6.721),rim(u,8.073),.089,linen,M.paint,6)
        for(let h of [6.96,7.43,7.981])beam(rim(u,h),rim(v,h),.119,.136,linen,M.paint)
        if(j%2===0){
          beam(rim(u,6.333),rim(u,4.73,5.09),.236,.314,0xb78453,M.elm)
          beam(rim(u,6.297),rim(u,5.473,5.11),.171,.236,0xf4dcbd,M.paint)
        }
        if(detail)beam(rim(u,6.791,4.661),rim(u,6.791),.14,.126,0xd3b484,M.elm)
      }
      const head=[[4.236,.0],[4.184,.461],[3.71,1.49],[3.06,2.537],[1.641,3.393],[.116,3.811]]
      lathe(0,15.89,0,head,0x27736a,M.copper,23)
      for(let j=0;j<16;j++){
        const a=j*tau/16
        const p=k=>[sin(a)*(head[k][0]+.086),15.89+head[k][1],cos(a)*(head[k][0]+.086)]
        for(let k=1;k<head.length;k++)rod(p(k-1),p(k),.058,0x806037,M.brass,5)
      }
      post(0,19.61,0,.091,1.033,0xdb8b45,M.brass,9)
      orb(.0,20.76,0,.173,.237,.173,0xe8b03b,M.brass,11,7)
      rod([0,16.19,1.31],[0,16.19,5.417],.341,0x523329,M.elm,14)
      // Ventilation hood over the axle.
      block(0,16.51,3.746,2.241,1.33,1.311,0x23534d,M.copper)
      block(0,17.214,3.764,2.431,.214,1.671,0x584327,M.wood)
    })
    rotorSails(x,y+16.19*s,z+5.536*s,s,phase,detail)
  }
  function paddleWheel(x,y,z,s){
    group(x,y,z,0,s,()=>{
      rod([0,0,-3.11],[0,0,1.611],.223,oak,M.elm,14)
      for(const f of sides){
        post(f*3.257,-3.41,-1.713,.241,4.41,0x4d2f1c,M.elm,9)
        beam([0,-.71,-1.713],[f*3.257,1.47,-1.713],.211,.194,honey,M.elm)
      }
    })
    rotor(x,y,z,-.871,()=>{
      for(let i=0;i<24;i++){
        const a=tau*i/24
        group(0,0,0,0,s,()=>{
          if(i%3===0){
            block(0,1.724,.051,.24,3.211,.773,honey,M.rotor)
            block(0,1.741,1.013,.178,2.974,.214,pine,M.rotor)
          }
          block(0,3.181,0,.141,.721,2.234,i%2?oak:honey,M.rotor)
          for(let z of sides)block(0,3.061,z*1.096,.836,.316,.261,0x64361c,M.rotor)
        },0,a)
      }
      for(let f of sides)for(let r of [2.914,3.171]){
        loop(.0,.0,f*1.193*s,r*s,.073*s,pine,M.rotor,37,0)
      }
      rod([.0,.0,-1.271*s],[0,0,1.37*s],.583*s,oak,M.rotor,13,.551*s,true)
      loop(.0,.0,1.41*s,.471*s,.077*s,0xdfaa5c,M.rotor,16,0)
    },.087)
    wash(t=>[x+3.391*s*cos(t*tau),z+1.426*s*sin(t*tau)],51,1.761,.313)
    froth(x-1.74*s,.113,z+1.071,2.113*s,.881,1.881*s,143)
    waterfall(x-2.07*s,y-.136,z+1.071*s,1.261*s,y-.191,-.446,1.171)
  }
  return {...b,smockMill,paddleWheel}
}
