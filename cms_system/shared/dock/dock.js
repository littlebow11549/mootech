/* Dock magnification, as in the macOS Dock: the item under the pointer grows from its bottom edge, its
   neighbours grow less the further they are, and everything slides aside so the gaps never change.
   Mouse: while hovering. Touch: while a finger rests on or drags the row.
   A row that fits its view takes the growth from the items further away, so it keeps its width; a row that
   scrolls grows outwards instead, pinned left at the start of the scroll and right at the end.
   CmsDock(track, { item: selector, view: scroller, room: free px above the items, peak: largest growth })
   The scroller must hold `room` px of top padding, or its overflow clips the raised item. */
(function () {
  'use strict';
  window.CmsDock = function (track, opt) {
    if (!track || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var PEAK = opt.peak || .14, REACH = 2.2, K = 300, C = 19;
    var view = opt.view || track, items = [], raf = 0, prev = 0, mx = null, my = 0, down = false, room = 16, over = 0;

    function measure() {
      var own = track.querySelector(opt.item);
      own = own && own.offsetParent === track;
      items = Array.prototype.map.call(track.querySelectorAll(opt.item), function (el, i) {
        var o = items[i] && items[i].el === el ? items[i] : { el: el, s: 0, v: 0 };
        o.x = el.offsetLeft - (own ? 0 : track.offsetLeft);
        o.y = el.offsetTop - (own ? 0 : track.offsetTop);
        o.w = el.offsetWidth; o.h = el.offsetHeight;
        return o;
      });
      var a = items[0], z = items[items.length - 1], next = items.filter(function (o) { return o.y > a.y + 1; })[0];
      room = Math.min(opt.room || 16, next ? next.y - a.y - a.h - 2 : 1e4);
      var css = getComputedStyle(view);
      over = next ? 0 : Math.max(0, z.x + z.w - (view.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)));
    }
    function aim() {
      items.forEach(function (o) { o.t = 0; });
      if (mx === null) return;
      var t = track.getBoundingClientRect(), b = view.getBoundingClientRect(), x = mx - t.left, y = my - t.top;
      var set = items.filter(function (o) {
        return y >= o.y - 12 && y <= o.y + o.h + 12 && t.left + o.x + o.w > b.left + 1 && t.left + o.x < b.right - 1;
      });
      if (!set.length) return;
      var sum = 0;
      set.forEach(function (o) {
        var c = Math.cos(Math.PI / 2 * Math.min(1, Math.abs(x - o.x - o.w / 2) / (o.w * REACH)));
        o.f = c * c; sum += o.f;
      });
      var mean = over > 1 || set.length < 2 ? 0 : sum / set.length;
      var peak = Math.min(PEAK, room / set[0].h / 1.12) * (down ? .6 : 1), amp = peak / Math.max(.4, 1 - mean);
      set.forEach(function (o) { o.t = amp * (o.f - mean); });
    }
    function tick(now) {
      var dt = Math.min(.032, Math.max(.001, (now - prev) / 1000)), live = false, row = null, shift = 0, grown = 0;
      prev = now;
      aim();
      items.forEach(function (o) {
        for (var n = 0; n < 2; n++) { o.v += (K * (o.t - o.s) - C * o.v) * dt / 2; o.s += o.v * dt / 2; }
        if (Math.abs(o.t - o.s) > .0004 || Math.abs(o.v) > .004) live = true; else { o.s = o.t; o.v = 0; }
        o.sx = 1 + o.s - o.v * .008;
        grown += (o.sx - 1) * o.w;
      });
      var start = over > 1 ? -grown * Math.max(0, Math.min(1, view.scrollLeft / over)) : 0;
      items.forEach(function (o) {
        if (row !== o.y) { row = o.y; shift = start; }
        o.el.style.transformOrigin = '0 100%';
        o.el.style.transform = 'translateX(' + shift.toFixed(2) + 'px) scale(' + o.sx.toFixed(4) + ',' + (1 + o.s + o.v * .008).toFixed(4) + ')';
        o.el.style.zIndex = o.t > 0 ? 1 : '';
        shift += (o.sx - 1) * o.w;
      });
      if (live) { raf = requestAnimationFrame(tick); return; }
      raf = 0;
      if (mx === null) items.forEach(function (o) { o.el.style.transform = o.el.style.transformOrigin = o.el.style.zIndex = ''; });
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
