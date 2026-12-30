export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let context
export function tone(from=600,to=420,duration=.09) {
  if(document.hidden || document.querySelector('#btnSound').ariaPressed==='false') return
  try {
    context ??= new AudioContext()
    if(context.state==='suspended') context.resume().catch(()=>{})
    const osc = context.createOscillator(), env = context.createGain(), now = context.currentTime
    osc.type = from < 220 ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(from,now)
    osc.frequency.exponentialRampToValueAtTime(to,now+duration)
    env.gain.setValueAtTime(.001,now)
    env.gain.linearRampToValueAtTime(.14,now+.009)
    env.gain.exponentialRampToValueAtTime(.001,now+duration)
    osc.connect(env).connect(context.destination)
    osc.start()
    osc.stop(now+duration)
  } catch {}
}

const canvas = document.querySelector('#snow'), ctx = canvas.getContext('2d')
let w,h,frame,last
const flakes = Array.from({length:85},()=>[Math.random(),Math.random(),Math.random()])
function snow(now){
  if(document.hidden || reduced.matches) return
  frame = requestAnimationFrame(snow)
  if(now - last < 32) return
  last = now
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle = 'white'
  for (const [x,y,d] of flakes) {
    ctx.beginPath()
    ctx.globalAlpha = .35 + .54*d
    ctx.arc(((x+now*.000024*d)%1)*w+9*Math.sin(now*.001+x*60),((y+now*.000062*(d+.24))%1)*h,.65+d*1.9,0,2*Math.PI)
    ctx.fill()
  }
}
function refresh(){
  cancelAnimationFrame(frame)
  w = canvas.width = canvas.clientWidth
  h = canvas.height = canvas.clientHeight
  snow(performance.now())
}
window.addEventListener('resize',refresh)
document.addEventListener('visibilitychange',refresh)
reduced.addEventListener('change',refresh)
refresh()

export function burst(tile, broken=false){
  if(reduced.matches) return
  const r=tile.getBoundingClientRect()
  for(let i=0;i<16;i++){
    const a=i*2*Math.PI/16, el=document.createElement('i'), dist=32+Math.random()*48
    el.style.cssText='position:absolute;pointer-events:none;z-index:4;top:'+(r.y+scrollY+r.height/2)+'px;left:'+(r.x+r.width/2)+'px;background:'+(i%2?'white':broken?'#86eaff':'#ffe039')+';width:7px;height:12px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)'
    document.querySelector('#stage').append(el)
    el.animate([{transform:'scale(1.4)'},{transform:'translate('+Math.cos(a)*dist+'px,'+(Math.sin(a)*dist+20)+'px) rotate(160deg) scale(.2)',opacity:0}],{duration:470,easing:'ease-out'}).onfinish=()=>el.remove()
  }
}

const hero=document.querySelector('#hero'),sprite=document.querySelector('#sprite')
export function position(tile) {
  hero.classList.toggle('landed',!!tile)
  if(!tile){hero.style.cssText='';return}
  const box=tile.getBoundingClientRect()
  hero.style.left=box.x+box.width/2+'px'
  hero.style.top=box.y+scrollY+box.height*.85+'px'
}
export async function leap(tile) {
  const start=hero.getBoundingClientRect()
  position(tile)
  if(reduced.matches) return
  const end=hero.getBoundingClientRect()
  const dx=start.x+start.width/2-end.x-end.width/2,dy=start.bottom-end.bottom
  const scale=start.height/end.height
  const height=Math.min(Math.max(end.height*1.2,Math.abs(dx)*.22),Math.max(8,Math.min(start.top,end.top)*.85))
  const path=Array.from({length:21},(_,i)=>{
    const t=i/20, p=Math.max(0,Math.min(1,(t-.15)/.65))
    const x=dx*(1-p), y=dy*(1-p)-height*4*p*(1-p)
    return {transform:'translate(-50%,-100%) translate('+x+'px,'+y+'px) scale('+(1+(scale-1)*(1-p))+')'}
  })
  hero.classList.add('moving')
  const duration=560
  const poses=['0 0','50% 0','100% 0','0 100%','50% 100%','100% 100%','0 0']
  sprite.animate(poses.map((backgroundPosition,i)=>({backgroundPosition,offset:[0,.04,.17,.37,.78,.9,1][i],easing:'steps(1,end)'})),duration)
  await hero.animate(path,{duration}).finished
  hero.classList.remove('moving')
}
