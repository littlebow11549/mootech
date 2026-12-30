import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {lapLength,sectorLength,route,relativeArc} from './course.mjs?v=sr34'
import {dice,smooth,tau} from './sea.js?v=sr34'
import {distantShore} from './hinterland.js?v=sr34'
import {arrange} from './districts.js?v=sr34'
import {island} from './islands.js?v=sr34'
import {coastalMaterial} from './coastal-material.js?v=sr28'
import {weather} from './weather.js?v=sr34'
import {authored} from './scenery/navigation.js?v=sr34'
import {blendWeather} from './climates.js?v=sr34'

export {relativeArc}
const {sin,cos}=Math
const radius=lapLength/tau
// The camera looks astern. A station crosses the viewpoint once, then recedes
// towards the horizon. No floating markers or backdrop planes line the course.
export function makeCircuit(scene,coast,shared,revised=false){
  const rand=dice(151),stations=[],kits=new Map(),pool=[]
  const mountains=revised?distantShore(scene,shared):null
  const surf=coastalMaterial(shared),sky=weather(scene,shared,dice(901))
  function station(distance,offset,type,scale=1,spin=0,layer="shore",area=-1){
    if(coast.userData.detailed&&area>=0&&area<authored&&layer!=='reach')return
    if(revised&&type==='atoll'){offset=0;spin=0;scale=Math.max(.97,scale)}
    if(revised&&type==='torii'&&offset){offset=Math.sign(offset)*Math.max(49,Math.abs(offset));scale=Math.min(.91,scale)}
    stations.push({distance,offset,type,scale,spin,layer,area})
  }
  for(const area of route){
    const {index:i,offset,landmark,accent,shore,horizon}=area
    const start=i*sectorLength,sign=i%2?-1:1
    if(revised&&i<30){arrange(area,start,station,rand);continue}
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
  const cacheKey=(kind,area)=>area<0?kind:kind+'@'+area
  function build(kind,area=-1){
    const key=cacheKey(kind,area)
    let kit=kits.get(key)
    if(!kit){
      // Stable seed even if the user enters via Preview or a saved Bonus run.
      const seed=Array.from(kind).reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)|0,279)
      kit=island(kind,seed+(kind.startsWith('reach-')?area*1373:0),area);kits.set(key,kit)
      if(revised)kit.userData.last=0
    }
    return kit
  }
  function draw(g,wide,camera,time){
    const d=((g.distance%lapLength)+lapLength)%lapLength
    const sector=d/sectorLength,index=Math.floor(sector)
    const area=route[index],next=route[(index+1)%route.length]
    const blend=smooth(.76,1,sector-index)
    blendWeather(shared,area.weather,next.weather,blend)
    mountains?.(area,next,blend,d/lapLength)
    sky(time)
    const journey=relativeArc(d,0)
    let count=0,warm=null
    const halfWidth=Math.tan(camera.fov*Math.PI/360)*camera.aspect
    const bayWeight=coast.userData.update?.(d,halfWidth)||0
    const narrow=wide?0:1-smooth(.23,.59,halfWidth)
    for(const {distance,offset,type,scale,spin,layer,area} of stations){
      const arc=relativeArc(distance,d)
      const reach=layer==='reach',near=reach?89:18,far=reach?-465:-407
      if(arc>=near&&arc<near+(revised?111:149)&&!kits.has(cacheKey(type,area)))warm=[type,area]
      if(arc<far||arc>=near)continue
      if(bayWeight>=1)continue
      const geo=build(type,area)
      if(revised)geo.userData.last=time
      let mesh=pool[count++]
      if(!mesh){
        mesh=new T.Mesh(geo,surf);pool.push(mesh);scene.add(mesh)
        mesh.matrixAutoUpdate=false
      }
      mesh.visible=true
      if(revised&&layer!=='far')mesh.layers.enable(5);else mesh.layers.disable(5)
      if(mesh.geometry!==geo)mesh.geometry=geo
      mesh.name=type
      const a=arc/radius
      // On a phone the horizontal field can be only 23 degrees. Bring the
      // receding sights into that cone without putting land in the boat lane.
      // The far mountains stay farther from the route than the local shore.
      const narrowLens=revised?1-smooth(.22,.64,halfWidth):narrow
      const inset=narrowLens*smooth(-9,-114,arc)
      const center=layer==='sight'?Math.sign(offset)*Math.min(Math.abs(offset),14.5):
        offset*(layer==='far'?.91:.68)
      const framed=revised&&area>=0&&!reach
      const frameEdge=layer==='bank'?18.4:16.8
      const target=framed?Math.sign(offset)*frameEdge:center
      const lateral=offset+(target-offset)*inset
      mesh.position.set((radius+lateral)*cos(a)-radius,0,(radius+lateral)*sin(a))
      mesh.rotation.y=spin-a
      mesh.scale.setScalar(scale)
      if(reach)mesh.scale.x=1-.51*narrowLens
      if(framed){
        const zoom=(1-smooth(.22,.62,halfWidth))*smooth(-12,-104,arc)
        const relief=layer==='bank'?.53:offset===0?.33:.42
        mesh.scale.x*=1-relief*zoom
        mesh.scale.z*=1-.28*zoom
      }
      if(!reach)mesh.scale.y*=Math.max(.001,smooth(far,-321,arc))
      mesh.scale.y*=1-bayWeight
      mesh.updateMatrix()
    }
    for(let j=count;j<pool.length;j++)pool[j].visible=false
    // Build at most one upcoming silhouette per frame before it is visible.
    if(warm){
      const geo=build(...warm)
      if(revised)geo.userData.last=time
    }
    if(revised&&kits.size>22){
      for(const [key,geo] of kits){
        if(kits.size<=20)break
        if(time-geo.userData.last<4.8)continue
        // Keep pool slots reusable without retaining GPU and CPU copies of every sea.
        for(const item of pool)if(!item.visible&&item.geometry===geo)item.geometry=pool[0].geometry
        geo.dispose();kits.delete(key)
      }
    }
    if(!coast.userData.detailed){
      coast.visible=journey>=-207&&journey<294
      if(coast.visible){
        coast.userData.visibility.value=smooth(-207,-145,journey)*(1-smooth(185,294,journey))
        const z=wide?13:-83
        coast.scale.setScalar(1.55)
        const a=journey/radius*smooth(0,72,journey)
        coast.position.set(radius*(cos(a)-1)+z*sin(a),0,-radius*sin(journey/radius)+z*cos(a))
        coast.rotation.y=a
      }
    }
    camera.rotateZ(.015*sin(tau*d/lapLength*9))
  }
  return draw
}
