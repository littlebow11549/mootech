// Backlight, cloud banks, ridge snow and alpine choughs. All geometry is 2D.
// The original peak, landing shelf and camp stay registered to the ice field.
export function alpineScene(){
  const tau=Math.PI*2, wave=Math.sin
  const unit=n=>Math.min(1,Math.max(0,n))
  const mix=(a,b,t)=>a+(b-a)*t
  const smooth=n=>unit(n)**2*(3-2*unit(n))
  const stage=document.getElementById('stage')
  const ridge=document.getElementById('skylight')
  const horizon=document.getElementById('horizon')
  const light=ridge?.getContext('2d'),wide=horizon?.getContext('2d')
  const pole=stage.querySelector('.summit svg')
  const wallet=stage.querySelector('#wallet')
  let w,h,vw,vh,toolbar,peak,underSky,rightLimit,gaugeTop,buttonBase
  let direction=1,air=0,flight=0,passing=0,baffle=0,nextPaint=0,lastPose=''

  // Small paintings are cached at construction. Reuse the same strokes for
  // different depths instead of drawing gradients per pixel on each frame.
  function paint(width,height,fn){
    const surface=document.createElement('canvas')
    surface.width=width
    surface.height=height
    const brush=surface.getContext('2d')
    if(brush){
      fn(brush)
      // Settle deferred paint operations once before scaling the sprites.
      brush.getImageData(0,0,1,1)
    }
    return surface
  }
  function radiant(stops){
    return paint(192,192,c=>{
      const glow=c.createRadialGradient(96,96,0,96,96,96)
      stops.forEach(([at,tint])=>glow.addColorStop(at,tint))
      c.fillStyle=glow
      c.fillRect(0,0,192,192)
    })
  }
  const halo=radiant([[0,'#fffffb'],[.12,'#fffec9f9'],[.26,'#ffe697c4'],[.54,'#ffbc7960'],[1,'#ffbd7400']])
  const veil=radiant([[0,'#ffffffec'],[.23,'#fffdeeaf'],[.63,'#e1f4ff48'],[1,'#ccedff00']])
  const snowDust=radiant([[0,'#f9ffffe0'],[.33,'#e1faff9e'],[1,'#a2dcff00']])
  // Uneven edges, a cold underside and warm, broken sunlit rim.
  const bank=paint(512,116,c=>{
    const shade=c.createLinearGradient(0,15,0,106)
    ;[[0,'#fffdeb'],[.32,'#fffef9'],[.64,'#d5f3ff'],[.87,'#9fcaff77'],[1,'#b8e8ff00']].forEach(([a,k])=>shade.addColorStop(a,k))
    c.fillStyle=shade
    c.fill(new Path2D('M2 94 Q45 81 68 83 Q87 73 125 71 Q131 55 153 59 Q165 32 186 39 C206 9 257 -4 281 48 Q302 43 314 58 Q336 43 372 69 Q391 62 410 78 L504 95 Q436 102 383 98 Q269 118 173 101 Q160 105 105 97 Z'))
    c.fillStyle='#8cbdfa74'
    c.fill(new Path2D('M103 93 Q150 73 180 77 Q209 54 248 74 Q260 31 222 27 Q257 19 274 54 Q287 53 295 64 Q278 72 288 82 Q331 60 354 76 L432 96 Q257 93 211 101 Q233 95 259 94 Q178 88 103 93'))
    c.fillStyle='#ffffffdd'
    c.fill(new Path2D('M46 87 Q106 77 116 80 Q172 63 212 62 Q136 66 112 86 L154 85 Q105 93 46 87 M298 69 Q332 43 367 76 Q346 65 338 68 L346 73 Q322 62 298 69 M177 48 Q194 33 212 47 Q194 40 177 48'))
    c.globalCompositeOperation='destination-in'
    c.drawImage(snowDust,-175,-110,855,361)
  })
  const cirrus=paint(504,104,c=>{
    const streak=c.createLinearGradient(0,0,504,0)
    streak.addColorStop(0,'#deefff00')
    streak.addColorStop(.4,'#ffffffdf')
    streak.addColorStop(.82,'#fffbea7d')
    streak.addColorStop(1,'#cceeff00')
    c.fillStyle=streak
    c.fill(new Path2D('M3 94 Q134 87 196 51 L170 69 Q230 55 275 30 L241 53 Q321 17 358 28 Q393 21 501 3 Q439 31 369 40 L391 31 Q254 73 200 72 L234 64 Q125 89 3 94 M57 103 Q224 79 307 58 L284 70 L410 45 Q208 97 57 103 M128 61 Q170 45 216 26 L194 42 L277 18 Q187 55 128 61'))
  })
  const beam=paint(512,128,c=>{
    const x=c.createLinearGradient(0,0,512,0)
    x.addColorStop(0,'#fffded')
    x.addColorStop(.38,'#fff2caf0')
    x.addColorStop(.68,'#ffeec4a6')
    x.addColorStop(1,'#fff7cc00')
    c.fillStyle=x
    c.fillRect(0,0,512,128)
    c.globalCompositeOperation='destination-in'
    const y=c.createLinearGradient(0,0,0,128)
    ;[0,.17,.47,.7,1].forEach((v,i)=>y.addColorStop(v,['#fff0','#fff6','#ffff','#fff7','#fff0'][i]))
    c.fillStyle=y
    c.fillRect(0,0,512,128)
  })
  const flare=paint(96,96,c=>{
    c.drawImage(veil,0,0,96,96)
    c.fillStyle='#fff'
    c.fill(new Path2D('M48 0 Q50 44 53 44 L96 48 L53 52 Q50 52 48 96 Q46 52 43 52 L0 48 L43 44 Q46 44 48 0'))
  })
  function stamp(c,art,x,y,width,height,alpha){
    if(alpha<.006)return
    c.globalAlpha=unit(alpha)
    c.drawImage(art,x-width/2,y-height/2,width,height)
  }
  // A shaft is narrow at the sun. Two fans sway past one another, while
  // the passing veil softens the source and the highlight on the summit.
  const rays=[[-.39,.104,.3,.66],[-.15,.032,.25,.64],[.07,.16,.33,.77],[.18,.045,.4,.83],
    [.32,.19,.36,1.08],[.49,.048,.42,.95],[.56,.095,.21,.79],[.74,.24,.34,1.27],
    [.82,.023,.31,.79],[1.04,.077,.35,.94],[1.22,.23,.27,1.24],[1.49,.054,.41,.85],[1.74,.19,.4,.87]]
  // Prepaint two groups of rays. Only two transforms per scene frame.
  const fans=[0,1].map(layer=>paint(540,540,c=>{
    c.translate(90,94)
    for(let i=layer;i<rays.length;i+=2){
      const [angle,width,power,reach]=rays[i]
      const distance=339*reach
      const extent=distance*width
      c.save()
      c.rotate(angle)
      c.beginPath()
      c.moveTo(0,-2)
      c.lineTo(distance,-extent*.48)
      c.lineTo(distance,extent*.53)
      c.lineTo(0,2)
      c.closePath()
      c.clip()
      c.globalAlpha=power
      c.drawImage(beam,0,-extent*.52,distance,extent*1.04)
      c.restore()
    }
  }))
  function lightFan(c,x,y,r,t,strength){
    c.save()
    c.translate(x,y)
    stamp(c,halo,0,0,r*.59,r*.59,.76*strength)
    for(let i=0;i<fans.length;i++){
      c.save()
      c.rotate(.155*wave(t*(i?1.12:.78)+i*2.85)+.04*wave(t*1.89+i))
      c.globalAlpha=strength*(.84+.16*wave(i*3+t*1.8))
      const scale=r/339
      c.drawImage(fans[i],-90*scale,-94*scale,540*scale,540*scale)
      c.restore()
    }
    const pulse=.91+.08*wave(t*1.93)
    const diameter=r*.073*pulse
    stamp(c,veil,0,0,r*.355,r*.355,strength)
    stamp(c,halo,0,0,diameter*4,diameter*4,.94*strength)
    stamp(c,flare,0,0,r*.47,r*.024,strength)
    c.globalAlpha=unit(.23+strength)
    c.fillStyle='#ffffec'
    c.beginPath()
    c.arc(0,0,diameter*.5,0,tau)
    c.fill()
    c.restore()
  }
  function glint(c,x,y,r,a){
    stamp(c,flare,x,y,r*2,r*2,a)
    stamp(c,veil,x,y,r*3.4,r*.52,a)
  }

  // Whole silhouettes in oblique view, with a flexing wrist, fanned tips,
  // a short tail, and different banking angles between the two wings.
  function fly(c,x,y,size,direction,pitch,beat,banking,alpha){
    c.save()
    c.translate(x,y)
    c.scale(size/32*direction,size/32)
    c.rotate(pitch)
    c.globalAlpha=alpha
    c.lineJoin='round'
    c.lineWidth=.78
    c.strokeStyle='#dcf3ffdc'
    function wing(near){
      const shoulder=(near?-1:1)*banking*3
      const lift=beat*(near?10:7)+shoulder
      const reach=15-Math.abs(beat)*(near?2:3)
      const wrist=-lift*.82-2.1
      const tip=-lift*.93+wave(beat*1.32)*1.15+(near?1:-1)
      c.save()
      if(near)c.scale(-1,1)
      c.beginPath()
      c.moveTo(-1,.75)
      c.quadraticCurveTo(3,wrist-.4,8,wrist-.6)
      c.quadraticCurveTo(reach-2,tip-1,reach+2,tip-2)
      c.lineTo(reach-1,tip+.2)
      c.lineTo(reach+.6,tip-.1)
      c.lineTo(reach-1.6,tip+1.5)
      c.lineTo(reach-.4,tip+1.35)
      c.quadraticCurveTo(9,tip+3.3,7,wrist+3.4)
      c.quadraticCurveTo(5,wrist+2.5,.3,2.6)
      c.closePath()
      c.fillStyle=near?'#0a2450':'#1b3862'
      c.stroke()
      c.fill()
      c.fillStyle=near?'#5f81a8':'#8db0ca'
      c.beginPath()
      c.moveTo(1,.3)
      c.quadraticCurveTo(6,wrist-1,10,wrist)
      c.quadraticCurveTo(6,wrist+1,1,.3)
      c.fill()
      c.restore()
    }
    wing(false)
    wing(true)
    c.fillStyle='#071f47'
    c.beginPath()
    c.moveTo(-3,1)
    c.lineTo(-6,3.5)
    c.lineTo(-5,4.5)
    c.lineTo(-2,3)
    c.quadraticCurveTo(2,3.9,4,.6)
    c.lineTo(6,0)
    c.quadraticCurveTo(4,-2.7,2,-1.5)
    c.closePath()
    c.fill()
    c.restore()
  }
  // Birds use their own flight clock. They coast between short wing strokes,
  // following different paths rather than translating a fixed flock image.
  function birds(c,x,y,span,sky,size,time,strength,desktop){
    const group=Math.floor(time/10.6), phase=time%10.6
    if(phase>8.8||strength<.07)return
    const dir=group%2?-1:1
    for(let i=3;i>=0;i--){
      if(i===3&&group%3)continue
      const age=phase-[0,.68,1.04,1.82][i]
      const u=age/(6.52+.2*i)
      if(u<0||u>1)continue
      const path=dir===1?u:1-u
      const px=x+span*(path*1.15-.075)
      let py=y+sky*(.28+.11*wave(age*1.19+i*.7)+[0,.31,-.09,.19][i]
        +(desktop?.22:.16)*Math.cos(age*.8+group*1.32))
      if(!desktop){
        // Slip through the patch of sky between top controls and gem gauge.
        // Turn above the flag when crossing the face of the peak.
        const gap=(buttonBase+gaugeTop)*.5
        const arc=smooth((px-rightLimit+70)/64)
        py=mix(py,gap+(py-toolbar)*.24,arc)
        const crest=1-smooth((Math.abs(px-w*.538)-12)/39)
        py=mix(py,Math.max(13,toolbar-7+(py-toolbar)*.35),crest)
      }
      const beatTime=(age+.37*i)%(2.5+i*.16)
      const motion=smooth((1.53-beatTime)*4)*smooth(beatTime*8)
      const stroke=.32+motion*(wave(beatTime*tau*(2.39+i*.15))-.32)
      const tilt=wave(age*1.73+i*.78)
      const nearSize=size*[1,.8,.6,.62][i]*(1+.1*wave(age*.9))
      fly(c,px,py,nearSize,dir,.13*tilt,stroke,wave(age*1.3+i),
        strength*(1-i*.071)*smooth(age*2)*smooth((1-u)*10))
    }
  }
  function clouds(c,width,height,scroll,bright,desktop){
    const peakY=height*(desktop?.126:.093)
    for(let i=0;i<6;i++){
      const step=(scroll*(.012+i*.002)+(i*.392+.12))%1
      const span=width*(.3+.078*(i%4))
      const x=mix(-span*.57,width+span*.57,step)
      const y=peakY*(.25+i*.36)+Math.sin(i*9.82+scroll*.45)*4
      c.save()
      c.translate(x,y)
      c.rotate((.53-step)*.44-.06)
      stamp(c,cirrus,0,0,span,span*(.134+.01*i),(.33+.19*(i%2))*bright)
      c.restore()
    }
    for(let i=0;i<5;i++){
      const step=(scroll*(.023+.004*i)+(.21+i*.413))%1
      const span=width*(.25+.049*(i%4))
      const x=mix(-span*.55,width+span*.55,step)
      // Dissolve into the rock silhouette and re-emerge on the other side.
      const side=smooth((Math.abs(x/width-.5)-.095)*7)
      const y=height*((desktop?.268:.2)+.016*(i%3))+.02*span*wave(i*1.586+scroll*.35)
      stamp(c,bank,x,y,span,span*.19,(.34+.65*side)*bright)
    }
  }
  function drift(c,x,y,span,clock,force,density){
    // Ground-hugging snow curls off the crest, then blows flat and thins out.
    for(let i=0;i<18;i++){
      const u=(i*.618034+clock*(.26+.052*(i%4)))%1
      const z=wave(i*18.39)
      const size=span*(.084+.38*u)*(.91+.26*z)
      const height=span*(u*(.16+z*.073)+wave(u*4+i)*.034)
      const px=x+direction*u*span*(.67+.4*force)
      const py=y-height
      const strength=density*wave(u*Math.PI)**1.3*(.54+.3*z)
      stamp(c,snowDust,px,py,size,size*(.44-.21*force),strength)
      if(i%4===0)stamp(c,cirrus,px,py,size*1.7,size*.26,strength)
    }
  }
  function breeze(c,width,height,clock,gust,desktop){
    if(gust<.015)return
    // Thin arcing gusts break up into ice grains, never across a button.
    c.save()
    const scale=Math.min(1.5,width/390)
    c.lineCap='round'
    c.strokeStyle='#e9fdff'
    for(let j=0;j<9;j++){
      const t=(clock*(.51+j*.014)+j*.3819)%1
      const x=width*(t*1.58-.36)
      const y=height*(desktop?.17+j*.084:[.09,.11,.215,.234,.32,.57,.832,.905,.971][j])+
        8*scale*wave(t*8+j*5)
      const dx=width*(.11+.027*(j%4))
      const bend=scale*(j%2?6:-9)
      c.beginPath()
      c.moveTo(x,y)
      c.bezierCurveTo(x+dx*.4,y-bend,x+dx*.7,y-bend,x+dx,y-bend*1.4)
      c.lineWidth=(j%3?.94:1.68)*scale
      c.globalAlpha=gust*(j%3?.63:.88)*wave(t*Math.PI)
      c.stroke()
      stamp(c,veil,x+dx,y-bend*1.4,dx*.24,3*scale,.83*gust)
    }
    c.restore()
  }

  // Daylight and cloud shadows track the ridge behind the wall as well as the
  // light on the campsite. The distant haze moves more slowly than the snow.
  function camp(c,width,height,clock,t,sun,gust,desktop){
    for(let i=0;i<5;i++){
      const u=(clock*(.014+.006*i)+.213*i)%1
      const span=width*(.46+i*.043)
      const x=(width+span)*u-span*.5
      const y=height*((desktop?.405:.337)+.116*i)+wave(t*.65+3.14*i)*6
      stamp(c,bank,x,y,span,span*.25,.35+.18*gust)
      stamp(c,snowDust,x,y+height*.026,span*1.06,span*.33,.39)
    }
    const x=width*(desktop?.896:.889),y=height*(desktop?.731:.891)
    const r=width*(desktop?.1:.15)
    const warm=.58+.16*wave(t*2.61)+.07*wave(t*4.27)-.23*gust
    stamp(c,halo,x-r*.093,y,r*.72,r*.53,warm)
    stamp(c,halo,x-r*.12,y+r*.14,r*1.18,r*.24,warm*.83)
    // Steam rising from a camp stove beside the tent. A gust carries it away.
    for(let i=0;i<9;i++){
      const p=(i/9+t*.31)%1
      const bend=.18*wave(4*p+1.79*t)+.88*gust*direction
      const size=r*(.075+.29*p)
      stamp(c,snowDust,x-r*.48+r*p*bend,y+r*(.12-1.17*p),size,size*1.6,
        .72*wave(p*Math.PI)**.76)
    }
    const bankY=height*(desktop?.815:.963)
    const px=width*(desktop?.06:.44)
    stamp(c,veil,px+width*.209*wave(.79*t),bankY-width*.017,width*.59,width*.129,.31*sun)
    drift(c,px-width*.28,bankY,width*.59,clock*.67,gust,.11+.65*gust)
    if(gust>.01)drift(c,desktop?width*.814:width*.636,bankY*.95,width*.43,clock*.84,gust,.7*gust)
    for(let i=0;i<8;i++){
      const u=(i*.419+t*(.29+.012*i))%1
      const bright=smooth((.19-Math.abs(u-.5))*6)
      const px=width*(.026+i*.151)%width
      const py=height*(desktop?(px>width*.5?.815:.801):.948+.021*wave(i*3.937))
      glint(c,px,py,11*bright,sun*bright*.89)
    }
  }

  function resize(){
    w=ridge?.clientWidth||0
    h=ridge?.clientHeight||0
    vw=horizon?.clientWidth||0
    vh=horizon?.clientHeight||0
    const box=stage.getBoundingClientRect()
    const bar=wallet.getBoundingClientRect()
    const controls=document.getElementById('history').getBoundingClientRect()
    const gauge=document.getElementById('gauge').getBoundingClientRect()
    buttonBase=controls.bottom-box.top
    gaugeTop=gauge.top-box.top
    rightLimit=controls.left-box.left
    toolbar=bar.top+bar.height*.5-box.top
    peak=Math.round(.092*h)
    underSky=bar.right-box.left
    function fit(c,width,height,limit,dpr){
      if(!c)return
      const ratio=Math.min(dpr,window.devicePixelRatio||1,Math.sqrt(limit/(width*height||1)))
      c.canvas.width=Math.round(width*ratio)
      c.canvas.height=Math.round(height*ratio)
      c.setTransform(ratio,0,0,ratio,0,0)
    }
    fit(light,w,h,430000,1.65)
    fit(wide,vw,vh,1050000,1.2)
    nextPaint=0
  }
  // No random draws: calm periods alternate with short, unequal wind fronts.
  // Each has a fast onset, a second smaller pulse and a soft trailing edge.
  function windAt(t){
    let q=t%39
    for(const [start,len,force] of [[3.4,3.15,1],[13.65,2.87,.82],[22.12,3.66,.95],[33.42,2.46,.69]]){
      if(q<start||q>start+len)continue
      const u=(q-start)/len
      return force*smooth(u*3.1)*smooth((1-u)*1.63)*(.89-.11*Math.cos(u*18.6))
    }
    return 0
  }
  function render(c,width,height,t,level,gust,desktop){
    if(!c||!width||!height)return
    c.save()
    c.clearRect(0,0,width,height)
    if(desktop){
      // Body background uses center top/cover. Omit the opaque game area.
      const edge=(width-w)/2
      c.beginPath()
      c.rect(0,0,edge,height)
      c.rect(edge+w,0,edge,height)
      c.clip()
      const full=Math.max(width,height*1672/941)
      c.translate((width-full)/2,0)
      width=full
      height=full*941/1672
    }
    const sunX=desktop?width*.034:Math.min(w*.46,Math.max(underSky+21,w*.375))
    const sunY=desktop?height*.052:Math.max(21,toolbar)
    const day=(.84+.16*wave(t*1.73))*(1-.73*level)*(1-baffle*.66)
    const cover=.5+.5*wave(air*.69-1.8)
    const strength=day*(1-.38*cover-.16*gust)
    const radius=width*(desktop?.303:.58)
    if(!desktop){
      // Cool the baked edge flare, then carry the same source into the free
      // space beside the wallet. Retain the painting's warm left-hand light.
      stamp(c,bank,.021*w+w*.048*wave(air*.43),h*.022,w*.7,w*.185,.83)
    }
    clouds(c,width,height,air,day,desktop)
    lightFan(c,sunX,sunY,radius,t,strength)
    const veilX=sunX+Math.cos(air*.69-1.8)*radius*.88
    stamp(c,cirrus,veilX,sunY+radius*.043,radius*.84,radius*.15,cover*.43)
    const capX=width*.5, capY=desktop?height*.127:peak
    stamp(c,halo,capX-.043*width,capY+height*.052,width*.37,height*.185,.36*strength)
    const gleam=.5+.5*wave(t*1.96-1)
    glint(c,capX-width*(.012+gleam*.099),capY+height*gleam*.078,
      Math.min(width*.035,24),strength*(.34+.63*wave(Math.PI*gleam)))
    drift(c,capX,capY+1,width*(desktop?.193:.376),air*.735,gust,.23+.57*gust+level*.34)
    if(desktop){
      drift(c,width*.14,height*.363,width*.23,air*.67,gust,.17+.58*gust)
      drift(c,width*.9,height*.318,width*.18,air*.58,gust,.27+.56*gust)
    }
    camp(c,width,height,air,t,strength,gust,desktop)
    if(!stage.dataset.incident)breeze(c,width,height,passing,gust,desktop)
    const clear=(1-smooth((level-.57)*2.5))*(1-baffle)
    if(desktop){
      birds(c,0,height*.128,width*.49,height*.177,width*.028,flight*.85+2.3,clear,true)
      birds(c,width*.57,height*.061,width*.46,height*.164,width*.023,flight*.97+6.6,clear*.88,true)
    }else{
      const space=Math.min(58,Math.max(30,peak*.86))
      birds(c,0,Math.max(12,toolbar-4),w,space,Math.min(35,w*.089),flight+2.53,clear,false)
    }
    c.restore()
  }
  function draw(t,dt,level,gust,incident,slow){
    direction=stage.dataset.wind==='left'?-1:1
    if(stage.dataset.wind)gust=.87
    air+=dt*(1+1.36*gust+.31*level)
    flight+=dt*(1+.34*gust)
    passing+=dt*(1.05+.61*gust)
    baffle+=((incident?1:0)-baffle)*(1-Math.exp(-dt*6))
    // Slower cloud motion can yield redraws to the climber and to the two
    // brief, full-screen hazards. Their animation clock is independent.
    if(dt&&t<nextPaint)return
    nextPaint=t+(incident ? .19 : slow ? .09 : .038)
    const tilt=gust*(5+4*wave(t*17)),pull=1+gust*(.19+.06*wave(t*15))
    const pose=gust>.01?'skewY('+tilt.toFixed(1)+'deg) scaleX('+pull.toFixed(2)+')':''
    if(pose!==lastPose){
      pole.style.transform=pose
      lastPose=pose
    }
    render(light,w,h,t,level,gust,false)
    if(vw)render(wide,vw,vh,t,level,gust,true)
  }
  return {draw,resize,windAt}
}
