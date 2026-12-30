import {zones} from './course.mjs?v=sr34'

// Points of interest in the small, two-dimensional compass face only.
// The navigable coastline has no backdrop or concept-image planes.
const bearing=[24,18,88,27,87,20,83,20,86,19,84,19,84,21,84,18,84,20,83,18,83,18,85,18,83,18,84,21,82,21]
const trim=`
  <i class="compass"><i></i><b></b><b></b><b></b><b></b></i>
  <strong></strong><span></span><em></em>
  <svg class="curl" viewBox="0 0 110 27" aria-hidden="true">
    <path fill="#002567" d="M0 24C21 19 37 1 44 10S72 15 110 12C76 10 53 29 39 22S26 20 0 26Z"/>
    <path fill="#26d8ff" d="M1 23C18 21 27 1 42 7Q47 9 47 14C40 8 42 24 62 17Q76 10 106 13C80 13 56 27 42 22S31 13 1 23Z"/>
    <path fill="white" d="M10 20C29 7 25 6 36 5Q47 3 48 14Q42 10 41 15Q40 10 37 12Q36 9 31 12L31 10Q22 16 10 20M38 17Q43 25 61 18Q72 12 95 13C64 13 51 33 38 17Z"/>
    <circle fill="white" cx="51" cy="11" r="2"/><circle fill="#51faff" cx="54" cy="6" r="1.4"/>
    <path fill="#ffca45" d="M67 25Q84 16 106 16Q88 18 67 25"/>
  </svg>
  <svg class="fin" viewBox="0 0 36 28" aria-hidden="true">
    <path fill="#e78005" stroke="#ffdc61" d="M1 25Q17 21 33 2Q14 5 6 15L14 14Q11 22 1 25Z"/>
    <path fill="#fff583" d="M5 15Q15 4 34 1Q19 9 13 18L15 12Z"/>
    <path fill="white" d="M10 11Q22 2 33 2L20 6Z"/>
  </svg>`

export function makeScreenFX(canvas,reduce){
  const menu=canvas.dataset.role==='menu'
  const race=canvas.closest('#race, #study')
  const parent=race||canvas.closest(menu?'#lobby':'#ocean')
  if(!parent)return ()=>{}
  const flag=document.createElement('div')
  flag.className='landfall'
  flag.hidden=true
  // The race already exposes the same text in #zone.
  if(race||menu)flag.setAttribute('aria-hidden','true')
  else flag.setAttribute('role','status')
  flag.innerHTML=trim
  parent.append(flag)
  const medal=flag.querySelector('.compass i'),number=flag.querySelector('strong'),label=flag.querySelector('em')
  const fans=race&&!reduce?makeRays(race):null
  let last=-1,locale='',mode='',age=0
  // Fit only when the name, language or viewport actually changes. Measuring
  // from the CSS baseline also works after fonts and orientation changes.
  function fit(){
    if(flag.hidden)return
    label.style.fontSize=''
    const {clientWidth:w,scrollWidth:ink}=label
    if(w&&ink>w)label.style.fontSize=(parseFloat(getComputedStyle(label).fontSize)*(w-1)/ink)+'px'
  }
  let sizeX=0,sizeY=0
  function hide(){
    flag.hidden=true
    parent.classList.remove('show-port')
  }
  return (g,dt,time,boost,review)=>{
    const next=race?race.dataset.state:menu?'menu':parent.closest('#game')?.dataset.screen==='00'?'loading':'bonus'
    fans?.(time,next==='play'&&!g.ended?boost:0)
    if(next==='loading'||(race&&(review||!['play','demo'].includes(next)))){
      if(last!==-1)hide()
      last=-1
      return
    }
    const i=g.zone,id=zones[i]
    if(!id)return
    if(i!==last||locale!==SharkText.lang||mode!==next){
      last=i;locale=SharkText.lang;mode=next;age=0
      number.textContent=String(i+1).padStart(2,'0')
      const name=SharkText.t(id)
      label.textContent=name
      medal.style.backgroundImage='url("'+EVENT_CONFIG.thumbs[id]+'")'
      medal.style.backgroundPosition=bearing[i]+'% '+(i===0?8:39)+'%'
      flag.hidden=false
      parent.classList.add('show-port')
      // Size the translated name to the measured space between divider and fin.
      fit()
      sizeX=canvas.width;sizeY=canvas.height
      flag.getAnimations?.({subtree:true}).forEach(animation=>{animation.currentTime=0})
    }else if(!flag.hidden){
      age+=dt
      if(age>=3.32)hide()
      else if(sizeX!==canvas.width||sizeY!==canvas.height){
        sizeX=canvas.width;sizeY=canvas.height
        fit()
      }
    }
  }
}

