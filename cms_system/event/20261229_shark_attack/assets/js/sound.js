// One shared mix for the two modes. Fetch and unlock only on a user gesture.
window.SharkAudio=(()=>{
  const key='shark.rush.mute', button=document.querySelector('#sound')
  const {sounds,cues}=EVENT_CONFIG
  let muted=false,active=false,paused=false,ctx,bus,background,captain,epoch=0
  const spoken=id=>id==='captain'||id==='radio'
  const talk=()=>SharkText.lang==='zh'
  let voiceToken=0,nextCall=0,lastCall='',sailings=0,finishes=0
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
      for(const id of Object.keys(sounds))if(talk()||!spoken(id))buffer(id)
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
    epoch++;voiceToken++;nextCall=0;lastCall=''
    for(const item of playing)cut(item)
    beds.clear();captain=null;underVoice(0)
  }
  async function clip(id,name,level,rate,priority=false){
    if(!ctx||muted||paused||document.hidden)return
    // Only the sea and engine are loops. Missing lines must never cause the
    // complete captain recording or effects atlas to play.
    const loop=id==='wake'||id==='engine',voice=spoken(id)
    if(!sounds[id]||(!loop&&!cues[id]?.[name])||(voice&&!talk()))return
    const token=epoch,at=ctx.currentTime,serial=voice?++voiceToken:0
    const track=await buffer(id)
    if(!track||token!==epoch||muted||paused||document.hidden)return
    if(voice&&(!talk()||serial!==voiceToken))return
    if(loop?(!active||beds.has(id)):ctx.currentTime-at>(id==='fx'?.38:1.55))return
    if(voice&&captain){
      if(!priority)return
      cut(captain)
    }
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=track;source.loop=loop;source.playbackRate.value=rate
    const item={source,gain}
    source.connect(gain);gain.connect(voice?bus:background);playing.add(item)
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
      if(voice){captain=item;underVoice(duration)}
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
  // Prefer a matching event take where a calibrated radio pack is installed.
  // Fall back only to a semantically appropriate line in the original mix.
  function say(id,priority=false,alternate){
    if(!ctx||!talk()||muted||paused||document.hidden)return
    const radio=alternate&&sounds.radio&&cues.radio?.[alternate]
    const pack=radio?'radio':'captain',name=radio?alternate:id
    if(!name||!cues[pack]?.[name])return
    const now=ctx.currentTime
    if(!priority&&(now<nextCall||captain||(name===lastCall&&now<nextCall+5)))return
    lastCall=name;nextCall=now+cues[pack][name][1]+1.2
    clip(pack,name,.92,1,priority)
  }
  // Bind calls to ports. The finish replaces the old foggy ruins at slot 20.
  const places={sun:'lap',reef:'reef',volcano:'volcano',storm:'storm',stars:'stars'}
  const skies={ice:'snow',whale:'night',fjord:'snow',falls:'mist',lantern:'night',junk:'rain',dunes:'mist'}
  const warnings={fake:'fake',double:'double',cross:'double',spiral:'spiral',tail:'tail'}
  const pickupSounds={
    turbo:['rev',1.2,'turbo'],fuel:['bubbles',1.19,'pickup'],shield:['reward',.86,'shield'],
    magnet:['swish',1.32],clock:['bubbles',.78],treasure:['reward',1.15,'chest'],
    bait:['splash',.79,'tired'],reverse:['punch',.73,'reverse'],shoal:['splash',1.39],
    pod:['splash',.74,'whale'],jet:['rev',1.25,'jump'],meteor:['reward',1.29]
  }
  let zone,energy,dodges,pickup,warned,resting,fierce,previous
  function launch(){
    reset();unlock();zone=dodges=energy=pickup=warned=0
    resting=fierce=false;previous=null
    bed(true);say('start',false,++sailings%2===0?'depart':null);fx('rev',.29)
  }
  function area(next){
    if(next===zone)return
    zone=next
    const port=EVENT_CONFIG.zoneIds[next]
    if(places[port])say(places[port],true)
    else if(skies[port])say(null,false,skies[port])
  }
  function collect(p){
    if(!p||p.id===pickup)return
    pickup=p.id
    if(p.penalty){fx('punch',.45,.82);return}
    if(p.cleared){fx('swish',.24,1.18);return}
    if(!p.contact)return
    const sample=pickupSounds[p.kind]
    if(!sample)return
    const [sound,rate,line]=sample
    fx(sound,.34,rate)
    if(line)say(p.kind==='turbo'?'boost':p.kind==='reverse'?'danger':null,p.kind==='reverse',line)
  }
  function chase(g){
    area(g.zone)
    if(g.ended){
      bed(false);fx('bite',.57);fx('boom',.42,.86);fx('splash',.52,.88)
      say('lost',true,++finishes%2?'bite':'oops')
      return
    }
    collect(g.lastPickup)
    if(g.resting!==resting){
      resting=g.resting
      if(resting){fx('bubbles',.28,.81);say('escape',false,g.rests%2?'tired':'rest')}
      else say(null,false,'wake')
    }
    if(g.fierce!==fierce){
      fierce=g.fierce
      if(fierce)say('fury',false,g.rests%2?'fierce':null)
    }
    if(g.warning&&!g.protectedHit&&g.attack.id!==warned){
      warned=g.attack.id
      const type=g.attack.type
      if(type==='dive')fx('bubbles',.3,.95)
      if(type==='tail'||type==='spiral')fx('swish',.2,type==='tail'?.78:1.21)
      if(!g.attack.chain&&warnings[type])say(type==='double'||type==='cross'?'danger':null,false,warnings[type])
    }
    if(g.last&&g.last!==previous){
      previous=g.last
      if(previous.blocked)fx('punch',.36,1.19)
      else if(previous.protectedNow)fx('swish',.27,1.31)
    }
    if(g.dodges!==dodges){
      dodges=g.dodges
      const type=g.last.type
      const hit=type==='wave'||type==='breach'?'splash':type==='ram'||type==='tail'?'punch':'bite'
      fx(hit,.27,.92+dodges%5*.048)
      if(dodges===1)say('dodge',false,'first')
      else if(g.combo&&g.combo%6===0)say('dodge',false,'streak')
      else if(g.last.gain===200&&g.perfect%3===1)say('escape',false,'perfect')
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
      if(!round.event){say('go',false,++sailings%3===0?'depart':null);fx('rev',.32)}
    }
    if(phase==='abyss'){fx('bubbles',.44);say('danger',true)}
    if(phase==='escape'||phase==='rescue'){fx('splash',.38);say(phase,true)}
    if(phase==='blast'){bed(false);fx('boom',.59,.87);fx('punch',.36,.79);say('blast',true)}
    if(phase==='won'){bed(false);fx('reward',.51);say('win',true,++finishes%2?'won':null)}
    if(phase==='lost'&&!(round.event&&round.path==='blast')){
      bed(false);fx('bite',.54);fx('splash',.43);say('lost',true,++finishes%2?'oops':null)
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
  addEventListener('shark:locale',()=>{
    paint();voiceToken++;nextCall=0;lastCall=''
    if(captain){cut(captain);captain=null;underVoice(0)}
  })
  paint()
  return {unlock,reset,pause,launch,area,chase,steer,prize}
})()
