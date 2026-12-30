import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {lapLength,sectorLength,route,relativeArc} from './course.mjs?v=sr16'
import {dice,smooth,tau} from './sea.js?v=sr16'
import {island} from './islands.js?v=sr16'
import {coastalMaterial} from './coastal-material.js?v=sr16'
import {weather} from './weather.js?v=sr16'
import {blendWeather} from './climates.js?v=sr16'

export {relativeArc}
const {sin,cos}=Math
const radius=lapLength/tau
// The camera looks astern. A station crosses the viewpoint once, then recedes
// towards the horizon. No floating markers or backdrop planes line the course.
export function makeCircuit(scene,coast,shared){
  const rand=dice(151),stations=[],kits=new Map(),pool=[]
  const surf=coastalMaterial(shared),sky=weather(scene,shared,dice(901))
  function station(distance,offset,type,scale=1,spin=0,layer="shore"){
    stations.push({distance,offset,type,scale,spin,layer})
  }
  for(const area of route){
    const {index:i,offset,landmark,accent,shore,horizon}=area
    const start=i*sectorLength,sign=i%2?-1:1
    station(start+180,sign*offset,landmark,1,0,'sight')
    // A single finish line leaves the view into Sunshine Bay unobstructed.
    if(!offset&&landmark!=='finish')station(start+543,0,landmark,.86,0,'sight')
    else if(offset&&i!==0)station(start+506,-sign*offset,landmark,.82,0,'sight')
    if(i&&landmark!=='finish'){
      // Paired coves pass the outside of each turn. Keep the landmark side
      // clear of the nearest trees, rocks and vessels.
      station(start+249,-sign*46,shore,.91,.48)
      station(start+574,sign*54,accent,.84,-.55)
    }
    for(let j=0;j<9;j++){
      const side=(j===2||j%2)?-sign:sign
      const along=32+j*80+rand()*19
      if(!i&&j<2)continue
      if((j===2||j===6)&&!offset)continue
      const type=j%3===1?accent:shore
      // The largest arch and ship accents need a wider berth.
      const berth=['torii','junk','atoll','fort','pillar','sail'].includes(type)?32:23
      const scale=(.67+.37*rand())*(j===2||j===6?.78:1)
      station(start+along,side*(berth+rand()*14),type,scale,(rand()-.5)*.74)
      if(j%3===0)station(start+along+35,-side*(53+rand()*15),shore,1.08+.36*rand(),(rand()-.5)*1.36)
    }
    for(let j=0;j<7;j++)station(start+12+j*108,(j%2?1:-1)*(108+rand()*38),horizon,.9+rand()*.84,rand()*tau,'far')
  }
  function build(kind){
    let kit=kits.get(kind)
    if(!kit){
      // Stable seed even if the user enters via Preview or a saved Bonus run.
      const seed=Array.from(kind).reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)|0,279)
      kit=island(kind,seed);kits.set(kind,kit)
    }
    return kit
  }
  function draw(g,wide,camera,time){
    const d=((g.distance%lapLength)+lapLength)%lapLength
    const sector=d/sectorLength,index=Math.floor(sector)
    const area=route[index],next=route[(index+1)%route.length]
    blendWeather(shared,area.weather,next.weather,smooth(.76,1,sector-index))
    sky(time)
    let count=0,warm=null
    const halfWidth=Math.tan(camera.fov*Math.PI/360)*camera.aspect
    const narrow=wide?0:1-smooth(.23,.59,halfWidth)
    for(const {distance,offset,type,scale,spin,layer} of stations){
      const arc=relativeArc(distance,d)
      if(arc>=18&&arc<167&&!kits.has(type))warm=type
      if(arc< -407||arc>=18)continue
      const geo=build(type)
      let mesh=pool[count++]
      if(!mesh){
        mesh=new T.Mesh(geo,surf);pool.push(mesh);scene.add(mesh)
        mesh.matrixAutoUpdate=false
      }
      mesh.visible=true
      if(mesh.geometry!==geo)mesh.geometry=geo
      mesh.name=type
      const a=arc/radius
      // On a phone the horizontal field can be only 23 degrees. Bring the
      // receding sights into that cone without putting land in the boat lane.
      // The far mountains stay farther from the route than the local shore.
      const inset=narrow*smooth(-9,-114,arc)
      const center=layer==='sight'?Math.sign(offset)*Math.min(Math.abs(offset),14.5):
        offset*(layer==='far'?.91:.68)
      const lateral=offset+(center-offset)*inset
      mesh.position.set((radius+lateral)*cos(a)-radius,0,(radius+lateral)*sin(a))
      mesh.rotation.y=spin-a
      mesh.scale.setScalar(scale)
      mesh.scale.y*=Math.max(.001,smooth(-407,-321,arc))
      mesh.updateMatrix()
    }
    for(let j=count;j<pool.length;j++)pool[j].visible=false
    // Build at most one upcoming silhouette per frame before it is visible.
    if(warm)build(warm)
    const journey=relativeArc(d,0)
    coast.visible=journey>=-207&&journey<294
    if(coast.visible){
      coast.userData.visibility.value=smooth(-207,-145,journey)*(1-smooth(185,294,journey))
      const z=wide?13:-83
      coast.scale.setScalar(1.55)
      const a=journey/radius*smooth(0,72,journey)
      coast.position.set(radius*(cos(a)-1)+z*sin(a),0,-radius*sin(journey/radius)+z*cos(a))
      coast.rotation.y=a
    }
    camera.rotateZ(.015*sin(tau*d/lapLength*9))
  }
  return draw
}
