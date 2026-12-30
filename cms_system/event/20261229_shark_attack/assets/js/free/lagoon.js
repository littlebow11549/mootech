// Fan reef and the overwater pearl market, modelled at the scale of a pier.
export function lagoon(bank,b){
  const {carve,box,line,pipe,arch,ring,dome,bead,surface,shag,crag,gallery,pier,outcrop,
    coral,stone,wood,boards,cloth,sand,metal,foam,leaf,navy,milk,red,gold,oak,
    coconut,garland,shade,pick,range,sides,times,wash,thicket,spray,torrent,birds}=b
  const {sin,cos,PI,abs,pow}=Math,tau=PI*2
  if(bank){
    const deck=0xc69252
    outcrop(8,-8,20,7.5,13,[0x774931,0xac7847,0xe7a268],sand)
    crag(10,0,-11,13,16.8,8,[0x8f573c,0xb18d4e],stone,.72,4)
    coconut(8.4,12.1,-12.7,17.4,-4.9)
    coconut(-8,4.1,-5.7,15.4,-3.7)
    for(let i=0;i<4;i++)thicket(2.7+i*3.9,10.1+i*.84,-8,3.51,4.78,[0x75b12a,0x40881f,0x23612e],2.79,9)
    pier(-1,2.67,2.7,31,11.4,12)
    for(let i=0;i<2;i++){
      const x=-7+i*12.1,y=2.73+i*.58,z=1.4-i*3,w=i?5.8:4.3,h=i?6.52:4.55
      box(x,y+h*.5,z-1.7,w*1.91,h,7.91,0x73432c,boards)
      box(x,y+h*.47,z+2.32,w*1.51,h*.918,.46,0x261f24,wood)
      arch(x,y+h,z-.51,w,h*.74,.65,12,0xc0782f,boards,24)
      // Closed woven gables, radial cane rafters and hand-tied thatch.
      for(const s of sides){
        surface(21,4,(u,v)=>[[x+cos(PI*u)*w*v,y+h+h*.74*sin(PI*u)*v,z-.51+4.01*s],0x7d4a25,wood])
        for(let j=0;j<3;j++){
          const X=x+s*w*.95,Z=z+5-j*3.4
          pipe(X,y-.42,Z,h+.44,.265,deck,wood)
          for(let u=0;u<3;u++)pipe(X,y+h-.41-.13*u,Z,.092,.308,0xe7c184,cloth)
        }
        gallery(x+s*w*.67,y,z+5.11,w*.53,4,1.31,0xb7763e,wood)
      }
      times(31,j=>{
        const a=j*PI/30
        const reach=(i?1.62:1.08)*(.94+.21*sin(j*2.61))
        const X=x+(w+.42)*cos(a),Y=y+h+(h*.74+.51)*sin(a)
        line([X,Y,z-6.72],[X,Y,z+5.82],.22,pick([0xc8823d,0xf8cb7a,0xcc984d]),wood,.16,5)
        line([X,Y,z+5.82],[X+.088*cos(a),Y-reach,z+6],.135,0xe5a853,wood,.051,4)
      })
      for(const u of [1,2,3])carve(t=>[x+(w+.69)*cos(t*PI),y+h+(h*.74+.71)*sin(t*PI),z+6.21-u*2.4,.164],18,0x99522a,wood,5)
      times(10,j=>{
        const X=x-w*.67+j*w*.15
        line([X,y,z+2.72],[X,y+h-.44,z+2.72],.061,0xb9804d,wood)
        if(j%3===0)dome(X,y+h-.64,z+2.81,.23,.42,.21,0xffbb67,b.lit,5)
      })
      times(8,j=>line([x,y+h,z+3.66],[x+.87*w*cos(j*.437),y+h+h*.7*sin(j*.437),z+3.73],.08,deck,wood))
      for(let j=0;j<3;j++){
        const X=x+2*j-1.3,Z=z+5.2+(j%2)
        b.spindle(X,y,Z,[[.73,0],[.84,.61],[.77,1.26],[.69,1.4]],deck,boards,10)
        for(const a of [.24,1.1])pipe(X,y+a,Z,.105,.839,oak,wood,.839,10)
        times(9,q=>bead(X+.39*cos(q*2.4),y+1.5+sin(q*3)*.24,Z+.44*sin(q*2.4),.265,pick([gold,0xf98b44,milk]),sand,5))
      }
    }
    const sag=t=>13.3-4.6*sin(PI*t)+2*t
    carve(t=>[-13.2+24*t,sag(t),4.6+sin(t*PI),.086],18,oak,wood,5)
    const dyes=[0xff9163,0xffb52e,0x33d9df,0xffebc6,0x2350ad,0x099189,0xff9e4a]
    times(7,j=>{
      surface(8,8,(u,v)=>{
        const t=(j+.15+.81*u)/7
        return [[-13.2+24*t,sag(t)-v*(3.44+sin(j*1.4)),4.6+sin(t*PI)+v*(.33*cos(u*12)+.78)],v>.84?milk:dyes[j],[16,v,j,3]]
      })
    })
    for(let i=0;i<6;i++){
      const X=-15.7+5.11*i
      line([X,-.62,8.3],[X+4.95,2.51,8.3],.26,oak,wood)
      line([X,2.5,8.61],[X+4.98,-.69,8.61],.21,deck,wood)
    }
    garland(8.3,12.36,-5.1,15,4.7,[0xff9f1c,0xff5264,0xffd26d],12)
    torrent(11.8,7.3,3.4,4.57,7.24,6.12)
    spray(14.2,.13,9.13,4.7,2.15)
    birds(-25,20.1,-9.6,.91,3)
    return
  }
  const colors=[0xe51e4a,0xff4333,0xff356a,0xf81364,0xff6393]
  const coralRock=[0x905a49,0x865246,0xa96651,0xd9a45f]
  outcrop(-1,0,16.9,3.1,11.42,coralRock,stone)
  crag(-12,-1,-4,11.4,11.4,8.4,coralRock,stone,.9,-4)
  // A gorgonian grows from one fan-shaped trunk. Side branches bifurcate
  // towards the current and fine polyps cluster along the outer third.
  function fan(x,y,z,S){
    const stem=(t,a,r,bend)=>[x+S*(r*t*cos(a)+bend*(t-.23)*t),y+S*(r*t*sin(a)+3.7*t),z+S*(1.32*sin(5*t+a*7)+1.62*t)]
    const source=(a,r,bend,s,t)=>{
      const p=stem(t,a,r,bend)
      return [p[0],p[1],p[2],S*s*(.073+.927*pow(1-t,1.31))]
    }
    times(13,j=>{
      const a=.32+j*.172,r=range(17.1,23.5),bend=range(1,6),c=pick(colors)
      carve(t=>source(a,r,bend,1.36,t),12,shade(c,.84),coral,7,.11)
      for(let v=2;v<8;v++){
        const sign=(j+v)%2?1:-1
        const off=a+sign*range(.38,.97),R=range(3.3,6.71)*(1.24-.52*v/8)
        const [X,Y,Z]=stem(v/8,a,r,bend)
        const shoot=t=>[X+S*(R*t*cos(off)+.44*sin(t*PI)),Y+S*(R*t*sin(off)+t),Z+S*sign*.51*t,S*(.041+.32*(1-t))]
        carve(shoot,5,c,coral,5)
        for(let k=0;k<4;k++){
          const [u,f,g]=shoot(.38+k*.195)
          const dir=off+(k%2?1:-1)*range(.43,.79)
          const l=range(1.43,3.15)*S
          const tip=[u+l*cos(dir),f+l*(.21+sin(dir)),g+S*.6*cos(k*2.4)]
          line([u,f,g],tip,.128*S,0xff5878,coral,.061*S,4)
          for(const d of sides){
            const e=dir+d*.64
            const bud=[tip[0]+S*.91*cos(e),tip[1]+S*.98*sin(e),tip[2]+d*S*.28]
            line(tip,bud,.09*S,0xff91aa,coral,.037*S,3)
            if((k+j)%2===0)shag(...bud,S*.42,S*.55,S*.33,pick([0xff93ad,0xff6677,0xff355e]),[40,0,0,0],4)
            else{
              const a2=e+d*1.13
              line(bud,[bud[0]+cos(a2),bud[1]+sin(a2),bud[2]+.34],S*.057,0xffbbc2,[40,0,0,0],S*.024,3)
            }
          }
        }
      }
    })
  }
  fan(-8.41,6.2,-5,1.04)
  for(const sign of sides){
    times(15,i=>{
      const x=sign*(11.9+3.76*cos(i*2.41)),z=5+3.67*sin(i*2.41),h=range(1.18,5.41)
      const c=pick([0x8346d8,0xeb339b,0xff7442,0x04a997,0xfa5841])
      const dx=range(-1.51,1.81)
      carve(t=>[x+t*t*dx,2.3+h*t,z+sin(t*1.75),.38+.49*t],5,c,coral,8,.062)
      dome(x+dx,h+2.26,z+.99,.74,.11,.74,shade(c,.38),coral,7)
      ring(x+dx,h+2.34,z+.998,.817,.145,shade(c,1.29),PI*.5,coral)
    })
  }
  // The lower valve curves up in front. The top flares behind the pearl.
  const hinge=[1.55,4.13,4.12]
  for(let valve=0;valve<2;valve++){
    surface(108,14,(u,v)=>{
      const a=(u-.5)*2.96,r=(10.87+.36*cos(u*12*tau))*v
      const ridge=.24*cos(u*12*tau)*v
      const w=r*sin(a),h=r*cos(a)
      const Y=valve?h*.95+ridge:2.11*v**3-.25*ridge+.48*cos(2.72*a)-1.08*sin(v*PI)
      const Z=valve?-.17*h+1.52*sin(v*PI)+ridge:.84*h
      return [[hinge[0]+w,hinge[1]+Y,hinge[2]+Z],v>.94?0xffdeaa:0xc9847a,[39,0,0,0],.84+.16*v]
    })
  }
  dome(1.55,7.57,9.03,3.22,3.22,3.22,milk,[5,0,0,0],28)
  times(7,i=>{
    const X=-9.6+i*3.14,Y=1.42+.52*cos(i),Z=11.8+.94*sin(i*4.1)
    const r=range(.87,1.66)
    surface(10,4,(u,v,j,l)=>{
      const a=u*tau+i,w=r*(l%2?.43:1)*[0,1,.82,.31,0][j]
      return [[X+w*cos(a),Y+.78*w*sin(a)+.24*v,Z+.43*v*r+.71*w*sin(a)],j===1?0xff7d14:0xffbc27,coral]
    })
    if(i%2)thicket(X,1.74,Z-1.78,1.76,.86,[0x39ba60,0x83b72d],.93,6)
  })
  spray(-4,.48,12.14,16.31,1.49,42)
}
