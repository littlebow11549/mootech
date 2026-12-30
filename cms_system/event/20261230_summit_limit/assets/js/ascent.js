// All cells are whole poses. The 24-frame climb loops at cell 0.
// Cells 24–29 turn from the camera toward the wall, or back on the summit.
import {playRate,relativeRect,position,reduced} from './effects.js?v=sl10'
import {effect} from './sound.js?v=sl05'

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
  impact.animate([{scale:'.25'},{scale:'1.3',offset:.22},{scale:'.7',opacity:0}],{duration:220/playRate})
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
    ],{duration:(330+i*17)/playRate}).onfinish=()=>shard.remove()
  }
}

// Let time advance only while the page is visible. Do not skip a contact
// if decoding, resizing or a busy browser delays the next refresh.
function animateCells(count,interval,paint){
  return new Promise(resolve=>{
    let elapsed=0,last,tickId,cell=-1
    function tick(now){
      if(document.hidden)return
      if(last!=null)elapsed+=playRate===1?Math.min(now-last,interval*1.6):Math.min(now-last,100)*playRate
      last=now
      // At 3× multiple poses can fall within one refresh. Deliver the
      // crossed contact frames in sequence so neither pick loses its cue.
      const next=Math.min(playRate===1?cell+1:count,Math.floor(elapsed/interval))
      if(!reduced.matches)for(let i=cell+1;i<next;i++)paint(i,i,true)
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

function smoothStep(v){
  v=Math.min(1,Math.max(0,v))
  return v*v*(3-2*v)
}

// The approach heads for the selected hold. Only after the wind cue does
// the climber cross the gap, lean into the gust and plant the second pick.
export async function ascend(tile,summit=false,divert=null,quiet=false){
  const target=divert||tile,storm=divert&&!quiet
  const first=!actor.classList.contains('landed')
  if(!available&&!reduced.matches){
    await Promise.race([readyToClimb,new Promise(r=>setTimeout(r,1800))])
  }
  if(!available||reduced.matches){
    if(!summit)position(target)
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
  let from,to,size,scale,field,clearance,shiftX=0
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
      if(divert){
        const end=relativeRect(divert)
        shiftX=end.x+end.width/2-to.x
      }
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
      const progress=t/(24*cycles)
      const blown=divert?smoothStep((progress-.47)/.32):0
      const arc=Math.sin(blown*Math.PI)
      const y=from.y+(to.y-from.y)*(lap+rise)/cycles-size*.21*arc
      const grow=Math.min(1,first?1:t/5,(24*cycles-t)/5)
      const s=1+(scale-1)*grow
      const path=(lap+travel)/cycles
      const toward=divert?path+(1-path)*smoothStep(progress/.62):path
      const track=from.x+(to.x-from.x)*toward
      const [x,actualScale]=placeCel(track+shift*size+shiftX*(blown+.085*arc),y,s)
      if(divert){
        actor.style.transform+=' rotate('+(Math.sign(shiftX)*arc*17)+'deg)'
        if(progress>=.47&&!divert.classList.contains('catching')){
          divert.classList.add('catching')
          tile.classList.remove('pressed')
        }
      }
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
    }else position(target)
  }
}


// Triggered from the last safe altitude, including a failed launch at camp.
// Reuse whole climb poses. Roll the shoulders away, lose the hold, slide to
// the preceding foothold with acceleration, then arrest with the upper pick.
export async function slideBack(tile,landing,row,quiet){
  if(!available&&!reduced.matches)await Promise.race([readyToClimb,new Promise(r=>setTimeout(r,900))])
  if(!available||reduced.matches){
    position(landing)
    return
  }
  const origin=row?document.querySelectorAll('.ledge')[row-1].querySelector('.visited'):null
  const camp=document.getElementById('camp')
  actor.classList.add('landed','ascending','sliding')
  let from,to,aim,span,scale
  function align(){
    function anchor(target){
      const b=relativeRect(target||camp)
      return {x:b.x+b.width*.5,y:b.y+b.height*.85}
    }
    from=anchor(origin)
    to=anchor(landing)
    aim=anchor(tile)
    span=actor.offsetWidth
    scale=Math.min(1.4,mountain.clientWidth*.223/span)
  }
  align()
  window.addEventListener('resize',align)
  const sign=aim.x>=from.x?1:-1
  const catchAt=12+Math.min(9,Math.round(1.43*(6-row)))
  const motion=quiet?1140:1780
  try{
    await animateCells(40,motion/40,(cel,phase,changed)=>{
      const reach=smoothStep(phase/catchAt)
      const impact=smoothStep((phase-catchAt)/4)
      const fall=Math.max(0,Math.min(1,(phase-catchAt-1)/(31-catchAt)))
      const drop=fall*fall*(2-fall)
      const recoil=Math.sin(Math.PI*smoothStep((phase-30)/8))
      const lean=Math.sin(impact*Math.PI)
      const grabY=from.y+(aim.y-from.y)*.41
      const grabX=from.x+(aim.x-from.x)*.36
      const x=from.x+(grabX-from.x)*reach+(to.x-grabX)*smoothStep(fall)-sign*lean*span*.09
      const y=from.y+(grabY-from.y)*reach+(to.y-grabY)*drop+span*(.076*recoil-.11*lean)
      const grow=Math.min(1,phase/4,(40-phase)/6)
      const size=1+(scale-1)*grow
      actor.style.left=x+'px'
      actor.style.top=y+'px'
      const roll=-sign*(lean*9+Math.sin(fall*Math.PI)*21-6*recoil)
      actor.style.transform='translate(-50%,-100%) rotate('+roll+'deg) scale('+size+')'
      if(!changed)return
      if(cel<catchAt){
        if(!row&&cel<6)showPose(24+cel)
        else showPose(Math.round(11*smoothStep((cel-(row?0:5))/(catchAt-(row?0:5)))))
      }else if(cel<31){
        showPose(Math.round(11+9*fall))
      }else if(!landing&&cel>=34){
        showPose(29-(cel-34))
      }else showPose([19,20,21,21,22,22,23,23,0][cel-31])
      if(cel===catchAt){
        chip(x,y-span*.86,sign)
        effect('pick',.84,.53)
      }
      if(cel===31){
        chip(x-sign*span*.22,y-span*.79,-sign)
        effect('land',.79,.64)
      }
    })
  }finally{
    window.removeEventListener('resize',align)
    actor.style.transform=''
    actor.classList.remove('ascending','sliding')
    clearPose()
    position(landing)
  }
}
