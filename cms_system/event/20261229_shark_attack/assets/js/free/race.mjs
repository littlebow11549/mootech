// All times in seconds. The lane is fixed when an attack is scheduled.
export const names={side:'側翼撲咬',front:'正面突襲',dive:'潛水突襲',fake:'假動作',double:'狂暴連咬',wave:'巨浪衝擊',jaw:'深淵巨口'}
export const zones=['陽光島','珊瑚礁','火山灣','暴風海峽','星夜群島']
export const sectorLength=750
export const lapLength=zones.length*sectorLength
export class Race {
  constructor(random=Math.random){this.random=random;this.reset()}
  reset(){
    Object.assign(this,{time:0,distance:0,points:0,energy:0,boost:0,boosts:0,perfect:0,combo:0,bestCombo:0,
      dodges:0,fierceAt:null,streak:0,lastSide:0,choice:0,ended:false,serial:0,notice:'',slow:0,last:null})
    this.schedule()
  }
  get score(){return Math.floor(this.distance)+this.points}
  get lap(){return 1+Math.floor(this.distance/lapLength)}
  get sector(){return this.distance%lapLength/sectorLength}
  get zone(){return Math.floor(this.sector)}
  get fierce(){return this.fierceAt!==null}
  get mood(){return this.fierce?3:this.dodges}
  get left(){return this.attack.at-this.time}
  get protectedHit(){return this.boost>0 && this.boost+1e-8>=this.left}
  get warning(){return this.left<=this.attack.window && !this.ended}
  schedule(chain=false){
    const t=this.time, rnd=this.random
    const period=t<15?3.5:t<30?3:t<60?2.5:t<90?2:1.5+rnd()*.5
    const kinds=['side','front','side']
    if(t>=15)kinds.push('dive','wave')
    if(t>=30)kinds.push('fake','fake')
    if(t>=60)kinds.push('double','jaw','double')
    const type=chain?'double':this.serial===0?'side':kinds[Math.floor(rnd()*kinds.length)]
    const side=type==='front'?0:this.streak>=3&&rnd()<.65?this.lastSide:rnd()<.5?-1:1
    const window=chain?.8:t<15?1.24:t<30?1.08:t<60?.96:t<90?.88:.8
    this.attack={type,side,at:t+(chain?1.38:period),window,chain,id:++this.serial,
      bonus:this.serial%5===0 && type==='front'?(rnd()<.5?-1:1):0}
    this.choice=0
  }
  input(dir){
    if(this.ended||this.protectedHit)return false
    if(!dir){
      if(this.energy<100)return false
      this.boost=3;this.energy=0;this.boosts++;this.choice=0
      return true
    }
    if(!this.warning||this.choice||Math.abs(dir)!==1)return false
    this.choice=dir;this.early=this.left
    return true
  }
  tick(dt){
    if(this.ended)return
    // Never skip a hit or over-credit boost when an update spans a boundary.
    while(dt>1e-8 && !this.ended){
      const step=Math.min(dt,this.left,this.boost||Infinity)
      this.distance+=step*25*(this.boost>0?2:1)
      this.time+=step;dt-=step
      if(this.left<1e-8)this.resolve()
      this.boost=this.boost-step>1e-8?this.boost-step:0
    }
  }
  resolve(){
    const a=this.attack,d=this.choice,protectedNow=this.boost>0
    this.last={...a,d,protectedNow}
    if(!protectedNow && (!d||d===a.side)){
      this.ended=true;this.notice=!d?'沒來得及閃躲':(d<0?'左':'右')+'側被巨鯊咬中'
      return
    }
    if(protectedNow)this.notice='BOOST  無敵穿越'
    else {
      const perfect=this.early<=.15, great=this.early<=.35
      const gain=perfect?200:great?150:100
      if(perfect){this.perfect++;this.slow=.25}
      this.dodges++;this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo)
      if(this.dodges===3)this.fierceAt=this.time
      this.streak=d===this.lastSide?this.streak+1:1;this.lastSide=d
      this.points+=gain
      const bonus=a.bonus===d?25:0
      this.energy=Math.min(100,this.energy+(perfect?35:20)+(this.combo%3?0:15)+bonus)
      this.notice=(perfect?'PERFECT':great?'GREAT':'GOOD')+' +'+gain+(bonus?'  ⚡+25':'')
    }
    this.schedule(a.type==='double'&&!a.chain)
  }
}
