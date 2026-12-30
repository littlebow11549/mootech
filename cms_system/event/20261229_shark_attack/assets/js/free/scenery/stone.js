import {M,PI,tau,sin,cos,pow,max,min,abs,mix,smooth,color,scale,times,sides} from './mesh.js?v=sr29'

export function masonry(b){
  const {range,pick,grid,rod,orb,quad}=b
  const rock=[0x544c48,0xa56d40,0xbc8951,0x98704e,0xcc8f53]
  const lime=[0x83776d,0x918a85,0xc0a98d,0x657179,0xb0a598]
  // Fractured slabs with a broad sloping top, angular cuts and undercuts.
  function boulder(x,y,z,w,h,d,palette=rock,k=M.rock,n=9,lean=0){
    const a0=range(-1,1),c=typeof palette==='number'?palette:pick(palette)
    const radius=[],edge=[],hatch=[]
    times(n,l=>{radius.push(range(.84,1.16));edge.push(range(-.13,.14));hatch.push(range(-.13,.13))})
    const tier=[0,.216,.59,.762,.884,1,1],cut=[1.12,1,.86,.89,.716,.454,0]
    const drift=range(-.28,.28)
    grid(n,tier.length-1,(u,v,i,j)=>{
      const a=u*tau+a0,l=tier[j],r=radius[i]*cut[j]*(1+.076*cos(4*a+3*l)+hatch[i]*sin(l*PI))
      const px=x+w*r*cos(a)+lean*l,pz=z+d*r*sin(a)+d*drift*l
      const py=y+h*(l+edge[i]*r+.058*r*sin(3*a))
      return [[px,py,pz],c,k,[.53,.72,.91,.74,.93,1.03,1.05][j]]
    },true)
  }
  // The X,Z contour describes a cliff edge in plan, ordered along the water.
  // For each column we extrude a stack of ledges and close the top inland.
  function cliff(edge,n,rows,dx,dz,palette=rock,material=M.rock,weathering=1){
    const waves=Array.from({length:n+1},(_,i)=>.58*sin(i*1.1)+.29*sin(i*.35)+range(-.18,.18))
    const contours=Array.from({length:rows+1},(_,j)=>sin(j*.83)+.53*cos(j*.356)+.25*sin(j*1.84))
    const facets=Array.from({length:n+1},(_,i)=>edge(i/n))
    grid(n,rows+2,(u,v,i,j)=>{
      let [x,y,z]=facets[i]
      const a=min(1,j/rows),l=1-a
      const shift=(waves[i]+.48*cos(j*.5+i*.81)+.34*sin(i*.1+j*.87)+.39*sin(i*1.5-j*2.46))*(.51+.49*l)
      const fold=.53*sin(i*.24+j*.51)+.21*cos(i*.56-j*.9)+sin(i*.1+j*.11)*.44
      const layer=contours[min(j,rows)]*.58+.23*fold
      const width=weathering*(shift+layer+2.91*l*l)*(.67+.33*l)
      const cap=j===rows+1?3.5:j===rows+2?min(17,5+weathering*5):0
      const Y=mix(-2.1,y,a)+fold*min(1,a*5)*weathering-.09*cap
      const f=i*4.51+j*.22
      const hue=color(palette[0],palette[1],.6+.34*sin(floorQuarter(i)*4.4+.77*j))
      const c=color(hue,palette[2],.25+.24*cos(i*.48+fold+j*.22))
      return [[x+dx*(width-cap),Y,z+dz*(width-cap)],c,material,.71+.34*a+.18*layer+.046*cos(f)]
    })
  }
  function floorQuarter(i){return (i*.23)|0}
  function rimStone(path,n,w,h,d,palette,k=M.rock){
    times(n,j=>{
      const [X,Y,Z]=path((j+.23)/n)
      const r=range(.57,1.43)
      boulder(X,Y-h*.53,Z,w*r,h*range(.63,1.46),d*r,palette,k,7,range(-1,1)*w*.45)
    })
  }
  // A true void from the face through the back of the escarpment. A double
  // row of overhanging blocks follows the inner radius of the arch.
  function seaArch(x,y,z,W,H,depth,top,palette=lime,m=M.rock){
    const outline=(u,v)=>{
      const a=(u-.5)*PI,q=sin(a)
      const ripple=.34*sin(17*a+v*2.1)+.36*cos(11*a-v*1.7)+.14*sin(35*a+4.1*v)
      return [x+W*q+v*1.51+ripple+2.77*cos(a),y+H*cos(a)+ripple+v*2.13+1.84*q,z+v*depth]
    }
    grid(66,16,(u,v,i,j)=>{
      const [X,Y,Z]=outline(u,v)
      const shift=.67*cos(16*v+.41*i)+.48*sin(7.7*v+i*.18)
      return [[X+shift*(u-.5),Y-shift,Z],palette[i%3],m,.51+.32*v+.12*sin(i*.65+j)]
    })
    for(const side of sides){
      grid(66,14,(u,v,i,j)=>{
        const [X,Y,Z]=outline(u,side<0?0:1),x0=mix(X,x+(u-.5)*W*2.51,v)
        const h=top(x0),Y0=mix(Y,h,v)+v*(1-v)*2*sin(17*u+j)
        const depth=sin(u*71+3*v)+.46*sin(u*51-v*7)+.57*sin(i*2.11+j*2.2)
        return [[x0,Y0,Z+depth*side],palette[i%3],m,.67+.36*v+.11*depth]
      })
    }
    for(const s of sides){
      const X=x+(W+8)*s
      cliff(t=>[X+(2*t-1)*10.82,top(X+(2*t-1)*10.82),z+depth-1.41],
        18,22,0,1,palette,m,1.63)
      times(18,i=>{
        const h=top(X),X1=x+s*(W+4.5+range(.6,9.3))
        boulder(X1,h*(i%4)*.21,z+range(-.4,depth),range(4.3,9.32),h*range(.29,.45),7.73,palette,m,8,s*2.8)
      })
      boulder(X,-2.4,z+6,11.41,y+7.19,12.6,palette,m,12,-s*2.48)
    }
    // Exposed beds of limestone curve around the throat of the arch.
    // The lip follows the same boundary as its soffit.
    grid(86,13,(u,v,i,j)=>{
      const a=u*PI-PI*.5,[X,Y,Z]=outline(u,1)
      const ridge=.21*cos(14*a+v)+.36*cos(4.71*a-1.91*v)
      const f=5.6*v+ridge,A=X+sin(a)*f,B=Y+cos(a)*f
      const k=.53+.43*v+.17*sin(j*2.31)
      return [[A,B,Z+.84+.45*sin(13*a+j*.27)+.16*cos(2.31*j)],palette[(i/7|0)%3],m,k]
    })
    grid(52,6,(u,v)=>{
      const X=x+(u-.5)*W*2.47
      return [[X,top(X)-.38+v*.4,z+v*depth],palette[2],m]
    })
    return outline
  }
  function reefs(path,width,amount,palette=rock,k=M.rock,scale=1){
    times(amount,i=>{
      const u=(i+.19)/amount,[x,y,z]=path(u),r=range(.35,1.79)*scale
      boulder(x+range(-1,1)*width*.28,y-r*.41,z+range(-.42,.42)*width,r*1.44,r*range(.66,1.6),r*1.31,palette,k,6)
    })
  }
  return {...b,boulder,cliff,rimStone,seaArch,reefs,rock,lime}
}
