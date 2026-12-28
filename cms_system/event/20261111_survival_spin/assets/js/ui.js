/*
 * 票根 GUI 元件（正式外觀；網址 ?ui=old 看回舊版）：圖片以 --ui-<name> 提供給 config.ui.css，並在 <html> 標上 data-ui。
 * 圖片同時交給進站載入畫面等待；任一張圖或樣式載不到就整組退回原本外觀。
 * 原本的 2D 守衛為預設；?host=3d 或 ?host=guard-old 只供 3D 歷史預覽。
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

  Promise.all(waits).catch(function () {
    root.removeAttribute('data-ui');
    link.remove();
  });

  var hostMode = new URLSearchParams(location.search).get('host');
  if (ui.guard && (hostMode === '3d' || hostMode === 'guard-old')) {
    // The 3D guard (~1.9 MB with three.js and the model) only replaces the 2D art, so fetch it after first paint.
    var mountGuard = function () {
      import(new URL(ui.guard.script, document.baseURI).href).then(function (module) {
        return module.mount(document.querySelector('.ev-host'), ui.guard);
      }).catch(function () { /* 沒有 WebGL2 或模型載不到：留著原本的角色圖 */ });
    };
    var idle = function () { (window.requestIdleCallback || function (cb) { setTimeout(cb, 300); })(mountGuard, { timeout: 2000 }); };
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
  }
})();
