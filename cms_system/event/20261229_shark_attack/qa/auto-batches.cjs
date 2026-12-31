const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../assets/js/voyage.js'),'utf8');
function fixture(points=10000,stored=null){
  let debit=0,credit=0,j=0;
  const mem={value:stored&&JSON.stringify(stored),getItem(){return this.value},setItem(k,v){this.value=v}};
  const context=vm.createContext({sessionStorage:mem,SharkCoins:{minimum:10,balance:()=>points,unlocked:()=>true,token:()=>String(++j),spend(r,cb){if(points<r.stake)return cb(false);points-=r.stake;debit++;cb(true,points)},settle(r,a,cb){points+=a;credit++;cb(true,points)}}});
  vm.runInContext('Math.random=()=>0;'+code+';globalThis.V=Voyage',context);
  return {v:context.V.create(()=>{}),counts:Array.from(context.V.batchCounts),stats:()=>({debit,credit,points})};
}
function round(v){v.tick(3000);v.tick(850);v.tick(1000);assert.equal(v.s.phase,'won')}
for(const n of [20,50,100,1000]){
  const x=fixture(),v=x.v;assert.deepEqual(x.counts,[20,50,100,1000]);assert.equal(v.s.count,20);
  v.s.count=n;v.s.target=110;v.s.auto=true;v.action();
  for(let i=0;i<n;i++){round(v);assert.equal(v.s.remaining,n-i-1);if(i<n-1){v.tick(1350);v.tick(4000);assert.equal(v.s.phase,'countdown')}}
  v.tick(999999);assert.equal(x.stats().debit,n);assert.equal(x.stats().credit,n);assert.equal(v.s.phase,'won');console.log('PASS exact',n,'simulated rounds');
}
const x=fixture();x.v.s.auto=true;x.v.s.count=1000;x.v.s.target=110;x.v.action();x.v.tick(3000);x.v.tick(850);x.v.stop();x.v.tick(1000);x.v.tick(100000);assert.equal(x.stats().debit,1);assert.equal(x.v.s.remaining,0);console.log('PASS stop after current round');
const y=fixture(10);y.v.s.auto=true;y.v.s.count=1000;y.v.s.target=200;y.v.action();y.v.tick(3000);y.v.tick(850);y.v.tick(1000);assert.equal(y.v.s.phase,'lost');assert.equal(y.v.s.remaining,0);assert.equal(y.stats().debit,1);console.log('PASS insufficient balance');
const old=fixture();old.v.s.count=5;old.v.s.auto=true;let migrated=fixture(10000,old.v.s);assert.equal(migrated.v.s.count,20);old.v.s.phase='between';old.v.s.remaining=4;migrated=fixture(10000,old.v.s);assert.equal(migrated.v.s.count,5);assert.equal(migrated.v.s.remaining,4);console.log('PASS legacy active series kept; idle selection migrates');
