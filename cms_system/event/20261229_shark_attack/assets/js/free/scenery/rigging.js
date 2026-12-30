import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'


const cord=0xc79a5a,hemp=0xc19255,wood=0x854627,twine=0xbc8344
export function rigging(b){
  const {group,range,pick,grid,tube,beam,lathe,rod,loop,orb,post,hawser,froth,wash}=b
  function wicker(x,y,z,s,detail=1){
    group(x,y,z,0,s,()=>{
      const profile=(a,t,lift=.0)=>{
        const r=.806*(1-.73*t**2.58)+lift
        return [r*cos(a),1.13*t,r*sin(a)]
      }
      const n=detail?22:13,k=detail?11:6
      grid(17,7,(u,t)=>[profile(u*tau,t,-.083),0x55331b,M.mat,.72+.31*t,u,t,1],true)
      for(let i=0;i<n;i++){
        const a=tau*i/n
        tube(t=>[...profile(a,t),.029],8,4,i%2?hemp:twine,M.straw)
      }
      for(let i=0;i<=k;i++){
        const h=i/k
        tube(t=>[...profile(tau*t,h,.021*cos(t*PI*n+i*PI)),i===k||!i?.061:.019],n,4,i%3?cord:twine,M.straw)
      }
      if(detail)loop(0,1.21,0,.233,.036,hemp,M.straw,15)
    })
  }
  function launchNet(x,y,z,s,a){
    group(x,y,z,a,s,()=>{
      // A shore mounted lift net. The lever pivots on two pegs and springs
      // four crossed spar ends out from the raised central hub.
      const centre=[0,8.431,0],sectors=4
      const pivot=[-5.87,5.271,.031]
      rod([-8.21,4.006,0],[1.691,9.33,.0],.181,wood,M.elm,10,.109,true)
      for(const f of sides){
        rod([-5.87,.641,f*.782],[-5.87,5.536,f*.146],.19,wood,M.elm,8,.17)
        rod([-7.776,2.677,1.731*f],[-5.87,5.176,.073*f],.117,wood,M.elm,8)
        post(-5.87,4.937,.061*f,.27,.31,hemp,M.straw,7)
      }
      rod([-5.85,5.27,-.68],[-5.85,5.27,.68],.116,wood,M.elm,9,.116,true)
      for(let j=0;j<6;j++)loop(0,8.17+j*.091,.0,.29,.054,cord,M.straw,13)
      const edge=(a,h=0)=>[3.463*cos(a),4.026+h,3.463*sin(a)]
      const net=(j,u,v)=>{
        const a=tau*j/sectors+.123
        const [X,Y,Z]=lerp(edge(a),edge(a+PI*.5),u)
        const fall=.179*sin(u*PI)+.611
        const r=v**1.141
        return [r*X,1.579+2.447*v-fall*v*(1.-v)-.117*sin(u*PI)*v,r*Z]
      }
      for(let j=0;j<sectors;j++){
        const a=tau*j/sectors+.123
        const corner=edge(a)
        const D=lerp(centre,corner,1.126)
        rod(centre,D,.107,0x935827,M.elm,8,.063,true)
        rod(centre,lerp(centre,corner,-.211),.111,twine,M.wood,7,.091,true)
        rod(corner,edge(a+PI*.5),.099,wood,M.elm,9,.086,true)
        for(let i=0;i<4;i++)orb(...lerp(corner,D,.09+i*.113),.137,.127,.15,cord,M.straw,6,3)
        const n=23
        for(let k=0;k<=n;k++){
          tube(t=>[...net(j,k/n,t),k%6?.013:.026],12,4,k%6?0xf2d399:cord,M.straw)
          if(k!==0)tube(t=>[...net(j,t,k/n),.012],9,4,0xeac58c,M.straw)
        }
        hawser(centre,net(j,.5,1),.037,.041,8)
      }
      for(let i=0;i<23;i++){
        const A=[range(-.446,.446),.021,range(-.431,.431)]
        rod(A,[A[0]*.77,range(.26,1.614),A[2]*.71],.018,0xc4f6ff,M.foam,4,.009)
      }
      wash(t=>[cos(t*tau)*.73,sin(t*tau)*.66],47,1.034,.161)
      froth(.0,.061,.0,.59,.19,.56,27)
    })
  }
  function shrouds(A,B,width,n=11){
    for(const f of sides)hawser([A[0],A[1],A[2]+f*width],[B[0],B[1],B[2]+f*width],.058,.226,19,-.191)
    for(let i=0;i<=n;i++){
      const t=i/n
      const [x,y,z]=lerp(A,B,t)
      const X=x-.191*sin(t*PI),Y=y-.904*t*(1-t)
      rod([X,Y,z-width-.132],[X,Y,z+width+.132],.063,hemp,M.straw,8,.069,true)
      for(const f of sides)orb(X,Y,z+f*width,.082,.079,.11,cord,M.straw,6,4)
    }
  }
  function battenSail(x,y,z,w,h,angle,detail=1,dye=0){
    group(x,y,z,angle,1,()=>{
      const k=6, patch=dye?[0xb88957,0xe4b572,0xf1d899]:[0xb9976b,0xdec9a3,0xdac39a]
      const green=dye?[0xa26035,0x99432b,0xbb7042]:[0x087966,0x17715d,0x056258,0x006455]
      // Asymmetric curved luff, reefed mainsail and lengths of replaced hemp.
      const point=(u,v,sag=0)=>{
        const l=-w*(.221+.063*sin(v*PI)-.137*v**3.27)
        const r=w*(.844+.033*sin(v*PI)-.419*v**4.11)
        const flare=v**3.61
        return [mix(l,r,u),h*(v*.831+u*.108+.131*flare-.069*(1-u)*sin(v*PI)-.167*u*flare),.34*sin(PI*u)+.211*cos(v*PI)+sag]
      }
      const knots=[.831,.596,.783,.614,.726,.954]
      for(let i=0;i<k;i++){
        const ranged=[0,.29,knots[i],1]
        for(let j=0;j<3;j++){
          const c=j===2||j===1&&i===4?pick(patch):pick(green)
          const face=(u,v,lip=.0)=>{
            const a=mix(ranged[j],ranged[j+1],u),b=(v+i)/k
            const soft=sin(v*PI)*sin(a*PI)
            const f=point(a,b,.239*soft+.051*soft*sin(u*14.89+i*3.1)+lip)
            return [f,c,M.canvas,.91+.117*soft,a*w,b*h,soft]
          }
          grid(detail?7:4,detail?6:3,(u,v)=>face(u,v))
          if(detail&&j>0){
            tube(t=>[...face(.0,t,.047)[0],.017],9,4,cord,M.straw)
            for(let q=0;q<5;q++){
              const p=face(.0,q/5,.057)[0]
              rod([p[0]-.078,p[1],p[2]],[p[0]+.079,p[1]+.043,p[2]],.016,hemp,M.straw,4)
            }
          }
        }
      }
      for(let j=0;j<=k;j++){
        const t=j/k
        tube(r=>{
          const [X,Y,Z]=point(1.04*r-.02,t)
          return [X,Y,Z+.106,j===0?.112:.071]
        },19,8,0xb9793d,M.wood,true)
        if(detail)for(let f of [0,.29,.691,1]){
          const [X,Y,Z]=point(f,t)
          orb(X,Y,Z+.087,.091,.119,.131,cord,M.straw,7,5)
        }
      }
      for(let q of [0,1])tube(t=>[...point(q,t,.097),.069],23,6,0x714a27,M.elm)
      for(const u of [.04,.29,.794]){
        hawser([0,h*1.01,.24],point(u,.697,.169),.024,.116,11)
        hawser(point(u,.0,.173),[-.271,-2.7,.81],.027,.23,13)
      }
      post(0,-2.97,.413,.171,h+3.463,0x9c602b,M.elm,11,.109)
      for(let j=0;j<12;j++)loop(0,-1.46+(h+1.61)*j/11,.413,.176,.031,hemp,M.straw,9)
      orb(.0,h+.47,.413,.19,.261,.173,0xeb9d45,M.brass,9,6)
      if(detail)for(const f of sides)grid(29,3,(u,v)=>{
        const y=h+.167-u*.871+v*.27*(1-.671*u)+.167*sin(8.1*u+v*.21)+f*(.15+.271*u)
        return [[-u*(f<0?4.713:5.487),y,.419+.737*sin(8.7*u)*u],0xed2916,M.banner,.736+.39*v,u,f,.96]
      })
    })
  }
  return {...b,wicker,launchNet,shrouds,battenSail}
}
