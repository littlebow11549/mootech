// Use the solid model from the course. Both crops use the same perspective.
// The still includes extra sky and coast beyond the 2.2:1 landscape view.
import {loadBay} from '../../../assets/js/free/bay.js'
import {makeWater} from '../../../assets/js/free/sea.js'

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

// Use one periodic clock for the geometry, light and falling water. Local
// uniforms keep the rushing water independent of the much slower swell.
function breeze(coast,island){
  const flag=island.getObjectByName('Beacon').geometry.attributes.position
  const cloth=[]
  for(let i=0;i<flag.count;i++){
    const x=flag.getX(i)+10.4,y=flag.getY(i)
    if(x>.08 && y>20)cloth.push([i,x,y,flag.getZ(i)])
  }
  const falls=island.getObjectByName('Cascades').material
  const flow={value:0}
  falls.uniforms={...falls.uniforms,t:flow}
  const birds=island.getObjectByName('Gulls')
  const swell=coast.children.find(m=>m.geometry?.type==='PlaneGeometry' && !m.material.transparent)
  const phase={value:0}
  if(swell){
    const sea=swell.material
    sea.uniforms={...sea.uniforms,phase}
    sea.vertexShader='uniform float phase;\n'+sea.vertexShader.replace(
      'P.y=(.084', 'a+=5.*phase;b+=3.*phase;c+=7.*phase;P.y=(.084')
  }
  return a=>{
    phase.value=a.phase
    flow.value=.38+a.phase*5/(2*Math.PI*.64)
    for(const [i,x,y,z] of cloth){
      const wind=x*.067*Math.sin(1.64*x-5*a.phase)
      flag.setY(i,y+wind)
      flag.setZ(i,z+.77*wind)
    }
    flag.needsUpdate=true
    birds.position.set(3.95*Math.sin(a.phase),.93*Math.cos(2*a.phase),.8*Math.cos(a.phase))
  }
}

export async function harbor(T,renderer,loader){
  const coast=new T.Scene()
  const water=makeWater(coast)
  const island=(await loadBay(loader))(coast,water.uniforms)
  frameInlet(island)
  outerQuay(T,coast,island,-1,12.3,24,.03)
  outerQuay(T,coast,island,1,12.1,26,.0)
  const breezeAt=breeze(coast,island)
  const lens=new T.PerspectiveCamera(49,1100/320,.1,2400)
  lens.position.set(0,4,7)
  lens.lookAt(0,1,-50)
  const distant=new T.Object3D()
  distant.position.set(300,20,300)
  const gl=renderer.domElement
  water.update(.38,lens,distant,distant,0,0,gl)
  water.uniforms.tint.value.set(1,1,1)
  water.uniforms.haze.value.set(.51,.84,1)
  water.uniforms.climate.value.set(0,0,0,0)
  const sky=coast.children.find(o=>o.geometry?.type==='SphereGeometry').material
  sky.fragmentShader=sky.fragmentShader.replace('a)),cloud);','a)),.53*cloud);')
  function expose(c,a,width,height,top,scale){
    lens.setViewOffset(1100,320,(1100-width)/2,-top,width,height)
    water.uniforms.resolution.value.set(gl.width,352*scale)
    breezeAt(a)
    renderer.render(coast,lens)
    c.save()
    // Clear under the soft edge, so the optical blur never accumulates
    // pixels from the previous pose along the border of the master.
    c.fillStyle='#1373dd'
    c.fillRect(0,0,width,height)
    c.filter='blur('+(.48*scale)+'px)'
    c.drawImage(gl,0,0,width,height)
    c.restore()
  }
  const plate=document.createElement('canvas')
  plate.width=3600;plate.height=1120
  renderer.setSize(3600,1184,false)
  const c=plate.getContext('2d',{alpha:false})
  c.scale(2,2)
  expose(c,{phase:0},1800,592,240,2)
  return {
    plate,
    draw(c,a,scale){expose(c,a,560,352,0,scale)}
  }
}
