/*
 * 糖霜 GUI 元件（正式外觀；網址 ?ui=old 看回舊版）：圖片以 --ui-<name> 提供給 config.ui.css，並在 <html> 標上 data-ui。
 * 這款的進站載入缺圖會停住要求重試，所以這些圖另外預載；任一張圖或樣式載不到就整組退回原本外觀。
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
