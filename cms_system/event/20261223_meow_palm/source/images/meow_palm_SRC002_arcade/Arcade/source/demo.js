const app=document.querySelector('#app'), langs=['zh','en','ko','th']
let code='';let lang='zh',page='home',stage=0,coins=12,credit=0,muted=false,lite=false,busy=false,medal=2,owned=[2,1,1],id=0,round=0,converted=false,claimed=false,prev='home',from='',to='',filter=-1,timeout,notice
const t=(key,count='')=>(dict[lang][key]??key).replace('{count}',count).replace('{points}',count)
const names=()=>['stage.street','stage.gym','stage.forest'].map(x=>t(x))
const medalName=i=>t(['reward.bronze','reward.silver','reward.gold'][i])
const award=(i,w=76)=>'<span class="award" style="--w:'+w+'px;--pos:'+(i%2*100)+'% '+(i>1?100:0)+'%"></span>'
const arena=(i,cl='')=>'<div class="arena '+cl+'" style="--y:'+i*50+'%"></div>'
const icons={home:'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',history:'M3 5v5h5M4 10a9 9 0 1 1 1 8M12 7v6l4 2',inventory:'M2 9h20v4H2zM4 13v8h16v-8M12 9V21M12 9C-1 8 8 -3 12 9C25 8 16 -3 12 9',rules:'M3 4q4 -2 9 1 5 -3 9 -1v15q-4 -2 -9 1 -5 -3 -9 -1zM12 5v15',settings:'M3 6h6m5 0h7M3 12h11m5 0h2M3 18h3m5 0h10M9 4h5v4H9zM14 10h5v4h-5zM6 16h5v4H6z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const button=(act,txt,cl='btn')=>'<button class="'+cl+'" data-a="'+act+'">'+txt+'</button>'
const nav=()=>'<nav>'+['home','history','inventory','rules','settings'].map(k=>button(k,icon(k)+'<span>'+t(k)+'</span>','')).join('')+'</nav>'
const marquee=(title,back='home')=>'<header class="top"><div class="bulbs">'+'<i></i>'.repeat(8)+'</div>'+button(back,icon('left'),'')+'<h1 class="'+(t(title).length>12?'long':'')+'">'+t(title)+'</h1></header>'
const purse=()=>'<div class="bank">'+button('shop','<i class="coin"></i>'+coins+'<span class="plus">+</span>','purse')+'<div class="credit">CREDIT <b>'+String(credit).padStart(2,'0')+'</b></div></div>'
const stats=a=>'<section class="stats">'+a.map(([label,val])=>'<div><b>'+val+'</b><span>'+t(label)+'</span></div>').join('')+'</section>'
const list=a=>'<div class="card list">'+a.map(([k,v])=>'<div class="line"><span>'+t(k)+'</span><b>'+v+'</b></div>').join('')+'</div>'
const panel=(h,content,back)=>marquee(h,back)+'<div class="page">'+content+'</div>'+nav()
const modal=(title,content,actions)=>'<div class="veil"><article><h2>'+t(title)+'</h2>'+content+actions+'</article></div>'
const rows=[
['2026-12-23','20:48',1,52,8,0,2,'kept'],['2026-12-23','19:12',0,44,7,1,1,'redeemed'],['2026-12-22','12:05',2,39,5,2,0,'kept'],['2026-12-20','17:28',0,52,9,1,2,'redeemed'],['2026-12-19','11:20',1,39,3,0,-1,'result.empty'],['2026-12-18','08:42',2,29,6,1,1,'kept']]
const pts=r=>r[3]+10*r[4]-3*r[5]
function historyView(){
 let found=rows.map((r,i)=>[r,i]).filter(([r,i])=>(filter<0||r[2]===filter)&&(!from||r[0]>=from)&&(!to||r[0]<=to)&&('MP-'+(1086-i)).includes(code.toUpperCase()))
 return panel('common.history','<div class="line"><span class="tag">● '+t('sample')+'</span>'+button('clear',t('reset'),'note')+'</div><div class="filters">'+['from','to'].map((k,i)=>'<label><small>'+t(k)+'</small><input type="date" id="'+k+'" value="'+(i?to:from)+'"></label>').join('')+'</div><div class="filters"><select id="filter">'+[t('all'),...names()].map((n,i)=>'<option value="'+(i-1)+'" '+(filter===i-1?'selected':'')+'>'+n+'</option>').join('')+'</select><input id="code" placeholder="'+t('number')+'" maxlength="15">'+button('query',t('query'),'btn prime')+'</div>'+stats([['count',found.length],['best',Math.max(0,...found.map(([r])=>pts(r)))]])+'<div class="stack">'+(from&&to&&from>to?t('dateError'):!found.length?t('common.noData'):found.map(([r,i])=>button('log'+i,arena(r[2])+'<div class="info">'+names()[r[2]]+'<small>'+r[0]+' · '+r[1]+'</small></div><em>'+pts(r)+'</em>'+icon('right'),'row')).join(''))+'</div>')
}
function render(p=page){
 clearTimeout(timeout);page=p;busy=false;document.documentElement.lang=lang==='zh'?'zh-Hant':lang
 let s='',a=names(),r=rows[id],st=a[stage]
 switch(p){
 case 'failed':s=panel('failure','<div class="card center"><h2>'+t('error.loading')+'</h2></div>'+button('stage',t('common.retry'),'btn prime'),'stage');break
 case 'historyFailed':s=panel('common.history','<div class="card center">'+t('error.network')+'</div>'+button('history',t('common.retry'),'btn prime'));break
 case 'pending':s=modal('loading','<p>'+t('error.pending')+'</p>',button('home',t('common.back')));break
 case 'home':
  s='<section class="hero '+(lang==='zh'?'':'alt')+'">'+(lang==='zh'?'':'<div class="cover"><h1>'+t('game.title')+'</h1></div>')+'</section>'+purse()+'<div id="machine">'+button(credit?'stage':'insert','<b>'+t(credit?'stage.choose':'coin')+'</b><span class="hole"></span>','slot')+'<button id="token" aria-label="'+t('coin')+'"></button><small>'+t(credit?'stage.choose':'menu.drag')+'</small></div>'+nav();break
 case 'stage':
  s=marquee('stage.choose')+purse()+'<div class="arena show" style="--y:'+stage*50+'%">'+button('prev','‹','arrow')+button('next','›','arrow next')+'<b>'+st+'</b></div><div class="choices">'+a.map((n,i)=>button('pick'+i,arena(i)+'<b>'+n+'</b>','thumb '+(i===stage?'active':''))).join('')+'</div>'+button('start','<h1>'+t('stage.start')+'</h1><span>1 CREDIT</span>','launch')+nav();break
 case 'history':s=historyView();break
 case 'detail':s=panel('round','<div class="tag">'+t('sample')+' · '+r[0]+' '+r[1]+'</div><div style="height:122px;border-radius:17px;--y:'+r[2]*50+'%" class="arena"></div>'+stats([[a[r[2]],pts(r)],['result.draw',Math.floor(pts(r)/10)]])+list([['number','MP-'+(1086-id)],['wood',r[3]],['gold',r[4]],['mouse',r[5]],['reward',r[6]===-1?t('result.empty'):medalName(r[6])],['status',t(r[7])+(r[7]==='redeemed'?' +'+(r[6]+1)+' CREDIT':'')]])+'','history');break
 case 'shop':s=panel('shop.open','<div class="card center gold"><span class="coin"></span><h2>'+t('menu.coins')+'　'+coins+'</h2><p>'+t('mock')+'</p></div><div class="stack">'+[1,5,10].map(n=>button('pack'+n,'<i class="coin"></i><strong class="info">'+t('shop.offer',n)+'</strong><span>'+t('shop.try')+' ›</span>','row')).join('')+'</div>'+button(prev,t('shop.back')),prev);break
 case 'settings':s=panel('settings','<div class="card stack"><h2>'+t('language')+'</h2>'+langs.map((k,i)=>button('lang'+k,['繁體中文','English','한국어','ไทย'][i],lang===k?'btn prime':'btn')).join('')+'</div>'+button('sound',t('sound')+'　'+t(muted?'off':'on'))+button('lite',t('lite')+'　'+t(lite?'on':'off')));break
 case 'rules':s=panel('common.rules','<div class="card"><h2>'+t('game.title')+'</h2><p>'+t('flow')+'</p><p>'+t('play')+'</p><p>'+t('motion')+'</p></div>'+stats([['wood','+1'],['gold','+10'],['mouse','−3']])+'<div class="card">'+['palm','wave','flurry'].map((v,i)=>'<div class="rule"><i class="icon" style="--pos:'+((1+i)%2*100)+'% '+(i?100:0)+'%"></i><div><strong>'+t('skill.'+v)+'</strong> · '+[20,50,100][i]+' MP<p>'+t(['giant','kick','storm'][i])+'</p></div></div>').join('')+'</div><p class="note">'+t('result.rule')+'</p>');break
 case 'inventory':s=panel('reward.inventory','<p class="note">'+t('later')+'</p><div class="stack">'+[2,1,0].map(i=>button('medal'+i,award(i,78)+'<div class="info">'+medalName(i)+'<small>'+t(['rarity','rare','epic'][i])+' · '+(i+1)+' CREDIT</small></div><em>×'+owned[i]+'</em>'+icon('right'),'row')).join('')+'</div>'+button('prizes',t('reward.exchange')));break
 case 'loading':s=panel('loading','<div class="arena" style="height:225px;border-radius:19px;--y:'+stage*50+'%"></div><h2>'+st+'</h2><div class="bar"></div><small>'+t('mock')+'</small>','stage');break
 case 'battle':case 'pause':case 'time':case 'countdown':
  s='<section class="playfield" style="--battle:var(--play'+stage+')">'+button('pause','Ⅱ','pause')+button('time',t('skip'),'btn skip')+'</section>'
  if(p==='pause')s+=modal('hud.pause','<p>'+st+'</p>',button('battle',t('hud.resume'),'btn prime')+button('home',t('shop.back')))
  if(p==='time')s+=modal('result.end','<div class="total">128</div>',button('result',t('skip'),'btn prime'))
  if(p==='countdown')s+=modal('match','<div class="total" id="count">3</div>',button('battle',t('common.skip')))
  break
 case 'result':s=panel('result','<div class="card center gold"><span class="tag">'+st+' · 60 s</span><div class="total">128</div><span>'+t('hud.score')+'</span></div>'+stats([['wood',48],['gold',8],['mouse',0]])+'<div class="card center"><h2>'+t('result.draws',12-round)+'</h2><p>'+t('result.remainder',8)+'</p><p>'+t('result.rule')+'</p></div>'+(round<12?button('chest',t('result.draw'),'btn prime'):'')+button(credit?'stage':'home',t('result.again')));break
 case 'chest':s=panel('result.draw','<div class="tag">'+t('sample')+' · '+t('result.draws',12-round)+'</div><div class="prize">'+award(3,224)+'</div>'+button('open',t('open'),'btn prime')+button('all',t('result.drawAll')),'result');break
 case 'reveal':s=panel('reward','<span class="tag">'+t('sample')+'</span><div class="prize">'+award(medal,178)+'</div><h2>'+medalName(medal)+'</h2><strong>'+t(['rarity','rare','epic'][medal])+' · '+(medal+1)+' CREDIT</strong><div class="stack">'+button('keep',t('reward.collect'),'btn prime')+button('convert',t('swap'))+'</div>','result');break
 case 'empty':s=panel('reward','<div class="prize" style="filter:grayscale(1)">'+award(3,153)+'</div><h2>'+t('result.empty')+'</h2>'+button('result',t('next'),'btn prime'),'result');break
 case 'all':s=panel('reward','<div class="tag">'+t('sample')+' · '+t('kept')+'</div>'+[2,1,0].map(i=>'<div class="row">'+award(i)+'<div class="info">'+medalName(i)+'</div><em>×'+batch[i]+'</em></div>').join('')+button('inventory',t('reward.inventory'),'btn prime')+button('result',t('next')),'result');break
 }
 app.innerHTML=s
 if(p==='history')app.querySelector('#code').value=code
 if(p==='all'&&!batch.some(Boolean))app.querySelector('.tag').textContent=t('result.empty')
 if(app.querySelector('.playfield')){
  const canvas=document.createElement('canvas');canvas.width=780;canvas.height=1688
  app.querySelector('.playfield').prepend(canvas)
  interfaceLayer(canvas,imgs.dials)(128,8,65,p==='time'?'00:00':'00:37',langs.indexOf(lang))
 }
 document.body.classList.toggle('reduce',lite)
 const token=app.querySelector('#token')
 if(token){
  let y,off
  token.onpointerdown=e=>{if(busy)return;token.setPointerCapture(e.pointerId);y=e.clientY;off=0}
  token.onpointermove=e=>{if(y==null)return;off=(y-e.clientY)/scale;token.style.transform='translateY('+Math.min(12,Math.max(-73,-off))+'px) scaleY(.76)'}
  token.onpointerup=()=>{if(y==null)return;y=null;token.style.transform='';if(Math.abs(off)<6||off>=31)action('insert');else toast(t('menu.cancel'))}
  token.onpointercancel=()=>{token.style.transform='';y=null}
  token.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action('insert')}}
 }
 const big=app.querySelector('.show')
 if(big){let x;big.onpointerdown=e=>{if(e.target.closest('button'))return;big.setPointerCapture(e.pointerId);x=e.clientX};big.onpointerup=e=>{if(x!=null&&Math.abs(x-e.clientX)>18)action(e.clientX<x?'next':'prev');x=null};big.onpointercancel=()=>x=null}
}
let scale,pack=1,batch=[0,0,0],ctx
function fit(){scale=Math.min(innerWidth/390,innerHeight/844);app.style.transform='translate(-50%,-50%) scale('+scale+')'}
function toast(txt){app.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.textContent=txt;app.append(el);clearTimeout(notice);notice=setTimeout(()=>el.remove(),1600)}
function dialog(h,body,yes){app.insertAdjacentHTML('beforeend',modal(h,body,button(yes,t('common.confirm'),'btn prime')+button('cancel',t('common.cancel'))))}
function chime(){if(muted)return;try{ctx??=new AudioContext();[784,1175,1568].forEach((v,i)=>{let osc=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+i*.075;osc.type='sine';osc.frequency.value=v;g.gain.setValueAtTime(.085,at);g.gain.exponentialRampToValueAtTime(.00001,at+.23);osc.connect(g).connect(ctx.destination);osc.start(at);osc.stop(at+.24)})}catch{}}
function action(k){
 if(!k||busy)return
 if(k==='insert'){
  if(!coins){toast(t('menu.empty'));return}
  busy=true;app.querySelector('#token').classList.add('drop')
  timeout=setTimeout(()=>{coins--;credit++;chime();render('stage');toast(t('menu.accepted'))},lite?0:510);return
 }
 if(k==='prev'||k==='next'||k.startsWith('pick')){stage=k.startsWith('pick')?+k.slice(4):(stage+(k==='next'?1:2))%3;render('stage');return}
 if(k==='start'){
  if(credit<1){toast(t('menu.noCredit'));return}
  render('loading')
  timeout=setTimeout(()=>{credit--;round=0;render('countdown');let n=3;function tick(){n--;if(n<=0)render('battle');else{document.querySelector('#count').textContent=n;timeout=setTimeout(tick,650)}}timeout=setTimeout(tick,650)},700);return
 }
 if(k==='shop')prev=page
 if(k.startsWith('lang')){lang=k.slice(4);render();return}
 if(k==='lite'||k==='sound'){if(k==='lite')lite=!lite;else muted=!muted;render();return}
 if(k==='clear'){code=from=to='';filter=-1;render();return}
 if(k==='query'){code=document.querySelector('#code').value.trim();from=document.querySelector('#from').value;to=document.querySelector('#to').value;filter=+document.querySelector('#filter').value;render();return}
 if(k.startsWith('log')){id=+k.slice(3);render('detail');return}
 if(k.startsWith('pack')){pack=+k.slice(4);dialog('buy','<p>'+t('shop.offer',pack)+'</p><p>'+t('mock')+'</p>','buy');return}
 if(k==='buy'){coins+=pack;chime();render(prev);toast(t('done')+' +'+pack);return}
 if(k==='cancel'){app.querySelector('.veil')?.remove();return}
 if(k==='open'){medal=[2,1,0,-1][round%4];round++;claimed=false;chime();render(medal<0?'empty':'reveal');return}
 if(k==='all'){batch=[0,0,0];while(round<12){let n=[2,1,0,-1][round++%4];if(n>=0){owned[n]++;batch[n]++}}chime();render('all');return}
 if(k==='keep'&&!claimed){claimed=true;owned[medal]++;render('result');toast(t('kept'));return}
 if(k.startsWith('medal')||k==='convert'){
  if(page==='inventory'){medal=+k.slice(5);if(!owned[medal]){toast(t('common.noData'));return}}
  dialog('swap',award(medal,100)+'<p>'+medalName(medal)+' → '+(medal+1)+' CREDIT</p><small>'+t('mock')+'</small>','swap');return
 }
 if(k==='swap'){if(page==='inventory'&&owned[medal])owned[medal]--;else if(page==='reveal'&&!claimed)claimed=true;else return;credit+=medal+1;chime();render(page==='inventory'?'inventory':'result');toast(t('redeemed')+' +'+(medal+1)+' CREDIT');return}
 if(k==='prizes'){app.insertAdjacentHTML('beforeend',modal('reward.exchange','<p>'+t('later')+'</p>',button('cancel',t('common.close'))));return}
 if(page==='reveal'&&!claimed){owned[medal]++;claimed=true}
 render(k)
}
app.addEventListener('click',e=>action(e.target.closest('[data-a]')?.dataset.a))
onresize=fit;fit();render()
