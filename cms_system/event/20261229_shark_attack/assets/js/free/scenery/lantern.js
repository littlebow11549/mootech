import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

import {halls} from './eaves.js?v=sr35'
import {niwaki} from './niwaki.js?v=sr35'
import {lanterns} from './lanterns.js?v=sr35'
import {guild} from './guild.js?v=sr35'
import {sampan} from './sampan.js?v=sr35'
import {watergate} from './watergate.js?v=sr35'
import {karsts} from './karst.js?v=sr35'
import {escarpment} from './glacial.js?v=sr35'

// Streets follow two very different waterlines. At the left a narrow
// bridge spans a tributary, the right quay has stairs for the boatmen.
export function lanternCanal(raw){
  const b=karsts(watergate(guild(lanterns(niwaki(halls(escarpment(raw)))))))
  const {pick,range,group,post,beam,block,paper,merchant,quay,viaduct,landing,
    vase,pad,string,afloat,bollard,hawser,halo,roof,needle,needles,wash,froth,spur,blades}=b
  const boat=sampan(b)
  const basalt=[0x393a44,0x504037,0x3b3843]
  function ledge(x,z,h,r=1.67){
    spur(x,-1.13,z,r,h+1.13,r*1.03,.24,.273,0,.06,11,basalt,M.ironstone)
  }
  // Cantilevered gallery of the busiest shop, with framed gables behind.
  merchant(-13.13,2.893,-2.147,.953,1.517,5,2,1,2)
  merchant(-15.13,2.67,-18.41,1.071,1.713,4,3,1,1)
  merchant(-23.71,5.13,-35.17,1.131,1.026,4,2,0,3)
  merchant(-23.74,4.31,-54.37,1.113,1.357,4,2,0,4)
  quay(-13.71,-21.17,28.076,2.48,-1)
  viaduct(-12.583,-.164,-34.11,4.511,.096)
  for(let j=0;j<22;j++){
    const t=j/21
    const x=-10.24-.087*j+1.14*sin(t*11.14),z=5.76-37.17*t
    const h=j<3?range(1.71,3.41):range(.03,.874)
    ledge(x,z,h,range(.916,1.73))
    if(j%7===1)blades(x,h-.11,z,1.06,1.53,27,[0x859236,0x446432,0x587d43])
  }
  wash(t=>[-8.821-.93*t+.631*sin(t*9.13),5.73-34.11*t],111,1.474,.321)
  froth(-8.961,.073,4.03,.796,.313,1.93,61)
  // Bankside shopfronts and steps are lit independently.
  quay(14.031,-18.41,32.61,2.73)
  quay(14.996,-46.71,27.3,2.73)
  landing(11.31,-.147,1.633,-.481,10,5.417)
  for(let j=0;j<3;j++)vase(13.17+j*.099,2.91,-5.47+j*1.181,.836+j*.191,j===2)
  merchant(17.71,2.934,-3.771,.947,-1.696,5,2,1,1)
  merchant(17.61,2.91,-19.21,.911,-1.53,5,2,0,3)
  merchant(19.431,2.937,-35.47,1.071,-1.337,4,3,0,2)
  merchant(22.61,4.11,-52.31,1.041,-1.461,4,2,0,4)
  bollard(8.731,-1.21,.023,2.81,.267)
  bollard(10.31,-1.41,-1.296,2.783,.211)
  boat(9.751,.047,-7.86,.993,.27,1)
  hawser([10.956,1.39,-3.293],[8.731,1.17,.023],.043,.477,21,.156)
  wash(t=>[12.33+.617*cos(11.47*t),-2.731-39.41*t],104,1.161,.211)

  // Lanterns run along two catenaries at different depths.
  string([-10.441,13.791,-7.71],[13.917,15.47,-10.67],4.126,9,.642,2,.673)
  string([-13.731,10.424,-28.13],[14.61,14.871,-19.171],2.671,7,.511,3,-.197)
  string([-15.491,11.571,-45.34],[15.836,14.661,-39.67],4.281,9,.471,1,.621)
  afloat(4.311,25.31,-75.31,37.71,18.671,67)

  // A trading street winding around each ridge. Small houses are built as
  // independent structures, so the pitch and silhouettes change on passing.
  for(const side of sides){
    for(let i=0;i<22;i++){
      const t=i/21
      const X=side*(15.167+6.51*sin(t*4.371+.31)+t*14.877)
      const Z=-58.81-5.331*i
      const s=range(.64,1.173)
      const Y=1.33+2.431*sin(t*4.13+.17)**2
      ledge(X,Z,Y,3.641)
      group(X,Y-.137,Z,-side*PI*.409+.231*cos(t*17.3),s,()=>{
        const layers=i%5===2?3:i%3===1?1:2
        for(let j=0;j<layers;j++){
          const y=j*2.893
          block(0,y+1.291,0,5.116,2.934,4.311,0x5e392a,M.elm)
          for(let k=0;k<5;k++){
            const X=-1.861+.91*k
            block(X,y+1.33,2.177,.61,1.11,.071,k===2?0xffae3e:0xbf631e,M.plaster)
            post(X-.443,y+.26,2.331,.071,2.47,0x673322,M.elm,5)
          }
          for(const f of sides)block(f*2.591,y+1.33,0,.073,.741,2.641,0xff9244,M.plaster)
          block(0,y+2.961,0,6.311,.771,5.87,0x1b2b43,M.kawara,.687)
          for(const f of sides)beam([f*1.83,y+2.671,2.913],[f*3.29,y+3.17,2.914],.139,.16,0x65331c,M.elm)
          if(j===0){
            paper(0,2.073,2.77,.287,.487,0xff7b16,0)
            halo(0,1.431,2.81,3.171,1.317,0xff9424,.41)
          }
        }
      })
    }
  }
  for(const [x,z,h,r,d] of [[38.71,-69.91,23.37,11.93,7.36],[-36.31,-97.31,22.81,9.41,7.33],
    [31.91,-120.41,24.31,8.14,10.61],[43.91,-104.71,41.36,9.61,11.91],[-49.16,-135.11,37.61,14.71,9.21]]){
    needle(x,z,h,r,d,-1.71,0,true)
  }
  group(35.21,20.431,-86.71,-.321,1.23,()=>{
    for(let j=0;j<3;j++){
      block(0,1+j*2.53,0,5.21-j*.571,2.311,4.116,0xbe6727,M.plaster)
      for(const f of sides)post(f*(2.63-j*.27),2.53*j,2.136,.23,2.31,0x63301a,M.elm,6)
      roof(0,2.173+2.53*j,0,8.771-j*.69,7.91-j*.661,2.21,0,.17)
    }
  })
  needle(-22.11,-169.71,25.13,9.41,9.71,-2.631,0,true)
  needle(14.61,-159.211,31.661,8.14,14.611,3.171,0,true)
  needles(true)
}
