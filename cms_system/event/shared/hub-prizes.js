// The draw games opened from the game centre share the prizes, pictures and odds of Porter's Surprise.
// Loads after config.js and before store.js; a page with content from the server keeps that content.
(function () {
  'use strict';
  var cfg = window.EVENT_CONFIG;
  if (window.EVENT_CONTENT || !cfg || new URLSearchParams(location.search).get('from') !== 'game-center') return;
  var PIC = '../20261222_porters_surprise/assets/images/icons/porters_surprise_IMG0';
  // label: the short name on a wheel, where a slice has no room for the rank.
  var P = {
    ticket: { label: { en: 'Grand prize', ko: '대상', th: 'รางวัลใหญ่', zh: '大獎票券' }, name: { en: 'Ticket · Grand prize', ko: '티켓 · 대상', th: 'ตั๋ว · รางวัลใหญ่', zh: '票券・大獎' }, icon: '47_ticket', weight: 2, rarity: 'legendary' },
    diamond: { label: { en: 'Diamond', ko: '다이아', th: 'เพชรม่วง', zh: '紫鑽' }, name: { en: 'Purple diamond · 2nd', ko: '보라 다이아 · 2등', th: 'เพชรม่วง · รางวัลที่ 2', zh: '紫鑽・二獎' }, icon: '45_diamond', weight: 5, rarity: 'epic' },
    stamp: { label: { en: 'Paw stamp', ko: '발도장', th: 'อุ้งเท้า', zh: '爪印章' }, name: { en: 'Paw stamp · 3rd', ko: '발도장 · 3등', th: 'ตราอุ้งเท้า · รางวัลที่ 3', zh: '爪印章・三獎' }, icon: '44_stamp', weight: 8, rarity: 'epic' },
    yellow: { label: { en: 'Yellow gift', ko: '노란 선물', th: 'ของขวัญเหลือง', zh: '黃禮物' }, name: { en: 'Yellow gift · Common', ko: '노란 선물 · 일반', th: 'ของขวัญเหลือง · ทั่วไป', zh: '黃禮物・普獎' }, icon: '46_gold-gift', weight: 20, rarity: 'rare' },
    green: { label: { en: 'Green gift', ko: '초록 선물', th: 'ของขวัญเขียว', zh: '綠禮物' }, name: { en: 'Green gift · Common', ko: '초록 선물 · 일반', th: 'ของขวัญเขียว · ทั่วไป', zh: '綠禮物・普獎' }, icon: '50_green-gift', weight: 20, rarity: 'rare' },
    coins: { label: { en: 'Coins', ko: '코인', th: 'เหรียญ', zh: '金幣' }, name: { en: 'Coins · Game currency', ko: '코인 · 게임 머니', th: 'เหรียญ · เงินเกม', zh: '金幣・遊戲幣' }, icon: '49_coins', weight: 29, rarity: 'common' },
    // Gives the draw back.
    heart: { label: { en: '+1 draw', ko: '뽑기 +1', th: 'สุ่มอีกครั้ง', zh: '再抽一次' }, name: { en: 'Heart · +1 draw', ko: '하트 · 뽑기 +1', th: 'หัวใจ · สุ่มเพิ่ม 1 ครั้ง', zh: '愛心・再抽一次' }, icon: '48_heart', weight: 16, extra: true }
  };
  var cards = cfg.type === 'card-pack';
  // The Christmas tree hangs twelve presents, so a prize may hang there more than once and shares its odds between them.
  var order = /christmas/.test(location.pathname)
    ? ['ticket', 'yellow', 'coins', 'heart', 'green', 'diamond', 'coins', 'yellow', 'stamp', 'green', 'heart', 'coins']
    : ['ticket', 'yellow', 'diamond', 'coins', 'stamp', 'green', 'heart'];
  var content = JSON.parse(JSON.stringify(cfg.defaultContent));
  content.prizes = order.map(function (id) {
    var p = P[id], out = { name: p.name, label: p.label, icon: PIC + p.icon + '.webp', weight: p.weight / order.filter(function (x) { return x === id; }).length };
    if (!cards) out.isLose = !!p.extra;
    else if (p.extra) out.type = 'empty';
    else out.rarity = p.rarity;
    return out;
  });
  if (cards) cfg.retryEmpty = P.heart.name;
  var shown = ['diamond', 'coins', 'stamp', 'yellow', 'ticket', 'green'];
  content.winners = (content.winners || []).map(function (w, i) { return { name: w.name, prize: P[shown[i % shown.length]].name }; });
  // Another version than the CMS prizes, so records of one never show up in the other.
  content.updatedAt += '-hub-porter1';
  window.EVENT_CONTENT = content;
})();
