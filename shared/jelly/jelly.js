/* Jelly wobble for a row of cards or chips: on mouse enter, on tap, and while the row scrolls.
   CmsJelly(row, { item: selector, parts: [{ sel, spin, x, y }] }); parts follow a beat behind their item.
   Deformation is capped in pixels, so large cards bend less and never reach their neighbour.
   The scroller needs about 12px of padding around the items, or its overflow clips the stretch. */
(function () {
  'use strict';
  var MS = 760, N = 26, FREQ = 2.5, DECAY = 2.8;
  function wave(t) { return t <= 0 ? 0 : Math.exp(-DECAY * t) * Math.sin(2 * Math.PI * FREQ * t) * (1 - t); }
  function frames(fn) { var out = []; for (var i = 0; i <= N; i++) out.push({ transform: fn(i / N) }); return out; }
  function limits(el) {
    var w = el.offsetWidth || 1, h = el.offsetHeight || 1;
    return { x: Math.min(1, 220 / w), y: Math.min(1, 90 / h), skew: Math.min(1, 110 / h) };
  }
  window.CmsJelly = function (row, opt) {
    if (!row || !row.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ITEM = opt.item, PARTS = opt.parts || [];
    function wobble(el, dir, power) {
      var now = performance.now();
      if (now - (el._jelly || -1e4) < 320) return;
      el._jelly = now;
      var k = limits(el);
      el.animate(frames(function (t) {
        var x = wave(t) * power;
        return 'translateX(' + (dir * 3 * x).toFixed(2) + 'px) skewX(' + (-dir * 7 * k.skew * x).toFixed(2) + 'deg) scale(' + (1 + .055 * k.x * x).toFixed(4) + ',' + (1 - .2 * k.y * x).toFixed(4) + ')';
      }), { duration: MS, easing: 'linear' });
      PARTS.forEach(function (p, i) {
        var part = el.querySelector(p.sel);
        if (part) part.animate(frames(function (t) {
          var x = wave(t - .07 * (i + 1)) * power;
          return 'rotate(' + (dir * p.spin * x).toFixed(2) + 'deg) scale(' + (1 - p.x * x).toFixed(4) + ',' + (1 + p.y * x).toFixed(4) + ')';
        }), { duration: MS + 80 * (i + 1), easing: 'linear', composite: 'add' });
      });
    }
    function side(el, x) { var r = el.getBoundingClientRect(); return x < r.left + r.width / 2 ? 1 : -1; }
    row.addEventListener('pointerover', function (e) {
      var el = e.target.closest(ITEM);
      if (el && e.pointerType === 'mouse' && !el.contains(e.relatedTarget)) wobble(el, side(el, e.clientX), 1);
    });
    row.addEventListener('pointerup', function (e) {
      var el = e.target.closest(ITEM);
      if (el) wobble(el, side(el, e.clientX), 1.25);
    });

    var raf = 0, last = row.scrollLeft, prev = 0, pull = 0, S = [];
    function each(fn) { Array.prototype.forEach.call(row.querySelectorAll(ITEM), fn); }
    function tick(now) {
      var dt = Math.min(.032, Math.max(.001, (now - prev) / 1000)), left = row.scrollLeft, live = false;
      pull = Math.max(-1, Math.min(1, (left - last) / (dt * 1400)));
      last = left; prev = now;
      each(function (c, i) {
        var s = S[i] || (S[i] = { x: 0, v: 0, k: limits(c) });
        for (var n = 0; n < 2; n++) { s.v += ((190 + i % 4 * 45) * (pull - s.x) - 9.5 * s.v) * dt / 2; s.x += s.v * dt / 2; }
        if (Math.abs(s.x) > .004 || Math.abs(s.v) > .04) live = true;
        var a = Math.abs(s.x);
        c.style.transform = 'translateX(' + (s.x * 4).toFixed(2) + 'px) skewX(' + (s.x * 8 * s.k.skew * s.k.skew).toFixed(2) + 'deg) scale(' + (1 + a * .05 * s.k.x).toFixed(4) + ',' + (1 - a * .1 * s.k.y).toFixed(4) + ')';
      });
      if (live || pull) { raf = requestAnimationFrame(tick); return; }
      raf = 0; S = [];
      each(function (c) { c.style.transform = ''; });
    }
    row.addEventListener('scroll', function () {
      if (raf) return;
      prev = performance.now() - 16;
      raf = requestAnimationFrame(tick);
    }, { passive: true });
  };
})();
