/*
 * 幸運轉盤 GUI 元件（正式外觀；網址 ?ui=old 看回舊版）：圖片以 --ui-<name> 提供給 config.ui.css，並在 <html> 標上 data-ui。
 * 圖片同時交給進站載入畫面等待；任一張圖或樣式載不到就整組退回原本外觀。
 * icon_* 只換掉活動自己的七個獎項圖；後台或遊戲中心給的獎項圖不動。
 */
(function () {
  'use strict';

  var cfg = window.EVENT_CONFIG;
  var ui = cfg.ui;
  if (!ui || /[?&]ui=old(&|$)/.test(location.search)) return;

  var root = document.documentElement;
  var link = document.createElement('link');
  var icons = {};
  function load(el, attr, src) {
    return new Promise(function (resolve, reject) { el.onload = resolve; el.onerror = reject; el[attr] = src; });
  }
  cfg.loadingImages = [];
  var waits = Object.keys(ui.images).map(function (name) {
    var src = new URL(ui.images[name], document.baseURI).href;
    root.style.setProperty('--ui-' + name.replace(/_/g, '-'), 'url("' + src + '")');
    cfg.loadingImages.push(ui.images[name]);
    return load(new Image(), 'src', src);
  });
  link.rel = 'stylesheet';
  waits.push(load(link, 'href', ui.css));
  document.head.appendChild(link);
  root.setAttribute('data-ui', 'new');

  cfg.defaultContent.prizes.forEach(function (prize) {
    var next = ui.images['icon_' + (/icon-(\w+)\./.exec(prize.icon) || [])[1]];
    if (!next) return;
    icons[new URL(next, document.baseURI).href] = prize.icon;
    prize.icon = next;
  });
  document.addEventListener('error', function (event) {
    var old = event.target.tagName === 'IMG' && icons[event.target.src];
    if (old) event.target.src = old;
  }, true);

  Promise.all(waits).catch(function () {
    root.removeAttribute('data-ui');
    link.remove();
  });

  /* 小按鍵補狀態的預覽（網址 ?ui=next）：全部載到才加樣式，缺一張就維持上面的正式外觀。 */
  if (!ui.next || !/[?&]ui=next(&|$)/.test(location.search)) return;
  Promise.all(waits.concat(Object.keys(ui.next.images).map(function (name) {
    var src = new URL(ui.next.images[name], document.baseURI).href;
    root.style.setProperty('--ui-' + name.replace(/_/g, '-'), 'url("' + src + '")');
    return load(new Image(), 'src', src);
  }))).then(function () {
    var extra = document.createElement('link');
    extra.rel = 'stylesheet';
    extra.href = ui.next.css;
    document.head.appendChild(extra);
    root.setAttribute('data-ui-next', '');
  }).catch(function () {});
})();
