import {vaporData} from './vapor.js?v=sr28'
import {effects} from './effects.js?v=sr28'
import {workshop} from './mesh.js?v=sr28'
import {masonry} from './stone.js?v=sr28'
import {foliage} from './flora.js?v=sr28'
import {carpentry} from './mole.js?v=sr28'
import {architecture} from './villa.js?v=sr28'
import {tidal} from './tidal.js?v=sr28'
import {sunlightCove} from './sun.js?v=sr28'
import {bakeShade} from './sunlight.js?v=sr28'

import {coralBay} from './reef.js?v=sr28'

import {emberBay} from './lava.js?v=sr28'

const scenes=[sunlightCove,coralBay,emberBay]
export function buildScene(index){
  const b=tidal(architecture(carpentry(foliage(masonry(workshop(2717+index*7919))))))
  const {clouds,vent}=vaporData(b)
  scenes[index]({...effects(b),vent})
  const mesh=b.finish()
  return {...mesh,...bakeShade(mesh),clouds}
}
