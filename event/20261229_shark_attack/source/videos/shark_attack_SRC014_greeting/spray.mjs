import {ease,loop} from './cues.mjs'
import {random} from './air.mjs'

// Each fan starts at the underside of a fin. The centre sheet stays connected
// while the tips escape as small, faster drops. Integrate a short ballistic arc
// in screen space, then light the two independent water surfaces.
const {floor,max,min,abs,sqrt,sin,cos}=Math
function emitters(near){
  const rng=random(near?11393:67941)
  const jets=[]
  function fan(side,start,amount,speed,origin,dx){
    const height=near?.74:1
    for(let i=0;i<amount;i++){
      const droplets=[]
      const a=rng(), b=rng()
      const vx=(dx+.52*(rng()-.5))*speed
      const vy=speed*height*(.67+.34*b)
      const life=.17+rng()*.205
      const x=origin+(a-.5)*32
      const y=(near?270:257)+rng()*18
      const angle=(rng()-.5)*28
      const branch=rng()*14
      const diameter=(.66+rng()*.49)*(near?.98:1.45)
      const t0=start+rng()*.078
      for(let k=0;k<90;k++){
        const j=k/90, w=sin(j*5+branch)
        const split=k<8?1:0, width=1.05+5.4*j
        const ttl=j*life
        const drift=(rng()-.5)*.41
        const rx=width*(rng()-.5)+.67*sin(j*12+angle)
        const ry=width*(rng()-.5)+.55*sin(j*19+branch)
        const v=vy*(1-.41*j+.064*w+(rng()-.5)*.046+split*rng()*.17)
        droplets.push({
          start:t0+ttl,x:x+rx,y:y+ry,
          vx:vx*(1-.16*j)+angle*j+7*w+4*sin(j*33+angle)+(split?44:14)*drift,
          vy:v,
          radius:diameter*(.45+.78*rng())*(1.05+j*5.12)*(split?.61:1),
          bias:rng(),drift,k
        })
      }
      jets.push({side,t0,droplets})
    }
  }
  for(const sign of [-1,1]){
    for(let i=0;i<(near?21:35);i++) {
      const count=near?5:10
      const start=(i+.28*rng())*loop/(near?21:35)
      fan(sign,start,count,(near?255:325)+rng()*(near?68:93),near?78+rng()*30:77+rng()*30,.225+rng()*.27)
    }
    for(const [at,side,height] of [[.046,0,321],[.744,-1,385],[1.251,-1,421],[1.62,1,354],[2.4,1,302],[3.508,1,305],[4.514,0,423],[5.25,0,473],[5.858,0,369],[6.79,1,364],[7.65,-1,330],[7.593,0,412]]){
      if(!side||side===sign)fan(sign,at,near?9:14,height*(near?.83:1),near?95:81,.392)
    }
  }
  // A separate fan for the double fin strike. The seeded greeting upstream
  // remains identical, including the splash on the nose-bubble rebound.
  for(const side of [-1,1])fan(side,6.38,near?12:18,near?385:464,near?88:77,.255)
  return jets
}
// Advect a repeatable, band-limited foam texture with the outward current.
// Horizontal drift covers one tile per loop. Vertical motion stays periodic.
function turbulence(){
  const noise=new Float32Array(256*256),rand=random(834)
  for(let i=0;i<noise.length;i++)noise[i]=rand()
  return function sample(x,y){
    const xx=floor(x), yy=floor(y), i=xx&255, j=(xx+1)&255, a=(yy&255)*256, b=((yy+1)&255)*256
    const tx=x-xx,ty=y-yy, u=tx*tx*(3-2*tx),v=ty*ty*(3-2*ty)
    return (1-v)*(noise[a+i]*(1-u)+noise[a+j]*u)+v*(noise[b+i]*(1-u)+noise[b+j]*u)
  }
}
export function spraySurface(scale,near){
  const jets=emitters(near),sample=turbulence()
  const canvas=document.createElement('canvas')
  const dpr=Math.min(scale,2.5), w=canvas.width=560*dpr,h=canvas.height=352*dpr
  const ctx=canvas.getContext('2d')
  const pixels=ctx.createImageData(w,h), raw=pixels.data
  const field=new Float32Array(w*h), foamLine=new Float32Array(w)
  const cut=near?.84:.74
  function bead(x,y,r,weight){
    const X=x*dpr,Y=y*dpr,R=max(.85,r*dpr),q=1/(R*R)
    const l=max(0,floor(X-R)),end=min(w,Math.ceil(X+R)),last=min(h,Math.ceil(Y+R))
    for(let j=max(0,floor(Y-R));j<last;j++){
      const a=1-(j-Y)*(j-Y)*q, k=j*w
      for(let i=l;i<end;i++){
        const b=a-(i-X)*(i-X)*q
        if(b>0)field[k+i]+=b*b*weight
      }
    }
  }
  function particles(t){
    for(const jet of jets){
      if((t-jet.t0+loop)%loop>1.54)continue
      for(const m of jet.droplets){
        const v=(t-m.start+loop)%loop
        if(v>1.13)continue
        const dy=m.vy-755*v
        const x=280+jet.side*(m.x+v*m.vx+.68*sin(v*17+m.drift*3))
        const y=m.y+v*(377.5*v-m.vy)
        if(y>294||y<34||x<0||x>=560)continue
        const r=max(.31,m.radius*(1.21-v*.63))
        const f=m.bias+.97
        bead(x,y,r,f)
        if(m.k<20&&m.bias>.59){
          bead(x+jet.side*m.vx*.003,y-.003*dy,.79*r,.88*f)
        }
      }
    }
  }
  // A rolling line of aerated water behind the jets and in front of the chin.
  function surface(a){
    const u=a.phase
    for(let x=0;x<w;x++){
      const xx=x/dpr, f=xx-280, side=f>0?1:-1
      const arm=abs(f)
      const rise=near?19+7*cos(3*u+side):25+12*cos(3*u+side)
      const edge=near?(266-rise*ease(51,132,arm)):(245-rise*ease(47,126,arm))
      const y0=edge+3.7*sin(f*.082-u*6)+2.4*sin(f*.173+u*5)+1.31*sin(f*.419+u*11)+.91*sin(f*.91-u*19)
        +8*(sample(f*.072+sin(u)*2.4,cos(u)*2.2)-.5)+2.5*(sample(f*.72,10*cos(u*2))-.5)
      foamLine[x]=y0
      for(let y=floor((y0-2)*dpr);y<h;y++){
        const dy=y/dpr-y0
        const freq=1+sin(f*.13+dy+3*u)*.09+sin(f*.74+dy*1.67-4*u)*.18
        field[y*w+x]+=max(0,dy+2)*.32*freq
      }
    }
  }
  return function paint(c,a){
    field.fill(0)
    particles(a.t)
    surface(a)
    raw.fill(0)
    for(let y=floor(32*dpr);y<h-1;y++){
      const py=y/dpr, swirl=sin(2*a.phase)*.78, drift=a.t*256/loop
      for(let x=1;x<w-1;x++){
        const k=x+y*w
        const d=field[k]
        if(d<.044)continue
        const gradX=field[k+1]-field[k-1],gradY=field[k+w]-field[k-w]
        const n=1/sqrt(gradX*gradX+gradY*gradY+.012)
        const slope=(gradY*.795-gradX*.56)*n
        const cap=ease(.26,1.03,slope)
        const body=ease(.08,cut+.66,d)
        const foam=ease(.22,1.34,d)*ease(12,2.2,d)
        let white=min(1,.41*foam+.45*cap+.48*ease(.12,.87,d)*ease(2.43,.88,d)+.22*ease(.08,1.44,-slope))
        const light=ease(308,171,py)
        const dy=py-foamLine[x],px=x/dpr-280
        let deep=0, gleam=0
        if(dy>-24){
          const f=abs(px)*.124+sin(py*.303+a.phase)*.33
          const tilt=py*.27+swirl+.77*cos(px*.23+a.phase*3)
          const w1=sample(.33*f+1.3*sin(a.phase*3),.57*tilt)
          const w2=sample(f-1.6*sin(2*a.phase),tilt+w1*1.78)
          const w3=sample(f*3.8-drift,tilt*2.83)
          const w4=sample(f*8.7-2*drift,tilt*6.89)
          const ripple=.24*w1+.41*w2+.24*w3+.11*w4
          const fold=ease(230,288,py)*.69+.31*ease(0,26,dy)
          gleam=(ripple-.5)*ease(324,243,py)
          const cover=ease(-4,10,dy)
          white=(1-cover)*white+cover*(.24+.78*ease(.26,.69,ripple))
          white*=1-fold
          deep=ease(229,322,py)
        }
        const idx=k*4
        raw[idx]=(34+195*white+73*light+gleam*73)*(1-.82*deep)
        raw[idx+1]=143+93*white+52*light+gleam*84-86*deep
        raw[idx+2]=224+42*white+41*light+gleam*38-44*deep
        raw[idx+3]=min(255,(64*body+193*ease(.02,.79,d))*(near?.96:.91))
      }
    }
    ctx.putImageData(pixels,0,0)
    c.drawImage(canvas,0,0,560,352)
  }
}
