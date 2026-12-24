// The draw games opened from the game centre share the prizes, pictures and odds of Porter's Surprise.
// Loads after config.js and before store.js; a page with content from the server keeps that content.
(function () {
  'use strict';
  var cfg = window.EVENT_CONFIG;
  if (window.EVENT_CONTENT || !cfg || !window.EVENT_HUB) return;
  var PIC = '../20261222_porters_surprise/assets/images/icons/porters_surprise_IMG0';
  // label: the short name on a wheel, where a slice has no room for the rank. tier: how big the reveal is (0 none, 3 the grand prize).
  var P = {
    ticket: { tier: 3, color: '#2559c4', label: { en: 'Grand prize', ko: '대상', th: 'แจ็กพอต', zh: '大獎票券', ja: '特賞' }, name: { en: 'Ticket · Grand prize', ko: '티켓 · 대상', th: 'ตั๋ว · รางวัลใหญ่', zh: '票券・大獎', ja: 'チケット・特賞' }, icon: '47_ticket', weight: 2, rarity: 'legendary' },
    diamond: { tier: 2, color: '#7437bd', label: { en: 'Diamond', ko: '다이아', th: 'เพชร', zh: '紫鑽', ja: 'ダイヤ' }, name: { en: 'Purple diamond · 2nd', ko: '보라 다이아 · 2등', th: 'เพชรม่วง · รางวัลที่ 2', zh: '紫鑽・二獎', ja: '紫ダイヤ・2等' }, icon: '45_diamond', weight: 5, rarity: 'epic' },
    stamp: { tier: 2, color: '#0f7f86', label: { en: 'Paw stamp', ko: '발도장', th: 'อุ้งเท้า', zh: '爪印章', ja: '肉球メダル' }, name: { en: 'Paw stamp · 3rd', ko: '발도장 · 3등', th: 'ตราอุ้งเท้า · รางวัลที่ 3', zh: '爪印章・三獎', ja: '肉球メダル・3等' }, icon: '44_stamp', weight: 8, rarity: 'epic' },
    yellow: { tier: 1, color: '#f5c63c', textColor: '#4a2a00', label: { en: 'Yellow gift', ko: '노란 선물', th: 'กล่องทอง', zh: '黃禮物', ja: '黄ギフト' }, name: { en: 'Yellow gift · Common', ko: '노란 선물 · 일반', th: 'กล่องทอง · ทั่วไป', zh: '黃禮物・普獎', ja: '黄ギフト・一般賞' }, icon: '46_gold-gift', weight: 20, rarity: 'rare' },
    green: { tier: 1, color: '#23823f', label: { en: 'Green gift', ko: '초록 선물', th: 'กล่องเขียว', zh: '綠禮物', ja: '緑ギフト' }, name: { en: 'Green gift · Common', ko: '초록 선물 · 일반', th: 'กล่องเขียว · ทั่วไป', zh: '綠禮物・普獎', ja: '緑ギフト・一般賞' }, icon: '50_green-gift', weight: 20, rarity: 'rare' },
    coins: { tier: 1, color: '#f08b32', textColor: '#3d1a00', label: { en: 'Coins', ko: '코인', th: 'เหรียญ', zh: '金幣', ja: 'コイン' }, name: { en: 'Coins · Game currency', ko: '코인 · 게임 머니', th: 'เหรียญ · เงินเกม', zh: '金幣・遊戲幣', ja: 'コイン・ゲーム通貨' }, icon: '49_coins', weight: 29, rarity: 'common' },
    // Gives the draw back.
    heart: { tier: 0, color: '#c32643', label: { en: '+1 draw', ko: '뽑기 +1', th: 'ฟรี +1', zh: '再抽一次', ja: 'もう1回' }, name: { en: 'Heart · +1 draw', ko: '하트 · 뽑기 +1', th: 'หัวใจ · สุ่มเพิ่ม 1 ครั้ง', zh: '愛心・再抽一次', ja: 'ハート・もう1回' }, icon: '48_heart', weight: 16, extra: true }
  };
  var cards = cfg.type === 'card-pack';
  // The Christmas tree hangs twelve presents, so a prize may hang there more than once and shares its odds between them.
  var order = /christmas/.test(location.pathname)
    ? ['ticket', 'yellow', 'coins', 'heart', 'green', 'diamond', 'coins', 'yellow', 'stamp', 'green', 'heart', 'coins']
    : ['ticket', 'yellow', 'diamond', 'coins', 'stamp', 'green', 'heart'];
  var content = JSON.parse(JSON.stringify(cfg.defaultContent));
  content.prizes = order.map(function (id) {
    var p = P[id], out = { id: id, tier: p.tier, name: p.name, label: p.label, icon: PIC + p.icon + '.webp?v=2', weight: p.weight / order.filter(function (x) { return x === id; }).length };
    if (!cards) { out.isLose = !!p.extra; out.color = p.color; out.textColor = p.textColor; }
    else if (p.extra) out.type = 'empty';
    else out.rarity = p.rarity;
    return out;
  });
  if (cards) cfg.retryEmpty = P.heart.name;
  content.winners = [];
  content.period = '';
  var RULES = {
    zh: ['一開始有 50 抽。之後每天補 10 抽，沒來的日子也會累積，最多存到 50 抽。', '每次用掉 1 抽，抽到愛心會退還這 1 抽。', '中獎機率：{odds}。', '獎品是遊戲內的收藏，不能換成現金或實體商品。', '這是常駐遊戲，沒有結束日期。', '進度存在這個瀏覽器裡，清除瀏覽資料就會重新開始。'],
    en: ['You start with 50 draws. Each new day adds 10, including days you missed, up to 50.', 'Each play uses 1 draw. A heart gives that draw back.', 'Odds: {odds}.', 'Prizes are in-game collectibles. They cannot be exchanged for cash or goods.', 'This game is always open and has no end date.', 'Progress is saved in this browser. Clearing its data starts over.'],
    ko: ['처음에 50회가 주어집니다. 이후 매일 10회씩 추가되며, 접속하지 않은 날도 쌓여 최대 50회까지 보관됩니다.', '한 번에 1회를 사용하고, 하트가 나오면 1회를 돌려받습니다.', '확률: {odds}.', '상품은 게임 속 수집품이며 현금이나 실물로 교환할 수 없습니다.', '상시 운영되는 게임으로 종료일이 없습니다.', '진행 상황은 이 브라우저에 저장됩니다. 데이터를 지우면 처음부터 시작합니다.'],
    th: ['เริ่มต้นด้วย 50 ครั้ง จากนั้นเพิ่มวันละ 10 ครั้ง รวมวันที่ไม่ได้เข้าเล่น สะสมได้สูงสุด 50 ครั้ง', 'เล่นแต่ละครั้งใช้ 1 สิทธิ์ หากได้หัวใจจะได้สิทธิ์นั้นคืน', 'โอกาสได้รางวัล: {odds}', 'รางวัลเป็นของสะสมในเกม ไม่สามารถแลกเป็นเงินสดหรือสินค้าได้', 'เกมนี้เปิดให้เล่นตลอด ไม่มีวันสิ้นสุด', 'ความคืบหน้าบันทึกไว้ในเบราว์เซอร์นี้ หากล้างข้อมูลจะเริ่มใหม่'],
    ja: ['最初は50回。その後は毎日10回ずつ補充され、遊ばなかった日の分もたまります（最大50回）。', '1回ごとに1回分を使います。ハートが出るとその1回分が戻ります。', '確率：{odds}。', '賞品はゲーム内のコレクションです。現金や商品とは交換できません。', '常時開催のゲームで、終了日はありません。', '進行状況はこのブラウザに保存されます。データを消すと最初からになります。']
  };
  if (cfg.floorSize) {
    var FLOOR = { zh: '每轉 {n} 次通過一層，多得 1 抽。', en: 'Every {n} spins clear a floor and earn 1 more draw.', ko: '{n}번 돌릴 때마다 한 층을 통과하고 1회를 더 받습니다.', th: 'หมุนครบทุก {n} ครั้งจะผ่าน 1 ชั้นและได้เพิ่ม 1 ครั้ง', ja: '{n}回回すごとに1階クリアし、1回分もらえます。' };
    Object.keys(FLOOR).forEach(function (l) { RULES[l].splice(2, 0, FLOOR[l].replace('{n}', cfg.floorSize)); });
  }
  content.rulesTitle = { en: 'How it works', ko: '게임 안내', th: 'วิธีเล่น', zh: '遊戲規則', ja: '遊び方' };
  content.rules = {};
  Object.keys(RULES).forEach(function (l) {
    var odds = Object.keys(P).map(function (id) { return P[id].label[l] + ' ' + P[id].weight + '%'; }).join(l === 'zh' || l === 'ja' ? '、' : ', ');
    content.rules[l] = RULES[l].map(function (line) { return line.replace('{odds}', odds); });
  });
  // Another version than the CMS prizes, so records of one never show up in the other.
  content.updatedAt += '-hub-porter1';
  window.EVENT_CONTENT = content;
})();
