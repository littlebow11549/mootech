import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const gray=[0x544853,0x695d56,0x695e64,0x584d56,0x393841]
const white=0xffffff
// Serrated granite spurs plunge into the water. The low end of each
// independently tilted summit traces a wind-sculpted fringe of snow.
export function escarpment(b){
  const {range,random,pick,group,grid,icicle,rod,froth,wash}=b
  function spur(x,y,z,w,h,d,azimuth=.18,slope=.16,cap=.47,tilt=.42,n=14,palette=gray,mat=M.slate){
    const stone=pick(palette),seed=range(1.86,7.11),e=range(.36,.81)
    const outline=Array.from({length:n},(_,i)=>{
      const a=tau*(i+range(-.17,.18))/n
      const f=v=>Math.sign(v)*abs(v)**e
      const r=range(.83,1.14)
      const X=f(cos(a))*r,Z=f(sin(a))*r
      return [X,Z,slope*(X*.63+Z*.16)+range(-.081,.069),range(.81,1.14)]
    })
    group(x,y,z,azimuth,1,()=>{
      function rim(i,r,v,dy,dx){
        const [X,Z,S]=outline[i]
        const q=sin(PI*v)*.14
        const R=r*(1+.06*cos(i*7.13-v*3.4)+dx)
        return [w*(R*X+q*.51)+v*tilt,h*(v+v*S*R*.61)+dy,d*(R*Z+.117*sin(PI*v+seed))-.46*v*tilt]
      }
      const cuts=[[0,1.08],[.19,1.11],[.371,1.023],[.417,.99],[.734,.97],[.833,.914],[.962,.871],[1,.719],[1.02,.56],[1.06,0]]
      grid(n,cuts.length-1,(u,v,i,j)=>{
        const [a,r]=cuts[j],S=outline[i][3]
        return [rim(i,r,a,r>0?range(-.147,.091):0,range(-.073,.04)),stone,mat,range(.83,1.06)*S]
      },true)
      if(cap<=0)return
      const veil=[[.781,.94,-.37],[.91,.956,-.27],[.94,.979,.31],[.871,1,.68],[.73,1.02,.873],[.514,1.038,.99],[.267,1.057,1.06],[0,1.076,1.12]]
      grid(n,veil.length-1,(u,v,i,j)=>{
        const [r,f,k]=veil[j]
        const Y=cap*(k-(j<3?range(-.21,.38):0))
        return [rim(i,r,f,Y,0),white,M.snow]
      },true)
      for(let j=0;j<n;j++)if(random()>.81&&cap>.19){
        const [X,Y,Z]=rim(j,.91,.976,.16*cap,0)
        const r=range(.016,.113),h=range(.19,1.33)
        icicle(X,Y,Z,r,h)
        icicle(X+.106,Y,Z+.11,r*1.39,h*1.27)
        icicle(X+.213,Y,Z+.06,r*.71,h*.49)
      }
    })
  }
  function strand(s,path,n=29){
    // Three jumble scales build the tide edge and hide the transition
    // where the base of one buttress runs into the next.
    for(let i=0;i<n;i++){
      const u=(i+.51)/n,[x,h,z]=path(u)
      const r=range(1.36,3.68)
      spur(x,-1.7,z,r,h+1.71,r*range(1,1.61),range(-.68,.81),.29,.36,s*range(.13,1.4),12)
      const w=range(.966,2.3)
      spur(x-r*.86*s,-1.36,z+.46,w,(h+1.41)*range(.36,.76),w*1.63,range(.11,1.33),.51,.241,s*.311,11)
      if(i%2)spur(x-r*1.14*s,-.72,z+1.166,w*.86,range(.77,2.31),w*1.19,.71,.42,.097,-s*.41,9)
      if(i%3===1)froth(x-r*s,.11,z+1.21,4.29,.83,4.11,96)
    }
    wash(t=>{const [x,h,z]=path(t);return [x-3.21*s,z+.46]},99,3.11,.41)
  }
  return {...b,spur,strand}
}
