import {atmosphere,skyKeys} from './atmosphere.js?v=sr36'
// Reflected light, haze, zenith, reef/heat/rain/night, snow/petals/dust/wind,
// rainbow, aurora, lightning and mist. Adjacent keys blend over 180 metres.
const palettes={
  trade:    [0xffffff,0x92dafe,0x086ae0,[0,0,0,0],[0,0,0,.43],[0,0,0,0]],
  reef:     [0xeaffff,0x7bf1ee,0x0275cc,[.86,0,0,0],[0,0,0,.73],[0,0,0,0]],
  ash:      [0xffdccc,0xd6a4bc,0x246bcb,[0,.99,0,0],[0,0,.48,.75],[0,0,0,.2]],
  thunder:  [0x9ebef1,0x657ea1,0x0a1c42,[0,0,1,0],[0,0,0,1.9],[0,0,1,.45]],
  night:    [0x909deb,0x536abc,0x020d43,[0,0,0,1],[0,0,0,.24],[0,.33,0,0]],
  snow:     [0xd2f1ff,0xd0e9fb,0x306cc1,[0,0,0,.08],[1,0,0,.83],[0,0,0,.75]],
  aurora:   [0x99daff,0x2d8cba,0x061a50,[0,0,0,.81],[.32,0,0,.35],[0,1,0,.12]],
  frost:    [0xc4ecff,0xf5e4db,0x2d69b4,[.16,0,0,0],[.46,0,0,.22],[0,0,0,.28]],
  mist:     [0xfffaf1,0xb0d2e9,0x237bda,[.14,0,0,0],[0,0,0,.43],[0,0,0,1]],
  sunrise:  [0xffd3ac,0xffb065,0x6871ad,[0,.54,0,0],[0,0,0,.24],[0,0,0,.27]],
  petals:   [0xffe9fe,0x9cddff,0x2272ea,[.06,.11,0,0],[0,1,0,.62],[0,0,0,.31]],
  lanterns: [0x9786b9,0x244881,0x081d5b,[0,.053,0,.69],[0,.22,0,.25],[0,0,0,.22]],
  shower:   [0xc8ddff,0x8bbacd,0x355b90,[.16,0,.45,0],[0,0,0,.81],[0,0,0,.62]],
  jade:     [0xceffe6,0x96dadd,0x2166bd,[.57,0,0,0],[0,0,0,.45],[0,0,0,.56]],
  gusts:    [0xffe8c5,0x95d3ed,0x0e77d9,[.15,0,.12,0],[0,0,.12,2.25],[0,0,0,.09]],
  noon:     [0xfff7e4,0x8bdafe,0x0553c7,[.04,0,0,0],[0,0,0,1],[0,0,0,0]],
  dust:     [0xffca88,0xf3bd8c,0x4874a7,[0,.18,0,0],[0,0,.13,1.16],[0,0,0,.75]],
  heat:     [0xffebc3,0xf1b39e,0x126de4,[.11,.112,0,0],[0,0,.07,.49],[0,0,0,.2]],
  dusk:     [0xffac73,0xff745e,0x451f77,[0,.73,0,.17],[0,0,.08,.62],[0,0,0,.11]],
  haze:     [0xffe6cd,0xffdec5,0x678ad1,[0,.14,0,.03],[0,0,.15,.78],[0,0,0,.66]],
  monsoon:  [0xaadeb8,0x63b4a7,0x20577a,[.48,0,.65,0],[0,0,0,1.1],[0,0,.36,.71]],
  squall:   [0xacc1ef,0x869cbb,0x1f3065,[0,0,.74,.16],[0,0,0,2.19],[0,0,.65,.44]],
  eclipse:  [0xf7a699,0x43a492,0x0e1523,[0,.37,0,.84],[0,0,.17,.51],[0,.12,0,.27]],
  smoke:    [0xffc195,0x97c2c7,0x494f78,[0,.49,.1,.1],[0,0,.72,1.24],[0,0,0,.67]],
  drizzle:  [0xdae2e6,0x93a7be,0x1e366f,[0,0,.34,0],[0,0,0,.58],[0,0,0,.47]],
  neonRain: [0xb3bfff,0x6b58da,0x130545,[0,0,.46,.92],[0,0,0,1.33],[0,0,.15,.29]],
  festive:  [0xffd7fc,0xa74987,0x271568,[0,.1,0,.62],[0,.56,0,.55],[0,0,0,0]],
  dawn:     [0xffe8ca,0xffab87,0x626bc5,[0,.39,0,.2],[0,0,0,.47],[0,0,0,.16]],
  sunshower:[0xd5fbff,0x89ddff,0x2264c1,[.42,0,.17,0],[0,0,0,.8],[.52,0,0,.21]],
  rainbow:  [0xfff5e9,0x96e9ff,0x1053da,[.21,0,0,0],[0,.14,0,.63],[1,0,0,.06]]
}
const channels=['tint','haze','zenith','climate','air','optics',...atmosphere]
const rgb=c=>[(c>>16)/255,(c>>8&255)/255,(c&255)/255]
for(const [name,row] of Object.entries(palettes)){
  row.push(...skyKeys(name))
  for(let i=0;i<3;i++)row[i]=rgb(row[i])
}
export function blendWeather(shared,from,to,u){
  const a=palettes[from],b=palettes[to]
  for(let k=0;k<channels.length;k++){
    const uniform=shared[channels[k]]
    if(!uniform)continue
    const v=uniform.value
    for(let i=0;i<a[k].length;i++)v.setComponent(i,a[k][i]+(b[k][i]-a[k][i])*u)
  }
}
