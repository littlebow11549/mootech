/* Video banner carousel. Mounts on [data-live-banner="<set>"] and plays each clip once before
   moving on. The still under each clip is what shows while loading, when autoplay is refused,
   and for visitors who ask for reduced motion or data saving. */
(function () {
  'use strict';
  var ROOT = new URL('../../', document.currentScript.src).href;
  var MEDIA = ROOT + 'v1.5/site/assets/';
  var SETS = {
    home: [
      { img: 'images/banner/cms_system_IMG1942_home-first-deposit.webp', video: 'videos/cms_system_VID026_home-first-deposit.mp4', alt: 'WIN100% 신규 첫입금', link: 'offer' },
      { img: 'images/banner/cms_system_IMG1948_home-lifetime-address.webp', video: 'videos/cms_system_VID027_home-lifetime-address.mp4', alt: 'WIN100% 평생 주소 윈백퍼센트.COM', link: 'list' }
    ],
    mini: [{ img: 'images/banner/cms_system_IMG1952_mini-games.webp', video: 'videos/cms_system_VID034_mini-games.mp4', alt: 'WIN100% MINI GAMES' }],
    slot: [{ img: 'images/banner/cms_system_IMG1950_slots.webp', video: 'videos/cms_system_VID031_slots.mp4', alt: 'WIN100% SLOTS' }],
    sport: [{ img: 'images/banner/cms_system_IMG1947_sports.webp', video: 'videos/cms_system_VID032_sports.mp4', alt: 'WIN100% SPORTS' }],
    live: [{ img: 'images/banner/cms_system_IMG1951_live.webp', video: 'videos/cms_system_VID033_live.mp4', alt: 'WIN100% CASINO' }],
    fish: [{ img: 'images/banner/cms_system_IMG1949_fish.webp', video: 'videos/cms_system_VID030_fish.mp4', alt: 'WIN100% FISHING GAME' }]
  };
  var STILL_MS = 6000;

  function mount(host) {
    var set = SETS[host.getAttribute('data-live-banner')];
    if (!set || host.querySelector('.live-bn')) return;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
    var link = host.querySelector('a[href]');
    var layer = document.createElement('div');
    layer.className = 'live-bn';
    layer.setAttribute('role', 'group');
    layer.setAttribute('aria-roledescription', 'carousel');
    /* 'offer' keeps the page's own link; 'list' is the promotion list behind it, unless already there. */
    function hrefOf(kind) {
      if (!kind || !link) return '';
      if (kind === 'offer') return link.getAttribute('href');
      var u = new URL(link.getAttribute('href').replace('promotion-detail.html', 'promotion.html'), location.href);
      u.search = u.hash = '';
      return u.pathname === location.pathname ? '' : u.href;
    }
    var idx = 0, timer = null, visible = true, ready = false;

    var slides = set.map(function (s, i) {
      var el = document.createElement(hrefOf(s.link) ? 'a' : 'div');
      if (el.tagName === 'A') el.href = hrefOf(s.link);
      el.className = 'live-bn-slide' + (i ? '' : ' is-on');
      var img = document.createElement('img');
      img.alt = s.alt;
      img.decoding = 'async';
      if (!i) img.src = MEDIA + s.img;
      el.appendChild(img);
      layer.appendChild(el);
      return { el: el, img: img, def: s, video: null, failed: still || !s.video };
    });
    if (link) { link.tabIndex = -1; link.setAttribute('aria-hidden', 'true'); }

    var dots = [];
    if (slides.length > 1) {
      var bar = document.createElement('div');
      bar.className = 'live-bn-dots';
      slides.forEach(function (s, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', s.def.alt);
        b.appendChild(document.createElement('i'));
        b.addEventListener('click', function () { show(i); });
        bar.appendChild(b);
        dots.push(b);
      });
      layer.appendChild(bar);
    }

    function load(s) {
      if (!s.img.src) s.img.src = MEDIA + s.def.img;
      if (s.failed || s.video) return;
      var v = s.video = document.createElement('video');
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('aria-hidden', 'true');
      v.tabIndex = -1;
      v.preload = 'auto';
      v.loop = slides.length < 2;
      v.addEventListener('playing', function () { v.classList.add('is-playing'); });
      v.addEventListener('ended', function () { if (slides[idx] === s) show(idx + 1); });
      v.addEventListener('error', function () { s.failed = true; if (slides[idx] === s) run(); });
      /* The next clip is fetched once this one is under way, so the first paint only pays for one. */
      v.addEventListener('timeupdate', function () { if (v.currentTime > 2 && slides.length > 1) load(slides[(slides.indexOf(s) + 1) % slides.length]); });
      v.src = MEDIA + s.def.video;
      s.el.appendChild(v);
    }
    function wait() {
      clearTimeout(timer);
      if (!still && slides.length > 1) timer = setTimeout(function () { show(idx + 1); }, STILL_MS);
    }
    function run() {
      clearTimeout(timer);
      if (!ready || !visible || document.hidden) return;
      var s = slides[idx];
      load(s);
      if (s.failed) { wait(); return; }
      var p = s.video.play();
      if (p) p.catch(function (e) {
        if (e.name !== 'NotAllowedError' || slides[idx] !== s) return;
        s.video.classList.remove('is-playing');
        wait();
      });
    }
    function pause() {
      clearTimeout(timer);
      slides.forEach(function (s) { if (s.video) s.video.pause(); });
    }
    function mark() {
      slides.forEach(function (s, i) { s.el.classList.toggle('is-on', i === idx); });
      dots.forEach(function (d, i) { if (i === idx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    }
    function show(i) {
      i = (i + slides.length) % slides.length;
      if (i === idx) return;
      var old = slides[idx];
      idx = i;
      if (old.video) old.video.pause();
      load(slides[idx]);
      if (slides[idx].video && slides[idx].video.currentTime) slides[idx].video.currentTime = 0;
      mark();
      run();
    }

    var x0 = null, swiped = false;
    layer.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; swiped = false; }, { passive: true });
    layer.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) < 40) return;
      swiped = true;
      show(idx + (dx < 0 ? 1 : -1));
    });
    layer.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); swiped = false; } }, true);

    mark();
    host.appendChild(layer);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[en.length - 1].isIntersecting;
        if (visible) run(); else pause();
      }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else run(); });
    function begin() { ready = true; run(); }
    if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin);
  }

  function init() { Array.prototype.forEach.call(document.querySelectorAll('[data-live-banner]'), mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
