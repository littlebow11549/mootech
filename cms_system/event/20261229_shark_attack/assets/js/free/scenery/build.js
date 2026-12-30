import {vaporData} from './vapor.js?v=sr36'
import {effects} from './effects.js?v=sr36'
import {workshop} from './mesh.js?v=sr36'
import {masonry} from './stone.js?v=sr36'
import {foliage} from './flora.js?v=sr36'
import {carpentry} from './mole.js?v=sr36'
import {architecture} from './villa.js?v=sr36'
import {tidal} from './tidal.js?v=sr36'
import {sunlightCove} from './sun.js?v=sr36'
import {bakeShade} from './sunlight.js?v=sr36'

// Sunshine Island is on the startup path. Keep only shared tools and the
// opening coast there. supply() imports each later sculpt on the worker
// while the boat still has several hundred metres to travel to that port.
const scenes=[
  ()=>sunlightCove,
  ()=>import('./reef.js?v=sr36').then(m=>m.coralBay),
  ()=>import('./lava.js?v=sr36').then(m=>m.emberBay),
  ()=>import('./storm.js?v=sr36').then(m=>m.squallInlet),
  ()=>import('./starbay.js?v=sr36').then(m=>m.astrolabe),
  ()=>import('./icegate.js?v=sr36').then(m=>m.frostPass),
  ()=>import('./whalebay.js?v=sr36').then(m=>m.whalesound),
  ()=>import('./fjord.js?v=sr36').then(m=>m.pineInlet),
  ()=>import('./waterfalls.js?v=sr36').then(m=>m.mistValley),
  ()=>import('./shrine.js?v=sr36').then(m=>m.shrineInlet),
  ()=>import('./sakura.js?v=sr36').then(m=>m.blossomBay),
  ()=>import('./lantern.js?v=sr36').then(m=>m.lanternCanal),
  ()=>import('./junk.js?v=sr36').then(m=>m.jadeSails),
  ()=>import('./dragon.js?v=sr36').then(m=>m.pearlCave),
  ()=>import('./mills.js?v=sr36').then(m=>m.windmillCoast),
  ()=>import('./aegean.js?v=sr36').then(m=>m.blueDomeBay),
  ()=>import('./dunes.js?v=sr36').then(m=>m.sunlitDunes),
  ()=>import('./mesa.js?v=sr36').then(m=>m.redCanyon),
  ()=>import('./rail.js?v=sr36').then(m=>m.cactusCrossing),
  ()=>import('./regatta.js?v=sr36').then(m=>m.rainbowRegatta)
]
export async function buildScene(index){
  const draw=await scenes[index]()
  const b=tidal(architecture(carpentry(foliage(masonry(workshop(2717+index*7919))))))
  const {clouds,vent}=vaporData(b)
  draw({...effects(b),vent})
  const mesh=b.finish()
  return {...mesh,...bakeShade(mesh),clouds}
}
