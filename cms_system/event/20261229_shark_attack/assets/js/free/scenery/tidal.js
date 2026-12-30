import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,times,sides,scale,lerp} from './mesh.js?v=sr36'

// The whitewater is attached to the scene, not the viewport. Long ribbons
// trace a quay or shoreline and emit ballistic spray at exposed corners.
export function tidal(b){
  const {range,pick,grid,add,face,orb,rod,tube,quad}=b
  function wash(path,n,width,H=.24){
    const curve=Array.from({length:n+1},(_,i)=>path(i/n))
    grid(n,6,(u,v,i,j)=>{
      const [x,z,y=0]=curve[i],a=curve[max(0,i-1)],s=curve[min(n,i+1)]
      const turn=Math.atan2(s[1]-a[1],s[0]-a[0])+PI*.5
      const w=(v-.5)*width*(1.03+.25*sin(15*u)+.094*sin(137*u))+.12*cos(311*u)
      return [[x+w*cos(turn),y+.051+H*sin(v*PI)*(.71+.23*sin(i*2.6)+.31*sin(v*4+i)),z+w*sin(turn)],
        0xcdefff,M.foam,1,u*n*.61,v,H]
    })
  }
  function froth(x,y,z,w,h,d,n){
    for(let i=0;i<n;i++){
      const X=x+w*range(-.51,.51),Z=z+d*range(-.51,.51)
      const radius=range(.005,.026)*h,seed=range(0,1),height=h*range(.081,1.17)
      const motion=range(-1.24,1.44),color=pick([0xc9eeff,0xf6ffff,0xffffff,0xffffff])
      const a=add(X-radius,y,Z,color,M.spray,1,seed,height,motion)
      add(X+radius,y,Z,color,M.spray,1,seed,height,motion)
      add(X,y+radius*2,Z-radius,color,M.spray,1,seed,height,motion)
      add(X,y-radius,Z+radius,color,M.spray,1,seed,height,motion)
      face(a,a+1,a+2);face(a,a+3,a+1);face(a+1,a+3,a+2);face(a,a+2,a+3)
    }
  }
  // Curved sheets where a stream rolls over an outcrop. Falling strands
  // separate at different speeds and break up against the plunge pool.
  function waterfall(x,y,z,w,h,shear=0,reach=5,ledge=0){
    const trajectory=t=>{
      const y1=y-h*t*t
      const z1=z+reach*t
      const dx=shear*pow(t,1.4)
      return [x+dx,y1,z1]
    }
    const size=min(1,w*.16)
    const flow=(offset,width,seed,depth,n,mat)=>{
      grid(n,21,(u,v)=>{
        const f=(u-.5)*width+offset,[X,Y,Z]=trajectory(v)
        const stream=(1+.37*v*v)*f+.12*sin(f*3.47+v*5.36)+.29*v*sin(v*7.62+seed)
        const gap=.41*sin(f*1.3+seed)+.23*sin(f*7.03+v*6.19)+.27*v*cos(f*3.86)
        return [[X+stream,Y+.28*sin(f*5+seed)*size,Z+(depth+gap)*size],0xbfe7ff,mat,1,
          (u-.5)*width+seed,v,width/w]
      })
    }
    flow(0,w,1,0,35,M.falls)
    times(21,j=>flow((j/21-.465)*w,range(.025,.145)*w,j*.73,range(.31,1.86),3,M.rapids))
    const [X,Y,Z]=trajectory(1)
    froth(X,Y+.19,Z,w*1.46,.67+w*.32,w*.48,277)
    times(13,i=>{
      const W=w*range(.19,.49),H=w*range(.16,.42)
      const A=X+range(-.74,.74)*w,B=Y+H*.32,C=Z+range(-.24,.28)*w
      grid(5,5,(u,v)=>[[A+(u-.5)*W*2,B+(v-.5)*H*2,C+.27*sin(u*PI)],0xe9f8ff,M.mist,1,u,v,i*.39])
    })
    if(!ledge)wash(t=>[X+(t-.5)*2*w,Z+1+sin(t*PI)*3,Y],36,w*.81,.63)
  }
  function gull(x,y,z,s,phase,roll=0){
    orb(x,y,z,.164*s,.149*s,.49*s,0xfff8de,M.gull,8,4)
    rod([x,y,z+.39*s],[x,y-.04*s,z+.71*s],.076*s,0xff9b24,M.brass,5,.009)
    for(const sign of sides)grid(11,4,(u,v)=>{
      const h=u<.44?.52*sin(u*2.25):.43-.14*sin((u-.44)*6.34)
      return [[x+sign*1.8*s*u,y+s*(h+roll*u*sign+.071*sin(v*PI)),z+s*((v-.5)*.52*(1-u*.84)-.5*u)],
        u>.88?0x5a6071:0xfff8f2,M.feather,1,u,phase,s]
    })
  }
  return {...b,wash,froth,waterfall,gull}
}
