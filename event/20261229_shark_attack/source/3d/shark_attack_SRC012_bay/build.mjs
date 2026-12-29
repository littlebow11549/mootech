// Calibrated to SRC011, in metres. Reference eye (0, 1.6, 16), 1300 px
// focal length. The flat waterline constrains the distances to the quays.
import {writeFileSync} from 'node:fs'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
const {sin,cos,PI,exp,sqrt,max,min,abs}=Math
const sat=x=>max(0,min(1,x))
function ramp(a,b,x){let f=sat((x-a)/(b-a));return f*f*(3-2*f)}
function line(stops,x){
  for(let i=1;i<stops.length;i++){
    const [u,h]=stops[i-1],[v,k]=stops[i]
    if(x<v)return h+(k-h)*sat((x-u)/(v-u))
  }
  return stops.at(-1)[1]
}
// Silhouettes and depths are independent of the texture. Foreground pieces
// have return faces extending behind their neighbours for the camera orbit.
function buildBay(){
  const batches=new Map()
  function surface(name,kind,n,m,fn){
    if(!batches.has(kind))batches.set(kind,{name,pos:[],uv:[],tone:[],index:[]})
    const {pos,uv,tone,index}=batches.get(kind),start=pos.length/3
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
      const [x,y,d,u=x,v=y,ao=1]=fn(i/n,j/m)
      pos.push((x-971)*d/1300,1.6+(550-y)*d/1300,16-d)
      uv.push(u/1942,v/809)
      const c=Math.round(255*ao);tone.push(c,c,c,255)
      if(i*j){
        const k=start+(n+1)*j+i,a=k-n-2
        index.push(a,k,a+1,a,k-1,k)
      }
    }
  }
  // Remote cloud dome, behind all opaque solids, including the open arch.
  surface('Clouds and distant islands',0,80,32,(u,v)=>{
    const x=-650+3242*u,y=-400+990*v
    const d=126/Math.hypot(1,(x-971)/1300,(550-y)/1300)
    return [x,y,d,x,y]
  })
  const crag=(x,y)=>.72*sin(.053*x+.013*y)+.45*cos(.083*y-.023*x)+.25*sin(.11*x+.16*y)
  // Left ridge and descending headland below the beacon.
  surface('Beacon headland',1,162,71,(u,v)=>{
    const x=892*u
    const top=line([[0,88],[105,25],[211,160],[335,144],[437,174],[544,243],[640,195],[709,240],[786,277],[837,389],[892,562]],x)
    const y=top+(609-top)*v
    let d=line([[0,40],[170,43],[379,47],[515,52],[580,50],[675,49],[750,50],[806,54],[893,68]],x)+crag(x,y)
    d+=ramp(375,230,y)*6+3*cos(.044*x+.18*sin(y*.1))*ramp(310,455,y)
    return [x,y,d]
  })
  // Tapered round tower with wraparound lantern, gallery and plinth.
  const profile=[[79,3],[89,17],[111,35],[119,37],[121,30],[148,32],[157,47],[166,51],[181,50],[187,39],[322,50],[334,78],[374,84]]
  surface('Lighthouse',2,60,74,(u,v)=>{
    const a=PI*(u-.5),y=79+295*v,r=line(profile,y)
    return [675+sin(a)*r,y,48.5-r*cos(a)*.036]
  })
  surface('Signal pennant',3,28,9,(u,v)=>[672+151*u,34+v*45,48.4+.39*sin(PI*u*3)])
  // Arch tunnel. Separate soffit and piers keep the centre physically open.
  const roof=[[1062,573],[1108,493],[1137,381],[1187,310],[1286,298],[1334,227],[1425,209],[1480,165],[1555,200],[1612,150],[1653,168],[1730,132],[1800,215],[1873,105],[1942,152]]
  const opening=[[1062,581],[1280,581],[1300,570],[1321,493],[1329,444],[1353,418],[1394,394],[1427,396],[1452,418],[1464,457],[1470,564],[1942,602]]
  function vault(x,y){
    const b=(x-1403)/92
    return 75+4*crag(x*.6,y*.55)+4*sin(x*.025)+8*ramp(1.14,.88,abs(b))*ramp(349,407,y)
  }
  surface('Arch and twin falls',4,164,65,(u,v)=>{
    const x=1062+880*u,a=line(roof,x)
    const edge=x<1321||x>1469?585:line(opening.slice(3),x)
    const y=a+v*(edge-a)
    return [x,y,vault(x,y)]
  })
  surface('Tunnel intrados',5,70,6,(u,v)=>{
    const a=PI*u,x=1394-76*cos(a),y=516-123*sin(a)
    const d=vault(x,y)+v*10
    return [x-9*v*cos(a),y-9*v*sin(a),d,x-9*cos(a),y-9*sin(a),1-.29*v]
  })
  for(const [left,right,top,bottom] of [[1197,1282,343,535],[1554,1682,222,465]]){
    surface('Waterfalls',6,21,34,(u,v)=>{
      const x=left+(right-left)*u+19*(1-v),y=top+(bottom-top)*v-12*u
      return [x,y,63.3-2.4*sqrt(v)+.12*sin(22*u)]
    })
  }
  surface('East terrace',7,122,55,(u,v)=>{
    const x=1354+u*588,y0=line([[1354,583],[1405,525],[1437,456],[1512,473],[1606,387],[1688,353],[1778,201],[1849,143],[1942,201]],x)
    const y=y0+(613-y0)*v
    return [x,y,54-16*u+5*cos(u*4)+crag(x,y)+3*(1-v)]
  })
  // Shoreline returns. The two piers reach towards the viewer at unequal angles.
  for(const k of [-1,1]){
    surface(k===-1?'West pier':'East pier',k===-1?8:9,112,43,(u,v)=>{
      const x=k===-1?705*u:1942-490*u
      const y0=k===-1?line([[0,412],[106,400],[224,419],[389,398],[459,468],[500,460],[550,494],[565,442],[632,457],[705,519]],x):
        line([[1452,545],[1516,482],[1604,436],[1689,486],[1777,437],[1887,426],[1942,445]],x)
      const y=y0+v*(645-47*u-y0)
      const front=23.9+18.6*u
      const d=front+3.7*ramp(566,529,y)+.4*cos(x*.116)
      return [x,y,d]
    })
    for(const [x,y,w,h] of (k<0?[[79,418,75,55],[203,444,68,42],[339,416,97,146],[476,470,54,92]]:[[1794,443,66,47],[1894,438,68,49],[1565,470,74,77]])){
      surface('Pavilions',10,24,12,(u,v)=>{
        const f=abs(2*u-1),px=x+(2*u-1)*w,py=y+f*h*.34+(1-.34*f)*v*h
        return [px,py,23.3+18.6*(k<0?px/705:(1942-px)/490)+1.48*f]
      })
    }
  }
  return batches
}
const asset={asset:{version:'2.0',generator:'Shark Rush • Sunshine Bay'},scene:0,scenes:[{name:'Sunshine Bay',nodes:[]}],
  nodes:[],meshes:[],materials:[],bufferViews:[],buffers:[],accessors:[]}
