import {lapLength,sectorLength} from './course.mjs?v=sr29'
import {attacks,items,events,bad,hazards,restSeconds,nextFrom,planAttack} from './challenge.mjs?v=sr16'
export {zones,lapLength,sectorLength} from './course.mjs?v=sr29'
export {names,items,events} from './challenge.mjs?v=sr16'

const eps=1e-8
export class Race {
  constructor(random=Math.random){this.random=random;this.reset()}
  reset(){
    Object.assign(this,{time:0,distance:0,points:0,coins:0,energy:0,boostUntil:0,boosts:0,perfect:0,combo:0,bestCombo:0,
      dodges:0,fierceAt:null,streak:0,lastSide:0,choice:0,ended:false,serial:0,notice:'',slow:0,last:null,
      stamina:100,restUntil:0,rests:0,introduced:0,moveBag:[],itemBag:[],eventBag:[],encounters:0,encounter:null,
      lastPickup:null,steer:null,collected:0,cleared:0,shield:0,magnet:0,hourglass:0,inverted:0,boostStart:-9,
      taps:0,early:0,nextSupply:1})
    this.schedule()
  }
  get score(){return Math.floor(this.distance)+this.points}
  get lap(){return 1+Math.floor(this.distance/lapLength)}
  get sector(){return this.distance%lapLength/sectorLength}
  get zone(){return Math.floor(this.sector)}
  get rest(){return Math.max(0,this.restUntil-this.time)}
  get resting(){return this.rest>eps}
  get fierce(){return !this.resting&&this.fierceAt!==null}
  get mood(){return this.resting?(this.rest>1.4?4:5):this.fierce?3:Math.min(2,this.dodges)}
  get left(){return this.attack.at-this.time}
  get warning(){return this.left<=this.attack.window+eps&&!this.resting&&!this.ended}
  get boost(){return Math.max(0,this.boostUntil-this.time)}
  get protectedHit(){return this.boost>0&&this.boostUntil+eps>=this.attack.at}
  get supply(){
    const e=this.encounter
    return e&&this.time>=e.from&&!this.ended?e:null
  }
  get canSteer(){
    return !!this.supply&&!this.encounter.lane&&this.encounter.at-this.time>=.14
  }
  get canDodge(){return this.warning&&!this.protectedHit&&this.taps<this.attack.taps}
  get reversed(){return this.inverted>0&&this.warning&&!this.protectedHit}
  heading(key){return this.reversed?-key:key}
  schedule(chain=false){
    this.attack=planAttack(this,chain)
    this.choice=this.taps=0
    if(chain||this.serial<=this.nextSupply)return
    const n=++this.encounters
    const isEvent=n%3===2
    const bag=isEvent?this.eventBag:this.itemBag
    const pool=isEvent?events:items
    // Make the first encounter a harmless fuel can; the next seven are drawn
    // without replacement before a fresh set becomes available.
    if(n===1){
      const first=nextFrom(bag,pool,this.random)
      if(first!=='fuel')bag[bag.indexOf('fuel')]=first
    }
    const kind=n===1?'fuel':nextFrom(bag,pool,this.random,this.lastPickup?.kind)
    const side=this.random()<.5?-1:1
    const from=this.time+.62,at=from+(this.resting?2.48:1.7)
    this.encounter={id:n,kind,isEvent,side,from,at,lane:0,bad:bad(kind)}
    this.attack.at=Math.max(this.attack.at,at+.64+this.attack.window)
    this.nextSupply=this.serial+(n%4===0?2:1)
  }
  sprint(){
    this.boostStart=this.time;this.boostUntil=this.time+3;this.boosts++
    this.choice=this.taps=0
  }
  input(dir){
    if(this.ended||![-1,0,1].includes(dir))return false
    if(!dir){
      if(this.energy<100||this.boost>eps)return false
      this.sprint();this.energy=0
      return true
    }
    if(this.canSteer){
      this.encounter.lane=dir
      this.steer={lane:dir,at:this.time,until:this.encounter.at}
      return true
    }
    if(!this.canDodge)return false
    const d=this.heading(dir)
    if(this.choice&&this.choice!==d)return false
    this.choice=d;this.early=this.left;this.taps++
    return true
  }
  exhaust(){
    this.stamina=0;this.restUntil=this.time+restSeconds;this.rests++
    this.fierceAt=null;this.streak=0
  }
  collect(){
    const e=this.encounter
    this.encounter=null
    const auto=!e.bad&&!e.isEvent&&this.magnet>0&&e.lane!==e.side
    const contact=e.lane===e.side||auto
    const shielded=this.boost>0
    const result=this.lastPickup={...e,contact,auto,gain:0}
    if(auto)this.magnet--
    if(hazards.has(e.kind)){
      if(e.lane===-e.side||shielded){
        this.points+=150;result.gain=150;result.cleared=true;this.cleared++
      }else{this.energy=Math.max(0,this.energy-20);result.penalty=true}
      return
    }
    if(!contact)return
    if(e.isEvent){
      this.cleared++
      this.points+=result.gain=e.kind==='meteor'?400:200
      this.energy=Math.min(100,this.energy+(e.kind==='shoal'?30:15))
      return
    }
    this.collected++
    switch(e.kind){
      case 'turbo':this.sprint();break
      case 'fuel':this.energy=Math.min(100,this.energy+50);break
      case 'shield':this.shield=1;break
      case 'magnet':this.magnet=2;break
      case 'clock':
        if(!this.hourglass){this.attack.at+=.5;this.attack.window+=.5}
        this.hourglass=2
        break
      case 'treasure':this.points+=500;this.coins+=20;result.coins=20;result.gain=500;break
      case 'bait':
        this.exhaust()
        this.attack.at=this.restUntil+this.attack.window+.6
        break
      case 'reverse':this.inverted=2;break
    }
  }
  tick(dt){
    if(!Number.isFinite(dt)||dt<=0||this.ended)return
    // Integrate to each boundary so the same inputs resolve identically at
    // 30 or 120 Hz. A pickup is never checked twice on a delayed frame.
    while(dt>eps&&!this.ended){
      const next=this.encounter?.at??Infinity
      const end=Math.min(this.time+dt,this.attack.at,next,this.boost>eps?this.boostUntil:Infinity)
      const step=end-this.time
      this.distance+=step*25*(this.boost>eps?2:1)
      if(this.resting)this.stamina=Math.min(100,100*(1-Math.max(0,this.restUntil-end)/restSeconds))
      this.time=end;dt-=step
      if(next<=this.time+eps)this.collect()
      if(this.left<eps)this.resolve()
    }
  }
  resolve(){
    const a=this.attack,d=this.choice,protectedNow=this.boostUntil+eps>=this.time
    const outcome=this.last={...a,d,protectedNow}
    const incomplete=this.taps<a.taps
    const fail=!d||d===a.side||incomplete
    if(this.inverted>0)this.inverted--
    if(this.hourglass>0)this.hourglass--
    if(protectedNow)this.notice='invincible'
    else if(fail&&this.shield){
      this.shield=0;outcome.blocked=true;this.notice='blocked';this.combo=0
    }else if(fail){
      this.ended=true
      this.notice=!d?'tooLate':incomplete?'needTwo':d<0?'caughtL':'caughtR'
      return
    }else{
      const perfect=this.early<=.15+eps,great=this.early<=.35+eps
      const gain=perfect?200:great?150:100
      if(perfect){this.perfect++;this.slow=.25}
      this.dodges++;this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo)
      if(this.dodges>=3&&this.fierceAt===null&&this.stamina<82)this.fierceAt=this.time
      this.streak=d===this.lastSide?this.streak+1:1;this.lastSide=d
      this.points+=gain;this.coins+=10;outcome.coins=10
      const bonus=a.bonus===d?25:0
      this.energy=Math.min(100,this.energy+(perfect?35:20)+(this.combo%3?0:15)+bonus)
      this.notice=perfect?'perfectHit':great?'greatHit':'goodHit'
      Object.assign(outcome,{gain,extra:bonus})
    }
    this.stamina=Math.max(0,this.stamina-a.cost)
    const chain=!!attacks[a.type].follow&&!a.chain
    if(!chain&&!this.stamina)this.exhaust()
    this.schedule(chain)
  }
}
