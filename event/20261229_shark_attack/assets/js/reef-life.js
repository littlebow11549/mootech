// Local life below the prize waterline. Uses the player clock so it also
// runs on the receipt and in stills mode, without another animation loop.
window.makeReefLife=function(canvas){
  const g=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
  if(!g)return ()=>{}
  const {PI,sin,cos,abs,min,max}=Math,turn=2*PI
  const clamp=x=>max(0,min(1,x))
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
  function gradient(ctx,from,to,colors){
    const l=ctx.createLinearGradient(...from,...to)
    colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c))
    return l
  }
  // Bake the internal reflections once. The visible highlights move with
  // each bubble's oscillation and flatten at the surface.
  function makeBubble(){
    const b=document.createElement('canvas')
    b.width=b.height=96
    const q=b.getContext('2d')
    q.translate(48,48)
    const lens=q.createRadialGradient(-6,-9,4,0,0,44)
    for(const [u,c] of [[0,'#06369e0d'],[.58,'#0d65b933'],[.81,'#2ec4fa52'],[.92,'#77edff87'],[.97,'#b0faffdc'],[1,'#83e7ff18']])lens.addColorStop(u,c)
    q.fillStyle=lens
    q.beginPath();q.arc(0,0,44,0,turn);q.fill()
    q.lineCap='round'
    for(const [radius,angle,len,size,c] of [[39,3.93,.96,5,'#e2ffff'],[37,1.05,1.34,5,'#53baff'],[38,.53,.23,7,'#fffbdf'],[32,4.02,.4,5,'#fff'],[43,5.45,.61,2,'#6feeff']]){
      q.beginPath();q.arc(0,0,radius,angle,angle+len)
      q.strokeStyle=c;q.lineWidth=size;q.stroke()
    }
    return b
  }
  const bubble=makeBubble()
  // Profile points in fish-length units. Body, tail and pectoral fins flex
  // at different phases. A school reverses direction in a banked turn.
  function butterfly(x,y,size,heading,pitch,beat,gold,alpha){
    const swing=sin(beat),wake=cos(beat),tail=-.85+.077*swing
    g.save()
    g.translate(x,y);g.rotate(pitch)
    g.scale(size*(heading<0?-1:1)*(.3+.7*abs(heading)),size)
    g.globalAlpha=alpha
    function path(d,c){
      const p=new Path2D(d)
      g.fillStyle=c;g.fill(p)
      return p
    }
    path('M-.4 -.08 Q-.34 -.4 -.12 -.39 L.25 -.18 L-.26 .12 Q-.47 .4 -.3 .06',
      gold?'#ff9223':'#0669c9')
    g.save();g.translate(-.37,0);g.rotate(.26*wake)
    path('M.04 0 Q-.06 -.14 '+(tail+.52)+' -.2 Q-.23 0 '+(tail+.52)+' .19 Q-.07 .16 .04 0',
      gold?'#ffc338':'#ffc345')
    g.restore()
    const profile='M.53 .015 Q.29 -.3 .037 -.275 Q-.19 -.255 -.43 -.044 L-.44 .045 Q.01 .47 .53 .015'
    const body=path(profile,gradient(g,[0,-.28],[0,.27],gold?
      ['#fcffb1','#ffbc20','#ed6013','#ffd793']:['#aaffff','#19c2ff','#2362e6','#8ddfff']))
    g.save();g.clip(body)
    if(gold){
      for(const f of [-.14,.11])path('M'+f+' -.33 q-.18 .3 .048 .66 l.09 .02 q-.19 -.27 -.011 -.65',
        '#fffcdf')
    }else{
      path('M-.51 .006 Q-.16 -.22 .14 -.17 Q.42 -.15 .22 -.01 Q.054 -.093 -.18 .11 L-.36 .049',
        '#002f86')
      path('M-.12 -.088 Q.05 -.17 .088 -.064 Q.04 .012 -.12 -.088','#3ccef9')
    }
    g.restore()
    g.save();g.rotate(.21+.27*wake)
    path('M.094 .007 Q-.046 -.014 -.16 .156 Q.014 .193 .094 .007',
      gold?'#fff0a4bf':'#88edffbf')
    g.restore()
    for(const [dx,dy,r,c] of [[.267,-.054,.079,'#fffbe1'],[.281,-.048,.056,'#01183b'],[.289,-.081,.018,'#fff']]){
      g.fillStyle=c;g.beginPath();g.arc(dx,dy,r,0,turn);g.fill()
    }
    g.restore()
  }
  let elapsed=0,last=-10,w=0,h=0,dirty=true
  if(window.ResizeObserver)new ResizeObserver(()=>dirty=true).observe(canvas)
  function size(){
    w=canvas.clientWidth;h=canvas.clientHeight
    if(!w||!h)return
    const k=min(2,devicePixelRatio||1,Math.sqrt(490000/(w*h)))
    canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)
    g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
    dirty=false
  }
  function plume(t,side,S){
    const offset=side===1?.37:2.4
    for(let j=0;j<17;j++){
      const l=j%4,group=j>>2
      const k=.5+.5*sin(j*113+offset)
      const p=((t+offset)/(3.1+.39*group)+group*.221+l*.041)%1
      const r=S*(l===0?4.8+k*2.33:1.3+k*2.15)*(.61+.62*p)
      const x=(.032+.029*(group%3)+.046*p+.018*sin(t*1.7+1.78*j+p*7)+.007*cos(13*p+t))*w
      const y=h*(.84-p*.778+.026*sin(2.8*j))
      const a=.46+.32*k
      g.save()
      g.globalAlpha=a*ease(p*7)*ease((1-p)*6)
      g.translate(side===1?x:w-x,y)
      g.scale(1+.06*sin(5*t+j),1-.05*sin(5*t+j))
      g.rotate(.37*sin(3*t+j))
      g.drawImage(bubble,-r,-r,r*2,r*2)
      g.restore()
    }
  }
  return function reefFrame(dt,wide,force){
    if(reduce.matches||wide)return
    elapsed+=min(.18,max(0,dt))
    if(!force&&elapsed-last<1/30-.001)return
    last=elapsed
    if(dirty||force||!window.ResizeObserver)size()
    if(!w||!h)return
    const t=elapsed,S=min(w/390,h/161)
    g.clearRect(0,0,w,h)
    for(const side of [-1,1]){
      // Leave the middle half fully transparent even at a large multiplier.
      g.save()
      g.beginPath();g.rect(side===1?0:w*.748,0,w*.252,h);g.clip()
      for(let j=0;j<3;j++){
        const u=t*(side===1?.92:.78)+side*1.2+1.07-j*.38
        const progress=sin(u),direction=cos(u)
        const length=S*(j===0?27:19-3*j)
        const x=w*(.065+.126*progress)-j*4*S
        const y=h*((side===1?.467:.496)+.082*direction+.036*sin(2.1*t+.76*j)+[0,.123,-.079][j])
        const a=(j===0?.92:.65)*ease((x/w+.07)*13)
        if(a>.01)butterfly(side===1?x:w-x,y,length,side*direction,side*(.12*cos(t*1.9+j)-.17*progress),
          t*(10.3+j*1.7)+j,side===1?j!==1:j===2,a)
      }
      plume(t,side,S)
      g.restore()
    }
  }
}
