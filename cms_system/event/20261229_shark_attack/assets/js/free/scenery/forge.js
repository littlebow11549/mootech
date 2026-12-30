import {fit} from './tessellation.js?v=sr28'
// The same builders run from the geometry worker, tests and the fallback
// path on browsers where module workers are blocked by the host.
import {cloudDensity} from './cumulus.js?v=sr28'
import {shadeNormals} from './normals.js?v=sr28'

export async function forge(key){
  if(key==='cloud')return cloudDensity()
  const {buildScene}=await import('./build.js?v=sr28')
  const source=buildScene(Number(key))
  const mesh=fit(source,[4.4,9.6,1.32][Number(key)]||2.31)
  mesh.normals=shadeNormals(mesh)
  return mesh
}
