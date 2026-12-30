import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {loadBay} from '../free/bay.js?v=sr23'
import {makeWater,dice,smooth} from '../free/sea.js?v=sr30'
import {weather} from '../free/weather.js?v=sr30'
import {blendWeather} from '../free/climates.js?v=sr30'
import {island} from '../free/islands.js?v=sr30'
import {coastalMaterial} from '../free/coastal-material.js?v=sr28'

function frameInlet(island){
  // Bring the high cascade into the gap between the fin and the top-right
  // control. Keep the palms, arch, splash pools and rocks together.
  for(const node of island.children){
    if(node.name==='Cumulus'){
      node.scale.x=1.4
      node.position.y=-9
    }
    if(['Gulls','Cumulus','Horizon'].includes(node.name))continue
    const p=node.geometry.getAttribute('position')
    for(let i=0;i<p.count;i++){
      const z=p.getZ(i),x=p.getX(i)
      if(z<-61 && x>0){
        p.setXYZ(i,x+3.9,p.getY(i)*(1.54-.014*Math.max(0,x-16)),z)
      }else if(x<0)p.setX(i,x+.95)
    }
  }
}

// Continue the two wharves towards the landscape edges. The quay is a set
// of separate solids on either side of the channel, with a common material.
function outerQuay(T,coast,island,sign,z,offset,angle){
  const group=new T.Group()
  for(const node of island.children){
    if(!['Palms','Wharves','Breakwater','Boathouses','Headlands'].includes(node.name))continue
    const g=node.geometry, pos=g.attributes.position, indices=g.index.array
    const parts=[]
    for(let j=0;j<indices.length;j+=3){
      const a=indices[j]
      if(sign*pos.getX(a)>0 && pos.getZ(a)>-61)parts.push(a,indices[j+1],indices[j+2])
    }
    const piece=new T.BufferGeometry()
    for(const name in g.attributes)piece.setAttribute(name,g.attributes[name])
    piece.setIndex(parts)
    const m=new T.Mesh(piece,node.material)
    m.renderOrder=node.renderOrder
    group.add(m)
  }
  group.rotation.y=angle
  group.position.set(sign*offset,0,z)
  coast.add(group)
}


// Foreground flanks are independent from the background. Keep a cascade on
// either side and vary the entire harbour beyond it, including the skyline.
const places=[
  ['trade'],['sunrise','torii','pagoda'],['snow','lodge','pine'],
  ['festive','ferris','kiosk'],['sunshower','domes','mill'],
  ['lanterns','canal','junk'],['aurora','flukes','berg'],
  ['petals','pagoda','blossom'],['rainbow','flotilla','beacon']
]
export function nextHarbor(last,random=Math.random){
  if(last<0||last>=places.length)return Math.floor(random()*places.length)
  return (last+1+Math.floor(random()*(places.length-1)))%places.length
}
export async function shore(loader,canvas){
  const surface=new T.Scene(),water=makeWater(surface),uniforms=water.uniforms
  const bay=(await loadBay(loader))(surface,uniforms)
  frameInlet(bay)
  const banks=new T.Group()
  for(const s of [-1,1])outerQuay(T,banks,bay,s,12.15,25,.02)
  surface.add(banks)
  const air=weather(surface,uniforms,dice(882))
  const material=coastalMaterial(uniforms)
  const shapes=new Map()
  function build(name){
    if(!shapes.has(name))shapes.set(name,island(name,101+name.charCodeAt(0)))
    return shapes.get(name)
  }
  let last=-1
  try{last=Number(sessionStorage.getItem('shark.harbour')??'-1')}catch{}
  let current=nextHarbor(Number.isInteger(last)?last:-1),next=current,switched=0,shown=-1
  const lens=new T.PerspectiveCamera(49,1100/320,.1,2400)
  lens.position.set(0,4,7);lens.lookAt(0,1,-50)
  const hidden=new T.Object3D()
  hidden.position.set(300,20,300)
  const banksides=[-1,1].map(s=>{
    const falls=new T.Mesh(build('cascade'),material)
    falls.position.set(s*25,-1,-40)
    falls.rotation.y=-s*.44;falls.scale.setScalar(.56)
    const port=new T.Mesh(build('palm'),material)
    const ridge=new T.Mesh(build('ridge'),material)
    ridge.position.set(s*54,-2,-127)
    const flank=new T.Mesh(build('palm'),material)
    flank.position.set(s*29,-.6,-18)
    flank.rotation.y=-.29*s
    surface.add(port,ridge,flank,falls)
    return {s,falls,port,ridge,flank}
  })
  function swap(id){
    if(shown===id)return
    shown=id
    try{sessionStorage.setItem('shark.harbour',String(id))}catch{}
    const [key,left,right]=places[id]
    canvas.dataset.harbor=key
    bay.visible=!left
    for(const {s,port,flank,falls} of banksides){
      port.visible=flank.visible=!!left
      falls.visible=true
      if(!left)continue
      port.geometry=build(s<0?left:right)
      port.position.set(s*(left==='torii'?23:15),.02,s===1?-43:-50)
      port.scale.setScalar((left==='torii'&&s<0)?.49:.69)
      port.rotation.y=s*-.19
      flank.geometry=build(id===2||id===6?'pine':id===7?'blossom':id===3?'lamp':'palm')
      flank.scale.setScalar(.82)
    }
  }
  const gulls=bay.getObjectByName('Gulls')
  const flag=bay.getObjectByName('Beacon').geometry.attributes.position,tail=[]
  for(let i=0;i<flag.count;i++){
    const x=flag.getX(i)+10.4,y=flag.getY(i)
    if(x>.08&&y>20)tail.push([i,x,y,flag.getZ(i)])
  }
  return (renderer,seconds,width)=>{
    const span=seconds-switched
    if(span>=18&&next===current)next=nextHarbor(current)
    const amount=smooth(18,21,span)
    const fade=1-Math.sin(Math.PI*amount)**6
    if(amount===1){current=next;switched=seconds}
    swap(amount<.5?current:next)
    banks.visible=bay.visible&&width>521
    blendWeather(uniforms,places[current][0],places[next][0],amount)
    air(seconds)
    for(const {s,port,falls,flank} of banksides){
      const near=Math.max(15,Math.min(27,width*.066))
      falls.position.x=near*s
      falls.scale.setScalar(bay.visible?.42:.53)
      port.position.y=-24*(1-fade)
      flank.position.y=-12*(1-fade)
    }
    bay.userData.visibility.value=fade
    const t=seconds*.7854
    if(bay.visible){
      for(const [i,x,y,z] of tail){
        const wind=x*.067*Math.sin(1.64*x-5*t)
        flag.setY(i,y+wind);flag.setZ(i,z+.77*wind)
      }
      flag.needsUpdate=true
      gulls.position.set(3.95*Math.sin(t),.93*Math.cos(2*t),.8*Math.cos(t))
    }
    lens.setViewOffset(1100,320,(1100-width)/2,0,width,352)
    water.update(.38+seconds*.59,lens,hidden,hidden,0,0,canvas)
    renderer.render(surface,lens)
  }
}
