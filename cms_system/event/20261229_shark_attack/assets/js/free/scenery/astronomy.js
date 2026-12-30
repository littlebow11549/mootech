import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'

const cream=0xefce9e,pearl=0xf7ddae,onyx=0x27344c,old=0x79502d,teal=0x097687,gold=0xec9948
export function astronomy(b){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {portWindow,arch,halo,beacon}=b
  function column(x,y,z,w,h,dye=cream){
    const row=[[1,0],[1,.033],[.871,.041],[.9,.054],[.621,.079],[.664,.12],[.56,.711],
      [.49,.879],[.644,.91],[.89,.932],[.74,.949],[1,.961],[1,.99]]
    lathe(x,y,z,row.map(([r,Y])=>[r*w,Y*h]),dye,M.ivory,13)
    for(const h0 of [.063,.913,.945])loop(x,y+h*h0,z,.811*w,.116*w,gold,M.orbit,15)
    for(let j=0;j<6;j++){
      const a=tau*j/6
      post(x+.536*w*cos(a),y+.116*h,z+.536*w*sin(a),.064*w,.756*h,pearl,M.ivory,5)
    }
  }
  function hall(x,y,z,size,instrument=false){
    group(x,y,z,0,size,()=>{
      const r=6.79
      const tower=(i,R=r)=>[R*cos(i*tau/14),R*sin(i*tau/14)]
      lathe(0,0,0,[[6.62,0],[6.63,17.93],[0,17.93]],instrument?0xb49778:0xb69886,M.ivory,14,PI/14)
      const cornice=[[6.97,0],[7.31,.57],[7.11,1.56],[6.78,1.91],[6.68,2.03],
        [6.62,12.56],[6.94,12.74],[7.18,13.14],[7.19,13.86],[7.48,14.21],
        [7.53,14.73],[7.81,14.92],[7.74,15.41],[6.89,15.51],[6.87,18.1],[7.42,18.31],[7.43,18.73],[0,18.74]]
      lathe(0,0,0,cornice,cream,M.ivory,44)
      for(const [h,R] of [[1.44,7.16],[13.17,7.17],[13.71,7.18],[14.23,7.46],[15.28,7.72],[18.31,7.41],[18.72,7.44]]){
        loop(0,h,0,R,.132,h>15.3?gold:pearl,h>15.3?M.orbit:M.ivory,48)
      }
      for(let j=0;j<14;j++){
        const [X,Z]=tower(j,6.91),a=tau*j/14
        group(X,0,Z,PI*.5-a,1,()=>{
          portWindow(0,2.13,.011,1.79,9.87,old)
          arch(0,11.09,.17,1.04,1.21,.36,.239,pearl,14)
          for(const side of sides){
            block(side*1.08,6.64,.198,.16,8.92,.232,cream,M.ivory)
            rod([0,10.26,.231],[.738*side,11.41,.231],.048,old,M.brass,6)
          }
          for(const h of [2.27,12.61])block(0,h,.26,2.43,.134,.431,pearl,M.ivory)
          halo(0,5.83,.34,2.27,8.73,0xff8133,.36)
          portWindow(-.681,15.49,.102,1.19,2.41,old)
          portWindow(.681,15.49,.102,1.19,2.41,old)
          for(const i of [-1,0,1])block(i*.883,13.56,.31,.47,.39,.53,pearl,M.ivory)
          for(let k=-1;k<=1;k+=2)loop(k*.724,14.49,.612,.241,.041,gold,M.orbit,9,0)
        })
        const [P,Q]=tower(j+.5,7.053)
        column(P,.38,Q,.732,12.93)
        column(P,15.12,Q,.328,3.31)
      }
      // The dome is built from separate curved glass gores. Bronze glazing
      // bars and circular rails are separate sweeps along the curved surface.
      const shell=(a,u,lift=0)=>{
        const h=u*PI*.5,R=(7.39+lift)*cos(h)
        return [R*cos(a),18.74+(6.11+lift)*sin(h),R*sin(a)]
      }
      for(let j=0;j<26;j++){
        const a=tau*j/26
        const opening=instrument&&(j>=2&&j<8)
        if(!opening)grid(6,14,(u,v)=>[shell(a+u*tau/26,v),instrument?0x475270:teal,M.lens,.72+.21*v+.21*sin(u*PI),u,v,instrument?1:0])
        if(!opening||j===2)tube(t=>[...shell(a,t,.068),.077],19,6,old,M.orbit)
      }
      for(const u of [.04,.29,.61,.86]){
        const a=instrument?8/26:0,len=instrument?20/26:1
        tube(t=>[...shell(tau*(a+len*t),u,.07),.104],71,7,gold,M.orbit)
      }
      lathe(0,24.71,0,[[1.33,0],[1.42,.236],[.77,.441],[.62,.73],[.4,.93],[.22,1.29],
        [.115,2.44],[.28,2.62],[.041,3.14],[0,3.4]],gold,M.orbit,21)
      for(const y of [25.56,26.39,27.18])orb(0,y,0,.27,.37,.271,gold,M.orbit)
      if(instrument){
        // Domestic telescope looks through a genuine aperture in the cupola.
        b.telescope(3.41,5.51,4.42,-.56,3.99,.46)
        return
      }
      // A glazed reading gallery winds around the tower. The treads are
      // individually level. A double rail follows their helical outer edge.
      group(-3.67,.16,.71,0,1,()=>{
      const helix=(t,r,h=0)=>{
        const a=.96+t*tau*.97
        return [r*cos(a),.41+12.31*t+h,r*sin(a)]
      }
      grid(139,3,(u,v)=>[helix(u,8.94,-.94*v),v>.67?cream:pearl,M.ivory])
      for(const h of [-.96,-.73,.16,1.46,1.69]){
        const upper=h>0
        tube(t=>[...helix(t,8.94,h),upper?.093:.127],137,6,upper?gold:cream,upper?M.orbit:M.ivory)
      }
      for(let i=0;i<97;i++){
        const u=i/97
        const A=helix(u,6.94),B=helix(u,8.98)
        beam(A,B,.718,.212,cream,M.ivory,[0,1,0])
        const P=helix(u,8.97,.13),Q=helix(u,8.97,1.58)
        rod(P,Q,i%8===0?.134:.046,old,M.orbit,6)
        if(i%6===0)orb(...Q,.122,.15,.121,gold,M.orbit,6,4)
        if(i%2===0)tube(t=>[...helix(u+.009*cos(t*tau),8.98,.931+.51*sin(t*tau)),.042],
          14,4,gold,M.orbit)
      }
      })
    })
  }
  function viaduct(x,y,z,s,w,n,a){
    group(x,y,z,a,s,()=>{
      const d=w/n
      block(0,3.96,-2.73,w,8.26,3.33,0x7d675c,M.ivory)
      for(let i=0;i<n;i++){
        const X=-w*.5+d*(i+.5)
        portWindow(X,.18,-.84,d*.66,7.13,0x92522a)
        arch(X,5.23,0,d*.404,2.32,1.03,.475,cream,18)
        for(const j of sides)column(X+j*d*.48,.29,0,.49,5.03)
        for(let j=0;j<7;j++){
          const u=j*PI/6
          block(X+d*.43*cos(u),5.23+2.54*sin(u),.59,.213,.53,.31,pearl,M.ivory)
        }
        block(X,7.94,0,d+.06,.69,1.5,pearl,M.ivory)
        block(X,8.47,0,d+.06,.39,1.83,cream,M.ivory)
        for(const h of [8.99,9.73])block(X,h,.56,d+.07,.107,.197,gold,M.orbit)
        for(let j=0;j<9;j++)post(X-d*.48+j*d*.111,8.51,.53,.047,1.28,old,M.orbit,5)
        if(i%2===0)beacon(X,8.63,.51,1.09)
        else b.cascadeGarden(X,8.61,.94,d*.918,3.59,[0xf5014d,0xff3378,0xd2075a],5)
      }
    })
  }
  return {...b,hall,viaduct,column}
}
