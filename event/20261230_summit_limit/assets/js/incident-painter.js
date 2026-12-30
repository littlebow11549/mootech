// Shared by the renderer worker and the compatibility path on the page.
// All dimensions passed into the renderer are in CSS pixels except DPR.
function incidentArt(){
  function art(w,h,paint){
    const tile=typeof document==='undefined'?new OffscreenCanvas(2*w,2*h):document.createElement('canvas')
    tile.width=w*2
    tile.height=h*2
    const pen=tile.getContext('2d')
    pen.scale(2,2)
    paint(pen)
    return tile
  }
  function path(c,d,fill){
    c.fillStyle=fill
    c.fill(new Path2D(d))
  }
  const powder=art(124,90,c=>{
    const shade=c.createLinearGradient(0,6,14,85)
    shade.addColorStop(0,'white')
    shade.addColorStop(.44,'#f0fcff')
    shade.addColorStop(.72,'#b8e5ff')
    shade.addColorStop(1,'#6fa6e3')
    path(c,'M13 68Q-4 43 20 36Q18 18 37 20C46 -7 82 -1 88 21Q107 18 108 37Q132 48 111 69Q95 86 74 80Q51 96 31 78Q18 80 13 68','#699eda')
    path(c,'M7 53Q7 38 22 37Q21 22 39 22C47 -4 80 2 86 25Q104 21 105 39Q130 51 107 69Q88 83 74 77Q46 93 31 74Q10 75 7 53',shade)
    path(c,'M15 53Q15 37 33 41Q32 29 51 30Q73 3 88 34Q102 27 105 45Q89 36 84 49Q72 28 51 39Q41 36 34 48Q21 43 15 53','#c0e8ff')
    path(c,'M34 24Q41 20 49 24Q59 9 78 21Q58 -4 39 20L34 24M9 48Q12 38 23 38L28 40Q14 42 9 48M52 56Q67 36 81 55Q68 47 61 55Z','#fff')
    path(c,'M11 62Q20 74 35 64Q43 78 64 66Q98 75 115 53Q113 71 96 74Q80 80 72 75Q43 91 31 72Q19 74 11 62','#86bcea88')
  })
  const rock=art(80,76,c=>{
    path(c,'M3 28 19 7 51 3 76 23 73 54 44 73 13 62Z','#23538b')
    path(c,'M6 27 20 9 53 7 73 24 69 52 44 68 16 60Z','#87cfff')
    path(c,'M6 27 36 36 44 68 16 60Z','#4494db')
    path(c,'M36 36 73 24 69 52 44 68Z','#2164b2')
    path(c,'M36 36 57 52 44 68ZM12 28 20 48 30 42 24 31','#6bb9f4')
    path(c,'M3 26 17 6 51 2 74 21 64 28 58 25 48 32 40 31 33 40 24 32 12 34Z','#bdeaff')
    path(c,'M3 26 18 6 51 2 74 21 66 24 56 19 48 26 39 25 32 32 26 28 14 30Z','#fbffff')
    path(c,'M16 55 16 39 21 48ZM40 38 58 33 47 43ZM44 68 65 51 57 63Z','#acf6ff')
  })
  const mist=art(96,96,c=>{
    const g=c.createRadialGradient(48,48,1,48,48,48)
    g.addColorStop(0,'#fbffff')
    g.addColorStop(.54,'#c7f5ffaa')
    g.addColorStop(1,'#91ccff00')
    c.fillStyle=g
    c.fillRect(0,0,96,96)
  })
  const flake=art(68,68,c=>{
    c.translate(34,34)
    c.lineCap='round'
    c.lineJoin='round'
    c.strokeStyle='#edffff'
    c.lineWidth=3.3
    for(let i=0;i<6;i++){
      c.stroke(new Path2D('M0 0V-30M-7 -24L0 -17 7 -24M0 -11 9 -6'))
      c.rotate(Math.PI/3)
    }
    path(c,'M0 -7 6 -3 6 4 0 7 -6 4 -6 -3Z','#fff')
  })
  const gust=art(330,94,c=>{
    const line=c.createLinearGradient(0,0,299,0)
    line.addColorStop(0,'#65d7ff00')
    line.addColorStop(.7,'#98edff9c')
    line.addColorStop(.96,'#fff')
    path(c,'M1 36Q82 15 200 47C329 82 341 3 286 9C249 13 251 54 280 46C262 53 247 20 284 14C325 9 322 69 213 46Q95 15 1 36',line)
    path(c,'M14 57Q89 34 200 63Q279 83 327 50Q295 90 192 68Q72 42 14 57',line)
    path(c,'M48 75Q78 60 177 71Q91 64 48 75',line)
  })
  return {powder,rock,mist,flake,gust}
}

