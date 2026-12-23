const pi=Math.PI,TA=pi*2,{sin,cos}=Math
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x))
export const delay=3/30
export function pose(cam,l,r,m,t){
 const palm=m===1
 const load=ease((t+.76)/.44)*(1-ease((t+.27)/.16)),push=ease((t+.29)/.181)*(1-ease((t-(palm?.084:.24))/.32))
 const wobble=t=>t<0?0:Math.exp(-t*14)*cos(69*t)
 let shock=palm?wobble(t):.57*wobble(t)-.84*wobble(t-delay)
 cam.zoom=1-.042*load+.039*push+.081*shock
 cam.rotation.x+=shock*.038;cam.rotation.y-=shock*.017;cam.rotation.z+=shock*.02
 cam.updateProjectionMatrix()
 if(!palm)return
 for(let [i,h] of [l,r].entries()){
  const side=i?1:-1,k=palm?(i?push:push*.17):push
  h.position.x+=side*((palm?.025:-.132)*load-(palm?.132:.047)*k)
  h.position.y+=load*(palm?-.046:.035)+k*(palm?.027:.089)-shock*.014
  h.position.z+=load*.072-k*.18
  h.rotateZ(palm?k*3.08+load*.54:side*(k*.66+load*1.54))
  h.rotateX((palm?-.56:.16)*k);h.scale.multiplyScalar(1+.24*k)
 }
}
export function cast(c,m,t,pts,quiet=false){
 const palm=m===1,ch=palm?'#ff5618':'#0485ff',light=palm?'#ffdd56':'#5dfbff',edge=palm?'#d61508':'#243cf9'
 const gain=ease((t+.72)/.39)*(1-ease((t-.32)/.48))
 if(gain===0)return
 c.save();c.beginPath();c.rect(0,68,390,617);c.clip()
 function glow(x,y,r,amount,color=ch){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=sat(amount)
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'#fffbd6');g.addColorStop(.22,color+'f0');g.addColorStop(1,color+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
 }
 function stroke(p,w,tint){c.lineWidth=w;c.strokeStyle=tint;c.stroke(p)}
 function fire(p,w){stroke(p,w*3,edge+'64');stroke(p,w*1.75,ch);stroke(p,w,light);stroke(p,w*.4,'#fffef3')}
 function ray(x,y,a,length,w,tint){
  c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(length*.2,w);c.lineTo(length,0);c.lineTo(length*.24,-w);c.closePath();c.fillStyle=tint;c.fill();c.restore()
 }
 function seal(x,y,r,tilt){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(r,r)
  let p=new Path2D()
  p.moveTo(0,-.18);p.bezierCurveTo(.22,-.18,.69,.29,.56,.56);p.bezierCurveTo(.46,.78,.14,.6,0,.62);p.bezierCurveTo(-.14,.6,-.46,.78,-.56,.56);p.bezierCurveTo(-.69,.29,-.22,-.18,0,-.18)
  for(let i=-1.5;i<2;i++){p.moveTo(.445*i+.166*cos(i*.325),-.55+i*i*.162+.166*sin(i*.325));p.ellipse(.445*i,-.55+i*i*.162,.166,.236,i*.325,0,TA);p.closePath()}
  let g=c.createLinearGradient(0,-.75,.15,.69);g.addColorStop(0,'#fff49f');g.addColorStop(.31,'#ffaf1b');g.addColorStop(.65,'#ff5010');g.addColorStop(1,'#be0813')
  c.shadowColor='#ff5614';c.shadowBlur=13;c.fillStyle=g;c.fill(p);c.shadowBlur=0
  stroke(p,.086,'#ff660c');stroke(p,.04,'#fffdd1')
  c.save();c.clip(p);c.globalCompositeOperation="screen";for(let j=0;j<12;j++){let a=j*2.4;ray(.54*cos(a),.49*sin(a),a+.48,.42,.033,"#fff49f60")}c.restore()
  c.restore()
 }
 function orbit(x,y,r,rot,n,w){
  c.save();c.translate(x,y);c.rotate(rot)
  for(let j=0;j<n;j++){
   let a=j*TA/n,p=new Path2D()
   for(let i=0;i<27;i++){
    let b=a+i*(TA/n)/30,d=r*(1-.16*(i/27)**3)+sin(i*2+j)*1.1
    p.lineTo(cos(b)*d,sin(b)*d)
   }fire(p,w)
  }c.restore()
 }
 function blast(x,y,u,size){
  if(u<0||u>.52)return
  c.save();c.translate(x,y);c.scale(size,size)
  c.globalAlpha*=sat((.52-u)*3.9)
  glow(0,0,136,sat(1-u*4))
  for(let j=0;j<47;j++){
   let a=j*2.4,d=29+(j*31%49)+(1-Math.exp(-4*u))*(j*71%140+49),l=(8+j*17%55)*sat(1-u*2.6)
   ray(cos(a)*d,sin(a)*d+u*u*175,a+u*.48,l,1+j%3,j%3===0?'#fffbd6':j%2?ch:light)
  }
  let r=28+137*(1-Math.exp(-u*7))
  c.save();c.scale(1,.77);orbit(0,0,r,u*5,3,3*sat(1-u*2.4)+.18);c.restore()
  if(u<.14){
   c.globalAlpha*=sat((.14-u)*18)
   let z=.6+.45*sin(u*24)
   for(let [h,tint] of [[1,edge],[.89,light],[.7,'#fffde8']]){
    let p=new Path2D()
    for(let j=0;j<44;j++){
     let a=j*pi/22+.06,r=(j%2===1?23:54+31*cos(j*21)+(j%10===0?50:0))*h*z
     p.lineTo(cos(a)*r,sin(a)*r)
    }
    p.closePath();c.fillStyle=tint;c.fill(p)
   }
  }
  c.restore()
 }
 if(quiet){
  if(palm)seal(...pts[0],56,-.13)
  else for(let [x,y] of pts.slice(1,3))ray(x-48,y,0,96,6,light)
  c.restore();return
 }
 const vign=c.createRadialGradient(198,427,64,196,427,390)
 vign.addColorStop(0,'#160d3008');vign.addColorStop(1,palm?'#370315ce':'#00092cdd')
 c.globalAlpha=gain;c.fillStyle=vign;c.fillRect(0,0,390,844)
 if(t<-.13){
  c.save();c.globalAlpha*=sat((-t-.13)*9)
  let p=ease((t+.7)/.5),x=palm?310:341,y=palm?538:579-66*p
  glow(x,y,102*p+5,p*.85)
  for(let j=0;j<32;j++){
   let a=j*2.4+t*.76,d=21+(j*19-300*t)%138
   ray(x+cos(a)*d,y+sin(a)*d,a+pi,6+j%5*6,1.3,j%2?light:'#fff')
  }
  orbit(x,y,28+30*p,6*t,3,1.8)
  if(palm)seal(x,y,p*41,-.38)
  else {for(let i=0;i<6;i++)ray(x,y,i*pi/3+5*t,41,4,'#fff')}
  c.restore()
 }
 if(palm){
  const [x,y]=pts[0],p=ease((t+.26)/.26)
  if(t>=-.26&&t<.33){
   c.save();c.globalAlpha*=sat((.33-t)*7)
   const xx=x+83*(1-p),yy=y+52*(1-p)-86*sin(p*pi),r=36+63*p+15*sat(t*5)
   glow(xx,yy,r*1.81,.71)
   for(let j=0;j<49;j++){
    let a=2.4*j,d=r+9+j%5*9
    ray(xx+cos(a)*d,yy+sin(a)*d,a,23+j%6*14,1.12,j%3===0?'#fff2ae':'#ff6a1ca8')
   }
   orbit(xx,yy,r*1.03,t*4.2,4,2.6);orbit(xx,yy,r*1.18,-t*4.7,3,1)
   seal(xx,yy,r,-.26+p*.12);c.restore()
  }
  blast(x,y,t,1.18)
 }else{
  // Curved wavefront advances in depth. The middle touches first.
  const p=sat((t+.27)/.27), q=sat(t/.53)
  const y0=463-126*p**1.42-184*q
  const radius=27+172*Math.sin(p*1.57)+Math.min(24,q*84)-q*q*42
  const depth=20+73*p-26*q
  if(t>=-.27&&t<.5){
   c.save()
   c.globalAlpha*=sat((.48-t)*4)*sat((t+.27)*14)
   c.translate(195+89*(1-p),y0+50*(1-p));c.rotate(-.39*(1-p))
   function ribbon(r,drop,thick,alpha){
    c.save();c.translate(0,drop);c.globalAlpha*=alpha
    let g=c.createLinearGradient(0,0,0,depth+thick)
    g.addColorStop(0,'#f8ffff');g.addColorStop(.22,'#a0ffff');g.addColorStop(.45,'#10dfff');g.addColorStop(.84,'#1a58f4');g.addColorStop(1,'#3930ea')
    let path=new Path2D()
    for(let j=-60;j<=60;j++){let f=j/60;path.lineTo(f*r,depth*f*f)}
    for(let j=60;j>=-60;j--){let f=j/60;path.lineTo(f*r,depth*f*f+thick*(1-f*f))}
    path.closePath()
    c.shadowColor='#139fff';c.shadowBlur=22;c.fillStyle=g;c.fill(path);c.shadowBlur=0
    let rim=new Path2D()
    for(let j=-60;j<=60;j++){let f=j/60;rim.lineTo(f*r,depth*f*f)}
    stroke(rim,6,'#23dfff');stroke(rim,3,'#ffffff')
    c.restore()
   }
   ribbon(radius*.92,37,49,.22);ribbon(radius*.97,17,57,.44)
   ribbon(radius,0,54,1)
   c.globalCompositeOperation='lighter'
   for(let j=0;j<66;j++){
    let f=sin(j*61.3+t*1.6),x=radius*f,y=depth*f*f
    let len=(9+j%9*6)*(1-f*f)
    ray(x,y+2,pi/2-f*.82,len,1.3,'#67ffff90')
   }
   for(let side of [-1,1]){
    glow(side*radius*.86,depth*.74,59,.92)
    let trail=new Path2D()
    trail.moveTo(side*radius*.8,depth*.64)
    trail.quadraticCurveTo(side*radius*1.14,depth*1.05,-127,518-y0)
    c.globalAlpha*=.81;stroke(trail,13,'#1575ff49');stroke(trail,3,'#4cefffbd')
   }
   glow(0,4,74,.89)
   c.restore()
  }
  if(t<.18&&t>-.31){
   c.save();c.globalAlpha*=sat((.18-t)*4)
   let sweep=ease((t+.33)/.395)
   let x=355-321*sweep,y=493-27*sin(sweep*pi)
   for(let j=0;j<4;j++){
    let curve=new Path2D()
    curve.moveTo(401,534+j*11)
    curve.quadraticCurveTo(284,567+j*16,x,y+6*j)
    if(j===0)fire(curve,5);else stroke(curve,2,'#a4faffaa')
   }
   glow(x,y,74,.68)
   c.restore()
  }
  blast(195,339,t,.57)
  blast(77,340,t-delay,.65);blast(312,340,t-delay,.73)
 }
 c.restore()
}
