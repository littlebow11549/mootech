import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const pine=[0x223525,0x273b2a,0x214225,0x354821,0x576023,0x676c23,0x877c34]
const russet=[0x7b180e,0x8c1c08,0xcc2012,0xe12c09,0xf4451b,0xff6c22,0xffac41]
const pink=[0xad3965,0xdd456e,0xe55798,0xf579ae,0xff99bf,0xffc3d4,0xffdeeb]
const bark=0x512f23

// Low, wind-sculpted pines, Acer palmatum and old flowering cherries share
// wood growth. Their terminal shoots, leaf pads and flowering spurs differ.
export function niwaki(b){
  const {grid,range,random,pick,tube,rod,orb,group,add,face}=b
  function limb(vertices,detail=1,tone=bark){
    const n=vertices.length-1
    // Interpolate radii and positions through every twist in the trunk.
    const path=t=>{
      const j=min(n-1,Math.floor(t*n)),u=t*n-j
      const a=vertices[max(j-1,0)],b=vertices[j],c=vertices[j+1],d=vertices[min(n,j+2)]
      return b.map((v,k)=>v+.5*u*(c[k]-a[k]+u*(2*a[k]-5*v+4*c[k]-d[k]+u*(3*v-3*c[k]+d[k]-a[k]))))
    }
    tube(path,n*(detail?4:2),detail?10:6,tone,M.pineBark,true)
    if(detail===2){
      for(let j=0;j<7;j++){
        const a=j*tau/7
        tube(t=>{
          const [x,y,z,r]=path(t)
          const v=a+2.43*t+.417*sin(t*19.11+j)
          return [x+r*.88*cos(v),y-.19*r*sin(v),z+r*.88*sin(v),r*(.17+.06*sin(t*37.81+j))]
        },n*4,5,pick([0x56321f,0x42241d,0x7d4a2d]),M.pineBark)
      }
    }
  }
  function flower(x,y,z,r,angle){
    const a=angle,up=[cos(a),sin(a),-.18],side=[-sin(a),cos(a),.341]
    const c=pick([0xffa2c7,0xffc6e2,0xffeff9,0xffa2b7,0xffb1dc])
    for(let j=0;j<5;j++){
      const s=j*tau/5
      const petal=(a,d,h)=>{
        const u=cos(a)*r*d,v=sin(a)*r*d
        return [x+up[0]*u+side[0]*v,y+up[1]*u+side[1]*v,z+up[2]*u+side[2]*v+h*r]
      }
      const n=add(x,y,z,0xc83163,M.blossom)
      for(const [w,u,v] of [[-.56,.61,.089],[-.36,.94,.283],[-.09,1.01,.344],[0,.89,.24],[.24,.99,.33],[.51,.71,.18]])add(...petal(s+w,u,v),c,M.blossom)
      for(let k=1;k<6;k++)face(n,n+k,n+k+1)
    }
    orb(x,y,z+.073*r,.149*r,.149*r,.149*r,0xffae24,M.brass,5,3)
  }

  function pad(x,y,z,w,h,d,kind='pine',detail=1){
    const needles=kind==='pine',cherry=kind==='sakura',p=needles?pine:cherry?pink:russet
    const m=needles?M.needles:M.blossom,r=range(1,9)
    const leaf=(u,v)=>{
      const a=u*tau,e=(v-.5)*PI
      const f=cos(e)*(.983+.161*cos(a*4+r+2*v)+.076*cos(a*9+v*9.81))
      return [x+w*f*cos(a),y+h*(sin(e)+.141*cos(5.41*a+v*2.31)*cos(e)),z+d*f*sin(a)]
    }
    const cols=detail?23:14,rows=detail?8:5
    grid(cols,rows,(u,v)=>{
      const [X,Y,Z]=leaf(u,v)
      const q=range(.91,1.13),k=clamp(.11+.59*v+range(-.21,.11))
      return [[x+(X-x)*q,y+(Y-y)*q,z+(Z-z)*q],p[Math.floor(k*6)],m,.78+.331*v]
    },true)
    const count=detail===2?145:detail?63:24
    for(let i=0;i<count;i++){
      const u=(i*.618034+r)%1,v=range(.31,.957)
      const [X,Y,Z]=leaf(u,v)
      const a=u*tau
      const f=range(.081,.223)*(detail?1:1.316)
      const c=p[Math.floor(clamp(v*.85+range(-.29,.286))*6.99)]
      const R=min(w*f,h*.757),S=h*range(.273,.527)*(needles?1:.637)
      if(!needles&&i%2===0)orb(X,Y,Z,R,S,R*.77,c,m,6,4)
      const n=add(X,Y-S*.59,Z,c,m,.81)
      const parts=needles?(detail?7:4):4
      for(let j=0;j<parts;j++){
        const b=a+j*2.399,q=b+.497+.391*random()
        const H=S*.83+S*range(.04,.76),r=R*range(.69,1.19)
        const d=add(X+r*cos(b),Y+H,Z+r*sin(b),c,m,range(.98,1.27))
        add(X+r*cos(q),Y+.21*S,Z+r*sin(q),c,m,.93)
        face(n,d,d+1)
        if(!needles){
          add(X+r*.21*cos(b),Y+S*.61,Z+r*.61*sin(b),c,m,1.19)
          face(n,d,d+2)
        }
      }
      if(cherry&&detail===2&&i%3===0&&sin(a)>.11)flower(X,Y+S*.51,Z+R,R*range(.37,.791),a)
    }
  }
  function cloudPine(x,y,z,s=1,turn=0,detail=1){
    group(x,y,z,turn,s,()=>{
      limb([[0,-1.16,0,.921],[.17,.46,-.01,.791],[.771,1.83,.306,.641],[.57,2.49,.143,.61],
        [.95,3.17,.04,.536],[2.71,4.13,-.17,.516],[3.61,5.27,.17,.43],[3.39,6.41,.36,.347],
        [4.61,7.61,.041,.291],[5.34,8.67,-.39,.16],[6.51,9.42,-.17,.081]],detail)
      for(let k=0;k<(detail?9:5);k++){
        const a=k*2.39
        limb([[.38,.91,.11,.321],[1.16*cos(a),.26,1.31*sin(a),.238],
          [1.63*cos(a+.26),-.19,2.11*sin(a),.143],[2.41*cos(a),-.611,2.47*sin(a+.11),.031]],0)
      }
      const limbs=[
        [2.13,3.91,-1.71,4.3,.51,2.13],
        [3.47,5.41,8.91,4.77,.41,2.04],
        [3.77,5.64,6.43,6.27,-2.11,2.11],
        [3.39,6.51,1.71,7.59,1.03,2.77],
        [4.87,7.71,9.41,7.86,.13,2.43],
        [5.81,8.81,5.13,9.33,.41,3.17],
        [6.21,9.27,7.77,9.29,.61,2.11]
      ]
      for(const [a,h,X,Y,Z,w] of limbs){
        const s=Math.sign(X-a)
        limb([[a,h,.116,.273],[mix(a,X,.23),h+.63,Z*.23,.189],[mix(a,X,.58),Y-.61,Z*.77,.143],[X,Y-.091,Z,.039]],detail?1:0)
        for(let j=0;j<4;j++){
          const t=.34+.21*j,dx=mix(a,X,t),dz=Z*t+(j%2?.47:-.43)
          rod([dx,Y-.41,Z*t],[dx+.471*s,Y+.18,dz],.097,bark,M.pineBark,5,.037)
        }
        pad(X,Y+.21,Z,w,.24*w,1.637,'pine',detail)
      }
    })
  }
  return {...b,limb,pad,flower,cloudPine}
}
