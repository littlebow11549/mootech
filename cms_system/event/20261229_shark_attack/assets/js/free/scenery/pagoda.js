import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr33'

const red=0xc82712,lacquer=0xa92514,gold=0xe2a436,indigo=0x143656,sand=0xd6c4ad
export function pagoda(b){
  const {block,group,lathe,post,orb,loop,beam,rod,roof,bracket,ranma,rails,halo,lamp}=b
  function pagodaTier(i,y,w,h){
    const low=i===0,r=w*.5,k=low?.57:.531,size=w/12.11
    block(0,y+h*.47,0,w*k,h*.976,w*k,red,M.lacquer)
    if(!low){
      block(0,y+.231,0,w*.664,.489,w*.664,lacquer,M.lacquer)
      block(0,y+.431,0,w*.666,.071,w*.666,gold,M.brass)
    }
    const r0=r*.637
    for(let j=0;j<4;j++){
      const front=j===0||j===3
      group(0,y,0,j*PI*.5,1,()=>{
        const Z=r*.644
        block(0,h-.321,Z,2.24*Z,.441,.31,lacquer,M.lacquer)
        block(0,h-.167,Z+.131,2.29*Z,.076,.19,gold,M.brass)
        if(front){
          for(const j of [-1,0,1]){
            const c=low&&j===0?0xffb344:j===0?0xdc8743:0xf1c9a0
            ranma(j*w*.165,h*.519,r*k+.023,w*.128,h*(low?.633:.477),c,0)
          }
          const L=low?5:3
          for(let j=0;j<L;j++){
            const x=mix(-Z,Z,j/(L-1))
            post(x,0,Z,.171*size,h,red,M.lacquer,8,.164*size)
            bracket(x,h-.71,Z,.637*size)
            post(x,.167,Z,.194*size,.191,gold,M.brass)
          }
          if(low)for(const s of sides){
            lamp(s*Z*.733,h-.936,Z,.187,.421)
            halo(s*.31*w,h-.91,Z,.626,.701,0xff9d46,.297)
          }
          if(!low){
            block(0,.853,Z+.134,w*.726,.137,.13,red,M.lacquer)
            times(13,j=>block(w*.693*(j/12-.5),.641,Z+.156,.071,.431,.086,lacquer,M.lacquer))
          }
        }
      })
    }
    roof(0,y+h,0,w,w,1.82*size,i===0||i===4?1:0,.024,indigo)
    if(low)for(const j of [-1,0,1,2]){
      group(0,y,0,j*PI*.5,1,()=>{
        block(0,-.17,r0,r*1.6,.33,.23,sand,M.footing)
        for(const s of sides)rails([.96*s,0,r0+.21],[s*r0,0,r0+.21],3,.81,sand,sand)
      })
    }
  }
  function pinnacle(y){
    const c=0xf1ac32
    post(0,y,0,.131,3.71,gold,M.brass,9)
    lathe(0,y,0,[[1,0],[.824,.211],[.731,.384],[.471,.413],[.419,.531]],indigo,M.kawara)
    times(7,i=>{
      const w=.891-.064*i
      const Y=y+.49+.377*i
      loop(0,Y,0,w,.081,c,M.brass,19)
      for(let j=0;j<4;j++)rod([0,Y-.156,0],[w*cos(j*PI*.5),Y,w*sin(j*PI*.5)],.026,c,M.brass,4)
    })
    lathe(0,y+2.91,0,[[.111,0],[.294,.166],[.217,.334],[.071,.473],[.217,.63],[0,.873]],c,M.brass)
    orb(0,y+3.97,0,.369,.373,.369,gold,M.brass,11,7)
    post(0,y+4.17,0,.143,.47,c,M.brass,6,.013)
    halo(.21,y+4.11,.317,1.346,1.37,0xffc941,.38)
  }
  return (x,y,z,s,a)=>{
    group(x,y,z,a,s,()=>{
      for(let i=0;i<4;i++){
        const w=12.14-i*.71
        block(0,i*.263-.889,0,w,.39,w,sand,M.footing)
      }
      let floor=0
      for(let i=0;i<5;i++){
        const h=i===0?3.43:2.26
        pagodaTier(i,floor,13.24-.71*i,h)
        floor+=h+.39
      }
      pinnacle(floor+1.083)
    })
  }
}
