// Low coastal shelves, separate talus, crowns, hanging plants and surf.
export function nature(b){
  const {box,pipe,line,chain,bead,surface,dome,range,pick,rng,shade,times,sides,
    stone,rockColors,wood,leaf,pine,snow,ice,sand,foam,coral,lit,solid}=b
  const {sin,cos,abs,PI}=Math,tau=2*PI
  const grass=[0x156039,0x388e32,0x9fbe24,0x5baf3e]
  const flower=[0xf2276a,0xff5766,0xc92487,0xffad3c]
  const cold=[0x40738a,0x57b8dd,0x84def9,0x4995ce]
  function crag(x,y,z,w,h,d,palette=rockColors,k=stone,cap=.64,lean=0,sides=11){
    const seed=range(0,tau),base=pick(palette)
    const radial=Array.from({length:sides},()=>range(.83,1.17))
    const edge=Array.from({length:sides},()=>range(-.07,.07))
    surface(sides,7,(u,v,j,i)=>{
      const a=tau*u+seed,q=i%sides
      const t=[0,.19,.45,.49,.75,.94,1,1][j],r=[1,.96,.89,.93,.56+.42*cap,.14+.89*cap,cap,0][j]
      const profile=r*radial[q]*(1+.06*sin(6*a+4*t+seed))
      return [[x+lean*t+w*profile*cos(a),y+h*(t+edge[q]*r),z+d*profile*sin(a)],
        base,k,(.55+.53*v)*(j===2?.78:1)*(.92+.075*sin(5*a))]
    })
  }
  function wash(x,z,w,d,angle=0,h=.41){
    surface(40,3,(u,v)=>{
      const a=tau*u+angle,r=1+v*.34+.042*cos(7*a)+.051*sin(13*a)
      return [[x+w*r*cos(a),.065+h*(1-v)*(.77+.23*sin(a*11)),z+d*r*sin(a)],0xdcffff,foam,1-.27*v]
    })
  }
  function outcrop(x,z,w,h,d,palette=rockColors,k=stone){
    crag(x,-1.5,z,w,h+1.5,d,palette,k,.73)
    times(10,i=>{
      const a=2.4*i,p=range(.095,.35),dx=x+w*cos(a)*.93,dz=z+d*sin(a)
      crag(dx,-1,dz,p*w,h*range(.23,.73)+1,d*p,palette,k,.47,range(-1,1),6)
    })
    wash(x,z,w*1.07,d*1.09)
  }
  function shag(x,y,z,r,h,d,c,k=leaf,n=10){
    const seed=x*.9+z*.9
    surface(n,5,(u,v,i)=>{
      const a=tau*u,t=sin(v*PI)**.62*(1+.09*cos(a*4+v*6+seed)+.112*sin(a*6-v*9+z))
      return [[x+r*t*cos(a),y+h*(v*2-1)+.17*h*t*cos(a*3),z+d*t*sin(a)],c,k,.52+.54*v]
    })
  }
  function hedge(x,y,z,w,depth,colors=grass,height=1.64,n=13){
    times(n,i=>{
      const r=range(.55,1.16)*height
      shag(x+w*(i/(n-1)-.5),y+range(-.18,.44)*height,z+range(-.48,.48)*depth,r,r*range(.5,1.13),r*.83,pick(colors),leaf,7)
    })
  }
  function vine(x,y,z,w,h,petals=false,n=13){
    times(n,i=>{
      const l=h*range(.29,1.12),X=x+w*(i/(n-1)-.5),p=rng()*6,cl=pick(grass)
      surface(2,6,(u,v)=>[[X+cos(5*v+p)*.29+(u-.5)*(.13+.84*(1-v)),y-l*v,z+.42*v+.3*sin(4*v+p)],cl,[4,v,p,3],.97-.31*v])
      if(petals)times(4,j=>{
        const f=(j+.32)/4
        bead(X+.23*cos(5*f+p),y-l*f,z+.41*f+.23,.12+range(0,.23),pick(flower),coral,4)
      })
    })
  }
  function coconut(x,y,z,h,lean=2,vivid=true){
    const at=u=>[x+lean*(u+.38*sin(u*PI)),y+h*u,z+h*.056*sin(PI*u)]
    times(11,i=>line(at(i/11),at((i+1)/11),h*(.036-.00137*i),i%2?0x925025:0xb36b32,wood,h*(.031-.00131*i),6))
    const [a,c,d]=at(1)
    times(12,j=>{
      const dir=j*2.4,len=range(.39,.57)*h,height=(1.07-j*.077)*h*.57
      const base=pick(vivid?grass:[0x0e4942,0x23743b,0x507e22])
      surface(4,13,(u,v,i)=>{
        const w=(u-.5)*len*(.26+.061*(i%2))*sin(v*PI)**.71
        const rise=height*v-.51*h*v*v-.59*abs(w)
        return [[a+len*v*cos(dir)-w*sin(dir),c+rise,d+len*v*sin(dir)+w*cos(dir)],
          base,[4,v,dir,h],(.62+.46*v)*(1.17-.44*abs(u-.5))]
      })
    })
    times(4,i=>bead(a+.42*cos(i*2.4),c-.45,d+.42*sin(i*2.4),.35,0x74461d,wood))
  }
  function spruce(x,y,z,h,iced=false){
    pipe(x,y,z,h,.038*h,0x512323,wood,.008*h,5)
    const c=pick([0x124e46,0x176139,0x0b4743,0x0a433d])
    times(5,i=>{
      const r=(.218-.031*i)*h,Y=y+h*(.21+.144*i)
      const tier=(s,col,k,lift)=>{
        surface(14,3,(u,v,j,p)=>{
          const a=u*tau+2*i,t=([.03,1,.56,0][j])*(p%2?.74:1)*s
          return [[x+r*t*cos(a),Y+h*(lift+[0,-.04,.076,.24][j]+(p%2?.022:-.02)*t),z+r*t*sin(a)],col,k,.63+.42*v]
        })
      }
      tier(1,c,leaf,0)
      if(iced)tier(.89,0xf5fdff,snow,.035)
    })
  }
  function branching(x,y,z,h,c,depth=3,k=wood){
    function split(p,len,a,r,n,seed){
      const q=[p[0]+len*sin(a),p[1]+len*cos(a),p[2]+len*.21*cos(seed)]
      line(p,q,r,c,k,r*.68,5)
      if(n)for(let side of sides)split(q,len*range(.58,.82),.66*a+side*range(.35,.82),r*.64,n-1,seed+side*1.42)
      else bead(...q,r*1.43,shade(c,1.21),k,4)
    }
    split([x,y,z],h*.41,range(-.24,.24),h*.054,depth,x)
  }
  function tree(x,y,z,h,colors=grass,w=1){
    const c=0x563727
    line([x,y,z],[x+h*.07,y+h*.48,z],.076*h,c,wood,.051*h,7)
    times(7,i=>{
      const a=i*2.39,r=h*w*range(.155,.289),u=x+r*cos(a),v=y+h*(.68+.23*sin(a*2)),p=z+r*sin(a)
      line([x+h*.055,y+h*.39,z],[u,v,p],.045*h,c,wood,.015*h)
      shag(u,v,p,.249*h*w,.164*h,.216*h,pick(colors),leaf,8)
    })
  }
  function torrent(x,y,z,w,h,fwd=3){
    const k=[12,0,0,0]
    function sheet(dx,r,depth,spill,n){
      surface(n,17,(u,v)=>{
        const p=(u-.5)*r,q=v*v
        return [[x+dx+p*(.81+.44*v)+.15*sin(p*4+4*v),
          y-h*q+.19*cos(p*7)*(1-v),z+depth+v*fwd+.27*sin(p*4)+.23*sin(6*v+p*2)],spill,k]
      })
    }
    sheet(0,w,0,0x36aadd,18)
    times(7,i=>sheet(w*(i/7-.41),range(.044,.17)*w,.18+rng()*.42,0xeaffff,3))
    times(14,i=>{
      const r=range(.09,.24)*w
      dome(x+w*range(-.55,.55),y-h+.24,z+fwd+range(-.51,1.2),r,r*.84,r*1.2,0xe7ffff,foam,6)
    })
    wash(x,z+fwd,.94*w,.51*w,0,.95)
  }
  return {...b,grass,flower,cold,crag,wash,outcrop,shag,hedge,vine,coconut,spruce,branching,tree,torrent}
}
