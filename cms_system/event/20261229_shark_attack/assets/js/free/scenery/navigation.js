import {detailedCount,sectorLength,route,focusAt,relativeArc,lapLength} from '../course.mjs?v=sr35'

// The camera points astern. By the time the bow crosses the sector line,
// it must already be possible to see the far bank through the channel.
export const authored=detailedCount
const smooth=(a,b,t)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)}
const views=[[.601,2.7],[0.477,2.7],[0.55,2.7],[0.642,2.43],[0.59,2.63],[0.572,2.7],[0.474,2.71],[0.565,2.71],[0.639,2.7],[0.605,2.7],[0.614,3.039],[0.493,2.39],[0.57,2.49],[0.618,2.73],[0.537,2.67],[0.589,2.67],[0.605,2.63]]
export function cameraPlan(i){return views[i]||views[0]}
export function anchor(distance){
  const d=(distance%lapLength+lapLength)%lapLength
  const i=Math.floor(d/sectorLength),next=(i+1)%route.length
  const toNext=relativeArc(focusAt(next),d)
  const area=toNext<=244?next:i
  const arc=relativeArc(d,focusAt(area))
  const active=area<authored
  const light=active?smooth(-242,-159,arc)*(1-smooth(331,466,arc)):0
  const harbor=active?smooth(-171,-54,arc)*(1-smooth(103,248,arc)):0
  const lens=active?smooth(-191,-61,arc)*(1-smooth(74,231,arc)):0
  return {area,arc,active,light,harbor,lens,next,toNext}
}
