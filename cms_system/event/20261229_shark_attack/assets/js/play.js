(() => {
  const $=q=>document.querySelector(q)
  const $$=q=>document.querySelectorAll(q)
  const panel=$('#panel'), game=$('#game')
  let landscape=false
  const lobby=$('#lobby'),canvas=$('#bonusWater'),audio=window.SharkAudio
  const reef=window.makeReefLife?.($('#reefLife'))
  let theatre,loading=false,heard='',fallback=false
  const {s,account,action,tick,reset,stop,save,interrupt,resume,emit}=Voyage.create(render)
  const {t,number:fmt}=SharkText
  const mult=x=>(x/100).toFixed(2)+'×'
  const diff=r=>(r.win?'+':'−')+fmt(Math.abs(r.returned-r.stake))
  const clock=ms=>String(Math.max(1,Math.ceil(ms/1000))).padStart(2,'0')
  const pages={help:'help',history:'history',detail:'detail',menu:'gameMenu',auto:'autoSail',
    scenario:'scenario',short:'noPoints',pending:'pending',timeout:'timedOut',offline:'offline',
    pause:'continueRun'}
  const pageTitle=key=>t(pages[key])
  const scenarioName=key=>t(key==='offline'?'disconnect':key)
  const shots={help:'18',history:'17',detail:'19',offline:'09',timeout:'21-F'}
  const blocked=['pending','offline','timeout']
  const during=()=>s.remaining>0 || !['ready','won','lost'].includes(s.phase)
  let openPage='',selected=null,lastTime=0,booting=true,messageTimer
  const icon=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+({
    info:'M12 11v6M12 7v.3M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
    log:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l4 2',
    preview:'M3 4h18v16H3zM10 8l6 4-6 4Z',
    offline:'M3 3l18 18M2 9l3-2M9 5q7-2 13 4M6 13l3-2M15 11l3 2M10 17l2-1 2 1M12 21v.1',
  })[name]+'"/></svg>'
  function toast(text){
    const n=$('#notice')
    n.textContent=text;n.hidden=false
    clearTimeout(messageTimer);messageTimer=setTimeout(()=>n.hidden=true,2600)
  }
  function scene(key){
    const art=$('#art')
    if(art.className===key&&game.dataset.phase===art.dataset.phase)return
    art.dataset.phase=game.dataset.phase
    art.className=key
    $('#stage').dataset.view=key
    game.dispatchEvent(new CustomEvent('shark:scene',{detail:{view:key,phase:s.phase}}))
  }
  const chooseScene=()=>({
    countdown:'port',pending:'port',timeout:'port',abyss:'abyss',escape:'sky',rescue:'rescue',
    blast:'fire',won:'jump',lost:'fire',between:s.round?.win?'jump':'fire',
    run:s.auto?'sky':'chase'
  })[s.phase]||'chase'
  function screen(){
    const ids={ready:'01',countdown:'01',pending:s.auto?'20-A':'21-M',
      timeout:'21-F',offline:'09',run:s.auto?'14':landscape?'20-PC':'02',
      abyss:'03',blast:'04',escape:'05',rescue:'06',won:'07',lost:'08',between:'15'}
    return ids[s.phase]
  }
  function live(){
    const counting=['countdown','pending'].includes(s.phase)
    const value=counting?clock(3000-s.elapsed):(s.phase==='ready'?s.target:s.rate)/100
    const text=counting?value:value.toFixed(2)
    if($('#readout').textContent!==text)$('#readout').textContent=text
    $('#fill').style.width=Voyage.cap((s.rate-100)/(s.target-100)*100,0,100)+'%'
    if(s.phase==='between')$('#action').textContent=t('next')+'　'+clock(4000-s.elapsed)
    if(s.phase==='run')$('#action').disabled=!s.writeFailed&&s.rate===100
  }
  function render(){
    if(booting)return
    const r=s.round, a=account(), p=s.phase, ready=p==='ready',done=!!r?.finished
    const active=p==='run',stopVisible=s.auto && !ready && (s.remaining>0 || p==='between')
    if(p!==heard){
      if(heard&&heard!=='offline'&&p!=='offline')audio.prize(p,r)
      heard=p
    }
    const entry=screen()
    game.dataset.screen=entry;game.dataset.phase=p
    game.dataset.result=done?(r.win?'won':'lost'):''
    $('#balance').textContent=fmt(a.points)
    $('#toolbar').classList.toggle('large-balance',a.points>=100000)
    refreshMenu()
    const title={ready:'ready',run:s.auto?'autoSail':'run',
      between:r?.win?'cashed':'missed',timeout:'query',offline:'reconnect'}
    $('#phase').textContent=t(title[p]||p)
    $('#times').hidden=['countdown','pending'].includes(p)
    $('#reward').textContent=done?t('pts',diff(r)):s.auto&&!ready?t('left',fmt(s.remaining)):''
    $('#receipt').hidden=!done||!!r?.preview
    if(r?.preview&&p!=='ready')$('#reward').textContent=t('scenario')
    $('.score').classList.toggle('lost',p==='blast'||(done&&!r.win))
    $('#goal').textContent=t('goal',mult(s.target))
    $('#target').value=mult(s.target)
    $('#stake').value=String(s.stake)
    $('#stake').style.width=(String(s.stake).length+.35)+'ch'
    $('#auto').textContent=s.auto?t('autoCount',fmt(s.count)):t('auto')
    $$('#tabs button').forEach((b,i)=>{
      b.classList.toggle('sel',!!i===s.auto);b.setAttribute('aria-pressed',String(!!i===s.auto))
    })
    $$('.step button,.step input,#tabs button').forEach(el=>el.disabled=!ready)
    $('#recent').innerHTML=a.history.slice(0,5).map((item,i)=>
      '<button data-do="record" data-id="'+item.id+'" class="'+(item.rate>=1000?'rare':item.rate>=500?'high':i===0?'latest':'')+'" aria-label="'+t('round',item.id)+' '+mult(item.rate)+'">'+mult(item.rate)+'</button>').join('')
    const btn=$('#action')
    btn.classList.toggle('take',active)
    const transitioning=done && s.remaining>0 && p!=='between'
    btn.disabled=transitioning || (!ready&&!active&&!done&&!['countdown','escape'].includes(p))
    btn.textContent=t(ready?(a.points<s.stake?'noPoints':s.auto?'startAuto':'start'):
      transitioning?'nextSoon':done?'next':active||p==='escape'?'cash':p==='countdown'?'cancelStart':p==='blast'?'settling':'event')
    if((done||ready)&&a.points<SharkCoins.minimum&&!s.remaining)btn.textContent=t('earnCoins')
    if(s.writeFailed){btn.disabled=false;btn.textContent=t('retrySave');toast(t('notSaved'))}
    $('[data-do="stop"]').hidden=!stopVisible||p==='countdown'
    if(p!=='offline')scene(chooseScene())
    live()
    if(blocked.includes(p))show(p)
    else if(blocked.includes(openPage))hide()
  }

  // Dialog content only interpolates values produced by the local simulation.
  function button(key,text,cls='cta'){
    return '<button class="'+cls+'" data-do="'+key+'">'+text+'</button>'
  }
  const row=(key,svg,text,note='',disabled=false)=>
    '<button class="option" data-do="'+key+'" '+(disabled?'disabled':'')+'>'+icon(svg)+text+
    '<small>'+note+'</small><i>›</i></button>'
  function tabs(key){
    return '<div class="tabs sub">'+['history','help'].map(k=>button(k,pageTitle(k),k===key?'sel':'')).join('')+'</div>'
  }
  function infoRows(list){
    return '<dl>'+list.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
  }
  const demoRecord=()=>account().history.find(h=>!h.example)||null
  function panelBody(key){
    const r=s.round,a=account(),locked=during()
    const p=key=>'<p>'+t(key)+'</p>'
    const lesson=(num,name,body)=>'<h4>'+num+'　'+t(name)+'</h4>'+p(body)
    switch(key){
      case 'menu':return '<div class="menu-list">'+row('lobby','log',t('toMenu'),locked?t('keep'):'')+row('help','info',pageTitle('help'))+row('history','log',t('history'))+
        (review?row('scenario','preview',t('scenario'),scenarioName(s.scenario),locked):'')+
        '</div>'+(locked?'<p class="fine">'+t('pausedHint')+'</p>':'')
      case 'help':return tabs(key)+'<div class="lesson chase"></div>'+
        lesson('01','setRun','setBody')+lesson('02','escapeTitle','escapeBody')+lesson('03','results','resultsBody')
      case 'history':return tabs(key)+'<h4>'+t('recent')+'</h4><p class="fine">'+t('historyHint')+'</p>'+
        '<div class="records">'+a.history.map(h=>'<button data-do="record" data-id="'+h.id+'"><span>#'+h.id+
        '</span><small class="'+(h.example?'':h.win?'plus':'minus')+'">'+(h.example?t('sample'):t('pts',diff(h)))+'</small><b>'+mult(h.rate)+'</b> ›</button>').join('')+'</div>'
      case 'detail':{
        const h=selected
        if(h.example)return '<h4>'+t('round',h.id)+'</h4>'+infoRows([[t('sampleRate'),mult(h.rate)]])+
          '<p class="fine">'+t('sampleHint')+'</p>'+button('history',t('backHistory'))
        return '<h4>'+t('round',h.id)+'　'+t(h.win?'won':'lost')+'</h4>'+
          infoRows([[t('date'),new Date(h.time).toLocaleString(SharkText.locale,{hour12:false})],[t('mode'),t(h.auto?'auto':'manual')],
            [t('route'),scenarioName(h.demo)+' · '+t(h.event?h.path:'normal')],[t('target'),mult(h.target)],
            [t(h.win?'payoutRate':'stopRate'),mult(h.rate)],[t('inOut'),fmt(h.stake)+' / '+fmt(h.returned)],[t('net'),t('pts',diff(h))]])+
          button('history',t('backHistory'))
      }
      case 'auto':return '<p>'+t('autoHint',fmt(s.stake),mult(s.target))+'</p>'+
        '<div class="choices">'+Voyage.batchCounts.map(n=>button('batch'+n,t('rounds',fmt(n)),n===s.count?'sel':'')).join('')+'</div>'+button('manual',t('toManual'),'plain')
      case 'scenario':return p('scenarioHint')+'<div class="choices">'+
        Object.keys(Voyage.scenarios).filter(k=>k!=='normal').map(k=>button('set-'+k,scenarioName(k),s.scenario===k?'sel':'')).join('')+'</div>'
      case 'short':return (a.points<SharkCoins.minimum?p('needCoins'):button('adjust',t('lowerStake',fmt(Math.min(a.points,10000)))))+button('earn',t('earnCoins'),a.points<SharkCoins.minimum?'cta':'plain')
      case 'pending':return '<div class="ring"></div><h3>'+t('confirming',t(s.auto?'auto':'manual'))+'</h3><p>'+t('round',r.id)+' · '+t('confirmPoints',fmt(r.stake))+'</p>'+
        '<p class="fine">'+t(r.preview?'scenarioHint':'confirmNote')+'</p>'+(s.auto?button('stop',t('stopAuto'),'plain'):'')
      case 'timeout':return '<p>'+t('waitHint',r.id)+'</p>'+button('query',t('query'))+button('cancel',t('cancelPending'),'plain')
      case 'offline':return '<div class="disconnect">'+icon('offline')+'</div><p>'+(r?t('savedRun',r.id):t('paused'))+' '+t('onlineHint')+'</p>'+
        button('connect',t('connect'))+'<p id="status" role="status"></p>'
      case 'pause':return p('resumeNote')+button('close',t('continueRun'))
    }
  }
  function hide(){
    if(blocked.includes(s.phase))return
    audio.pause(false,['run','abyss','rescue','escape'].includes(s.phase))
    openPage='';panel.close();lastTime=performance.now()
  }
  function show(key){
    audio.pause(key!=='pending');openPage=key
    panel.dataset.screen=shots[key]||screen()
    panel.className=blocked.includes(key)?'system':''
    const noClose=blocked.includes(key)
    panel.innerHTML='<div class="sheetname"><h2 id="heading">'+pageTitle(key)+'</h2>'+
      (noClose?'':'<button data-do="close" aria-label="'+t('close')+'">×</button>')+'</div><div class="inside">'+panelBody(key)+'</div>'
    if(!panel.open)panel.showModal()
    panel.scrollTop=0
    panel.querySelector('button')?.focus({preventScroll:true})
  }
  function update(key,value){
    if(s.phase!=='ready')return
    const lo=key==='target'?110:10,hi=key==='target'?1000:10000
    if(!Number.isFinite(value)||value<lo||value>hi)toast(t(key==='target'?'limitTarget':'limitPoints'))
    else s[key]=Math.round(value)
    emit()
  }
  for(const el of $$('.step input')){
    el.onfocus=()=>{el.value=el.value.replace('×','');el.select()}
    el.onchange=()=>update(el.id,Number(el.value.replace('×',''))*(el.id==='target'?100:1))
    el.onblur=()=>{el.value=el.id==='target'?mult(s.target):s.stake}
    el.onkeydown=e=>{if(e.key==='Enter')el.blur()}
  }
  document.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-do]')
    if(!btn || btn.disabled || booting || game.hidden)return
    const k=btn.dataset.do
    if(k==='close')return hide()
    if(k==='lobby')return backToLobby()
    if(k==='record'||k==='last'){
      selected=k==='last'?demoRecord():account().history.find(h=>h.id===Number(btn.dataset.id))
      return show('detail')
    }
    if(pages[k])return show(k)
    if(k==='connect'){
      if(!navigator.onLine&&location.protocol!=='file:'&&!s.round?.interrupted){$('#status').textContent=t('checkLink');return}
      return resume()
    }
    if(k==='query')return action()
    if(k==='cancel')return reset()
    if(k==='stop'){
      stop()
      if(s.phase==='run'||s.round?.paid)toast(t('stopped'))
      return
    }
    if(k==='earn'){hide();return chaseAgain()}
    if(k==='adjust'){hide();return update('stake',Math.min(account().points,10000))}
    if(k==='action'){
      audio.unlock()
      $('#notice').hidden=true
      if(s.writeFailed)return action()
      if(!during()&&account().points<SharkCoins.minimum)return chaseAgain()
      if(s.phase==='ready'&&s.stake>account().points)return show('short')
      if(s.phase==='countdown')return reset()
      return action()
    }
    if(during())return
    if(k==='manual')s.auto=false
    if(k.startsWith('batch')){
      const count=Number(k.slice(5))
      if(!Voyage.batchCounts.includes(count))return
      s.auto=true;s.count=count
    }
    if(review&&k.startsWith('set-')){
      s.scenario=k.slice(4)
      if(s.scenario!=='random')s.target=200
      toast(t('next')+' · '+scenarioName(s.scenario))
    }
    if(k.startsWith('target'))return update('target',Voyage.cap(s.target+(k==='targetUp'?10:-10),110,1000))
    if(k.startsWith('stake'))return update('stake',Voyage.cap(s.stake+(k==='stakeUp'?10:-10),10,10000))
    if(panel.open)hide()
    emit()
  })
  panel.oncancel=e=>{if(!game.hidden){e.preventDefault();hide()}}
  panel.onclick=e=>{if(e.target===panel&&!game.hidden){
    const b=panel.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)hide()
  }}
  function paint(dt=0,force=true){
    if(game.hidden)return
    reef?.(dt,landscape,force)
    if(!theatre)return
    try{theatre.frame(s.phase,s.rate,landscape,dt,force)}catch{useFallback()}
  }
  const fitView=bindGameView(wide=>{
    landscape=wide
    if(!booting&&!game.hidden){game.dataset.screen=screen();paint()}
  },()=>!game.hidden&&!booting)
  addEventListener('resize',()=>paint())
  const review=new URLSearchParams(location.search).get('review')==='1'
  const sound=$('#sound')
  function canEnter(){
    return !!(s.round?.paid&&!s.round.finished)||SharkCoins.unlocked()
  }
  function refreshMenu(){
    const link=$('#prizeLink'),enabled=canEnter()
    $('#menuCoins').textContent=fmt(SharkCoins.balance())
    link.setAttribute('aria-disabled',String(!enabled))
    if(enabled)link.setAttribute('href','#bonus')
    else link.removeAttribute('href')
    $('#prizeHint').textContent=t(enabled?(during()?'resumeHint':'bonusHint'):'lockedHint')
  }
  function chaseAgain(){
    if(!during())reset()
    save();audio.pause(true);theatre?.save()
    location.assign($('#freeLink').href)
  }
  function backToLobby(){
    history.replaceState(null,'',location.pathname+location.search)
    selectPage()
  }
  $('#loadBack').onclick=backToLobby
  function selectPage(){
    if(location.hash==='#bonus'&&!canEnter())history.replaceState(null,'',location.pathname+location.search)
    const inGame=location.hash==='#bonus'
    if(inGame&&s.phase==='ready'&&s.stake>account().points)s.stake=SharkCoins.minimum
    if(panel.open){panel.close();openPage=''}
    if(!inGame){
      audio.pause(true);theatre?.save();save()
      $('#viewTools').append(sound)
      refreshMenu()
    }else{
      $('#toolbar').insertBefore(sound,$('[data-do=help]'))
    }
    lobby.hidden=inGame;game.hidden=!inGame
    const wasWide=landscape
    fitView()
    lastTime=performance.now()
    if(inGame&&booting&&!loading)loadStage()
    if(inGame&&!booting){
      if(!during())audio.pause(false)
      render()
      if(wasWide===landscape)paint()
      if(!panel.open&&during())show('pause')
    }
  }
  // Every entry starts on the picker. Only an explicit choice resumes a saved voyage.
  if(location.hash==='#bonus')history.replaceState(null,'',location.pathname+location.search)
  addEventListener('hashchange',selectPage)
  $('#prizeLink').addEventListener('click',e=>{
    if(!canEnter()){e.preventDefault();refreshMenu();return}
    audio.unlock()
  })
  addEventListener('shark:coins',()=>{
    refreshMenu()
    if(!game.hidden&&!booting)$('#balance').textContent=fmt(account().points)
  })
  addEventListener('pageshow',()=>{refreshMenu();if(!game.hidden&&!booting)render()})
  selectPage()
  setupLobby(account)
  function frame(now){
    const elapsed=Math.min(250,Math.max(0,now-lastTime));lastTime=now
    if(!game.hidden&&!document.hidden&&(!panel.open||openPage==='pending')){
      if(during()){
        tick(elapsed)
        if(['countdown','run','between'].includes(s.phase))live()
      }
      paint(elapsed/1000,false)
    }
    requestAnimationFrame(frame)
  }
  addEventListener('pagehide',()=>{save();theatre?.save()})
  addEventListener('offline',()=>{if(!booting&&!game.hidden)interrupt()})
  document.addEventListener('visibilitychange',()=>{
    lastTime=performance.now()
    audio.pause(document.hidden||game.hidden||(panel.open&&openPage!=='pending'))
    if(document.hidden){theatre?.save();save();if(!booting&&!game.hidden&&!panel.open&&during())show('pause')}
  })
  addEventListener('shark:locale',()=>{
    $('#notice').hidden=true
    refreshMenu()
    if(booting||game.hidden)return
    const current=openPage
    render()
    if(current&&!blocked.includes(current))show(current)
  })
  function useFallback(){
    if(fallback)return
    fallback=true;theatre=null
    $('#stage').dataset.renderer='stills'
    toast(t('no3d'))
  }
  canvas.addEventListener('webglcontextlost',useFallback)
  async function loadStage(){
    loading=true
    SharkLoading.begin()
    const progress=SharkLoading.update
    try{
      const {createBonus}=await import('./bonus.js?v=sr36')
      progress(24)
      const ready=await createBonus(canvas,progress)
      if(!fallback){
        theatre=ready
        $('#stage').dataset.renderer='webgl'
        paint()
      }
    }catch{useFallback()}
    await SharkLoading.end()
    booting=false
    fitView()
    if(!game.hidden){
      audio.pause(false);render()
      // fitView painted already if the viewport just switched to wide.
      if(!landscape)paint()
      if(!panel.open&&during())show('pause')
    }
    lastTime=performance.now();requestAnimationFrame(frame)
  }
})()
