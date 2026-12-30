import {inlets} from './inlets.js?v=sr20'
import {orient} from './orient.js?v=sr20'
import {classics} from './classics.js?v=sr20'
import {legends} from './legends.js?v=sr20'
import {carnival} from './carnival.js?v=sr20'
import {craft} from './craft.js?v=sr20'
import {nature} from './headlands.js?v=sr20'
import {tropics} from './tropics.js?v=sr20'

// Signed offset of the main landmark, its uniform scale, the companion shore
// and the longitudinal shift for the strongest parallax. Zero spans the channel.
const plans=[
  [-36,.88,39,0],[-40,1.03,39,3],[56,1.03,-52,-18],[0,.94,-48,-7],[39,1.07,-43,0],
  [0,1.14,-39,-6],[37,1.39,-39,2],[-40,1.13,40,2],[38,.95,-46,-8],[0,1.18,43,1],
  [41,1,-43,-7],[-46,1.09,38,-4],[37,1.17,-39,0],[0,1.09,-41,-6],[36,1.04,-43,0],
  [-46,1.15,43,-4],[45,.98,-39,-14],[-40,1.06,40,-5],[0,1.11,-46,-4],[-39,1.22,45,0],
  [44,1,-45,-6],[-39,1.11,38,-8],[45,1,-44,-6],[-41,.99,40,-17],[42,1.02,-41,-9],
  [-39,.96,40,-12],[36,1,-39,-11],[-38,1.06,44,-7],[0,1.02,-41,-15],[0,1.13,-46,-14]
]
export function district(i,bank,b){
  const tools=nature(craft(b))
  if(i<5)tropics(i,bank,tools)
  else if(i<10)inlets(i,bank,tools)
  else if(i<15)orient(i,bank,tools)
  else if(i<20)classics(i,bank,tools)
  else if(i<25)legends(i,bank,tools)
  else if(i<30)carnival(i,bank,tools)
}
export function arrange(area,start,station,rand){
  const {index:i,landmark,shore,accent,horizon}=area
  const [x,scale,bank,shift]=plans[i]
  const sign=bank<0?-1:1
  // Frame one large landmark and one closer working waterfront. A silhouette
  // crosses once, then recedes. Houses never occupy the clear navigation lane.
  station(start+180+shift,x,landmark,scale,0,'sight',i)
  station(start+(i===5?189:202),bank,'bank-'+i,1.11,-sign*.16,'bank',i)
  if(!i){
    // Coloured marina at the start line, clear of 3D003's central lighthouse.
    station(start-40,-38,'bank-0',1.16,.21,'bank',0)
  }
  for(let j=0;j<7;j++){
    if(!i&&j<2)continue
    const side=(j%2?-1:1)*sign
    const along=32+j*98+14*rand()
    const edge=j===2||j===1
    const type=j%3===0?accent:shore
    const berth=edge?61:28+16*rand()
    station(start+along,side*berth,type,(edge?.66:.92)*(.81+.41*rand()),.69*(rand()-.5),'shore')
    if(j>=3&&j%2===0)station(start+along+37,-side*(51+rand()*11),shore,1.21,(rand()-.5)*1.15)
  }
  // A second inlet around the next bend, rotated to expose the end elevations.
  if(landmark!=='finish'){
    station(start+474,-sign*35,'bank-'+i,.89,sign*.78,'bank',i)
    station(start+539,sign*31,accent,.92,-sign*.48,'shore')
    if(!x&&i!==9)station(start+593,0,landmark,.94,0,'sight',i)
  }
  for(let j=0;j<7;j++){
    station(start+9+j*107,(j%2?1:-1)*(123+rand()*45),horizon,.9+rand()*.59,rand()*Math.PI*2,'far')
  }
}
