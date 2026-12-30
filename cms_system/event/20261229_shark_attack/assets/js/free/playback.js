import {hz,chase,bonus} from './run-log.js?v=sr36'
import {Race} from './race.mjs?v=sr36'
import {sectorLength,lapLength} from './course.mjs?v=sr36'
import {dice} from './sea.js?v=sr36'
import {direct} from '../bonus.js?v=sr36'

// A recording of accepted input drives the same fixed-step Race. Seeking
// never writes to a player's wallet, bonus route or high scores.
function driver(){
  let race,run,step,key
  function restart(){
    race=new Race(dice(chase.seed))
    run=Object.create(race)
    step=key=0
  }
  restart()
  return frame=>{
    if(frame<step)restart()
    while(step<frame){
      while(chase.data[key]===step){
        if(!race.input(chase.data[key+1]))throw Error('Input mismatch at '+step)
        key+=2
      }
      race.tick(1/hz)
      if(race.ended)throw Error('Unexpected stop at '+step)
      step++
    }
    return {run,meters:race.distance,shot:null}
  }
}
function voyage(){
  const data=bonus.data
  const run={get sector(){return this.distance/sectorLength},get zone(){return Math.floor(this.sector)}}
  // Keep the original event clock. Only the distance travelled along the
  // coast changes in the quick tour, so the jaw and the flip stay readable.
  let step=0,meters=0,index=0
  function sample(i){
    while(data[index+1]?.[0]<=i)index++
    const [start,phase,rate]=data[index]
    const age=(i-start)/hz
    const value=phase==='run'?Math.floor(rate*Math.exp(age/7.6)):rate
    const shot=direct(phase,age,value,i/hz,data[index-1]?.[1]==='blast')
    return {shot,phase,value}
  }
  return frame=>{
    if(frame<step)step=meters=index=0
    while(step<frame)meters+=sample(step++).shot.speed/hz
    return {run,meters,...sample(frame)}
  }
}
export function playback(isBonus=false,full=false){
  const track=isBonus?bonus:chase,read=isBonus?voyage():driver()
  const zones=track[full?'full':'tour']
  const frames=zones.at(-1)+hz*(isBonus&&!full?2:3)
  const cue=i=>Math.max(0,zones[Math.max(0,Math.min(zones.length-1,i))]/hz-1.4)
  const at=time=>{
    const frame=Math.round(Math.min(frames,Math.max(0,time*hz)))
    const shot=read(frame)
    const distance=shot.meters*(full?1:3)
    shot.run.distance=distance%lapLength
    return {...shot,frame,seconds:frame/hz,distance,done:frame===frames}
  }
  return {duration:frames/hz,frames,zones,cue,at}
}
