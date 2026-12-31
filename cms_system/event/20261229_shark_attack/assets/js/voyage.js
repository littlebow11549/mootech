// Individual voyages are tab-local. The spendable coin balance is shared with Chase.
const Voyage = (() => {
  const batchCounts=Object.freeze([20,50,100,1000])
  const defaultBatch=batchCounts[0]
  const paths={normal:1,blast:1,escape:1,rescue:1}
  const scenarios={random:1,safe:1,caught:1,...paths,timeout:1,offline:1}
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
    return {history:samples,
      target:200,stake:SharkCoins.minimum,count:defaultBatch,auto:false,remaining:0,scenario:'random',
      phase:'ready',elapsed:0,rate:100,round:null,serial:6387986}
  }
  const key='shark-rush:voyage:v2'
  function load(){
    try{
      const s=JSON.parse(sessionStorage.getItem(key))
      if(s&&Array.isArray(s.history)&&Number.isSafeInteger(s.serial)&&Number.isSafeInteger(s.stake)&&
        s.stake>=SharkCoins.minimum&&s.stake<=10000&&Number.isSafeInteger(s.target)&&s.target>=110&&s.target<=1000&&
        Object.hasOwn(scenarios,s.scenario)&&['ready','countdown','pending','run','abyss','escape','rescue','blast','won','lost','between','timeout','offline'].includes(s.phase)){
        // Keep the remaining count of an already-authorized legacy series.
        if(s.phase==='ready'||(['won','lost'].includes(s.phase)&&!s.remaining))
          s.count=batchCounts.includes(s.count)?s.count:defaultBatch
        return s
      }
    }catch{}
    return initial()
  }
  function create(onChange){
    const s=load()
    let writing=false
    const account=()=>({points:SharkCoins.balance(),history:s.history})
    const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}}
    const emit=()=>{save();onChange()}
    const go=phase=>{s.phase=phase;s.elapsed=0;emit()}
    function reset(){
      if(writing||s.round?.paid&&!s.round.finished)return
      s.remaining=0; s.rate=100; s.round=null
      if(!batchCounts.includes(s.count))s.count=defaultBatch
      go('ready')
    }
    function start(){
      if(!['ready','between'].includes(s.phase)) return
      if(!SharkCoins.unlocked()||account().points<s.stake)return reset()
      if(s.phase==='ready'){
        if(!batchCounts.includes(s.count))s.count=defaultBatch
        s.remaining=s.auto?s.count:1
      }
      const demo=s.scenario
      s.round={id:++s.serial,token:SharkCoins.token(),demo,preview:demo!=='random',stake:s.stake,target:s.target,auto:s.auto,
        ...plan(demo),event:false,paid:false,baseRate:100,finished:false,interrupted:false}
      s.scenario='random';s.rate=100
      go('countdown')
    }
    function confirm(){
      const r=s.round
      if(s.phase!=='pending'||r.paid||writing)return
      writing=true
      const confirmed=ok=>{
        writing=false
        if(!ok){reset();return}
        r.paid=true;s.remaining--
        go('run')
      }
      if(r.preview)confirmed(true)
      else SharkCoins.spend(r,confirmed)
    }
    function finish(win){
      const r=s.round
      if(!r?.paid||r.finished||writing)return
      writing=true
      const rate=s.rate
      const amount=win?total(r.stake,rate):0
      function settled(ok,balance){
        writing=false
        if(!ok){
          s.remaining=0;s.writeFailed=true;s.unsettled=win;emit()
          return
        }
        s.writeFailed=false
        Object.assign(r,{win,rate,time:Date.now(),returned:amount,finished:true})
        if(!r.preview)s.history=[{...r},...s.history].slice(0,30)
        if(r.preview||balance<s.stake)s.remaining=0
        go(win?'won':'lost')
      }
      if(r.preview)settled(true,SharkCoins.balance())
      else SharkCoins.settle(r,amount,settled)
    }
    function stop(){
      if(writing){s.remaining=Math.min(1,s.remaining);return}
      if(!s.auto)return
      if(['between','countdown','pending','timeout'].includes(s.phase))return reset()
      s.remaining=0; emit()
    }
    function interrupt(){
      if(s.phase==='offline'||writing)return
      s.before={phase:s.phase,elapsed:s.elapsed}
      go('offline')
    }
    function resume(){
      if(s.phase!=='offline')return
      Object.assign(s,s.before);delete s.before;emit()
    }
    function tick(delta){
      const r=s.round
      if(writing||s.writeFailed||!r || ['ready','offline','timeout'].includes(s.phase))return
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
      if(writing)return
      if(s.writeFailed)return finish(s.unsettled)
      switch(s.phase){
        case 'ready':case 'between':return start()
        case 'won':case 'lost':return reset()
        case 'escape':case 'run':if(s.rate>100)finish(true);break
        case 'timeout':s.round.checked=true;go('pending');break
      }
    }
    return {s,account,action,tick,reset,stop,save,interrupt,resume,emit}
  }
  return {create,paths,scenarios,cap,batchCounts}
})()
