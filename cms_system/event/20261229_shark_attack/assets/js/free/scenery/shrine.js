import {M,PI,tau,sin,cos,sqrt,min,max,abs,pow,mix,smooth,exp,atan2,clamp,times,sides,color,scale,lerp,ease,norm,cross,sub} from './mesh.js?v=sr36'

import {torii} from './torii.js?v=sr36'
import {halls} from './eaves.js?v=sr36'
import {sanctuary} from './sanctuary.js?v=sr36'
import {gardenCourt} from './garden.js?v=sr36'
import {niwaki} from './niwaki.js?v=sr36'
import {escarpment} from './glacial.js?v=sr36'

export function shrineInlet(raw){
  const b=sanctuary(halls(gardenCourt(niwaki(escarpment(raw)))))
  const {group,range,pick,cloudPine,limb,pad,crane,toro,rockery,steps,hall,moonBridge,wash,froth,gull}=b
  group(2.48,0,-43,0,1,torii(b),0,0,(p,i)=>{p[i+1]*=.974})
  // Stone steps run from a tidal shelf towards the two black pines.
  for(const [x,z,h,w,d] of [
    [-9.63,4.47,2.27,1.81,1.383],[-11.83,2.46,2.43,1.41,1.64],
    [-12.36,-1.29,3.66,2.17,1.81],[-15.61,-4.41,4.26,2.21,2.91],[-16.29,-7.11,5.24,2.49,3.27],
    [-20.91,-10.23,7.37,3.46,4.81],[-21.33,-18.71,7.84,5.47,4.61],
    [-24.67,-26.74,8.91,5.61,6.37],[-16.71,-20.33,3.861,2.54,4.77],
    [-19.37,-28.41,2.13,2.71,4.81],[-10.82,-9.47,.42,1.14,1.77],
    [-12.21,-12.61,1.26,1.61,1.16],[-14.91,-19.67,3.31,2.12,2.13],
    [-15.91,-16.71,5.11,1.61,1.87]
  ])rockery(x,z,h,w,d)
  steps(-10.59,-.23,-6.31,.72,24,3.61,.304,.707)
  toro(-12.91,3.63,-1.93,.744,.397)
  toro(-15.21,5.11,-15.41,.644,.27)
  crane(-9.13,2.37,4.06,.681,-.179)
  cloudPine(-19.71,4.51,-5.07,.989,.301,2)
  cloudPine(-22.37,6.67,-14.97,.671,.041,1)
  cloudPine(-25.31,4.33,-27.71,.611,-.431,0)
  crane(-16.04,10.61,-14.93,.731,.13,true)
  crane(-15.11,10.57,-14.87,.711,.291,true)
  wash(t=>[-7.71-3.74*t+.654*sin(t*12.71),5.11-31.61*t],118,2.11,.289)
  froth(-8.51,.14,4.57,1.41,.497,.96,101)
  froth(-10.91,.247,-8.37,2.73,.614,2.61,131)

  // A shrine gallery on timber piles. The moon bridge connects the rear
  // steps to a maple wood, independently visible behind the outer veranda.
  hall(27.51,2.71,-14.73,.944,-1.571,2)
  moonBridge(32.61,4.19,-43.11,.944,21.37,2.866,-.227)
  for(const [x,z,h,w,d] of [[34.31,-18.19,9.24,4.51,6.71],[25.23,-24.37,4.74,4.61,6.74],
    [23.31,-27.41,2.41,2.81,4.71],[36.14,-36.11,4.79,4.61,4.71],
    [23.24,-46.81,3.49,3.13,5.41],[32.11,-54.1,4.71,4.14,6.91],[39.71,-48.11,10.61,7.81,6.37],
    [26.31,-62.11,12.86,5.61,9.73],[42.13,-61.71,17.13,8.87,9.81]])rockery(x,z,h,w,d)
  wash(t=>[16.31+4.81*t,-21.61-33.1*t],121,2.71,.431)
  for(const s of sides){
    for(let i=0;i<24;i++){
      const t=i/23
      const X=s*(21.41+39.41*t+(s===1?12:1)),Z=-73.61+42.91*t
      const h=6.37+12.41*t+3.61*sin(t*6.73)
      rockery(X,Z,h,5.86,6.11,-1.61,0)
      for(let j=0;j<3;j++)pad(X+range(-3,3),h+range(-1.41,1.71),Z+range(-1.41,2.13),
        range(2.46,5.19),range(1.43,3.31),2.81,i%9>6?'maple':'pine',0)
    }
  }
  for(const [x,y,z,s] of [[-19.81,4.41,-8.91,1.61],[-24.47,5.01,-18.41,1.36],
    [27.11,4.61,-28.13,1.76],[31.37,7.41,-31.12,3.11],[30.31,6.71,-55.31,2.94],
    [27.91,9.11,-58.31,3.86],[41.41,12.23,-41.71,3.86]]){
    const sign=x<0?1:-1
    for(let j=0;j<5;j++){
      const a=j*2.41,dx=cos(a)*s,dz=sin(a)*s,h=s*(1.61+.44*cos(3.21*j))
      limb([[x,y-.79,z,.47],[x+.341*sign,y+.27*h,z+.47,.27],[x+dx*.571,y+h*.791,z+dz,.179],[x+dx,y+h,z+dz,.071]],0)
      pad(x+dx,y+h,z+dz,s*.986,s*.441,s*.873,'maple',1)
    }
  }
  cloudPine(33.83,10.11,-55.11,1.14,2.87,1)
  gull(25.91,17.19,-27.41,1.37,.615,.36)
  // Stairs and islets to either side of the distant channel.
  for(const f of sides){
    for(let j=0;j<12;j++){
      const t=j/11
      const z=-122.14+30.31*t,x=f*(f<0?12.71+21.51*t:12.04+18.31*t)
      const h=1.73+4.91*t+1.71*sin(t*9.81+f)
      rockery(x,z,h,2.93,4.11,-1.47,0)
      pad(x,h,z,2.17,1.31,2.11,'pine',0)
    }
  }
  for(const f of sides){
    for(let i=0;i<19;i++){
      const t=i/18
      const X=f*(f<0?22+2.81*t:22+19.11*t)
      const Z=-80.23+29.17*t
      const h=1.61+3.91*t+1.61*cos(t*14.31)
      rockery(X,Z,h,2.17,4.71,-1,0)
      pad(X,h,Z,1.91,1.086,1.77,'pine',0)
    }
  }
  for(let j=0;j<12;j++){
    const t=j/12
    const x=-9.13-2.17*t+.71*cos(j*2.41),z=4.71-9.1*t
    rockery(x,z,.617+.381*sin(t*11.67),.671,.679,-.81,0)
    b.blades(x,.68,z,.51,.39,7,[0x997331,0x9c8d2d,0xa89725])
    rockery(21.81+1.31*cos(j*7.41),-24.71-13.41*t,1.271+.82*sin(t*11.67),1.321,2.64,-1,0)
  }
  wash(t=>[19.41+1.41*cos(t*7.41),-.61-34.1*t],91,1.46,.401)
}
