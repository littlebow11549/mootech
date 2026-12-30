// Each advance comes from module evaluation, a completed GLB, or the first
// rendered frame. Cached assets don't start a second, artificial load.
window.SharkLoading=(()=>{
  const el=document.getElementById('splash')
  const mode=el.dataset.mode,bar=document.getElementById('loadbar')
  const label=document.getElementById('loading')
  const scene=document.getElementById('loadingScene')
  let percent=0,shown=false,serial=0,painted,fitChase,playable=false
  function update(value){
    if(!shown)return
    percent=Math.max(percent,Math.min(100,Math.round(value)))
    bar.setAttribute('aria-valuenow',String(percent))
    bar.style.setProperty('--progress',percent+'%')
    label.textContent=SharkText.t('loadingRun')+' · '+percent+'%'
  }
  function begin(){
    if(shown)return
    const path=EVENT_CONFIG.images[mode+'Loading']
    if(scene.getAttribute('src')!==path)scene.src=path
    shown=true;percent=0;serial++
    el.hidden=false;update(5)
    // Keep the local fallback when this file is embedded without startup.js.
    // Normal entry has already fetched and decoded the entire image manifest.
    painted=window.SharkAssets?.ready||(
      scene.decode?scene.decode().then(()=>true,()=>true):Promise.resolve(true))
  }
  async function end(){
    if(!shown)return
    const run=serial
    const ok=await painted
    if(!shown||run!==serial)return
    if(!ok)throw Error('Chase art unavailable')
    update(100)
    // Draw after the real first frame. No minimum duration on a warm cache.
    await new Promise(resolve=>requestAnimationFrame(resolve))
    if(run===serial){
      cancel()
      playable=true
      fitChase?.()
    }
  }
  function cancel(){serial++;el.hidden=true;shown=false}
  function failed(){
    cancel()
    playable=false
    fitChase?.()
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
  if(mode==='chase'){
    // Size the frame before the ES module graph and GLB downloads finish.
    fitChase=bindGameView(()=>window.dispatchEvent(new Event('shark:rotate')),()=>playable)
    begin()
  }
  return {begin,update,end,cancel,failed}
})()
