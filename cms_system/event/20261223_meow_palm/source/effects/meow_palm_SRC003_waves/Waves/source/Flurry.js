// Index by displayed target, nearest first. Seconds relative to the first hit.
export const onset=[.7,0,11/30,.2]
const cap=v=>Math.min(1,Math.max(v,0)),tau=Math.PI*2
export function flurry(c,t,pts,quiet,solo=-1){
 c.save();if(solo===-1){c.beginPath();c.rect(0,69,390,617);c.clip()}
 function bloom(r,stops){
  let g=c.createRadialGradient(0,0,0,0,0,r)
  stops.forEach(([u,v])=>g.addColorStop(u,v))
  c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)
 }
 function flare(r,width,a,color){
  c.save();c.rotate(a);c.beginPath();c.moveTo(-r,0)
  c.quadraticCurveTo(-.05*r,-width*.07,0,-width)
  c.quadraticCurveTo(.05*r,-width*.07,r,0)
  c.quadraticCurveTo(.05*r,width*.07,0,width)
  c.quadraticCurveTo(-.05*r,width*.07,-r,0)
  c.fillStyle=color;c.fill();c.restore()
 }
 function ring(r,width,col,start=0,arc=tau){
  c.beginPath();c.arc(0,0,r,start,start+arc);c.lineWidth=width;c.strokeStyle=col;c.stroke()
 }
 function badge(size,a){
  c.save();c.scale(size,size);c.rotate(a);let p=new Path2D()
  p.moveTo(0,-.23);p.bezierCurveTo(.23,-.23,.72,.25,.59,.51);p.bezierCurveTo(.44,.81,.17,.61,0,.62);p.bezierCurveTo(-.17,.61,-.44,.81,-.59,.51);p.bezierCurveTo(-.72,.25,-.23,-.23,0,-.23)
  for(let k of [-1.5,-.5,.5,1.5]){
   let x=k*.442,y=-.60+.16*k*k;p.moveTo(x,y);p.ellipse(x,y,.161,.242,k*.39,0,tau);p.closePath()
  }
  c.fillStyle='#fffbcc';c.shadowColor='#ff5800';c.shadowBlur=7;c.fill(p);c.restore()
 }
 if(quiet){
  for(let [x,y] of pts){c.save();c.translate(x,y);badge(24,0);c.restore()}
  c.restore();return
 }
 let active=cap((t+.42)*4)*cap((1.36-t)*3.6)
 c.fillStyle='rgba(14,4,44,'+active*.23+')';if(solo===-1)c.fillRect(0,0,390,844)
 if(t<0&&solo===-1){
  c.save();c.globalCompositeOperation='lighter'
  for(let j of [-1,1]){
   c.save();c.translate(195+j*122,548)
   c.globalAlpha=active*.82;bloom(96,[[0,'#fec4ff'],[.38,'#9624c6aa'],[1,'#5000ff00']])
   for(let i=0;i<17;i++){c.rotate(2.4);let q=23+((i*13-300*t)%60);c.fillStyle='#ecc1ff';c.fillRect(q,0,13,1.2)}
   c.restore()
  }c.restore()
 }
 for(let i of [1,3,2,0]){
  if(solo!==-1&&i!==solo)continue;let u=t-onset[i],last=i===0,d=last?.62:.44
  if(u<-.14||u>d)continue
  let [x,y]=pts[i],side=i===1||i===2?-1:1
  let power=last?1.28:i===3?.64:.83
  c.save();c.translate(x,y);c.scale(power,power)
  if(u<.026&&solo===-1){
   let f=cap(1+u/.14),dx=(195+side*155-x)/power,dy=(615-y)/power
   c.save();c.rotate(Math.atan2(dy,dx));let len=Math.hypot(dx,dy)
   c.translate(len*(1-f)**2,0);c.globalAlpha=cap(1-u/.026)*cap(4*f)*.56
   for(let j of [-1,0,1]){
    c.save();c.translate(0,j*17);c.rotate(j*.04)
    for(let [w,color] of [[9,'#660fcaa0'],[4,'#ce5cff'],[1.9,'#fff8ff']]){
     c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(32,-w*2,len*.82,0);c.quadraticCurveTo(47,w,-8,0)
     c.fillStyle=color;c.fill()
    }c.restore()
   }c.restore()
  }
  if(u<0){c.restore();continue}
  let fade=cap((d-u)*5),a=.2+i*1.9
  c.globalAlpha=fade
  if(u<.125){
   let f=.68+.32*cap(u/.036),k=cap((.125-u)*17)
   c.save();c.globalAlpha*=k;c.rotate(a)
   for(let [s,color] of [[1,'#930832'],[.91,'#ff4215'],[.74,'#ffdc39'],[.50,'#fffddf']]){
    c.beginPath()
    for(let j=0;j<40;j++){
     let q=tau*j/40,r=(j%2?26+6*Math.sin(j*5):j%10===0?124:55+Math.cos(17*j)*20)*s*f
     c.lineTo(r*Math.cos(q),r*Math.sin(q))
    }
    c.closePath();c.fillStyle=color;c.fill()
   }c.restore()
  }
  if(!last&&u>.055){
   let p=cap((u-.055)/.35),r=30+34*Math.sin(Math.PI*.83*p)
   c.save();c.globalAlpha*=cap((u-.055)*20)
   bloom(r*1.6,[[0,'#ffffffff'],[.22,'#83ccfffa'],[.62,'#2026eece'],[1,'#8a24ff00']])
   for(let j=0;j<3;j++)ring(r+6*j,2.6-j*.83,['#f1ffff','#55bfff','#c878ff'][j],a+p*3+j*2.09,5.8-p*4)
   flare(r*1.47,r*1.16,p*.91,'#b3fcff');flare(r*1.28,r*.97,p*.91,'#ffffff')
   c.restore()
  }
  if(last&&u>.041){
   let p=cap((u-.041)/.56),r=43+60*(1-(1-p)**4)
   c.save();c.globalAlpha*=cap(p*15)
   bloom(r,[[0,'#661346d0'],[.51,'#ad1625a0'],[.81,'#ff571165'],[.94,'#ff9c16da'],[1,'#ffe38600']])
   ring(r*.94,2,'#ffef9a');ring(r*1.1,1.1,'#ffb939',a+4*p,4.3)
   c.globalCompositeOperation='lighter'
   for(let j=0;j<3;j++){c.save();c.scale(1,.18);bloom(178-j*19,[[0,'#fff5be'],[.55,'#fa5c08aa'],[1,'#ff891000']]);c.restore()}
   flare(205,17,-.03,'#ffdc69');flare(133,83,.01,'#ffffed')
   c.restore()
  }
  for(let j=0;j<32;j++){
   c.save();c.rotate(j*2.4+a);let dist=(25+(j*27%44)+u*(120+j*17%145))*(last?1.18:1)
   c.translate(dist,0);c.globalAlpha*=cap(1-u*2.3);let l=(6+j%7*3)*cap(1-u*3)
   c.fillStyle=j%3===0?'#ffffda':last||u<.12?'#ffb422':'#8bdfff'
   c.beginPath();c.moveTo(l,0);c.lineTo(0,1.5);c.lineTo(-l*.52,0);c.lineTo(-1,-1.5);c.fill();c.restore()
  }
  if(last&&u>.135){c.save();c.globalAlpha*=cap((u-.135)*12);bloom(64,[[0,'#b81111'],[.74,'#dc3909d9'],[1,'#ff570000']]);badge(53,-.17);c.restore()}
  c.restore()
 }
 c.restore()
}
