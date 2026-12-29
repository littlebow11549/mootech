// Keep navigation inside the current event and reuse its active language.
function setupLobby(account,isWide){
  const get=id=>document.getElementById(id)
  const link=get('freeLink'),panel=get('panel')
  bindGreeting(get('lobby'),panel)
  function route(){
    const url=new URL('free.html#chase',location.href)
    const lang=new URLSearchParams(location.search).get('lang')
    if(lang)url.searchParams.set('lang',lang)
    if(isWide())url.searchParams.set('wide','1')
    link.href=url.href
  }
  route()
  get('orientation').addEventListener('click',route)
  function present(title,content){
    panel.className=''
    panel.innerHTML='<div class="sheetname"><h2 id="heading"></h2><button aria-label="關閉">×</button></div><div class="inside">'+content+'</div>'
    get('heading').textContent=title
    panel.querySelector('button').onclick=()=>panel.close()
    panel.showModal()
    panel.scrollTop=0
  }
  get('guide').onclick=()=>present('遊戲說明',
    '<h4>追逐模式</h4><p>看鯊魚往哪邊咬，往另一側閃。正面突襲時兩側都能躲。左右滑動、點按鈕或按方向鍵都可以。</p>'+
    '<p>成功閃躲能累積能量。滿格時按加速或空白鍵，獲得 3 秒無敵衝刺。被咬中或錯過閃躲時機就結算。</p>'+
    '<h4>獎金模式</h4><p>先設定投入積分和目標倍率。航行時可提前兌現，達標會自動領回積分。被追上會失去這一局投入的積分。</p>'+
    '<p class="fine">兩種模式分開記錄，試玩積分無現金價值。</p>')
  get('logbook').onclick=()=>{
    let best
    try{best=JSON.parse(localStorage.getItem('shark.free.'+new Date().toLocaleDateString('sv-SE'))||'[]')[0]}catch{}
    const fmt=n=>Number(n).toLocaleString('zh-TW')
    const a=account(),records=a.history.filter(r=>!r.example)
    present('我的紀錄','<h4>追逐模式 · 今日最佳</h4><p>'+
      (best?fmt(best.score)+' 分　'+fmt(best.dist)+' m':'今天還沒有追逐紀錄。')+'</p>'+
      '<h4>獎金模式 · 目前積分</h4><p>'+fmt(a.points)+' 點</p>'+
      (records.length?'<dl>'+records.slice(0,5).map(r=>'<div><dt>#'+Number(r.id)+'　'+(r.rate/100).toFixed(2)+'×</dt><dd>'+(r.win?'+':'')+fmt(r.returned-r.stake)+' 點</dd></div>').join('')+'</dl>':'<p>還沒有完成的航程。</p>')+
      '<p class="fine">追逐成績存在本機，獎金紀錄保留在目前分頁。</p>')
  }
}

// The greeting is a silent 3D render. One decoder only, independent of the
// in-game mixer and audio. The first frame stays underneath for slow starts,
// reduced motion, blocked autoplay and devices without H.264 support.
function bindGreeting(lobby,panel){
  const video=lobby.querySelector('.greeting video')
  const air=lobby.querySelector('.reef-air')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  // Resolve here because CSS variables otherwise use the stylesheet's directory.
  const harbor=new URL(EVENT_CONFIG.images.harbor,document.baseURI)
  lobby.style.setProperty('--panorama','url("'+harbor.href+'")')
  lobby.querySelector('.greeting img').src=EVENT_CONFIG.images.greeting
  video.muted=true
  video.addEventListener('playing',()=>video.classList.add('ready'))
  video.addEventListener('error',()=>video.classList.remove('ready'))

  // Low-contrast trails behind the controls. Their height follows the game
  // viewport, including the 90-degree phone layout.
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
  function sync(){
    const active=isActive()
    air.classList.toggle('moving',active)
    if(!active){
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
  addEventListener('pagehide',()=>video.pause())
  addEventListener('pageshow',sync)
  sync()
}
