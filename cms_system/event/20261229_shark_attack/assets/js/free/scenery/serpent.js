import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'


const gold=0xc99043,brass=0xe0ac57,ivory=0xffdda1,ink=0x102b28
const curve=(p,t)=>{
  const x=clamp(t)*(p.length-1),j=min(p.length-2,Math.floor(x)),r=x-j
  const a=p[max(0,j-1)],b=p[j],c=p[j+1],d=p[min(j+2,p.length-1)]
  return b.map((v,i)=>v+.5*r*(c[i]-a[i]+r*(2*a[i]-5*v+4*c[i]-d[i]+r*(3*v-a[i]-3*c[i]+d[i]))))
}
export function guardian(b){
  const {range,pick,orb,lathe,loop,tube,grid,group,halo,rod,beam}=b
  return (x,y,z,size,reverse=false)=>{
    const face=reverse?0x0f6248:0x58606c
    const crest=reverse?0x1f614b:0x3a4b53
    const moss=reverse?0x12664c:0x318185
    const dark=reverse?0x123930:0x2d383d
    const dye=reverse?[0x0d6351,0x177746,0x154b41,0x265d41]:[0x3f5658,0x2e5359,0x34565c,0x355759]
    group(x,y,z,-.219,size,()=>{
      const roll=(p,c=face,m=M.celadon,n=21,k=8)=>tube(t=>curve(p,t),n,k,c,m,true)
      function raised(p,c=face,vein=gold){
        roll(p,c,M.celadon,19,8)
        const ridge=p.map(([x,y,z,r])=>[x,y+r*.571,z+r*.826,.014+r*.096])
        roll(ridge,vein,M.ormolu,18,5)
      }
      // The coiled body follows a continuous centre line. Scales overlap in
      // half-pitch rows rather than being stamped onto the body as colour.
      const knots=[[-11.57,-15.11,3.1,1.114],[-8.631,-11.433,2.661,2.141],
        [-4.731,-10.936,2.671,2.31],[-1.731,-11.336,1.311,2.61],
        [-.731,-8.643,.341,2.472],[-2.711,-5.31,-.431,2.319],
        [-3.471,-2.383,-.341,2.416],[-2.421,.119,-.331,2.21],[-.031,.11,.0,1.597]]
      const frame=(t,a,lift=0)=>{
        const [X,Y,Z,R]=curve(knots,t)
        const [dx,dy]=norm(sub(curve(knots,t+.001),curve(knots,t-.001)))
        const u=(R+lift)*sin(a),v=(R+lift)*cos(a)
        return [X+dy*u,Y-dx*u,Z+v]
      }
      grid(29,63,(u,v)=>[frame(v,tau*u),dark,M.celadon,.771+.16*cos(u*tau)],true)
      const rows=25,columns=14
      for(let j=0;j<rows;j++){
        const t=.044+.861*j/rows
        for(let i=-4;i<=4;i++){
          const a=(i+.5*(j%2))*tau/columns
          const c=pick(dye)
          const tile=(u,v,D=.0)=>{
            const s=u*2-1
            const q=t+(.016-.02*sqrt(max(0,1-s*s))+.043*v)
            const offset=.137*(1-s*s)*sin(PI*(.19+.81*v))+.066*(1-v)+D
            return frame(q,a+s*PI/columns,offset)
          }
          grid(6,4,(u,v)=>[tile(u,v),c,M.celadon,.74+.31*sqrt(u)+.186*(1-v)])
          tube(u=>[...tile(u,0,.016),.033],7,4,gold,M.ormolu)
        }
      }
      for(const a of [1.14,-1.531]){
        tube(t=>[...frame(.043+.819*t,a,.133),.127],53,7,brass,M.ormolu)
        tube(t=>[...frame(.043+.819*t,a+.11,.093),.066],53,6,gold,M.ormolu)
      }
      // Flowing stone mane, individual chisel lines and swept cheek fins.
      for(let q=0;q<9;q++){
        const u=q/8,f=q%2?-1:1
        const a=-.11+u*2.18
        const h=(u-.51)*6.741
        const w=-6.37-2.47*sin(PI*u)-.717*cos(q*1.91)
        const k=.517+.17*sin(2.134*q)
        raised([[-1.5,.09+.74*h,.887,k],[-2.763,.51*h+.37,1.97,k*1.4],
          [-4.331,.91*h+.177,2.491,k],[-5.737,.74*h+.391*f,2.043,k*.837],
          [w+.671,h+.61*f,1.531,.21],[w,h+.116*f,1.03,.017]],q%2?crest:face,q%3?color(crest,0x9eab9d,.41):gold)
      }
      for(let j=0;j<6;j++){
        const u=j/6,Y=-3.83-6.41*u,X=-4.11+3.11*u
        raised([[X,Y,.797,.47],[X-.344,Y+.87,1.283,.579],[X-1.33,Y+1.131,1.57,.381],
          [X-2.113,Y+.931,1.341,.149],[X-2.446,Y+1.403,1.21,.019]],crest,j%3?face:gold)
      }
      // Cranium, cheeks, nose, jaw and the exposed channel of the fountain.
      orb(-.411,.413,.0,2.673,1.911,2.011,face,M.celadon,27,17)
      orb(1.131,.58,.0,1.561,1.273,1.581,face,M.celadon,21,13)
      roll([[.083,.37,0,1.141,1.47],[1.31,.816,.0,.976,1.381],[2.813,.9,0,.741,1.074],
        [4.236,.811,.0,.789,1.093],[4.694,.69,.0,.756,.817]],face,M.celadon,31,18)
      roll([[-.531,-.4,.0,1.441,1.11],[.731,-.773,.0,1.138,.99],[1.763,-1.461,.0,.756,.81],
        [2.174,-2.61,.0,.41,.615],[2.763,-2.617,.0,.23,.506]],0x582923,M.celadon,21,11)
      roll([[-.741,-.594,.0,1.13,1.63],[.244,-1.541,.0,.73,1.131],[1.571,-2.619,.0,.681,.997],
        [2.711,-2.921,.0,.464,.858],[3.183,-2.641,.0,.361,.671]],face,M.celadon,23,13)
      roll([[.73,-1.326,.0,.261,.694],[1.311,-1.096,.0,.271,.641],[2.983,-1.716,.0,.131,.37]],0xc23929,M.lacquer,17,9)
      for(const f of sides){
        orb(3.996,1.126,.677*f,.876,.731,.651,face,M.celadon,16,11)
        orb(4.31,1.316,1.153*f,.341,.223,.133,ink,M.black,9,6)
        roll([[4.63,.94,1.004*f,.139],[4.64,1.41,1.133*f,.183],
          [4.307,1.664,1.264*f,.154],[3.883,1.38,1.337*f,.141],[3.901,1.07,1.346*f,.061]],brass,M.ormolu,19,6)
        // The lip is scalloped above a staggered row of carved canines.
        roll([[.04,.313,1.676*f,.226],[1.233,.153,1.441*f,.197],[2.147,.106,1.169*f,.151],
          [3.247,.31,1.087*f,.137],[4.926,.03,.731*f,.121]],gold,M.ormolu,27,7)
        roll([[.341,.037,1.561*f,.183],[.877,-.929,1.343*f,.169],[1.741,-2.361,.941*f,.154],
          [2.694,-2.696,.843*f,.117],[3.343,-2.424,.711*f,.079]],gold,M.ormolu,19,6)
        for(let i=0;i<8;i++){
          const X=1.23+.471*i,R=i===5||i===7?.196:.117,L=i===5?1.063:i===7?.89:.38+.22*sin(i*2)**2
          const Y=.181+.09*sin(i*.81),Z=(1.17-.046*i)*f
          roll([[X,Y,Z,R],[X+.027,Y-L*.39,Z,.77*R],[X-.187,Y-L,Z*.931,.01]],ivory,M.ormolu,7,6)
        }
        for(let i=0;i<4;i++){
          const X=1.83+.413*i,Y=-2.43-.073*sin(i),Z=.697*f,L=i===3?.74:.433
          roll([[X,Y,Z,.099],[X+.071,Y+.47*L,Z,.067],[X+.093,Y+L,Z,.009]],ivory,M.ormolu,6,5)
        }
        orb(.741,1.411,1.558*f,.741,.436,.28,dark,M.black,17,9)
        orb(.964,1.391,1.811*f,.377,.24,.157,0x2affba,M.eye,19,13)
        orb(1.036,1.387,1.947*f,.073,.18,.051,0x112522,M.black,8,6)
        halo(.961,1.391,1.839*f,.89,.61,0x2cff99,.63)
        roll([[-1.771,2.966,.94*f,.049],[-.793,2.534,1.697*f,.337],[.261,2.213,1.974*f,.343],
          [1.433,1.77,1.813*f,.311],[1.981,1.931,1.341*f,.08]],face,M.celadon,21,9)
        roll([[-1.784,2.971,.98*f,.053],[-.716,2.761,1.941*f,.089],[.441,2.417,2.217*f,.096],
          [1.68,1.90,1.994*f,.063],[2.03,1.943,1.381*f,.027]],gold,M.ormolu,19,6)
        roll([[-.931,1.141,1.976*f,.137],[.627,.929,2.171*f,.171],[1.44,1.069,1.931*f,.118],
          [1.88,1.577,1.379*f,.027]],moss,M.celadon,19,7)
        // Forked antlers with bronze rings at the base.
        roll([[-.991,1.427,.914*f,.436],[-1.471,2.117,1.154*f,.454],[-2.67,3.181,2.291*f,.321],
          [-4.517,4.447,2.37*f,.269],[-5.17,5.617,2.61*f,.051]],gold,M.ormolu,24,9)
        roll([[-2.666,3.171,2.291*f,.28],[-3.161,4.441,2.398*f,.196],
          [-3.331,5.36,2.45*f,.056]],brass,M.ormolu,16,7)
        roll([[-1.677,2.476,1.331*f,.21],[-1.931,3.207,1.41*f,.177],
          [-2.461,4.187,1.56*f,.031]],gold,M.ormolu,14,7)
        roll([[.781,.541,1.234*f,.376],[-.266,.733,2.036*f,.364],[-1.93,.196,2.274*f,.214],
          [-3.514,.536,2.571*f,.169],[-5.441,1.666,2.621*f,.023]],brass,M.ormolu,31,7)
        roll([[3.79,.783,.83*f,.087],[2.341,1.027,1.631*f,.099],[.777,.641,2.133*f,.089],
          [-.51,.496,2.46*f,.081],[-1.836,-.513,2.671*f,.059],[-3.647,-.181,2.381*f,.029]],gold,M.ormolu,31,6)
      }
      for(let j=0;j<6;j++){
        const t=j/5
        raised([[2.427,-2.61,.443,.276],[2.761,-2.953,.67,.286],
          [2.217+t*.993,-3.671+.661*t,.941,.173],[1.037+t*1.186,-3.183-.763*t,1.116,.086],
          [.931+t*.611,-3.776-.523*t,1.231,.017]],moss,brass)
      }
      // Pearl collar, suspended medallion and tasseled knot.
      const pearl=t=>[-3.237+4.783*t,-2.117-3.851*t-.353*sin(PI*t),2.34+.63*sin(PI*t)]
      tube(t=>[...pearl(t),.086],26,6,brass,M.ormolu)
      for(let j=0;j<=9;j++){
        const a=j/9,p=pearl(a)
        orb(...p,.339,.344,.337,0xf9d290,M.nacre,12,8)
        if(j<9)orb(...pearl((j+.5)/9),.149,.141,.133,gold,M.ormolu,8,5)
      }
      group(1.551,-6.917,2.396,0,1,()=>{
        orb(0,0,0,.727,.79,.276,gold,M.ormolu,19,11)
        loop(.0,.0,.219,.613,.111,brass,M.ormolu,23,0)
        for(let j=0;j<7;j++){
          const a=tau*j/7
          orb(.366*cos(a),.366*sin(a),.294,.14,.139,.086,0x7c4825,M.elm,8,6)
        }
        orb(0,0,.29,.231,.231,.231,0x319e79,M.celadon,12,8)
        lathe(0,-2.62,0,[[.343,0],[.193,.771],[.147,1.314],[.279,1.49],[.126,1.707],[.121,2.017]],gold,M.ormolu,13)
      })
    },0,0,reverse?((p,i)=>{p[i]=2*x-p[i]}):null)
  }
}
