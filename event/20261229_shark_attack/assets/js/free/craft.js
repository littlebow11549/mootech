// Geometric vocabulary of the seaside districts. Units are metres.
// Every facade has a back and sides so the route can pass through its silhouette.
export function craft(b){
  const {surface,rod,dome,ring,range,pick,lit,foam}=b
  const {PI,cos,sin,abs}=Math,tau=PI*2
  const sides=[-1,1]
  const times=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
  const [stone,sand,leaf,wood,boards,metal,tile,plaster,ice,cloth,iron,slate,snow,basalt,coral,glass]=
    Array.from({length:16},(_,i)=>[21+i,0,0,0])
  const white=0xfff3ce,milk=0xfffbeb,navy=0x062350,gold=0xffb830,oak=0x8b4427,pine=0x145535
  const lamp=0xffe07e,teal=0x13b0b1,red=0xe34328,rock=[0xc18a52,0xeeb974,0x9f6245],coal=[0x29223c,0x484060,0x372e45]
  const shade=(hex,s)=>[16,8,0].reduce((x,i)=>(x<<8)+Math.min(255,Math.round((hex>>i&255)*s)),0)
  function box(x,y,z,w,h,d,c,k=plaster,cap=1,a=0){
    const cs=cos(a),sn=sin(a)
    const p=(u,v,q)=>{
      let f=1+(cap-1)*v,l=(u-.5)*w*f,r=(q-.5)*d*f
      return [x+cs*l-r*sn,y+(v-.5)*h,z+sn*l+cs*r]
    }
    const corners=[[0,0],[1,0],[1,1],[0,1]]
    for(let j=0;j<4;j++){
      surface(1,1,(u,v)=>{
        const [l,r]=corners[(j+u)%4]
        return [p(l,v,r),c,k,.73+.23*v+(j===2?.07:0)]
      })
    }
    for(const v of [0,1])surface(1,1,(u,q)=>[p(u,v,q),c,k,v?1.07:.55])
  }
  // Boards or ropes following a catenary, steel piping and carved ribs.
  const pipe=(x,y,z,h,r,c,k=metal,tip=r,n=8)=>rod([x,y,z],[x,y+h,z],r,c,tip,k,n)
  const line=(a,b,r,c,k=metal,end=r,n=5)=>rod(a,b,r,c,end,k,n)
  const bead=(x,y,z,r,c,k=lit,n=6)=>dome(x,y,z,r,r,r,c,k,n)
  function chain(n,path,r,c,k=iron,drop){
    let a=path(0)
    times(n,i=>{const p=path((i+1)/n);line(a,p,r,c,k);if(drop)drop(p,i);a=p})
  }
  function arch(x,y,z,rx,ry,border,depth,c,k=stone,n=18){
    // Barrel vault with outer masonry, curved intrados and separate voussoirs.
    const pos=(angle,f,q)=>[x+cos(angle)*(rx+f*border),y+sin(angle)*(ry+f*border),z+q*depth*.5]
    for(const s of sides){
      surface(n,1,(u,v)=>[pos(u*PI,v,s),c,k,.76+.19*v])
      surface(n,1,(u,v)=>[pos(u*PI,(s+1)*.5,2*v-1),c,k,s>0?1.1:.59])
    }
    times(n,i=>{
      const color=shade(c,i%2?.96:1.08)
      surface(1,1,(u,v)=>[pos(PI*(i+.045+.91*u)/n,v,1.034),color,k])
    })
  }
  function spindle(x,y,z,profile,c,k=metal,segments=14){
    surface(segments,profile.length-1,(u,v,j)=>{
      const [radius,elev,color]=profile[j]
      return [[x+radius*cos(tau*u),y+elev,z+radius*sin(tau*u)],color||c,k,.72+.36*v]
    })
  }
  function bulb(x,y,z,s=1,c=lamp,k=metal){
    spindle(x,y,z,[[.04,-.75],[.53,-.53],[.31,-.44],[.31,.44],[.63,.48],[.06,.89]],gold,k,8)
    dome(x,y,z,.482*s,.55*s,.482*s,c,lit,8)
    for(const v of sides)pipe(x+v*.35*s,y-.44*s,z+.265*s,.94*s,.036*s,oak,metal)
  }
  function bunting(x,y,z,w,drop=1.2,n=10,colors=[0xff3c39,0xffed9c,0x00b9ed,0xffb729]){
    const p=u=>[x+w*u,y-4*drop*u*(1-u),z]
    chain(n,p,.052,white,cloth)
    times(n,i=>{
      const [X,Y]=p((i+.5)/n),size=Math.min(1.53,w/n*.86)
      surface(3,3,(u,v)=>[[X+(u-.5)*size*(1-v),Y-.96*size*v+drop/w*(4*i/n-2)*(u-.5)*size,
        z+sin(PI*v)*.14],colors[i%colors.length],[16,v,u*2+i,1.87]])
    })
  }
  function flag(x,y,z,w,h,c=red,k=cloth){
    pipe(x,y-1.5*h,z,1.76*h,.075,gold,metal,.052)
    bead(x,y+.26*h,z,.147,lamp)
    surface(10,4,(u,v)=>[[x+w*u,y-h*v*(1-.37*u)+.27*h*sin(5*u),z+.22*sin(6*u+v)],c,k===cloth?[16,u,v,3.85]:k,.74+.19*cos(8*u)])
  }
  function gallery(x,y,z,w,n=8,h=1.12,c=white,k=plaster){
    box(x,y+h,z,w+.36,.17,.21,c,k)
    box(x,y+.14,z,w+.22,.135,.22,c,k)
    times(n+1,i=>{
      const xx=x+w*(i/n-.5),r=i===0||i===n?.169:.092
      pipe(xx,y,z,h,r,c,k,.88*r,5)
      if(r>.1)bead(xx,y+h+.09,z,.203,c,k,6)
    })
  }
  function pier(x,y,z,w,d,n=10){
    const count=Math.max(3,Math.floor(w/3.33))
    box(x,y-.38,z,w+.32,.49,d-.16,0x643829,wood)
    times(n,i=>box(x+(i+.5-n/2)*w/n,y-.07,z,w/n*.962,.16,d,i%3===0?0xc67942:0xe3985b,boards))
    for(let s of sides){
      times(count+1,i=>{
        const px=x+(i/count-.5)*w,pz=z+s*(d*.5-.29)
        pipe(px,-.88,pz,y+1.75,.222,oak,wood,.235,7)
        pipe(px,y+.53,pz,.26,.266,0xf2d29e,cloth)
        pipe(px,y-1.12,pz,.17,.259,navy,iron)
        if(i<count){
          line([px,.41,pz],[px+w/count,y-.48,pz],.092,0x884322,wood)
          if(s>0)chain(4,u=>[px+u*w/count,y+.64-1.18*u*(1-u),pz],.043,0xe1bd77,cloth)
        }
      })
    }
  }
  function parasol(x,y,z,r,c=red){
    pipe(x,y,z,r*1.47,r*.044,0xe5c275,wood)
    times(12,i=>{
      const col=i%2?c:white
      surface(3,4,(u,v)=>{
        const a=tau*(i+u)/12
        return [[x+r*v*cos(a),y+r*(1.51-.36*v*v-.11*v*sin(u*PI)),z+r*v*sin(a)],col,cloth,.89+.1*cos(6*u)]
      })
    })
    bead(x,y+1.54*r,z,r*.08,gold)
  }
  function windowFrame(x,y,z,w,h,warm=false,trim=white,k=plaster){
    box(x,y,z,w+.24,h+.25,.13,trim,k)
    box(x,y,z+.103,w,h,.14,warm?lamp:0x13446c,warm?lit:glass)
    box(x,y,z+.231,.089,h,.089,trim,k)
    box(x,y-.047*h,z+.228,w,.082,.085,trim,k)
    box(x,y-.5*h-.16,z+.13,w+.51,.154,.41,trim,k)
  }
  function roof(x,y,z,w,h,d,c=red,k=tile,curve=0){
    const top=.58
    for(let side of sides){
      surface(12,5,(u,v)=>{
        const end=abs(2*u-1)
        return [[x+w*(u-.5)*(1-v*(1-top)),y+h*v+curve*end**4*(1-.71*v),z+side*d*.5*(1-v)],c,k,.8+.22*v]
      })
      surface(8,5,(u,v)=>[[x+side*w*.5*(1-v*(1-top)),y+h*v+curve*(1-.71*v),z+d*(u-.5)*(1-v)],shade(c,.84),k])
      line([x+side*w*.5,y+curve,z+d*.5],[x+side*w*top*.5,y+h+.29*curve,z],.14,shade(c,1.18),k)
      chain(10,u=>[x+w*(u-.5),y+curve*abs(2*u-1)**4-.082,z+side*d*.5],.131,shade(c,.75),k)
    }
    line([x-w*.31,y+h,z],[x+w*.31,y+h,z],.19,shade(c,1.23),k)
  }
  function house(x,y,z,w,h,d,c,cap=red,n=3,glow=false,k=plaster){
    const level=h/(h>7?2:1)
    box(x,y+h*.5,z,w,h,d,c,k)
    box(x,y+.31,z,w+.34,.58,d+.39,shade(c,.68),stone)
    box(x,y+h-.1,z,w+.61,.38,d+.47,white,k)
    roof(x,y+h,z,w+1.34,Math.min(w*.28,h*.44),d+1.3,cap,cap===navy?slate:tile)
    for(let j=0;j<h/level;j++){
      const yy=y+level*(j+.55)
      times(n,i=>windowFrame(x+(i+.5-n/2)*w/n,yy,z+d*.5+.02,Math.min(w/n*.51,1.8),level*.53,glow))
      if(j>0){
        box(x,y+j*level,z,w+.4,.35,d+.6,white,k)
        gallery(x,y+j*level,z+.5*d+.6,w,Math.floor(w*.95))
      }
    }
    for(const s of sides)box(x+.5*w*s,y+h*.5,z+d*.5,.32,h,.44,white,k)
  }
  return {...b,sides,times,stone,sand,leaf,wood,boards,metal,tile,plaster,ice,cloth,iron,slate,snow,basalt,coral,glass,
    white,milk,navy,gold,oak,pine,lamp,teal,red,rockColors:rock,coal,shade,box,pipe,line,bead,chain,arch,spindle,
    bulb,bunting,flag,gallery,pier,parasol,windowFrame,roof,house}
}
