// Treat old or incomplete saves as untrusted, including values used in the history panel.
function restore(config,state){
  const column=i=>Number.isInteger(i)&&i>=0&&i<5
  const difficulty=i=>Number.isInteger(i)&&i>=0&&i<config.rates.length
  const number=i=>Number.isSafeInteger(i)&&i>=0
  if(!state||!number(state.coins)||!difficulty(state.level)||!config.stakes.includes(state.stake))return
  const {coins,level,stake,run}=state
  const logs=Array.isArray(state.logs)?state.logs.filter(item=>
    item&&['fall','cash','win'].includes(item.kind)&&difficulty(item.level)&&
    number(item.paid)&&number(item.at)&&item.at<=8640000000000000&&
    config.stakes.includes(item.stake)&&number(item.steps)&&item.steps<=config.rates[item.level].length
  ).slice(0,30):[]
  const safe={coins,level,stake,logs,run:null}
  if(!run)return safe
  const {hazards,steps,scout}=run
  const count=config.rates[level].length
  if(!Array.isArray(hazards)||hazards.length!==count||
    hazards.some(row=>!Array.isArray(row)||row.length!==level+1||!row.every(column)||new Set(row).size!==row.length)||
    !Array.isArray(steps)||steps.length>=count||
    steps.some((cell,row)=>!column(cell)||hazards[row].includes(cell)))return safe
  if(scout&&(!number(scout.row)||scout.row>steps.length||!hazards[scout.row].includes(scout.column)))return safe
  return {...safe,run:{hazards,steps,scout:scout||null}}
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
    s.run = {hazards, steps:[], scout:null}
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
    if (run.hazards[row].includes(column)) return this.settle('fall',column)
    run.steps.push(column)
    return run.steps.length === this.rates.length ? this.settle('win') : {kind:'safe',run}
  }
  cash() {
    return this.reward ? this.settle('cash') : false
  }
  settle(kind,broken) {
    const {run,stake,level} = this.state
    const paid = kind === 'fall' ? 0 : this.reward
    this.state.coins += paid
    const log = {kind,level,stake,paid,steps:run.steps.length,at:Date.now()}
    this.state.logs = [log,...this.state.logs].slice(0,30)
    this.state.run = null
    return {...log,run,broken}
  }
}
