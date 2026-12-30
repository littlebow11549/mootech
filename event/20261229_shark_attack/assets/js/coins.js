// Both modes share a wallet on this device. Never read the old 10,000-point
// demo accounts. Only completed chase inputs and settled voyages can credit it.
window.SharkCoins=(()=>{
  const key='shark-rush:coins:v2'
  const minimum=10
  const valid=n=>Number.isSafeInteger(n)&&n>=0
  let serial=0
  const token=()=>globalThis.crypto?.randomUUID?.()||[Date.now(),performance.now(),++serial,Math.random()].map(n=>n.toString(36)).join('-')
  let store
  for(const name of ['localStorage','sessionStorage']){
    try{
      const target=window[name],probe=key+':probe'
      target.setItem(probe,'1');target.removeItem(probe);store=target;break
    }catch{}
  }
  function read(){
    try{
      const data=JSON.parse(store?.getItem(key)||'null')
      if(data&&valid(data.balance)&&valid(data.earned)&&Array.isArray(data.runs)&&Array.isArray(data.rounds))return data
    }catch{}
    return {balance:0,earned:0,runs:[],rounds:[]}
  }
  function mutate(op,done){
    const run=()=>{
      const wallet=read()
      let ok=op(wallet)
      if(ok===true){
        try{
          if(!valid(wallet.balance)||!valid(wallet.earned))throw Error('Invalid coin count')
          store.setItem(key,JSON.stringify(wallet))
        }catch{ok=false}
      }
      done(ok!==false,read().balance)
      window.dispatchEvent(new Event('shark:coins'))
    }
    // Serialize transactions across same-origin frames and tabs where available.
    let started=false
    if(navigator.locks?.request){
      navigator.locks.request(key,()=>{started=true;run()}).catch(e=>{
        if(!started)run()
        else console.error(e)
      })
    }else run()
  }
  function earn(id,total,done){
    mutate(w=>{
      if(!valid(total)||total===0)return false
      const last=w.runs.find(r=>r.id===id)
      const diff=total-(last?.total||0)
      if(diff<=0)return null
      w.balance+=diff;w.earned+=diff
      w.runs=[{id,total},...w.runs.filter(r=>r.id!==id)].slice(0,64)
      return true
    },done)
  }
  function spend(r,done){
    mutate(w=>{
      const item=w.rounds.find(x=>x.id===r.token)
      if(item)return !item.closed&&item.stake===r.stake?null:false
      if(!r.token||!valid(r.stake)||r.stake<minimum||r.stake>10000||w.balance<r.stake||w.earned<minimum)return false
      w.balance-=r.stake
      // Keep every resumable debit. Retain the latest completed receipts to
      // reject a duplicate confirm after a reload or a copied tab.
      w.rounds=[{id:r.token,stake:r.stake,closed:false},...w.rounds.filter((x,i)=>!x.closed||i<63)]
      return true
    },done)
  }
  function settle(r,amount,done){
    mutate(w=>{
      const item=w.rounds.find(x=>x.id===r.token)
      if(!item||item.stake!==r.stake||!valid(amount)||amount>r.stake*10)return false
      if(item.closed)return item.amount===amount?null:false
      item.closed=true;item.amount=amount;w.balance+=amount
      return true
    },done)
  }
  addEventListener('storage',e=>{if(e.key===key||!e.key)window.dispatchEvent(new Event('shark:coins'))})
  const unlocked=()=>{const w=read();return w.earned>=minimum&&w.balance>=minimum}
  return {token,minimum,earn,spend,settle,unlocked,balance:()=>read().balance,available:!!store}
})()
