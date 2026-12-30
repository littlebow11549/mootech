// Each advance comes from module evaluation, a completed GLB, or the first
// rendered frame. Cached assets don't start a second, artificial load.
window.SharkLoading=(()=>{
  const el=document.getElementById('splash')
  const mode=el.dataset.mode,bar=document.getElementById('loadbar')
  const label=document.getElementById('loading')
  const scene=document.getElementById('loadingScene')
  let percent=0,began,shown=false,painted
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
    shown=true;began=performance.now()
    el.hidden=false;update(5)
    // The first visible frame can be later than the initial fetch, especially on a cold cache.
    painted=scene.decode?scene.decode().then(()=>new Promise(done=>{
      requestAnimationFrame(()=>requestAnimationFrame(()=>done(performance.now())))
    })).catch(()=>began):Promise.resolve(began)
  }
  async function end(){
    if(!shown)return
    let timer
    // A missing illustration must never block a playable game.
    const since=await Promise.race([painted,new Promise(done=>{timer=setTimeout(()=>done(began),1200)})])
    clearTimeout(timer)
    if(!shown)return
    update(100)
    const remaining=Math.max(205,1200-(performance.now()-since))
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
  if(mode==='chase'){
    // Size the frame before the ES module graph and GLB downloads finish.
    bindGameView(()=>window.dispatchEvent(new Event('shark:rotate')))
    begin()
  }
  return {begin,update,end,cancel,failed}
})()
