const coin='<i class="coin">◆</i>';
const logo='<img class="logo" src="'+window.EVENT_CONFIG.images.logo+'"  alt="巨鯊狂襲">';
function panel(id){
 const title=S[id][0];
 const tabs=['16','17','18'].map(k=>'<i class="'+(id===k?'sel':'')+'">'+S[k][0]+'</i>').join('');
 let content='';
 if(id==='18')content='<div class="lesson chase"></div><h4>01　設定倍率與投入積分</h4>選好目標，按下「開始逃生」。<h4>02　觀察快艇與巨鯊</h4>倍率隨航行上升，巨鯊可能隨時追上。<h4>03　達標自動兌現</h4>達標前被追上，將失去本局投入。';
 if(id==='17')content='<h4>近期航程</h4><p>局號　　　　　　　　　停止倍率</p>'+['2.45','1.19','5.84','12.62','1.36','1.45'].map((v,i)=>'<div class="item"><span>#638798'+(6-i)+'</span><b>'+v+'×　›</b></div>').join('');
 if(['16','19'].includes(id))content='<h4>第 6387986 局</h4>'+['伺服器種子','玩家種子','隨機次數'].map((v,i)=>'<p>'+v+'</p><div class="item">'+['a170c05…e4d3','ocean447','18'][i]+'<span>複製</span></div>').join('')+(id==='19'?'<h4>停止倍率　2.45×</h4><div class="cta">帶入驗證</div>':'<div class="cta">驗證結果</div><p>驗證資料為範例</p>');
 return '<div class="veil"><div class="sheet"><div class="sheetname">'+title+' <span>×</span></div>'+(id==='19'?'':'<div class="tabs">'+tabs+'</div>')+content+'</div></div>';
}
function frame(id){
 const [title,img,status,val]=S[id], extra=['16','17','18','19'].includes(id), pc=id==='20-PC';
 if(id==='00')return '<div class="phone cover chase">'+logo+'<div class="tagline">油門到底，甩開巨鯊！</div><div class="loading"><div></div>快艇整備中　76%</div></div>';
 const auto=['14','15','20-A'].includes(id),active=['02','14','05','20-PC'].includes(id),wait=['21-M','20-A','21-F','09'].includes(id),ok=['07','15'].includes(id),fail=['08','04'].includes(id);
 const verb=id==='04'?'正在結算':ok||fail?(auto?'下一局　04':'下一局'):active?'立即兌現':id==='03'||id==='06'?'事件進行中':wait?'處理中':auto?'自動開始':'開始逃生';
 const money=ok?'10,100':fail||active||['03','06'].includes(id)?'9,900':'10,000';
 const result=ok?'＋100 積分':fail?'−100 積分':id==='14'?'剩餘 4 局':id==='10'?'FREE  ·  試玩積分':'';
 let modal='';
 if(wait){
 const copy={'09':['連線中斷','正在同步第 6387986 局','重新連線'],'21-F':['尚未收到確認','請先查詢本局，避免重複送出','查詢狀態'],'20-A':['自動上鏈中','第 1 / 5 局　等待確認','停止後續航程'],'21-M':['手動上鏈中','本局已送出，請稍候','等待確認']}[id];
 modal='<div class="veil"><div class="sheet alert"><div class="ring"></div><h3>'+copy[0]+'</h3><p>'+copy[1]+'</p><div class="cta">'+copy[2]+'</div></div></div>';
 }
 const pos=val.includes('×')?Number.parseFloat(val):1;
 return '<div data-shot="'+id+'" class="phone '+(pc?'pc':id==='08'?'finished':'')+'"><div class="scene '+img+'"><div class="sTop">'+logo+'<div>'+coin+money+'</div><i>?</i><i class="menu"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 3H15M1 8H15M1 13H15" stroke="currentColor" stroke-width="2.5"/></svg></i></div><div class="score '+(fail?'lost':'')+'"><span>'+status+'</span>'+(result?'<b>'+result+'</b>':'')+'<strong>'+val.replace('×','<i>×</i>')+'</strong>'+'</div><div class="track"><div style="width:'+Math.round(100*Math.min(1,Math.max(.03,pos-1)))+'%"></div><p>1.00× <b>目標 2.00×</b></p></div></div>'+
 '<div class="hud"><div class="rates"><i><svg viewBox="0 0 20 20" width="17" height="17"><path d="M3 9A7 7 0 1 1 5 15M3 4V9H8M10 6V10L13 12" fill="none" stroke="currentColor" stroke-width="2"/></svg></i><span>2.45×</span><span>1.19×</span><span>5.84×</span><span>12.62×</span><span>1.36×</span></div>'+
 '<div class="fields"><div class="tabs"><i class="'+(!auto?'sel':'')+'">手動</i><i class="'+(auto?'sel':'')+'">自動'+(auto?' · 5 局':'')+'</i></div>'+
 '<div class="line">目標倍率 <div><i>−</i><b>2.00×</b><i>+</i></div></div><div class="line">投入積分 <div><i>−</i><b>'+coin+'100</b><i>+</i></div></div>'+
 '<div class="buttons">'+(auto?'<div class="stop">停止</div>':'')+'<div class="cta '+(active?'take':'')+'">'+verb+'</div></div></div></div>'+modal+(extra?panel(id):'')+'</div>';
}
function render(){
 const header='<header>'+logo+'<div><h1>遊戲介面流程圖</h1><p>21 個畫面　／　手機直式・桌機橫式</p></div></header>';
 document.querySelector('#overview').innerHTML=header+map();
 document.querySelector('#gallery').innerHTML=groups.map(([no,label,ids])=>'<section><h2><em>'+no+'</em>'+label+'</h2><div class="grid">'+ids.map(id=>'<button data-id="'+id+'"><div class="caption"><em>B'+id+'</em>'+S[id][0]+'</div>'+frame(id)+'<div class="links">'+Object.keys(S[id][5]).sort().map(k=>'B'+k).join(' · ')+'</div></button>').join('')+'</div></section>').join('')+
 '<section class="desktop"><h2><em>05</em>桌機橫版與追逐鏡頭</h2><div class="dual"><button data-id="20-PC">'+frame('20-PC')+'</button><aside><h2><em>B20-PC</em>桌機橫版</h2><p>橫向展開追逐場景。倍率固定在左側，快艇和巨鯊在右側，操作列不隨鏡頭移動。</p>'+[['01','船尾待機','低機位，遠方露出背鰭'],['02','巨鯊破浪','轉向船頭，海浪向兩側飛濺'],['03','深淵巨口','鏡頭下潛，切至鯊魚近景'],['07','逃生成功','側拍快艇衝出浪尖'],['08','追擊失敗','拉遠鏡頭，留下停止倍率']].map(([id,title,note])=>'<button class="shot" data-id="'+id+'"><div class="'+S[id][1]+'"></div><span><em>B'+id+'</em>'+title+'<small>'+note+'</small></span></button>').join('')+'</aside></div></section>';
}
const modal=document.querySelector('dialog');
let prev=[];
function show(id,remember=true){
 if(modal.open&&remember)prev.push(modal.dataset.id);
 modal.dataset.id=id;
 const [name,,,,description,links]=S[id];
 modal.innerHTML='<div class="focus '+(id==='20-PC'?'ispc':'')+'"><div class="focusart">'+frame(id)+'</div><article><div class="tools"><button id="back" '+(!prev.length?'disabled':'')+'>← 上一步</button><button id="close" aria-label="關閉">×</button></div><em> B'+id+'</em><h2>'+name+'</h2><p>'+description+'</p><h4>可前往的畫面</h4>'+Object.entries(links).map(([key,text])=>'<button class="link" data-id="'+key+'">'+text+'<span> B'+key+' →</span></button>').join('')+'</article></div>';
 const dest=(select,key)=>{const el=modal.querySelector('.focusart '+select);if(el&&key){el.dataset.id=key;el.title=S[key][0]}};
 const mainLinks={'00':'01','01':'21-M','10':'01','02':'07','04':'08','05':'02','06':'02','07':'01','08':'01','09':'01','14':'07','15':'20-A','19':'16','20-A':'01','21-F':'09','20-PC':'07'};
 dest('.hud .cta',mainLinks[id]);
 dest('.cover','01');
 dest('.alert .cta',mainLinks[id]);
 dest('.sheet:not(.alert) .cta',mainLinks[id]);
 dest('.stop','01');
 dest('.rates','17');
 dest('.sTop>i:nth-of-type(1)','18');
 dest('.sTop>i:nth-of-type(2)','17');
 dest('.sheetname span',id==='19'?'17':'01');
 if(id==='17')dest('.item','19');
 if(id==='01')dest('.fields .tabs i:last-child','20-A');
 ['16','17','18'].forEach((key,i)=>dest('.sheet .tabs i:nth-child('+(i+1)+')',key));
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 modal.querySelector('#close').focus({preventScroll:true});
 fit();
}
function fit(){
 const box=document.querySelector('.focusart');
 if(!box)return;
 const pc=modal.dataset.id==='20-PC';
 const zoom=Math.min(1,box.clientWidth/(pc?1060:320));
 box.firstElementChild.style.zoom=zoom;
}
render();
document.addEventListener('click',ev=>{
 const source=ev.target.closest('[data-id]:not(dialog)');
 if(source)show(source.dataset.id);
 if(ev.target.id==='close'||ev.target===modal)modal.close();
 if(ev.target.id==='back'&&prev.length)show(prev.pop(),false);
});
document.addEventListener('keydown',ev=>{
 if(ev.target.classList.contains('node')&&['Enter',' '].includes(ev.key)){ev.preventDefault();show(ev.target.dataset.id)}
});
modal.onclose=()=>{prev=[]};
addEventListener('resize',fit);
