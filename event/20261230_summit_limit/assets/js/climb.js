// A single uniform draw for every accepted choice, including auto play.
// The weather table and the history panel use this same schedule.
export function weatherChances(config,row) {
  const {avalanche,blizzard}=config.mountainEvents
  return {slide:avalanche[row],left:blizzard[row]/2,right:blizzard[row]/2}
}

export function mountainEvent(config,row,roll,from) {
  const {slide,left,right}=weatherChances(config,row)
  if(roll<slide/100)return {kind:'avalanche',row,from}
  if(roll>=(slide+left+right)/100)return null
  // Edge hits turn inwards without peeking at the traps or rerolling.
  const direction=from===0?1:from===4?-1:roll<(slide+left)/100?-1:1
  return {kind:'blizzard',row,from,to:from+direction}
}

const column=i=>Number.isInteger(i)&&i>=0&&i<5
const trailLimit=128
function validEvents(events,attempts,count) {
  // Attempts and altitude diverge after a slide. SL04 stored either a plain
  // name or null at each altitude. Keep those old, purely visual events as-is.
  if(!Array.isArray(events))return Array(attempts).fill(null)
  return events.slice(-trailLimit).map((event,row)=>{
    if(typeof event==='string')event={kind:event,row,legacy:true}
    if(!event||!Number.isInteger(event.row)||event.row<0||event.row>=count)return null
    const {kind,from,to}=event
    if(kind!=='avalanche'&&kind!=='blizzard')return null
    if(event.legacy===true)return {kind,row:event.row,legacy:true}
    if(!column(from))return null
    if(kind==='avalanche')return {kind,row:event.row,from}
    return column(to)&&Math.abs(from-to)===1?{kind,row:event.row,from,to}:null
  })
}

// Treat old or incomplete saves as untrusted, including values used in the history panel.
function restore(config,state){
  const difficulty=i=>Number.isInteger(i)&&i>=0&&i<config.rates.length
  const number=i=>Number.isSafeInteger(i)&&i>=0
  if(!state||!number(state.coins)||!difficulty(state.level)||!config.stakes.includes(state.stake))return
  const {coins,level,stake,run}=state
  const logs=Array.isArray(state.logs)?state.logs.filter(item=>
    item&&['fall','cash','win'].includes(item.kind)&&difficulty(item.level)&&
    number(item.paid)&&number(item.at)&&item.at<=8640000000000000&&
    config.stakes.includes(item.stake)&&number(item.steps)&&item.steps<=config.rates[item.level].length
  ).slice(0,30).map(item=>({...item,
    events:validEvents(item.events,item.steps+(item.kind==='fall'?1:0),config.rates[item.level].length)
  })):[]
  const safe={coins,level,stake,logs,run:null}
  if(!run)return safe
  const {hazards,steps,scout}=run
  const count=config.rates[level].length
  if(!Array.isArray(hazards)||hazards.length!==count||
    hazards.some(row=>!Array.isArray(row)||row.length!==level+1||!row.every(column)||new Set(row).size!==row.length)||
    !Array.isArray(steps)||steps.length>=count||
    steps.some((cell,row)=>!column(cell)||hazards[row].includes(cell)))return safe
  if(scout&&(!number(scout.row)||scout.row>=count||!hazards[scout.row].includes(scout.column)))return safe
  return {...safe,run:{hazards,steps:steps.slice(),scout:scout||null,events:validEvents(run.events,steps.length,count)}}
}

// Each ledge is shuffled once, before its first reveal.
export class Climb {
  constructor(config, save, random = Math.random) {
    this.config = config
    this.random = random
    this.state = restore(config,save) || {coins: config.coins, logs: [], level: 0, stake: 100, run: null}
  }
  get rates() { return this.config.rates[this.state.level] }
  get reward() {
    const {run,stake} = this.state
    return run?.steps.length ? Math.round(stake * this.rates[run.steps.length - 1]) : 0
  }
  start() {
    const s = this.state
    if (s.run || s.coins < s.stake) return false
    const hazards = this.rates.map(() => {
      const cells = [0,1,2,3,4]
      return Array.from({length:s.level + 1}, () => cells.splice(Math.floor(this.random()*cells.length),1)[0])
    })
    s.coins -= s.stake
    s.run = {hazards, steps:[], scout:null, events:[]}
    return true
  }
  scout() {
    const run = this.state.run
    if (!run || run.scout) return false
    const row = run.steps.length
    run.scout = {row, column: run.hazards[row][0]}
    return true
  }
  options() {
    const run = this.state.run
    if (!run) return []
    return [0,1,2,3,4].filter(i => run.scout?.row !== run.steps.length || i !== run.scout.column)
  }
  jump(row,column) {
    const {run} = this.state
    if (row !== run?.steps.length || !this.options().includes(column)) return false
    const event=mountainEvent(this.config,row,this.random(),column)
    run.events.push(event)
    if(run.events.length>trailLimit)run.events.shift()
    if(event?.kind==='avalanche'){
      // Fall back from the last secure ledge, not from the target. A slide
      // at base camp simply interrupts the attempt. The ice wall stays put.
      run.steps.pop()
      return {kind:'slide',run,event}
    }
    const landing=event?.to??column
    if(run.hazards[row].includes(landing))return this.settle('fall',landing,event)
    run.steps.push(landing)
    return run.steps.length===this.rates.length?this.settle('win',undefined,event):{kind:'safe',run,event}
  }
  cash() {
    return this.reward ? this.settle('cash') : false
  }
  settle(kind,broken,event=null) {
    const {run,stake,level} = this.state
    const paid = kind === 'fall' ? 0 : this.reward
    this.state.coins += paid
    const log = {kind,level,stake,paid,steps:run.steps.length,events:run.events.slice(),at:Date.now()}
    this.state.logs = [log,...this.state.logs].slice(0,30)
    this.state.run = null
    return {...log,run,broken,event}
  }
}
