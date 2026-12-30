import {vaporData} from './vapor.js?v=sr35'
import {effects} from './effects.js?v=sr35'
import {workshop} from './mesh.js?v=sr35'
import {masonry} from './stone.js?v=sr35'
import {foliage} from './flora.js?v=sr35'
import {carpentry} from './mole.js?v=sr35'
import {architecture} from './villa.js?v=sr35'
import {tidal} from './tidal.js?v=sr35'
import {sunlightCove} from './sun.js?v=sr35'
import {bakeShade} from './sunlight.js?v=sr35'

// Sunshine Island is on the startup path. Keep only shared tools and the
// opening coast there. supply() imports each later sculpt on the worker
// while the boat still has several hundred metres to travel to that port.
const scenes=[
  ()=>sunlightCove,
  ()=>import('./reef.js?v=sr35').then(m=>m.coralBay),
  ()=>import('./lava.js?v=sr35').then(m=>m.emberBay),
  ()=>import('./storm.js?v=sr35').then(m=>m.squallInlet),
  ()=>import('./starbay.js?v=sr35').then(m=>m.astrolabe),
  ()=>import('./icegate.js?v=sr35').then(m=>m.frostPass),
  ()=>import('./whalebay.js?v=sr35').then(m=>m.whalesound),
  ()=>import('./fjord.js?v=sr35').then(m=>m.pineInlet),
  ()=>import('./waterfalls.js?v=sr35').then(m=>m.mistValley),
  ()=>import('./shrine.js?v=sr35').then(m=>m.shrineInlet),
  ()=>import('./sakura.js?v=sr35').then(m=>m.blossomBay),
  ()=>import('./lantern.js?v=sr35').then(m=>m.lanternCanal),
  ()=>import('./junk.js?v=sr35').then(m=>m.jadeSails),
  ()=>import('./dragon.js?v=sr35').then(m=>m.pearlCave),
  ()=>import('./mills.js?v=sr35').then(m=>m.windmillCoast),
  ()=>import('./aegean.js?v=sr35').then(m=>m.blueDomeBay),
  ()=>import('./dunes.js?v=sr35').then(m=>m.sunlitDunes)
]
export async function buildScene(index){
  const draw=await scenes[index]()
  const b=tidal(architecture(carpentry(foliage(masonry(workshop(2717+index*7919))))))
  const {clouds,vent}=vaporData(b)
  draw({...effects(b),vent})
  const mesh=b.finish()
  return {...mesh,...bakeShade(mesh),clouds}
}
