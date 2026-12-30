import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr29'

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
