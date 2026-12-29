// Keep navigation inside the current event and reuse its active language.
function setupLobby(account,isWide){
  const get=id=>document.getElementById(id)
  const link=get('freeLink'),panel=get('panel')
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
