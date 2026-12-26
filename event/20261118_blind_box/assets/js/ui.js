/*
 * 寶庫 GUI 元件（正式外觀；網址 ?ui=old 看回舊版）：圖片以 --ui-<name> 提供給 config.ui.css，並在 <html> 標上 data-ui。
 * 圖片同時交給進站載入畫面等待；任一張圖或樣式載不到就整組退回原本外觀。
 */
(function () {
  'use strict';

  var cfg = window.EVENT_CONFIG;
  var ui = cfg.ui;
  if (!ui || /[?&]ui=old(&|$)/.test(location.search)) return;

  var root = document.documentElement;
  var link = document.createElement('link');
  function load(el, attr, src) {
    return new Promise(function (resolve, reject) { el.onload = resolve; el.onerror = reject; el[attr] = src; });
  }
  var waits = Object.keys(ui.images).map(function (name) {
    var src = new URL(ui.images[name], document.baseURI).href;
    root.style.setProperty('--ui-' + name.replace(/_/g, '-'), 'url("' + src + '")');
    cfg.images['ui-' + name] = ui.images[name];
    cfg.loadingImages.push('ui-' + name);
    return load(new Image(), 'src', src);
  });
  link.rel = 'stylesheet';
  waits.push(load(link, 'href', ui.css));
  document.head.appendChild(link);
  root.setAttribute('data-ui', 'new');

  Promise.all(waits).catch(function () {
    root.removeAttribute('data-ui');
    link.remove();
  });

  /* 多箱結果：這一頁第一個最高稀有度的獎品燈光加亮；沒中獎的格子不算。只改顯示，順序與結果資料不動。 */
  var RANK = { common: 1, rare: 2, epic: 3, legendary: 4 };
  function rank(cell) {
    var tag = cell.querySelector('.ev-rarity-tag');
    return tag ? RANK[tag.dataset.rarity] || 1 : 0;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('revealGrid');
    new MutationObserver(function () {
      var best = Array.from(grid.children).reduce(function (top, cell) { return rank(cell) > (top ? rank(top) : 0) ? cell : top; }, null);
      if (best) best.classList.add('is-best');
    }).observe(grid, { childList: true });
  });
})();
