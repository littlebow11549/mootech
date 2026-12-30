// A sector spans 30 seconds at cruising speed. The order also defines the
// weather crossfade and the port that follows a complete circuit.
// id, silhouette, local shoreline, vista, far relief, weather, width in m.
const presets=[
  ['sun',     'beacon', 'palm',  'sail',  'ridge',   'trade',   39],
  ['reef',    'fan',    'garden','atoll', 'lagoon',  'reef',    34],
  ['volcano', 'peak',   'basalt','crater','caldera', 'ash',     65],
  ['storm',   'bridge', 'wind',  'cliffs','ridge',   'thunder',  0],
  ['stars',   'orbit',  'spires','crystal','lunar',  'night',   36],
  ['ice',     'icegate','floe',  'berg',  'glacier', 'snow',     0],
  ['whale',   'flukes', 'berg',  'floe',  'glacier', 'aurora',  32],
  ['fjord',   'lodge',  'pine',  'berg',  'alps',    'frost',   37],
  ['falls',   'cascade','pine',  'pillar','alps',    'mist',    48],
  ['shrine',  'torii',  'bonsai','lamp',  'karst',   'sunrise',  0],
  ['sakura',  'pagoda', 'blossom','torii','karst',   'petals',  35],
  ['lantern', 'canal',  'lamp',  'junk',  'karst',   'lanterns',36],
  ['junk',    'fleet',  'junk',  'bamboo','karst',   'shower',  34],
  ['dragon',  'dragons','pillar','bamboo','karst',   'jade',     0],
  ['mills',   'mill',   'sail',  'wind',  'lagoon',  'gusts',   33],
  ['aegean',  'domes',  'palm',  'sail',  'limestone','noon',   42],
  ['dunes',   'pyramid','oasis', 'obelisk','desert', 'dust',    54],
  ['mesa',    'window', 'butte', 'cactus','desert',  'heat',     0],
  ['rail',    'trestle','cactus','butte', 'desert',  'dusk',     0],
  ['ruins',   'forum',  'column','garden','limestone','haze',   39],
  ['temple',  'ziggurat','palm', 'idol',  'jungle',  'monsoon', 46],
  ['pirate',  'galleon','palm',  'fort',  'jungle',  'squall',  38],
  ['skull',   'skull',  'fort',  'pillar','caldera', 'eclipse', 40],
  ['foundry', 'boiler', 'crane', 'basalt','ridge',   'smoke',   39],
  ['docks',   'cargo',  'crane', 'depot', 'skyline', 'drizzle', 44],
  ['city',    'neon',   'tower', 'depot', 'skyline', 'neonRain',42],
  ['wheel',   'ferris', 'kiosk', 'lamp',  'skyline', 'festive', 36],
  ['balloon', 'flotilla','globe','pine',  'alps',    'dawn',    38],
  ['prism',   'prism',  'crystal','spires','lunar',   'sunshower',0],
  ['regatta', 'finish', 'sail',  'palm',  'lagoon',  'rainbow',  0]
]
// Keep the original artwork and mesh preset numbers stable. Playable
// indices are contiguous, so the finish follows the trestle directly.
export const route=presets.map(([id,landmark,shore,accent,horizon,weather,offset],preset)=>
  ({id,landmark,shore,accent,horizon,weather,offset,preset}))
  .filter(port=>port.preset<19||port.id==='regatta')
  .map((port,index)=>Object.freeze({...port,index}))
export const zones=route.map(s=>s.id)
export const sectorLength=750
export const lapLength=sectorLength*zones.length
// Centreline at a given local depth. Use the physical radius for mountain
// clearance as well as the camera. A shorter circuit turns more tightly.
export function centreAt(z){
  const r=lapLength/(2*Math.PI)
  return Math.sqrt(Math.max(0,r*r-z*z))-r
}
// The focal survey is in the first few seconds of each crossing.
export const detailedCount=route.length
export const focusAt=(i,wide=false)=>i*sectorLength+(i===0?0:i<detailedCount?93:wide?251:309)
export function relativeArc(s,d){
  return ((s-d)%lapLength+1.5*lapLength)%lapLength-.5*lapLength
}
