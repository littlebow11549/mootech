// One mountain, two depths. Powder blows past the ridges behind the game,
// while a few nearby flakes cross the ice below the climber and HUD.
import {reduced} from './effects.js?v=sl043'
import {alpineScene} from './alpine.js?v=sl05'
import {setWind,setBreeze} from './sound.js?v=sl05'

const farSnow=document.querySelector('#snow')
const nearSnow=document.querySelector('#flurry')
const flag=document.querySelector('.summit')
const field=document.querySelector('#stage')
const far=farSnow.getContext('2d'), near=nearSnow.getContext('2d')
const preference='summit-limit:pause-snow'
let paused=false, visible=true, raf, last, elapsed=0
let altitude=0, intensity=0, first=true, width, height, wallW, wallH, area
let overBudget=0
const dialogBox=document.querySelector('#popup')
const snowflakes=[]
const landscape=alpineScene()
const clamp=n=>Math.max(0,Math.min(1,n))
try{paused=localStorage.getItem(preference)==='on'}catch{}
export function snowPaused(){return paused}
export function toggleSnow(){
  paused=!paused
  try{localStorage.setItem(preference,paused?'on':'off')}catch{}
  refreshSnow()
}

// A soft, tapered snow grain and a low-contrast pocket of drifting powder.
// Build once, then keep the same particles even when intensity changes.
function sprite(w,h,glow){
  const sheet=document.createElement('canvas')
  sheet.width=w
  sheet.height=h
  const brush=sheet.getContext('2d')
  if(!brush)return sheet
  brush.scale(w/2,h/2)
  const shade=brush.createRadialGradient(1,1,0,1,1,1)
  shade.addColorStop(0,'#fff')
  shade.addColorStop(glow ? .35 : .63,glow?'#d9f6ff80':'#f4fdffed')
  shade.addColorStop(1,'#c8f1ff00')
  brush.fillStyle=shade
  brush.fillRect(0,0,2,2)
  return sheet
}
const grain=sprite(48,16,false), powder=sprite(192,52,true)
function setup(canvas,ctx,w,h,scale){
  canvas.width=Math.round(w*scale)
  canvas.height=Math.round(h*scale)
  ctx.setTransform(scale,0,0,scale,0,0)
}
function measureSnow(){
  width=farSnow.clientWidth
  height=farSnow.clientHeight
  wallW=nearSnow.clientWidth
  wallH=nearSnow.clientHeight
  landscape.resize()
  area=Math.min(2.8,Math.max(.6,width*height/310000))
  if(!far||!near||!width||!height)return
  setup(farSnow,far,width,height,Math.min(1.5,window.devicePixelRatio,Math.sqrt(1450000/(width*height))))
  setup(nearSnow,near,wallW,wallH,Math.min(1.75,window.devicePixelRatio))
  const capacity=Math.ceil(area*340)+Math.ceil(wallW*wallH/2450)
  while(snowflakes.length<capacity){
    snowflakes.push({x:Math.random(),y:Math.random(),depth:Math.random(),
      phase:Math.random()*Math.PI*2,drift:Math.random()-.5})
  }
  refreshSnow()
}
function drawSnow(dt){
  const level=intensity, t=elapsed
  const incident=!!field.dataset.incident
  const breeze=incident?0:landscape.windAt(t)
  const wind=field.dataset.wind==='left'?-1:1
  const gust=.5+.3*Math.sin(t*2.31)+.2*Math.sin(t*4.1+.3)
  const drift=(field.dataset.wind?175:8)+level*(112+level*260)*(.85+.42*gust)+breeze*(185-92*level)
  const fall=38+95*level
  const storm=level*level
  landscape.draw(t,dt,level,breeze,incident,overBudget>8)
  setBreeze(incident||field.classList.contains('resting')?0:breeze)
  far.clearRect(0,0,width,height)
  near.clearRect(0,0,wallW,wallH)
  // Long, transparent spindrift billows blow out from the windward edge.
  if(level>.16){
    for(let n=0;n<8;n++){
      const span=width*.68, x=(t*(48+n*10)+width*n*.3819)%(width+span)-span
      const y=height*(.038+.112*n)+Math.sin(t*.93+n*17)*19
      far.globalAlpha=storm*(.27+.15*gust)
      far.drawImage(powder,wind<0?width-span-x:x,y-span*.085,span,span*.19)
    }
  }

  const backCount=area*(66+119*level+154*storm)
  const frontCount=wallW*wallH/2450*(.05+.32*level+.63*storm)
  // All grains share the prevailing wind. The nearer ones travel faster
  // and leave a longer glint. Integrating delta avoids a jump at each ledge.
  const angle=Math.atan2(fall,wind*drift)
  const c=Math.cos(angle),s=Math.sin(angle)
  function layer(ctx,w,h,count,offset,close){
    if(w<=0||h<=0)return
    const scale=ctx.canvas.width/w
    ctx.setTransform(c*scale,s*scale,-s*scale,c*scale,0,0)
    for(let i=0;i<count;i++){
      const particle=snowflakes[i+offset]
      const {depth:d,phase,drift:j}=particle
      const speed=(close?1.22:.37)+d*.82
      const eddy=Math.sin(t*(1+j)+phase)
      const vx=(drift+eddy*(13+level*26))*speed*wind
      const vy=(fall+15*eddy+level*(j*97+21*Math.sin(t*3.1+phase)))*speed
      particle.x=(particle.x+1+dt*vx/(w+48))%1
      particle.y=(particle.y+1+dt*vy/(h+32))%1
      const x=particle.x*(w+48)-24, y=particle.y*(h+32)-16
      let a=Math.min(1,(count-i)/Math.min(10,count))*(.52+.44*d)
      if(close){
        // Fade before the multiplier column and above/below the field.
        a*=.8*clamp((.77-x/w)*12)*clamp(y/26)*clamp((h-y)/28)
      }
      if(a<=0)continue
      const size=close ? 3.6+4.1*d : 1.8+d*3.7
      const length=size+drift*speed*(.012+d*.017)*(.45+.55*level)
      ctx.globalAlpha=a
      ctx.drawImage(grain,c*x+s*y-length/2,c*y-s*x-size/2,length,size)
    }
    ctx.setTransform(scale,0,0,scale,0,0)
  }
  layer(far,width,height,backCount,0,false)
  layer(near,wallW,wallH,frontCount,Math.ceil(area*340),true)
}
function snowTick(now){
  const ms=now-last
  // Protect the actor's 24 fps animation on slower phones. Only reduce
  // redraw frequency, never the wind speed, density or the number of poses.
  if(ms>58)overBudget=Math.min(24,overBudget+3)
  if(ms>=(overBudget>8 ? 48 : 32)){
    if(ms<54)overBudget=Math.max(0,overBudget-1)
    const dt=Math.min(ms,85)*.001
    last=now
    elapsed+=dt
    intensity+=(altitude-intensity)*(1-Math.exp(-dt*6))
    // Give high-cost storm frames priority over the faraway, nearly
    // obscured backdrop on phones that are already missing frames.
    if(!field.dataset.incident||overBudget<9)drawSnow(dt)
    else setBreeze(0)
  }
  raf=requestAnimationFrame(snowTick)
}
function refreshSnow(){
  cancelAnimationFrame(raf)
  const moving=!field.inert&&!paused&&!reduced.matches&&!dialogBox.open&&visible&&!document.hidden
  field.classList.toggle('still-weather',paused||reduced.matches)
  field.classList.toggle('resting',!moving)
  for(const anim of flag.getAnimations?.()||[])anim.updatePlaybackRate?.(1+altitude*4.9)
  if(!moving)setBreeze(0)
  if(!visible||document.hidden||!far||!near||!width||!height)return
  if(!moving)intensity=altitude
  if(first||field.inert)return
  drawSnow(0)
  if(moving){
    last=performance.now()
    raf=requestAnimationFrame(snowTick)
  }
}

export function weatherAt(steps,total){
  const next=clamp(steps/total)
  if(!first && altitude===next)return
  if(first)intensity=next
  first=false
  altitude=next
  farSnow.dataset.ledge=steps
  document.body.style.setProperty('--storm',next)
  setWind(next)
  refreshSnow()
}
window.addEventListener('resize',measureSnow)
document.addEventListener('visibilitychange',refreshSnow)
reduced.addEventListener('change',refreshSnow)
new MutationObserver(measureSnow).observe(field,{attributes:true,attributeFilter:['inert']})
new MutationObserver(refreshSnow).observe(dialogBox,{attributes:true,attributeFilter:['open']})
if(window.IntersectionObserver){
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    refreshSnow()
  }).observe(field)
}
measureSnow()
