import {route} from './course.mjs?v=sr36'
import {artisan} from './artisan.js?v=sr28'
import {buildReach} from './shoreline.js?v=sr36'
import {inlets} from './inlets.js?v=sr28'
import {orient} from './orient.js?v=sr20'
import {classics} from './classics.js?v=sr20'
import {legends} from './legends.js?v=sr20'
import {carnival} from './carnival.js?v=sr20'
import {craft} from './craft.js?v=sr20'
import {nature} from './headlands.js?v=sr20'
import {tropics} from './tropics.js?v=sr28'

// Signed offset of the main landmark, its uniform scale, the companion shore
// and the longitudinal shift for the strongest parallax. Zero spans the channel.
const plans=[
  [-36,.88,39,0],[-36,1.07,32,4],[52,1.17,-48,-10],[0,1,-38,-12],[34,1.14,-40,0],
  [0,1.04,-34,-10],[35,1.36,-34,-2],[-35,1.23,37,-4],[36,1,-34,-7],[0,1.18,43,1],
  [41,1,-43,-7],[-46,1.09,38,-4],[37,1.17,-39,0],[0,1.09,-41,-6],[36,1.04,-43,0],
  [-46,1.15,43,-4],[45,.98,-39,-14],[-40,1.06,40,-5],[0,1.11,-46,-4],[-39,1.22,45,0],
  [44,1,-45,-6],[-39,1.11,38,-8],[45,1,-44,-6],[-41,.99,40,-17],[42,1.02,-41,-9],
  [-39,.96,40,-12],[36,1,-39,-11],[-38,1.06,44,-7],[0,1.02,-41,-15],[0,1.13,-46,-14]
]
export function district(i,bank,b,part=-1){
  const tools=artisan(nature(craft(b)))
  if(part>=0)return buildReach(i,part,tools)
  i=route[i].preset
  if(i<5)tropics(i,bank,tools)
  else if(i<10)inlets(i,bank,tools)
  else if(i<15)orient(i,bank,tools)
  else if(i<20)classics(i,bank,tools)
  else if(i<25)legends(i,bank,tools)
  else if(i<30)carnival(i,bank,tools)
}
export function arrange(area,start,station){
  const {index:i,landmark}=area
  const [x,scale,bank,shift]=plans[area.preset]
  const sign=bank<0?-1:1
  // Frame one large landmark and one closer working waterfront. A silhouette
  // crosses once, then recedes. Houses never occupy the clear navigation lane.
  station(start+180+shift,x,landmark,scale,0,'sight',i)
  station(start+(i===5?189:202),bank,'bank-'+i,1.11,-sign*.16,'bank',i)
  for(let part=0;part<6;part++)station(start+125*(part+.5),0,'reach-'+part,1,0,'reach',i)
  // The return side of the harbour is seen from a different bearing.
  if(landmark!=='finish')station(start+474,-sign*35,'bank-'+i,.89,sign*.78,'bank',i)
}
