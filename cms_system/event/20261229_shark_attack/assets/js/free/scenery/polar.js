import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const midnight=0x121c2a,beak=0xfe7b1c
export function penguins(b){
  const {orb,tube,group,grid,rod}=b
  function bird(x,y,z,h,yaw,tilt,pitch){
    group(x,y,z,yaw,h,()=>{
      const core=[[.069,.032,-.036],[.139,.082,-.019],[.173,.177,-.018],
        [.194,.293,0],[.171,.511,.063],[.127,.622,.091],[.097,.711,.148],[.047,.741,.161]]
      grid(23,core.length-1,(u,v,i,j)=>{
        const [r,Y,Z]=core[j],a=u*tau
        return [[r*cos(a),Y,Z+1.11*r*sin(a)],midnight,M.paint]
      },true)
      grid(19,core.length-2,(u,v,i,j)=>{
        const [r,Y,Z]=core[j],a=.432+1.06*v+u*(PI-.864-2.12*v)
        return [[1.048*r*cos(a),Y,Z+.011+r*1.13*sin(a)],v>.77?0xffbc4c:0xfcfdeb,M.paint]
      })
      for(let s of sides){
        orb(s*.086,.036,.051,.061,.032,.127,beak,M.paint,9,5)
        tube(t=>[s*(.127+.184*t*tilt),.562-.374*t,.08-.22*t,.021+.026*sin(PI*t),.012+.067*sin(PI*t)],9,7,midnight,M.paint)
      }
      group(0,.736,.147,0,1,()=>{
        orb(0,0,0,.129,.128,.126,midnight,M.paint,16,9)
        for(let s of sides){
          orb(.107*s,-.031,-.018,.024,.061,.062,0xfeb41d,M.paint,8,6)
          orb(.076*s,.022,.09,.02,.026,.023,0xf9f0dc,M.paint,8,5)
          orb(.077*s,.021,.101,.018,.019,.019,0x141722,M.ceramic,8,5)
        }
        rod([0,.031,.087],[0,.01,.281],.044,beak,M.paint,9,.003)
        rod([0,.031,.089],[0,.026,.277],.031,midnight,M.paint,9,.008)
      },pitch)
      rod([0,.141,-.12],[0,.016,-.247],.069,midnight,M.paint,9,.007)
    })
  }
  for(const [x,z,h,yaw,t,pitch] of [[-13.21,.089,1.11,.84,1.27,-.26],[-12.67,-.19,.917,1.31,.86,.17],
    [-12.11,-.686,1.74,1.07,.97,-.14],[-11.36,-1.12,1.07,1.47,1.46,.13]]){
    bird(x+.49,2.414,z,h,yaw,t,pitch)
  }
}

export function sealColony(b){
  const {orb,tube,group,grid,rod}=b
  function seal(x,y,z,size,yaw,upright,coat){
    group(x,y,z,yaw,size,()=>{
      const B=upright?.59:.0
      const line=[[.016,.17,-1.14],[.206,.166,-.88],[.326,.243,-.49],[.381,.319,-.27],
        [.347,.339,-.016],[.296,.409+B*.31,.208],[.227,.497+B*.69,.367-B*.47],[.211,.641+B,.491-B*.54]]
      grid(29,35,(u,v)=>{
        const j=min(line.length-2,Math.floor(v*7))
        const [r,h,Z]=lerp(line[j],line[j+1],v*7-j),a=tau*u
        return [[r*cos(a),max(.014,h+.94*r*sin(a)),Z-(B+.074)*r*sin(a)],coat,M.pelt,.79+.29*v]
      },true)
      for(const s of sides){
        tube(t=>[s*(.207+.284*t),.277-.241*t,-.031+.421*t,.116-.087*t,.069+.03*t],
          14,8,0x695853,M.pelt)
        for(let i=0;i<4;i++){
          tube(t=>[s*(.41+.057*i+.137*t),.069-.047*t,.269+.217*t-.033*i,.026],
            5,6,0x655456,M.pelt)
        }
        tube(t=>[s*(.06+.23*t),.141+.07*t,-.96-.41*t,.162*sin(PI*t),.041],
          12,7,0x57413e,M.pelt)
      }
      group(0,.659+B,.451-B*.54,upright?-.71:-.461,1,()=>{
        orb(0,.036,.021,.264,.244,.24,coat,M.pelt,18,13)
        for(const s of sides){
          orb(.114*s,.081,.209,.04,.047,.044,0x0e1018,M.ceramic,9,6)
          orb(.124*s,.097,.241,.012,.014,.011,0xfffff0,M.light,7,4)
          orb(.059*s,-.009,.277,.084,.061,.071,0xe5bc88,M.pelt,13,7)
          for(let i=0;i<4;i++){
            rod([s*.126,-.031+.014*i,.29],[s*(.267+.018*i),.041-.031*i,.422],.0053,0xf4e8d7,M.paint,4,.002)
          }
        }
        orb(0,.049,.317,.051,.037,.037,0x191319,M.ceramic)
        orb(0,-.084,.239,.083,.061,.049,0x44241e,M.ceramic)
        orb(0,-.119,.261,.054,.018,.028,0xb45a48,M.paint)
      },-.246)
    })
  }
  seal(-14.11,2.021,-5.91,1.613,1.16,false,0xa7866a)
  seal(-14.17,2.37,-8.49,1.461,.961,true,0x9b816b)
}
export function tailCarving(b,x,y,z,s){
  const {orb,group,tube,grid,lathe,loop}=b
  const wood=0xaa6e3f,iron=0x225460
  group(x,y,z,.391,s,()=>{
    lathe(0,0,0,[[1.71,0],[1.54,1.71],[1.086,3.6],[.87,4.14],[.47,5.16],[.36,6.11]],wood,M.wood,17)
    for(const c of sides){
      const feather=t=>ease([0,4.51,0],[.69*c,6.06,0],[1.86*c,5.16,0],[2.51*c,6.81,0],t)
      tube(t=>[...feather(t),.481*(1-t)+.59*sin(PI*t),.37*(1-t)+.28*sin(PI*t)],21,11,wood,M.wood)
      for(let k=0;k<3;k++)tube(t=>{
        const [X,Y,Z]=feather(t)
        return [X,Y+(k-1)*(.13+.29*sin(t*PI)),Z+.34*(1-t)+.29*sin(PI*t),.051]
      },23,6,0x5d3423,M.wood)
    }
    for(const k of [0,1])tube(t=>{
      const a=t*PI*3.41,r=t*.741
      return [k*.84-.41+r*cos(a),1.63+k*.275+r*sin(a),1.441-r*.114,.094]
    },57,6,iron,M.paint)
    for(const k of [1.11,2.78,3.13,3.47]){
      loop(0,k,0,1.67-.147*k,.104,iron,M.paint)
      loop(0,k+.127,0,1.67-.147*k,.041,0xc28f56,M.brass)
    }
  })
}
