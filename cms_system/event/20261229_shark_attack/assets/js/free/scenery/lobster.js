import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr30'

const cedar=[0x7b431f,0x965325,0xa35923,0x693116,0x7f3816],cream=0xffe3aa
export function fishing(b){
  const {grid,tube,rod,orb,beam,block,loop,post,pick,group,range,hawser}=b
  function dinghy(x,y,z,a,s,dye=cedar){
    group(x,y,z,a,s,()=>{
      function side(t,h,k){
        const line=sin(t*PI)**.669
        const r=(.46+.54*h**.81)*line
        const Y=-.388+.984*h+.329*(1-line)
        return [k*(r+.031),Y,5.76*(t-.5)]
      }
      for(let k of sides){
        for(let j=0;j<6;j++){
          const wood=pick(dye)
          grid(32,3,(u,t)=>[side(u,(t+j)/6,k),wood,M.wood,.76+.39*t])
          tube(t=>[...side(t,(j+.98)/6,k),j===5?.081:.026],27,5,j===5?cream:0x442218,M.wood)
        }
        for(let j=1;j<11;j++){
          tube(t=>{
            const [X,Y,Z]=side(j/11,t,k)
            return [X*.956,Y,Z,.044]
          },6,5,0x884a22,M.wood)
        }
      }
      for(let j=1;j<=3;j++){
        const [w,,z]=side(j/4,.77,1)
        block(0,.364,z,1.92*w,.111,.391,pick(cedar),M.wood)
      }
      block(0,.091,0,1.22,.081,3.77,pick(cedar),M.wood)
      for(let k of sides){
        const X=.673*k,a=[X,.61,-1.29],b=[-.746*k,.493,1.93]
        rod(a,b,.048,cream,M.wood,6)
        beam(b,[-.91*k,.57,2.49],.161,.063,0x854520,M.wood,[0,1,0])
      }
      for(let i=0;i<7;i++)loop(0,.44+i*.077,.07,.341,.049,cream,M.rope,19)
      loop(0,.687,2.861,.139,.036,0x734636,M.brass,13,0)
    })
  }
  function trap(x,y,z,angle,s){
    group(x,y,z,angle,s,()=>{
      const path=(u,v)=>{
        const a=u*PI
        return [1.144*cos(a),1.047*sin(a),v*2.461-1.217]
      }
      for(let i=0;i<=14;i++){
        const edge=i%7===0
        tube(u=>[...path(u,i/14),edge?.066:.022],16,5,edge?0xc0763e:0x8d6435,M.rope)
        rod(path(i/14,0),path(i/14,1),.026,0xe3b86a,M.rope,4)
      }
      block(0,.04,0,2.38,.131,2.51,0x965429,M.wood)
      for(let i=0;i<=8;i++){
        const a=i*PI/8
        rod(path(i/8,1),[.56*cos(a),.546+.361*sin(a),.49],.033,0x387a6f,M.rope,5)
      }
      loop(0,.53,.47,.51,.039,0x698478,M.rope,14,0,.71)
      for(let i=0;i<7;i++)orb(range(-.54,.58),range(.21,.49),range(-.67,.74),
        .31,.211,.189,i%2?0x136061:0x184653,M.fabric,7,4)
    })
  }
  function chandlery(x,y,z){
    group(x,y,z,-.346,1,()=>{
      const roof=(u,v)=>{
        const a=PI*u
        return [2.31*cos(a),1.43+2.24*sin(a),5.31*(v-.5)]
      }
      for(const k of sides){
        const Z=k*2.36
        grid(24,7,(u,v)=>[[2.31*cos(u*PI)*v,1.43+2.24*sin(u*PI)*v,Z],0x884422,M.wood])
        block(0,.721,Z,4.51,1.51,.261,0x963e1d,M.wood)
        block(k*2.23,.721,0,.217,1.46,4.8,0x793a1d,M.wood)
        tube(u=>[...roof(u,.5+k*.5),.121],24,6,0xb46834,M.wood)
        for(const y of [.071,.431,.84,1.17,1.47])rod([k*2.27,y,2.42],[k*2.27,y,-2.44],.14,0x864123,M.wood)
      }
      for(let j=0;j<25;j++){
        const c=j%2?0x593e32:0x3e3330
        grid(2,1,(u,v)=>[roof((u+j)/25,v),c,M.wood,.76+.21*u])
      }
      grid(29,13,(u,v)=>{
        const [X,Y,Z]=roof(.046+.908*u,v)
        return [[X*1.047,Y+.1,Z],0xffffff,M.snow]
      })
      for(let j=0;j<4;j++)tube(u=>[...roof(u,j/3),.061],31,5,0x322d2d,M.metal)
      for(let j=0;j<26;j++){
        const p=roof(j/26,1)
        b.icicle(...p,.056,range(.16,.66))
      }
      b.windowBay(0,.467,2.571,1.87,2.31)
      b.stovepipe(.233,3.16,-.8,.863)
      for(let j=0;j<4;j++){
        for(let i=0;i<6-j;i++){
          const X=1.81+.387*(i+j*.5),Y=.19+.346*j
          rod([X,Y,.31],[X,Y,2.29],.191,pick(cedar),M.wood,9)
          rod([X,Y,2.29],[X,Y,2.37],.181,0xe19a53,M.wood,9,.171,true)
          orb(X,Y,2.391,.112,.127,.018,0x9a4c28,M.wood,7,5)
        }
      }
    })
  }
  return {...b,trap,dinghy,chandlery}
}
