import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr34'


const scarlet=0xb72b1d,oxblood=0x8e1a16,cedar=0x6b3924,teak=0x994a2e
export function barque(b){
  const {grid,tube,group,post,block,beam,lathe,rod,loop,orb,range,pick,hawser,shrouds,wicker,battenSail,wash,paper,roof}=b
  // Stations along a flat-bottomed river junk, starting at the transom.
  return (x,y,z,scale,angle,detail=1,ochre=0)=>{
    group(x,y,z,angle,scale,()=>{
      const point=(t,v,f,stand=.0)=>{
        const r=2*t-1,bow=max(.0,r),stern=max(.0,-r)
        const top=2.89+1.524*stern**3.27+2.14*bow**3.4
        const w=(3.76-3.46*bow**2.814-1.317*stern**4.07)*(.49+.466*sqrt(v))
        return [f*(w+stand),mix(-1.76,top,v)+(.71+v)*.689*bow**3.471,
          (t-.5)*27.91+(v-.56)*(1.37*bow**2-.769*stern**2)]
      }
      const n=detail?55:34
      const low=[0x632516,0x80291d,0x631e18],hue=[0x342c29,0x4b3331,0x3a3030,0x493e39]
      for(let f of sides){
        for(let i=0;i<13;i++){
          const c=i===12?teak:i<6?pick(low):pick(hue)
          grid(n,3,(t,v)=>[point(t,(v+i)/13,f,.039*sin(PI*v)),c,M.planks,.836+.17*v,27.3*t,v,i])
        }
        for(let h of [.33,.547,.731,.94,1]){
          tube(t=>[...point(t,h,f,.04),h===1?.134:.087],n,7,h===1?oxblood:0x281d1b,M.elm)
        }
        tube(t=>[...point(t,.982,f,.11),.051],n,6,0xd58f49,M.brass)
        for(let i=0;i<21;i++){
          const t=i/20,[X,Y,Z]=point(t,1,f)
          post(X,Y-.141,Z,.093,1.096,cedar,M.elm,7,.084)
          if(i>16||i<=2)orb(X,Y+.952,Z,.153,.127,.15,0xfab558,M.brass,7,4)
          if(detail)for(const a of [.611,.816,.911])orb(...point(t,a,f,.039),.051,.058,.051,0xc29165,M.metal,5,3)
        }
        for(const y of [.476,.931])tube(t=>{
          const [X,Y,Z]=point(t,1,f)
          return [X,Y+y,Z,.096]
        },57,7,y>.51?scarlet:0x8e4521,M.elm)
        if(detail){
          // White scalloped 'eyes' on either bow, set into raised vermilion rims.
          const badge=(u,v,l=.0)=>{
            const t=.851+.115*u
            return point(t,.81+.076*u+.18*(v-.5)*sin(u*PI)**.671,f,l)
          }
          grid(19,7,(u,v)=>[badge(u,v,.13),0xffe5b6,M.ivory,.94])
          for(let a of [0,1])tube(t=>[...badge(t,a,.219),.039],19,5,oxblood,M.lacquer)
          const [X,Y,Z]=badge(.648,.51,.197)
          orb(X,Y,Z,.29,.369,.41,0x11232b,M.black,14,8)
          orb(X+f*.227,Y+.146,Z+.147,.117,.111,.097,0xf1eaac,M.ivory,9,6)
        }
      }
      for(const s of [0,1])grid(8,7,(u,v)=>[point(s,v,2*u-1),s?oxblood:cedar,M.elm,.8+.21*v])
      grid(n,19,(t,u)=>[point(t,.993,2*u-1),0xad7849,M.planks,1,t*23.91,u*18])
      // Curled cutwater, bronze fillet and carved scroll head.
      const scroll=(t,f=0)=>{
        const a=t*PI*2.71,r=.824-.69*t
        return [.387*f,6.897-r*cos(a),14.371+r*sin(a)]
      }
      rod([.0,-.31,11.87],[0,6.969,14.531],.301,scarlet,M.lacquer,12,.476)
      for(let f of sides){
        tube(t=>[...scroll(t,f),.152],41,9,scarlet,M.lacquer,true)
        rod([f*.321,.041,12.28],[f*.33,6.41,14.677],.073,0xf0a34b,M.brass)
      }
      tube(t=>[...scroll(t),.29,.419],47,12,scarlet,M.lacquer,true)
      for(const h of [2.411,4.291,5.947])loop(.0,h,11.973+h*.364,.41,.054,0xefad62,M.brass,14)
      // Painted stern castle with an open-ridge canopy.
      group(.0,3.27,-8.961,.0,.93,()=>{
        block(0,1.39,0,5.716,3.421,5.41,cedar,M.elm)
        for(let f of sides)for(let i=0;i<6;i++){
          const T=(i-2.5)*.891
          block(2.89*f,1.664,T,.141,1.527,.63,i===2?0xf3a657:0x362621,i===2?M.plaster:M.elm)
          post(3.014*f,-.31,T-.411,.101,3.91,teak,M.elm,7)
          for(let h of [.939,1.511,2.431])block(3.016*f,h,T,.064,.067,.917,0x9e5e33,M.elm)
        }
        roof(0,2.941,0,7.61,6.81,1.573,0,.146,ochre?0x876344:0x2c4546)
        for(const f of sides)paper(2.721*f,2.648,3.261,.244,.641,0xfc5424,0)
      })
      for(const j of [-1,1]){
        const X=j<0?-.173:0,Z=j<0?-7.176:5.413
        const w=j<0?10.33:13.33,h=j<0?8.271:9.837
        const y=j<0?6.64:6.491
        battenSail(X,y,Z,w,h,j<0?.33:.321,detail&&j===1,ochre)
        for(const f of sides){
          hawser([X,y+h-.216,Z+.327],[2.933*f,3.141,Z+f*3.21],.044,.18,21,-.163)
          hawser([X,y+h-.217,Z+.327],[2.443*f,3.311,Z-f*3.71],.041,.241,23,.111)
        }
      }
      for(let i=0;i<6;i++){
        const [X,Y,Z]=point(.496+i*.049,1,-1)
        wicker(X+1.186,Y-.017,Z,.739+.201*sin(2.47*i),detail)
      }
      if(detail){
        shrouds([-3.591,4.376,5.311],[-4.361,-.151,5.97],.479,12)
        for(let i=0;i<3;i++){
          const t=.146+i*.071
          const [X,Y,Z]=point(t,.816,-1,.473)
          group(X,Y,Z,PI*.5,1,()=>{
            for(let q=0;q<6;q++){
              loop(.0,.0,-.23+q*.087,.697+.027*q,.093,0xad9068,M.straw,24,0,1.361)
            }
            rod([0,.831,0],[0,1.941,-.421],.105,0xe3b772,M.rope)
          })
        }
        for(const t of [.406,.691,.77])hawser(point(t,1,-1,.073),point(t+.119,1,-1,.071),.073,1.671,29,-.761)
      }
      for(const f of sides)wash(t=>{
        const [X,Y,Z]=point(.041+.917*t,.321,f,.11)
        return [X,Z]
      },61,1.381,.243)
    })
  }
}
