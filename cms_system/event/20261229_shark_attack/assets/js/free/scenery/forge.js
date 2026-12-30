import {M} from './mesh.js?v=sr36'
import {fit} from './tessellation.js?v=sr36'
// The same builders run from the geometry worker, tests and the fallback
// path on browsers where module workers are blocked by the host.
import {cloudDensity} from './cumulus.js?v=sr28'
import {shadeNormals} from './normals.js?v=sr28'

export async function forge(key){
  if(key==='cloud')return cloudDensity()
  const {buildScene}=await import('./build.js?v=sr36')
  const source=await buildScene(Number(key))
  const mesh=fit(source,[4.4,9.6,1.32,2.36,5.7,2.31,2.31,8.42,14.47,4.23,4.18,9.31,4.21,3.57,3.67,4.61,4.15,3.51,3.81,1.21][Number(key)]||2.31)
  mesh.normals=shadeNormals(mesh)
  const c=mesh.colors,f=mesh.faces,spill=[]
  let at=0
  for(let i=0;i<f.length;i+=3){
    const k=c[f[i]*4+3]
    if(k===M.glow||k===M.beam||k===M.twinkle){
      spill.push(f[i],f[i+1],f[i+2])
    }else{
      f[at++]=f[i];f[at++]=f[i+1];f[at++]=f[i+2]
    }
  }
  if(spill.length){
    mesh.glare=new f.constructor(spill)
    mesh.faces=f.subarray(0,at)
  }
  return mesh
}
