// Keep navigation inside the current event and reuse its active language.
function setupLobby(account){
  const {t,number:fmt}=SharkText
  const get=id=>document.getElementById(id)
  const link=get('freeLink'),panel=get('panel')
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
