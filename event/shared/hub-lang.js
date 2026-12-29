// Opened from the game centre, a game starts in the centre's language; this key lets the player change it afterwards.
// The events have Chinese and English copy. The choice is handed back to the centre, so both stay the same.
(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  if (q.get('from') !== 'game-center') return;
  var chinese = q.get('lang') === 'zh', next = chinese ? 'en' : 'zh-Hant';
  var skin = { card_pack: '#3a1a86', christmas_star: '#7d1420', lucky_wheel: '#5d1a12', survival_spin: '#a3124f', porters_surprise: '#c25a12', meow_palm: '#a01418' };
  var name = (/\d{8}_([a-z_]+)/.exec(location.pathname) || [])[1];
  document.addEventListener('DOMContentLoaded', function () {
    var sound = document.getElementById('btnSound'), row = sound && sound.parentElement;
    if (!row) return;
    var key = document.createElement('button');
    key.type = 'button'; key.id = 'hubLang';
    key.textContent = chinese ? 'EN' : '中文'; key.lang = next;
    key.setAttribute('aria-label', chinese ? 'Switch to English' : '切換成中文');
    key.style.cssText = 'position:absolute;z-index:6;box-sizing:border-box;margin:0;padding:0 11px;border:1.5px solid #f3cf7a;color:#fff6dc;font:700 15px/1 "Noto Sans TC",system-ui,sans-serif;white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:inset 0 1px 0 #ffffff40,0 2px 6px #0006;background:' + (skin[name] || '#2a1c4a');
    // Same height as the sound key and the same distance from the other edge of the game column.
    var column = row;
    while (column.parentElement && column !== document.body && column.getBoundingClientRect().width < 280) column = column.parentElement;
    column.appendChild(key);
    function place() {
      var s = sound.getBoundingClientRect(), c = column.getBoundingClientRect(), o = key.offsetParent;
      if (!s.width || !o) return;
      var b = o === document.body && getComputedStyle(o).position === 'static' ? { left: -scrollX, top: -scrollY } : o.getBoundingClientRect();
      key.style.height = s.height + 'px'; key.style.minWidth = s.width + 'px'; key.style.borderRadius = Math.min(13, s.height / 2) + 'px';
      key.style.left = c.left + (c.right - s.right) - b.left - (o.clientLeft || 0) + 'px'; key.style.top = s.top - b.top - (o.clientTop || 0) + (o.scrollTop || 0) + 'px';
    }
    place(); addEventListener('resize', place); addEventListener('load', place);
    if (window.ResizeObserver) { var seen = new ResizeObserver(place); seen.observe(column); seen.observe(sound); }
    key.addEventListener('click', function () {
      key.disabled = true;
      try { localStorage.setItem('gamehub_language', next); } catch (e) { /* the link still carries it */ }
      q.set('lang', next === 'en' ? 'en' : 'zh'); q.set('hub_lang', next);
      location.replace(location.pathname + '?' + q + location.hash);
    });
  });
})();
