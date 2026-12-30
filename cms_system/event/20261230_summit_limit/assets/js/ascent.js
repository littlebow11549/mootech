// All cells are whole poses. The 24-frame climb loops at cell 0.
// Cells 24–29 turn from the camera toward the wall, or back on the summit.
import {relativeRect,position,reduced} from './effects.js?v=sl043'
import {effect} from './sound.js?v=sl04'

const actor=document.getElementById('hero')
const bodyArt=document.getElementById('sprite')
const mountain=document.getElementById('stage')
const frames=new Image()
let available=false
frames.fetchPriority='low'
frames.src=window.EVENT_CONFIG.images.climb
const readyToClimb=frames.decode().then(()=>{
  available=frames.naturalWidth===1152 && frames.naturalHeight===960
  if(available) mountain.classList.add('equipped')
}).catch(()=>{})

export function showPose(frame){
  if(actor.dataset.frame===String(frame))return
  bodyArt.style.backgroundPosition=(frame%6)*20+'% '+Math.floor(frame/6)*25+'%'
  actor.dataset.frame=frame
}

function clearPose(){
  bodyArt.style.backgroundPosition=''
  delete actor.dataset.frame
}

function chip(x,y,side){
  const impact=document.createElement('i')
  impact.className='ice-hit'
  impact.style.left=x+'px'
  impact.style.top=y+'px'
  mountain.append(impact)
  impact.animate([{scale:'.25'},{scale:'1.3',offset:.22},{scale:'.7',opacity:0}],{duration:220})
    .onfinish=()=>impact.remove()
  for(let i=0;i<5;i++){
    const shard=document.createElement('i')
    shard.className='ice-chip'
    const vx=side*(Math.random()*36-11),vy=5+Math.random()*22
    shard.style.left=x+'px'
    shard.style.top=y+'px'
    mountain.append(shard)
    shard.animate([
      {transform:'translate(0,0) scale(.9)'},
      {transform:'translate('+vx*.52+'px,'+(-vy)+'px) rotate(80deg)',offset:.38},
      {transform:'translate('+vx+'px,'+(vy+14)+'px) rotate(175deg) scale(.3)',opacity:0}
    ],{duration:330+i*17}).onfinish=()=>shard.remove()
  }
}

