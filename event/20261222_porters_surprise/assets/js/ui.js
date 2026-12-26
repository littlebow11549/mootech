/*
 * 庭園收藏簿 GUI 元件（正式外觀；網址 ?ui=old 看回舊版）：圖表讀自 index.html 內嵌的 #uiTable，以 --ui-<name> 提供給樣式。
 * 進站載入會等 PorterUI.ready；任一張圖或樣式載不到、或等太久，就整組退回原本外觀。
 */
(function () {
  'use strict';

  if (/[?&]ui=old(&|$)/.test(location.search)) return;
  var table = JSON.parse(document.getElementById('uiTable').textContent);
  var root = document.documentElement;
  var game = document.getElementById('game');
  var link = document.createElement('link');
  function load(el, attr, src) {
    return new Promise(function (resolve, reject) { el.onload = resolve; el.onerror = reject; el[attr] = src; });
  }
  function add(parent, id, html) {
    var el = document.createElement('div');
    el.id = id;
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
    parent.append(el);
    return el;
  }

  var waits = Object.keys(table.images).map(function (name) {
    var src = new URL(table.images[name], document.baseURI).href;
    root.style.setProperty('--ui-' + name.replace(/_/g, '-'), 'url("' + src + '")');
    return load(new Image(), 'src', src);
  });
  link.rel = 'stylesheet';
  waits.push(load(link, 'href', table.css));
  waits = [Promise.all(waits), new Promise(function (_, reject) { setTimeout(reject, 12000); })];
  document.head.append(link);
  root.dataset.ui = 'new';

  var reward = add(game, 'reward', '<i></i><b></b><span></span>');
  var trail = add(document.getElementById('guide'), 'trail', '');

  window.PorterUI = {
    ready: Promise.race(waits).catch(function () {
      delete root.dataset.ui;
      link.remove();
      reward.remove();
      trail.remove();
      game.classList.remove('has-reward');
      window.PorterUI = null;
    }),
    /** 已揭曉的獎品牌；prize 為 null 時收起。name 是「獎名・等級」。 */
    reward: function (prize) {
      reward.hidden = !prize;
      game.classList.toggle('has-reward', !!prize);
      if (!prize) return;
      var part = prize.name.split(/\s*[·・]\s*/);
      reward.className = prize.grand ? 'is-grand' : '';
      reward.children[0].className = 'jewel-' + prize.id;
      reward.children[1].textContent = prize.grand ? part[1] : part[0];
      reward.children[2].textContent = (prize.grand ? part[0] : part[1] || '') + (prize.count > 1 ? ' ×' + prize.count : '');
    },
    /** 寶物方向：from、to 是畫面比例座標；沒有目標或已走近時收起。 */
    trail: function (from, to) {
      trail.hidden = !to;
      if (!to) return;
      var angle = Math.atan2(to.y - from.y, to.x - from.x);
      trail.style.left = from.x + Math.cos(angle) * game.clientWidth * 0.2 + 'px';
      trail.style.top = from.y + Math.sin(angle) * game.clientWidth * 0.2 + 'px';
      trail.style.rotate = angle + Math.PI / 2 + 'rad';
    }
  };
})();
