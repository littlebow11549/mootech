const t='#006599',a='#9b4a00',r='#bf3122',v='#6540ae',g='#33536d',bg='#edf8ff';
const rect=(x,y,w,h,f,b='none',rad=14)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+f+'" stroke="'+b+'"/>';
const txt=(x,y,s,c='#09224b',z=20,p='start',w=600)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" font-weight="'+w+'" text-anchor="'+p+'">'+s+'</text>';
function map(){
 let f='',n='';
 const X=i=>60+292*i;
 function node(i,y,id,sub,c=t,alternate=''){
 const x=X(i), name=alternate||S[id][0];
 n+='<g class="node" data-id="'+id+'" tabindex="0" role="button" aria-label="'+name+'">'+rect(x,y+4,220,104,c+'33','none',12)+rect(x,y,220,104,'#ffffff',c,12)+rect(x+14,y+16,5,15,c,'none',1)+txt(x+26,y+30,'B'+id,c,16)+txt(x+15,y+61,name,'#0c274c',22)+txt(x+15,y+88,sub,'#294966',16,'start',400)+'</g>';
 }
 function label(x,y,s,c=g){let w=s.length*15+14;f+=rect(x-w/2,y-12,w,24,bg,'none',5)+txt(x,y+5,s,c,15,'middle')}
 function arrow(d,x,y,s,c=t){f+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.5" marker-end="url(#arr'+c.slice(1)+')"/>';if(s)label(x,y,s,c)}
 function go(i,y,s,c=t){const x=X(i)+220;arrow('M'+x+' '+(y+52)+'h68',x+36,y+31,s,c)}
 function section(y,num,name,desc,c=t){f+=txt(60,y,num,c,20)+txt(106,y,name,'#0c274c',24)+txt(374,y,desc,'#355677',17,'start',400)}
 function portal(i,y,id,word,note,c=t){
 const x=X(i);n+='<g class="node" tabindex="0" role="button" data-id="'+id+'">'+rect(x,y+14,220,76,'#fff7d9',c+'85',38)+txt(x+110,y+46,word,c,19,'middle')+txt(x+110,y+71,note,'#2f455a',15,'middle',400)+'</g>'
 }
 f+='<defs>'+[t,a,r,v,g].map(c=>'<marker id="arr'+c.slice(1)+'" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="'+c+'"/></marker>').join('')+'</defs>';
 section(52,'01','出航與深淵事件','一般追逐可直接結算。觸發巨口時，依三種結果分流。');
 const y=94, q=289;
 node(0,y,'00','資源載入完成');
 node(1,y,'01','設定目標倍率與積分');
 node(2,y,'21-M','鎖定設定，等候確認');
 node(3,y,'02','快艇加速，倍率上升');
 node(4,y,'07','顯示領回與淨增積分');
 portal(5,y,'01','下一局  →  B01','自動模式改走 B15');
 go(0,y,'完成');go(1,y,'手動');go(2,y,'成立');go(3,y,'兌現');go(4,y,'結算');
 node(0,q,'10','獨立的虛擬積分',g);
 arrow('M108 198V285',108,243,'試玩',g);
 arrow('M231 289V242H396V202',315,242,'進入設定',g);
 node(1,q,'06','遊艇切入後回 B02 ＊',a);
 node(2,q,'05','突破巨口，回 B02',a);
 node(3,q,'03','切入水下近景',a);
 node(4,q,'04','鎖定失敗結果',r);
 node(5,q,'08','下一局回 B01 或 B15',r);
 arrow('M1000 198V285',1000,241,'觸發事件',a);
 arrow('M1102 198V244H1630V285',1353,244,'一般追逐被追上',r);
 arrow('M936 341H868',900,320,'脫險',a);
 arrow('M1046 393V429H462V397',748,429,'遊艇救援',a);
 go(3,q,'爆炸',r);go(4,q,'結算',r);
 f+=rect(60,462,1680,1,'#9cc6da');
 section(513,'02','自動航行','自動模式只改變出航與下一局的操作，追逐和事件沿用同一組畫面。',v);
 const z=550;
 portal(0,z,'01','B01  選擇自動','設定局數與每局積分',v);
 node(1,z,'20-A','送出本局設定',v);node(2,z,'14','可停止後續航程',v);
 portal(3,z,'02','B02  追逐判定','包含 B03 與 B07 / B08',v);
 node(4,z,'15','顯示上一局與剩餘局數',v);
 portal(5,z,'01','返回 B01','手動停止或局數用完',v);
 ['開始','成立','共用','結算','停止'].forEach((s,i)=>go(i,z,s,v));
 arrow('M1338 654V692H462V658',895,692,'尚有局數且積分足夠',v);
 f+=rect(60,724,1680,1,'#9cc6da');
 section(777,'03','確認與斷線恢復','提案  ·  先查詢本局是否成立，禁止重複送出。右側為桌機版對照。',r);
 const b=813;
 node(0,b,'21-F','手動或自動確認逾時 ＊',r);
 node(1,b,'09','任一連線中畫面 ＊',r);
 f+=rect(X(2),b,220,104,'#fff4f0',r,14)+txt(X(2)+110,b+46,'核對局號',r,22,'middle')+txt(X(2)+110,b+76,'同步本局狀態','#773628',16,'middle');
 go(1,b,'重連',r);
 arrow('M170 917V949H754V921',468,949,'查詢狀態',r);
 go(2,b,'分流',r);
 f+=rect(X(3),b,512,104,'#ffffff','#83b4ca')+txt(962,843,'未成立      →   B01　出航倒數',g,17)+txt(962,872,'進行中      →   B02 ／ B14　恢復本局',t,17)+txt(962,901,'已結算      →   B07 ／ B08　載入結果',a,17);
 node(5,b,'20-PC','與直式版共用流程',g);
 f+=rect(60,979,1680,1,'#9cc6da');
 section(1034,'04','教學與結果驗證','從選單切換分頁，或點近期倍率開啟紀錄。關閉後返回原畫面。',g);
 const u=1071;
 portal(0,u,'18','說明選單','教學入口',g);node(1,u,'18','設定、追逐、兌現',g);
 node(2,u,'17','近期倍率與局號',g);node(3,u,'19','檢視單局驗證資料',g);
 node(4,u,'16','帶入參數核對結果',g);portal(5,u,'01','回原畫面','保留本局狀態',g);
 ['開啟','切頁','選局','帶入','關閉'].forEach((s,i)=>go(i,u,s,g));
 f+=txt(60,1235,'＊ 改版提案，待確認原遊戲規則。提前兌現亦為提案。B20、B21 以後綴區分原稿同號畫面。','#355a78',17,'start',400);
 return '<svg class="map" width="1800" height="1270" viewBox="0 0 1800 1270" xmlns="http://www.w3.org/2000/svg">'+rect(0,0,1800,1270,bg,'none',0)+f+n+'</svg>'
}
