// node --experimental-default-type=module qa/archipelago/source-tapes.mjs
// Re-run both recordings from their seeds and check all input and phase boundaries.
// The isolated Voyage uses preview scenarios only and a memory-only test wallet.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Race} from '../../assets/js/free/race.mjs'
import {dice} from '../../assets/js/free/sea.js'
import {sectorLength,zones} from '../../assets/js/free/course.mjs'
import {direct} from '../../assets/js/bonus.js'
import * as log from '../../assets/js/free/run-log.js'

const voyageScript=readFileSync(new URL('../../assets/js/voyage.js',import.meta.url),'utf8')
function record(seed){
 const rand=dice(seed)
 const hz=60
 const entry=()=>({tour:[0],full:[0]})
 const chase=entry(),bonus=entry(),g=new Race(rand)
 const update=(tape,d,i)=>{
   for(const [k,r] of [['tour',3],['full',1]]){
     let list=tape[k]
     if(list.length<=zones.length&&d*r>=sectorLength*list.length)list.push(i)
   }
 }
 let ix=0
 const data=[],part=[]
 const send=d=>{if(!g.input(d))throw Error("bad input");data.push(ix,d)}

 for(;ix<60*960;ix++){
   if(chase.full.length===zones.length+1&&ix>chase.full[zones.length]+3*hz)break
   const e=g.supply
   if(e&&g.canSteer&&e.at-g.time<.65){
      send(e.bad&&e.kind!=='reverse'?-e.side:e.side)

   }
   if(g.energy===100&&!g.boost&&!e&&!g.warning&&!g.resting)send(0)

   if(g.canDodge&&g.left<(g.taps?.106:.22+.19*(.5+.5*Math.sin(g.serial*.71)))){
     const d=g.choice||-g.attack.side||((g.dodges%2)?1:-1)
     send(g.reversed?-d:d)
   }
   g.tick(1/hz)
   if(g.ended)throw Error('chase ended '+g.notice)
   update(chase,g.distance,ix+1)
 }
 Object.assign(chase,{data,seed})

 const storage={setItem(){},getItem(){}},tokens={minimum:10,balance:()=>10000,unlocked:()=>true,token:()=>'review'}
 const v=new Function('SharkCoins','sessionStorage','Math',voyageScript+';return Voyage.create(()=>{})')(tokens,storage,Object.assign(Object.create(Math),{random:dice(723)}))
 const a=['safe','rescue','blast','escape','caught','safe']
 let step=0,born=0,dist=0,prev='',past=false
 for(let i=0;i<60*1200;i++){
    if(bonus.full.length===zones.length+1&&i>bonus.full[zones.length]+3*hz)break
    let {s}=v
    if(s.phase==='ready'&&i-born>=(i<3*hz?2*hz:hz)){
      s.scenario=a[step++%a.length];s.target=s.scenario==='safe'?515:286
      v.action()
    }else if(s.phase===prev&&['lost','won'].includes(s.phase)&&i-born>=1.6*hz)v.action()
    if(s.phase!==prev){
      past=prev==='blast';prev=s.phase;born=i
      part.push([i,prev,s.rate])
    }
    const shot=direct(prev,(i-born)/hz,s.rate,i/hz,past)
    dist+=shot.speed/hz
    update(bonus,dist,i+1)
    v.tick(1000/hz)
 }
 bonus.data=part


 return {chase,bonus,hz}
}
const data=record(log.chase.seed)
assert.equal(data.hz,log.hz)
assert.deepEqual(data.chase,log.chase)
assert.deepEqual(data.bonus,log.bonus)
console.log('Matched inputs and phase boundaries',data.chase.data.length/2,data.bonus.data.length)
