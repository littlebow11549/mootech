// Keep navigation inside the current event and reuse its active language.
function setupLobby(account){
  const {t,number:fmt}=SharkText
  const get=id=>document.getElementById(id)
  const link=get('freeLink'),panel=get('panel')
  bindGreeting(get('lobby'),panel)
  function route(){
    link.href=SharkText.gameLink('free.html#chase')
  }
  route()
  window.SharkAssets?.attachMenu()
  let page=''
  function present(key,content){
    page=key;panel.className=''
    panel.innerHTML='<div class="sheetname"><h2 id="heading"></h2><button aria-label="'+t('close')+'">×</button></div><div class="inside">'+content+'</div>'
    get('heading').textContent=t(key)
    panel.querySelector('button').onclick=()=>panel.close()
    if(!panel.open)panel.showModal()
    panel.scrollTop=0
  }
  get('guide').onclick=()=>present('guide',
    '<h4>'+t('chase')+'</h4><p>'+t('guideChase')+'</p><p>'+t('guideBoost')+'</p><p>'+t('guideCoins')+'</p>'+
    '<h4>'+t('bonus')+'</h4><p>'+t('guideBonus')+'</p>')
  get('logbook').onclick=()=>{
    let best
    try{best=JSON.parse(localStorage.getItem('shark.free.'+new Date().toLocaleDateString('sv-SE'))||'[]')[0]}catch{}
    const a=account(),records=a.history.filter(r=>!r.example)
    present('log','<h4>'+t('bestChase')+'</h4><p>'+
      (best?t('score',fmt(best.score))+' · '+fmt(best.dist)+' m':t('noChase'))+'</p>'+
      '<h4>'+t('bonusBalance')+'</h4><p>'+t('pts',fmt(a.points))+'</p>'+
      (records.length?'<dl>'+records.slice(0,5).map(r=>'<div><dt>#'+Number(r.id)+'　'+(r.rate/100).toFixed(2)+'×</dt><dd>'+t('pts',(r.win?'+':'')+fmt(r.returned-r.stake))+'</dd></div>').join('')+'</dl>':'<p>'+t('noBonus')+'</p>')+
      '<p class="fine">'+t('savedWhere')+'</p>')
  }
  addEventListener('shark:locale',()=>{
    route()
    if(panel.open&&!get('lobby').hidden)get(page==='log'?'logbook':'guide').onclick()
  })
}

// The authored render is the first paint and fallback for limited devices.
// Switch to the live 3D layers only after the first successful frame.
function bindGreeting(lobby,panel){
  const video=lobby.querySelector('.greeting video')
  const air=lobby.querySelector('.reef-air')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  // Resolve here because CSS variables otherwise use the stylesheet's directory.
  const harbor=new URL(EVENT_CONFIG.images.harbor,document.baseURI)
  lobby.style.setProperty('--panorama','url("'+harbor.href+'")')
  const cover=lobby.querySelector('.greeting img')
  if(cover.getAttribute('src')!==EVENT_CONFIG.images.greeting)cover.src=EVENT_CONFIG.images.greeting
  video.muted=true
  video.addEventListener('playing',()=>video.classList.add('ready'))
  video.addEventListener('error',()=>video.classList.remove('ready'))

  // Low-contrast trails behind the controls. Their height follows the game
  // viewport, including the landscape phone layout.
  for(let side of ['left','right']){
    for(const [i,offset] of [2.5,4.5,3.6,7.6,6.2,8.3].entries()){
      const bead=document.createElement('i')
      bead.style[side]=offset+'%'
      bead.style.animationDelay=-(i*1.47+(side==='right'?2.38:0))+'s'
      air.append(bead)
    }
  }
  function isActive(){
    return !lobby.hidden&&!panel.open&&!document.hidden&&!reduce.matches
  }
  let live,requested=false,unavailable=!window.WebGL2RenderingContext
  let artReady=!window.SharkAssets||window.SharkAssets.complete
  const backdrop=lobby.querySelector('.wave-cover')
  function fallback(){
    unavailable=true;live=null
    backdrop.classList.remove('live')
    backdrop.querySelector('.live-harbor')?.remove()
    sync()
  }
  function sync(){
    const active=artReady&&isActive()
    const save=navigator.connection?.saveData
    live?.setRunning(active)
    if(active&&!requested&&!unavailable&&!save){
      requested=true
      const entry=SharkText.art?'./free/parade.js?v=sr23':'./menu/live.js?v=sr23'
      import(entry)
        .then(m=>m.liveMenu(backdrop,()=>video.currentTime||0,fallback))
        .then(r=>{live=r;sync()}).catch(fallback)
    }
    air.classList.toggle('moving',active)
    // While the first 3D frame is being built the still is already painted.
    // The film is only a fallback after a real failure, never a racing request.
    if(!active||!unavailable||live||save){
      video.pause()
      return
    }
    if(!video.src)video.src=EVENT_CONFIG.videos.greeting
    if(video.paused&&!video.error)video.play().catch(()=>{})
  }
  const state=new MutationObserver(sync)
  state.observe(lobby,{attributes:true,attributeFilter:['hidden']})
  state.observe(panel,{attributes:true,attributeFilter:['open']})
  // Native looping on WebKit/GStreamer can seek before the final lunge.
  // Replay only after the full clip and only if the menu is still active.
  video.addEventListener('ended',sync)
  // Some players stall after the first decoded frame of a range request.
  // Leave slow starts alone and allow only one recovery per page.
  let retried=false
  video.addEventListener('stalled',()=>{
    if(retried||video.paused||video.error||video.readyState>=video.HAVE_FUTURE_DATA)return
    if(video.currentTime<=0||video.currentTime>=.5||!isActive())return
    retried=true
    video.pause()
    video.currentTime=0
    sync()
  })
  reduce.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  addEventListener('pagehide',()=>{live?.setRunning(false);video.pause()})
  addEventListener('pageshow',sync)
  if(!artReady)window.SharkAssets.ready.then(ok=>{artReady=ok;sync()})
  sync()
}
