// Whole cel drawing for the atlas master and for browsers without the atlas.
// All coordinates share the same anchor, the centre of the 120 × 80 ice block.
export const iceFilm={width:432,height:384,x:216,y:156,count:36,cols:6,fps:24,impact:7}
const tau=2*Math.PI
const unit=t=>Math.max(0,Math.min(1,t))
const ease=t=>1-(1-unit(t))**3
const paths=[
  [[0,-33],[-8,-21],[2,-16],[-6,-4],[0,1]],
  [[0,1],[-15,-3],[-19,4],[-34,-8],[-39,-4],[-58,-15]],
  [[0,1],[12,-10],[26,-5],[39,-18],[44,-15],[55,-29]],
  [[0,1],[8,13],[4,16],[17,30]],
  [[0,1],[-11,12],[-20,9],[-36,30]],
  [[0,1],[24,6],[28,16],[36,13],[54,22]],
  [[-34,-8],[-32,-17],[-43,-29]],[[2,-16],[11,-18],[14,-26]],
  [[-11,12],[-13,21],[-22,24]],[[26,-5],[26,-17],[20,-27]],
  [[-19,4],[-34,15],[-43,12],[-54,20]],[[24,6],[33,3],[48,7]]
]
// Six complementary contours follow the big cracks in the original block.
const sectors=paths.slice(0,6)
const pieces=[
  [0,1,[[-54,-32]],-128,-116,-2.7],
  [2,0,[[51,-32]], 98,-129, 3.4],
  [1,4,[[-56,31]],-137, -34, 2.8],
  [5,2,[[58,24],[58,-31]],146,-71,-3.6],
  [4,3,[[-37,34],[18,34]],-58,19,-3.4],
  [3,5,[[45,34]],68,-12,3.8]
].map(([a,b,corners,vx,vy,spin],i)=>{
  const ray=n=>n===0?[...sectors[n]].reverse():sectors[n]
  const points=[...ray(a),...corners,...ray(b).reverse()]
  const [x,y]=[0,1].map(k=>points.reduce((s,p)=>s+p[k],0)/points.length)
  return {points,vx,vy,spin,x,y,i}
})
function trace(c,points){
  c.beginPath()
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
}
function polygon(c,points,color){
  trace(c,points)
  c.closePath()
  c.fillStyle=color
  c.fill()
}
function shine(c,x,y,r){
  c.save()
  c.translate(x,y)
  polygon(c,[[0,-r],[r*.17,-r*.17],[r*.67,0],[r*.17,r*.17],[0,r],[-r*.17,r*.17],[-r*.67,0],[-r*.17,-r*.17]],'#fff')
  c.restore()
}
function halo(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color)
  g.addColorStop(1,'#25f6ff00')
  c.fillStyle=g
  c.fillRect(x-r,y-r,2*r,2*r)
}
function intact(c,img){
  if(img?.naturalWidth) c.drawImage(img,-60,-40,120,80)
  else {
    polygon(c,[[-56,-25],[-46,-33],[48,-33],[55,-22],[55,19],[47,32],[-47,32],[-56,22]],'#1482de')
    polygon(c,[[-54,-24],[53,-24],[49,17],[-48,21]],'#58dfff')
    polygon(c,[[-56,-21],[-47,-33],[47,-33],[56,-19],[26,-24],[-20,-21]],'white')
  }
}
function crack(c,img,f){
  c.save()
  c.translate([0,-1,1,0,2,-2,0][f],Math.sin(f*2))
  intact(c,img)
  for(const [i,ray] of paths.entries()){
    const t=unit((f-(i?i<3?1:i<6?2:3:0))/2)
    if(!t) continue
    const step=(ray.length-1)*t, n=Math.floor(step)
    const visible=ray.slice(0,n+1)
    if(n<ray.length-1) visible.push(ray[n].map((v,k)=>v+(ray[n+1][k]-v)*(step-n)))
    trace(c,visible)
    c.strokeStyle='#eaffff'
    c.lineWidth=i<6?6:3
    c.stroke()
    c.strokeStyle='#073574'
    c.lineWidth=i<6?3.4:1.5
    c.stroke()
  }
  if(f>2){
    halo(c,0,1,10*(f-1),'#fff')
    shine(c,0,1,4*(f-1))
  }
  c.restore()
}
function splinter(c,p,img,t){
  const progress=ease(t/23),fall=235*(t/22)**2
  const size=1-.36*unit((t-11)/11)
  c.save()
  c.globalAlpha=unit((22-p.i*.78-t)/5)
  c.translate(p.x+p.vx*progress,p.y+p.vy*progress+fall)
  c.rotate(p.spin*t/19)
  c.scale(size,size)
  c.translate(-p.x,-p.y)
  // Extruded edge under the front face and a sharp glint across the cut.
  c.save()
  c.translate(1,5)
  polygon(c,p.points,'#124988')
  c.strokeStyle='#d3ffff'
  c.lineWidth=2
  c.stroke()
  c.restore()
  polygon(c,p.points,'#30c0f6')
  c.strokeStyle='#edffff'
  c.lineWidth=3.5
  c.stroke()
  c.clip()
  intact(c,img)
  polygon(c,[[0,1],[p.x*1.28,p.y*.7],[p.x*1.5,p.y*1.43]],'#f9ffffb8')
  polygon(c,[[0,1],[p.x*.62-4,p.y*.92],[p.x*1.3-7,p.y*1.5]],'#0885cbc4')
  c.restore()
}
function blast(c,t){
  if(t>8) return
  c.save()
  const spread=ease((t+.5)/6)
  c.globalAlpha=unit((7-t)/4)
  halo(c,0,0,126+spread*49,'#ebffff')
  const star=[]
  for(let i=0;i<36;i++){
    const a=tau*i/36,r=i%2?19+29*spread:60+spread*(50+42*Math.cos(i*8))
    star.push([Math.cos(a)*r,Math.sin(a)*r*.77])
  }
  polygon(c,star,'#a4fcffdb')
  c.scale(.7,.69)
  polygon(c,star,'#fff')
  c.restore()
  c.save()
  c.globalAlpha=unit(1-t/9)
  c.lineWidth=9*unit(1-t/8)
  c.strokeStyle='#f6ffff'
  const r=52+135*ease(t/8)
  c.beginPath()
  c.ellipse(0,3,r,r*.45,-.19,.1,2.8)
  c.stroke()
  c.beginPath()
  c.ellipse(0,3,r,r*.48,-.19,3.25,5.9)
  c.stroke()
  c.restore()
}
function dust(c,t){
  if(t>18) return
  c.save()
  for(let i=0;i<32;i++){
    const k=unit((t-i%4)/14)
    if(!k)continue
    const a=tau*i/32, d=(i%3?126:64)*ease(k)
    const x=Math.cos(a)*d,y=7+Math.sin(a)*d*.46-30*k
    const r=(i%5*2+23)*Math.sin(k*Math.PI)**.6
    c.globalAlpha=(1-k)*.88
    c.beginPath()
    c.arc(x,y+6,r,0,tau)
    c.fillStyle='#83d9ff'
    c.fill()
    c.beginPath()
    c.arc(x-4,y,r*.94,0,tau)
    c.fillStyle='#efffff'
    c.fill()
  }
  c.restore()
}
function chips(c,t){
  for(let i=0;i<56;i++){
    const k=unit((t-i%3)/(13+(i*7)%16))
    if(!k||k===1) continue
    const a=i*2.4, d=(82+((i*19)%120))*ease(k)
    const x=Math.cos(a)*d,y=Math.sin(a)*d*.68+152*k*k-52*k
    const scale=(1-k*k)*(.38+(i*17)%13*.11)
    c.save()
    c.globalAlpha=unit((1-k)*3)
    c.translate(x,y)
    if(i%4===0) shine(c,0,0,13*scale)
    else {
      c.rotate(a+k*(i%2?4:-5))
      c.scale(scale,scale)
      polygon(c,[[-10,1],[0,-6],[11,-3],[4,7]],'#fff')
      polygon(c,[[-9,1],[2,0],[10,-3],[4,6]],'#43e1ff')
      polygon(c,[[-8,1],[2,0],[3,5]],'#136fc6')
      if(k<.35) polygon(c,[[-11,1],[-8,-1],[-28,4]],'#fff')
    }
    c.restore()
  }
}
export function drawIceFrame(c,img,frame){
  c.clearRect(0,0,iceFilm.width,iceFilm.height)
  c.save()
  c.lineJoin=c.lineCap='round'
  c.translate(iceFilm.x,iceFilm.y)
  const t=frame-iceFilm.impact
  if(t<0) crack(c,img,frame)
  else {
    blast(c,t)
    dust(c,t)
    if(t<22) for(const piece of pieces) splinter(c,piece,img,t)
    chips(c,t)
    if(t<5){halo(c,0,0,112-17*t,'white');shine(c,0,0,80-t*18)}
  }
  c.restore()
}
