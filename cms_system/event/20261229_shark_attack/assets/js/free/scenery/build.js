import {vaporData} from './vapor.js?v=sr30'
import {effects} from './effects.js?v=sr30'
import {workshop} from './mesh.js?v=sr30'
import {masonry} from './stone.js?v=sr30'
import {foliage} from './flora.js?v=sr30'
import {carpentry} from './mole.js?v=sr30'
import {architecture} from './villa.js?v=sr30'
import {tidal} from './tidal.js?v=sr30'
import {sunlightCove} from './sun.js?v=sr30'
import {bakeShade} from './sunlight.js?v=sr30'

import {coralBay} from './reef.js?v=sr30'

import {emberBay} from './lava.js?v=sr30'

import {squallInlet} from './storm.js?v=sr30'

import {astrolabe} from './starbay.js?v=sr30'

import {frostPass} from './icegate.js?v=sr30'

import {whalesound} from './whalebay.js?v=sr30'

import {pineInlet} from './fjord.js?v=sr30'

const scenes=[sunlightCove,coralBay,emberBay,squallInlet,astrolabe,frostPass,whalesound,pineInlet]
export function buildScene(index){
  const b=tidal(architecture(carpentry(foliage(masonry(workshop(2717+index*7919))))))
  const {clouds,vent}=vaporData(b)
  scenes[index]({...effects(b),vent})
  const mesh=b.finish()
  return {...mesh,...bakeShade(mesh),clouds}
}
