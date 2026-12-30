import {createWorld} from './world.js?v=sr30'
import {smooth} from './sea.js?v=sr30'
import {route,lapLength,sectorLength,focusAt} from './course.mjs?v=sr30'

const {sin,cos,PI}=Math
const key='shark.parade.start'
function firstStop(){
  try{
    const last=sessionStorage.getItem(key)
    let i=last===null?0:(Number(last)+1+Math.floor(Math.random()*(route.length-1)))%route.length
    if(!Number.isInteger(i)||i<0)i=0
    sessionStorage.setItem(key,String(i))
    return i
  }catch{return 0}
}

export function paradeShot(clock){
  // The boat commits to a turn. Shark B leans after the previous line,
  // bites empty water, rolls back and pants before lining up another pass.
  const t=clock%10.8,sign=Math.floor(clock/10.8)%2?-1:1
  const window=(a,b,c,d)=>smooth(a,b,t)*(1-smooth(c,d,t))
  const lock=window(1.7,2.96,4.98,5.55),fury=window(2.64,3.69,5.17,5.69)
  const snap=window(3.92,4.25,5.07,5.48),miss=window(5.19,5.53,6.68,7.24)
  const rush=window(3.97,4.68,4.93,5.92),shock=window(5.3,5.72,6.14,6.78)
  const tired=window(6.82,7.4,8.12,9.33)*(.61+.22*sin(t*6.5))
  const lean=window(1.76,3.48,3.94,4.63),away=window(3.71,4.62,5.5,6.91)
  const turn=.39*sin(clock*1.32)+sign*(away*.85-lean*.63)
  const side=.36*sin(clock*1.32-.98)-sign*(.42*lean+.77*rush-.27*miss)
  const bob=sin(clock*3.4)
  const blink=(1-smooth(.012,.123,Math.abs(t-1.25)))*(1-lock)
  const lift=sin(PI*smooth(4,5,t))*.21
  return {
    pose:[lock,fury,shock,Math.max(blink,tired*.52),tired,turn*.86,sign*lean*.54],
    actor:[side,1.34+.106*bob+.48*rush-.19*miss,-4.78+1.65*rush-.88*miss+.39*sin(clock*.88),
      -.22+.034*bob-.07*rush,.12*cos(clock*1.3)+.162*turn,sign*miss*.29-.14*side+.04*bob],
    hull:[turn*1.19,.32+.07*sin(clock*5.3)+lift,3.21+.09*bob+.34*away,
      -.078+lift*.32+.022*sin(clock*5.7),.24*turn+.065*cos(clock*1.32),-.22*turn+.03*bob],
    turn,side,hit:rush,snap,miss,bt:t-3.89,mt:t-5.25,
    boost:0,dive:0,flip:0,air:0,rise:lift,zoom:rush*.31,roll:.015*turn,
    speed:39+away*17+lean*2,swell:.95+away*.33
  }
}

export async function liveMenu(container,startTime,onLost){
  const canvas=document.createElement('canvas'),layer=document.createElement('div')
  canvas.dataset.role='menu';canvas.dataset.art='1'
  layer.className='live-harbor'
  layer.append(canvas);container.append(layer)
  const course={
    distance:focusAt(firstStop(),canvas.clientWidth>canvas.clientHeight),
    get sector(){return this.distance/sectorLength},
    get zone(){return Math.floor(this.sector)},
    get wide(){return canvas.clientWidth>canvas.clientHeight}
  }
  const world=await createWorld(canvas,()=>()=>{},null,course.distance)
  let playing=false,dead=false,id=0,last=0,t=Math.min(1,startTime()||0),quality=1,frames=0,sum=0
  function frame(now){
    if(!playing||dead)return
    id=requestAnimationFrame(frame)
    if(last&&now-last<32)return
    const dt=last?Math.min(.1,(now-last)/1000):0
    last=now
    if(!canvas.clientWidth||!canvas.clientHeight)return
    if(dt>0){
      sum+=dt
      if(++frames===26){
        if(sum/frames>.053&&quality>.56){
          quality=Math.max(.56,quality*.8)
          world.size(quality)
        }
        sum=frames=0
      }
    }
    try{
      const shot=paradeShot(t+=dt)
      course.distance=(course.distance+dt*shot.speed)%lapLength
      world.draw(course,dt,0,null,shot)
      if(canvas.dataset.zone!==String(course.zone))canvas.dataset.zone=String(course.zone)
      const beat=shot.pose[1]>.5?'fierce':shot.pose[2]>.3?'miss':shot.pose[4]>.25?'tired':'swim'
      if(layer.dataset.beat!==beat)layer.dataset.beat=beat
      if(!container.classList.contains('live'))container.classList.add('live')
    }catch{stop()}
  }
  function setRunning(run){
    if(dead||run===playing)return
    playing=run;last=0
    if(run)id=requestAnimationFrame(frame)
    else cancelAnimationFrame(id)
  }
  function stop(){
    if(dead)return
    setRunning(false)
    dead=true
    layer.remove();container.classList.remove('live')
    container.closest('#lobby')?.querySelector('.landfall')?.remove()
    world.renderer.dispose()
    onLost()
  }
  canvas.addEventListener('webglcontextlost',stop)
  return {setRunning}
}
