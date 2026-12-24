(function () {
  'use strict';

  // 由遊戲中心開啟（?from=game-center）：繁中沿用既有 zh 文案，且不顯示 CMS 商城入口。
  var search = (window.location && window.location.search) || '';
  var fromHub = /[?&]from=game-center(&|$)/.test(search);
  var storage = false;
  try { localStorage.setItem('event-storage-test', '1'); localStorage.removeItem('event-storage-test'); storage = true; }
  catch (e) { /* private windows and full disks */ }
  var asked = /[?&]lang=(zh|en|ko|th|ja)\b/.exec(search);
  // Set only for pages opened from the game centre: they follow its language and keep a save of their own.
  window.EVENT_HUB = fromHub ? { lang: asked ? asked[1] : null, saveSuffix: '_hub' } : null;
  window.EVENT_STORAGE = storage;
  if (fromHub) {
    try {
      if (asked && asked[1] === 'zh') sessionStorage.setItem('event-zh-preview', '1');
      else sessionStorage.removeItem('event-zh-preview');
    } catch (e) { /* 無法儲存時使用預設語系 */ }
  }

  // Records are append-only; replacing or shortening the array starts a new cache.
  window.createPlayerEncoder = function () {
    var records = null, count = 0, encoded = '[]';
    return function (player) {
      if (records !== player.records || player.records.length < count) {
        encoded = JSON.stringify(player.records);
        records = player.records;
        count = records.length;
      } else if (records.length > count) {
        var extra = Array.from(records.slice(count), function (record) { return JSON.stringify(record) || 'null'; }).join(',');
        encoded = encoded.slice(0, -1) + (count ? ',' : '') + extra + ']';
        count = records.length;
      }
      var state = Object.assign({}, player);
      delete state.records;
      var header = JSON.stringify(state);
      return header.slice(0, -1) + (header.length > 2 ? ',' : '') + '"records":' + encoded + '}';
    };
  };

  document.addEventListener('DOMContentLoaded', function () {
    var info = document.querySelector('.ev-info');
    if (!info || !window.EventI18n) return;
    var shopLink = document.getElementById('btnShop');
    if (shopLink && fromHub) shopLink.style.display = 'none';
    else if (shopLink) {
      function safeUrl(value) {
        if (typeof value !== 'string' || !value.trim()) return null;
        try {
          var url = new URL(value, document.baseURI);
          return url.protocol === 'http:' || url.protocol === 'https:' ? url : null;
        } catch (e) { return null; }
      }
      function cmsMall(value) {
        var url = safeUrl(value);
        if (!url || url.origin !== location.origin) return null;
        // The host page identifies its own independently deployed storefront.
        if (!/\/(?:v1\.5\/site|v[23]\/site(?:-mobile)?|v4\/site|archived-design-0[1-3]\/site)\/[^/]*$/.test(url.pathname)) return null;
        var mall = new URL('mall.html', url);
        if (url.searchParams.has('skin')) mall.searchParams.set('skin', url.searchParams.get('skin'));
        return mall;
      }
      function updateShop() {
        var hostMall = null;
        try { if (window.parent !== window) hostMall = cmsMall(window.parent.location.href); }
        catch (e) { /* Cross-origin hosts use the configured or standalone storefront. */ }
        var configured = safeUrl((window.EVENT_CONFIG || {}).shopUrl);
        var target = configured || hostMall || cmsMall(document.referrer) || new URL('../../v2/site/mall.html', document.baseURI);
        var eventMatch = location.pathname.match(/\/event\/\d{8}_(card_pack|blind_box|lucky_wheel|survival_spin|sweet_kingdom|christmas_star)\//);
        if (!configured && eventMatch) target.searchParams.set('event', eventMatch[1]);
        var locale = window.EventI18n.getLocale();
        if (!target.searchParams.has('lang')) target.searchParams.set('lang', /^(en|ko|th)$/.test(locale) ? locale : 'en');
        var text = window.EventI18n.t('navigation.shop');
        shopLink.querySelector('.ev-shop-label').textContent = text;
        shopLink.title = text;
        shopLink.setAttribute('aria-label', text);
        shopLink.href = target.href;
        shopLink.target = hostMall ? '_parent' : '_self';
      }
      document.addEventListener('ev:locale', updateShop);
      updateShop();
    }

    var button = document.createElement('button');
    button.id = 'btnBackTop';
    button.type = 'button';
    button.hidden = true;
    button.setAttribute('data-i18n-aria', 'navigation.top');
    document.body.appendChild(button);
    var belowStage = false;
    function label() {
      var text = window.EventI18n.t('navigation.top');
      button.setAttribute('aria-label', text);
      button.title = text;
    }
    function update() {
      var hidden = !(belowStage && window.scrollY > 8);
      if (button.hidden !== hidden) button.hidden = hidden;
    }
    var observer = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      belowStage = entry.isIntersecting || entry.boundingClientRect.top < 0;
      update();
    }, {rootMargin:'0px 0px -64px 0px'});
    observer.observe(info);
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('pageshow', update);
    document.addEventListener('ev:locale', label);
    button.addEventListener('click', function () {
      window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
    label();
  }, {once:true});

  document.addEventListener('DOMContentLoaded', function () {
    // The turn-your-phone notice covers the page, so nothing under it may be reached from a keyboard.
    var rotate = document.querySelector('.ev-rotate');
    var sideways = matchMedia('(orientation: landscape) and (max-height: 540px) and (pointer: coarse)');
    function guard() {
      if (!rotate) return;
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el === rotate || el.contains(rotate) || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) return;
        if (sideways.matches && !el.inert) { el.inert = true; el.dataset.rotateInert = ''; }
        else if (!sideways.matches && 'rotateInert' in el.dataset) { el.inert = false; delete el.dataset.rotateInert; }
      });
    }
    if (sideways.addEventListener) sideways.addEventListener('change', guard);
    guard();

    // Without motion the winners line shows one entry at a time.
    var items = document.getElementById('tickerItems');
    var still = matchMedia('(prefers-reduced-motion: reduce)');
    var turn = 0;
    function step() {
      if (!items || !still.matches || !items.children.length) return;
      var half = Math.ceil(items.children.length / 2);
      Array.prototype.forEach.call(items.children, function (el, i) { el.classList.toggle('is-current', i === turn % half); });
      turn++;
    }
    if (items) { setInterval(step, 4000); setTimeout(step, 0); document.addEventListener('ev:locale', function () { setTimeout(step, 0); }); }
  }, { once: true });
})();
