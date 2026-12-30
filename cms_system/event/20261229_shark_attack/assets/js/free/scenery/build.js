import {vaporData} from './vapor.js?v=sr29'
import {effects} from './effects.js?v=sr29'
import {workshop} from './mesh.js?v=sr29'
import {masonry} from './stone.js?v=sr29'
import {foliage} from './flora.js?v=sr29'
import {carpentry} from './mole.js?v=sr29'
import {architecture} from './villa.js?v=sr29'
import {tidal} from './tidal.js?v=sr29'
import {sunlightCove} from './sun.js?v=sr29'
import {bakeShade} from './sunlight.js?v=sr29'

import {coralBay} from './reef.js?v=sr29'

import {emberBay} from './lava.js?v=sr29'

import {squallInlet} from './storm.js?v=sr29'

import {astrolabe} from './starbay.js?v=sr29'

import {frostPass} from './icegate.js?v=sr29'

const scenes=[sunlightCove,coralBay,emberBay,squallInlet,astrolabe,frostPass]
export function buildScene(index){
  const b=tidal(architecture(carpentry(foliage(masonry(workshop(2717+index*7919))))))
  const {clouds,vent}=vaporData(b)
  scenes[index]({...effects(b),vent})
  const mesh=b.finish()
  return {...mesh,...bakeShade(mesh),clouds}
}
