// Bubble paths and highlights authored for the 560 × 352 greeting camera.
import {ease,pop,loop} from './cues.js?v=sr16'
const {sin,cos,PI}=Math
const tau=2*PI
export function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
}
function glow(c,x,y,r,colors){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  for(const [o,col] of colors)g.addColorStop(o,col)
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
export function sun(c,a){
  // Glints at the revolving lamp and a wash of sunlight over the spray.
  const sweep=Math.pow(.5+.5*cos(a.phase*3-.41),13)
  glow(c,216,51,7+9*sweep,[[0,'#fffde3'],[.26,'#ffca4c70'],[1,'#ff8f1400']])
  if(sweep>.04)sparkle(c,216,51,6*sweep,.14*sin(a.phase))
  glow(c,400,18,134,[[0,'#fff5c6a6'],[.25,'#ffefd454'],[1,'#ffcaae00']])
  c.save()
  c.filter='blur('+(c.canvas.width/560*2.1)+'px)'
  c.translate(396,8)
  for(let j=0;j<10;j++){
    c.save()
    c.rotate(1.28+j*.168+.009*sin(a.phase+j))
    const g=c.createLinearGradient(0,0,185,0)
    g.addColorStop(0,'#fffbea2d');g.addColorStop(.46,j%3?'#fffeff0c':'#fff7e71d');g.addColorStop(1,'#86def900')
    c.fillStyle=g
    c.beginPath();c.moveTo(0,0);c.lineTo(185,-3-j*.31);c.lineTo(185,4+j*1.2);c.fill()
    c.restore()
  }
  c.restore()
}
function sparkle(c,x,y,r,angle=0){
  c.save();c.translate(x,y);c.rotate(angle)
  glow(c,0,0,r*1.6,[[0,'#fff'],[.15,'#cafcffaa'],[1,'#6cfcfe00']])
  c.scale(r,r);c.fillStyle='#fffeee';c.beginPath();c.moveTo(0,-1.1)
  c.quadraticCurveTo(.06,-.062,.88,0);c.quadraticCurveTo(.066,.043,0,1.1)
  c.quadraticCurveTo(-.065,.048,-.88,0);c.quadraticCurveTo(-.045,-.054,0,-1.1)
  c.fill();c.restore()
}
function bubble(c,x,y,r,alpha,squash,focus=false){
  if(r<.1||alpha<.01)return
  c.save()
  c.translate(x,y)
  c.scale(r*squash,r/squash);c.globalAlpha=alpha
  c.beginPath();c.arc(0,0,1,0,tau);c.clip()
  if(focus){
    const s=c.canvas.width/560
    c.globalAlpha=.66*alpha
    c.drawImage(c.canvas,(x-.86*r)*s,(y-.83*r)*s,1.65*r*s,1.64*r*s,-1,-1,2,2)
    c.globalAlpha=alpha
  }
  const film=c.createLinearGradient(-.67,-.72,.68,.78)
  film.addColorStop(0,'#b4fcffe0');film.addColorStop(.27,'#5cdeff53')
  film.addColorStop(.56,'#409df709');film.addColorStop(.7,'#f27eff20')
  film.addColorStop(.83,'#ffbbf793');film.addColorStop(1,'#68ecffe8')
  c.fillStyle=film;c.fillRect(-1,-1,2,2)
  const rim=c.createRadialGradient(-.06,.03,.49,0,0,1)
  for(const [p,color] of [[0,'#19afff02'],[.45,'#1271ce39'],[.68,'#8cf7ff71'],[.85,'#fffefad0'],[.949,'#ffffff'],[1,'#45beffbf']])rim.addColorStop(p,color)
  c.fillStyle=rim;c.fillRect(-1,-1,2,2)
  c.lineCap='round'
  for(const [a,b,rad,w,col] of [[3.78,4.81,.76,.147,'white'],[5.23,5.66,.81,.068,'#fff8df'],[.42,1.26,.787,.095,'#fff6e4'],[1.58,2.91,.87,.104,'#77ffff'],[2.41,3.2,.928,.034,'white']]){
    c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(0,0,rad,a,b);c.stroke()
  }
  for(const [xx,yy,rr] of [[-.46,-.49,.125],[-.69,-.23,.055],[.58,.43,.067]]){
    c.fillStyle='white';c.beginPath();c.arc(xx,yy,rr,0,tau);c.fill()
  }
  c.restore()
}
export function airy(c,a,front){
  const rnd=random(front?1605:6715)
  for(let i=0;i<(front?9:28);i++){
    const sign=i%2?1:-1
    const freq=1+Math.floor(rnd()*3)
    const u=(rnd()+freq*a.t/loop)%1
    const radius=1.67+Math.pow(rnd(),2)*(front?7.55:6.32)
    const level=front?214:246
    const x=280+sign*(99+rnd()*86+u*17+sin(a.phase*freq+i*3)*8.4)
    const y=(front?301:256)-u*level
    const opacity=(front?.95:.82)*ease(0,.13,u)*ease(1,.68,u)
    bubble(c,x,y,radius,opacity,1+.018*sin(a.phase*4+i))
    const g=Math.pow(.5+.5*sin(a.phase*4+3*i),40)*opacity
    if(g>.2&&radius>4.75)sparkle(c,x-radius*.59,y-radius*.62,g*radius*.93,.08)
  }
}
// A drifting bubble comes to rest on the tip of the nose. It squashes on
// contact, springs back, and releases a ring of droplets into gravity.
export function trick(c,{t}){
  if(t<2.16||t>pop+.65)return
  if(t<pop){
    const f=ease(2.23,4.27,t), h=ease(2.13,3.49,t), h2=ease(3.52,4.249,t)
    const x=407-123*f+16*sin(f*PI)+3*sin(f*4*PI)
    const y=228-163*h+68*h2-1.5*sin(7*(t-2.16))
    const rid=ease(2.16,2.54,t)
    const crush=ease(4.1,4.26,t)*ease(4.41,4.26,t)
    const r=12*rid+5*f+2*crush
    bubble(c,x,y,r,ease(2.16,2.33,t),1+.154*crush+.032*sin(t*12),true)
    const g=.5+.5*sin(t*8.9)
    sparkle(c,x-r*.66,y-r*.69,1.25+6.75*g,.11*sin(t*4))
    return
  }
  const f=t-pop, x=284, y=134
  c.save()
  c.globalAlpha=ease(.163,0,f)
  c.strokeStyle='#d1fcff';c.lineWidth=1.55
  c.beginPath();c.ellipse(x,y,20+f*109,16+f*129,0,0,tau);c.stroke()
  glow(c,x,y,29+f*97,[[0,'#fffcf89d'],[1,'#caffff00']])
  c.restore()
  const rnd=random(852)
  for(let i=0;i<24;i++){
    const angle=tau*(i+rnd())/24
    const speed=78+rnd()*112, d=13+speed*f
    const px=x+d*cos(angle),py=y+d*sin(angle)-f*(80+rnd()*32)+f*f*218
    const g=ease(.5+rnd()*.125,.05,f)
    if(i%5===0)sparkle(c,px,py,(3+6*rnd())*g*(.2+.8*ease(0,.067,f)),f*.55)
    else bubble(c,px,py,(1.25+rnd()*2.1)*g,g,1)
  }
}
