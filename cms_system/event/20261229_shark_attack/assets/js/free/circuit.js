import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {lapLength} from './race.mjs'
import {dice,smooth,tau} from './sea.js?v=sr09'
import {island} from './islands.js'
import {coastalMaterial} from './coastal-material.js'
import {weather} from './weather.js'

const {sin,cos}=Math
const radius=lapLength/tau
const tones=[[1,1,1],[.98,1.05,1.08],[1.19,.78,.65],[.64,.79,.98],[.5,.57,.99]]
const mist=[[.51,.84,1],[.44,.95,.97],[1,.54,.34],[.38,.51,.69],[.18,.19,.51]]
export function relativeArc(s,d){
  return ((s-d)%lapLength+1.5*lapLength)%lapLength-.5*lapLength
}

// The boat is the moving origin. Rotate the island chain into its tangent
// frame each tick, keeping water and animation coordinates close to zero.
export function makeCircuit(scene,coast,shared){
  const rand=dice(151),stations=[],kits=new Map()
  const surf=coastalMaterial(shared),sky=weather(scene,shared,dice(901))
  function station(distance,offset,type,scale=1){
    if(!kits.has(type))kits.set(type,island(type,279+kits.size*677))
    const mesh=new T.Mesh(kits.get(type),surf)
    mesh.name=type+' at '+distance
    scene.add(mesh)
    const spin=['atoll','bridge','fan','sail','wind','orbit'].includes(type)?0:rand()*tau
    stations.push({mesh,distance,offset,scale,spin,type})
  }
  // Large landmarks either straddle the lane or stay clear of the nearest
  // buoy. Stagger foreground islands so the opposite shore remains visible.
  for(const [s,x,id,k] of [
    [145,37,'palm'],[195,-28,'sail'],[245,62,'palm',1.55],[335,-40,'palm',1.35],
    [415,32,'sail',1.32],[468,-28,'palm',.86],[534,42,'palm'],[628,-46,'sail'],
    [687,28,'garden',.87],[733,-40,'garden',1.23],[776,27,'fan'],
    [820,0,'atoll'],[849,-29,'garden'],[891,52,'garden',1.36],[945,-46,'fan',1.18],
    [999,25,'garden',.82],[1060,-37,'garden',1.25],[1126,46,'fan',1.28],
    [1192,0,'atoll'],[1238,32,'garden',1.17],[1301,-54,'fan',1.43],
    [1378,38,'garden'],[1420,-38,'basalt',.77],
    [1450,63,'peak'],[1505,-32,'basalt'],[1576,30,'basalt',.87],
    [1621,-65,'peak',1.21],[1672,48,'basalt'],[1728,-29,'basalt',.88],
    [1790,61,'peak',1.15],[1865,-34,'basalt'],[1907,29,'basalt',.94],
    [1973,-63,'peak'],[2020,55,'basalt',1.4],[2094,27,'basalt',.75],
    [2146,-32,'cliffs',.77],[2190,53,'wind'],
    [2245,0,'bridge'],[2290,-38,'cliffs'],[2330,34,'wind'],
    [2400,55,'cliffs',1.42],[2450,-31,'wind'],[2501,29,'cliffs',.82],
    [2565,0,'bridge'],[2638,-38,'cliffs'],[2702,47,'wind',1.18],
    [2751,-43,'wind',.88],[2801,32,'cliffs'],[2870,-31,'spires',.84],
    [2930,39,'orbit'],[3000,-35,'spires'],[3055,31,'spires',.87],
    [3101,-46,'orbit'],[3168,47,'spires',1.29],[3210,-27,'spires',.81],
    [3280,31,'orbit',.93],[3355,-45,'spires'],[3401,57,'spires',1.43],
    [3458,-26,'spires',.79],[3515,34,'orbit'],[3559,-42,'spires',.93],
    [3602,47,'sail']
  ])station(s,x,id,k)
  for(let i=0;i<32;i++){
    const at=125+i*104
    station(at,(i%2?1:-1)*(112+rand()*51),'ridge',.91+rand()*.81)
  }
  return (g,wide,camera,time)=>{
    const d=g.distance%lapLength
    const k=g.zone,m=smooth(.76,1,g.sector-k),next=(k+1)%tones.length
    for(const [uniform,palette] of [[shared.tint,tones],[shared.haze,mist]]){
      const c=uniform.value.fromArray(palette[k]),target=palette[next]
      c.x+=(target[0]-c.x)*m;c.y+=(target[1]-c.y)*m;c.z+=(target[2]-c.z)*m
    }
    const weights=shared.climate.value.set(0,0,0,0)
    if(k)weights.setComponent(k-1,1-m)
    if(next)weights.setComponent(next-1,m)
    sky(time)
    for(const {mesh,distance,offset,scale,spin,type} of stations){
      const arc=relativeArc(distance,d)
      mesh.visible=arc>=-397&&arc<12
      if(!mesh.visible)continue
      const a=arc/radius
      // Pull large landmarks closer to the narrow camera's sightline, keeping
      // their world scale and the entire navigable channel unchanged.
      const adjust=wide?0:smooth(-89,-162,arc)*(type==='peak'?.36:.22)
      const lateral=offset*(1-adjust)
      mesh.position.set((radius+lateral)*cos(a)-radius,0,(radius+lateral)*sin(a))
      mesh.rotation.y=spin-a
      mesh.scale.setScalar(scale)
      mesh.scale.y*=Math.max(.001,smooth(-397,-319,arc))
    }
    const journey=relativeArc(d,0)
    coast.visible=journey>=-207&&journey<294
    if(coast.visible){
      coast.userData.visibility.value=smooth(-207,-145,journey)*(1-smooth(185,294,journey))
      const z=wide?13:-83
      coast.scale.setScalar(1.55)
      // Align the quay with the inbound channel, then ease into the turn
      // once the stern clears the docks. A fixed yaw offset clips palms on phones.
      const a=journey/radius*smooth(0,72,journey)
      coast.position.set(radius*(cos(a)-1)+z*sin(a),0,-radius*sin(journey/radius)+z*cos(a))
      coast.rotation.y=a
    }
    camera.rotateZ(.018*sin(tau*d/lapLength*5))
  }
}
