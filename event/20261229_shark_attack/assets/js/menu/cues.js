// Runtime counterpart of SRC014. Keep the original eight-second greeting.
const {sin,cos,PI,exp}=Math
export const loop=8
export const pop=4.4
export function ease(a,b,x){
  const y=Math.max(0,Math.min(1,(x-a)/(b-a)))
  return y*y*(3-2*y)
}
// Metres, degrees and seconds. Every motion is periodic or comes to rest
// before the end of the cycle; the last display frame precedes the first.
export function performanceAt(seconds){
  const t=seconds%loop, phase=t*PI*2/loop
  const hold=(a,b,c,d)=>ease(a,b,t)*ease(d,c,t)
  const bell=(at,d)=>exp(-(((t-at)/d)**2))
  const beat=3*phase, bob=sin(beat-.24)
  const wave=hold(.19,.81,1.32,1.95)
  const wink=hold(.63,.743,.968,1.142)
  const tap=bell(.79,.22)+.86*bell(1.32,.18)
  const notice=hold(2.25,2.76,3.56,4.19)
  const tilt=hold(2.54,3.17,3.5,4.36)
  const track=hold(2.72,3.39,3.8,4.35)
  const close=hold(3.66,4.21,4.443,4.69)
  const pinch=hold(pop+.01,pop+.086,pop+.197,pop+.327)
  const rise=bell(4.99,.249), dip=bell(4.64,.144)
  const laugh=hold(4.66,4.948,5.2,5.71)
  const rebound=bell(5.445,.14), second=bell(5.741,.161)
  const water=rise-.71*rebound+.54*second
  // After the second bounce he means business for one beat. Pull back,
  // lock the pupils, spread both fins, snap forward, then blink it off.
  const focus=hold(5.44,5.96,7.12,7.59)
  const fury=hold(5.65,6.03,7.07,7.48)
  const coil=bell(6.14,.215), strike=bell(6.54,.19), settle=bell(6.965,.157)
  const thrust=strike-.45*settle
  const brace=focus*10+20*bell(6.34,.184)-13*bell(6.615,.16)
  const blink=Math.max(hold(2.008,2.087,2.14,2.264),hold(7.31,7.47,7.54,7.746),pinch,
    hold(4.797,4.929,5.24,5.394))
  const pulse=sin(beat-.9)
  const x=.112*sin(phase*2+.11) + .086*wave - .073*tilt - .158*laugh + .06*focus
  const y=.483 + .119*bob -.041*sin(6*phase+.5) +.063*tap
    -.152*close-.266*dip+.394*water-.2*coil+.045*thrust+.06*focus
  const z=.224*sin(beat-.91)+.36*wave-.09*notice+.45*close-.57*dip+.20*rise-.62*coil+.59*thrust+.19*focus
  const yaw=1.62+1.93*sin(phase*2-.31)-4.21*wave + 7.05*notice - 2.5*close - 5.8*laugh - 1.1*focus - 2.3*coil + 1.76*thrust
  const roll=-1.33+2.3*cos(phase*2+.7)-8.66*wave-7.9*tilt + 4.89*close+7.6*laugh+1.32*water+2.1*focus-1.55*thrust
  const nod=-.29+.9*pulse + .5*wave-3.63*track+2.42*close+3.88*dip-3.2*rise+1.23*rebound+2.1*focus+2.2*coil-3.71*thrust
  const jaw=-3.35+1.94*sin(beat+.1)+1.16*tap -4.6*notice-4.84*close
    +2.3*track-2.7*dip+8.57*rise+4.52*second-2.1*rebound-6.9*coil+8.2*strike-4.6*settle
  const flap=3.5*sin(beat-1.03) - 3.4*bob
  const left=7+flap+31.4*tap+6*wave+5*notice-4*close + 25.2*water+11.3*laugh + 7*dip+brace
  const right=6.5+4.2*cos(beat+.3)-4.4*tap-1.2*wave+9.2*tilt+3.5*close+32.4*water+8.3*laugh+brace
  const eyes=[
    .008*sin(beat)-.024*wave+.122*hold(2.29,2.48,3.12,3.99)-.02*close-.047*laugh,
    -.021+.01*bob-.059*hold(2.32,2.47,2.51,2.89)+.113*track+.015*wave-.017*close-.085*focus,
    Math.max(blink,wink),blink,notice+.64*pinch+.33*close,1.32*close,focus,fury
  ]
  return {t,phase,x,y,z,yaw,nod,roll,jaw,left,right,wave,tap,track,tilt,close,laugh,eyes,water,focus,fury,strike}
}
