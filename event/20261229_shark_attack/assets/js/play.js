(() => {
  const $=q=>document.querySelector(q)
  const $$=q=>document.querySelectorAll(q)
  const panel=$('#panel'), game=$('#game')
  let landscape=false
  const lobby=$('#lobby'),canvas=$('#bonusWater'),audio=window.SharkAudio
  let theatre,loading=false,heard='',fallback=false
  const {s,account,action,tick,reset,stop,save,interrupt,resume,emit}=Voyage.create(render)
  const fmt=v=>v.toLocaleString('en-US')
  const mult=x=>(x/100).toFixed(2)+'×'
  const diff=r=>(r.win?'+':'−')+fmt(Math.abs(r.returned-r.stake))
  const clock=ms=>String(Math.max(1,Math.ceil(ms/1000))).padStart(2,'0')
  const pages={help:'遊戲教學',history:'航程紀錄',detail:'結果詳情',
    menu:'遊戲選單',auto:'自動航行',scenario:'試看情境',replenish:'重設積分',pending:'等待確認',
    timeout:'尚未收到確認',offline:'連線中斷',trial:'試玩模式',pause:'繼續航行'}
  const shots={help:'18',history:'17',detail:'19',offline:'09',timeout:'21-F',trial:'10'}
  const blocked=['pending','offline','timeout']
  const during=()=>s.remaining>0 || !['ready','won','lost'].includes(s.phase)
  let openPage='',selected=null,lastTime=0,booting=true,messageTimer
  const icon=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+({
    info:'M12 11v6M12 7v.3M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
    log:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l4 2',
    trial:'M4 3v18m0-17c6-5 9 4 16 0v10c-7 4-10-5-16 0',
    preview:'M3 4h18v16H3zM10 8l6 4-6 4Z',
    reset:'M3 10a9 9 0 1 1 1 6M3 4v6h6',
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
    const ids={ready:s.trial?'10':'01',countdown:'01',pending:s.auto?'20-A':'21-M',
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
    if(s.phase==='between')$('#action').textContent='下一局　'+clock(4000-s.elapsed)
    if(s.phase==='run')$('#action').disabled=s.rate===100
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
    $('#mode').textContent=s.trial?'試玩積分':'模擬積分'
    $('#mode').setAttribute('aria-label','遊戲選單 · '+$('#mode').textContent)
    $('#mode').title=s.trial?'試玩模式':'本機模擬，無金流'
    const title={ready:s.trial?'試玩模式 · 目標倍率':'準備出航 · 目標倍率',countdown:'準備出航',pending:'等待確認',
      run:s.auto?'自動航行':'追擊中',abyss:'深淵巨口',blast:'快艇爆炸',escape:'突破巨口',rescue:'遊艇救援',
      won:'逃生成功',lost:'遭到追擊',between:r?.win?'本局已兌現':'本局未達標',timeout:'查詢狀態',offline:'等待重連'}
    $('#phase').textContent=title[p]
    $('#times').hidden=['countdown','pending'].includes(p)
    $('#reward').textContent=done?diff(r)+' 積分':s.auto&&!ready?'剩餘 '+s.remaining+' 局':''
    $('#receipt').hidden=!done
    $('.score').classList.toggle('lost',p==='blast'||(done&&!r.win))
    $('#goal').textContent='目標 '+mult(s.target)
    $('#target').value=mult(s.target)
    $('#stake').value=String(s.stake)
    $('#stake').style.width=(String(s.stake).length+.35)+'ch'
    $('#auto').textContent=s.auto?'自動 · '+s.count+' 局':'自動'
    $$('#tabs button').forEach((b,i)=>{
      b.classList.toggle('sel',!!i===s.auto);b.setAttribute('aria-pressed',String(!!i===s.auto))
    })
    $$('.step button,.step input,#tabs button').forEach(el=>el.disabled=!ready)
    $('#recent').innerHTML=a.history.slice(0,5).map((item,i)=>
      '<button data-do="record" data-id="'+item.id+'" class="'+(item.rate>=1000?'rare':item.rate>=500?'high':i===0?'latest':'')+'" aria-label="第 '+item.id+' 局 '+mult(item.rate)+'">'+mult(item.rate)+'</button>').join('')
    const btn=$('#action')
    btn.classList.toggle('take',active)
    const transitioning=done && s.remaining>0 && p!=='between'
    btn.disabled=transitioning || (!ready&&!active&&!done&&!['countdown','escape'].includes(p))
    btn.textContent=ready?(a.points<s.stake?'積分不足':s.auto?'自動開始':'開始逃生'):
      transitioning?'準備下一局':done?'下一局':active?'立即兌現':p==='countdown'?'取消出航':p==='escape'?'立即兌現':p==='blast'?'正在結算':'事件進行中'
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
    return '<div class="tabs sub">'+['history','help'].map(k=>button(k,pages[k],k===key?'sel':'')).join('')+'</div>'
  }
  function infoRows(list){
    return '<dl>'+list.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
  }
  const demoRecord=()=>account().history.find(h=>!h.example)||null
  function panelBody(key){
    const r=s.round,a=account(),locked=during()
    switch(key){
      case 'menu':return '<div class="menu-list">'+row('lobby','log','返回主選單',locked?'保留進度':'')+row('help','info',pages.help)+row('history','log','航程紀錄')+
        row('trial','trial',s.trial?'切回模擬模式':'切換試玩模式',s.trial?'模擬積分':'獨立積分',locked)+
        (review?row('scenario','preview','試看情境',Voyage.scenarios[s.scenario],locked):'')+row('replenish','reset','重設積分','',locked)+
        '</div><p class="fine">'+(locked?'已暫停，關閉後繼續本局。':'兩種模式皆為本機模擬，積分無現金價值。')+'</p>'
      case 'help':return tabs(key)+'<div class="lesson chase"></div>'+
        '<h4>01　設定航程</h4><p>點數字可直接輸入。選擇 1.10× 到 10.00× 的目標，每局投入 10 到 10,000 點。自動模式可設定局數。</p>'+
        '<h4>02　甩開巨鯊</h4><p>倍率會隨時間上升。可提前兌現，或等達標自動兌現。深淵巨口期間暫停操作，脫險或獲救後繼續，爆炸則結束。</p>'+
        '<h4>03　查看結果</h4><p>達標時領回投入積分乘以兌現倍率，無條件捨去小數。被追上會失去本局投入。停止自動只取消後續航程。</p>'+
        '<p class="fine">本機試玩，積分沒有現金價值。</p>'
      case 'history':return tabs(key)+'<h4>近期航程</h4><p class="fine">本分頁最多保留 30 局。點選紀錄查看細節。</p>'+
        '<div class="records">'+a.history.map(h=>'<button data-do="record" data-id="'+h.id+'"><span>#'+h.id+
        '</span><small class="'+(h.example?'':h.win?'plus':'minus')+'">'+(h.example?'範例':diff(h)+' 點')+'</small><b>'+mult(h.rate)+'</b> ›</button>').join('')+'</div>'
      case 'detail':{
        const h=selected
        if(h.example)return '<h4>第 '+h.id+' 局</h4>'+infoRows([['範例倍率',mult(h.rate)]])+
          '<p class="fine">這是首次進入時的示例，未計入積分。完成一局後可查看自己的航程。</p>'+button('history','返回紀錄')
        return '<h4>第 '+h.id+' 局　'+(h.win?'逃生成功':'遭到追擊')+'</h4>'+
          infoRows([['時間',new Date(h.time).toLocaleString('zh-TW',{hour12:false})],['模式',h.auto?'自動':'手動'],
            ['航程',Voyage.scenarios[h.demo]+' · '+(h.event?Voyage.paths[h.path]:'一般追逐')],['目標倍率',mult(h.target)],
            [h.win?'兌現倍率':'停止倍率',mult(h.rate)],['投入 / 領回',fmt(h.stake)+' / '+fmt(h.returned)],['淨變化',diff(h)+' 點']])+
          button('history','返回紀錄')
      }
      case 'auto':return '<p>每局投入 '+fmt(s.stake)+' 點，目標 '+mult(s.target)+'。隨時可以停止後續航程。</p>'+
        '<div class="choices">'+[3,5,10,20].map(n=>button('batch'+n,n+' 局',n===s.count?'sel':'')).join('')+'</div>'+button('manual','切回手動','plain')
      case 'scenario':return '<p>只套用到下一局。事件演示會將目標設為 2.00×，請等待事件觸發。</p><div class="choices">'+
        Object.entries(Voyage.scenarios).filter(([k])=>k!=='normal').map(([k,v])=>button('set-'+k,v,s.scenario===k?'sel':'')).join('')+'</div>'
      case 'trial':return '<p>切換後使用另一組積分和紀錄。兩邊的進度會分別保留在本分頁。</p>'+button('toggleTrial',s.trial?'回到模擬模式':'進入試玩模式')
      case 'replenish':return '<p>將目前模式的虛擬積分重設為 10,000 點。航程紀錄會保留。</p>'+button('refill','重設為 10,000 點')
      case 'pending':return '<div class="ring"></div><h3>'+(s.auto?'自動':'手動')+'出航確認中</h3><p>第 '+r.id+' 局 · 正在確認 '+fmt(r.stake)+' 點</p>'+
        '<p class="fine">本機模擬，確認後扣除積分</p>'+(s.auto?button('stop','停止自動航行','plain'):'')
      case 'timeout':return '<p>第 '+r.id+' 局仍在等待確認，尚未扣點。請先查詢狀態，避免重複送出。</p>'+button('query','查詢狀態')+button('cancel','取消未成立航程','plain')
      case 'offline':return '<div class="disconnect">'+icon('offline')+'</div><p>'+(r?'已保留第 '+r.id+' 局進度。':'已暫停出航。')+'重新連線後可繼續，不會重複扣點。</p>'+
        button('connect','重新連線')+'<p id="status" role="status"></p>'
      case 'pause':return '<p>已保留本局進度和積分。</p>'+button('close','繼續航行')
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
    panel.innerHTML='<div class="sheetname"><h2 id="heading">'+pages[key]+'</h2>'+
      (noClose?'':'<button data-do="close" aria-label="關閉">×</button>')+'</div><div class="inside">'+panelBody(key)+'</div>'
    if(!panel.open)panel.showModal()
    panel.scrollTop=0
    panel.querySelector('button')?.focus({preventScroll:true})
  }
  function update(key,value){
    if(s.phase!=='ready')return
    const lo=key==='target'?110:10,hi=key==='target'?1000:10000
    if(!Number.isFinite(value)||value<lo||value>hi)toast(key==='target'?'請輸入 1.10 至 10.00 倍':'請輸入 10 至 10,000 點')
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
      if(!navigator.onLine&&location.protocol!=='file:'&&!s.round?.interrupted){$('#status').textContent='裝置仍離線，請檢查連線後再試。';return}
      return resume()
    }
    if(k==='query')return action()
    if(k==='cancel')return reset()
    if(k==='stop'){
      stop()
      if(s.phase==='run'||s.round?.paid)toast('已取消後續航程')
      return
    }
    if(k==='action'){
      audio.unlock()
      $('#notice').hidden=true
      if(s.phase==='ready'&&s.stake>account().points)return show('replenish')
      if(s.phase==='countdown')return reset()
      return action()
    }
    if(during())return
    if(k==='manual')s.auto=false
    if(k.startsWith('batch')){s.auto=true;s.count=Number(k.slice(5))}
    if(k.startsWith('set-')){
      s.scenario=k.slice(4)
      if(s.scenario!=='random')s.target=200
      toast('下一局 · '+Voyage.scenarios[s.scenario])
    }
    if(k==='toggleTrial'){s.trial=!s.trial;reset()}
    if(k==='refill'){account().points=10000;reset();toast('已重設為 10,000 點')}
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
    if(!theatre||game.hidden)return
    try{theatre.frame(s.phase,s.rate,landscape,dt,force)}catch{useFallback()}
  }
  bindGameView(wide=>{
    landscape=wide
    if(!booting){game.dataset.screen=screen();paint()}
  })
  addEventListener('resize',()=>paint())
  const review=new URLSearchParams(location.search).get('review')==='1'
  const orientation=$('#orientation'),sound=$('#sound')
  function backToLobby(){
    history.replaceState(null,'',location.pathname+location.search)
    selectPage()
  }
  $('#loadBack').onclick=backToLobby
  function selectPage(){
    const inGame=location.hash==='#bonus'
    if(panel.open){panel.close();openPage=''}
    if(!inGame){
      audio.pause(true);theatre?.save();save()
      $('#viewTools').append(sound,orientation)
      $('#prizeHint').textContent=during()?'繼續上次航程':'設定倍率，適時兌現'
    }else{
      $('#toolbar').insertBefore(sound,$('[data-do=help]'))
      $('#toolbar').insertBefore(orientation,$('[data-do=help]'))
    }
    lobby.hidden=inGame;game.hidden=!inGame
    lastTime=performance.now()
    if(inGame&&booting&&!loading)loadStage()
    if(inGame&&!booting){
      if(!during())audio.pause(false)
      render();paint()
      if(!panel.open&&during())show('pause')
    }
  }
  // Every entry starts on the picker. Only an explicit choice resumes a saved voyage.
  if(location.hash==='#bonus')history.replaceState(null,'',location.pathname+location.search)
  addEventListener('hashchange',selectPage)
  $('#prizeLink').addEventListener('click',()=>audio.unlock())
  selectPage()
  setupLobby(account,()=>landscape)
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
  function loadLogo(){
    let lang=new URLSearchParams(location.search).get('lang')
    try {
      if(!lang) lang=sessionStorage.getItem('cms-zh-preview')==='1'?'zh':localStorage.getItem('v7.locale')
    } catch {}
    if(!Object.hasOwn(EVENT_CONFIG.logos,lang))lang='zh'
    const logo=EVENT_CONFIG.logos[lang]
    for(const img of $$('.brand')){
      img.src=logo
      img.alt=({en:'Shark Rush',ko:'샤크 러시',th:'ชาร์ก รัช'})[lang]||'巨鯊狂襲'
    }
  }
  function useFallback(){
    if(fallback)return
    fallback=true;theatre=null
    $('#stage').dataset.renderer='stills'
    toast('3D 暫時無法載入，已切換為插畫模式')
  }
  canvas.addEventListener('webglcontextlost',useFallback)
  async function loadStage(){
    loading=true
    function progress(n){
      $('#loadbar div').style.width=n+'%'
      $('#loading').textContent='3D 快艇整備中　'+n+'%'
    }
    const started=performance.now()
    progress(5)
    try{
      const {createBonus}=await import('./bonus.js?v=sr10')
      progress(24)
      const ready=await createBonus(canvas,progress)
      if(!fallback){
        theatre=ready
        $('#stage').dataset.renderer='webgl'
        paint()
      }
    }catch{useFallback()}
    progress(100)
    await new Promise(resolve=>setTimeout(resolve,Math.max(0,560-(performance.now()-started))))
    booting=false
    $('#splash').remove()
    if(!game.hidden){
      audio.pause(false);render();paint()
      if(!panel.open&&during())show('pause')
    }
    lastTime=performance.now();requestAnimationFrame(frame)
  }
  loadLogo()
})()
