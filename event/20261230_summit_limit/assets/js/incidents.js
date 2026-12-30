// Two short 2D scenes. Prepaint the illustrated shapes once, then move them in
// mountain coordinates. The particles do not consume the game's random draws.
import {reduced} from './effects.js?v=sl043'
import {snowPaused} from './weather.js?v=sl05'
import {effect} from './sound.js?v=sl05'
import {t} from './words.js?v=sl05'
import {incidentPainter} from './incident-painter.js?v=sl04'

// On double-density screens a full storm can take several display frames on
// the main thread. Keep input and the 24 fps pose animation independent of it.
let artist,failedWorker=false,sceneId=0
function incidentScene(canvas,kind){
  const view=canvas.getContext('2d')
  if(!view)return null
  let id,size,init,pending,local,last=0
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    const density=local?1:1.35
    const dpr=Math.min(window.devicePixelRatio||1,density,Math.sqrt(415000/(w*h)))
    size=[w,h,dpr]
    canvas.width=Math.max(1,Math.round(w*dpr))
    canvas.height=Math.max(1,Math.round(h*dpr))
    id=++sceneId
    init=true
    local?.resize(...size)
  }
  function fallback(){
    artist?.terminate()
    artist=null
    failedWorker=true
    local=incidentPainter(canvas,kind)
    resize()
    if(!document.hidden)local.paint(last)
  }
  if(failedWorker||!window.OffscreenCanvas||!window.Worker)fallback()
  else{
    resize()
    try{
      artist??=new Worker(new URL('./incident-painter.js?v=sl04',import.meta.url),{type:'module'})
      artist.onerror=e=>{e.preventDefault();fallback()}
      artist.onmessage=({data})=>{
        if(data.id===id){
          pending=false
          if(!document.hidden){
            view.clearRect(0,0,canvas.width,canvas.height)
            view.drawImage(data.image,0,0)
          }
        }
        data.image.close()
      }
    }catch{fallback()}
  }
  function paint(t){
    last=t
    if(local){local.paint(t);return}
    if(pending&&!init)return
    artist.postMessage(init?{id,t,kind,size}:{id,t})
    init=false
    pending=true
  }
  function dispose(){
    if(!artist)return
    artist.onmessage=e=>e.data.image.close()
    artist.onerror=null
    artist.postMessage({dispose:true})
  }
  return {paint,resize,dispose}
}

export async function showIncident(event){
  if(!event)return
  const {kind,row,from,to}=event
  const left=to<from
  const canvas=document.querySelector('#incident'), notice=document.querySelector('#notice')
  const stage=document.querySelector('#stage')
  const quiet=()=>reduced.matches||snowPaused()
  const duration=kind==='avalanche'?1810:1970
  let alignCue
  stage.dataset.incident=kind
  // Leave the entire camp approach clear, including the trek back to camp.
  notice.classList.toggle('above',row===0||(kind==='avalanche'&&row===1))
  if(kind==='blizzard'){
    const source=stage.querySelector('.wind-origin'),target=stage.querySelector('.wind-target')
    const cue=stage.querySelector('#windCue')
    // Put the last arrow below the ledge, clear of the logo and gauge.
    // Keep it aligned even with reduced motion, where there is no climb loop.
    alignCue=()=>{
      const start=source.getBoundingClientRect(),end=target.getBoundingClientRect(),parent=stage.getBoundingClientRect()
      cue.style.left=((start.x+end.x+start.width)/2-parent.x)+'px'
      cue.style.top=(start.y+start.height*(row===6?1.34:-.48)-parent.y)+'px'
    }
    alignCue()
    window.addEventListener('resize',alignCue)
    stage.dataset.wind=left?'left':'right'
  }
  notice.hidden=false
  const action=kind==='avalanche' ? t(row===0?'stay':row===1?'backToBase':'drop') :
    t(left?'leftWind':'rightWind')
  notice.querySelector('span').textContent=t(kind)
  notice.querySelector('small').textContent=action
  effect(kind,1,quiet()?.55:1,kind==='blizzard'?(left?-.65:.65):0)
  let scene
  try{
    if(quiet()){
      await new Promise(resolve=>setTimeout(resolve,reduced.matches?1040:1260))
      return
    }
    canvas.hidden=false
    scene=incidentScene(canvas,kind)
    if(!scene){
      await new Promise(resolve=>setTimeout(resolve,1100))
      return
    }
    window.addEventListener('resize',scene.resize)
    await new Promise(resolve=>{
      let elapsed=0,previous,frameId,painted=-100
      function end(){
        document.removeEventListener('visibilitychange',resume)
        resolve()
      }
      function frame(now){
        if(document.hidden)return
        if(previous!=null)elapsed+=Math.min(84,now-previous)
        previous=now
        if(elapsed>=duration||quiet()){end();return}
        if(elapsed-painted>=30){
          const t=elapsed/duration
          try{scene.paint(t)}catch{end();return}
          const enter=Math.min(1,t*7),exit=Math.max(0,(t-.83)/.17)
          notice.style.opacity=String(Math.min(1,t*22,1-exit))
          notice.style.scale=String((1-.24*(1-enter)**2+.064*Math.sin(Math.PI*enter))*(1-.12*exit))
          painted=elapsed
        }
        frameId=requestAnimationFrame(frame)
      }
      function resume(){
        cancelAnimationFrame(frameId)
        previous=null
        if(!document.hidden)frameId=requestAnimationFrame(frame)
      }
      document.addEventListener('visibilitychange',resume)
      resume()
    })
  }catch{
    // A lost graphics context should never prevent settling this move.
    await new Promise(resolve=>setTimeout(resolve,600))
  }finally{
    if(scene){
      window.removeEventListener('resize',scene.resize)
      scene.dispose()
    }
    canvas.hidden=true
    canvas.width=canvas.height=1
    notice.hidden=true
    notice.classList.remove('above')
    notice.style.cssText=''
    notice.querySelector('span').textContent=''
    notice.querySelector('small').textContent=''
    if(alignCue)window.removeEventListener('resize',alignCue)
    delete stage.dataset.wind
    delete stage.dataset.incident
  }
}
