import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,times,sides,scale,color,lerp} from './mesh.js?v=sr35'

// Reef-building animals. The branch radius, spacing and amount of fork
// gradually fall off towards the feeding edge of each colony.
export function colony(b){
  const {range,pick,grid,orb,lathe,tube,rod,quad,face,add}=b
  function fan(x,y,z,R,palette=[0xa10b2f,0xff183b,0xff6481,0xffad99],level=5,spread=1){
    function branch(X,Y,Z,l,a,w,depth,phase){
      const lateral=range(-.19,.19)
      const turn=range(-.26,.23)
      const cap=depth===0
      const dye=color(palette[0],palette[1],.96-.8*depth/(1+level))
      const tip=cap?palette[3]:depth===1?palette[2]:palette[1]
      const trace=t=>{
        const shift=.077*sin(3.72*t+phase)*sin(PI*t)+turn*t
        const D=l*t
        const width=w*(1.01-.31*t+.11*sin(9*t+phase))*(cap?.86+.27*t*t:1)
        return [X+D*cos(a+shift)*spread,Y+D*sin(a+shift),
          Z+D*(lateral+.091*sin(t*3.1+phase)),width,width*.93,1-.19*t]
      }
      tube(trace,depth>1?7:4,depth>2?9:5,(u,t)=>color(dye,tip,min(1,t*(cap?1.21:.86))),M.polyp)
      const [A,B,C]=trace(1)
      if(cap){
        orb(A,B,C,w*.82,w*1.04,w*.86,tip,M.polyp,5,3)
        if(level>3){
          for(const side of sides){
            const angle=a+side*(.5+.41*cos(5*A)),L=.68*l
            const p=[A+L*cos(angle),B+L*sin(angle),C+side*L*.36]
            rod([A,B,C],p,w*.85,palette[2],M.polyp,4,w*.46,true)
            const q=[p[0]+L*.49*cos(a),p[1]+L*.49*sin(a),p[2]]
            rod(p,q,w*.63,palette[3],M.polyp,3,w*.49,true)
            // Small cup-like polyps catch the pale pink light along the tip.
            const r=w*1.26
            for(const [X,Y,Z] of [q,p]){
              const s=add(X-r,Y,Z,palette[2],M.polyp)
              add(X+r,Y,Z,palette[3],M.polyp)
              add(X,Y+1.44*r,Z,palette[3],M.polyp)
              add(X,Y-.78*r,Z+r,palette[2],M.polyp)
              face(s,s+1,s+2);face(s,s+3,s+1);face(s+1,s+3,s+2);face(s+2,s+3,s)
            }
          }
        }
        return
      }
      const theta=a+turn+.076*(PI*.5-a)
      branch(A,B,C,l*range(.59,.84),theta+range(-.22,.26),w*.683,depth-1,phase+.83)
      const sign=cos(phase)>0?1:-1
      let [U,V,W]=trace(range(.52,.96))
      branch(U,V,W,l*range(.42,.74),theta+sign*range(.44,.83),w*.529,depth-1,phase-2.29)
      if(depth>=3){
        const [A,B,C]=trace(range(.29,.62))
        branch(A,B,C,l*range(.38,.67),theta-sign*range(.26,.64),w*.411,depth-2,phase+2.15)
      }
    }
    for(let i=0;i<6;i++){
      const angle=[.61,.93,1.27,1.64,1.98,2.51][i],s=i===0||i===2?1:.71
      branch(x+R*(2.5-i)*.015,y,z+range(-.042,.043)*R,R*range(.26,.38),angle,R*.061*s,
        level-(i%2),range(0,6.2))
    }
  }
  function sponge(x,y,z,h,count=6,colors=[0x6521a7,0xc74fbd,0xa749e0,0xce69e1]){
    times(count,i=>{
      const a=i*2.39,d=h*range(.24,.71),H=h*range(.51,1.12),r=H*range(.12,.194)
      const c=pick(colors),k=range(.51,1.2)
      const profile=[[.86,0],[1,.32],[.92,.71],[1.08,.93],[1.07,.98],[.96,1],[.76,.985],[.71,.87],[.51,.43],[0,.31]]
      grid(13,profile.length-1,(u,v,j,l)=>{
        const [R,t]=profile[l],X=x+d*(.58+.6*t)*cos(a),Z=z+d*(.57+.64*t)*sin(a)
        const angle=tau*u,f=R*r*(1+.043*cos(7*angle)+.032*sin(3*angle+6*t))
        return [[X+cos(angle)*f,Y(t,f,angle),Z+sin(angle)*f],c,M.polyp,
          [.63,.78,1.1,1.16,1.27,1.63,1.17,.53,.28,.12][l]]
      },true)
      function Y(t,f,angle){return y+H*t-k*f*cos(a-angle)*t*.43}
    })
  }
  function star(x,y,z,r,a,c=0xf97911,tilt=.91){
    const point=(f,t,h)=>{
      const k=a+t,u=cos(k)*f*r,v=sin(k)*f*r
      return [x+u,y+v*sin(tilt)+h*r*cos(tilt),z-v*cos(tilt)+h*r*sin(tilt)]
    }
    grid(80,10,(u,v)=>{
      const t=u*tau,w=.464+.54*pow(.5+.5*cos(5*t),2.86)
      const R=v*w
      const h=(.05+.24*(1-v*v))*(.85+.21*cos(5*t))
      return [point(R,t,h),color(c,0xffbb1f,.46*pow(.5+.5*cos(t*5),3)),M.polyp,1.3-.33*v]
    },true)
    times(5,i=>{
      const t=i*tau/5
      for(const s of [-1,0,1])times(6,j=>{
        const v=.19+.122*j,w=(1-.48*v)*r*(s?.026:.045)
        orb(...point(v,t+s*.078/v,.345-.259*v*v-.026*abs(s)),w,w,w,0xffba1c,M.polyp,5,3)
      })
    })
  }
  function clam(x,y,z,r){
    // Upper and lower valves have thickness, a fluting field and curled,
    // scalloped lips. Both grow from the hinge behind the sphere.
    const edge=(a,s)=>.911+.058*sin(a*12+.94*s)+.018*sin(23*a)
    for(const s of sides){
      const surface=(a,t,thick)=>{
        const w=.5+.5*cos(12*a+1.1*s),l=edge(a,s)*t
        const X=cos(a)*l
        if(s===1){
          const h=.14+.581*l*sin(a)+.545*t
          const f=1.182+.099*sin(a)
          return [x+X*r*f,y+r*h,z+r*(-.69-.12*h+.31*t*t+.071*w*l+thick)]
        }
        const X1=X*1.024
        const front=sin(a)*l
        return [x+X1*r,y+r*(.057-.488*(1-t*t)+.051*w*t*t+.066*cos(12*a+.3)*l+thick),
          z+front*r*.854]
      }
      for(const side of [1,-1]){
        grid(126,19,(u,v)=>{
          const a=u*tau,ext=side===1
          const C=ext?0xffddaa:0xe09958
          return [surface(a,v,side*(s===1?.046:.064)),C,ext?M.nacre:M.shell,.92+.11*v,v,a,s]
        },true)
      }
      grid(126,6,(u,v)=>{
        const a=u*tau
        return [surface(a,1+.034*sin(PI*v),(.5-v)*(s===1?.092:.128)),
          0xffdfbc,M.shell,1.12+.12*sin(v*PI),1,a,s]
      },true)
      for(const t of [.756,.824,.88,.944,.969,1]){
        tube(f=>[...surface(tau*f,t,s===1?.062:-.07),r*.0052],116,4,s>0?0xe0c8b4:0xc98557,M.shell)
      }
    }
    orb(x+.021*r,y+.229*r,z+.046*r,r*.306,r*.306,r*.306,0xfff1e6,M.nacre,54,36)
  }
  function school(x,y,z,r=1,n=4){
    times(n,j=>{
      const S=r*range(.68,1.12),X=x+.49*j,Z=z-j*.847+range(-.21,.24),phase=j*.71
      // The tail is a separate fin with more lateral displacement than the head.
      const body=(p,dye,rise=1)=>[p,dye,M.fish,rise,(p[0]-X)/S,phase,S]
      grid(13,11,(u,v)=>{
        const a=u*tau,q=sin(v*PI)**.712
        return body([X+(v-.5)*S,y+S*(.22*q*sin(a)+.061*v),Z+.13*S*q*cos(a)],0xffcb0c,1+.29*q*sin(a))
      },true)
      grid(4,4,(u,v)=>body([X-S*(.43+.22*u),y+S*(v-.5)*(.12+.28*u),Z+.036*u*S],0xffe513),false)
      grid(7,5,(u,v)=>body([X+S*(-.31+.6*u),y+S*(.17+.17*sin(PI*u)*v),Z],0xffb409))
      for(const s of sides)grid(7,4,(u,v)=>body([X+S*(.27+.042*cos(tau*u)*sin(PI*v)),
        y+S*(.09+.041*sin(tau*u)*sin(v*PI)),Z+S*s*(.109+.041*cos(v*PI))],0x2a1e32),true)
    })
  }
  return {...b,fan,sponge,star,clam,school}
}
