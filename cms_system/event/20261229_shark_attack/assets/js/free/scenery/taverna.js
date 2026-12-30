import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr35'

const ochre=0xb2592b,white=0xfff2db,navy=0x11325d,azure=0x1161ab,blue=0x084ea2,wood=0x7e4929
export function seaside(b){
  const {range,pick,group,grid,block,beam,rod,loop,tube,post,orb,lathe,arch,window,flowerPot,lantern,hawser,dinghy,halo}=b
  function chair(x,y,z,a){
    group(x,y,z,a,1,()=>{
      for(let f of sides){
        for(let g of sides)post(.311*f,.0,.31*g,.041,g<0?1.21:.56,wood,M.elm,7)
        beam([.316*f,.231,-.31],[.316*f,.231,.31],.069,.071,wood,M.elm)
        block(0,.873+f*.151,-.316,.666,.13,.089,azure,M.paint)
      }
      block(0,.561,0,.713,.097,.711,0xb67734,M.mat)
    })
  }
  function table(x,y,z,a){
    group(x,y,z,a,1,()=>{
      lathe(0,0,0,[[.331,.0],[.333,.067],[.121,.17],[.076,.847],[.366,.917]],wood,M.elm,11)
      post(0,.874,0,.631,.121,0x995833,M.elm,21)
      loop(.0,.961,.0,.631,.033,white,M.paint,19)
      for(let f of sides){
        post(f*.31,.997,.0,.216,.041,white,M.limewash,13)
        lathe(f*.261,1.041,.1,[[.097,0],[.093,.117],[.073,.163]],0x1285ae,M.enamel,9)
      }
      lathe(0,1.017,0,[[.074,0],[.117,.147],[.04,.241],[.047,.346]],white,M.ceramic,9)
      b.blooms(.0,1.417,.0,.163,b.rose,11)
      for(const k of sides)chair(k*.983,0,0,-k*1.431)
    })
  }
  function taverna(x,y,z,a,s=1){
    group(x,y,z,a,s,()=>{
      block(0,2.671,-2.627,12.731,5.411,5.641,white,M.limewash)
      for(let j=0;j<4;j++){
        const X=(j-1.5)*3.091
        block(X,1.327,.23,1.863,2.613,.111,navy,M.window)
        grid(17,1,(u,v)=>[[X+.933*cos(PI*u)*v,2.611+1.033*sin(PI*u)*v,.287],navy,M.window])
        arch(X,2.611,.33,.921,1.017,.281,.191,azure,19)
        for(const f of [-1,0,1]){
          block(X+f*.99,1.31,.337,f?.143:.076,2.731,.163,blue,M.paint)
          block(X,1.733+f*.851,.327,2.071,.071,.173,azure,M.paint)
        }
      }
      for(let j=0;j<4;j++){
        const X=(j-1.5)*4.131
        post(X,.0,4.23,.121,4.441,azure,M.elm,9)
        post(X,.013,4.23,.194,.443,white,M.paint,9)
        if(j<3){
          table(X+2.071,.016,2.71,.171*sin(j))
          post(X+2.,3.29,3.811,.023,.961,wood,M.elm,7)
          lantern(X+2.,3.147,3.811,.81)
        }
        beam([X,5.827,-.971],[X,4.216,4.59],.153,.123,wood,M.elm)
        flowerPot(X,.0,4.573,.91)
      }
      block(0,4.336,4.244,12.791,.176,.251,navy,M.paint)
      block(0,5.361,-.171,13.031,.213,.413,blue,M.paint)
      for(let j=0;j<26;j++){
        const x=(j-13)*.493,c=j%2===0?blue:white
        grid(6,8,(u,v)=>[[x+u*.493,6.33-1.837*v-.267*sin(v*PI)+.063*sin(u*PI),-.411+5.39*v],c,M.canopy,1,u,v,1])
        grid(7,4,(u,v)=>[[x+u*.493,4.493-v*(.333+.163*sin(PI*u)),4.971+.046*sin(u*PI)],c,M.canopy,.913,u,v,.517])
      }
    })
  }
  function lateen(x,y,z,a,s,dye=[0xfff3dc,0xf7e1bc,0xffeed1]){
    dinghy(x,y,z,a,s,dye)
    group(x,y,z,a,s,()=>{
      post(.0,.317,.33,.067,7.671,wood,M.elm,8,.041)
      rod([-.03,1.307,-2.441],[.0,1.327,.576],.077,ochre,M.elm,9)
      const sheet=(t,u,f)=>{
        const k=t*u
        return [f*(.103+.691*t*sin(u*PI)),7.831-t*6.446+.231*k,.321+f*2.731*t*u]
      }
      for(const f of sides){
        grid(13,17,(t,u)=>[sheet(t,u,f),f>0?0xfffae9:white,M.canopy,.831+.119*u,u,t,.431])
        tube(t=>[...sheet(t,1,f),.024],17,5,0x97602c,M.rope)
        tube(t=>[...sheet(1,t,f),.051],17,5,f<0?blue:0xf4dbbc,M.paint)
        hawser([.0,7.916,.31],[.017,.819,2.796*f],.011,.023,13)
      }
      loop(0,.394,.0,.311,.071,0xeab268,M.straw,17)
      for(const f of sides)tube(t=>[f*(.941*sin(t*PI)**.686+.026),.331+.377*(1-sin(t*PI)**.67),(t-.5)*5.743,.051],33,6,azure,M.paint)
    })
  }
  return {...b,taverna,lateen}
}
