// Local art preview. All money-like operations use the existing simulated wallet.
export function store11({cfg,wallet,ask,balances,locale,collection,images,preview}){
  const labels={
    title:['遊戲幣商城','Coin shop','코인 상점','ร้านเหรียญ'],
    coins:['遊戲幣','Coins','코인','เหรียญ'],
    demo:['測試交易，不會扣款','Test only · No charge','테스트 전용 · 결제 없음','ทดลองเท่านั้น ไม่มีค่าใช้จ่าย'],
    select:['選擇數量','Choose a pack','수량 선택','เลือกจำนวน'],
    empty:['遊戲幣不足，投幣需要 1 枚。','You need 1 coin to play.','게임을 시작하려면 코인 1개가 필요해요.','ต้องใช้ 1 เหรียญเพื่อเล่น'],
    hint:['投入 1 枚遊戲幣可獲得 1 CREDIT。','Insert 1 coin for 1 CREDIT.','코인 1개를 넣으면 1 CREDIT을 받아요.','หยอด 1 เหรียญเพื่อรับ 1 CREDIT'],
    review:['確認購幣','Review purchase','구매 확인','ยืนยันการซื้อ'],
    balance:['遊戲幣餘額','Coin balance','코인 잔액','เหรียญคงเหลือ'],
    buy:['確認購買','Confirm','구매 확정','ยืนยัน'],
    wait:['正在確認交易…','Processing…','처리 중…','กำลังตรวจสอบ…'],
    cancel:['取消','Cancel','취소','ยกเลิก'],
    canceled:['已取消，餘額不變。','Canceled. Balance unchanged.','취소되었습니다. 잔액은 그대로입니다.','ยกเลิกแล้ว ยอดคงเหลือเท่าเดิม'],
    ok:['遊戲幣已入帳','Coins added','코인 지급 완료','ได้รับเหรียญแล้ว'],
    error:['尚未收到交易結果','No reply yet','응답 대기 중','ยังไม่ได้รับผล'],
    check:['重試會查核同一筆交易，不會重複入帳。','Retry checks the same purchase. Coins are only added once.','같은 거래를 재확인합니다. 코인은 한 번만 지급됩니다.','ลองอีกครั้งเพื่อตรวจสอบรายการเดิม จะได้รับเหรียญเพียงครั้งเดียว'],
    fail:['購買失敗，請重新選擇。','Purchase failed. Choose a pack again.','구매 실패. 다시 선택해 주세요.','ซื้อไม่สำเร็จ โปรดเลือกอีกครั้ง'],
    retry:['重試','Retry','다시 시도','ลองอีกครั้ง'],
    more:['回商城','Shop','상점으로','กลับร้าน'],
    close:['返回','Back','돌아가기','กลับ'],
    badges:['喵紋章收藏','My badges','배지 보관함','เหรียญตราของฉัน']
  };
  const t=k=>labels[k][['zh','en','ko','th'].indexOf(locale())]||labels[k][1];
  const d=document.createElement('dialog');d.id='store11';d.setAttribute('aria-labelledby','shopName11');document.body.append(d);
  let choice,mode='list',pending=null,notice='';
  const $=s=>d.querySelector(s);
  function close(){
    if(mode==='wait')return;
    d.close();
  }
  function render(){
    d.dataset.state=mode;
    const count=p=>[p.coins+' 枚',p.coins+(p.coins===1?' coin':' coins'),p.coins+'개',p.coins+' เหรียญ'][['zh','en','ko','th'].indexOf(locale())];
    const card=p=>'<img alt="" src="'+images[p.id]+'">';
    const action=(key,kind='')=>'<button type="button" class="'+kind+'" data-do="'+key+'">'+t(key)+'</button>';
    const state=wallet.state, shown=pending?pending.before:state.coins;
    const main=mode==='list'?`
      <p class="tip11" role="status" ${notice==="fail"?"data-failed":""}>${notice?t(notice):t(shown?'hint':'empty')}</p>
      <h3>${t('select')}</h3>
      <div class="offers11">${cfg.wallet.packs.map(p=>`<button type="button" data-pack="${p.id}">${card(p)}<strong>${count(p)}</strong></button>`).join('')}</div>
      ${collection?action('badges','collection11'):''}`:`
      <div class="receipt11" role="status">
        <h3>${t(mode)}</h3>${card(choice)}
        <strong>${mode==="error"?"":"+ "}${count(choice)}</strong>
        ${mode==='error'?'<p>'+t('check')+'</p>':'<p>'+t('balance')+'</p><b>'+before+' → '+(mode==='ok'?after:before+choice.coins)+'</b>'}
      </div>`;
    const buttons={list:action('close','primary11'),review:action('cancel')+action('buy','primary11'),wait:'',error:action('close')+action('retry','primary11'),ok:action('more')+action('close','primary11')};
    d.innerHTML=`<div class="shopWrap11">
      <header><h2 id="shopName11">${t('title')}</h2></header>
      <div class="wallet11"><span><img src="${images.coin}" alt="">${t('coins')} <b>${shown}</b></span><span>CREDIT <b>${String(state.credit).padStart(2,'0')}</b></span></div>
      <div class="body11">${main}</div>
      <footer><small>${t('demo')}</small><div>${buttons[mode]}</div></footer></div>`;
    d.scrollTop=0;
    if(d.open)d.focus({preventScroll:true});
  }
  let before=0,after=0;
  async function buy(){
    if(!['review','error'].includes(mode))return;
    pending={choice,before};mode='wait';render();
    const r=await ask('buy',choice.id);
    if(r.ok){before=r.before;after=r.after;pending=null;mode='ok';balances();}
    else if(r.reason==='network'){mode='error';}
    else{pending=null;notice='fail';mode='list';balances();}
    render();
  }
  d.onclick=e=>{
    const b=e.target.closest('button');if(!b||mode==='wait')return;
    if(b.dataset.pack&&mode==='list'){
      choice=cfg.wallet.packs.find(p=>p.id===b.dataset.pack);
      before=wallet.state.coins;mode='review';notice='';render();return;
    }
    switch(b.dataset.do){
      case 'badges':close();collection();break;
      case 'close':close();break;
      case 'more':case 'cancel':notice=mode==='review'?'canceled':'';mode='list';render();break;
      case 'buy':case 'retry':buy();break;
    }
  };
  d.onkeydown=e=>e.stopPropagation();
  d.oncancel=e=>{e.preventDefault();if(mode==='review')$('[data-do=cancel]').click();else close();};
  function open(){
    notice='';mode=pending?'error':'list';render();d.showModal();
  }
  if(preview)d.onclose=preview;
  return open;
}