const chunks=[]
let bytes=0,triangles=0
function buffer(array,type,count,componentType,extra={}){
  const b=Buffer.from(array.buffer),bufferView=asset.bufferViews.length
  asset.bufferViews.push({buffer:0,byteOffset:bytes,byteLength:b.length})
  chunks.push(b);bytes+=b.length
  if(bytes%4){const pad=4-bytes%4;chunks.push(Buffer.alloc(pad));bytes+=pad}
  return asset.accessors.push({bufferView,type,count,componentType,...extra})-1
}
for(const [kind,{name,pos,uv,tone,index}] of buildBay()){
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setIndex(index);geom.computeVertexNormals();geom.computeBoundingBox()
  const n=pos.length/3,box=geom.boundingBox,id=asset.nodes.length
  const attributes={
    POSITION:buffer(geom.attributes.position.array,'VEC3',n,5126,{min:box.min.toArray(),max:box.max.toArray()}),
    NORMAL:buffer(geom.attributes.normal.array,'VEC3',n,5126),
    COLOR_0:buffer(new Uint8Array(tone),'VEC4',n,5121,{normalized:true}),
    TEXCOORD_0:buffer(new Float32Array(uv),'VEC2',n,5126)
  }
  const indices=buffer(geom.index.array,'SCALAR',index.length,n>65535?5125:5123)
  triangles+=index.length/3
  asset.scenes[0].nodes.push(id)
  asset.nodes.push({name,mesh:id,extras:{kind}})
  asset.meshes.push({name,primitives:[{attributes,indices,material:id}]})
  asset.materials.push({name,doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.77}})
}
asset.buffers.push({byteLength:bytes})
const json=Buffer.from(JSON.stringify(asset)),meta=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)])
const head=nums=>Buffer.from(new Uint32Array(nums).buffer)
const glb=Buffer.concat([head([0x46546c67,2,28+meta.length+bytes,meta.length,0x4e4f534a]),meta,head([bytes,0x004e4942]),...chunks])
writeFileSync(new URL('../../../assets/3d/models/shark_attack_3D003_sunshine-bay.glb',import.meta.url),glb)
console.log({triangles,bytes:glb.length})
