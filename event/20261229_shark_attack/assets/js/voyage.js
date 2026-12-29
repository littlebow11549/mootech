// Local UI simulation only. Multipliers use integer hundredths and balances use whole points.
const Voyage = (() => {
  const paths = {normal:'一般追逐', blast:'快艇爆炸', escape:'突破巨口', rescue:'遊艇救援'}
  const scenarios = {random:'隨機航行', safe:'順利達標', caught:'巨鯊追上', ...paths,
    timeout:'確認逾時', offline:'途中斷線'}
  const cap = (n,min,max) => Math.max(min,Math.min(max,n))
  function plan(demo) {
    const x=Math.floor(Math.random()*1000000)
    const path = paths[demo] ? demo : demo==='random' ? ['normal','normal','escape','rescue','blast'][x%5] : 'normal'
    let limit=110 + Math.floor(x/5)%286
    if (demo==='safe') limit=1001
    if (demo==='caught') limit=134
    if (demo==='offline'||demo==='timeout') limit=245
    if (path==='blast') limit=158
    if (path==='rescue'||path==='escape') limit=Math.max(218,limit)
    return {path,limit}
  }
  const total=(stake,rate)=>Math.floor(stake*rate/100)
  function initial(){
    const samples=[245,119,584,1262,136].map((rate,i)=>({
      id:6387986-i,rate,example:true
    }))
    return {trial:false, accounts:[0,1].map(()=>({points:10000,history:[...samples]})),
      target:200,stake:100,count:5,auto:false,remaining:0,scenario:'random',
      phase:'ready',elapsed:0,rate:100,round:null,serial:6387986}
  }
  const key='shark-rush:local:v1'
  function load(){
    try {
      const s=JSON.parse(sessionStorage.getItem(key),(k,v)=>{
        if(k==='seed'||k==='player')return undefined
        if(typeof v==='string'&&!/^[a-z]+$/.test(v))throw Error('Invalid session')
        return v
      })
      if(s && s.accounts?.length===2 && Number.isSafeInteger(s.serial) && s.phase) return s
    } catch {}
    return initial()
  }
  function create(onChange){
    const s=load()
    const account=()=>s.accounts[Number(s.trial)]
    const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}}
    const emit=()=>{save();onChange()}
    const go=phase=>{s.phase=phase;s.elapsed=0;emit()}
    function reset(){
      s.remaining=0; s.rate=100; s.round=null
      go('ready')
    }
    function start(){
      if(!['ready','between'].includes(s.phase)) return
      if(account().points<s.stake) return reset()
      if(s.phase==='ready')s.remaining=s.auto?s.count:1
      const demo=s.scenario
      s.round={id:++s.serial,demo,stake:s.stake,target:s.target,auto:s.auto,
        ...plan(demo),event:false,paid:false,baseRate:100,finished:false,interrupted:false}
      s.scenario='random';s.rate=100
      go('countdown')
    }
    function confirm(){
      const r=s.round
      if(s.phase!=='pending'||r.paid)return
      if(account().points<r.stake)return reset()
      r.paid=true;account().points-=r.stake; s.remaining--
      go('run')
    }
    function finish(win){
      const r=s.round
      if(!r?.paid || r.finished)return
      const a=account()
      r.finished=true
      r.rate=s.rate;r.win=win;r.time=Date.now()
      r.returned=win?total(r.stake,r.rate):0
      a.points+=r.returned
      a.history=[{...r},...a.history].slice(0,30)
      if(a.points<s.stake)s.remaining=0
      go(win?'won':'lost')
    }
    function stop(){
      if(!s.auto)return
      if(['between','countdown','pending','timeout'].includes(s.phase))return reset()
      s.remaining=0; emit()
    }
    function interrupt(){
      if(s.phase==='offline')return
      s.before={phase:s.phase,elapsed:s.elapsed}
      go('offline')
    }
    function resume(){
      if(s.phase!=='offline')return
      Object.assign(s,s.before);delete s.before;emit()
    }
    function tick(delta){
      const r=s.round
      if(!r || ['ready','offline','timeout'].includes(s.phase))return
      s.elapsed+=delta
      const ms=s.elapsed
      switch(s.phase){
        case 'countdown':
          if(ms>=3000)go('pending')
          break
        case 'pending':
          if(ms>=850){
            if(r.demo==='timeout'&&!r.checked)go('timeout')
            else confirm()
          }
          break
        case 'run': {
          const next=Math.floor(r.baseRate*Math.exp(ms/7600))
          s.rate=Math.min(next,r.target,r.limit)
          if(r.demo==='offline' && !r.interrupted && s.rate>=125){
            r.interrupted=true;return interrupt()
          }
          if(r.path!=='normal'&&!r.event && s.rate>=158 && r.target>158){
            r.event=true;s.rate=158;return go('abyss')
          }
          if(s.rate===r.target)return finish(true)
          if(s.rate===r.limit)return finish(false)
          break
        }
        case 'abyss':if(ms>=1350)go(r.path);break
        case 'blast':if(ms>=1200)finish(false);break
        case 'rescue':case 'escape':
          if(ms>=1450){r.baseRate=s.rate;go('run')}
          break
        case 'won':case 'lost':
          if(s.remaining>0 && ms>=1350)go('between')
          break
        case 'between': if(ms>=4000)start();break
      }
    }
    function action(){
      switch(s.phase){
        case 'ready':case 'between':return start()
        case 'won':case 'lost':return reset()
        case 'escape':case 'run':if(s.rate>100)finish(true);break
        case 'timeout':s.round.checked=true;go('pending');break
      }
    }
    return {s,account,action,tick,reset,stop,save,interrupt,resume,emit}
  }
  return {create,paths,scenarios,cap}
})()