function makeRays(parent){
  let ctx,pattern,w=0,h=0
  const screen=document.createElement('canvas')
  screen.className='rush-lines';screen.hidden=true
  screen.setAttribute('aria-hidden','true')
  function wedge(ax,ay,bx,by,cx,cy,alpha,satellite){
    ctx.globalAlpha=alpha*(satellite?.63:.92)
    ctx.beginPath()
    ctx.moveTo(w*ax,h*ay);ctx.lineTo(w*bx,h*by);ctx.lineTo(w*cx,h*cy);ctx.closePath()
    ctx.fillStyle=pattern||'#fff'
    ctx.fill()
  }
  return (time,strength)=>{
    if(!(strength>.01)){if(!screen.hidden)screen.hidden=true;return}
    if(!ctx){
      ctx=screen.getContext('2d')
      if(!ctx)return
      const tile=document.createElement('canvas')
      tile.width=tile.height=6
      const dot=tile.getContext('2d')
      dot.fillStyle='rgba(239,251,255,.76)';dot.fillRect(0,0,6,6)
      dot.fillStyle='white'
      for(const x of [1.5,4.5]){
        dot.beginPath();dot.arc(x,x,1.36,0,Math.PI*2);dot.fill()
      }
      pattern=ctx.createPattern(tile,'repeat')
      parent.append(screen)
    }
    screen.hidden=false
    const scale=Math.min(devicePixelRatio||1,1.65,Math.sqrt(1100000/(parent.clientWidth*parent.clientHeight)))
    const width=Math.round(parent.clientWidth*scale),height=Math.round(parent.clientHeight*scale)
    if(width!==w||height!==h){
      w=screen.width=width;h=screen.height=height
    }
    ctx.clearRect(0,0,w,h)
    speedFans(time,strength,wedge)
  }
}

export function speedFans(time, strength, line) {
  // Rays burst from the vanishing point, in pairs with occasional narrow satellites.
  const seed = i => ((Math.sin(i * 127.1 + 73) * 43758.5453) % 1 + 1) % 1
  for (let n = 0; n < 21; n++) {
    const t = time * (1.7 + seed(n + 7) * 1.55) + seed(n + 4)
    const k = n + 21 * Math.floor(t)
    const phase = t - Math.floor(t)
    const a = (n + seed(k) * .66) * (Math.PI * 2 / 21)
    const length = (.25 + seed(k + 37) * .34) * (.42 + strength * .58)
    const near = .99 - length + .38 * phase * phase
    const alpha = Math.min(1, phase * 7, (1 - phase) * 6) * strength
    for (let j = 0; j < (n % 4 === 1 ? 3 : n % 3 === 0 ? 2 : 1); j++) {
      const theta = a + j * .047
      const dx = Math.cos(theta), dy = Math.sin(theta)
      const edge = Math.min(.5 / Math.abs(dx), (dy < 0 ? .45 : .55) / Math.abs(dy))
      const r = Math.min(.98, near + .105 * j)
      const w = (j ? .0036 : .006 + .016 * seed(k + 61)) * (.45 + .55 * strength)
      const x = .5 + dx * edge * 1.045, y = .45 + dy * edge * 1.045
      line(.5 + dx * edge * r, .45 + dy * edge * r, x - dy * w, y + dx * w, x + dy * w, y - dx * w, alpha, j)
    }
  }
}
