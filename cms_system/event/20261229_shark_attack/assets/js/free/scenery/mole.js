import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,times,sides,scale,lerp} from './mesh.js?v=sr33'
const gold=0xe49933,ivory=0xfff1ce,postOak=0xb47d46,rope=0xffe7b2,red=0xf52826,teal=0x229bc2

export function carpentry(b){
  const {range,pick,grid,quad,orb,tube,rod,lathe,loop,block,post,beam,flowerPot}=b
  function hawser(a,b,r=.049,drop=.45,n=9,twist=0){
    const L=Math.hypot(...a.map((p,k)=>p-b[k]))
    tube(t=>[mix(a[0],b[0],t)+twist*sin(t*PI),mix(a[1],b[1],t)-4*drop*t*(1-t),
      mix(a[2],b[2],t),r],n,5,rope,M.rope)
  }
  function wharf(a,end,width,height,count,palette=[0x935731,0xb27742,0xcc9656],parapet=false,flowers=true){
    const X=end[0]-a[0],Z=end[1]-a[1],L=Math.hypot(X,Z),cx=Z/L,cz=-X/L
    const position=(t,u,y)=>[a[0]+t*X+cx*u,y,a[1]+t*Z+cz*u]
    const m=parapet?M.stucco:M.wood,H=height
    const planks=Math.ceil(L/.29)
    block(a[0]+.5*X+.5*cx*width,H-.23,a[1]+.5*Z+.5*cz*width,width,.34,L,0x643f26,M.wood,1,Math.atan2(X,Z))
    if(!parapet)times(planks,j=>{
      const u=j/planks
      beam(position(u,0,H-.075),position(u,width,H-.075),.14,L/planks*.974,pick(palette),M.wood,[X/L,0,Z/L])
    })
    for(const depth of [.2,width-.29])beam(position(0,depth,H-.37),position(1,depth,H-.37),.46,.37,0x86542c,M.wood,[cx,0,cz])
    let last
    times(count+1,i=>{
      const u=i/count,[x,y,z]=position(u,-.089,H)
      const r=i<6?.261:.209
      const h=H+(parapet?1.34:1.46)+range(-.08,.08)
      post(x,-.57,z,r,h+.57,postOak,M.wood,i<7?10:6,r*.97)
      beam([x,H-.39,z],position(u,width,H-.39),.36,.29,pick(palette))
      if(i<count){
        const f=(i+1)/count
        beam(position(u,.073,-.19),position(f,.14,H-.53),.23,.21,0x8c532e,M.wood,[cx,0,cz])
        beam(position(f,.31,-.16),position(u,.34,H-.46),.22,.21,0xbb8051,M.wood,[cx,0,cz])
      }
      const [px,py,pz]=position(u,-.337,H-.37)
      block(px,py,pz,.106,.39,.46,0x585451,M.metal)
      orb(px-.066*cx,py,pz-.071*cz,.079,.079,.079,0xe9d5b8,M.metal,6,3)
      if(parapet){
        block(x,H+.7,z,.44,1.44,.44,ivory,m)
        block(x,H+1.41,z,.6,.22,.6,ivory,m)
        if(i<count){
          beam(position(u,0,H+1.3),position(u+1/count,0,H+1.3),.178,.27,ivory,m,[cx,0,cz])
          for(let j=1;j<=6;j++){
            const [X,Y,Z]=position(u+j/(count*7),0,H)
            lathe(X,Y,Z,[[.12,0],[.11,.19],[.06,.39],[.092,.81],[.056,1.13],[.12,1.2]],ivory,m,5)
          }
        }
      }else{
        const top=[x,h-.29,z]
        if(last)hawser(last,top,.066,.365,11)
        last=top
        times(i<7?3:1,j=>loop(x,h-.21-.071*j,z,r*1.029,.036,rope,M.rope,9))
        if(flowers&&(i===2||i===4||i===6))flowerPot(x+cx*.82,H+.03,z+cz*.82,1.09)
      }
    })
    return position
  }
  function parasol(x,y,z,r,c=red,n=12){
    post(x,y,z,.066,3.12,0xe9c78a,M.wood,8)
    const Y=y+3.31
    orb(x,Y+.05,z,.11,.12,.11,ivory,M.paint)
    for(let i=0;i<n;i++){
      const angle=(i+.5)*tau/n
      const key=i%2?c:0xfffbec
      grid(4,5,(u,v,j,l)=>{
        const a=tau*(i+u)/n,t=min(1,l/4)
        const drop=l===5?.123*sin(u*PI):0
        const h=Y-r*(.061*t+.214*t*t)-drop+.037*sin(u*PI)
        return [[x+cos(a)*r*t,h,z+sin(a)*r*t],l===4?ivory:key,M.fabric]
      })
      rod([x,Y-.47,z],[x+.84*r*cos(angle),Y-r*.21,z+.84*r*sin(angle)],.025,ivory,M.metal,3)
    }
    for(const s of sides){
      block(x+.61*s,y+.51,z,.69,.116,.74,0xd69951,M.wood)
      block(x+.91*s,y+.94,z,.107,.84,.76,0xf0ad46,M.wood)
      for(const d of sides)post(x+.54*s,y,z+d*.29,.054,.58,postOak,M.wood,4)
    }
    post(x,y+.71,z,.53,.081,ivory,M.wood,12)
  }
  // The gable is a genuine open timber frame. Paint is on individual siding
  // boards. A pair of doors slides to expose a shaded loft and hanging nets.
  function boathouse(X,Y,Z,S,C,angle){
    const c=cos(angle),s=sin(angle)
    const p=(x,y,z)=>[X+S*(x*c+z*s),Y+y*S,Z+S*(-x*s+z*c)]
    const plank=(x,y,z,w,h,d,dye,k=M.wood)=>block(...p(x,y,z),S*w,S*h,S*d,dye,k,1,angle)
    const brace=(a,d,w,color,m=M.wood,D=w)=>beam(p(...a),p(...d),w*S,D*S,color,m,[s,0,c])
    const cream=0xfff2d8
    plank(0,2.7,-6.77,7.4,5.41,.21,0x684426)
    plank(0,.085,-3.37,7.34,.18,6.83,0x9d6b45)
    times(14,i=>{
      const y=.21+i*.394,shade=scale(C,range(.84,1.12))
      for(const sign of sides){
        plank(sign*3.63,y,-3.31,.21,.386,6.94,shade)
        plank(sign*2.77,y,0,1.82,.383,.21,shade)
      }
    })
    for(const sign of sides){
      for(const z of [.02,-3.29,-6.71])plank(sign*3.64,2.78,z,.21,5.59,.23,cream)
      for(let j=0;j<9;j++)plank(sign*(.21+j*.41),5.4+(1-j/9)*1.26,.0,.414,(1-j/9)*2.6,.18,C)
      const x=sign*2.71
      for(let j=-3;j<=3;j++)plank(x+.245*j,2.39,.217,.23,4.54,.14,scale(C,range(1,1.34)))
      for(const h of [.27,4.51])plank(x,h,.284,1.81,.17,.19,cream)
      for(const a of sides){
        plank(x+a*.84,2.41,.31,.14,4.58,.12,cream)
        brace([x+a*.74,.36,.42],[x-a*.74,4.47,.42],.15,cream)
      }
      for(const h of [1.03,3.97])plank(x+.54*sign,h,.52,.6,.14,.126,0x433e39,M.metal)
      for(let k=0;k<3;k++)brace([sign*3.97,5.37+.11*k,.42],[0,7.91+.11*k,.42],.139,k?cream:0x422a20)
      brace([sign*1.66,6.54,.24],[0,5.37,.24],.2,cream)
      // Clay barrel tiles follow the rake, capped at their exposed mouths.
      const A=p(0,8.13,.62),B=p(sign*4.18,5.46,.62),D=p(0,8.13,-7.38),E=p(sign*4.18,5.46,-7.38)
      quad(A,B,E,D,0xd35018,M.tile)
      for(let k=0;k<26;k++){
        const z=.62-k*.309
        rod(p(0,8.16,z),p(sign*4.17,5.48,z),S*.151,pick([0xef6614,0xe55619,0xfe8521]),M.tile,6,S*.163,true)
      }
      for(let n=0;n<8;n++){
        const x=n*.534*sign,y=8.21-n*.339
        rod(p(x,y,.64),p(x+.68*sign,y-.44,.64),.17*S,0xff8121,M.tile,7,.194*S,true)
      }
    }
    plank(0,5.19,.31,7.62,.27,.33,cream)
    plank(0,6.56,.26,.21,2.72,.21,cream)
    plank(0,4.85,.14,4.36,.5,.19,0x295975)
    for(let j=0;j<7;j++){
      const h=1.03+.14*j
      hawser(p(-1.73,4.43-j*.061,-.36-j*.18),p(1.13,4.5,-.42-j*.21),.026*S,h,13,.17)
    }
    for(let i=0;i<18;i++){
      const t=i/18
      const a=t=>-1.73+t*2.86
      tube(v=>[...p(a(t)+.03*sin(t*25+v*3.1),mix(4.44-.4*v,4.5,t)-4*t*(1-t)*(1.03+.82*v),-.36-v*1.24),.013*S],5,3,0xe4b876,M.rope)
    }
    times(5,j=>{
      const x=(j%3-1)*1.04,y=.61+(j>2?1.12:0)
      plank(x,y,-3.4,.97,1.05,1.05,j%2?0x84512d:0xb37333)
      brace([x-.43,y-.45,-2.83],[x+.43,y+.45,-2.83],.083,0xd99b4d)
    })
    for(const s of sides)orb(...p(s*1.74,4.9,.46),.062,.062,.062,0x3c3637,M.metal,5,3)
  }
  function pennants(a,b,count,drop){
    const path=t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)-4*t*(1-t)*drop,mix(a[2],b[2],t)]
    hawser(a,b,.024,drop,18)
    const colors=[red,gold,teal,ivory,0xf15876]
    times(count,i=>{
      const p=path((i+.065)/count),q=path((i+.927)/count)
      grid(3,3,(u,v)=>[[mix(p[0],q[0],mix(u,.5,v)),mix(p[1],q[1],u)-v*.71,mix(p[2],q[2],mix(u,.5,v))+.21*v],
        colors[i%5],M.banner,v*.12+.88,v,i*.44,.54])
    })
  }
  return {...b,wharf,parasol,boathouse,pennants,hawser}
}
