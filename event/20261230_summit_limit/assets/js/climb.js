// Each ledge is shuffled once, before its first reveal.
export class Climb {
  constructor(config, save, random = Math.random) {
    this.config = config
    this.random = random
    this.state = save || {coins: config.coins, logs: [], level: 0, stake: 100, run: null}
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
