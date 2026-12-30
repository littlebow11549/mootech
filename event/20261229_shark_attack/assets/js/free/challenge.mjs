// All reaction windows are simulation seconds. A follow-up has its own
// aim and input receipt, even when a frame covers both attack boundaries.
export const attacks={
  side:   {cost:12,lead:0},
  front:  {cost:10,lead:0},
  dive:   {cost:17,lead:.08},
  wave:   {cost:15,lead:.13},
  fake:   {cost:13,lead:.13},
  breach: {cost:21,lead:.15},
  tail:   {cost:19,lead:.12},
  double: {cost:11,lead:.10,follow:'repeat'},
  spiral: {cost:18,lead:.04},
  jaw:    {cost:24,lead:.55,taps:2},
  cross:  {cost:12,lead:.12,follow:'cross'},
  ram:    {cost:16,lead:0}
}
const order=Object.keys(attacks)
export const names=Object.fromEntries(order.map(id=>[id,id]))
export const items=['turbo','fuel','shield','magnet','clock','treasure','bait','reverse']
export const events=['shoal','pod','maelstrom','wreck','jet','meteor']
export const hazards=new Set(['maelstrom','wreck'])
export const bad=id=>hazards.has(id)||id==='reverse'
export const restSeconds=5.4
export function nextFrom(bag,values,rand,avoid){
  if(!bag.length){
    bag.push(...values)
    for(let i=bag.length-1;i>0;i--){
      const j=Math.floor(rand()*(i+1))
      ;[bag[i],bag[j]]=[bag[j],bag[i]]
    }
    if(bag.length>1&&bag[bag.length-1]===avoid)bag.unshift(bag.pop())
  }
  return bag.pop()
}
export function planAttack(g,chain){
  const {time:t,random:rand,last}=g
  let type
  // Introduce every move, then deal shuffled sets without immediate repeats.
  if(chain)type=last.type
  else if(g.introduced<order.length)type=order[g.introduced++]
  else type=nextFrom(g.moveBag,order,rand,last?.type)
  const spec=attacks[type]
  const leftRight=rand()<.5?-1:1
  let side=g.streak>=3&&rand()<.65?g.lastSide:leftRight
  if(type==='front')side=0
  if(type==='ram'&&g.lastSide)side=g.lastSide
  if(chain)side=spec.follow==='cross'?-last.side:last.side
  const period=t<15?3.5:t<30?3:t<60?2.65:t<90?2.22:1.86+rand()*.42
  const base=t<15?1.24:t<30?1.08:t<60?.96:t<90?.88:.82
  const window=(chain?.91:base+spec.lead)+(g.hourglass>0?.5:0)
  const wait=chain?window+.45:Math.max(period,window+1.02)
  const at=Math.max(t+wait,g.restUntil+window+.36)
  return {type,side,at,window,chain,id:++g.serial,taps:spec.taps||1,
    bonus:type==='front'?leftRight:0,cost:spec.cost}
}
