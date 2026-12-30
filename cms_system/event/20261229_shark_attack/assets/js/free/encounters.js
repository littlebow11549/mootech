import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {workshop,paints} from './workshop.js?v=sr23'
const {PI,cos,sin,sqrt}=Math,tau=2*PI,flat=[PI/2,0,0]
const {ink,white,ivory,steel,chrome,gold,pale,red,blue,teal,aqua,tangerine,oak}=paints
const both=[-1,1]
const times=(n,fn)=>{for(let j=0;j<n;j++)fn(j,j*tau/n)}
function sheet(m,n,d,fn,c,polish=.26,l=0){
  const g=new T.BufferGeometry(),v=[],ind=[]
  for(let i=0;i<=n;i++)for(let j=0;j<=d;j++){
    v.push(...fn(i/n,j/d))
    if(i*j){
      const x=i*(d+1)+j
      ind.push(x-d-2,x-d-1,x,x-d-2,x,x-1)
    }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setIndex(ind);g.computeVertexNormals()
  m.part(g,c,0,0,0,polish,l)
}
function flyer(m,whale){
  const {stamp,ball,tube,bar,pin}=m
  const top=whale?0x233f73:0x1465f7
  // Tapered body and pleated ventral surface, opening onto the fin roots.
  const at=(u,v)=>{
    const a=v*PI*2,q=sin(PI*u)**.53*(.4+u)*.354+.057*(1-u)
    return [-.87+1.72*u,.08*sin(PI*u)+q*sin(a),.69*q*cos(a)]
  }
  sheet(m,23,10,(u,v)=>at(u,v*.5),top)
  sheet(m,23,10,(u,v)=>at(u,.5+v*.5),whale?0xdceaff:0xb0f4ff,.29)
  for(let s of both){
    pin(.545,.128,.212*s,.055,ink)
    pin(.562,.144,.259*s,.014,white,.1,.44,6)
    if(whale){
      times(5,k=>tube(Array.from({length:11},(_,j)=>{
        const v=.5+.045+k*.04
        const [x,y,z]=at(.32+.066*j,s>0?1.5-v:v)
        return [x,y-.004,z]
      }),.008,0x718899,.12,0,13))
      const wing=(u,v)=>[.13-u*.81+(.5-v)*.32*(1-u),.02+.22*u-.129*sin(u*PI),s*(.15+.97*u)]
      sheet(m,12,6,wing,top)
      times(6,k=>pin(.627+k*.039,.181-.02*k,s*(.149-.017*k),.022,ivory,.21,0,5))
      tube([[.273,.079,.211*s],[.586,.037,.23*s],[.81,.013,.139*s],[.853,0,0]],.014,ink)
      ball(-.44,.248,0,.121,.151,.052,top)
    }else{
      const wing=(u,v)=>[.27-.99*u-.72*(1-u)*v,.09+.74*u+.149*sin(PI*v),s*(.127+.87*u+.37*sin(PI*v))]
      sheet(m,8,6,wing,0x89dfff,.51,.26)
      times(5,j=>tube(Array.from({length:7},(_,k)=>wing(k/6,j/4)),.017,ivory,.48,.41,8))
      bar([.146,-.078,.11*s],[-.138,-.439,.39*s],.104,tangerine,.39,.014)
    }
    if(whale){
      const fin=(u,v)=>[-.78-.33*u-.29*v*(1-u),.06*u+.09*sin(v*PI),s*(.64*u+.02)]
      sheet(m,9,4,fin,top)
    }else stamp([[-.69,0],[-1.14,.43*s],[-1.15,.269*s],[-1.057,0]],0,0,0,.07,gold)
  }
}

export function eventModel(root,material,id){
  const make=(name=id)=>workshop(root,material,name)
  if(id==='shoal'||id==='pod'){
    const whale=id==='pod',rig=make('breach')
    flyer(rig,whale)
    const fish=rig.mesh(),school=[fish]
    if(!whale)times(6,()=>{const copy=fish.clone();school.push(copy);root.add(copy)})
    const spray=make('spray')
    times(31,(j,a)=>{
      const r=.83+.23*cos(j*11.2)
      spray.ball(r*cos(a),.064+.16*sin(j*1.91),r*.53*sin(a), .114,.042+j%4*.017,.134,0xdbfcff,.21,.31,7)
      spray.pin(1.34*r*cos(a),.244+Math.abs(.51*sin(j)),r*.61*sin(a),.023,white,.37,.52,5)
    })
    const crest=spray.mesh()
    const loot=make('gold-drops')
    times(4,j=>loot.gem(-.16+j*.117,.18+.071*(j%2),-1+j*.55,.113,gold))
    const trail=loot.mesh()
    return (t,u,s)=>{
      school.forEach((f,j)=>{
        const v=whale?u:(u*.93+j*.125)%1
        const arc=4*v*(1-v)
        f.position.set(s*(whale?.77-.99*v:1.32-2.71*v),-.253+arc*(whale?1.93:1.49+.24*(j%3)),whale?0:.26*j-.74)
        f.rotation.set(.17*sin(t*4+j),s===1?PI:0,(1-2*v)*(whale?1.12:1.17)+.13*sin(t*8+j))
        f.scale.setScalar(whale?1.21:.32+.081*(j%3))
      })
      const wash=whale?1.37-.51*sin(u*PI):1.21
      crest.scale.set(wash,.95*wash+.31*cos(t*11),wash)
      crest.rotation.y=.17*sin(7*t)
      trail.position.y=.23+.062*sin(5*t)
    }
  }
  const m=make(),{bar,box,ball,ring,tube,pin,gem}=m
  let move=()=>{}
  if(id==='maelstrom'){
    // The sea shader opens a matching circular hole. Every foam ribbon is
    // rooted on the descending helical wall, with an actual underwater tip.
    const height=r=>-.91*(1-r)**3+.09*r*r-.087
    const point=(a,r,h=0)=>[1.32*r*cos(a),height(r)+h+.06*r*sin(3*a+8*r),1.32*r*sin(a)]
    for(let j=0;j<4;j++)sheet(m,50,4,(u,v)=>point(u*tau,.27*(j+v)),[0x040924,0x0b276d,0x0b6590,0x059cad][j],.21)
    times(10,(j,a)=>{
      const curve=Array.from({length:26},(_,k)=>point(a+.123*k,.19+.032*k,.031+.008*(j%3)))
      tube(curve,j%2?.021:.041,j%2?white:0x57eeff,.15,.3,26)
      for(let k=0;k<3;k++)pin(...point(a+k*.047,.99+.036*k,.074+k*.054),.039,white,.21,.29,6)
    })
    move=t=>{root.rotation.y=3.86*t}
  }
  if(id==='wreck'){
    const corners=[[-1.18,.13,.68],[.62,.22,.91],[1.18,.11,-.85]]
    times(3,j=>{
      const a=corners[j],b=corners[(j+1)%3]
      const at=t=>a.map((v,j)=>v+(b[j]-v)*t)
      const axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
      const flat=new T.Vector3(-axis.z,0,axis.x).normalize(),up=new T.Vector3().crossVectors(flat,axis)
      const tip=(t,r,w)=>new T.Vector3(...at(t)).addScaledVector(flat,w*cos(r)).addScaledVector(up,w*sin(r)).toArray()
      bar(at(-.18),at(1.16),.215,oak,.15,.195,0,16)
      bar(at(1.16),at(1.168),.179,0xdc9358,.23,.176,0,15)
      for(let v of [.049,.09,.13])tube(Array.from({length:17},(_,n)=>tip(1.171,tau*n/16,v)),.008,0x5b280f,.16,0,20)
      times(8,(_,a)=>bar(tip(-.17,a,.196),tip(1.16,a,.186),.032,0x4d210d,.07,.014))
      for(let x of [.071,.92])tube(Array.from({length:42},(_,k)=>tip(x+k*.0024,k*.45,.23)),.031,0xe0ab5a,.23,0,43)
      if(j===1)times(8,(k,a)=>bar(tip(1.15,a,.165),tip(1.24+.082*sin(k),a,.194),.044,0xffbe66,.11,.002))
      else bar(at(.62),tip(.66,-PI/2,.47),.104,oak,.16,.069)
      times(6,k=>pin(...tip(.36+k*.049,-.84-.16*(k%2),.21),.055,k%2?ivory:ink,.4,0,7))
    })
    move=t=>root.rotation.set(.12+.088*sin(5*t),-.69+.126*cos(3*t),.062*sin(t*6))
  }
  if(id==='jet'){
    const deck=(u,v,h=0)=>[(2*u-1)*.926,.023+.87*v*v+h,1.22-2.44*v]
    sheet(m,5,24,deck,0xff5108,.25)
    sheet(m,5,24,(u,v)=>deck(u,v,-.094),ink)
    for(let s of both){
      const u=(1+s)*.5
      const beam=.842*s
      tube(Array.from({length:13},(_,k)=>deck(u,k/12,.04)),.092,chrome,.92)
      tube(Array.from({length:13},(_,k)=>deck(u,k/12,-.064)),.031,teal,.41,.76)
      bar([beam,0,-1.12],[beam,0,1.15],.18,blue,.42,.18,0,15)
      times(4,j=>{
        const p=j/4
        bar(deck(u,p),deck(u,p+.25,-.843*(p+.25)**2),.063,steel,.92)
        bar(deck(u,p+.25),deck(u,p,-.861*p*p),.059,steel,.93)
        pin(...deck(u,p,.116),.031,gold)
      })
      for(const r of [.25,.56]){
        for(let k=0;k<2;k++)sheet(m,10,2,(p,q)=>deck(.5+s*(k?.384:.415)*p,r+.19*(1-p)+q*(k?.096:.135)+.019*k,.012+.01*k),k?white:gold,k?.15:.74)
      }
    }
    move=t=>root.rotation.set(.042*sin(t*4),-.1+.09*sin(3*t),.027*sin(6*t))
  }
  if(id==='meteor'){
    const stars=[]
    times(3,j=>{
      const obj=make('falling-star')
      obj.star(0,0,0,.39,gold,.8)
      obj.star(0,0,.056,.269,pale,.28)
      obj.gem(0,0,.141,.135,tangerine)
      obj.bar([0,0,-.092],[-1,2,-.4],.104,0xff9409,.21,.001,.79)
      times(6,(j,a)=>obj.pin(-j*.138+.084*sin(a),.38+j*.244,.12*cos(a),.047,pale,.23,.77,5))
      stars.push(obj.mesh())
    })
    for(let j=0;j<3;j++)gem(-.65+j*.59,.24+j*.08,-.04-j*.24,.145,gold)
    move=(t,u,s)=>{
      stars.forEach((star,j)=>{
        const a=(.95*u+j*.33)%1
        star.position.set(s*(1.26-1.69*a)+.22*cos(j*3),.14+2.18*(1-a),.31*sin(4*j))
        star.rotation.set(0,s===1?PI:0,.087*cos(t*5+j))
        star.scale.setScalar((.74+.13*j)*sin(PI*a)**.34)
      })
    }
  }
  m.mesh()
  return move
}
