// Each advance comes from module evaluation, a completed GLB, or the first
// rendered frame. Cached assets don't start a second, artificial load.
window.SharkLoading=(()=>{
  const el=document.getElementById('splash')
  const mode=el.dataset.mode,bar=document.getElementById('loadbar')
  const label=document.getElementById('loading')
  let percent=0,began,shown=false
  function update(value){
    if(!shown)return
    percent=Math.max(percent,Math.min(100,Math.round(value)))
    bar.setAttribute('aria-valuenow',String(percent))
    bar.style.setProperty('--progress',percent+'%')
    label.textContent=SharkText.t('loadingRun')+' · '+percent+'%'
  }
  function begin(){
    if(shown)return
    el.style.setProperty('--loading-scene','url("'+EVENT_CONFIG.images[mode+'Loading']+'")')
    shown=true;began=performance.now()
    el.hidden=false;update(5)
  }
  async function end(){
    update(100)
    const remaining=Math.max(205,860-(performance.now()-began))
    await new Promise(resolve=>setTimeout(resolve,remaining))
    el.hidden=true;shown=false
  }
  function cancel(){el.hidden=true;shown=false}
  function failed(){
    cancel()
    const go=document.getElementById('go')
    document.getElementById('classic').href=SharkText.gameLink('play.html')
    document.getElementById('tip').dataset.text='failed'
    go.dataset.text='restart'
    go.disabled=false
    go.onclick=()=>{
      // An explicit retry should return to Chase. Ordinary refreshes open the lobby.
      history.replaceState(null,'',SharkText.gameLink('free.html')+'#retry')
      location.reload()
    }
    SharkText.paint()
  }
  addEventListener('shark:locale',()=>update(percent))
  if(mode==='chase')begin()
  return {begin,update,end,cancel,failed}
})()
