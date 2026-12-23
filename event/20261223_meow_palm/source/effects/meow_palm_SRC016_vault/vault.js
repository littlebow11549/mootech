import {runShow} from './show13.js';
const copy={
 title:['喵紋章收藏','Badge vault','배지 보관함','คลังเหรียญตรา'],
 gold:['金喵紋章','Gold','골드','ทอง'],silver:['銀喵紋章','Silver','실버','เงิน'],bronze:['銅喵紋章','Bronze','브론즈','ทองแดง'],
 pick:['選一枚紋章換成 CREDIT','Trade one badge for CREDIT','배지 한 개를 CREDIT로 교환','แลกเหรียญตรา 1 ชิ้นเป็น CREDIT'],
 prizes:['累積換獎','Set rewards','세트 보상','แลกรางวัล'],
 set:['金、銀、銅各 1 枚為一組','1 set = 1 gold + 1 silver + 1 bronze','금·은·동 각 1개가 한 세트','ทอง เงิน ทองแดง อย่างละ 1 ชิ้น ต่อ 1 ชุด'],
 glove:['拳套鑰匙圈','Glove keyring','글러브 열쇠고리','พวงกุญแจนวม'],belt:['冠軍腰帶','Champion belt','챔피언 벨트','เข็มขัดแชมป์'],
 units:['組','sets','세트','ชุด'],ready:['兌換','Claim','교환','แลก'],owned:['已領取','Claimed','수령 완료','รับแล้ว'],
 demo:['換獎示例，不發放實體獎品','Preview only · No physical prizes','체험용 · 실물 경품은 지급되지 않아요','ตัวอย่างเท่านั้น ไม่มีการส่งของรางวัลจริง'],
 back:['返回','Back','돌아가기','กลับ'],cancel:['取消','Cancel','취소','ยกเลิก'],review:['確認兌換','Confirm trade','교환 확인','ยืนยันการแลก'],
 spent:['兌換後，這些紋章將從收藏中扣除。','These badges will leave your collection.','교환한 배지는 보관함에서 차감됩니다.','เหรียญตราที่ใช้แลกจะถูกหักจากคลัง'],
 ok:['確認','Confirm','확인','ยืนยัน'],done:['收下獎品','Collect','받기','รับรางวัล'],finish:['完成','Done','완료','เสร็จสิ้น'],
 working:['確認中…','Checking…','확인 중…','กำลังตรวจสอบ…'],skip:['跳過動畫','Skip','건너뛰기','ข้าม'],
 received:['已入帳','Added','지급 완료','เพิ่มแล้ว'],win:['獎品已入藏','Prize collected','보상 수령 완료','ได้รับรางวัลแล้ว'],
 used:['紋章已使用或數量不足','Badge used or missing','이미 사용했거나 부족한 배지입니다','เหรียญตราถูกใช้แล้วหรือมีไม่พอ'],
 unsure:['尚未收到結果，請重試同一筆兌換。','No reply yet. Retry the same trade.','응답이 없습니다. 같은 거래를 다시 확인하세요.','ยังไม่ได้รับผล โปรดลองรายการเดิมอีกครั้ง'],
 retry:['重新查核','Retry','재확인','ลองอีกครั้ง'],missing:['組數不足','Not enough','세트 부족','ชุดไม่พอ'],
 empty:['還沒有紋章，抽寶後再回來吧！','Draw a prize to start your collection.','뽑기로 배지를 모아 보세요.','สุ่มรางวัลเพื่อสะสมเหรียญตรา'],
 claim:['紋章合成','Combining badges','배지 합성','รวมเหรียญตรา'],change:['轉換中','Converting','전환 중','กำลังแลก'],
 reduced:['剩餘','Left','남음','เหลือ'],see:['查看收藏','View badges','보관함 보기','ดูคลัง']
};
const tiers=['gold','silver','bronze'];
export function makeVault({images,wallet,cfg,ask,audio,locale,balances,exit}){
  const d=document.createElement('dialog');d.id='vault13';d.setAttribute('aria-labelledby','vtitle');document.body.append(d);
  const txt=k=>copy[k][['zh','en','ko','th'].indexOf(locale())]||copy[k][1];
  const imgs={},ready=Promise.all(Object.entries(images).map(async([k,url])=>{const i=new Image();i.src=url;await i.decode();imgs[k]=i})).then(()=>true,()=>false);
  const img=k=>'<img src="'+images[k]+'" alt="">';
  const button=(id,text,quiet=false,disabled=false)=>`<button id="${id}" class="btn13 ${quiet?'quiet13':''}" ${disabled?'disabled':''}>${text}</button>`;
  const pick=t=>wallet.state.badges.filter(b=>b.tier===t&&b.state==='kept');
  const count=t=>pick(t).length;
  const sets=()=>Math.min(...tiers.map(count));
  const unit=n=>locale()==='en'&&n===1?'set':txt('units');
  const $=id=>d.querySelector('#'+id);
  let selected,mode,callback,skip=null,notice='';
  function render(body,buttons,credit=wallet.state.credit){
    d.dataset.mode=mode;
    d.innerHTML=`<div class="wrap13"><header><h2 id="vtitle">${txt('title')}</h2><span>CREDIT <b id="total13">${String(credit).padStart(2,'0')}</b></span></header>
      ${body}<footer><small>${txt('demo')}</small><div>${buttons}</div></footer></div>`;
    d.scrollTop=0;if(d.open)d.focus({preventScroll:true});
  }
  function home(){
    mode='home';selected=null;
    const n=sets(),s=wallet.state;
    const cards=tiers.map(k=>`<button class="tier13" data-tier="${k}" id="v${k}" ${count(k)?'':'disabled'}>
      ${img(k)}<strong>${txt(k)} × ${count(k)}</strong><b>+${cfg.draw.credit[k]} CREDIT</b></button>`).join('');
    const rewards=Object.entries(cfg.vaultDemo).map(([k,cost])=>{
      const taken=s.claims.includes(k),ok=n>=cost&&!taken,progress=Math.min(n,cost);
      return `<div class="item13">${img(k)}<div><strong>${txt(k)}</strong><small>${taken?cost+' '+unit(cost):progress+' / '+cost+' '+unit(cost)}</small>
        <meter min="0" max="${cost}" value="${taken?cost:progress}"></meter></div>
        ${button('v'+k,taken?txt('owned'):ok?txt('ready'):txt('missing'),!ok,!ok)}</div>`
    }).join('');
    render(`<div class="shelf13">${cards}</div>
      <p class="tip13" role="status">${notice||txt(s.badges.length?'pick':'empty')}</p>
      <section class="rewards13"><h3>${txt('prizes')}</h3><p>${txt('set')}</p>${rewards}</section>`,button('vclose',txt('back')));
    notice='';
  }
  function review(){
    mode='review';const {k,cost,before}=selected;
    const take=cost?tiers:[k];
    render(`<section class="review13"><h3>${txt('review')}</h3>
      <div class="take13">${take.map(a=>`<div>${img(a)}<strong>${txt(a)} × ${cost||1}</strong></div>`).join('')}</div>
      <div class="arrow13">▼</div>
      ${cost?img(k):'<b>+'+cfg.draw.credit[k]+' CREDIT</b>'}
      <strong>${cost?txt(k):before+' → '+(before+cfg.draw.credit[k])}</strong>
      <p>${txt('spent')}</p></section>`,button('vcancel',txt('cancel'),true)+button('vconfirm',txt('ok')));
  }
  function choose(k,id){
    const cost=cfg.vaultDemo[k];
    selected={k,cost,id:id||(!cost&&pick(k)[0]?.id),before:wallet.state.credit};
    review();
  }
  function close(){
    if(['wait','show'].includes(mode))return;
    d.close();callback=null;exit?.();
  }
  async function confirm(){
    if(!['review','error'].includes(mode))return;
    mode='wait';const {k,cost,id,before}=selected;
    render('<section class="review13"><h3 role="status">'+txt('working')+'</h3>'+img(k)+'</section>','',before);
    const r=await (cost?ask('claim',k):ask('redeem',id));
    if(!r.ok){
      const retry=r.reason==='network';mode=retry?'error':'used';
      render('<section class="review13"><h3 role="alert">'+txt(retry?'unsure':'used')+'</h3>'+img(k)+'</section>',
        retry?button('vretry',txt('retry')):button('vend',txt('back')),retry?before:wallet.state.credit);
      if(!retry){balances();callback?.(r)}return;
    }
    balances();callback?.(r);mode='show';
    const value=cost?0:r.after-r.before,heading=cost?txt(k):'+'+value+' CREDIT';
    const caption=cost?txt('win'):txt('received')+' · '+r.before+' → '+r.after;
    render(`<section class="stage13"><canvas id="vfx"></canvas><div id="award13"><b>${heading}</b><p role="status">${txt(cost?'claim':'change')}</p></div></section>`,
      button('vskip',txt('skip'),true),cost?before:r.before);
    const end=()=>{if($('total13'))$('total13').textContent=String(r.after??before).padStart(2,'0')};
    if(await ready){
      await runShow({canvas:$('vfx'),images:imgs,key:k,cost,value,audio,register:f=>skip=f,update:n=>{
        $('total13').textContent=String(before+n).padStart(2,'0');
      }});
    }else $('vfx').outerHTML=img(k);
    mode='done';skip=null;end();$('award13').querySelector('p').textContent=caption;
    $('vskip').outerHTML=button('vend',txt('finish'));$('vend').focus({preventScroll:true});
  }
  function cancel(){if(callback)close();else home()}
  d.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.id==='vskip'){skip?.();return}
    if(mode==='wait'||mode==='show')return;
    audio.unlock();audio.play('tap');
    if(b.id==='vclose')close();
    else if(b.id==='vcancel')cancel();
    else if(b.id==='vend')cancel();
    else if(['vconfirm','vretry'].includes(b.id))confirm();
    else if(mode==='home')choose(b.id.slice(1));
  });
  d.onkeydown=e=>e.stopPropagation();
  d.oncancel=e=>{e.preventDefault();if(mode==='show')skip?.();else if(mode==='home')close();else if(mode!=='error'&&mode!=='wait')cancel()};
  return {open(tier){if(d.open)return;callback=null;home();d.showModal();if(tier){$('v'+tier).classList.add('new13');audio.play('badge',{gain:.54,rate:1.18})}},
    direct(prize,done){if(d.open)return;callback=done;choose(prize.result,prize.badge);d.showModal()},
    get active(){return d.open},label:txt('see')};
}
