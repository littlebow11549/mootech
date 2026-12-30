import {M} from './mesh.js?v=sr36'

// Consolidate subpixel details on each physical component, independently
// for each paint. Work in model units and leave rigged or moving seams alone.
const bins=new Float32Array(256)
for(const m of [M.rock,M.black,M.wood,M.stucco,M.tile,M.paint,M.metal,M.window,M.ceramic,
  M.brass,M.fabric,M.rope,M.leaf,M.flower,M.polyp,M.nacre,M.shell,M.sand,M.ivory])bins[m]=1
bins[M.rock]=.81;bins[M.wood]=.61;bins[M.paint]=.48;bins[M.metal]=.74
bins[M.leaf]=1.15;bins[M.shell]=.78;bins[M.nacre]=.62
bins[M.fern]=.41;bins[M.floret]=.34;bins[M.moss]=.62
bins[M.lacquer]=.51;bins[M.kawara]=.32;bins[M.pineBark]=.69
bins[M.needles]=.93;bins[M.blossom]=.67;bins[M.straw]=.31;bins[M.footing]=.38
bins[M.elm]=.451;bins[M.lattice]=.27;bins[M.ricePaper]=.28;bins[M.ironstone]=.61
bins[M.clapboard]=.51;bins[M.carpet]=.81;bins[M.tulip]=.41;bins[M.course]=0
bins[M.royal]=.29;bins[M.lapis]=.17;bins[M.dune]=.77
bins[M.celadon]=.45;bins[M.ormolu]=.39;bins[M.bamboo]=.38;bins[M.planks]=.53
bins[M.sienna]=.417;bins[M.butte]=.291;bins[M.corroded]=.31;bins[M.gilt]=.29
bins[M.snow]=.71;bins[M.ice]=.43
function collapse(mesh,distance){
  const {positions:p,colors:c,faces:f}=mesh
  const remap=new Uint32Array(p.length/3),reached=new Map()
  let at=0
  const out=new Uint32Array(f.length)
  for(let i=0;i<remap.length;i++){
    const j=i*3,k=c[i*4+3]
    if(!bins[k]){remap[i]=i;continue}
    const D=Math.max(10,16-p[j+2])
    const r=Math.floor(Math.log2(D)*2)
    const inv=1024/(Math.pow(2,r*.5)*distance*bins[k])
    const x=Math.round(p[j]*inv),y=Math.round(p[j+1]*inv),z=Math.round(p[j+2]*inv)
    const hash=(((k*32+r)*8192+x)*8192+y)*8192+z
    const id=reached.get(hash)
    if(id!==undefined)remap[i]=id
    else{reached.set(hash,i);remap[i]=i}
  }
  for(let i=0;i<f.length;i+=3){
    const a=remap[f[i]],b=remap[f[i+1]],d=remap[f[i+2]]
    if(a===b||a===d||b===d)continue
    out[at++]=a;out[at++]=b;out[at++]=d
  }
  return out.subarray(0,at)
}
export function fit(mesh,spacing){
  const {positions:p,colors:c,params:a}=mesh
  const reduced=collapse(mesh,spacing)
  const active=new Uint32Array(c.length/4)
  let count=0
  for(let i=0;i<reduced.length;i++)if(!active[reduced[i]])active[reduced[i]]=++count
  const faces=count<65536?new Uint16Array(reduced.length):new Uint32Array(reduced.length)
  const positions=new Float32Array(3*count),colors=new Uint8Array(4*count),params=new Float32Array(3*count)
  for(let j=0;j<active.length;j++){
    const id=active[j]-1
    if(id<0)continue
    for(let l=0;l<3;l++){
      positions[3*id+l]=p[3*j+l]
      params[3*id+l]=a[3*j+l]
    }
    for(let l=0;l<4;l++)colors[4*id+l]=c[4*j+l]
  }
  for(let i=0;i<faces.length;i++)faces[i]=active[reduced[i]]-1
  return {...mesh,positions,colors,params,faces}
}
