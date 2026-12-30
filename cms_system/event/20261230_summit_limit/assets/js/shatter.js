import {showPose} from './ascent.js?v=sl10'
import {iceFilm as film,drawIceFrame} from './ice-art.js'
import {effect,speak} from './sound.js?v=sl05'
import {playRate,reduced,relativeRect,position} from './effects.js?v=sl10'

const block=new Image(),tumble=new Image()
let atlas,loading=false
export async function loadShatter(){
  if(reduced.matches||loading||atlas) return
  loading=true
  const {images,shatter}=window.EVENT_CONFIG
  block.src=images.ice
  tumble.src=images.tumble
  try{
    // Decode off the animation path. An <img> can incur a second full WebP
    // decode on the first drawImage, delaying the very first crack.
    const response=await fetch(shatter)
    if(!response.ok||!window.createImageBitmap)return
    const bitmap=await createImageBitmap(await response.blob())
    if(bitmap.width===film.width*film.cols && bitmap.height===film.height*film.count/film.cols){
      atlas=bitmap
    }else bitmap.close()
  }catch{ /* The original vector timeline remains playable. */ }
  finally{loading=false}
}

// At normal speed show every cel. At higher rates, process every impact cue.
function playFrames(paint){
  return new Promise((resolve,reject)=>{
    let frame=0,last=0,id,accumulated=0
    const interval=1000/film.fps
    function clean(){
      cancelAnimationFrame(id)
      document.removeEventListener('visibilitychange',resume)
    }
    function tick(time){
      if(document.hidden) return
      if(last)accumulated+=playRate===1?Math.min(time-last,2*interval):Math.min(time-last,100)*playRate
      last=time
      while(frame===0||accumulated>=interval){
        if(frame===film.count||reduced.matches){clean();resolve();return}
        if(frame>0) accumulated-=interval
        try {paint(frame++)}catch(e){clean();reject(e);return}
        if(playRate===1){accumulated=Math.min(interval,accumulated);break}
      }
      id=requestAnimationFrame(tick)
    }
    function resume(){
      cancelAnimationFrame(id)
      last=0
      if(!document.hidden) id=requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange',resume)
    resume()
  })
}

export async function shatter(tile){
  tile.classList.add('broken')
  if(reduced.matches){effect('break');speak('fall');return}
  const scene=document.querySelector('#stage'),hero=document.querySelector('#hero')
  const sprite=document.querySelector('#sprite'), board=document.querySelector('#board')
  const canvas=document.createElement('canvas')
  const {width,height,cols,impact}=film
  canvas.width=width
  canvas.height=height
  canvas.id='fracture'
  canvas.setAttribute('aria-hidden','true')
  const pen=canvas.getContext('2d')
  const sheetReady=!!atlas, posesReady=tumble.naturalWidth>0
  canvas.dataset.source=sheetReady?'atlas':'vector'
  scene.append(canvas)
  scene.classList.add('impact')
  hero.classList.add('falling')
  const turn=posesReady&&scene.classList.contains('equipped')
  if(posesReady&&!turn) hero.classList.add('moving')
  let lift
  function align(){
    board.style.translate=''
    position(tile)
    const box=relativeRect(tile)
    const sx=box.width*.98/120,sy=box.height*.94/80
    const x=box.x+box.width/2,y=box.y+box.height/2
    scene.style.setProperty('--hit-x',x+'px')
    scene.style.setProperty('--hit-y',y+'px')
    canvas.style.cssText='width:'+width*sx+'px;height:'+height*sy+'px;left:'+(x-film.x*sx)+'px;top:'+(y-film.y*sy)+'px'
    lift=box.height
  }
  try {
    align()
    window.addEventListener('resize',align)
    await playFrames(f=>{
      if(f===0) effect('crack')
      if(f===impact)effect('break')
      // Solid ice goes behind the climber. Only the flying chips pass in front.
      if(f===impact+2)canvas.classList.add('spill')
      if(f===impact+10) speak('fall')
      if(sheetReady){
        pen.clearRect(0,0,width,height)
        pen.drawImage(atlas,(f%cols)*width,Math.floor(f/cols)*height,width,height,0,0,width,height)
      }else drawIceFrame(pen,block,f)
      canvas.dataset.frame=f
      if(turn&&f<6)showPose(29-f)
      else if(posesReady){
        hero.classList.add('moving')
        const i=f<7?0:f<10?1:f<13?2:f<16?3:f<20?4:5
        sprite.style.backgroundPosition=(i%3)*50+'% '+Math.floor(i/3)*100+'%'
      }
      const t=Math.max(0,f-impact)
      // Rising recoil followed by a gravity-driven fall, in ledge heights.
      hero.style.translate='0 '+((.023*t*t-.19*t-Math.min(f/8,1)*.28)*lift)+'px'
      hero.style.opacity=Math.max(0,Math.min(1,(19-t)/6))
      if(f>=impact&&t<=5) board.style.translate=[3,-3,2,-1,1,0][t]+'px 0'
    })
  }finally{
    window.removeEventListener('resize',align)
    board.style.translate=''
    scene.classList.remove('impact')
    hero.classList.remove('falling','moving')
    hero.style.opacity=0
    hero.style.translate=''
    sprite.style.backgroundPosition=''
    delete hero.dataset.frame
    canvas.remove()
  }
}
