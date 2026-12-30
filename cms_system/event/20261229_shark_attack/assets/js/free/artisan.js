// Small carved details shared between the harbours. Every curve is a closed
// surface with a radial cross section. Nothing here faces the camera by fiat.
const {sin,cos,PI,pow,abs,hypot,atan2,max,min}=Math,tau=2*PI
const normalize=v=>{const n=1/(hypot(...v)||1);return v.map(x=>x*n)}
const cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
const delta=(p,q)=>p.map((e,i)=>e-q[i])
const clamp=x=>min(1,max(0,x))
const lerp=(a,b,u)=>a+(b-a)*u
export function artisan(b){
  const {surface,times,range,pick,shade,crag,pipe,box,bead,dome,ring,line,sides,wash,shag,
    leaf,lit,foam,sand,glass,stone,snow,wood,cloth,metal,plaster,white,milk,oak,navy,red,gold}=b
  // A path returns centre x,y,z then width/depth. Use a transported basis so
  // even the helical horns of the dragons have no roll discontinuity.
  function carve(path,count,c,k=stone,s=7,ruffle=0,seed=.8){
    const rings=Array.from({length:count+1},(_,i)=>path(i/count,i))
    let up=abs(rings[count][2]-rings[0][2])>abs(rings[count][1]-rings[0][1])+abs(rings[count][0]-rings[0][0])?[0,1,0]:[0,0,1]
    const frames=rings.map((p,i)=>{
      const dir=normalize(delta(rings[min(i+1,count)].slice(0,3),rings[max(0,i-1)]))
      let across=normalize(cross(dir,up))
      if(hypot(...across)<.1)across=normalize(cross(dir,[1,0,0]))
      up=normalize(cross(across,dir))
      return [across,up]
    })
    surface(s,count,(u,v,j)=>{
      const [x,y,z,r,d=r]=rings[j],a=u*tau
      const [A,B]=frames[j]
      const f=1+ruffle*(.51*sin(5*a+9*v+seed)+.31*cos(11*a+4*v+seed)+.24*sin(v*35+seed-a*2))
      const w=cos(a)*r*f,h=sin(a)*d*f
      const pos=[x+w*A[0]+h*B[0],y+w*A[1]+h*B[1],z+w*A[2]+h*B[2]]
      return [pos,typeof c==='function'?c(u,v,j):c,k,.92+.095*cos(a*3+v*1.71)]
    })
  }
  // Closed, fluted arcade hewn through a rock spur. The upper and lower
  // contours are independent so mass extends to both sides of the opening.
  function grotto(x,y,z,r,rise,border,depth,palette,k=stone,tilt=0){
    const seed=range(.21,6.21)
    const trace=t=>{
      const a=(t-.5)*PI,rim=sin(a),h=cos(a)
      const rx=1+.058*sin(7*a+seed)+.033*cos(14*a+seed)
      return [x+r*rx*rim+tilt*h,y+rise*(h*rx-.17*rim*rim),z+1.65*sin(7*t+seed),
        border*(.66+.39*abs(rim)+.113*cos(13*a)+.09*sin(a*5+seed)),depth*(.93+.096*sin(a*4))]
    }
    carve(trace,54,(u,v,j)=>palette[(Math.floor(2.2+1.7*sin(v*17+u*8))+palette.length)%palette.length],k,25,.144,seed)
    for(const d of sides){
      const [px,py,pz,thick]=trace(d>0?1:0)
      crag(px,-1.6,pz,thick*1.29,max(3.8,py+3.8),depth*1.1,palette,k,.79,d*1.8,12)
      wash(px,pz,thick*1.46,depth*1.14)
    }
    times(23,j=>{
      const t=(j+.5)/23,[X,Y,Z,R,D]=trace(t),w=range(.24,.59)*R,h=range(.46,1.28)*R
      crag(X,Y-R*.46,Z+.73*D,w,h,D*.36,palette,k,.62,range(-.41,.44)*w,6)
    })
    return trace
  }
  function spray(x,y,z,width,height=2.7,amount=36){
    times(amount,j=>{
      const r=range(.056,.19)*height
      const c=j%2?0xdff8ff:0xb0eaff
      dome(x+range(-.63,.63)*width,y+range(-.23,.28),z+range(-.16,.2)*width,r,r*1.67,r,c,
        [37,range(0,1),height*range(.24,1.25),range(-1.2,1.21)],4)
    })
  }
  function thicket(x,y,z,r,d,palette,h=1,n=13){
    times(n,j=>{
      const a=2.39996*j,dist=Math.sqrt(j/n),w=range(.21,.39)*r
      const X=x+cos(a)*dist*r,Y=y+(.87-.57*dist)*h+range(-.23,.23)*h,Z=z+sin(a)*dist*d
      const c=pick(palette)
      shag(X,Y,Z,w,h*range(.46,.81),w*.88,c,leaf,6)
      // Pairs of leaf tips break the outer silhouette.
      for(let s of sides){
        const f=range(.52,.91)
        surface(2,3,(u,v)=>{
          const L=w*f*(v+.23),p=(u-.5)*sin(PI*v)*.44*w
          return [[X+s*L*cos(a)-p*sin(a),Y+h*(.12+1.48*v-.61*v*v)-abs(p)*.31,Z+s*L*sin(a)+p*cos(a)],
            shade(c,1.13),leaf,.67+.43*v]
        })
      }
    })
  }
  function garland(x,y,z,w,h,palette,count=28){
    const green=[0x246629,0x338e27,0x649d1b,0x1c4e25]
    times(count,j=>{
      const t=(j+.18)/count,X=x+w*(t-.5),Y=y+h*(.11*sin(t*27)+.062*cos(16*t))
      const size=range(.53,.95)*w/Math.sqrt(count*4)
      const reach=range(.14,.84)*h*(.61+.43*cos(22*t))
      shag(X,Y,z,size,size*.7,size*.87,pick(green),leaf,5)
      if(j%3===0)carve(p=>[X+.31*sin(p*6+t*38),Y-p*reach,z+.86*size,.095*(1-p)+.014],6,0x448328,leaf,4)
      for(let q=0;q<3;q++){
        const r=size*range(.18,.49),U=X+range(-size,size),V=Y-q*.41*reach+range(-.24,.24)
        dome(U,V,z+size*.87,r,r*.81,r*.91,pick(palette),leaf,4)
        if(q>0)dome(U+r,V-.22,z+size*.68,r*1.16,r*.74,r,pick(green),leaf,4)
      }
    })
  }
  function birds(x,y,z,scale=1,count=4){
    times(count,i=>{
      const dx=x+scale*(i*4+range(-1,1)),dy=y+scale*(2.1*sin(i*1.37)),dz=z-i*2.7,r=scale*range(.71,1.31)
      for(const s of sides)surface(7,2,(u,v)=>[[dx+s*1.41*r*u,dy+r*(.38*sin(PI*u)+.21*u),dz+r*(.4*(v-.5)*sin(PI*u)+.38*u*u)],u>.85?navy:milk,[38,i,dx,r]])
    })
  }
  function sloop(x,y,z,w,h,c=red){
    surface(24,7,(u,v)=>{
      const a=tau*u,r=pow(v,.58)
      return [[x+.52*w*cos(a)*r,y+v*1.3+.28*cos(a*2),z+.19*w*sin(a)*r],
        v>.69?milk:c,wood,.58+.53*v]
    })
    pipe(x,y+.9,z,h,.09,oak,wood,.054)
    for(let side of sides){
      const reach=side>0?.55:.42
      surface(8,11,(u,v)=>{
        const turn=(1-v)*u
        return [[x+side*reach*w*turn,y+1.78+h*v*(side>0?.88:.72),z+.17*w*sin(u*PI)*(1-v)],
          v<.12?gold:side>0?c:milk,cloth,.81+.26*v]
      })
    }
    b.flag(x,y+h+2.1,z,1.97,.72,c)
    wash(x,z,w*.54,w*.19)
  }
  function sparkle(x,y,z,r,c=gold,k=lit,points=8){
    const ray=(a,w,d)=>[x+cos(a)*w,y+sin(a)*w,z+d]
    surface(2*points,2,(u,v,j,i)=>{
      const t=i%2?.41:i%4?.79:1
      return [ray(u*tau,r*t*(j===1?1:.012),r*(.5-v)*.7),i%2?c:shade(c,.91),k]
    })
  }
  return {...b,carve,grotto,spray,thicket,garland,birds,sloop,sparkle}
}
