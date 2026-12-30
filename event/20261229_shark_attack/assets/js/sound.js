// One shared mix for the two modes. Fetch and unlock only on a user gesture.
window.SharkAudio=(()=>{
  const key='shark.rush.mute', button=document.querySelector('#sound')
  const {sounds,cues}=EVENT_CONFIG
  let muted=false,active=false,paused=false,ctx,bus,background,captain,epoch=0
  const pending=new Map(),beds=new Map(),playing=new Set()
  try{muted=localStorage.getItem(key)==='1'}catch{}
  function paint(){
    button.title=SharkText.t(muted?'unmute':'mute')
    button.setAttribute('aria-label',button.title)
    button.setAttribute('aria-pressed',String(!muted))
    button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z'+
      (muted?' M16 10l5 5m-5 0 5-5':' M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'
  }
  function buffer(id){
    if(!pending.has(id)){
      pending.set(id,fetch(sounds[id]).then(res=>{
        if(!res.ok)throw Error(res.status)
        return res.arrayBuffer()
      }).then(raw=>ctx.decodeAudioData(raw)).catch(()=>{pending.delete(id);return null}))
    }
    return pending.get(id)
  }
  function unlock(){
    if(muted)return
    try{
      if(!ctx){
        ctx=new AudioContext()
        bus=ctx.createGain();bus.gain.value=.89;bus.connect(ctx.destination)
        background=ctx.createGain();background.connect(bus)
      }
      if(ctx.state!=='running')ctx.resume().catch(()=>{})
      for(const id of Object.keys(sounds))buffer(id)
    }catch{} // Silent devices must still be able to finish a round.
  }
  function cut(item){
    if(!item)return
    const t=ctx.currentTime
    item.gain.gain.setTargetAtTime(0,t,.008)
    item.source.stop(t+.04)
    playing.delete(item)
  }
  // Leave the centre clear for short calls, then ease the engine and spray back in.
  function underVoice(duration){
    if(!background)return
    const level=background.gain,t=ctx.currentTime
    level.cancelScheduledValues(t)
    level.setTargetAtTime(duration?.55:1,t,.035)
    if(duration)level.setTargetAtTime(1,t+duration-.04,.14)
  }
  function stop(){
    epoch++
    for(const item of playing)cut(item)
    beds.clear();captain=null;underVoice(0)
  }
  async function clip(id,name,level,rate,priority=false){
    if(!ctx||muted||paused||document.hidden)return
    const token=epoch,at=ctx.currentTime,loop=!name
    const track=await buffer(id)
    if(!track||token!==epoch||muted||paused||document.hidden)return
    if(loop?(!active||beds.has(id)):ctx.currentTime-at>(id==='fx'?.38:1.55))return
    if(id==='captain'&&captain){
      if(!priority)return
      cut(captain)
    }
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=track;source.loop=loop;source.playbackRate.value=rate
    const item={source,gain}
    source.connect(gain);gain.connect(id==='captain'?bus:background);playing.add(item)
    source.onended=()=>{
      playing.delete(item);source.disconnect();gain.disconnect()
      if(captain===item)captain=null
    }
    if(loop){
      beds.set(id,item)
      gain.gain.value=0;gain.gain.setTargetAtTime(level,ctx.currentTime,.09)
      source.start()
    }else{
      const [start,duration]=cues[id][name]
      if(id==='captain'){captain=item;underVoice(duration)}
      gain.gain.value=level
      source.start(0,start,duration)
    }
  }
  function bed(on){
    active=on
    if(on){clip('wake',null,.29,1);clip('engine',null,.21,1)}
    else{for(const item of beds.values())cut(item);beds.clear()}
  }
  function pause(on,resumeVoyage=false){
    if(resumeVoyage)active=true
    if(paused===on)return
    paused=on
    if(on)stop()
    else if(active)bed(true)
  }
  function reset(){active=false;paused=false;stop()}
  const fx=(id,level=.34,rate=1)=>clip('fx',id,level,rate)
  const say=(id,priority=false)=>clip('captain',id,.92,1,priority)
  const places=['lap','reef','volcano','storm','stars']
  let zone,dodges,energy
  function launch(){
    reset();unlock();zone=dodges=energy=0
    bed(true);say('start');fx('rev',.29)
  }
  function area(next){
    if(next===zone)return
    zone=next;say(places[next],true)
  }
  function chase(g){
    area(g.zone)
    if(g.ended){bed(false);fx('bite',.57);fx('splash',.55);say('lost',true);return}
    if(g.dodges!==dodges){
      dodges=g.dodges
      const type=g.last.type
      fx(type==='dive'?'bubbles':type==='wave'?'splash':'bite',.27,.92+dodges%5*.048)
      if(dodges===3)say('fury')
      else if(dodges%21===7)say('dodge')
      else if(dodges%21===17)say('escape')
    }
    if(energy<100&&g.energy===100){say('full');fx('reward',.4)}
    energy=g.energy
  }
  function steer(d){
    if(d)fx('swish',.23,d<0?1.07:.96)
    else{say('boost');fx('rev',.56,1.13)}
  }
  function prize(phase,round){
    if(phase==='countdown'){reset();unlock();fx('punch',.3);return}
    if(phase==='ready'){reset();return}
    if(phase==='run'){
      bed(true)
      if(!round.event){say('go');fx('rev',.32)}
    }
    if(phase==='abyss'){fx('bubbles',.44);say('danger',true)}
    if(phase==='escape'||phase==='rescue'){fx('splash',.38);say(phase,true)}
    if(phase==='blast'){bed(false);fx('boom',.53);say('blast',true)}
    if(phase==='won'){bed(false);fx('reward',.51);say('win',true)}
    if(phase==='lost'&&!(round.event&&round.path==='blast')){
      bed(false);fx('bite',.54);fx('splash',.43);say('lost',true)
    }
  }
  button.onclick=()=>{
    muted=!muted
    try{localStorage.setItem(key,muted?'1':'0')}catch{}
    paint()
    if(muted)stop()
    else{unlock();if(active)bed(true);fx('reward',.29)}
  }
  addEventListener('pagehide',reset)
  addEventListener('shark:locale',paint)
  paint()
  return {unlock,reset,pause,launch,area,chase,steer,prize}
})()