// Let time advance only while the page is visible. Do not skip a contact
// if decoding, resizing or a busy browser delays the next refresh.
function animateCells(count,interval,paint){
  return new Promise(resolve=>{
    let elapsed=0,last,tickId,cell=-1
    function tick(now){
      if(document.hidden)return
      if(last!=null)elapsed+=Math.min(now-last,interval*1.6)
      last=now
      const next=Math.min(cell+1,Math.floor(elapsed/interval))
      if(next>=count||reduced.matches){
        document.removeEventListener('visibilitychange',resume)
        resolve()
        return
      }
      elapsed=Math.min(elapsed,(next+1)*interval)
      paint(next,elapsed/interval,next!==cell)
      cell=next
      tickId=requestAnimationFrame(tick)
    }
    function resume(){
      cancelAnimationFrame(tickId)
      last=null
      if(!document.hidden)tickId=requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange',resume)
    resume()
  })
}

// Phase, vertical travel, lateral travel, weight shift (proportion of body).
// Right pick holds during the first pull. The left pick takes the second load.
// A slow wind-up, two distinct upward strokes and a planted return to neutral.
const strokes=[
  [0,0,0,0],[3,0,.08,-.025],[5,.045,.25,.013],[8,.075,.26,.025],
  [9,.14,.265,.04],[10,.295,.29,.028],[11,.43,.37,0],[12,.46,.5,-.018],
  [15,.54,.73,-.024],[16,.575,.74,-.04],[17,.72,.76,-.012],
  [20,.92,.92,.013],[22,.98,.982,.01],[24,1,1,0]
]
function stepAt(t){
  let k=1
  while(k<strokes.length-1&&t>strokes[k][0])k++
  const [a,y1,x1,dx1]=strokes[k-1],[b,y2,x2,dx2]=strokes[k]
  const f=(t-a)/(b-a)
  return [y1+(y2-y1)*f,x1+(x2-x1)*f,dx1+(dx2-dx1)*f]
}

export async function ascend(tile,summit=false,storm=false){
  const first=!actor.classList.contains('landed')
  if(!available&&!reduced.matches){
    await Promise.race([readyToClimb,new Promise(r=>setTimeout(r,1800))])
  }
  if(!available||reduced.matches){
    if(!summit)position(tile)
    return
  }
  if(summit){
    const cheer=new Image()
    cheer.src=window.EVENT_CONFIG.images.jump
    cheer.decode().then(()=>mountain.classList.add('has-cheer')).catch(()=>{})
  }
  const old=relativeRect(actor)
  const startX=(old.x+old.width/2)/mountain.clientWidth
  const startY=(old.y+old.height)/mountain.clientHeight
  actor.classList.add('landed','ascending')
  mountain.classList.toggle('crest',summit)
  let from,to,size,scale,field,clearance
  function measure(){
    field=mountain.clientWidth
    const wallet=relativeRect(document.querySelector('#wallet'))
    clearance=wallet.y+wallet.height+6
    from={x:startX*field,y:startY*mountain.clientHeight}
    const goal=relativeRect(tile),wall=relativeRect(document.querySelector('#board'))
    size=actor.offsetWidth
    scale=Math.min(1.51,(field*.247)/size)
    if(summit){
      // Stand beside the pole. Let the crown clear the top row of controls.
      to={x:field*.5-size*.36,y:Math.max(goal.y+goal.height+size*.19,size+clearance)}
    }else{
      const ledge=relativeRect(tile.parentElement)
      to={x:goal.x+goal.width/2,y:ledge.y+wall.height/7*.85}
    }
  }
  measure()
  window.addEventListener('resize',measure)
  // Take two deliberate strokes through a gust, even across a short gap.
  const cycles=Math.min(3,Math.max(storm?2:1,Math.ceil(Math.abs(to.x-from.x)/(size*1.64)),
    Math.ceil(Math.abs(to.y-from.y)/(size*1.85))))
  function placeCel(x,y,s){
    // Keep the top of each cell clear of the wallet and sound control.
    s=Math.min(s,Math.max(1,(y-clearance)/size))
    const gap=s*size*.45
    x=Math.max(gap,Math.min(field-gap,x))
    actor.style.left=x+'px'
    actor.style.top=y+'px'
    actor.style.transform='translate(-50%,-100%) scale('+s+')'
    return [x,s]
  }
  try{
    if(first){
      await animateCells(6,1000/24,(frame,t)=>{
        showPose(24+frame)
        placeCel(from.x,from.y,(old.height/size)*(1-t/6)+scale*t/6)
      })
    }
    const cycleMs=[0,1000,storm?960:760,680][cycles]
    await animateCells(24*cycles,cycleMs/24,(n,t,changed)=>{
      const lap=Math.floor(n/24),frame=n%24
      const [rise,travel,shift]=stepAt(t-lap*24)
      const y=from.y+(to.y-from.y)*(lap+rise)/cycles
      const grow=Math.min(1,first?1:t/5,(24*cycles-t)/5)
      const s=1+(scale-1)*grow
      const [x,actualScale]=placeCel(from.x+(to.x-from.x)*(lap+travel)/cycles+shift*size,y,s)
      if(!changed)return
      showPose(frame)
      if(frame===8||frame===15){
        const side=frame===8?1:-1
        chip(x+side*size*actualScale*.245,y-size*actualScale*.945,side)
        effect('pick',side===1?1.18:1.04,.54)
      }
      if(frame===11||frame===20)effect('land',1.2,.38)
    })
    if(summit){
      await animateCells(6,1000/24,(cell)=>{
        placeCel(to.x,to.y,1)
        showPose(29-cell)
      })
    }
  }finally{
    window.removeEventListener('resize',measure)
    actor.style.transform=''
    actor.classList.remove('ascending')
    clearPose()
    if(summit){
      actor.style.left=to.x+'px'
      actor.style.top=to.y+'px'
      actor.classList.add('celebrate')
    }else position(tile)
  }
}