let cacheArt
export function incidentPainter(canvas,kind){
  const ctx=canvas.getContext('2d')
  if(!ctx)return null
  const {powder,rock,mist,flake,gust}=cacheArt??=incidentArt()
  // Fixed seeds keep each piece on a continuous path from frame to frame.
  const frac=x=>x-Math.floor(x)
  const rnd=i=>frac(Math.sin(i*78.233+42)*43758.5453)
  const pieces=Array.from({length:176},(_,i)=>[rnd(i),rnd(i+204),rnd(i+409),rnd(i+836)])
  const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x)
  let w,h,shade,depth
  function resize(width,height,dpr){
    w=width
    h=height
    canvas.width=Math.max(1,Math.round(w*dpr))
    canvas.height=Math.max(1,Math.round(h*dpr))
    ctx.setTransform(dpr,0,0,dpr,0,0)
    shade=ctx.createLinearGradient(0,0,w*.22,h)
    shade.addColorStop(0,'#0658a300')
    shade.addColorStop(.23,'#163273ae')
    shade.addColorStop(.75,'#155ba7a6')
    shade.addColorStop(1,'#57ada213')
    depth=ctx.createLinearGradient(0,0,w,0)
    depth.addColorStop(0,'#eefeffc4')
    depth.addColorStop(.24,'#bdeaee00')
    depth.addColorStop(.72,'#bdeaee00')
    depth.addColorStop(.89,'#fff7')
    depth.addColorStop(1,'#fff')
  }
  function stamp(sprite,x,y,width,angle,alpha,height=width*sprite.height/sprite.width){
    if(alpha<=0||width<=0||x+width<0||x-width>w||y-height>h||y+height<0)return
    ctx.save()
    ctx.globalAlpha=Math.min(1,alpha)
    ctx.translate(x,y)
    ctx.rotate(angle)
    ctx.drawImage(sprite,-width*.5,-height*.5,width,height)
    ctx.restore()
  }
  function avalanche(t,power){
    // The cornice breaks at the flag. A widening front accelerates downslope,
    // leaving powder in its wake and flinging tumbling ice ahead of it.
    const fall=t*(.76+.92*t)
    const mid=y=>.5-.16*Math.sin(y*4.8)
    const front=h*(.079+fall)
    for(let i=0;i<23;i++){
      const [a,b,c,d]=pieces[i]
      const y=fall-(.08+a*.49)
      if(y<0)continue
      stamp(mist,w*(mid(y)+(.23+y*.24)*(b-.5)),h*(.079+y),w*(.26+.31*c),d,power*.36)
    }
    for(let i=0;i<43;i++){
      const [a,b,c,d]=pieces[i+23]
      const y=fall-(a*.39+.018)*(1-t*.3), drift=b-.5
      if(y<-.035)continue
      const turn=(d-.5)*2.8
      const x=mid(y)+drift*(.12+Math.sqrt(Math.max(0,y))*.8)
      const width=w*(.075+.19*c)*(.58+Math.min(1,y*1.75))
      stamp(powder,x*w,h*(.084+y-Math.abs(drift)*.095),width,
        Math.sin(7*t+turn)*.33,.9*power)
    }
    for(let i=0;i<10;i++){
      const s=(i-4.5)/9,[a,b,c]=pieces[i+43]
      const x=mid(fall)+s*(.08+fall*.85)
      stamp(mist,x*w,front-h*(.16*s*s+.01),w*(.18+.24*a),t,power*.76)
      stamp(powder,x*w,front-h*(.23*s*s+.027*c),w*(.125+.15*b)*(.34+Math.min(1,fall*2)),
        .26*Math.sin(t*13+i),power*.93)
    }
    for(let i=0;i<15;i++){
      const [a,b,c,d]=pieces[i+80]
      const lean=(b-.5)*(.12+.95*fall)
      const y=fall*(.82+.36*a)-.08*c
      if(y<0)continue
      const x=mid(y)+lean+.032*Math.sin(11*t+d*7)
      const size=w*(.035+.101*d)*(.39+Math.min(.83,y*1.75))
      stamp(rock,x*w,h*(.079+y)-size*.36*Math.abs(Math.sin(19*t+c*9)),
        size,6*c+(b>.5?1:-1)*t*8,power)
    }
    ctx.fillStyle='#f5ffff'
    for(const [a,b,c,d] of pieces){
      const hop=frac(2.52*t+c)
      const y=fall+.25*hop*(hop-.58)-.055*a
      if(y<0)continue
      const x=w*(mid(y)+(b-.5)*(.17+.98*fall+.22*hop))
      const r=w*(.003+.009*d)*(.44+fall)
      ctx.globalAlpha=power*(1-hop*.82)
      ctx.beginPath()
      ctx.arc(x,h*(.075+y),r,0,Math.PI*2)
      ctx.fill()
    }
  }
  function blizzard(t,power){
    ctx.globalAlpha=.65*power
    ctx.fillStyle=depth
    ctx.fillRect(0,0,w,h)
    for(let i=0;i<13;i++){
      const [a,b,c,d]=pieces[i+32]
      const slide=frac(a+t*(1.44+.43*c))
      stamp(mist,w*(2*slide-.5),h*(b+.2*(slide-.5)),w*(.9+d),.28,
        power*(.42+.2*c),w*(.1+.41*a))
    }
    // Transparent curved wake, thin ribbons and a few independent vortices.
    for(let i=0;i<6;i++){
      const [a,b,c,d]=pieces[i+59]
      const slide=frac(a+t*(1.74+.52*b))
      const x=slide*2.6-.8
      stamp(gust,w*x,h*(.08+.133*i+x*.16+.04*Math.sin(t*8+d*6)),w*(.67+.57*c),
        .21+Math.cos(d+t*6)*.13,power*(.71+.28*c))
    }
    ctx.strokeStyle='#e4ffff'
    ctx.lineCap='round'
    for(let i=0;i<3;i++){
      ctx.lineWidth=(i===0?.98:i===1?1.47:2.7)*w/390
      ctx.globalAlpha=power*(.9-i*.11)
      ctx.beginPath()
      for(let j=i;j<pieces.length;j+=3){
        const [a,b,c,d]=pieces[j]
        const x=frac(a+t*(2.3+1.8*c+1.15*i))*1.48-.26
        const y=h*(b+.19*(x-.5)+.042*Math.sin(d*5+t*9))
        const span=w*(.02+.105*d)*(i+.8)*.64
        ctx.moveTo(w*x,y)
        ctx.lineTo(w*x-span,y-(.19+.22*b)*span)
      }
      ctx.stroke()
    }
    for(let i=0;i<25;i++){
      const [a,b,c,d]=pieces[i+100]
      const x=frac(a+t*(1.3+d*1.39))*1.42-.2
      const y=b+.19*(x-.5)+.034*Math.sin(16*t+d*6)
      const size=w*(.024+.088*c*c)
      stamp(flake,w*x,h*y,size,t*9+d*8,power*(.55+.45*d))
    }
  }
  function paint(t){
    ctx.clearRect(0,0,w,h)
    const power=smooth(t/.16)*smooth((1-t)/.29)
    ctx.globalAlpha=(kind==='avalanche'?.72:1)*power
    ctx.fillStyle=shade
    ctx.fillRect(0,0,w,h)
    if(kind==='avalanche')avalanche(t,power)
    else blizzard(t,power)
    ctx.globalAlpha=1
  }
  return {paint,resize}
}

// Render on demand. The page owns the clock and never queues more than one
// frame. A hidden tab, a finished scene or a paused game costs no redraws.
if(typeof document==='undefined'){
  const surface=new OffscreenCanvas(1,1)
  let painter
  self.onmessage=({data})=>{
    if(data.kind){
      painter=incidentPainter(surface,data.kind)
      painter.resize(...data.size)
    }
    if(data.dispose){
      surface.width=surface.height=1
      painter=null
      return
    }
    if(!painter)throw new Error("2D context unavailable")
    painter.paint(data.t)
    const image=surface.transferToImageBitmap()
    self.postMessage({id:data.id,image},[image])
  }
}
