/* Dock magnification, as in the macOS Dock: the item under the pointer grows from its bottom edge, its
   neighbours grow less the further they are, and everything slides aside so the gaps never change.
   Mouse: while hovering. Touch: while a finger rests on or drags the row.
   A row that fits its view takes the growth from the items further away, so it keeps its width; a row that
   scrolls grows outwards instead, pinned left at the start of the scroll and right at the end.
   Every item rides a loose spring: it goes a little past its size, shrinks back and settles, squashing and
   stretching slightly with its speed. Entering an item adds a kick; pressing squeezes it and letting go pops it back.
   CmsDock(track, { item: selector, view: scroller, room: free px above the items, peak: settled growth, part: selector })
   `part` (an icon or logo) sits on a looser spring of its own. The scroller must hold `room` px of top
   padding, or its overflow clips the raised item; the spring peaks at about OVER times the settled growth. */
(function () {
  'use strict';
  window.CmsDock = function (track, opt) {
    if (!track || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var PEAK = opt.peak || .14, K = 300, C = 18, KICK = 1, OVER = 1.8;
    var view = opt.view || track, items = [], raf = 0, prev = 0, mx = null, my = 0, down = false, over = 0, at = null;

    function measure() {
      var own = track.querySelector(opt.item);
      own = own && own.offsetParent === track;
      items = Array.prototype.map.call(track.querySelectorAll(opt.item), function (el, i) {
        var o = items[i] && items[i].el === el ? items[i] : { el: el, part: opt.part && el.querySelector(opt.part), s: 0, v: 0, p: 0, q: 0 };
        o.x = el.offsetLeft - (own ? 0 : track.offsetLeft);
        o.y = el.offsetTop - (own ? 0 : track.offsetTop);
        o.w = el.offsetWidth; o.h = el.offsetHeight;
        return o;
      });
      var a = items[0], z = items[items.length - 1], next = items.filter(function (o) { return o.y > a.y + 1; })[0];
      var css = getComputedStyle(view);
      over = next ? 0 : Math.max(0, z.x + z.w - (view.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)));
    }
    function aim() {
      items.forEach(function (o) { o.t = 0; });
      if (mx === null) { at = null; return; }
      var t = track.getBoundingClientRect(), b = view.getBoundingClientRect(), x = mx - t.left, y = my - t.top;
      var set = items.filter(function (o) {
        return y >= o.y - 12 && y <= o.y + o.h + 12 && t.left + o.x + o.w > b.left + 1 && t.left + o.x < b.right - 1;
      });
      if (!set.length) return;
      /* A short row has nowhere to take the growth from, so its wave is narrower. */
      var fits = over <= 1, reach = fits && set.length < 6 ? 1.3 : 2.2, sum = 0;
      set.forEach(function (o) {
        var c = Math.cos(Math.PI / 2 * Math.min(1, Math.abs(x - o.x - o.w / 2) / (o.w * reach)));
        o.f = c * c; sum += o.f;
      });
      var mean = !fits || set.length < 2 ? 0 : sum / set.length;
      var peak = Math.min(PEAK, (opt.room || 1e4) / set[0].h / OVER), amp = peak / Math.max(.4, 1 - mean);
      var top = set.reduce(function (m, o) { return o.f > m.f ? o : m; });
      set.forEach(function (o) { o.t = amp * (o.f - mean); });
      if (down) top.t = -peak * .2;
      if (at !== top) { at = top; top.v += peak * KICK; }
    }
    function tick(now) {
      var dt = Math.min(.032, Math.max(.001, (now - prev) / 1000)), live = false, row = null, shift = 0, grown = 0;
      prev = now;
      aim();
      items.forEach(function (o) {
        for (var n = 0; n < 2; n++) { o.v += (K * (o.t - o.s) - C * o.v) * dt / 2; o.s += o.v * dt / 2; }
        if (Math.abs(o.t - o.s) > .001 || Math.abs(o.v) > .02) live = true; else { o.s = o.t; o.v = 0; }
        o.q += (300 * (o.s - o.p) - 16 * o.q) * dt; o.p += o.q * dt;
        if (Math.abs(o.s - o.p) > .001 || Math.abs(o.q) > .02) live = true; else { o.p = o.s; o.q = 0; }
        o.sx = Math.max(.7, 1 + o.s - o.v * .008);
        grown += (o.sx - 1) * o.w;
      });
      var start = over > 1 ? -grown * Math.max(0, Math.min(1, view.scrollLeft / over)) : 0;
      items.forEach(function (o) {
        if (row !== o.y) { row = o.y; shift = start; }
        o.el.style.transformOrigin = '0 100%';
        o.el.style.transform = 'translateX(' + shift.toFixed(2) + 'px) scale(' + o.sx.toFixed(4) + ',' + Math.max(.7, 1 + o.s + o.v * .008).toFixed(4) + ')';
        if (o.part) o.part.style.transform = 'rotate(' + (o.q * 1).toFixed(2) + 'deg) scale(' + Math.max(.75, 1 + (o.p - o.s) * .8 + Math.max(0, o.p) * .15).toFixed(4) + ')';
        o.el.style.zIndex = o.t > 0 ? 1 : '';
        shift += (o.sx - 1) * o.w;
      });
      if (live) { raf = requestAnimationFrame(tick); return; }
      raf = 0;
      if (mx === null) items.forEach(function (o) { o.el.style.transform = o.el.style.transformOrigin = o.el.style.zIndex = ''; if (o.part) o.part.style.transform = ''; });
    }
    function wake() { if (!raf) { prev = performance.now() - 16; raf = requestAnimationFrame(tick); } }
    function to(x, y) { if (mx === null) measure(); mx = x; my = y; wake(); }
    function leave() { mx = null; down = false; wake(); }

    track.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') to(e.clientX, e.clientY); });
    track.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') leave(); });
    track.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { down = true; wake(); } });
    window.addEventListener('pointerup', function () { if (down) { down = false; wake(); } });
    /* Touch events keep coming while the browser scrolls the row; pointer events stop there. */
    ['touchstart', 'touchmove'].forEach(function (n) {
      track.addEventListener(n, function (e) { var f = e.touches[0]; to(f.clientX, f.clientY); }, { passive: true });
    });
    ['touchend', 'touchcancel'].forEach(function (n) { track.addEventListener(n, leave, { passive: true }); });
    view.addEventListener('scroll', function () { if (mx !== null) wake(); }, { passive: true });
    window.addEventListener('resize', function () { if (items.length) { measure(); wake(); } });
  };
})();
