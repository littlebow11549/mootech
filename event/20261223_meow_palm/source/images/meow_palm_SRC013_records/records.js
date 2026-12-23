// Read-only, synthetic records. No wallet, persistence or network.
(() => {
  const lang=document.documentElement.lang.slice(0,2);
  const ix=Math.max(0,['zh','en','ko','th'].indexOf(lang));
  const strings={
    entry:['紀錄','History','기록','ประวัติ'],title:['遊戲紀錄','Match history','게임 기록','ประวัติการเล่น'],
    demo:['示例資料','Sample data','예시 데이터','ข้อมูลตัวอย่าง'], best:['區間最高分','Best score','최고 점수','คะแนนสูงสุด'],
    all:['全部場景','All stages','전체','ทุกด่าน'],street:['美式街頭','Street','스트리트','สตรีต'],gym:['練武場','Gym','체육관','โรงฝึก'],forest:['森林','Forest','숲','ป่า'],
    from:['開始日期','From','시작일','ตั้งแต่'], to:['結束日期','To','종료일','ถึง'],clear:['重設','Reset','초기화','รีเซ็ต'],
    list:['對戰列表','Matches','경기 목록','รายการเล่น'], number:['局號','Match ID','경기 번호','รหัสเกม'],score:['分數','Score','점수','คะแนน'],
    draws:['獲得抽數','Draws earned','획득한 뽑기','สิทธิ์สุ่มที่ได้'],carry:['前局餘分','Previous carry','이전 이월 점수','คะแนนยกมา'],next:['留給下一局','Points carried over','다음 이월 점수','คะแนนยกไป'],
    rewards:['抽寶結果','Draw results','뽑기 결과','ผลการสุ่ม'],kept:['已收藏','Collected','보관 중','เก็บแล้ว'],used:['已兌換','Redeemed','교환 완료','แลกแล้ว'],
    gold:['金喵紋章','Gold badge','황금 배지','เหรียญตราทอง'],silver:['銀喵紋章','Silver badge','은 배지','เหรียญตราเงิน'],bronze:['銅喵紋章','Bronze badge','동 배지','เหรียญตราทองแดง'],
    empty:['空箱','Empty chest','빈 상자','หีบว่าง'],none:['這個範圍沒有紀錄','No matches found','검색 결과가 없습니다','ไม่พบประวัติ'],invalid:['結束日期須在開始日期當天或之後','End date must be on or after start date','종료일은 시작일보다 빠를 수 없습니다','วันที่สิ้นสุดต้องไม่ก่อนวันเริ่มต้น'],
    back:['返回列表','Back to list','목록으로','กลับไปที่รายการ'],exit:['回機台','Cabinet','메인으로','กลับหน้าหลัก']
  };
  const t=k=>strings[k][ix];
  const rows=[
    ['1223-06','23','21:48','forest',168,4,'gold','used'],
    ['1223-05','23','20:17','street',134,0,'silver','kept'],
    ['1222-04','22','19:52','gym',120,0,'bronze','used'],
    ['1222-03','22','18:22','forest',94,6,'silver','used'],
    ['1221-02','21','15:20','street',86,0,'bronze','kept'],
    ['1220-01','20','14:35','gym',50,0,null,null]
  ].map(([id,d,time,stage,score,prev,tier,state])=>({id,date:'2026-12-'+d,time,stage,score,prev,tier,state,draws:Math.floor((score+prev)/10)}));
  const root=document.createElement('dialog');
  root.id='mp-history';root.setAttribute('aria-labelledby','historyTitle');
  root.innerHTML=`<header><small>${t('demo')}</small><h2 id="historyTitle">${t('title')}</h2><div id="best10"></div></header>
  <form><select aria-label="${t('all')}">${['all','street','gym','forest'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select>
  <input placeholder="${t('number')}" aria-label="${t('number')}"><button type="reset">${t('clear')}</button>
  <div><input type="date" aria-label="${t('from')}"><span>–</span><input type="date" aria-label="${t('to')}"></div></form>
  <section aria-live="polite"></section><footer><button></button></footer>`;
  document.body.append(root);
  const form=root.querySelector('form'),[stage,id,,from,to]=form.elements;
  from.defaultValue=rows[rows.length-1].date;to.defaultValue=rows[0].date;
  const list=root.querySelector('section'),best=root.querySelector('#best10'),back=root.querySelector('footer button');
  const img=k=>`<img alt="" src="${images10[k]}">`;
  function showList(){
    form.hidden=false;back.hidden=document.body.hasAttribute("data-preview");back.textContent=t('exit');back.onclick=()=>root.close();
    const invalid=from.value&&to.value&&from.value>to.value;
    const set=rows.filter(r=>(stage.value==='all'||r.stage===stage.value)&&r.id.includes(id.value.trim().replace(/^#/,''))&&(!from.value||r.date>=from.value)&&(!to.value||r.date<=to.value));
    best.textContent=set.length?t('best')+'  '+Math.max(...set.map(r=>r.score)):'';
    list.innerHTML=set.length?`<h3>${t('list')} · ${set.length}</h3>`:`<p>${t(invalid?'invalid':'none')}</p>`;
    for(const r of set){
      const b=document.createElement('button');b.className='match10';
      b.innerHTML=`${img(r.stage)}<span><strong>${t(r.stage)}</strong><small>${r.date.slice(5)}　${r.time}</small><small>#${r.id}</small></span><span><b>${r.score}</b><small>${t('score')}</small></span>${img(r.tier||'empty')}<i>›</i>`;
      b.onclick=()=>detail(r,b);list.append(b);
    }
    list.scrollTop=0;
  }
  function detail(r,button){
    const scroll=list.scrollTop,index=[...list.querySelectorAll("button")].indexOf(button);form.hidden=true;back.hidden=false;best.textContent='#'+r.id;
    const credit={gold:3,silver:2,bronze:1}[r.tier];
    list.innerHTML=`<div class="scene10">${img(r.stage)}<strong>${t(r.stage)}<small>${r.date} · ${r.time}</small></strong><b>${r.score}</b></div>
      <dl>${[['carry',r.prev],['score',r.score],['draws',r.draws],['next',(r.prev+r.score)%10]].map(([k,n])=>`<div><dt>${t(k)}</dt><dd>${n}</dd></div>`).join('')}</dl>
      <h3>${t('rewards')}</h3>
      ${r.tier?`<div class="prize10">${img(r.tier)}<strong>${t(r.tier)}<small>${t(r.state)}</small></strong><b>${r.state==='used'?'+'+credit+' CREDIT':'× 1'}</b></div>`:''}
      <div class="prize10">${img('empty')}<strong>${t('empty')}</strong><b>× ${r.draws-Number(!!r.tier)}</b></div>`;
    list.scrollTop=0;back.textContent=t('back');back.focus({preventScroll:true});
    back.onclick=()=>{showList();list.scrollTop=scroll;list.querySelectorAll('button')[index]?.focus({preventScroll:true});};
  }
  form.oninput=showList;form.onsubmit=e=>e.preventDefault();form.onreset=()=>queueMicrotask(showList);
  root.oncancel=e=>{if(form.hidden){e.preventDefault();back.click();}};
  root.onkeydown=e=>e.stopPropagation();
  const entry=document.createElement('button');entry.id='history10';entry.textContent=t('entry');
  document.querySelector('#coinScreen .mp-wallet').append(entry);
  entry.onclick=()=>{showList();root.showModal();};
  if(document.body.hasAttribute("data-preview")){root.oncancel=e=>{e.preventDefault();if(form.hidden)back.click();};entry.click();}
})();
