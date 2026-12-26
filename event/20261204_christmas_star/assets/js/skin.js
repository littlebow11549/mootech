/*
 * 套用皮（config.skin，或網址 ?skin=<名稱>）：把該皮的圖片槽覆蓋到 config.images、
 * 載入該皮的色票檔，並在 <html> 標上 data-skin。要在 tree.js 之前執行。
 */
(function () {
  'use strict';

  var cfg = window.EVENT_CONFIG;
  var m = /[?&]skin=([a-z0-9-]+)/.exec(location.search);
  var name = m && cfg.skins[m[1]] ? m[1] : cfg.skin;
  var skin = cfg.skins[name];
  cfg.activeSkin = skin ? name : 'broadway';
  document.documentElement.setAttribute('data-skin', cfg.activeSkin);
  if (!skin) return;

  Object.keys(skin.images || {}).forEach(function (k) { cfg.images[k] = skin.images[k]; });
  if (skin.mascot) Object.keys(skin.mascot).forEach(function (k) { cfg.mascot[k] = skin.mascot[k]; });
  if (skin.sounds) Object.keys(skin.sounds).forEach(function (k) { cfg.sounds[k] = skin.sounds[k]; });
  if (skin.css) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = skin.css;
    // 色票載入完成後通知活動更新主題狀態
    link.onload = function () { document.dispatchEvent(new Event('ev:skin')); };
    document.head.appendChild(link);
  }
})();

/*
 * GUI 元件預覽（網址 ?ui=new）：圖片以 --ui-<name> 提供給 config.uiPreview.css，並在 <html> 標上 data-ui。
 * 任一張圖或樣式載不到就整組退回原本外觀。EVENT_UI_READY 給載入畫面等待用。
 */
(function () {
  'use strict';

  var cfg = window.EVENT_CONFIG;
  var ui = cfg.uiPreview;
  window.EVENT_UI_READY = Promise.resolve();
  if (!ui || !/[?&]ui=new(&|$)/.test(location.search)) return;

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
  cfg.prizeIcons = {};
  Object.keys(ui.prizeIcons).forEach(function (file) { cfg.prizeIcons[file] = ui.images[ui.prizeIcons[file]]; });

  window.EVENT_UI_READY = Promise.all(waits).catch(function () {
    root.removeAttribute('data-ui');
    link.remove();
    cfg.prizeIcons = null;
  });
})();
