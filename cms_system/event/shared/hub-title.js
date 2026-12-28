// The browser tab of a game opened from the game centre carries the name shown there, in the language set there.
// The events have no Japanese copy and the game centre opens them in English, so it passes its own language as hub_lang.
(function () {
  'use strict';
  var q = new URLSearchParams(location.search), at = { 'zh-Hant': 0, en: 1, ja: 2 }[q.get('hub_lang')];
  if (q.get('from') !== 'game-center' || at === undefined) return;
  var names = {
    '20261111_lucky_wheel': ['幸運轉盤', 'Lucky Wheel', 'ラッキーホイール'],
    '20261111_survival_spin': ['生存轉盤', 'Survival Spin', 'サバイバルスピン'],
    '20261118_card_pack': ['魔幻卡包', 'Cosmic Card Pack', 'マジックカードパック'],
    '20261204_christmas_star': ['聖誕星願', 'Christmas Star', 'クリスマススター'],
    '20261222_porters_surprise': ['狗狗波特的驚喜', 'Porter\u2019s Surprise', 'ポーターのサプライズ'],
    '20261223_meow_palm': ['喵來神掌', 'Meow Fu Master', 'にゃんこ神掌']
  };
  var folder = location.pathname.split('/').filter(function (part) { return names[part]; })[0];
  if (!folder) return;
  var name = names[folder][at];
  var keep = function () { if (document.title !== name) document.title = name; };
  keep();
  // The game writes its own title once its texts are ready.
  new MutationObserver(keep).observe(document.querySelector('title'), { childList: true });
})();
