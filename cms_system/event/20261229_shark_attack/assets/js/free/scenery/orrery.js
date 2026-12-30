import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

// Armillary sphere on the outer balcony. The bands are deep, bevelled
// hoops with raised zodiac glyphs. Nested circular orbits share a centre.
export function armillary(b,x,y,z,R){
  const {range,pick,random,grid,group,tube,rod,lathe,loop,orb,block,beam,post,quad,add,face,hawser,
    boulder,reefs,cliff,rimStone,crown,garden,blades,blooms,tree,wharf,palm,waterfall,froth,wash,rose,lime}=b
  const {halo}=b
  const brass=0xeea54f,pale=0xffda92,old=0x966037,arabic=0x655045
  group(x,y,z,0,R/10,()=>{
    const band=(azimuth,tilt,roll,r,wide)=>{
      group(0,0,0,azimuth,1,()=>{
        const width=wide?1.94:.34
        const cuts=[[-.5,-.148],[-.57,-.066],[-.57,.05],[-.49,.151],[.44,.151],[.57,.094],[.56,-.11],[.46,-.15],[-.5,-.148]]
        grid(134,cuts.length-1,(u,v,i,j)=>{
          const [w,z]=cuts[j],a=u*tau
          return [[(r+width*w)*cos(a),(r+width*w)*sin(a),z],j===3||j===4?0x76503a:pale,M.orbit,1]
        },true)
        for(const s of sides){
          loop(0,0,.139,r+width*.52*s,wide?.084:.047,pale,M.orbit,121,0)
          if(wide)loop(0,0,-.118,r+width*.52*s,.084,brass,M.orbit,121,0)
        }
        if(!wide)return
        times(126,i=>{
          const a=tau*i/126
          const on=(r,Z)=>[r*cos(a),r*sin(a),Z]
          rod(on(r-.91,.167),on(r-(i%7?.76:.49),.172),.041,brass,M.orbit,4)
          if(i%7)return
          orb(...on(r,.17),.161,.161,.111,pale,M.orbit,6,4)
        })
        // Shapes cut into each band rather than a text or image texture.
        times(18,j=>{
          const a=(j+.5)*tau/18
          group(r*cos(a),r*sin(a),.194,0,1,()=>{
            const stroke=(P,Q)=>rod([...P,0],[...Q,0],.071,pale,M.orbit,5)
            if(j%3===0){
              for(const s of sides)tube(t=>[s*(.641-.33*sin(PI*t)),t*1.16-.58,0,.066],11,5,pale,M.orbit)
              stroke([-.63,0],[.63,0])
            }else if(j%3===1){
              stroke([-.71,-.57],[.78,.53]);stroke([-.61,.31],[.36,-.31])
              stroke([.78,.53],[.17,.52]);stroke([.78,.53],[.74,.04])
            }else{
              for(const s of sides)tube(t=>[s*(.197+.49*cos(t*4.63+2.85)),.091+.441*sin(t*4.63+2.85),0,.066],17,5,pale,M.orbit)
              stroke([0,-.58],[0,.14])
            }
          },0,a-PI*.5)
        })
      },tilt,roll)
    }
    // Store the true shaft for each rotating part. The housing, mounting
    // arm and the luminous star do not rotate with the brass assembly.
    const axle=speed=>(p,i,a,d,k)=>{
      if(d[k+3]!==M.orbit)return
      a[i]=p[i]*R/10;a[i+1]=speed;a[i+2]=p[i+2]*R/10
    }
    group(0,0,0,0,1,()=>{
    band(-.38,1.717,.01,13.21,true)
    band(.816,.932,.061,10.81,true)
    band(.21,-.79,.071,7.81,false)
    },0,0,axle(.051))
    for(const [A,B,r,a,s] of [[-.57,1.23,9.41,.14,.914],[.71,1.08,8.36,1.61,.784],[-.41,1.38,6.79,4.72,.931],[.31,1.44,5.36,3.57,.571]]){
      group(0,0,0,A,1,()=>{
        loop(0,0,0,r,.081,pale,M.orbit,93,0)
        const X=r*cos(a),Y=r*sin(a)
        orb(X,Y,0,s,s,s,brass,M.orbit,22,11)
        for(const sign of [-1,0,1])loop(X,Y+sign*.32*s,0,sign?.949*s:s,.061,sign?old:pale,M.orbit,24)
      },B,.38,axle(.17+(9.66-r)*.083))
    }
    for(const mul of [1,.51])group(0,0,0,0,mul,()=>{
      times(8,j=>{
        const a=tau*j/8
        const P=(r,d,f)=>[r*cos(a+d),r*sin(a+d),f]
        const n=add(...P(.31,0,1.1),0xfffaf4,M.light)
        add(...P(1.61,-PI/8,.23),0xf6b962,M.orbit)
        add(...P(j%2?2.91:4.28,0,.05),0xffe8b2,M.light)
        add(...P(1.61,PI/8,.23),0xfcf9ff,M.orbit)
        face(n,n+1,n+2);face(n,n+2,n+3)
        for(const s of sides)rod(P(1.61,PI/8*s,.25),P(j%2?2.91:4.28,0,.05),.079,pale,M.orbit,5)
      })
    },0,mul===1?0:PI/8)
    orb(0,0,.42,1.43,1.43,1.47,0xfff9ca,M.light,24,16)
    halo(0,0,2.1,6.74,6.74,0xfa7b3d,.39)
    halo(0,0,2.8,4.46,4.21,0xf59de2,.47)
    grid(2,2,(u,v)=>[[(u-.5)*20,(v-.5)*20,2.09],0xfff7cb,M.twinkle,1,u,v,.45])
    post(0,-6.17,0,.27,5.14,brass,M.orbit,10,.196)
    for(const h of [-6.11,-5.71,-5.36,-4.88])loop(0,h,0,.43,.157,pale,M.orbit)
    orb(0,-6.31,0,1.69,.64,1.67,brass,M.orbit,22,9)
    // Bronze mounting arm and braces continue through the tower wall.
    for(const u of [-.51,.51])rod([.67,-6.41,u],[13.26,-6.41,u-3.28],.39,brass,M.orbit,12,.61)
    rod([1.43,-6.66,.14],[15.29,-9.46,-3.64],.316,old,M.orbit,12)
    for(let j=0;j<6;j++){
      const a=[9.64+j*.47,-6.42,-2.67-j*.096]
      rod(a,[a[0]+.144,a[1],a[2]-.036],1.04,brass,M.orbit,22,1.04)
    }
  })
}
