import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

export function quartz(b){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {halo}=b
  function cluster(x,y,z,h,swatches=[0x0ecbed,0x30dcf9,0x0399e0,0x33fdff],n=9,twinkle=true){
    for(let j=0;j<n;j++){
      const a=j*2.39,rx=j===0?0:range(.03,.32),H=h*(j===0?1:range(.31,.89))
      const R=H*range(.074,.135),lean=j===0?.06:range(.21,.74)
      const X=x+h*rx*cos(a),Z=z+h*rx*sin(a),c=pick(swatches)
      const size=6,profile=[[-.21,1.09],[.36,1.07],[.76,1],[1,0]]
      const ring=(i,j)=>{
        const A=i*tau/6+.072
        const [u,r]=profile[j]
        return [X+cos(A)*R*r+cos(a)*u*lean*H,y+H*u,Z+sin(A)*R*r+sin(a)*u*lean*H]
      }
      for(let k=0;k<size;k++){
        const L=.84+.24*cos(k*1.89+1.27*j)
        grid(3,3,(u,v,i,l)=>[lerp(ring(k,l),ring(k+1,l),u),c,M.crystal,L,u,v,j])
        if(j<=4){
          rod(ring(k,2),ring(k,3),R*.029,0xcbefff,M.crystal,4,R*.008)
          rod(ring(k,2),ring(k,0),R*.024,0xa5fcff,M.crystal,4,R*.014)
        }
      }
      if(j<3){
        const [X,Y,Z]=ring(1,2)
        halo(X,Y-.31*H,Z+R*.68,.63*H,.7*H,c,.34)
        if(twinkle&&j===0)grid(2,2,(u,v)=>[[X+(u-.5)*R*4.1,Y+(v-.5)*R*4.1,Z+R],0xc7faff,M.twinkle,1,u,v,1])
      }
    }
  }
  return {...b,cluster}
}
