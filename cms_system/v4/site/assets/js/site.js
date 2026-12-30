/* v7 方向 A：共用外框（側欄、頁首、頁尾、手機 tabbar、抽屜、登入）與各頁互動。
   示意資料沿用 v6 對應頁；登入、儲值、提款、收藏、改密碼只寫 localStorage，不連後端。 */
(function () {
  /* The first skin is the default: it sets no data-skin, and saved ids that no longer exist fall back to it. */
  var SKINS = ['azure', 'amethyst', 'teal', 'rose'];
  var SKIN_DEFAULT = 'azure';
  var I = window.V7I18N;
  var t = I.t;
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\?.*$/, '') || 'index.html';
  var portraitEvent = page === 'summit-limit.html' || page === 'shark-rush.html';
  if (portraitEvent) {
    var entryLang = new URLSearchParams(location.search).get('lang');
    if (entryLang && I.current() !== 'zh' && entryLang !== I.current()) I.set(entryLang);
    // Consume the entry locale once so a later reload keeps the player's latest choice.
    if (entryLang) {
      var entryUrl = new URL(location.href);
      entryUrl.searchParams.delete('lang');
      history.replaceState(history.state, '', entryUrl.href);
    }
  }
  var IMG = 'assets/images/';
  var LOGO = IMG + 'brand/cms_v7_IMG1367_logo-bet100.webp';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 狀態（localStorage 寫不進去時退回記憶體） ── */
  var memStore = {};
  function load(k, d) { var v; try { v = localStorage.getItem(k); } catch (e) { v = memStore[k]; } return v == null ? d : v; }
  function save(k, v) { memStore[k] = v; try { localStorage.setItem(k, v); } catch (e) { /* 只在本頁有效 */ } }
  function loadJSON(k, d) { try { var v = JSON.parse(load(k, '')); return v == null ? d : v; } catch (e) { return d; } }
  function authed() { return load('v7.auth', '') === '1'; }
  function favs() { return loadJSON('v7.favs', []); }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function tx(key, extra) { return '<span data-i18n="' + key + '"' + (extra || '') + '>' + esc(t(key)) + '</span>'; }
  function txn(key, n) { return '<span data-i18n="' + key + '" data-i18n-n="' + esc(n) + '">' + esc(t(key, { n: n })) + '</span>'; }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  /* ── 示意資料 ── */
  /* 目前連續簽到天數（含今天）；簽到頁示意資料、右側欄與首頁卡片共用 */
  var CI_STREAK = 4;
  var USER = { name: 'meqomcao', balance: 1284500, points: '0.00', turnover: '16,517.41', card: '**** **** **** 1234' };
  /* The list lives in shared/games/catalog.js, which every version loads. */
  var GAMES = window.CMS_GAMES.all, GAME_BY_NAME = window.CMS_GAMES.byName;
  function gamesIn(cat) { return GAMES.filter(function (g) { return g.cat === cat; }); }
  var HOME_HOT = window.CMS_GAMES.hot;

  var EVENTS = [
    { href: 'summit-limit.html', ico: 'summit', key: 'nav.SummitLimit', preview: true, badge: 'new' },
    { href: 'shark-rush.html', ico: 'shark', key: 'nav.SharkRush', preview: true, badge: 'new' },
    { href: 'meow-palm.html', ico: 'cat', key: 'nav.MeowPalm', preview: true, badge: 'new' },
    { href: 'porter.html', ico: 'paw', key: 'nav.Porter', preview: true, badge: 'new' },
    { href: 'christmas-star.html', ico: 'star', key: 'nav.ChristmasStar', badge: 'new', left: ['ev.leftTimes', 3], end: ['ev.endsOn', '12/31'] },
    { href: 'sweet-kingdom.html', ico: 'candy', key: 'nav.SweetKingdom', badge: 'hot', left: ['ev.leftTimes', 2], end: ['ev.endsOn', '12/24'] },
    { href: 'card-pack.html', ico: 'cards', key: 'nav.CardPack', left: ['ev.leftPacks', 5] },
    { href: 'blind-box.html', ico: 'chest', key: 'nav.BlindBox', left: ['ev.leftBoxes', 1] },
    { href: 'survival-spin.html', ico: 'spin', key: 'nav.SurvivalSpin', left: ['ev.leftSpins', 4] },
    { href: 'lucky-wheel.html', ico: 'wheel', key: 'nav.LuckyWheel', left: ['ev.leftSpins', 2] }
  ];

  /* ── 圖示（24 格線稿，currentColor） ── */
  var ICON = {
    summit: '<path d="M2 20 10 6l4 7 2-3 6 10ZM7 12l3 1.5L13 12M10 6V2h6l-2 1.5L16 5h-6"/>',
    shark: '<path d="M4 16C11 13 8 7 18 3c-2 4-2 9 1 13M2 17q2.5-2 5 0t5 0 5 0 5 0M2 21q2.5-2 5 0t5 0 5 0 5 0"/>',
    cat: '<path d="M4.2 11V4.2l4.3 2.5a9.6 9.6 0 0 1 7 0l4.3-2.5V11a7.8 8.3 0 1 1-15.6 0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 11.4v.9M15 11.4v.9M9.8 15.2c.8.9 1.6.9 2.2 0 .6.9 1.4.9 2.2 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    paw: '<path fill="currentColor" stroke="none" d="M6.2 13.9C8 12 9 9.8 12 9.8s4 2.2 5.8 4.1c3.7 3.8 1.9 8.1-1.9 7.5-1.4-.2-2.4-.9-3.9-.9s-2.5.7-3.9.9c-3.8.6-5.6-3.7-1.9-7.5Z"/><ellipse fill="currentColor" stroke="none" cx="3.3" cy="9" rx="2.15" ry="3" transform="rotate(-23 3.3 9)"/><ellipse fill="currentColor" stroke="none" cx="9" cy="5" rx="2.15" ry="3" transform="rotate(-9 9 5)"/><ellipse fill="currentColor" stroke="none" cx="15" cy="5" rx="2.15" ry="3" transform="rotate(9 15 5)"/><ellipse fill="currentColor" stroke="none" cx="20.7" cy="9" rx="2.15" ry="3" transform="rotate(23 20.7 9)"/>',
    home: '<path d="m3 11 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    sport: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10z"/>',
    gift: '<path d="M20 12v8H4v-8"/><path d="M2 7h20v5H2z"/><path d="M12 20V7"/><path d="M12 7c-2-4-6-3-5 0 1 1 5 0 5 0s4 1 5 0c1-3-3-4-5 0"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    down: '<path d="M12 4v12m0 0-4-4m4 4 4-4"/><path d="M5 20h14"/>',
    up: '<path d="M12 20V8m0 0-4 4m4-4 4 4"/><path d="M5 4h14"/>',
    bets: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    bag: '<path d="M4 8h16l-1.5 11h-13z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    friends: '<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2 20a5 5 0 0 1 10 0M12 20a5 5 0 0 1 10 0"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    chat: '<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>',
    swatch: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
    out: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c7 0 11 7 11 7a18 18 0 0 1-3.2 4M6.6 6.6A18 18 0 0 0 1 12s4 7 11 7a10.6 10.6 0 0 0 5.4-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    bank: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    coin: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pin: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    cake: '<path d="M4 21h16v-8H4z"/><path d="M4 16c2 1 4 1 5 0s3-1 4 0 3 1 5 0"/><path d="M12 13V9M12 6v.01"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M15 10h3M15 13h3"/>',
    panel: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18"/>',
    send: '<path d="m3 3 18 9-18 9 4-9z"/><path d="M7 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    fire: '<path d="M12 21c-3.9 0-7-2.6-7-6.4 0-3 1.8-5 3.4-6.4.2 1.9 1.2 3 2.4 3.4C11.2 8 12.3 5.2 14.6 3c.4 3 4.4 5.6 4.4 11 0 4-3.1 7-7 7z"/>',
    slots: '<rect x="3" y="6" width="15" height="13" rx="2"/><path d="M3 10h15M3 15h15M8 10v5M13 10v5"/><path d="M18 9.5 21 8v6"/>',
    live: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10.5 6-3.5v10l-6-3.5"/>',
    fish: '<path d="M2.5 12c2.3-3.7 5.4-5.5 9-5.5 3.2 0 5.6 1.9 7.2 5.5-1.6 3.6-4 5.5-7.2 5.5-3.6 0-6.7-1.8-9-5.5z"/><path d="m18.7 12 3-3.5v7z"/><path d="M9 8.5c1.2 2.2 1.2 4.8 0 7M6 11.5v.01M12 6.5l1.5-2.5h3"/>',
    pad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5v.01M18 14v.01"/>',
    ticket: '<path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6z"/><path d="m9.5 14.5 5-5M9.5 9.5v.01M14.5 14.5v.01"/>',
    candy: '<circle cx="12" cy="12" r="4"/><path d="M8.4 10.6 4 7.5v9l4.4-3.1M15.6 13.4l4.4 3.1v-9l-4.4 3.1"/>',
    cards: '<rect x="8" y="3" width="12" height="16" rx="2"/><path d="M5 6.5v12A2.5 2.5 0 0 0 7.5 21H15"/><path d="m14 7.5 2 3.5-2 3.5-2-3.5z"/>',
    chest: '<path d="M4 11V9.5C4 6.5 7.6 4 12 4s8 2.5 8 5.5V11"/><rect x="3" y="11" width="18" height="9" rx="1.5"/><path d="M10.5 11v3.5h3V11"/>',
    spin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/>',
    wheel: '<circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.3 7.3l11.4 11.4M17.7 7.3 6.3 18.7"/><path d="M10 2h4l-2 3z"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'size-[18px]') + ' shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }

  /* ── 導覽資料：尚未製作的頁面連到 v7 預定檔名 ── */
  function ic(n) { return IMG + 'icons/cms_v7_IMG' + n + '.webp'; }

  /* Page header art slots. Swap in the A12 scenes (IMG1690–1694, 1200px opaque WebP) here and drop
     fit: 'contain', which is only for the transparent character art used until then. */
  var PAGE_ART = {
    'check-in.html': { src: 'headers/cms_v7_IMG1690_header-checkin-1200.webp', pos: '100% 50%' },
    'referral.html': { src: 'headers/cms_v7_IMG1691_header-referral-1200.webp', pos: '100% 50%' },
    'security.html': { src: 'headers/cms_v7_IMG1692_header-security-1200.webp', pos: '100% 50%' },
    'about.html': { src: 'headers/cms_v7_IMG1693_header-about-1200.webp', pos: '100% 50%' },
    'sport.html': { src: 'headers/cms_v7_IMG1694_header-sport-1200.webp', pos: '100% 50%' }
  };
  function applyPageArt(root) {
    var a = PAGE_ART[page];
    if (!a) return;
    $$('img[data-page-art]', root).forEach(function (img) {
      if (a.fit) img.setAttribute('data-fit', a.fit);
      if (a.pos) img.style.objectPosition = a.pos;
      img.setAttribute('fetchpriority', 'high');
      if (img.getAttribute('src') !== IMG + a.src) img.src = IMG + a.src;
    });
  }
  var GROUPS = [
    { id: 'casino', key: 'grp.casino', items: [
      { href: 'index.html', key: 'nav.lobby', ico: 'home' },
      { href: 'hot-games.html', key: 'nav.hot', ico: 'fire' },
      { href: 'slot.html', key: 'cat.slot', ico: 'slots' },
      { href: 'live.html', key: 'cat.live', ico: 'live', tag: ['badge-live', 'LIVE'] },
      { href: 'fish.html', key: 'cat.fish', ico: 'fish' },
      { href: 'mini-games.html', key: 'cat.mini', ico: 'pad' }
    ] },
    { id: 'sport', key: 'grp.sport', items: [
      { href: 'sport.html', key: 'nav.sportBet', ico: 'sport', tag: ['badge-live', '32'] }
    ] },
    { id: 'event', key: 'grp.event', items: [{ href: 'events.html', key: 'events.all', ico: 'gift' }].concat(EVENTS.map(function (e) { return { href: e.href, key: e.key, ico: e.ico, tag: e.badge === 'new' ? ['badge-new', 'NEW'] : null }; })
      .concat([{ href: 'check-in.html', key: 'nav.Check-in', ico: 'cal' }])) },
    { id: 'promo', key: 'grp.promo', items: [
      { href: 'promotion.html', key: 'cat.promo', ico: 'ticket' },
      { href: 'mall.html', key: 'nav.mall', ico: 'bag' }
    ] },
    { id: 'me', key: 'grp.me', items: [
      { href: 'account.html', key: 'nav.overview', ico: 'user' },
      { href: 'betting-record.html', key: 'sidebar.bettingRecord', ico: 'bets' },
      { href: 'deposit-record.html', key: 'sidebar.depositRecord', ico: 'down' },
      { href: 'mall-record.html', key: 'sidebar.mallRecord', ico: 'bag' },
      { href: 'withdrawal-record.html', key: 'sidebar.withdrawalRecord', ico: 'up' },
      { href: 'profit-loss.html', key: 'sidebar.profitLoss', ico: 'chart' },
      { href: 'account-record.html', key: 'sidebar.accountRecord', ico: 'list' },
      { href: 'personal-info.html', key: 'sidebar.personalInfo', ico: 'card' },
      { href: 'security.html', key: 'sidebar.security', ico: 'shield' },
      { href: 'referral.html', key: 'nav.Referral', ico: 'friends' }
    ] }
  ];
  var ALIAS = { 'change-password.html': 'security.html', 'withdrawal-detail.html': 'withdrawal-record.html', 'deposit.html': 'account.html', 'withdrawal.html': 'account.html' };
  var EVENT_PAGES = ['events.html', 'check-in.html'].concat(EVENTS.map(function (e) { return e.href; }));
  var navPage = ALIAS.hasOwnProperty(page) ? ALIAS[page] : page;
  var ME_PAGES = ['account.html', 'betting-record.html', 'deposit-record.html', 'withdrawal-record.html', 'withdrawal-detail.html', 'mall-record.html', 'profit-loss.html', 'account-record.html', 'personal-info.html', 'security.html', 'change-password.html', 'referral.html', 'withdrawal.html'];

  /* ── 外框 ── */
  function logo(h, a) {
    return '<a href="index.html" class="flex shrink-0 items-center' + (a ? ' ' + a : '') + '"><img src="' + LOGO + '" alt="Bet100" width="314" height="104" class="' + h + ' w-auto" /></a>';
  }

  function navItem(it) {
    var on = it.href === navPage;
    return '<a class="nav-link" href="' + eventHref(it) + '"' + (on ? ' aria-current="page"' : '') + '><span class="ico">' + icon(it.ico, 'size-5') + '</span>' +
      '<span class="min-w-0 truncate" data-i18n="' + it.key + '">' + esc(t(it.key)) + '</span>' +
      (it.tag ? '<span class="badge ' + it.tag[0] + '">' + it.tag[1] + '</span>' : '') + icon('right', 'nav-chev size-3.5') + '</a>';
  }

  /* Promo tiles: accent gradient from skin tokens with Tubi art bleeding off the right edge. */
  function promoTile(o, lg) {
    return '<a class="promo-tile' + (lg ? ' promo-tile-lg' : '') + '" href="' + o.href + '">' +
      '<img class="promo-tile-art" src="' + IMG + 'tubi/' + o.art + '" alt="" width="' + o.w + '" height="' + o.h + '" loading="lazy" decoding="async" />' +
      '<b class="promo-tile-t" data-i18n="' + o.title + '">' + esc(t(o.title)) + '</b>' +
      (o.sub ? '<small class="promo-tile-s" data-i18n="' + o.sub + '">' + esc(t(o.sub)) + '</small>' : '') +
      (o.cta ? '<span class="btn btn-dark btn-sm promo-tile-cta" data-i18n="' + o.cta + '">' + esc(t(o.cta)) + '</span>' : '') + '</a>';
  }
  var SIDE_TILES = [
    { href: 'check-in.html', title: 'nav.Check-in', sub: 'tile.checkinSub', art: 'cms_v7_IMG1444_login-welcome.webp', w: 360, h: 280 },
    { href: 'mall.html', title: 'sidebar.bonusShop', sub: 'sidebar.viewBonuses', art: 'cms_v7_IMG1439_avatar-coins.webp', w: 192, h: 192 },
    { href: 'account.html', title: 'nav.vip', sub: 'tile.vipSub', art: 'cms_v7_IMG1443_avatar-crown.webp', w: 192, h: 192 }
  ];
  function sideTiles() {
    return '<div data-sb-full class="mb-1 grid gap-2">' + SIDE_TILES.map(function (o) { return promoTile(o); }).join('') + '</div>';
  }

  function sbToggle() {
    var mini = load('v7.sb', '') === 'mini';
    var key = mini ? 'sb.expand' : 'sb.collapse';
    return '<button type="button" data-sb-toggle aria-expanded="' + !mini + '" aria-controls="v7-sidebar" class="icon-btn icon-btn-sm icon-btn-ghost max-dt:hidden" data-i18n-aria="' + key + '" aria-label="' + esc(t(key)) + '" title="' + esc(t(key)) + '">' + icon('panel', 'size-[18px]') + '</button>';
  }
  function applySb() {
    var mini = load('v7.sb', '') === 'mini';
    if (mini) document.documentElement.setAttribute('data-sb', 'mini'); else document.documentElement.removeAttribute('data-sb');
    $$('#v7-sidebar .nav-link').forEach(function (a) {
      var lab = a.querySelector('[data-i18n]');
      var badge = a.querySelector('.badge');
      a.removeAttribute('title');
      if (mini && lab) a.setAttribute('aria-label', lab.textContent + (badge ? ' ' + badge.textContent : '')); else a.removeAttribute('aria-label');
    });
    sbTip(null);
  }
  /* 收合側欄的項目名稱提示：側欄本身 overflow-y:auto 會裁掉絕對定位的提示，所以掛在 body 以 fixed 定位 */
  var tipEl = null;
  function sbTip(a) {
    if (!a) { if (tipEl) tipEl.hidden = true; return; }
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'sb-tip'; tipEl.setAttribute('aria-hidden', 'true'); document.body.appendChild(tipEl); }
    var lab = a.querySelector('[data-i18n]');
    tipEl.textContent = lab ? lab.textContent : a.textContent.trim();
    var r = a.getBoundingClientRect();
    tipEl.style.top = Math.round(r.top + r.height / 2) + 'px';
    var side = a.closest('#v7-sidebar');
    tipEl.style.left = Math.round((side ? side.getBoundingClientRect().right : r.right) + 6) + 'px';
    tipEl.hidden = false;
  }
  function sbTipTarget(el) {
    if (document.documentElement.getAttribute('data-sb') !== 'mini' || !matchMedia('(min-width: 861px)').matches) return null;
    return el && el.closest ? el.closest('#v7-sidebar .nav-link') : null;
  }
  document.addEventListener('focusin', function (e) { var a = sbTipTarget(e.target); if (a && a.matches(':focus-visible')) sbTip(a); else sbTip(null); });
  document.addEventListener('focusout', function (e) {
    sbTip(null);
    var w = e.target.closest && e.target.closest('[data-search-wrap]');
    if (w && !(e.relatedTarget && w.contains(e.relatedTarget)) && !$('#v7-search-pop').hidden) searchOpen(false);
  });
  document.addEventListener('mouseover', function (e) { var a = sbTipTarget(e.target); if (a) sbTip(a); else if (tipEl && !tipEl.hidden && !sbTipTarget(document.activeElement)) sbTip(null); });
  document.addEventListener('scroll', function () { sbTip(null); }, true);

  function sidebarInner(prefix) {
    var closed = loadJSON('v7.navClosed', []);
    var groups = GROUPS.map(function (g) {
      var open = closed.indexOf(g.id) < 0;
      var id = prefix + '-ng-' + g.id;
      return '<div class="nav-panel"><button type="button" class="nav-title" data-nav-group="' + g.id + '" aria-expanded="' + open + '" aria-controls="' + id + '">' +
        '<span data-i18n="' + g.key + '">' + esc(t(g.key)) + '</span>' + icon('chev', 'chev size-3.5') + '</button>' +
        '<div class="nav-items' + (open ? '' : ' closed') + '" id="' + id + '"><div>' + g.items.map(navItem).join('') + '</div></div></div>';
    }).join('');
    var loc = I.current();
    var names = { zh: '中文', en: 'English', ko: '한국어', th: 'ไทย' };
    var skin = shownSkin || load('v7.skin', SKIN_DEFAULT);
    if (SKINS.indexOf(skin) < 0) skin = SKIN_DEFAULT;
    return '<div class="flex min-h-full flex-col">' +
      '<div data-sb-top class="flex items-center justify-between gap-2 pb-3"><div data-sb-full>' + logo('-my-1 -ml-1 h-10') + '</div>' + (prefix === 'sb' ? sbToggle() : '') + '</div>' +
      (prefix === 'dr' && !authed() ? '<div class="mb-2.5 grid grid-cols-2 gap-2"><button type="button" data-open-login class="btn btn-dark btn-sm">' + tx('auth.login') + '</button><button type="button" data-open-register class="btn btn-gold btn-sm">' + tx('auth.register') + '</button></div>' : '') +
      sideTiles() +
      '<nav class="mt-2.5 grid gap-2.5" data-i18n-aria="nav.main" aria-label="' + esc(t('nav.main')) + '">' + groups + '</nav>' +
      '<div data-sb-foot class="mt-auto grid gap-1 border-t border-line bg-bg-1">' +
      '<label class="nav-link ring-within relative cursor-pointer"><span class="ico">' + icon('globe') + '</span><span class="sr-only" data-i18n="ui.lang">' + esc(t('ui.lang')) + '</span>' +
      '<select data-locale class="absolute inset-0 cursor-pointer opacity-0">' + (I.visible().indexOf(loc) < 0 ? '<option value="" disabled selected hidden></option>' : '') + I.visible().map(function (l) { return '<option value="' + l + '"' + (l === loc ? ' selected' : '') + '>' + names[l] + '</option>'; }).join('') + '</select>' +
      '<span>' + names[loc] + '</span>' + icon('chev', 'ml-auto size-3.5 text-text-dim') + '</label>' +
      '<label class="nav-link ring-within relative cursor-pointer"><span class="ico">' + icon('swatch') + '</span><span class="sr-only" data-i18n="ui.skin">' + esc(t('ui.skin')) + '</span>' +
      '<select data-skin-select class="absolute inset-0 cursor-pointer opacity-0">' + SKINS.map(function (s) { return '<option value="' + s + '"' + (s === skin ? ' selected' : '') + ' data-i18n="skin.' + s + '">' + esc(t('skin.' + s)) + '</option>'; }).join('') + '</select>' +
      '<span data-skin-name data-i18n="skin.' + skin + '">' + esc(t('skin.' + skin)) + '</span>' + icon('chev', 'ml-auto size-3.5 text-text-dim') + '</label>' +
      '<button type="button" data-cs class="nav-link w-full border-0 bg-transparent text-left"' + (page === 'about.html' ? ' data-current' : '') + '><span class="ico">' + icon('chat') + '</span>' + tx('notice.liveChat') + '</button>' +
      '</div></div>';
  }

  /* Desktop top nav: one row that scrolls sideways when it doesn't fit (data-more adds the edge fade). */
  var TOP_NAV = [
    { href: 'index.html', key: 'nav.lobby' },
    { href: 'slot.html', key: 'cat.slot' },
    { href: 'live.html', key: 'cat.live' },
    { href: 'sport.html', key: 'cat.sport' },
    { href: 'fish.html', key: 'cat.fish' },
    { href: 'mini-games.html', key: 'cat.mini' },
    { href: 'promotion.html', key: 'cat.promo' },
    { href: 'account.html', key: 'nav.vip', badge: 'NEW' },
    { href: 'events.html', key: 'cat.event', match: EVENT_PAGES },
    { href: 'mall.html', key: 'nav.mall' }
  ];
  function topNav() {
    return '<nav class="top-nav max-dt:hidden" data-top-nav data-i18n-aria="nav.top" aria-label="' + esc(t('nav.top')) + '">' + TOP_NAV.map(function (it) {
      var on = it.match ? it.match.indexOf(page) >= 0 : it.href === page;
      return '<a class="top-link" href="' + it.href + '"' + (on ? ' aria-current="page"' : '') + '>' + tx(it.key) + (it.badge ? '<span class="badge badge-new top-badge">' + it.badge + '</span>' : '') + '</a>';
    }).join('') + '</nav>';
  }
  function syncTopNav() {
    var n = $('[data-top-nav]');
    if (n) n.toggleAttribute('data-more', n.scrollWidth - n.scrollLeft > n.clientWidth + 2);
  }
  function topSearch() {
    var q = new URLSearchParams(location.search).get('q') || '';
    return '<div class="relative max-dt:hidden" data-search-wrap>' +
      '<button type="button" class="icon-btn icon-btn-ghost" data-search-toggle aria-expanded="false" aria-controls="v7-search-pop" data-i18n-aria="ui.search" aria-label="' + esc(t('ui.search')) + '">' + icon('search', 'size-5') + '</button>' +
      '<div id="v7-search-pop" class="search-pop" hidden>' +
      '<form action="hot-games.html" role="search" class="relative">' +
      '<span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim">' + icon('search', 'size-4') + '</span>' +
      '<input name="q" type="search" data-top-search value="' + esc(q) + '" data-i18n-placeholder="ui.search" placeholder="' + esc(t('ui.search')) + '" data-i18n-aria="ui.search" aria-label="' + esc(t('ui.search')) + '" class="field pl-10 pr-11" />' +
      '<kbd class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-sm border border-line bg-bg-2 px-1.5 text-xs font-semibold text-text-dim">/</kbd></form></div></div>';
  }
  function searchOpen(open, refocus) {
    var b = $('[data-search-toggle]');
    var pop = $('#v7-search-pop');
    if (!b || !pop) return;
    pop.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    if (open) { var s = $('[data-top-search]', pop); s.focus(); s.select(); }
    else if (refocus) b.focus();
  }

  function topBar() {
    var right = authed()
      ? '<p class="num grid text-right text-xs text-text-dim max-sm:hidden">' + tx('wallet.points') + '<b class="text-sm text-text">' + USER.points + '</b></p>' +
        '<a href="account.html" class="btn btn-dark num px-3 max-[420px]:px-2.5"><small class="text-xs font-semibold text-text-mid">₩</small>' + fmt(USER.balance) + '</a>' +
        '<a class="btn btn-gold max-[420px]:px-3" href="deposit.html">' + tx('nav.deposit') + '</a>' +
        '<button type="button" class="icon-btn max-dt:hidden" data-bell aria-haspopup="dialog" aria-expanded="false" data-i18n-aria="ui.notice" aria-label="' + esc(t('ui.notice')) + '">' + icon('bell') + (load('v7.notifSeen', '') ? '' : '<i data-bell-dot class="absolute right-2.5 top-2.5 size-[7px] rounded-full bg-live ring-2 ring-bg-2"></i>') + '</button>' +
        '<a href="account.html" class="icon-btn rounded-full border-line-hi bg-bg-3 font-extrabold text-gold-hi max-dt:hidden" data-i18n-aria="nav.account" aria-label="' + esc(t('nav.account')) + '">' + esc(USER.name.charAt(0).toUpperCase()) + '</a>'
      : '<button type="button" data-open-login class="btn btn-ghost">' + tx('auth.login') + '</button><button type="button" data-open-register class="btn btn-gold max-[420px]:hidden">' + tx('auth.register') + '</button>';
    return '<div class="flex h-full items-center gap-3 px-3 dt:gap-4 dt:px-6">' +
      '<button type="button" data-open-drawer class="icon-btn icon-btn-ghost -ml-1.5 dt:hidden" data-i18n-aria="nav.openMenu" aria-label="' + esc(t('nav.openMenu')) + '">' + icon('menu', 'size-5') + '</button>' +
      '<div class="dt:hidden">' + logo('-my-0.5 -ml-1 h-8', 'min-h-11') + '</div>' +
      topNav() +
      '<div class="ml-auto flex flex-none items-center gap-2">' + topSearch() +
      '<a href="promotion.html" class="icon-btn icon-btn-ghost max-dt:hidden" data-i18n-aria="cat.promo" aria-label="' + esc(t('cat.promo')) + '">' + icon('gift', 'size-5') + '</a>' +
      '<span class="mx-1 h-6 w-px bg-line max-dt:hidden" aria-hidden="true"></span>' + right + '</div></div>';
  }

  function footer() {
    return '<div class="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line px-3 py-6 text-xs text-text-dim dt:px-6">' +
      '<nav class="flex flex-wrap gap-x-4" data-i18n-aria="footer.nav" aria-label="' + esc(t('footer.nav')) + '">' +
      '<a class="inline-flex min-h-11 items-center hover:text-text" href="about.html">' + tx('about.title') + '</a>' +
      '<a class="inline-flex min-h-11 items-center hover:text-text" href="referral.html">' + tx('nav.Referral') + '</a>' +
      '<a class="inline-flex min-h-11 items-center hover:text-text" href="security.html">' + tx('sidebar.security') + '</a>' +
      '<button type="button" data-cs class="inline-flex min-h-11 items-center border-0 bg-transparent p-0 hover:text-text">' + tx('notice.liveChat') + '</button></nav>' +
      '<p>' + tx('footer.copy') + '</p></div>';
  }

  function tabbar() {
    function it(href, key, ico, on) {
      return '<a class="tab-item" href="' + href + '"' + (on ? ' aria-current="page"' : '') + '>' + icon(ico, 'size-[22px]') + tx(key) + '</a>';
    }
    return '<nav class="grid h-full grid-cols-5" data-i18n-aria="nav.quick" aria-label="' + esc(t('nav.quick')) + '">' +
      it('index.html', 'nav.lobby', 'home', page === 'index.html') +
      it('sport.html', 'cat.sport', 'sport', page === 'sport.html') +
      '<a class="tab-item tab-dep" href="deposit.html"' + (page === 'deposit.html' ? ' aria-current="page"' : '') + '><span class="c">' + icon('down', 'size-[22px]') + '</span>' + tx('nav.deposit') + '</a>' +
      it('events.html', 'cat.event', 'gift', EVENT_PAGES.indexOf(page) >= 0) +
      it('account.html', 'nav.me', 'user', ME_PAGES.indexOf(page) >= 0) + '</nav>';
  }

  var RAIL_TILES = [
    { href: 'slot.html', title: 'tile.topSlots', cta: 'home.playNow', art: 'cms_v7_IMG1450_jackpot.webp', w: 448, h: 560 },
    { href: 'live.html', title: 'tile.liveTables', cta: 'tile.joinAction', art: 'cms_v7_IMG1445_vip-toast.webp', w: 240, h: 240 },
    { href: 'account.html', title: 'tile.loyalty', cta: 'tile.benefits', art: 'cms_v7_IMG1443_avatar-crown.webp', w: 192, h: 192 },
    { href: 'sport.html', title: 'nav.sportBet', cta: 'tile.betNow', art: 'cms_v7_IMG1438_avatar-whistle.webp', w: 192, h: 192 }
  ];
  function rail() {
    var evs = '<section class="rail-card"><h2>' + tx('rail.myEvents') + '<a class="text-xs font-bold text-text-mid hover:text-text" href="events.html">' + tx('ui.viewAll') + '</a></h2><ul class="rail-list">' +
      EVENTS.map(function (e) {
        return '<li><a href="' + eventHref(e) + '"><span class="ico">' + icon(e.ico, 'size-5') + '</span><span class="min-w-0 flex-1"><b data-i18n="' + e.key + '">' + esc(t(e.key)) + '</b><small class="num font-bold text-gold-hi">' + (e.preview || !authed() ? evSchedule(e) : txn(e.left[0], e.left[1])) + '</small></span></a></li>';
      }).join('') +
      '<li><a href="check-in.html"><span class="ico">' + icon('cal', 'size-5') + '</span><span class="min-w-0 flex-1"><b data-i18n="nav.Check-in">' + esc(t('nav.Check-in')) + '</b><small>' + txn('checkin.streak', CI_STREAK) + '</small></span></a></li></ul></section>';
    var tiles = '<div class="grid gap-3">' + RAIL_TILES.map(function (o) { return promoTile(o, true); }).join('') + '</div>';
    return evs + tiles;
  }

  function renderShell() {
    var side = $('#v7-sidebar');
    if (side) { side.innerHTML = sidebarInner('sb'); applySb(); }
    var head = $('#v7-header');
    if (head) {
      head.innerHTML = topBar();
      var tn = $('[data-top-nav]', head);
      if (tn) {
        var cur = $('[aria-current]', tn);
        if (cur && cur.offsetLeft + cur.offsetWidth > tn.clientWidth) tn.scrollLeft = cur.offsetLeft - 24;
        tn.addEventListener('scroll', syncTopNav, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(syncTopNav).observe(tn); else syncTopNav();
      }
    }
    var foot = $('#v7-footer');
    if (foot) foot.innerHTML = footer();
    var tb = $('#v7-tabbar');
    if (tb) tb.innerHTML = tabbar();
    var main = $('#main');
    if (main && foot && main.parentNode === foot.parentNode) {
      var r = $('#v7-rail');
      if (!r) {
        r = document.createElement('aside');
        r.id = 'v7-rail';
        main.parentNode.classList.add('v7-col');
        main.parentNode.insertBefore(r, foot);
      }
      r.setAttribute('aria-label', t('rail.label'));
      r.innerHTML = rail();
    }
    csFab();
  }

  /* ── dialog 共用 ── */
  function dialog(id, cls, inner) {
    var d = document.getElementById(id);
    if (!d) {
      d = document.createElement('dialog');
      d.id = id;
      d.className = 'v7-dialog ' + cls;
      document.body.appendChild(d);
      d.addEventListener('click', function (e) { if (e.target === d && !d.hasAttribute('data-busy')) d.close(); });
    }
    d.innerHTML = inner;
    return d;
  }
  function closeBtn(extra) {
    return '<button type="button" data-close class="icon-btn icon-btn-ghost ' + (extra || '') + '" data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x', 'size-5') + '</button>';
  }

  function openDrawer() {
    var d = dialog('v7-drawer', 'v7-drawer m-0 h-svh max-h-none w-[min(300px,86vw)] max-w-none overflow-y-auto border-0 border-r border-line bg-bg-1 px-3 pb-6 pt-4 text-text',
      '<div class="absolute right-2 top-2">' + closeBtn() + '</div>' + sidebarInner('dr'));
    d.showModal();
  }

  function notice(titleKey, bodyKey, vars) {
    var d = dialog('v7-notice', 'm-auto w-[min(400px,calc(100vw-32px))] rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
      '<div class="p-5"><h2 class="text-h3" data-i18n="' + titleKey + '">' + esc(t(titleKey)) + '</h2>' +
      '<p class="mt-2 text-sm text-text-mid">' + esc(t(bodyKey, vars)) + '</p>' +
      '<div class="mt-5 flex justify-end"><button type="button" data-close autofocus class="btn btn-gold">' + tx('common.confirm') + '</button></div></div>');
    d.showModal();
  }

  function field(id, key, type, ac, extra) {
    return '<div class="mb-2"><label for="' + id + '" class="field-label" data-i18n="' + key + '">' + esc(t(key)) + '</label>' +
      '<input id="' + id + '" type="' + type + '" autocomplete="' + ac + '" aria-describedby="' + id + '-err" class="field" ' + (extra || '') + ' />' +
      '<p id="' + id + '-err" class="field-err"></p></div>';
  }
  function setErr(form, id, key) {
    var el = $('#' + id, form);
    el.setAttribute('aria-invalid', key ? 'true' : 'false');
    var p = $('#' + id + '-err', form);
    p.textContent = key ? t(key) : '';
    if (key) p.setAttribute('data-i18n', key); else p.removeAttribute('data-i18n');
    return !key;
  }

  function openAuth(mode) {
    var reg = mode === 'register';
    var titleKey = reg ? 'auth.register' : 'auth.login';
    var d = dialog('v7-login', 'm-auto max-h-[calc(100svh-32px)] w-[min(400px,calc(100vw-32px))] overflow-y-auto rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
      '<div class="auth-art" aria-hidden="true"><img src="' + IMG + 'tubi/cms_v7_IMG1446_login-airlock.webp" alt="" width="1000" height="466" class="auth-art-bg" /><img src="' + IMG + 'tubi/cms_v7_IMG1444_login-welcome.webp" alt="" width="360" height="280" class="auth-art-tubi" /></div>' +
      '<form method="dialog" novalidate class="p-6" data-auth-mode="' + (reg ? 'register' : 'login') + '">' +
      '<div class="mb-4 flex items-start justify-between gap-4"><div>' + logo('-ml-1 h-8') +
      '<h2 class="mt-2 text-h2" data-i18n="' + titleKey + '">' + esc(t(titleKey)) + '</h2></div>' + closeBtn('-mr-2 -mt-2') + '</div>' +
      '<div class="seg mb-5" role="group" data-i18n-aria="auth.modeLabel" aria-label="' + esc(t('auth.modeLabel')) + '">' +
      '<button type="button" data-auth-switch="login" aria-pressed="' + !reg + '">' + tx('auth.login') + '</button>' +
      '<button type="button" data-auth-switch="register" aria-pressed="' + reg + '">' + tx('auth.register') + '</button></div>' +
      (reg
        ? field('reg-user', 'auth.username', 'text', 'username', 'autocapitalize="none" spellcheck="false"') + field('reg-pass', 'auth.password', 'password', 'new-password') + field('reg-pass2', 'auth.confirm', 'password', 'new-password') +
          '<p class="mb-5 text-xs text-text-mid" data-i18n="auth.registerNote">' + esc(t('auth.registerNote')) + '</p>'
        : field('login-user', 'auth.username', 'text', 'username', 'autocapitalize="none" spellcheck="false"') + field('login-pass', 'auth.password', 'password', 'current-password') +
          '<p class="mb-5 text-xs text-text-mid" data-i18n="auth.mockNote">' + esc(t('auth.mockNote')) + '</p>') +
      '<div class="grid grid-cols-2 gap-3"><button type="button" data-close class="btn btn-ghost btn-lg">' + tx('auth.cancel') + '</button>' +
      '<button type="submit" value="ok" class="btn btn-gold btn-lg">' + tx(titleKey) + '</button></div>' +
      '<p class="mt-4 text-center text-sm text-text-mid">' + tx(reg ? 'auth.haveAccount' : 'auth.noAccount') + ' ' +
      '<button type="button" data-auth-switch="' + (reg ? 'login' : 'register') + '" class="min-h-11 border-0 bg-transparent p-0 font-bold text-gold-hi underline-offset-4 hover:underline">' + tx(reg ? 'auth.login' : 'auth.register') + '</button></p></form>');
    var form = $('form', d);
    $$('[data-auth-switch]', d).forEach(function (b) {
      b.addEventListener('click', function () {
        var next = b.getAttribute('data-auth-switch');
        if (next === (reg ? 'register' : 'login')) return;
        openAuth(next);
        var first = $('[data-auth-switch="' + next + '"][aria-pressed]', d);
        if (first) first.focus();
      });
    });
    form.addEventListener('submit', function (e) {
      var ok;
      if (reg) {
        var p1 = $('#reg-pass', form).value, p2 = $('#reg-pass2', form).value;
        ok = setErr(form, 'reg-user', $('#reg-user', form).value.trim() ? '' : 'auth.errUser') &
          setErr(form, 'reg-pass', p1 ? '' : 'auth.errPass') &
          setErr(form, 'reg-pass2', !p2 ? 'auth.errConfirm' : p1 && p1 !== p2 ? 'auth.errMismatch' : '');
      } else {
        ok = setErr(form, 'login-user', $('#login-user', form).value.trim() ? '' : 'auth.errUser') & setErr(form, 'login-pass', $('#login-pass', form).value ? '' : 'auth.errPass');
      }
      if (!ok) { e.preventDefault(); var bad = $('[aria-invalid="true"]', form); if (bad) bad.focus(); return; }
      save('v7.auth', '1');
      setTimeout(refreshAuth, 0);
    });
    $$('input', form).forEach(function (inp) {
      inp.addEventListener('input', function () { if (inp.getAttribute('aria-invalid') === 'true') setErr(form, inp.id, ''); });
    });
    if (!d.open) d.showModal();
  }
  function openLogin() { openAuth('login'); }

  function refreshAuth() {
    renderShell();
    I.apply();
    pageInit(true);
    var target = $$('main h1').filter(function (h) { return h.offsetParent; })[0] || $('#main');
    if (target) { if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.focus(); }
  }

  /* ── 客服：聯絡方式 dialog、本機示範聊天視窗、可上下拖曳的浮動鈕 ── */
  var CS_TG = 'https://t.me/win10096cs';
  var CS_MAIL = 'support@bet100.gg';
  function openCs() {
    function row(tag, attrs, ico, titleKey, desc) {
      return '<' + tag + ' ' + attrs + ' class="card flex min-h-16 w-full items-center gap-3 text-left">' +
        '<span class="grid size-10 flex-none place-items-center rounded-sm bg-bg-3 text-gold">' + icon(ico, 'size-5') + '</span>' +
        '<span class="min-w-0 flex-1"><b class="block" data-i18n="' + titleKey + '">' + esc(t(titleKey)) + '</b><small class="block truncate text-xs text-text-dim">' + desc + '</small></span>' + icon('right', 'size-4 text-text-dim') + '</' + tag + '>';
    }
    var d = dialog('v7-cs', 'm-auto w-[min(400px,calc(100vw-32px))] rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
      '<div class="p-5"><div class="mb-4 flex items-center justify-between gap-3"><h2 class="text-h3" data-i18n="cs.title">' + esc(t('cs.title')) + '</h2>' + closeBtn('-mr-2') + '</div>' +
      '<div class="grid gap-2">' +
      row('button', 'type="button" data-chat-open autofocus', 'chat', 'cs.liveChatTitle', tx('cs.liveChatDesc')) +
      row('a', 'href="' + CS_TG + '" target="_blank" rel="noopener"', 'send', 'cs.telegramTitle', tx('cs.telegramDesc')) +
      row('a', 'href="mailto:' + CS_MAIL + '"', 'mail', 'cs.emailTitle', CS_MAIL) + '</div></div>');
    d.showModal();
  }

  var chatEl = null;
  function chatMsg(kind, key) {
    var body = $('[data-chat-body]', chatEl);
    var m = document.createElement('p');
    m.className = 'cs-msg cs-msg-' + kind;
    if (key) { m.setAttribute('data-i18n', key); m.textContent = t(key); } else m.textContent = arguments[2];
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  }
  function openChat() {
    var cs = document.getElementById('v7-cs');
    if (cs && cs.open) cs.close();
    if (!chatEl) {
      chatEl = document.createElement('section');
      chatEl.className = 'cs-chat';
      chatEl.setAttribute('role', 'dialog');
      chatEl.setAttribute('aria-labelledby', 'cs-chat-title');
      chatEl.innerHTML =
        '<div class="flex flex-none items-center gap-3 border-b border-line bg-bg-2 px-3.5 py-2.5">' +
        '<span class="grid size-9 flex-none place-items-center rounded-full bg-bg-3 text-gold">' + icon('chat', 'size-[18px]') + '</span>' +
        '<div class="min-w-0 flex-1"><h2 id="cs-chat-title" class="truncate text-sm font-extrabold" data-i18n="cs.liveChatTitle">' + esc(t('cs.liveChatTitle')) + '</h2>' +
        '<p class="flex items-center gap-1.5 text-xs font-bold text-win"><i class="size-1.5 rounded-full bg-win"></i>' + tx('cs.chatOnline') + '</p></div>' +
        '<button type="button" data-chat-min aria-expanded="true" class="icon-btn icon-btn-sm icon-btn-ghost" data-i18n-aria="cs.chatMinimize" aria-label="' + esc(t('cs.chatMinimize')) + '">' + icon('minus', 'size-4') + '</button>' +
        '<button type="button" data-chat-close class="icon-btn icon-btn-sm icon-btn-ghost" data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x', 'size-4') + '</button></div>' +
        '<p class="flex-none border-b border-line bg-bg-0 px-3.5 py-1.5 text-xs text-text-dim" data-i18n="cs.demoNote">' + esc(t('cs.demoNote')) + '</p>' +
        '<div data-chat-body role="log" aria-live="polite" data-i18n-aria="cs.chatLog" aria-label="' + esc(t('cs.chatLog')) + '" class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-3.5"></div>' +
        '<form data-chat-form class="flex flex-none gap-2 border-t border-line p-2.5">' +
        '<input data-chat-input type="text" autocomplete="off" enterkeyhint="send" class="field flex-1" data-i18n-placeholder="cs.chatPlaceholder" placeholder="' + esc(t('cs.chatPlaceholder')) + '" data-i18n-aria="cs.chatPlaceholder" aria-label="' + esc(t('cs.chatPlaceholder')) + '" />' +
        '<button type="submit" class="btn btn-gold min-h-12 px-3.5" data-i18n-aria="cs.chatSend" aria-label="' + esc(t('cs.chatSend')) + '">' + icon('send', 'size-[18px]') + '</button></form>';
      document.body.appendChild(chatEl);
      chatMsg('bot', 'cs.chatGreeting');
      $('[data-chat-form]', chatEl).addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = $('[data-chat-input]', chatEl);
        var v = inp.value.trim();
        if (!v) { inp.focus(); return; }
        chatMsg('user', '', v);
        inp.value = '';
        setTimeout(function () { if (chatEl) chatMsg('bot', 'cs.chatAutoReply'); }, 700);
      });
      $('[data-chat-min]', chatEl).addEventListener('click', function () {
        var min = !chatEl.hasAttribute('data-min');
        chatEl.toggleAttribute('data-min', min);
        this.setAttribute('aria-expanded', String(!min));
        var k = min ? 'cs.chatExpand' : 'cs.chatMinimize';
        this.setAttribute('data-i18n-aria', k);
        this.setAttribute('aria-label', t(k));
      });
      $('[data-chat-close]', chatEl).addEventListener('click', closeChat);
      chatEl.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeChat(); } });
    }
    chatEl.hidden = false;
    chatEl.removeAttribute('data-min');
    var mb = $('[data-chat-min]', chatEl);
    mb.setAttribute('aria-expanded', 'true'); mb.setAttribute('data-i18n-aria', 'cs.chatMinimize'); mb.setAttribute('aria-label', t('cs.chatMinimize'));
    var fab = document.getElementById('v7-cs-fab');
    if (fab) fab.hidden = true;
    $('[data-chat-input]', chatEl).focus();
  }
  function closeChat() {
    if (!chatEl) return;
    chatEl.hidden = true;
    var fab = document.getElementById('v7-cs-fab');
    if (fab) { fab.hidden = false; fab.focus(); }
  }

  /* 浮動鈕：位移超過 6px 才算拖曳；位置以視窗高度比例存 v7.csY，範圍夾在頁首與手機 tabbar 之間 */
  function csFab() {
    var b = document.getElementById('v7-cs-fab');
    if (b) { b.setAttribute('aria-label', t('notice.liveChat')); b.title = t('cs.fabMove'); return; }
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'v7-cs-fab';
    b.className = 'cs-fab';
    b.setAttribute('data-i18n-aria', 'notice.liveChat');
    b.setAttribute('aria-label', t('notice.liveChat'));
    b.title = t('cs.fabMove');
    b.innerHTML = icon('chat', 'size-6');
    document.body.appendChild(b);
    function bounds() {
      var head = $('#v7-header');
      var top = (head ? Math.max(0, head.getBoundingClientRect().bottom) : 0) + 8;
      var tb = $('#v7-tabbar');
      var bottom = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().top : window.innerHeight;
      return { min: top, max: bottom - 12 - b.offsetHeight };
    }
    function place(y) {
      var r = bounds();
      y = Math.max(r.min, Math.min(r.max, y));
      b.style.top = y + 'px';
      b.style.bottom = 'auto';
    }
    function restore() {
      var v = parseFloat(load('v7.csY', ''));
      if (v > 0 && v < 1) place(v * window.innerHeight); else { b.style.top = ''; b.style.bottom = ''; }
    }
    restore();
    window.addEventListener('resize', restore);
    var drag = null, moved = false;
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      drag = { y: e.clientY, top: b.getBoundingClientRect().top };
      moved = false;
      try { b.setPointerCapture(e.pointerId); } catch (err) { /* 舊瀏覽器 */ }
    });
    b.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dy = e.clientY - drag.y;
      if (!moved && Math.abs(dy) < 6) return;
      moved = true;
      b.setAttribute('data-dragging', '');
      place(drag.top + dy);
    });
    function end() {
      if (!drag) return;
      if (moved) save('v7.csY', String(b.getBoundingClientRect().top / window.innerHeight));
      b.removeAttribute('data-dragging');
      drag = null;
    }
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', end);
    b.addEventListener('click', function (e) { if (moved) { moved = false; e.preventDefault(); return; } openChat(); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      place(b.getBoundingClientRect().top + (e.key === 'ArrowUp' ? -24 : 24));
      save('v7.csY', String(b.getBoundingClientRect().top / window.innerHeight));
    });
    /* scroll-padding 只涵蓋浮鈕預設位置；拖曳後或焦點元素原本就在視窗內時，鍵盤焦點落在浮鈕底下需另外捲開 */
    document.addEventListener('focusin', function (e) {
      var el = e.target;
      if (b.hidden || el === b || !el.getBoundingClientRect || el.closest('dialog, .cs-chat')) return;
      requestAnimationFrame(function () {
        if (document.activeElement !== el || !el.matches(':focus-visible')) return;
        var f = b.getBoundingClientRect(), r = el.getBoundingClientRect();
        if (r.height > window.innerHeight / 2 || r.right <= f.left || r.left >= f.right || r.bottom <= f.top || r.top >= f.bottom) return;
        var below = f.top + f.height / 2 > window.innerHeight / 2;
        window.scrollBy(0, below ? r.bottom - f.top + 8 : r.top - f.bottom - 8);
      });
    });
  }

  /* ── toast（不搶焦點） ── */
  /* 通知面板：預覽站沒有通知來源，NOTICES 為空時顯示空狀態；面板 fixed 定位在鈴鐺下方，點外面／Esc／再按鈴鐺關閉。 */
  var NOTICES = [];
  var notifEl = null, notifBell = null;
  function closeNotif(refocus) {
    if (!notifEl) return;
    notifEl.remove(); notifEl = null;
    document.removeEventListener('pointerdown', notifOutside, true);
    document.removeEventListener('keydown', notifKey, true);
    window.removeEventListener('resize', closeNotifNoFocus);
    if (notifBell) { notifBell.setAttribute('aria-expanded', 'false'); if (refocus) notifBell.focus(); }
  }
  function closeNotifNoFocus() { closeNotif(false); }
  function notifOutside(e) { if (notifEl && !notifEl.contains(e.target) && !e.target.closest('[data-bell]')) closeNotif(false); }
  function notifKey(e) { if (e.key === 'Escape') { e.stopPropagation(); closeNotif(true); } }
  function toggleNotif(bell) {
    if (notifEl) { closeNotif(true); return; }
    notifBell = bell;
    save('v7.notifSeen', '1');
    $$('[data-bell-dot]').forEach(function (d) { d.remove(); });
    var r = bell.getBoundingClientRect();
    notifEl = document.createElement('div');
    notifEl.id = 'v7-notif';
    notifEl.setAttribute('role', 'dialog');
    notifEl.setAttribute('aria-labelledby', 'v7-notif-title');
    notifEl.className = 'fixed z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-lg border border-line-hi bg-bg-1 shadow-(--sh-pop)';
    notifEl.style.top = Math.round(r.bottom + 8) + 'px';
    notifEl.style.right = Math.max(12, Math.round(window.innerWidth - r.right)) + 'px';
    var list = NOTICES.length
      ? '<ul class="max-h-[min(420px,60vh)] overflow-y-auto">' + NOTICES.map(function (n) { return '<li class="border-b border-line px-4 py-3 last:border-0"><p class="text-sm font-bold">' + esc(n.title) + '</p><p class="mt-1 text-xs text-text-mid">' + esc(n.body) + '</p></li>'; }).join('') + '</ul>'
      : '<div class="flex flex-col items-center px-6 pb-7 pt-6 text-center">' +
          '<span class="grid size-14 place-items-center rounded-full border border-line-hi bg-bg-2 text-gold-hi">' + icon('bell', 'size-6') + '</span>' +
          '<p class="mt-3 text-h3 font-extrabold" data-i18n="notif.emptyTitle">' + esc(t('notif.emptyTitle')) + '</p>' +
          '<p class="mt-1.5 text-sm text-text-mid" data-i18n="notif.emptyBody">' + esc(t('notif.emptyBody')) + '</p>' +
          '<a href="promotion.html" class="btn btn-dark btn-sm mt-4" data-i18n="notif.seePromos">' + esc(t('notif.seePromos')) + '</a>' +
        '</div>';
    notifEl.innerHTML =
      '<div class="flex items-center justify-between gap-3 border-b border-line px-4 py-3">' +
        '<h2 id="v7-notif-title" class="text-h3 font-extrabold" data-i18n="ui.notice">' + esc(t('ui.notice')) + '</h2>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-notif-read' + (NOTICES.length ? '' : ' disabled') + ' data-i18n="notif.markAll">' + esc(t('notif.markAll')) + '</button>' +
      '</div>' + list;
    document.body.appendChild(notifEl);
    bell.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', notifOutside, true);
    document.addEventListener('keydown', notifKey, true);
    window.addEventListener('resize', closeNotifNoFocus);
    var focusEl = $('a, button:not([disabled])', notifEl);
    if (focusEl) focusEl.focus();
  }

  function toast(msg) {
    var el = document.getElementById('v7-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'v7-toast';
      el.setAttribute('role', 'status');
      el.className = 'pointer-events-none fixed inset-x-4 bottom-24 z-50 mx-auto max-w-sm rounded-lg border border-line-hi bg-bg-2 px-4 py-3 text-center text-sm text-text shadow-pop dt:bottom-8';
      el.hidden = true;
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 3200);
  }

  /* ── 送出前確認單（儲值／提款共用）：金額原樣回顯、送出中鎖住 ── */
  function review(o) {
    var rows = o.rows.map(function (r) {
      return '<div class="flex justify-between gap-4 py-1.5"><dt class="text-text-dim" data-i18n="' + r[0] + '">' + esc(t(r[0])) + '</dt><dd class="m-0 text-right font-bold">' + r[1] + '</dd></div>';
    }).join('');
    var d = dialog('v7-review', 'm-auto w-[min(480px,calc(100vw-32px))] rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
      '<div class="p-6"><h2 tabindex="-1" class="text-h3" data-i18n="' + o.title + '">' + esc(t(o.title)) + '</h2>' +
      '<p class="mt-4 text-xs text-text-dim" data-i18n="' + o.amountKey + '">' + esc(t(o.amountKey)) + '</p>' +
      '<p class="num text-display font-extrabold text-gold-hi">₩ ' + esc(o.amount) + '</p>' +
      '<dl class="mt-4 border-t border-line pt-3 text-sm">' + rows + '</dl>' +
      '<p data-review-status role="status" class="mt-3 min-h-5 text-sm text-text-mid"></p>' +
      '<div class="mt-3 grid grid-cols-2 gap-3"><button type="button" data-close autofocus class="btn btn-ghost btn-lg">' + tx('dep.back') + '</button>' +
      '<button type="button" data-send class="btn btn-gold btn-lg">' + tx(o.sendKey) + '</button></div></div>');
    var send = $('[data-send]', d);
    d.removeAttribute('data-busy');
    d.oncancel = function (e) { if (d.hasAttribute('data-busy')) e.preventDefault(); };
    d.onkeydown = function (e) { if (e.key === 'Escape' && d.hasAttribute('data-busy')) e.preventDefault(); };
    // Chrome's close watcher makes a repeated Esc cancel non-cancelable; reopen until the send settles.
    d.onclose = function () { if (d.hasAttribute('data-busy')) d.showModal(); };
    send.addEventListener('click', function () {
      if (send.disabled) return;
      send.disabled = true;
      d.setAttribute('data-busy', '');
      $('[data-close]', d).disabled = true;
      $('[data-review-status]', d).textContent = t('dep.sending');
      send.textContent = t('dep.sending');
      setTimeout(function () {
        d.removeAttribute('data-busy');
        d.close();
        o.done();
      }, 900);
    });
    d.showModal();
  }

  /* ── 遊戲卡 ── */
  function gameCard(g, eager, noRtp) {
    var fav = favs().indexOf(g.id) >= 0;
    var badge = g.tag ? '<span class="badge absolute left-2 top-2 ' + GAME_TAGS[g.tag][1] + '" data-i18n="' + GAME_TAGS[g.tag][0] + '">' + esc(t(GAME_TAGS[g.tag][0])) + '</span>' : '';
    return '<article class="game" data-game="' + g.id + '">' +
      '<img src="' + g.img + '" alt="" width="480" height="640"' + (eager ? '' : ' loading="lazy"') + ' />' +
      badge + (g.rtp && !noRtp ? '<span class="badge game-rtp num absolute left-2 top-2 text-win">RTP ' + g.rtp + '%</span>' : '') +
      '<button type="button" data-fav="' + g.id + '" aria-pressed="' + fav + '" data-i18n-aria="' + (fav ? 'ui.unfav' : 'ui.fav') + '" aria-label="' + esc(t(fav ? 'ui.unfav' : 'ui.fav')) + '" class="absolute right-0 top-0 z-[1] grid ' + (noRtp ? 'size-9 content-start justify-end p-1.5' : 'size-11 place-items-center') + '">' +
      '<span class="game-rtp grid ' + (noRtp ? 'size-6' : 'size-8') + ' place-items-center rounded-full ' + (fav ? 'text-gold-hi' : 'text-text') + '"><svg class="' + (noRtp ? 'size-3.5' : 'size-4') + '" viewBox="0 0 24 24" fill="' + (fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">' + ICON.star + '</svg></span></button>' +
      '<div class="game-play"><button type="button" data-play="' + g.id + '" class="btn btn-gold btn-sm">' + icon('play', 'size-3.5') + tx('ui.play') + '</button></div>' +
      '<div class="game-info"><h3 class="line-clamp-2 text-sm font-bold">' + esc(g.name) + '</h3><p class="truncate text-xs text-text-dim">' + esc(g.studio) + '</p></div></article>';
  }
  var GAME_TAGS = { h: ['game.tagHot', 'badge-live'], n: ['game.tagNew', 'badge-new'], e: ['game.tagExclusive', 'badge-win'] };
  function bindGames(root, redraw) {
    root.addEventListener('click', function (e) {
      var f = e.target.closest('[data-fav]');
      if (f) {
        var id = f.getAttribute('data-fav');
        var list = favs();
        var i = list.indexOf(id);
        if (i >= 0) list.splice(i, 1); else list.push(id);
        save('v7.favs', JSON.stringify(list));
        redraw();
        var again = $('[data-fav="' + id + '"]', root);
        if (again) again.focus();
        return;
      }
      if (e.target.closest('[data-game]')) toast(t('hot.mockPlay'));
    });
  }

  function evSchedule(e) { return e.preview ? tx('evp.porterPreview') : e.end ? txn(e.end[0], e.end[1]) : tx('ev.ongoing'); }
  /* The scrollbar is hidden, so a mouse drags the cards themselves. Touch keeps native scrolling. */
  function bindDragScroll(rail) {
    var moved = false;
    rail.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      var x = e.clientX, left = rail.scrollLeft;
      moved = false;
      function mv(ev) {
        if (!moved && Math.abs(ev.clientX - x) < 5) return;
        moved = true;
        rail.classList.add('is-dragging');
        rail.scrollLeft = left - (ev.clientX - x);
      }
      function up() {
        window.removeEventListener('pointermove', mv);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        rail.classList.remove('is-dragging');
      }
      window.addEventListener('pointermove', mv);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
    rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }
  /* Providers run as an endless marquee. Arrows and drag move the same animation clock, so they never jump.
     With reduced motion the row stays a plain scroll rail. */
  function bindVendorMarquee(track) {
    var view = track.parentNode, SPEED = 45, STEP = 384, off = { view: true }, anim, raf = 0;
    var still = !track.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('[data-vendor-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = Number(b.getAttribute('data-vendor-step'));
        if (still) { track.scrollBy({ left: dir * STEP }); return; }
        cancelAnimationFrame(raf);
        var start = performance.now(), done = 0;
        (function tick(now) {
          var p = Math.min(1, Math.max(0, now - start) / 420), to = STEP * dir * (1 - Math.pow(1 - p, 3));
          shift(to - done); done = to;
          if (p < 1) raf = requestAnimationFrame(tick);
        })(start);
      });
    });
    if (still) return;
    var count = track.children.length, loop = count * 128 / SPEED * 1000;
    var clones = track.innerHTML.replace(/<li>/g, '<li aria-hidden="true">').replace(/<a /g, '<a tabindex="-1" ').replace(/alt="[^"]*"/g, 'alt=""');
    track.insertAdjacentHTML('beforeend', clones + clones);
    track.removeAttribute('tabindex');
    view.classList.add('is-marquee');
    anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-33.33333%)' }], { duration: loop, iterations: Infinity });
    function seek(ms) { anim.currentTime = ((ms % loop) + loop) % loop; }
    function shift(px) { seek(Number(anim.currentTime) + px / SPEED * 1000); }
    function hold(key, on) { off[key] = on; if (off.view || off.hover || off.drag || off.focus) anim.pause(); else anim.play(); }
    anim.pause();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var on = es[es.length - 1].isIntersecting;
        if (on) $$('img', track).forEach(function (i) { i.loading = 'eager'; });
        hold('view', !on);
      }).observe(view);
    } else hold('view', false);
    view.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold('hover', true); });
    view.addEventListener('pointerleave', function () { hold('hover', false); });
    view.addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      hold('focus', true);
      view.scrollLeft = 0;
      seek(Math.max(0, e.target.closest('li').offsetLeft - 48) / SPEED * 1000);
    });
    view.addEventListener('focusout', function () { hold('focus', false); });
    var moved = false;
    view.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var id = e.pointerId, x = e.clientX, x0 = x;
      moved = false;
      hold('drag', true);
      function mv(ev) {
        if (ev.pointerId !== id || (!moved && Math.abs(ev.clientX - x0) < 5)) return;
        moved = true;
        view.classList.add('is-dragging');
        shift(x - ev.clientX); x = ev.clientX;
      }
      function up(ev) {
        if (ev.pointerId !== id) return;
        window.removeEventListener('pointermove', mv);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        view.classList.remove('is-dragging');
        hold('drag', false);
      }
      window.addEventListener('pointermove', mv);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
    view.addEventListener('dragstart', function (e) { e.preventDefault(); });
    view.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }
  // The cover and wordmark share one layout across the rail, grid and event detail.
  var EVENT_ART = {
    'nav.LuckyWheel': {
      dir: '../../event/20261111_lucky_wheel/', scene: 'assets/images/share/lucky_wheel_IMG077_cover-scene.webp',
      width: 54, left: 3, mid: 51,
      logo: {
        en: 'assets/images/title/lucky_wheel_IMG029_title-en.webp',
        ko: 'assets/images/title/lucky_wheel_IMG030_title-ko.webp',
        th: 'assets/images/title/lucky_wheel_IMG031_title-th.webp',
        zh: 'assets/images/title/lucky_wheel_IMG078_title-zh.webp'
      }
    },
    'nav.SurvivalSpin': {
      dir: '../../event/20261111_survival_spin/', scene: 'assets/images/share/survival_spin_IMG077_cover-scene.webp',
      width: 53, left: 2, mid: 51,
      logo: {
        en: 'assets/images/title/survival_spin_IMG028_title-en.webp',
        ko: 'assets/images/title/survival_spin_IMG029_title-ko.webp',
        th: 'assets/images/title/survival_spin_IMG030_title-th.webp',
        zh: 'assets/images/title/survival_spin_IMG078_title-zh.webp'
      }
    },
    'nav.BlindBox': {
      dir: '../../event/20261118_blind_box/', scene: 'assets/images/share/blind_box_IMG064_cover-scene.webp',
      width: 52, left: 2, mid: 45,
      logo: {
        en: 'assets/images/title/blind_box_IMG013_title-en.webp',
        ko: 'assets/images/title/blind_box_IMG014_title-ko.webp',
        th: 'assets/images/title/blind_box_IMG016_title-th.webp',
        zh: 'assets/images/title/blind_box_IMG015_title-main.webp'
      }
    },
    'nav.CardPack': {
      dir: '../../event/20261118_card_pack/', scene: 'assets/images/share/card_pack_IMG062_cover-scene.webp',
      width: 51, left: 1, mid: 39,
      logo: {
        en: 'assets/images/title/card_pack_IMG011_title-en.webp',
        ko: 'assets/images/title/card_pack_IMG012_title-ko.webp',
        th: 'assets/images/title/card_pack_IMG014_title-th.webp',
        zh: 'assets/images/title/card_pack_IMG013_title-main.webp'
      }
    },
    'nav.SweetKingdom': {
      dir: '../../event/20261202_sweet_kingdom/', scene: 'assets/images/share/sweet_kingdom_IMG049_cover-scene.webp',
      width: 48, left: 1, mid: 51,
      logo: {
        en: 'assets/images/title/sweet_kingdom_IMG011_title-en.webp',
        ko: 'assets/images/title/sweet_kingdom_IMG012_title-ko.webp',
        th: 'assets/images/title/sweet_kingdom_IMG014_title-th.webp',
        zh: 'assets/images/title/sweet_kingdom_IMG050_title-zh.webp'
      }
    },
    'nav.ChristmasStar': {
      dir: '../../event/20261204_christmas_star/', scene: 'assets/images/share/christmas_star_IMG158_cover-scene.webp',
      width: 53, left: 2, mid: 50,
      logo: {
        en: 'assets/images/title/christmas_star_IMG029_title-en.webp',
        ko: 'assets/images/title/christmas_star_IMG030_title-ko.webp',
        th: 'assets/images/title/christmas_star_IMG031_title-th.webp',
        zh: 'assets/images/title/christmas_star_IMG159_title-zh.webp'
      }
    },
    'nav.Porter': {
      dir: '../../event/20261222_porters_surprise/', scene: 'assets/images/share/porters_surprise_IMG032_porter-garden.webp',
      width: 51, left: 1, mid: 58,
      logo: {
        en: 'assets/3d/porter/porters_surprise_IMG031_title.webp',
        ko: 'assets/images/ui/porters_surprise_IMG037_title-ko.webp',
        th: 'assets/images/ui/porters_surprise_IMG038_title-th.webp',
        zh: 'assets/images/ui/porters_surprise_IMG036_title-zh.webp'
      }
    },
    'nav.MeowPalm': {
      dir: '../../event/20261223_meow_palm/', scene: 'assets/images/share/meow_palm_IMG068_cover.webp',
      width: 54, left: 1, mid: 61,
      logo: {
        en: 'assets/images/title/meow_palm_IMG043_title-en.webp',
        ko: 'assets/images/title/meow_palm_IMG161_title-ko.webp',
        th: 'assets/images/title/meow_palm_IMG162_title-th.webp',
        zh: 'assets/images/title/meow_palm_IMG046_title-zh.webp'
      }
    },
    'nav.SummitLimit': {
      dir: '../../event/20261230_summit_limit/', scene: 'assets/images/summit_limit_IMG008_cover.webp',
      width: 39, left: 2, mid: 48,
      logo: {
        en: 'assets/images/summit_limit_IMG009_en.webp',
        ko: 'assets/images/summit_limit_IMG011_ko.webp',
        th: 'assets/images/summit_limit_IMG012_th.webp',
        zh: 'assets/images/summit_limit_IMG002_zh.webp'
      }
    },
    'nav.SharkRush': {
      dir: '../../event/20261229_shark_attack/', scene: 'assets/images/shark_attack_IMG002_pursuit.webp',
      width: 53, left: 1, mid: 51,
      logo: {
        en: 'assets/images/title/shark_attack_IMG008_crest-en.webp',
        ko: 'assets/images/title/shark_attack_IMG009_crest-ko.webp',
        th: 'assets/images/title/shark_attack_IMG010_crest-th.webp',
        zh: 'assets/images/shark_attack_IMG001_crest.webp'
      }
    },
  };

  function eventHref(e) {
    return (e.key === 'nav.SharkRush' || e.key === 'nav.SummitLimit') ? e.href + '?lang=' + I.current() : e.href;
  }
  function eventArt(e, hero) {
    var a = EVENT_ART[e.key], lang = I.current();
    var style = '--mark-width:' + a.width + '%;--mark-left:' + a.left + '%;--mark-mid:' + a.mid + '%';
    var loading = hero ? 'fetchpriority="high"' : 'loading="lazy"';
    return '<span class="ev-art ev-local" style="' + style + '">' +
      '<img src="' + a.dir + a.scene + '" alt="" ' + loading + '>' +
      '<img class="ev-mark" data-event-mark="' + e.key + '" src="' + a.dir + (a.logo[lang] || a.logo.en) + '" alt="" ' + loading + '></span>';
  }
  function syncEventArt() {
    var lang = I.current();
    $$('[data-event-mark]').forEach(function (img) {
      var a = EVENT_ART[img.dataset.eventMark], src = a.dir + (a.logo[lang] || a.logo.en);
      if (img.getAttribute('src') !== src) img.src = src;
    });
    // Carry the current Studio locale even when browser storage is unavailable.
    $$('a[href*="shark-rush.html"], a[href*="summit-limit.html"]').forEach(function (link) {
      var url = new URL(link.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    });
  }
  document.addEventListener('v7:locale', syncEventArt);
  window.addEventListener('pageshow', syncEventArt);

  function eventCard(e) {
    var badge = e.badge ? '<span class="badge absolute left-2 top-2 z-10 ' + (e.badge === 'new' ? 'badge-new' : 'badge-live') + '">' + (e.badge === 'new' ? 'NEW' : 'HOT') + '</span>' : '';
    var art = eventArt(e, false);
    return '<a class="lift ev-card relative flex flex-col rounded-lg border border-line bg-bg-1" href="' + eventHref(e) + '">' +
      art + badge +
      '<div class="flex flex-1 flex-col p-(--pad-card) pt-2.5"><b class="ev-title block" data-i18n="' + e.key + '">' + esc(t(e.key)) + '</b>' +
      '<div class="mt-auto flex items-center pt-1 justify-between gap-2 text-xs text-text-dim">' + (!e.preview && authed()
        ? '<span class="num font-extrabold text-gold-hi">' + txn(e.left[0], e.left[1]) + '</span>' + evSchedule(e)
        : '<span class="num font-extrabold text-gold-hi">' + evSchedule(e) + '</span>') + '</div></div></a>';
  }

  /* ── 首頁 ── */
  var MATCHES = [
    { sp: 'football', lg: 'lg.epl', live: "LIVE 67'", h: 'Arsenal', a: 'Chelsea', hs: '2', as: '1', o: ['1.42', '4.80', '7.25'], pick: 0 },
    { sp: 'basketball', lg: 'lg.nba', live: 'LIVE Q3', h: 'Lakers', a: 'Celtics', hs: '78', as: '84', o: ['2.35', '—', '1.62'], pick: 2 },
    { sp: 'football', lg: 'league.laLiga', when: ['when.today', '22:00'], h: 'Real Madrid', a: 'Sevilla', o: ['1.55', '4.10', '5.60'] },
    { sp: 'esports', lg: 'lg.lol', when: ['when.tomorrow', '19:00'], h: 'T1', a: 'Gen.G', o: ['1.88', '—', '1.92'] }
  ];
  var WINS = [
    { g: 'Mahjong Ways', p: 'k***9', avatar: 0, bet: '50,000', x: '986', pay: '49,308,000' },
    { g: 'Lightning Roulette', p: 'm***2', avatar: 1, bet: '100,000', x: '36', pay: '3,600,000' },
    { g: 'Fortune Tiger', p: 's***7', avatar: 2, bet: '20,000', x: '128', pay: '2,560,000' },
    { g: 'Speed Roulette', p: 'j***1', avatar: 3, bet: '200,000', x: '8', pay: '1,600,000' },
    { g: 'Sugar Crush 1000', p: 'p***5', avatar: 4, bet: '10,000', x: '102', pay: '1,020,000' },
    { g: 'Wild Bounty Showdown', p: 'a***8', avatar: 5, bet: '10,000', x: '88', pay: '880,000' },
    { g: 'Mega Fishing', p: 't***3', avatar: 6, bet: '5,000', x: '120', pay: '600,000' },
    { g: 'Fortune Ox', p: 'r***6', avatar: 7, bet: '5,000', x: '96', pay: '480,000' }
  ];
  var homeState = { sport: 'hot', picks: null, checked: false };

  /* 首頁 v6 區塊（撲克、特色、評價、合作廠商）與公告彈窗；文案沿用 v6，品牌改 Bet100 */
  var TUBI_COVER = { '01': 1313, '02': 1314, '04': 1316, '05': 1317, '06': 1318, '07': 1319, '08': 1320, '09': 1321, '10': 1322, '11': 1323, '12': 1324 };
  var COVER_OK = Object.keys(TUBI_COVER);
  function coverN(n) { var k = TUBI_COVER[n] ? n : COVER_OK[Number(n) % COVER_OK.length]; return IMG + 'games/cms_v7_IMG' + TUBI_COVER[k] + '_game-cover-' + k + '.webp'; }
  var POKER = [['poker.p1', '02'], ['poker.p2', '04'], ['poker.p3', '06'], ['poker.p4', '10'], ['poker.p5', '11'], ['poker.p6', '12']];
  var FEATS = [
    ['feat.f1t', 'feat.f1d', 'live.html', 'feat.play', 'assets/mock/live-02.webp'],
    ['feat.f2t', 'feat.f2d', 'promotion.html', 'feat.learn', coverN('06')],
    ['feat.f3t', 'feat.f3d', 'promotion.html', 'feat.learn', coverN('10')],
    ['feat.f4t', 'feat.f4d', 'promotion.html', 'feat.learn', coverN('11')],
    ['feat.f5t', 'feat.f5d', 'promotion.html', 'feat.learn', coverN('12')]
  ];
  var REVIEWS = [['reviews.r1', 'Sherry J.'], ['reviews.r2', 'Bashir B.'], ['reviews.r3', 'Kai S.'], ['reviews.r4', 'Carlita C.'], ['reviews.r5', 'Tim B.']];
  var EXPLORE = [['explore.e1', coverN('02')], ['explore.e2', coverN('04')], ['explore.e3', coverN('06')], ['explore.e4', coverN('12')], ['explore.e5', coverN('10')], ['explore.e6', coverN('11')]];
  var AVATARS = ['glasses', 'peace', 'whistle', 'coins', 'surprise', 'wink', 'proud', 'crown'].map(function (n, i) { return IMG + 'tubi/cms_v7_IMG' + (1436 + i) + '_avatar-' + n + '.webp'; });
  var PLAYER_AVATARS = ['lime', 'cobalt', 'apricot', 'violet', 'aqua', 'rose', 'gold', 'slate', 'pearl', 'jade'].map(function (name, i) {
    return IMG + 'players/cms_v7_IMG' + (1511 + i) + '_player-' + name + '.webp';
  });
  function avatarImage(src) {
    return '<img src="' + src + '" alt="" width="48" height="48" loading="lazy" class="tubi-avatar" />';
  }
  function leaderboardAvatar(win) {
    var src = PLAYER_AVATARS[win.avatar];
    if (!src) {
      // Give a new player the same default portrait on every draw.
      var hash = 0;
      for (var i = 0; i < win.p.length; i++) hash = (Math.imul(hash, 31) + win.p.charCodeAt(i)) >>> 0;
      src = PLAYER_AVATARS[hash % PLAYER_AVATARS.length];
    }
    return avatarImage(src);
  }
  var WINNERS = [
    ['Bryan F.', '$293,909', 'Crazy Time'],
    ['Michael W.', '$31,964', 'Le Bandit'],
    ['Kris L.', '$373,018', 'Lightning Blackjack'],
    ['Sarah G.', '$28,627', 'Mega Fishing'],
    ['Shawn S.', '$146,521', 'Mahjong Ways 2'],
    ['Andre D.', '$27,181', 'Plinko 3000']
  ];
  /* Alphabetical, in the order of their logo numbers. */
  var VENDORS = ["7Mojos", "AdvantPlay", "Alize", "AP Gaming", "Askmeslot", "Hacksaw Gaming", "I Love U", "KingMidas", "Live88", "PG Soft", "Play'n GO", "Spinomenal", "Turbo Games", "UPUP Games", "Winfinity", "YeeBet", "Yellow Bat"];
  var POPUPS = [
    { id: 1, img: IMG + 'announcements/cms_v7_IMG1565_announcement-deposit.webp' },
    { id: 2, img: IMG + 'announcements/cms_v7_IMG1566_announcement-checkin.webp' },
    { id: 3, img: IMG + 'announcements/cms_v7_IMG1567_announcement-cashback.webp' },
    { id: 4, img: IMG + 'announcements/cms_v7_IMG1568_announcement-spins.webp' }
  ];
  function homeExtras() {
    var pk = $('[data-poker]');
    if (pk) pk.innerHTML = POKER.map(function (x, i) {
      return '<article class="panel overflow-hidden p-0"><img src="' + coverN(x[1]) + '" alt="" width="480" height="640" loading="lazy" class="aspect-[4/3] w-full object-cover" />' +
        '<h3 class="flex gap-2.5 p-(--pad-card) text-sm font-bold"><span class="num flex-none font-extrabold text-gold" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span><span class="min-w-0 [overflow-wrap:anywhere]" data-i18n="' + x[0] + '">' + esc(t(x[0])) + '</span></h3></article>';
    }).join('');
    /* Bento: first feature is the large card (spans 2×2 from the wide breakpoint), the rest are media rows. */
    var ft = $('[data-feats]');
    if (ft) ft.innerHTML = FEATS.map(function (f, i) {
      var title = '<h3 class="' + (i ? 'text-h3' : 'text-h2') + '" data-i18n="' + f[0] + '">' + esc(t(f[0])) + '</h3>';
      var desc = '<p class="' + (i ? 'flex-1 text-sm text-text-mid' : 'max-w-[36ch] text-sm text-text-mid') + '" data-i18n="' + f[1] + '">' + esc(t(f[1])) + '</p>';
      var cta = '<a class="btn ' + (i ? 'btn-dark btn-sm mt-2' : 'btn-gold mt-(--gap-inner)') + ' self-start" href="' + f[2] + '" data-i18n="' + f[3] + '">' + esc(t(f[3])) + '</a>';
      if (!i) return '<article class="panel feat-hero relative isolate flex min-h-72 flex-col justify-end gap-1 overflow-hidden dt:col-span-2 dt:min-h-80 dt:p-8 wide:row-span-2">' +
        '<img src="' + f[4] + '" alt="" width="720" height="720" loading="lazy" class="feat-hero-img" />' + title + desc + cta + '</article>';
      return '<article class="panel flex min-w-0 overflow-hidden p-0"><span class="relative w-28 flex-none dt:w-32"><img src="' + f[4] + '" alt="" width="480" height="640" loading="lazy" class="absolute inset-0 size-full object-cover" /></span>' +
        '<div class="flex min-w-0 flex-1 flex-col gap-1 p-(--pad-card)">' + title + desc + cta + '</div></article>';
    }).join('');
    var REVIEW_AVATAR = [6, 7, 3, 1, 5];
    var rv = $('[data-reviews]');
    if (rv) rv.innerHTML = REVIEWS.map(function (r, i) {
      return '<figure class="panel quote-card m-0 flex flex-col">' +
        '<svg class="size-7 flex-none text-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 18.5V13c0-4.1 2.2-6.9 6-8l.8 1.7C8.7 7.6 7.6 9.2 7.4 11H10v7.5zm9.5 0V13c0-4.1 2.2-6.9 6-8l.8 1.7c-2.1.9-3.2 2.5-3.4 4.3h2.6v7.5z"/></svg>' +
        '<blockquote class="m-0 mt-3 flex-1 text-base text-text"><p data-i18n="' + r[0] + '">' + esc(t(r[0])) + '</p></blockquote>' +
        '<figcaption class="mt-4 flex items-center gap-3 border-t border-line pt-4 text-sm font-bold text-text-mid"><img src="' + AVATARS[REVIEW_AVATAR[i % 5]] + '" alt="" width="48" height="48" loading="lazy" class="tubi-avatar" />— ' + esc(r[1]) + '</figcaption></figure>';
    }).join('');
    var ex = $('[data-explore]');
    if (ex) ex.innerHTML = EXPLORE.map(function (x) {
      return '<li class="panel flex min-w-0 items-center gap-3 p-2 pr-(--pad-card)"><img src="' + x[1] + '" alt="" width="480" height="640" loading="lazy" class="size-14 flex-none rounded-md object-cover object-top dt:size-16" />' +
        '<h3 class="min-w-0 text-sm font-bold leading-snug [overflow-wrap:anywhere]" data-i18n="' + x[0] + '">' + esc(t(x[0])) + '</h3></li>';
    }).join('');
    /* Winners strip: thumb, game, player, payout pill; the largest payout carries the HOT tag. */
    var wn = $('[data-winners]');
    if (wn) {
      var amt = function (w) { return Number(w[1].replace(/[^\d]/g, '')); };
      var top = WINNERS.reduce(function (m, w, i) { return amt(w) > amt(WINNERS[m]) ? i : m; }, 0);
      wn.innerHTML = WINNERS.map(function (w, i) {
        var g = GAME_BY_NAME[w[2]];
        return '<li class="win-card' + (i === top ? ' is-hot' : '') + '"><img src="' + g.img + '" alt="" width="480" height="640" loading="lazy" class="win-thumb" />' +
          '<span class="min-w-0 flex-1"><b class="block truncate text-sm">' + esc(g.name) + '</b>' +
          '<span class="flex min-w-0 items-center gap-1.5 text-xs text-text-dim"><span class="truncate">' + esc(w[0]) + '</span><span class="text-text-dim" aria-hidden="true">·</span>' + tx('cat.' + g.cat, ' class="truncate"') + '</span>' +
          '<span class="win-amt num">' + esc(w[1]) + '</span></span>' +
          (i === top ? '<span class="badge badge-live win-hot">' + icon('fire', 'size-3') + 'HOT</span>' : '') + '</li>';
      }).join('');
    }
    var vd = $('[data-vendors]');
    if (vd) {
      $('[data-vendor-count]').textContent = VENDORS.length;
      vd.innerHTML = VENDORS.map(function (name, i) {
        var file = 'cms_v7_IMG' + (1925 + i) + '_' + name.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-');
        return '<li><a class="prov" href="slot.html"><img src="' + IMG + 'providers/' + file + '.webp" alt="' + esc(name) + '" width="100" height="60" loading="lazy" draggable="false" /></a></li>';
      }).join('');
      bindVendorMarquee(vd);
    }
  }

  function popKey() { var d = new Date(); return 'v7.popupHide.' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function initPopup() {
    var inStudio = false;
    try { inStudio = window.top !== window.self && /\/studio\//.test(window.parent.location.pathname); } catch (e) { inStudio = false; }
    if (inStudio) return;
    var hidden = loadJSON(popKey(), []);
    var queue = POPUPS.filter(function (p) { return hidden.indexOf(p.id) < 0; });
    if (!queue.length) return;
    var wide = matchMedia('(min-width: 768px)').matches;
    var total = queue.length;
    function card(p, i) {
      return '<article data-pop="' + p.id + '" class="flex max-h-[min(560px,calc(100svh-48px))] min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-line-hi bg-bg-1 md:max-w-80">' +
        '<div class="flex flex-none items-center gap-2 border-b border-line py-1 pl-3.5 pr-1"><b class="text-sm font-extrabold text-gold-hi">Bet100</b>' +
        (wide ? '' : '<span class="num text-xs text-text-dim">' + (i + 1) + ' / ' + total + '</span>') +
        '<button type="button" data-pop-close class="icon-btn icon-btn-ghost ml-auto" data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x', 'size-5') + '</button></div>' +
        '<a href="promotion.html" class="block flex-none" data-i18n-aria="popup.open" aria-label="' + esc(t('popup.open')) + '"><img src="' + p.img + '" alt="" width="1280" height="832" class="aspect-[1280/832] w-full object-cover" /></a>' +
        '<div class="min-h-0 flex-1 overflow-y-auto px-3.5 py-3"><h3 class="mb-1.5 text-sm font-extrabold" data-i18n="popup.t' + p.id + '">' + esc(t('popup.t' + p.id)) + '</h3>' +
        '<p class="whitespace-pre-line text-xs leading-relaxed text-text-mid" data-i18n="popup.b' + p.id + '">' + esc(t('popup.b' + p.id)) + '</p></div>' +
        '<label class="flex min-h-11 flex-none cursor-pointer items-center justify-center gap-2 border-t border-line px-3.5 text-xs text-text-mid"><input type="checkbox" data-pop-remember class="size-[18px] accent-(--gold)" />' + tx('popup.dontRemind') + '</label></article>';
    }
    var shown = 0;
    var d = dialog('v7-popup', 'm-auto max-w-[calc(100vw-32px)] overflow-visible border-0 bg-transparent p-0 text-text', '');
    function draw() {
      var list = wide ? queue : queue.slice(0, 1);
      d.innerHTML = '<h2 class="sr-only" data-i18n="popup.label">' + esc(t('popup.label')) + '</h2><div class="flex items-stretch justify-center gap-4">' +
        list.map(function (p) { return card(p, shown); }).join('') + '</div>';
    }
    function remember(el) {
      if (!$('[data-pop-remember]', el).checked) return;
      var list = loadJSON(popKey(), []);
      var id = Number(el.getAttribute('data-pop'));
      if (list.indexOf(id) < 0) list.push(id);
      save(popKey(), JSON.stringify(list));
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pop-close]');
      if (!b) return;
      var el = b.closest('[data-pop]');
      remember(el);
      var id = Number(el.getAttribute('data-pop'));
      queue = queue.filter(function (p) { return p.id !== id; });
      shown++;
      if (!queue.length) { d.close(); return; }
      if (wide) el.remove(); else draw();
      var nb = $('[data-pop-close]', d);
      if (nb) nb.focus();
    });
    d.addEventListener('close', function () { $$('[data-pop]', d).forEach(remember); });
    draw();
    d.showModal();
  }

  function initHome(again) {
    var cats = $('[data-cats]');
    if (cats && !again) {
      var C = [
        ['hot-games.html', '1212_icon-hot-192', 'cat.hot', 'unit.games', '1,280'], ['slot.html', '1214_icon-slots-192', 'cat.slot', 'unit.games', '860'],
        ['live.html', '1216_icon-live-192', 'cat.live', 'unit.tables', '142'], ['sport.html', '1218_icon-sports-192', 'cat.sport', 'unit.liveMatches', '32'],
        ['fish.html', '1220_icon-fishing-192', 'cat.fish', 'unit.games', '24'], ['mini-games.html', '1222_icon-mini-192', 'cat.mini', 'unit.games', '36'],
        ['promotion.html', '1224_icon-promo-192', 'cat.promo', 'unit.offers', '8'], ['events.html', '1226_icon-event-192', 'cat.event', 'unit.events', String(EVENTS.length)]
      ];
      cats.innerHTML = '<div class="chip-grid">' + C.map(function (c) {
        return '<a class="pill chip" href="' + c[0] + '"><img src="' + ic((Number(c[1].slice(0, 4)) - 1) + c[1].slice(4).replace('-192', '-96')) + '" alt="" width="28" height="28" class="size-7" />' +
          '<span data-i18n="' + c[2] + '">' + esc(t(c[2])) + '</span><small class="num text-xs font-semibold text-text-dim">' + esc(c[4]) + '</small></a>';
      }).join('') + '</div>';
      if (window.CmsDock) window.CmsDock(cats.firstElementChild, { item: '.chip', view: cats, room: 34, peak: .28, part: 'img' });
    }
    var ev = $('[data-events]');
    if (ev) {
      var total = $('[data-i18n="home.allEvents"]');
      if (total) {
        total.dataset.i18nN = EVENTS.length;
        total.textContent = t('home.allEvents', { n: EVENTS.length });
      }
      ev.innerHTML = EVENTS.map(eventCard).join('');
    }
    if (!again) { homeExtras(); initPopup(); }
    var rail = $('[data-hot-rail]');
    if (rail) {
      /* Player counts are mock data: a stable number derived from the game id. */
      var players = function (id) { var h = 0; for (var k = 0; k < id.length; k++) h = (Math.imul(h, 131) + id.charCodeAt(k)) >>> 0; return 8 + h % 140; };
      var draw = function () {
        rail.innerHTML = HOME_HOT.map(function (n) {
          var g = GAME_BY_NAME[n];
          return '<div class="cover-item">' + gameCard(g, false, true) +
            '<p class="cover-meta num">' + icon('user', 'size-3.5') + '<span>' + players(g.id) + '</span>' + (g.rtp ? '<span class="cover-rtp ml-auto text-win"><span class="cover-rtp-l">RTP </span>' + g.rtp + '%</span>' : '') + '</p></div>';
        }).join('');
      };
      draw();
      if (!again) bindGames(rail, draw);
    }
    $$('[data-rail-step]').forEach(function (b) {
      if (again) return;
      var target = $(b.getAttribute('data-rail-target'));
      var dirOf = Number(b.getAttribute('data-rail-step'));
      function sync() {
        var max = target.scrollWidth - target.clientWidth - 2;
        b.disabled = max <= 0 ? false : dirOf < 0 ? target.scrollLeft <= 2 : target.scrollLeft >= max;
        if (b.hasAttribute('data-rail-hide')) b.hidden = max <= 0 || b.disabled;
      }
      target.addEventListener('scroll', sync, { passive: true });
      if (window.ResizeObserver) new ResizeObserver(sync).observe(target); else window.addEventListener('resize', sync);
      sync();
      b.addEventListener('click', function () {
        var dir = Number(b.getAttribute('data-rail-step'));
        if (target.scrollWidth > target.clientWidth + 2) target.scrollBy({ left: dir * target.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
        else toast(t('ui.allShown'));
      });
    });

    if (!again) $$('[data-drag-scroll]').forEach(bindDragScroll);

    var mbox = $('[data-matches]');
    if (mbox) {
      if (!homeState.picks) homeState.picks = MATCHES.map(function (m) { return m.pick == null ? -1 : m.pick; });
      var drawM = function () {
        var list = MATCHES.map(function (m, i) { return { m: m, i: i }; }).filter(function (x) { return homeState.sport === 'hot' || x.m.sp === homeState.sport; });
        $$('[data-sport]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-sport') === homeState.sport)); });
        if (!list.length) { mbox.innerHTML = '<p class="py-8 text-center text-sm text-text-mid" data-i18n="sport.none">' + esc(t('sport.none')) + '</p>'; return; }
        var sides = ['odd.home', 'odd.draw', 'odd.away'];
        mbox.innerHTML = list.map(function (x, k) {
          var m = x.m;
          var meta = '<span data-i18n="' + m.lg + '">' + esc(t(m.lg)) + '</span> · ' + (m.live ? '<span class="font-extrabold text-live">' + m.live + '</span>' : '<span data-i18n="' + m.when[0] + '">' + esc(t(m.when[0])) + '</span> ' + m.when[1]);
          return '<div class="grid grid-cols-[minmax(0,1fr)_repeat(3,58px)] items-center gap-2 py-2.5 dt:grid-cols-[minmax(0,1fr)_repeat(3,72px)]' + (k ? ' border-t border-line' : '') + '">' +
            '<div class="min-w-0"><p class="flex flex-wrap gap-x-1.5 text-xs text-text-dim">' + meta + '</p>' +
            '<p class="flex justify-between gap-2 font-bold"><span class="truncate">' + m.h + '</span><span class="num text-gold-hi">' + (m.hs || '') + '</span></p>' +
            '<p class="flex justify-between gap-2 font-bold"><span class="truncate">' + m.a + '</span><span class="num text-gold-hi">' + (m.as || '') + '</span></p></div>' +
            m.o.map(function (o, j) {
              var dis = o === '—';
              return '<button type="button" class="odd" data-odd="' + x.i + '-' + j + '" aria-pressed="' + (homeState.picks[x.i] === j) + '"' + (dis ? ' disabled' : '') + '>' +
                '<small class="text-xs font-bold text-text-dim" data-i18n="' + sides[j] + '">' + esc(t(sides[j])) + '</small><b class="num text-sm">' + o + '</b></button>';
            }).join('') + '</div>';
        }).join('');
      };
      drawM();
      if (!again) {
        $$('[data-sport]').forEach(function (b) { b.addEventListener('click', function () { homeState.sport = b.getAttribute('data-sport'); drawM(); }); });
        mbox.addEventListener('click', function (e) {
          var b = e.target.closest('[data-odd]');
          if (!b || b.disabled) return;
          var p = b.getAttribute('data-odd').split('-');
          var i = Number(p[0]), j = Number(p[1]);
          homeState.picks[i] = homeState.picks[i] === j ? -1 : j;
          drawM();
          var nb = $('[data-odd="' + i + '-' + j + '"]', mbox);
          if (nb) nb.focus();
        });
      }
    }

    var wb = $('[data-wins]');
    if (wb && !again) {
      wb.innerHTML = WINS.map(function (w) {
        var g = GAME_BY_NAME[w.g];
        return '<tr><td class="max-dt:hidden"><span class="flex items-center gap-2 font-bold"><img src="' + g.img + '" alt="" width="32" height="32" loading="lazy" class="size-8 rounded-sm object-cover object-top" />' + esc(g.name) + '</span></td>' +
          '<td><span class="wins-player">' + leaderboardAvatar(w) + '<span><b>' + esc(g.name) + '</b>' + esc(w.p) + '</span></span></td><td class="r max-dt:hidden">' + w.bet + '</td><td class="r text-text-mid">×' + w.x + '</td><td class="r font-extrabold text-win">' + w.pay + '</td></tr>';
      }).join('');
    }

    var sk = $('[data-streak]');
    if (sk) { sk.setAttribute('data-i18n-n', CI_STREAK); sk.textContent = t('checkin.streak', { n: CI_STREAK }); }
    var wk = $('[data-week]');
    if (wk) {
      var dayRow = function () {
        var html = '';
        for (var d = 1; d <= 7; d++) {
          var done = d <= 4 || (d === 5 && homeState.checked);
          var today = d === 5 && !homeState.checked;
          var reward = d === 7 ? tx('checkin.pack') : '+' + [10, 10, 20, 20, 50, 80][d - 1];
          html += '<div class="rounded-md border py-2 text-center text-xs font-bold ' + (done ? 'border-win-line bg-win-bg text-win' : today ? 'border-gold bg-bg-2 text-gold-hi' : 'border-line bg-bg-2 text-text-dim') + '">D' + d +
            '<b class="num block text-sm text-text">' + (done ? '✓' : reward) + '</b></div>';
        }
        wk.innerHTML = html;
        var btn = $('[data-checkin]');
        btn.disabled = homeState.checked;
        btn.querySelector('span').setAttribute('data-i18n', homeState.checked ? 'checkin.done' : 'checkin.today');
        btn.querySelector('span').textContent = t(homeState.checked ? 'checkin.done' : 'checkin.today');
      };
      dayRow();
      if (!again) $('[data-checkin]').addEventListener('click', function () { homeState.checked = true; dayRow(); toast(t('checkin.toast')); });
    }

    var jp = $('[data-jp]');
    if (jp && !again && !reduced) {
      var v = 3284917402;
      setInterval(function () { v += Math.floor(Math.random() * 900 + 100); jp.textContent = fmt(v); }, 1200);
    }
    var cd = $('[data-countdown]');
    if (cd && !again) {
      var end = new Date(2027, 0, 1).getTime();
      var tick = function () {
        var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
        var dd = Math.floor(s / 86400); s -= dd * 86400;
        var hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
        cd.setAttribute('data-i18n-n', dd);
        cd.textContent = t('ev.daysLeft', { n: dd });
        $('[data-countdown-clock]').textContent = [hh, mm, ss].map(function (x) { return x < 10 ? '0' + x : x; }).join(':');
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  /* ── 熱門遊戲：老虎機在前、真人在後；老虎機每次顯示 20 款，「顯示更多」再加 20 ── */
  function initHot(again) {
    var grid = $('[data-game-grid]');
    if (!grid) return;
    var params = new URLSearchParams(location.search);
    var state = window.__v7hot || (window.__v7hot = { cat: ['slot', 'live'].indexOf(params.get('cat')) >= 0 ? params.get('cat') : 'all', q: params.get('q') || '', fav: false, limit: PAGE_SIZE });
    var more = $('[data-list-more]');
    var origGrid = $('[data-hot-grid="orig"]'), thirdGrid = $('[data-hot-grid="third"]');
    var input = $('[data-game-search]');
    if (!again) input.value = state.q;
    function draw() {
      var q = state.q.trim().toLowerCase();
      var fl = favs();
      var list = GAMES.filter(function (g) {
        return (g.cat === 'slot' || g.cat === 'live') && (state.cat === 'all' || g.cat === state.cat) && (!q || g.name.toLowerCase().indexOf(q) >= 0) && (!state.fav || fl.indexOf(g.id) >= 0);
      });
      var orig = list.filter(function (g) { return g.cat === 'slot'; });
      var third = list.filter(function (g) { return g.cat === 'live'; }).slice(0, q || state.fav || state.cat === 'live' ? undefined : 12);
      var shown = q ? orig : orig.slice(0, state.limit);
      more.hidden = !!q || orig.length <= state.limit;
      $$('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === state.cat)); });
      $('[data-fav-only]').setAttribute('aria-pressed', String(state.fav));
      var cnt = $('[data-count]');
      cnt.setAttribute('data-i18n-n', list.length);
      cnt.textContent = t('hot.count', { n: list.length });
      var empty = $('[data-empty]');
      grid.hidden = !list.length;
      empty.hidden = !!list.length;
      origGrid.innerHTML = shown.map(function (g, i) { return gameCard(g, i < 6); }).join('');
      thirdGrid.innerHTML = third.map(function (g) { return gameCard(g, false); }).join('');
      $('[data-hot-sec="orig"]').hidden = !orig.length;
      $('[data-hot-sec="third"]').hidden = !third.length;
      if (!list.length) {
        var favMode = state.fav && !q;
        $('[data-empty-title]').textContent = favMode ? t('hot.favEmpty') : t('hot.emptyTitle', { q: state.q });
        $('[data-empty-body]').textContent = favMode ? t('hot.favEmptyBody') : t('hot.emptyBody');
        $('[data-clear]').hidden = favMode;
      }
    }
    draw();
    if (again) return;
    $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { state.cat = b.getAttribute('data-cat'); state.limit = PAGE_SIZE; draw(); }); });
    $('[data-fav-only]').addEventListener('click', function () { state.fav = !state.fav; state.limit = PAGE_SIZE; draw(); });
    more.addEventListener('click', function () {
      var first = state.limit;
      state.limit += PAGE_SIZE;
      draw();
      var next = origGrid.children[first];
      var b = next && next.querySelector('[data-play]');
      if (b) b.focus(); else more.focus();
    });
    input.addEventListener('input', function () { state.q = input.value; draw(); });
    $('[data-game-search-form]').addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-clear]').addEventListener('click', function () { state.q = ''; input.value = ''; state.cat = 'all'; draw(); input.focus(); });
    bindGames(grid, draw);
    document.addEventListener('v7:locale', draw);
  }

  /* ── 需要登入的頁面 ── */
  function gate() {
    var content = $('[data-auth-content]');
    var g = $('[data-auth-gate]');
    if (!content || !g) return true;
    var ok = authed();
    content.hidden = !ok;
    g.hidden = ok;
    return ok;
  }

  /* ── 儲值 ── */
  var METHODS = [
    { id: 'bank', key: 'dep.bank' },
    { id: 'linepay', label: 'LinePay' },
    { id: 'trc20', label: 'USDT-TRC20' },
    { id: 'erc20', label: 'USDT-ERC20' }
  ];
  var depositReady = false;
  function amountField(input, chips, min, max, errEl, emptyKey) {
    function value() { return Number(input.value.replace(/[^\d]/g, '')); }
    function check(show) {
      var v = value();
      var err = !input.value ? (emptyKey || 'dep.errEmpty') : (v < min || v > max) ? 'amt.errRange' : '';
      if (show) {
        input._shown = true;
        input.setAttribute('aria-invalid', err ? 'true' : 'false');
        errEl.textContent = err ? t(err, { min: fmt(min), max: fmt(max) }) : '';
      }
      return !err;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        input.value = c.getAttribute('data-chip');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === c)); });
        check(input._shown);
      });
    });
    input.addEventListener('input', function () {
      var digits = input.value.replace(/[^\d]/g, '');
      input.value = digits ? fmt(digits) : '';
      chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-chip') === input.value)); });
      if (input._shown) check(true);
    });
    input.addEventListener('blur', function () { if (input.value) check(true); });
    document.addEventListener('v7:locale', function () { if (input._shown) check(true); });
    return { check: check, setRange: function (a, b) { min = a; max = b; if (input._shown) check(true); } };
  }

  function initDeposit() {
    if (!gate() || depositReady) return;
    depositReady = true;
    var form = $('[data-dep-form]');
    var amt = $('#dep-amount');
    $('[data-methods]').innerHTML = METHODS.map(function (m, i) {
      var label = m.key ? tx(m.key) : esc(m.label);
      return '<label class="relative block cursor-pointer">' +
        '<input type="radio" name="method" value="' + m.id + '" class="peer sr-only"' + (i === 0 ? ' checked' : '') + ' />' +
        '<span class="card flex min-h-16 items-center px-(--pad-card) text-sm font-bold text-text-mid peer-checked:border-gold peer-checked:bg-bg-3 peer-checked:text-text peer-focus-visible:outline-2 peer-focus-visible:outline-gold-hi">' +
        '<span class="min-w-0"><span class="block text-xs font-semibold text-text-dim"><span data-i18n="dep.channel">' + esc(t('dep.channel')) + '</span> ' + 'ABCD'[i] + '</span>' + label + '</span></span>' +
        '<span class="pointer-events-none absolute right-2 top-2 hidden size-4 rounded-full border-4 border-gold peer-checked:block" aria-hidden="true"></span></label>';
    }).join('');
    var af = amountField(amt, $$('[data-chip]', form), 10000, 9000000, $('#dep-amount-err'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!af.check(true)) { amt.focus(); return; }
      var m = METHODS.filter(function (x) { return x.id === form.method.value; })[0];
      var offerKey = form.offer.value === 'first50' ? 'remark.firstDepositBonus50' : 'dep.offerNone';
      review({
        title: 'dep.reviewTitle', amountKey: 'dep.amount', amount: amt.value, sendKey: 'dep.send',
        rows: [['dep.method', m.key ? tx(m.key) : esc(m.label)], ['dep.offer', tx(offerKey)]],
        done: function () {
          form.hidden = true;
          depPay = { m: m.id, amount: amt.value };
          renderPay(true);
        }
      });
    });
    document.addEventListener('v7:locale', function () { if (depPay) renderPay(false); });
  }

  /* 送出後的付款步驟（沿用 v6）：銀行卡給轉帳資訊，LinePay／USDT 給示意 QR 與可複製的位址；按「已完成」才到完成畫面 */
  var PAY_ADDR = { linepay: 'https://line.example/pay/8f3c1a92b7d4e05f', trc20: 'TXk9YmR2pQ7sN3vB1cE6hK8jL0tUw', erc20: '0x8f3c1a92b7d4e05fA1cE6hK8jL0tUw12' };
  var depPay = null;
  function fakeQr() {
    var r = '', seed = 7;
    function finder(x, y) { return '<path d="M' + x + ' ' + y + 'h7v7h-7z M' + (x + 1) + ' ' + (y + 1) + 'v5h5v-5z M' + (x + 2) + ' ' + (y + 2) + 'h3v3h-3z" fill-rule="evenodd"/>'; }
    r += finder(0, 0) + finder(22, 0) + finder(0, 22);
    for (var y = 0; y < 29; y++) for (var x = 0; x < 29; x++) {
      if ((x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20)) continue;
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      if ((seed >> 16) % 100 < 46) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    return r;
  }
  function renderPay(focus) {
    var box = $('[data-dep-pay]');
    var m = depPay.m;
    var bank = m === 'bank';
    var label = m === 'linepay' ? t('dp.paymentUrl') : t('dp.receivingAddress');
    function rowH(k, v) { return '<div class="flex justify-between gap-4 py-2"><dt class="text-text-dim" data-i18n="' + k + '">' + esc(t(k)) + '</dt><dd class="m-0 text-right font-bold">' + v + '</dd></div>'; }
    var body = bank
      ? '<dl class="card mt-4 py-1 text-sm">' + rowH('dp.receivingBank', tx('acct.kookmin')) + '<div class="border-t border-line"></div>' +
        rowH('dp.receivingAccount', '<span class="num">881-234-567890</span>') + '<div class="border-t border-line"></div>' + rowH('dep.amount', '<span class="num text-gold-hi">₩ ' + esc(depPay.amount) + '</span>') + '</dl>' +
        '<p class="mt-3 text-sm text-text-mid" data-i18n="dp.transferNote">' + esc(t('dp.transferNote')) + '</p>'
      : '<p class="mt-3 text-sm text-text-mid">' + esc(t('dp.scanPayDesc', { label: label })) + '</p>' +
        '<div class="mt-4 flex flex-col items-center gap-3 dt:flex-row dt:items-start dt:gap-6">' +
        '<div class="flex-none rounded-md bg-text p-3 text-bg-0"><svg class="size-44" viewBox="0 0 29 29" shape-rendering="crispEdges" fill="currentColor" role="img" aria-label="' + esc(t('pay.qrCodeLabel')) + '">' + fakeQr() + '</svg></div>' +
        '<div class="w-full min-w-0 flex-1"><p class="text-xs text-text-dim" data-i18n="dep.amount">' + esc(t('dep.amount')) + '</p><p class="num text-h2 text-gold-hi">₩ ' + esc(depPay.amount) + '</p>' +
        '<label for="dep-addr" class="field-label mt-4">' + esc(label) + '</label>' +
        '<div class="flex gap-2"><input id="dep-addr" readonly value="' + esc(PAY_ADDR[m]) + '" class="field num min-w-0 flex-1" aria-describedby="dep-copy-status" />' +
        '<button type="button" data-pay-copy class="btn btn-dark flex-none">' + icon('copy', 'size-4') + '<span data-i18n="dp.copy">' + esc(t('dp.copy')) + '</span></button></div>' +
        '<p id="dep-copy-status" role="status" class="mt-1 min-h-5 text-xs text-win"></p>' +
        '<p class="text-xs text-text-dim">' + esc(t('dp.qrDemoNote', { label: label })) + '</p></div></div>';
    box.innerHTML = '<div class="p-(--pad-panel)"><h2 tabindex="-1" class="flex items-center gap-2.5 text-h3"><span class="num grid size-7 place-items-center rounded-full bg-bg-3 text-sm text-gold-hi">4</span>' +
      '<span>' + esc(t('dp.stepPay')) + ' · ' + esc(t(bank ? 'dp.transferInfoTitle' : 'dp.scanPayTitle')) + '</span></h2>' + body + '</div>' +
      '<div class="border-t border-line p-4 dt:p-6"><button type="button" data-pay-done class="btn btn-gold btn-lg w-full">' + esc(t(bank ? 'dp.transferDoneBtn' : 'dp.paymentDoneBtn')) + '</button></div>';
    box.hidden = false;
    var cp = $('[data-pay-copy]', box);
    if (cp) cp.addEventListener('click', function () {
      var inp = $('#dep-addr', box), st = $('#dep-copy-status', box);
      function ok() { st.className = 'mt-1 min-h-5 text-xs text-win'; st.textContent = t('dp.copied'); clearTimeout(cp._t); cp._t = setTimeout(function () { st.textContent = ''; }, 2000); }
      function fallback() {
        inp.select();
        var done = false;
        try { done = document.execCommand('copy'); } catch (e) { done = false; }
        if (done) ok(); else { st.className = 'mt-1 min-h-5 text-xs text-loss'; st.textContent = t('dp.copyFail'); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(ok, fallback); else fallback();
    });
    $('[data-pay-done]', box).addEventListener('click', function () {
      box.hidden = true;
      var done = $('[data-dep-done]');
      done.hidden = false;
      $('[data-done-amount]').textContent = '₩ ' + depPay.amount;
      depPay = null;
      $('h2', done).focus();
    });
    if (focus) $('h2', box).focus();
  }

  /* ── 提款（沿用 v6：分組輪播、帳戶管理上限、新增帳戶） ── */
  var WD_KEY = 'v7.wdAccounts';
  var WD_CAP = { bank: 5, crypto: 1 };
  var wd = { method: 'bank', manage: 'bank', idx: 0, addType: 'bank' };
  function wdAccounts() {
    var list = loadJSON(WD_KEY, null);
    if (!Array.isArray(list)) {
      list = [
        { type: 'bank', bankName: 'KB Bank', account: '********1234', boundAt: '2025-08-14' },
        { type: 'bank', bankName: 'Shinhan Bank', account: '********5678', boundAt: '2025-09-05' },
        { type: 'bank', bankName: 'Woori Bank', account: '********9012', boundAt: '2025-10-02' }
      ];
      save(WD_KEY, JSON.stringify(list));
    }
    return list;
  }
  function wdGroup(type) { return type === 'bank' ? 'bank' : 'crypto'; }
  function wdPairs(group) { return wdAccounts().map(function (a, i) { return { a: a, i: i }; }).filter(function (p) { return wdGroup(p.a.type) === group; }); }
  function wdName(a) { return a.type === 'bank' ? esc(a.bankName || t('pay.bankCard')) : (a.type === 'trc20' ? 'USDT-TRC20' : 'USDT-ERC20'); }
  function wdNumber(a) { var v = (a.account || '').replace(/\s+/g, ''); return esc(a.type === 'bank' && v.length > 4 ? '********' + v.slice(-4) : v); }
  function wdCard(a, idx, remove) {
    return '<div class="card flex items-center gap-3">' +
      '<span class="grid size-11 shrink-0 place-items-center rounded-md bg-bg-3 text-gold">' + icon(a.type === 'bank' ? 'bank' : 'coin', 'size-5') + '</span>' +
      '<div class="min-w-0 flex-1"><p class="truncate font-extrabold">' + wdName(a) + '</p><p class="num break-all text-xs text-text-mid">' + wdNumber(a) + '</p>' +
      (a.boundAt ? '<p class="num text-xs text-text-dim">' + esc(a.boundAt) + '</p>' : '') + '</div>' +
      (remove ? '<button type="button" class="btn btn-ghost btn-sm" data-wd-remove="' + idx + '">' + tx('common.delete') + '</button>' : '') + '</div>';
  }
  function wdRender() {
    var pairs = wdPairs(wd.method);
    var wrap = $('[data-wd-carousel]');
    var submit = $('[data-wd-submit]');
    if (!pairs.length) {
      var g = t(wd.method === 'bank' ? 'wd.groupBank' : 'wd.groupCrypto');
      var parts = t('wd.noWithdrawAccountOfGroup', { group: g }).split('{link}');
      wrap.innerHTML = '<p class="card border-dashed border-line-hi bg-transparent text-sm text-text-mid">' + esc(parts[0]) +
        '<button type="button" class="font-bold text-gold-hi underline underline-offset-4" data-wd-goto>' + esc(t('wd.gotoAccounts')) + '</button>' + esc(parts[1] || '') + '</p>';
      submit.disabled = true;
    } else {
      if (wd.idx >= pairs.length) wd.idx = 0;
      var multi = pairs.length > 1;
      var label = t(wd.method === 'bank' ? 'wd.myBankAccounts' : 'wd.myCryptoWallets');
      wrap.innerHTML = '<div>' +
        '<div class="mb-2 flex items-center justify-between gap-3"><span class="text-sm font-bold text-text-mid">' + esc(label) + (multi ? ' <b class="num text-text">' + (wd.idx + 1) + '/' + pairs.length + '</b>' : '') + '</span>' +
        (multi ? '<span class="flex gap-1.5"><button type="button" class="icon-btn icon-btn-sm" data-wd-prev' + (wd.idx === 0 ? ' disabled' : '') + ' data-i18n-aria="common.prev" aria-label="' + esc(t('common.prev')) + '">' + icon('left', 'size-4') + '</button>' +
          '<button type="button" class="icon-btn icon-btn-sm" data-wd-next' + (wd.idx === pairs.length - 1 ? ' disabled' : '') + ' data-i18n-aria="common.next" aria-label="' + esc(t('common.next')) + '">' + icon('right', 'size-4') + '</button></span>' : '') +
        '</div><div aria-live="polite">' + wdCard(pairs[wd.idx].a, pairs[wd.idx].i, false) + '</div></div>';
      submit.disabled = false;
    }
    $$('[data-wd-bank-only]').forEach(function (el) { el.hidden = wd.method !== 'bank'; });
    $$('[data-wd-crypto-only]').forEach(function (el) { el.hidden = wd.method === 'bank'; });
    $$('[data-wd-method]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-wd-method') === wd.method)); });

    var mp = wdPairs(wd.manage);
    var cap = WD_CAP[wd.manage];
    var cnt = $('[data-wd-count]');
    cnt.innerHTML = esc(t('wd.registeredAccounts')) + ' <b class="num text-text">(' + mp.length + '/' + cap + ')</b>';
    var gl = t(wd.manage === 'bank' ? 'wd.manageBankAccount' : 'wd.cryptoWalletAddressLabel');
    $('[data-wd-cards]').innerHTML = mp.length ? mp.map(function (p) { return wdCard(p.a, p.i, true); }).join('')
      : '<p class="card border-dashed border-line-hi bg-transparent text-sm text-text-mid">' + esc(t('wd.noAccountBoundOfGroup', { group: gl })) + '</p>';
    var addBtn = $('[data-wd-show-add]');
    addBtn.disabled = mp.length >= cap;
    $('[data-wd-add-label]').textContent = t(wd.manage === 'bank' ? 'wd.addBankAccount' : 'wd.addCryptoWallet');
    $$('[data-wd-manage]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-wd-manage') === wd.manage)); });
    $$('[data-wd-type]').forEach(function (b) { b.hidden = wdGroup(b.getAttribute('data-wd-type')) !== wd.manage; b.setAttribute('aria-pressed', String(b.getAttribute('data-wd-type') === wd.addType)); });
    $('[data-wd-fields="bank"]').hidden = wd.addType !== 'bank';
    $('[data-wd-fields="crypto"]').hidden = wd.addType === 'bank';
  }
  var wdReady = false;
  function initWithdrawal() {
    if (!gate() || wdReady) return;
    wdReady = true;
    $$('[data-wd-bal]').forEach(function (el) { el.textContent = fmt(USER.balance); });
    var amt = $('#wd-amount');
    var af = amountField(amt, $$('[data-chip]'), 10000, 9000000, $('#wd-amount-err'), 'wd.errEmpty');
    function setTab(name) {
      $$('[data-wd-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-wd-tab') === name)); b.tabIndex = b.getAttribute('data-wd-tab') === name ? 0 : -1; });
      $$('[data-wd-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-wd-panel') !== name; });
    }
    $$('[data-wd-tab]').forEach(function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-wd-tab')); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var o = $$('[data-wd-tab]').filter(function (x) { return x !== b; })[0];
        o.focus(); o.click();
      });
    });
    $$('[data-wd-method]').forEach(function (b) {
      b.addEventListener('click', function () {
        wd.method = b.getAttribute('data-wd-method'); wd.idx = 0;
        if (wd.method === 'bank') { af.setRange(10000, 9000000); amt.value = '10,000'; } else { af.setRange(100000, 20000000); amt.value = ''; }
        wdRender();
      });
    });
    $$('[data-wd-manage]').forEach(function (b) {
      b.addEventListener('click', function () {
        wd.manage = b.getAttribute('data-wd-manage');
        wd.addType = wd.manage === 'bank' ? 'bank' : 'trc20';
        $('[data-wd-add-form]').hidden = true;
        $('[data-wd-show-add]').setAttribute('aria-expanded', 'false');
        wdRender();
      });
    });
    $$('[data-wd-type]').forEach(function (b) { b.addEventListener('click', function () { wd.addType = b.getAttribute('data-wd-type'); wdRender(); }); });
    var main = $('[data-auth-content]');
    main.addEventListener('click', function (e) {
      if (e.target.closest('[data-wd-prev]')) { wd.idx--; wdRender(); var p = $('[data-wd-prev]'); if (p && !p.disabled) p.focus(); else { var n = $('[data-wd-next]'); if (n) n.focus(); } return; }
      if (e.target.closest('[data-wd-next]')) { wd.idx++; wdRender(); var n2 = $('[data-wd-next]'); if (n2 && !n2.disabled) n2.focus(); else { var p2 = $('[data-wd-prev]'); if (p2) p2.focus(); } return; }
      if (e.target.closest('[data-wd-goto]')) { setTab('accounts'); $('[data-wd-tab="accounts"]').focus(); return; }
      var rm = e.target.closest('[data-wd-remove]');
      if (rm) { var list = wdAccounts(); list.splice(Number(rm.getAttribute('data-wd-remove')), 1); save(WD_KEY, JSON.stringify(list)); wdRender(); $('[data-wd-show-add]').focus(); return; }
      var rf = e.target.closest('[data-wd-refresh]');
      if (rf) { var s = $('svg', rf); s.classList.remove('spin-once'); void s.getBoundingClientRect(); s.classList.add('spin-once'); toast(t('wd.refreshed')); return; }
      var pw = e.target.closest('[data-toggle-pwd]');
      if (pw) {
        var inp = $('#' + pw.getAttribute('data-toggle-pwd'));
        var show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        pw.setAttribute('aria-pressed', String(show));
        pw.innerHTML = icon(show ? 'eyeOff' : 'eye', 'size-5');
      }
    });
    $('[data-wd-show-add]').addEventListener('click', function () {
      var f = $('[data-wd-add-form]');
      f.hidden = !f.hidden;
      this.setAttribute('aria-expanded', String(!f.hidden));
      if (!f.hidden) { var first = $('input:not([hidden] input)', f); if (first) first.focus(); }
    });
    $('[data-wd-add-submit]').addEventListener('click', function () {
      if (wdPairs(wd.manage).length >= WD_CAP[wd.manage]) { notice('common.notice', 'wd.capReached', { cap: WD_CAP[wd.manage] }); return; }
      var v = function (k) { return ($('[data-wd-field="' + k + '"]').value || '').trim(); };
      var acc = { type: wd.addType, boundAt: new Date().toISOString().slice(0, 10) };
      if (wd.addType === 'bank') {
        if (!v('bankName') || !v('holder') || !v('account')) { notice('common.notice', 'wd.addBankFieldsError'); return; }
        acc.bankName = v('bankName'); acc.holder = v('holder'); acc.account = v('account');
      } else {
        if (!v('address')) { notice('common.notice', 'wd.addWalletFieldsError'); return; }
        acc.account = v('address');
      }
      if (!v('fundPassword')) { notice('common.notice', 'wd.addFundPasswordError'); return; }
      var list = wdAccounts(); list.push(acc); save(WD_KEY, JSON.stringify(list));
      $$('[data-wd-field]').forEach(function (i) { i.value = ''; });
      $('[data-wd-add-form]').hidden = true;
      $('[data-wd-show-add]').setAttribute('aria-expanded', 'false');
      wdRender();
      notice('wd.addSuccessTitle', 'wd.addSuccessMessage');
    });
    $('[data-wd-form]').addEventListener('submit', function (e) {
      e.preventDefault();
      if (wd.method === 'crypto') {
        var wt = $('[data-wd-wallet-type]'), wa = $('[data-wd-wallet-address]');
        if (!wt.value) { wt.focus(); notice('common.notice', 'wd.selectWalletTypeError'); return; }
        if (!wa.value.trim()) { wa.focus(); notice('common.notice', 'wd.walletAddressError'); return; }
      }
      if (!af.check(true)) { amt.focus(); return; }
      var pw = $('#wd-pass');
      if (!pw.value.trim()) { pw.focus(); notice('common.notice', 'wd.withdrawPasswordError'); return; }
      var pair = wdPairs(wd.method)[wd.idx];
      review({
        title: 'wd.reviewTitle', amountKey: 'wd.withdrawAmount', amount: amt.value, sendKey: 'wd.confirmWithdraw',
        rows: [['wd.toAccount', wdName(pair.a) + ' <span class="num text-text-mid">' + wdNumber(pair.a) + '</span>']],
        done: function () { pw.value = ''; notice('wd.withdrawSuccessTitle', 'wd.withdrawSuccessMessage'); }
      });
    });
    wdRender();
    document.addEventListener('v7:locale', wdRender);
  }

  /* ── 紀錄頁：篩選、日期區間、分頁、空狀態；手機橫向捲動＋首欄 sticky ── */
  var BET_PARLAY = { label: 'record.parlayLabel', odds: '1.85', legs: [
    ['league.premierLeague', ['team.manchesterCity', 'team.chelsea'], 'team.manchesterCity', '1.55', '2-1', 'record.won'],
    ['league.laLiga', ['team.realMadrid', 'team.barcelona'], 'team.realMadrid', '1.20', '3-1', 'record.won']
  ] };
  var REC = {
    bet: { title: 'sidebar.bettingRecord', date: 'time', filter: { key: 'record.game', field: 'game', opts: ['game.sport', 'game.slot', 'game.live'] },
      total: { key: 'record.totalPL', field: 'wl', signed: true },
      cols: [{ k: 'no', h: 'record.orderNo' }, { k: 'game', h: 'record.game', i18n: true }, { k: 'time', h: 'record.settleTime' }, { k: 'bet', h: 'record.betAmount', num: true }, { k: 'valid', h: 'record.validBet', num: true }, { k: 'pay', h: 'record.payoutAmount', num: true }, { k: 'wl', h: 'record.winLoss', signed: true }],
      rows: [
        { no: '202508120001', game: 'game.sport', time: '2025-08-12 15:48', bet: 50000, valid: 50000, pay: 92500, wl: 42500, parlay: BET_PARLAY },
        { no: '202508120002', game: 'game.slot', time: '2025-08-12 14:30', bet: 20000, valid: 20000, pay: 0, wl: -20000 },
        { no: '202508110007', game: 'game.live', time: '2025-08-11 18:20', bet: 35000, valid: 35000, pay: 78000, wl: 43000 },
        { no: '202508110003', game: 'game.sport', time: '2025-08-11 12:15', bet: 10000, valid: 10000, pay: 8500, wl: -1500 }
      ] },
    deposit: { title: 'sidebar.depositRecord', date: 'req', filter: { key: 'record.status', field: 'st', opts: ['ok', 'wait'] },
      total: { key: 'record.totalDeposit', field: 'amt' },
      cols: [{ k: 'no', h: 'record.txNo' }, { k: 'req', h: 'record.requestTime' }, { k: 'amt', h: 'record.depositAmount', num: true }, { k: 'st', h: 'record.status', status: true }, { k: 'method', h: 'record.method', i18n: true }, { k: 'ref', h: 'record.bankRef' }, { k: 'done', h: 'record.completeTime' }, { k: 'remark', h: 'record.remark', i18n: true, wrap: true }],
      rows: [
        { no: 'DP20250812001', req: '2025-08-12 09:12', amt: 100000, st: 'ok', method: 'pay.bankCard', ref: 'REF881234', done: '2025-08-12 09:15', remark: '' },
        { no: 'DP20250811005', req: '2025-08-11 22:40', amt: 50000, st: 'ok', method: 'USDT-TRC20', ref: 'REF881190', done: '2025-08-11 22:41', remark: 'remark.firstDepositBonus50' },
        { no: 'DP20250810002', req: '2025-08-10 08:03', amt: 10000, st: 'wait', method: 'pay.linePay', ref: '', done: '', remark: '' }
      ] },
    withdrawal: { title: 'sidebar.withdrawalRecord', date: 'req', filter: { key: 'record.status', field: 'st', opts: ['ok', 'no'] },
      total: { key: 'record.totalWithdrawal', field: 'amt' },
      cols: [{ k: 'no', h: 'record.txNo' }, { k: 'req', h: 'record.requestTime' }, { k: 'amt', h: 'record.withdrawAmount', num: true }, { k: 'st', h: 'record.status', status: true }, { k: 'bank', h: 'record.bankName', i18n: true }, { k: 'done', h: 'record.completeDate' }, { k: 'remark', h: 'record.remark', i18n: true, wrap: true }],
      rows: [
        { no: 'WD20250812003', req: '2025-08-12 20:05', amt: 200000, st: 'ok', bank: 'bank.kookmin', done: '2025-08-12 20:40', remark: '' },
        { no: 'WD20250811001', req: '2025-08-11 11:22', amt: 30000, st: 'ok', bank: 'bank.kookmin', done: '2025-08-11 12:01', remark: '' },
        { no: 'WD20250809004', req: '2025-08-09 16:50', amt: 15000, st: 'no', bank: 'bank.kookmin', done: '', remark: 'remark.turnoverNotMet' }
      ] },
    detail: { title: 'sidebar.withdrawalDetail', date: 'date', filter: { key: 'record.type', field: 'type', opts: ['tx.deposit', 'tx.bonus'] },
      cols: [{ k: 'date', h: 'record.date' }, { k: 'type', h: 'record.type', i18n: true }, { k: 'game', h: 'record.gameName' }, { k: 'act', h: 'record.activityName', i18n: true, wrap: true }, { k: 'dep', h: 'record.depositTurnover', num: true }, { k: 'bonus', h: 'record.bonusTurnover', num: true }, { k: 'prog', h: 'record.progress', progress: true }],
      rows: [
        ['2025-08-12 10:20', 'tx.deposit', 'Sugar Crush 1000', 'remark.firstDepositBonus100', 50000, 50000, 100],
        ['2025-08-11 16:50', 'tx.deposit', 'Speed Roulette', 'remark.wedDeposit10', 30000, 3000, 100],
        ['2025-08-10 21:05', 'tx.bonus', 'Super Speed Baccarat', 'remark.weekendRebate5', 0, 12000, 68],
        ['2025-08-09 14:32', 'tx.deposit', 'Mahjong Ways', 'remark.depositFullGift', 20000, 20000, 100],
        ['2025-08-08 09:15', 'tx.bonus', 'Lightning Roulette', 'remark.vipBonus', 0, 8000, 42],
        ['2025-08-07 19:47', 'tx.deposit', 'Fortune Tiger', 'remark.firstDepositBonus100', 15000, 15000, 100],
        ['2025-08-06 12:03', 'tx.bonus', 'Le Bandit', 'remark.birthdayGift', 0, 5000, 100],
        ['2025-08-05 23:18', 'tx.deposit', 'Bac Bo', 'remark.dailyCheckIn', 10000, 1000, 100],
        ['2025-08-04 08:50', 'tx.bonus', 'Mega Fishing', 'remark.referralBonus', 0, 3000, 25],
        ['2025-08-03 17:26', 'tx.deposit', 'Teen Patti 3 Card', 'remark.sunDeposit', 25000, 2500, 100]
      ].map(function (r) { return { date: r[0], type: r[1], game: r[2], act: r[3], dep: r[4], bonus: r[5], prog: r[6] }; }) },
    account: { title: 'sidebar.accountRecord', date: 'time', filter: { key: 'record.txType', field: 'type', opts: ['tx.deposit', 'tx.bet', 'tx.payout', 'tx.withdrawal'] },
      cols: [{ k: 'type', h: 'record.txType', i18n: true }, { k: 'time', h: 'record.time' }, { k: 'amt', h: 'record.txAmount', signed: true }, { k: 'bal', h: 'record.currentBalance', num: true }, { k: 'no', h: 'record.txNo' }, { k: 'content', h: 'record.content', i18n: true }],
      rows: [
        { type: 'tx.deposit', time: '2025-08-12 09:15', amt: 100000, bal: 1000000000, no: 'TX99201', content: 'acctRecord.bankCardDeposit' },
        { type: 'tx.bet', time: '2025-08-12 15:48', amt: -50000, bal: 999900000, no: 'TX99202', content: 'acctRecord.sportsBet' },
        { type: 'tx.payout', time: '2025-08-12 15:50', amt: 92500, bal: 999992500, no: 'TX99203', content: 'acctRecord.sportsPayout' },
        { type: 'tx.withdrawal', time: '2025-08-11 20:40', amt: -200000, bal: 999792500, no: 'TX99150', content: 'acctRecord.bankCardWithdrawal' }
      ] },
    pl: { title: 'sidebar.profitLoss', date: 'date', filter: { key: 'record.gameType', field: 'type', opts: ['game.slot', 'game.live', 'game.sport', 'game.fish'] }, foot: true,
      cols: [{ k: 'date', h: 'record.date' }, { k: 'type', h: 'record.gameType', i18n: true }, { k: 'wl', h: 'record.totalWinLoss', signed: true }, { k: 'bet', h: 'record.betAmount', num: true }, { k: 'valid', h: 'record.validBet', num: true }, { k: 'pay', h: 'record.payoutAmount', num: true }, { k: 'rebate', h: 'record.rebate', num: true }],
      rows: [
        { date: '2025-08-12', type: 'game.slot', wl: -41700, bet: 640000, valid: 610000, pay: 598300, rebate: 3050 },
        { date: '2025-08-12', type: 'game.live', wl: 88000, bet: 500000, valid: 500000, pay: 588000, rebate: 2500 },
        { date: '2025-08-11', type: 'game.sport', wl: 45000, bet: 200000, valid: 195000, pay: 245000, rebate: 975 },
        { date: '2025-08-11', type: 'game.fish', wl: -3800, bet: 90000, valid: 89000, pay: 86200, rebate: 445 },
        { date: '2025-08-10', type: 'game.slot', wl: -16500, bet: 600000, valid: 570000, pay: 583500, rebate: 2850 },
        { date: '2025-08-10', type: 'game.live', wl: 24400, bet: 360000, valid: 360000, pay: 384400, rebate: 1800 },
        { date: '2025-08-09', type: 'game.sport', wl: -4000, bet: 120000, valid: 115000, pay: 116000, rebate: 575 },
        { date: '2025-08-09', type: 'game.fish', wl: -6000, bet: 60000, valid: 59000, pay: 54000, rebate: 295 }
      ] },
    mall: { title: 'sidebar.mallRecord', views: [
      { tab: 'record.purchaseRecord', date: 'time',
        cols: [{ k: 'time', h: 'record.purchaseTime' }, { k: 'no', h: 'record.orderNo' }, { k: 'amt', h: 'record.amount', num: true, cur: true }],
        rows: [
          { time: '2025-08-12 10:20:36', no: 'PO25081201', amt: 980 }, { time: '2025-08-11 16:50:12', no: 'PO25081104', amt: 100 },
          { time: '2025-08-10 11:05:48', no: 'PO25081006', amt: 2800 }, { time: '2025-08-09 22:14:05', no: 'PO25080903', amt: 4500 }
        ] },
      { tab: 'record.drawRecord', date: 'time',
        cols: [{ k: 'time', h: 'record.drawTime' }, { k: 'prize', h: 'record.prize', i18n: true }],
        rows: [
          { time: '2025-08-12 10:21', prize: 'mall.prize.cash888' }, { time: '2025-08-12 10:21', prize: 'mall.prize.spins3' },
          { time: '2025-08-11 16:52', prize: 'mall.prize.points50' }, { time: '2025-08-10 11:07', prize: 'mall.prize.mysteryGift' },
          { time: '2025-08-09 22:15', prize: 'mall.prize.coins20' }, { time: '2025-08-09 22:15', prize: 'mall.prize.depositBonus10' }
        ] }
    ] },
    friends: { title: 'referral.friends', date: 'reg', filter: { key: 'record.status', field: 'st', opts: ['ok', 'wait'], labels: { ok: 'referral.statusDone', wait: 'referral.statusPending' } },
      cols: [{ k: 'reg', h: 'referral.colReg' }, { k: 'acct', h: 'referral.colAccount' }, { k: 'login', h: 'referral.colLogin' }, { k: 'st', h: 'referral.colStatus', status: true }, { k: 'reward', h: 'referral.colReward', num: true }],
      rows: [
        ['2026-10-12 21:08', 'kimminjun88', '2026-10-15 22:41', true, 10000], ['2026-10-09 14:32', 'luckystar07', '2026-10-14 09:15', true, 25000],
        ['2026-10-05 18:47', 'parkjiho', '2026-10-05 19:02', false, 0], ['2026-09-28 11:20', 'winnerlee', '2026-10-13 23:58', true, 150000],
        ['2026-09-21 09:55', 'choiyuna22', '2026-09-22 10:31', false, 0], ['2026-09-14 16:03', 'jackpotking', '2026-10-11 20:17', true, 1250000],
        ['2026-09-02 13:44', 'hanseoyeon', '2026-09-02 13:50', false, 0]
      ].map(function (r) { return { reg: r[0], acct: r[1].slice(0, 2) + '***' + r[1].slice(-2), login: r[2], st: r[3] ? 'ok' : 'wait', reward: r[4] }; }) }
  };
  var ST = { ok: ['record.statusCompleted', 'badge-success', 'check'], wait: ['record.statusProcessing', 'badge-info', 'clock'], no: ['record.statusRejected', 'badge-danger', 'x'] };

  function signed(v) {
    if (!v) return '<span class="sg-zero">0</span>';
    return v > 0 ? '<span class="sg-up">+' + fmt(v) + ' <span aria-hidden="true">▲</span></span>' : '<span class="sg-down">−' + fmt(-v) + ' <span aria-hidden="true">▼</span></span>';
  }
  function cell(c, r, labels) {
    var v = r[c.k];
    if (c.signed) return signed(v);
    if (c.num) return (c.cur ? '₩ ' : '') + fmt(v);
    if (c.status) { var s = ST[v]; var key = (labels && labels[v]) || s[0]; return '<span class="badge ' + s[1] + '">' + icon(s[2], 'size-3') + tx(key) + '</span>'; }
    if (c.progress) return '<span class="flex items-center justify-end gap-2"><span class="bar w-16' + (v >= 100 ? ' bar-win' : '') + '"><i style="width:' + v + '%"></i></span><span class="num w-10 text-right font-bold' + (v >= 100 ? ' text-win' : '') + '">' + v + '%</span></span>';
    if (!v) return '<span class="text-text-dim">—</span>';
    if (c.i18n && /^[a-zA-Z]+\.[\w.]+$/.test(v) && t(v) !== v) return tx(v);
    return '<span class="num">' + esc(v) + '</span>';
  }

  function renderRecords(root, cfg) {
    var views = cfg.views || [cfg];
    var st = { view: 0, start: '', end: '', type: '', page: 1, size: 5, open: {} };
    var uid = root.getAttribute('data-records');
    root.innerHTML =
      (cfg.views ? '<div role="tablist" class="mb-3 flex gap-2" data-i18n-aria="' + cfg.title + '" aria-label="' + esc(t(cfg.title)) + '">' + views.map(function (v, i) {
        return '<button type="button" role="tab" class="pill" id="' + uid + '-tab' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-rec-view="' + i + '">' + tx(v.tab) + '</button>';
      }).join('') + '</div>' : '') +
      '<form data-rec-filter novalidate class="panel mb-(--gap-inner) grid grid-cols-[minmax(0,1fr)] gap-3 dt:flex dt:flex-wrap dt:items-end">' +
      '<div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 dt:w-[22rem]">' +
      '<label class="block min-w-0"><span class="field-label" data-i18n="record.startDate">' + esc(t('record.startDate')) + '</span><input type="date" name="start" class="field num min-w-0 px-2.5" /></label>' +
      '<span class="pb-3.5 text-sm text-text-dim" data-i18n="record.to">' + esc(t('record.to')) + '</span>' +
      '<label class="block min-w-0"><span class="field-label" data-i18n="record.endDate">' + esc(t('record.endDate')) + '</span><input type="date" name="end" class="field num min-w-0 px-2.5" /></label></div>' +
      '<div data-rec-type-wrap></div>' +
      '<div class="grid grid-cols-2 gap-2 dt:flex"><button type="submit" class="btn btn-gold btn-field">' + tx('record.search') + '</button><button type="button" data-rec-reset class="btn btn-ghost btn-field">' + tx('record.reset') + '</button></div>' +
      '<p data-rec-err class="field-err m-0 min-h-0 dt:basis-full" role="alert"></p></form>' +
      '<div class="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm" data-rec-summary></div>' +
      '<div data-rec-body></div>' +
      '<div class="mt-3 flex flex-wrap items-center justify-between gap-3" data-rec-pager></div>';
    var form = $('[data-rec-filter]', root);

    function view() { return views[st.view]; }
    function drawTypeFilter() {
      var f = view().filter || cfg.filter;
      var wrap = $('[data-rec-type-wrap]', root);
      if (!f) { wrap.innerHTML = ''; wrap.hidden = true; return; }
      wrap.hidden = false;
      wrap.innerHTML = '<label class="block dt:w-44"><span class="field-label" data-i18n="' + f.key + '">' + esc(t(f.key)) + '</span>' +
        '<select name="type" class="field"><option value="" data-i18n="cat.all">' + esc(t('cat.all')) + '</option>' +
        f.opts.map(function (o) { var lk = (f.labels && f.labels[o]) || (ST[o] ? ST[o][0] : o); return '<option value="' + o + '"' + (st.type === o ? ' selected' : '') + ' data-i18n="' + lk + '">' + esc(t(lk)) + '</option>'; }).join('') + '</select></label>';
    }
    function filtered() {
      var v = view(), f = v.filter || cfg.filter, dk = v.date === undefined ? cfg.date : v.date;
      return v.rows.filter(function (r) {
        if (dk) { var d = r[dk].slice(0, 10); if (st.start && d < st.start) return false; if (st.end && d > st.end) return false; }
        if (st.type && f && r[f.field] !== st.type) return false;
        return true;
      });
    }
    function draw() {
      var v = view();
      var rows = filtered();
      var pages = Math.max(1, Math.ceil(rows.length / st.size));
      if (st.page > pages) st.page = pages;
      var shown = rows.slice((st.page - 1) * st.size, st.page * st.size);
      var tot = v.total || cfg.total;
      var sum = $('[data-rec-summary]', root);
      var totalHtml = '';
      if (tot && rows.length) {
        var s = rows.reduce(function (a, r) { return a + (r.st === 'no' ? 0 : r[tot.field]); }, 0);
        totalHtml = '<span class="flex items-center gap-2"><span class="text-text-mid" data-i18n="' + tot.key + '">' + esc(t(tot.key)) + '</span><b class="num text-base">' + (tot.signed ? signed(s) : '₩ ' + fmt(s)) + '</b></span>';
      }
      sum.innerHTML = '<span class="text-text-mid">' + txn('record.count', rows.length) + '</span>' + totalHtml;
      var body = $('[data-rec-body]', root);
      if (!rows.length) {
        var filteredOut = st.start || st.end || st.type;
        body.innerHTML = '<div class="panel panel-empty">' +
          '<img src="' + IMG + 'empty/cms_v7_IMG1364_empty-no-records-400.webp" alt="" width="400" height="400" loading="lazy" class="size-40" />' +
          '<h2 class="mt-3 text-h3" data-i18n="empty.recTitle">' + esc(t('empty.recTitle')) + '</h2>' +
          '<p class="mt-1 max-w-sm text-sm text-text-mid" data-i18n="' + (filteredOut ? 'empty.recBodyFiltered' : 'empty.recBody') + '">' + esc(t(filteredOut ? 'empty.recBodyFiltered' : 'empty.recBody')) + '</p>' +
          (filteredOut ? '<button type="button" data-rec-reset class="btn btn-dark mt-4">' + tx('record.clearFilter') + '</button>' : '') + '</div>';
      } else {
        var head = v.cols.map(function (c) { return '<th scope="col"' + (c.num || c.signed || c.progress ? ' class="r"' : '') + ' data-i18n="' + c.h + '">' + esc(t(c.h)) + '</th>'; }).join('');
        var html = shown.map(function (r, ri) {
          var rid = st.view + '-' + v.rows.indexOf(r);
          var tds = v.cols.map(function (c, ci) {
            var inner = cell(c, r, (v.filter || cfg.filter || {}).labels);
            if (ci === 0 && r.parlay) {
              var open = !!st.open[rid];
              inner = '<span class="flex items-center gap-1.5">' + inner + '<button type="button" class="icon-btn icon-btn-sm" data-rec-expand="' + rid + '" aria-expanded="' + open + '" aria-controls="' + uid + '-sub-' + rid + '" data-i18n-aria="record.parlayToggle" aria-label="' + esc(t('record.parlayToggle')) + '">' + icon('chev', 'size-3.5' + (open ? ' rotate-180' : '')) + '</button></span>';
            }
            return (ci === 0 ? '<th scope="row" class="text-left font-semibold">' : '<td class="' + (c.num || c.signed || c.progress ? 'r' : '') + (c.wrap ? ' wrap' : '') + '">') + inner + (ci === 0 ? '</th>' : '</td>');
          }).join('');
          var sub = '';
          if (r.parlay) {
            var p = r.parlay;
            sub = '<tr class="sub" id="' + uid + '-sub-' + rid + '"' + (st.open[rid] ? '' : ' hidden') + '><td colspan="' + v.cols.length + '"><div class="p-2">' +
              '<p class="mb-2 text-xs text-text-mid">' + tx(p.label) + ' · ' + tx('record.combinedOdds') + ' <b class="num text-gold-hi">' + p.odds + '</b></p>' +
              '<div class="overflow-x-auto"><table><thead><tr>' + ['record.league', 'record.event', 'record.selection', 'record.odds', 'record.result', 'record.winLoss'].map(function (h, i) { return '<th scope="col"' + (i === 3 ? ' class="r"' : '') + ' data-i18n="' + h + '">' + esc(t(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
              p.legs.map(function (l) { return '<tr><td>' + tx(l[0]) + '</td><td>' + tx(l[1][0]) + ' vs ' + tx(l[1][1]) + '</td><td>' + tx(l[2]) + '</td><td class="r num">' + l[3] + '</td><td class="num">' + l[4] + '</td><td><span class="badge badge-success">' + icon('check', 'size-3') + tx(l[5]) + '</span></td></tr>'; }).join('') +
              '</tbody></table></div></div></td></tr>';
          }
          return '<tr>' + tds + '</tr>' + sub;
        }).join('');
        var foot = '';
        if (v.foot || cfg.foot) {
          foot = '<tfoot><tr>' + v.cols.map(function (c, ci) {
            if (ci === 0) return '<th scope="row" class="text-left" data-i18n="record.subtotal">' + esc(t('record.subtotal')) + '</th>';
            if (!c.num && !c.signed) return '<td></td>';
            var s = rows.reduce(function (a, r) { return a + r[c.k]; }, 0);
            return '<td class="r">' + (c.signed ? signed(s) : fmt(s)) + '</td>';
          }).join('') + '</tr></tfoot>';
        }
        body.innerHTML = '<div class="rec-wrap" tabindex="0" role="region" aria-labelledby="' + uid + '-cap"><table class="rec"><caption id="' + uid + '-cap" class="sr-only">' + tx(cfg.views ? v.tab : cfg.title) + '</caption>' +
          '<thead><tr>' + head + '</tr></thead><tbody>' + html + '</tbody>' + foot + '</table></div>';
      }
      var pager = $('[data-rec-pager]', root);
      var btns = '';
      for (var i = 1; i <= pages; i++) btns += '<button type="button" class="icon-btn num font-bold" data-rec-page="' + i + '"' + (i === st.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
      pager.innerHTML = '<label class="flex items-center gap-2 text-sm text-text-mid"><span data-i18n="record.perPage">' + esc(t('record.perPage')) + '</span>' +
        '<select data-rec-size class="field w-20">' + [5, 10, 20].map(function (n) { return '<option' + (n === st.size ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
        '<nav class="flex items-center gap-1.5" data-i18n-aria="record.pagination" aria-label="' + esc(t('record.pagination')) + '">' +
        '<button type="button" class="icon-btn" data-rec-page="' + (st.page - 1) + '"' + (st.page <= 1 ? ' disabled' : '') + ' data-i18n-aria="record.prevPage" aria-label="' + esc(t('record.prevPage')) + '">' + icon('left', 'size-4') + '</button>' + btns +
        '<button type="button" class="icon-btn" data-rec-page="' + (st.page + 1) + '"' + (st.page >= pages ? ' disabled' : '') + ' data-i18n-aria="record.nextPage" aria-label="' + esc(t('record.nextPage')) + '">' + icon('right', 'size-4') + '</button></nav>';
    }
    function reset() { st.start = st.end = st.type = ''; st.page = 1; form.reset(); setErr(''); drawTypeFilter(); draw(); }
    function setErr(k) { var p = $('[data-rec-err]', root); p.textContent = k ? t(k) : ''; $$('input[type=date]', form).forEach(function (i) { i.setAttribute('aria-invalid', k ? 'true' : 'false'); }); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = form.start.value, en = form.end.value;
      if (s && en && s > en) { setErr('record.errRange'); form.start.focus(); return; }
      setErr('');
      st.start = s; st.end = en; st.type = form.type ? form.type.value : ''; st.page = 1;
      draw();
    });
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-rec-reset]')) { reset(); return; }
      var pg = e.target.closest('[data-rec-page]');
      if (pg && !pg.disabled) { st.page = Number(pg.getAttribute('data-rec-page')); draw(); var cur = $('[data-rec-page][aria-current]', root); if (cur) cur.focus(); return; }
      var ex = e.target.closest('[data-rec-expand]');
      if (ex) { var id = ex.getAttribute('data-rec-expand'); st.open[id] = !st.open[id]; draw(); $('[data-rec-expand="' + id + '"]', root).focus(); return; }
      var vt = e.target.closest('[data-rec-view]');
      if (vt) { selectView(Number(vt.getAttribute('data-rec-view'))); }
    });
    root.addEventListener('keydown', function (e) {
      var vt = e.target.closest('[data-rec-view]');
      if (!vt || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var n = (st.view + (e.key === 'ArrowRight' ? 1 : -1) + views.length) % views.length;
      selectView(n);
      $('[data-rec-view="' + n + '"]', root).focus();
    });
    function selectView(n) {
      st.view = n; st.page = 1; st.type = '';
      $$('[data-rec-view]', root).forEach(function (b, i) { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; });
      drawTypeFilter(); draw();
    }
    root.addEventListener('change', function (e) { if (e.target.matches('[data-rec-size]')) { st.size = Number(e.target.value); st.page = 1; draw(); $('[data-rec-size]', root).focus(); } });
    document.addEventListener('v7:locale', function () { drawTypeFilter(); draw(); var p = $('[data-rec-err]', root); if (p.textContent) setErr('record.errRange'); });
    drawTypeFilter();
    draw();
    if (cfg.views && location.hash === '#draw') {
      var di = views.map(function (v) { return v.tab; }).indexOf('record.drawRecord');
      if (di > 0) selectView(di);
    }
  }

  var recReady = false;
  function initRecords() {
    if (!gate() || recReady) return;
    recReady = true;
    $$('[data-records]').forEach(function (root) { renderRecords(root, REC[root.getAttribute('data-records')]); });
  }

  /* ── 會員中心：最近交易沿用帳戶紀錄前四筆 ── */
  function initAccount() {
    if (!gate()) return;
    var tb = $('[data-recent]');
    if (tb) tb.innerHTML = REC.account.rows.map(function (r) {
      return '<tr><th scope="row" class="text-left font-semibold">' + tx(r.type) + '</th><td class="num text-text-mid">' + r.time + '</td><td class="r">' + signed(r.amt) + '</td></tr>';
    }).join('');
    $$('[data-user-name]').forEach(function (el) { el.textContent = load('v7.nickname', USER.name); });
    $$('[data-wd-bal]').forEach(function (el) { el.textContent = fmt(USER.balance); });
  }

  /* ── 個人資料：暱稱編輯（只存本機） ── */
  var piReady = false;
  function initPersonal() {
    if (!gate() || piReady) return;
    piReady = true;
    var view = $('[data-pi-view]'), form = $('[data-pi-form]'), input = $('#pi-nick');
    function show() { $('[data-pi-nickname]').textContent = load('v7.nickname', USER.name); }
    show();
    $('[data-pi-edit]').addEventListener('click', function () { view.hidden = true; form.hidden = false; input.value = load('v7.nickname', USER.name); input.focus(); });
    $('[data-pi-cancel]').addEventListener('click', function () { form.hidden = true; view.hidden = false; setErr(form, 'pi-nick', ''); $('[data-pi-edit]').focus(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!setErr(form, 'pi-nick', /^[A-Za-z0-9_]{3,16}$/.test(v) ? '' : 'pi.nickRule')) { input.focus(); return; }
      save('v7.nickname', v);
      show(); form.hidden = true; view.hidden = false; $('[data-pi-edit]').focus();
      toast(t('pi.saved'));
    });
  }

  /* ── 修改登入密碼（佔位：驗證後登出） ── */
  var cpReady = false;
  function initChangePassword() {
    if (!gate() || cpReady) return;
    cpReady = true;
    var form = $('[data-cp-form]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = $('#cp-cur').value, nw = $('#cp-new').value, cf = $('#cp-confirm').value;
      var ok = setErr(form, 'cp-cur', cur ? '' : 'cp.errCurrent');
      ok = setErr(form, 'cp-new', nw.length >= 5 && nw.length <= 16 ? (nw === cur ? 'cp.errSame' : '') : 'cp.errLength') && ok;
      ok = setErr(form, 'cp-confirm', cf && cf === nw ? '' : 'cp.errMatch') && ok;
      if (!ok) { var bad = $('[aria-invalid="true"]', form); if (bad) bad.focus(); return; }
      var btn = $('[type=submit]', form);
      btn.disabled = true;
      setTimeout(function () {
        btn.disabled = false;
        form.reset();
        save('v7.auth', '');
        refreshAuth();
        toast(t('cp.done'));
      }, 600);
    });
  }

  /* ── 推薦中心：推薦碼 4–12 位英數（只存本機）、複製連結 ── */
  var RF_BASE = 'https://www.100.gg/?partnercode=';
  var rfReady = false;
  /* ── 安全中心：四項保護的狀態（登入密碼、交易密碼、Email、手機），沿用個人資料頁與既有「未設定」標示 ── */
  var SEC_ITEMS = [
    { id: 'loginPw', key: 'sec.itemLoginPw', on: true, ok: 'sec.set' },
    { id: 'fundPw', key: 'sec.itemFundPw', on: false, ok: 'sec.set' },
    { id: 'email', key: 'pi.email', on: true, ok: 'sec.bound' },
    { id: 'phone', key: 'pi.phone', on: true, ok: 'sec.bound' }
  ];
  function secBadge(on, okKey) {
    return on ? '<span class="badge badge-success">' + icon('check', 'size-3.5') + tx(okKey) + '</span>'
      : '<span class="badge badge-warn">' + icon('x', 'size-3.5') + tx('sec.unset') + '</span>';
  }
  function initSecurity() {
    if (!gate()) return;
    var n = SEC_ITEMS.filter(function (x) { return x.on; }).length;
    var lv = n === SEC_ITEMS.length ? ['sec.levelHigh', 'text-win'] : n >= SEC_ITEMS.length - 1 ? ['sec.levelMid', 'text-warn'] : ['sec.levelLow', 'text-danger'];
    var h = $('[data-sec-level]');
    h.classList.remove('text-win', 'text-warn', 'text-danger');
    h.classList.add(lv[1]);
    $('[data-sec-level-text]').innerHTML = tx(lv[0]);
    var cnt = $('[data-sec-count]');
    cnt.setAttribute('data-i18n', 'sec.levelCount');
    cnt.setAttribute('data-i18n-n', n);
    cnt.textContent = t('sec.levelCount', { n: n });
    var meter = $('[data-sec-meter]');
    meter.className = 'sec-meter ' + lv[1];
    meter.setAttribute('aria-hidden', 'true');
    meter.innerHTML = SEC_ITEMS.map(function (x, i) { return '<li' + (i < n ? ' data-on' : '') + '></li>'; }).join('');
    $('[data-sec-items]').innerHTML = SEC_ITEMS.map(function (x) {
      return '<li class="flex min-h-8 items-center gap-2 text-sm"><span class="min-w-0 flex-1 font-bold">' + tx(x.key) + '</span>' + secBadge(x.on, x.ok) + '</li>';
    }).join('');
    $('[data-sec-hint]').hidden = n === SEC_ITEMS.length;
    $$('[data-sec-badge]').forEach(function (el) {
      var ids = el.getAttribute('data-sec-badge').split(' ');
      var its = SEC_ITEMS.filter(function (x) { return ids.indexOf(x.id) >= 0; });
      el.className = 'contents';
      el.innerHTML = secBadge(its.every(function (x) { return x.on; }), its[0].ok);
    });
  }

  function initReferral() {
    if (!gate() || rfReady) return;
    rfReady = true;
    var code = load('v7.referral', 'pro003');
    var inp = $('#rf-code'), link = $('#rf-link'), sv = $('[data-rf-save]'), er = $('#rf-code-err');
    inp.value = code; link.value = RF_BASE + code;
    function sync() {
      var v = inp.value.trim(), valid = /^[A-Za-z0-9]{4,12}$/.test(v);
      inp.setAttribute('aria-invalid', String(!valid && v !== ''));
      er.textContent = valid || v === '' ? '' : t('referral.codeRule');
      sv.disabled = !valid || v === code;
    }
    inp.addEventListener('input', sync);
    sv.addEventListener('click', function () {
      var v = inp.value.trim();
      if (!/^[A-Za-z0-9]{4,12}$/.test(v)) return;
      code = v; save('v7.referral', v); link.value = RF_BASE + v; sync();
      toast(t('referral.saved'));
    });
    $$('[data-rf-copy]').forEach(function (cp) {
      cp.addEventListener('click', function () {
        var fallback = function () { link.select(); try { document.execCommand('copy'); } catch (err) { /* 舊瀏覽器 */ } };
        try { var p = navigator.clipboard.writeText(link.value); if (p && p.catch) p.catch(fallback); } catch (e) { fallback(); }
        toast(t('referral.copied'));
      });
    });
    sync();
    var fr = REC.friends.rows;
    var stat = { invited: fr.length, done: fr.filter(function (r) { return r.st === 'ok'; }).length, reward: fr.reduce(function (a, r) { return a + r.reward; }, 0) };
    $$('[data-rf-stat]').forEach(function (el) { el.textContent = fmt(stat[el.getAttribute('data-rf-stat')]); });
    var root = $('[data-records]');
    if (root) renderRecords(root, REC.friends);
  }

  /* ── 遊戲分類頁（老虎機／真人／捕魚／小遊戲）：名單來自 CATALOG，tags 以清單順序標記 ── */
  var LISTS = {
    'slot.html': { cat: 'slot', tags: { 0: 'e', 5: 'h', 12: 'n', 21: 'h', 33: 'h', 36: 'n', 40: 'e', 44: 'h' } },
    'live.html': { cat: 'live', tags: { 0: 'h', 1: 'e', 9: 'h', 17: 'n', 33: 'h', 36: 'n', 40: 'e', 44: 'h' } },
    'fish.html': { cat: 'fish', tags: { 0: 'h', 6: 'e', 14: 'h', 22: 'n', 33: 'h', 36: 'n', 40: 'e', 44: 'h' } },
    'mini-games.html': { cat: 'mini', tags: { 0: 'h', 3: 'e', 11: 'n', 20: 'h', 33: 'h', 36: 'n', 40: 'e', 44: 'h' } }
  };
  var PAGE_SIZE = 20;
  function initListing(again) {
    var cfg = LISTS[page];
    var grid = $('[data-list-grid]');
    if (!cfg || !grid) return;
    var games = cfg.list || (cfg.list = gamesIn(cfg.cat));
    games.forEach(function (g, i) { g.tag = cfg.tags[i] || ''; });
    var state = window.__v7list || (window.__v7list = { tag: 'all', q: '', fav: false, limit: PAGE_SIZE });
    var input = $('[data-list-search]');
    function draw() {
      var q = state.q.trim().toLowerCase();
      var fl = favs();
      var matched = games.filter(function (g) {
        return (state.tag === 'all' || g.tag === state.tag) && (!state.fav || fl.indexOf(g.id) >= 0) &&
          (!q || g.name.toLowerCase().indexOf(q) >= 0);
      });
      var shown = q ? matched : matched.slice(0, state.limit);
      $$('[data-list-tag]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-list-tag') === state.tag)); });
      $('[data-fav-only]').setAttribute('aria-pressed', String(state.fav));
      var cnt = $('[data-count]');
      cnt.setAttribute('data-i18n-n', matched.length);
      cnt.textContent = t('hot.count', { n: matched.length });
      grid.hidden = !matched.length;
      $('[data-empty]').hidden = !!matched.length;
      grid.innerHTML = shown.map(function (g, i) { return gameCard(g, i < 4); }).join('');
      var more = $('[data-list-more]');
      more.hidden = !!q || matched.length <= state.limit;
      if (!matched.length) {
        var favMode = state.fav && !q;
        $('[data-empty-title]').textContent = favMode ? t('hot.favEmpty') : t('hot.emptyTitle', { q: state.q });
        $('[data-empty-body]').textContent = favMode ? t('hot.favEmptyBody') : t('hot.emptyBody');
        $('[data-clear]').hidden = favMode;
      }
    }
    draw();
    if (again) return;
    $$('[data-list-tag]').forEach(function (b) { b.addEventListener('click', function () { state.tag = b.getAttribute('data-list-tag'); state.limit = PAGE_SIZE; draw(); }); });
    $('[data-fav-only]').addEventListener('click', function () { state.fav = !state.fav; state.limit = PAGE_SIZE; draw(); });
    input.addEventListener('input', function () { state.q = input.value; draw(); });
    $('[data-list-search-form]').addEventListener('submit', function (e) { e.preventDefault(); state.q = input.value; draw(); });
    $('[data-clear]').addEventListener('click', function () { state.q = ''; input.value = ''; state.tag = 'all'; draw(); input.focus(); });
    $('[data-list-more]').addEventListener('click', function () {
      var first = state.limit;
      state.limit += PAGE_SIZE;
      draw();
      var next = grid.children[first];
      var b = next && next.querySelector('[data-play]');
      if (b) b.focus(); else $('[data-list-more]').focus();
    });
    bindGames(grid, draw);
    document.addEventListener('v7:locale', draw);
  }

  /* ── 體育：運動項目＋聯賽頁籤、搜尋、賠率表、投注單；賽事與賠率沿用 v6 ── */
  var SPORTS = [['all', 'sport.all'], ['football', 'sport.football'], ['tennis', 'sport.tennis'], ['basketball', 'sport.basketball'], ['baseball', 'sport.baseball'], ['american-football', 'sport.americanFootball'], ['ice-hockey', 'sport.iceHockey'], ['boxing', 'sport.boxing'], ['esports', 'sport.esports'], ['volleyball', 'sport.volleyball'], ['ufc', 'sport.ufc']];
  var FIXTURES = [
    ['football', 'league.premierLeague', "67'", 'team.manchesterUnited', 'team.liverpool', '1', '2', ['2.35', '3.10', '2.80']],
    ['football', 'league.premierLeague', '08/06 20:00', 'team.manchesterCity', 'team.chelsea', '', '', ['1.85', '3.60', '4.20']],
    ['football', 'league.laLiga', '08/07 03:00', 'team.realMadrid', 'team.barcelona', '', '', ['2.10', '3.40', '3.30']],
    ['football', 'league.bundesliga', '08/07 01:30', 'team.bayernMunich', 'team.borussiaDortmund', '', '', ['1.55', '4.20', '5.50']],
    ['football', 'league.serieA', "23'", 'team.acMilan', 'team.interMilan', '0', '0', ['2.60', '3.20', '2.55']],
    ['football', 'league.ligue1', '08/06 22:00', 'team.psg', 'team.lyon', '', '', ['1.40', '4.80', '6.50']],
    ['football', 'league.championsLeague', '08/08 03:00', 'team.realMadrid', 'team.manchesterCity', '', '', ['2.90', '3.50', '2.30']],
    ['basketball', 'NBA', '3Q 08:12', 'team.lakers', 'team.warriors', '88', '82', ['1.75', '2.05']],
    ['basketball', 'NBA', '08/06 19:30', 'team.celtics', 'team.heat', '', '', ['1.30', '3.40']],
    ['basketball', 'NBA', '08/07 08:00', 'team.bucks', 'team.sixers', '', '', ['1.90', '1.90']],
    ['baseball', 'MLB', '08/06 07:05', 'team.yankees', 'team.redSox', '', '', ['1.65', '2.25']],
    ['baseball', 'league.cpbl', '08/06 18:35', 'team.ctbcBrothers', 'team.uniLions', '', '', ['1.95', '1.85']],
    ['baseball', 'league.npb', '08/06 17:00', 'team.yomiuriGiants', 'team.hanshinTigers', '', '', ['1.75', '2.05']],
    ['tennis', 'league.atp', '08/07 14:00', 'team.rogerFederer', 'team.rafaelNadal', '', '', ['2.20', '1.65']],
    ['tennis', 'league.wta', '08/07 16:00', 'team.naomiOsaka', 'team.mariaSharapova', '', '', ['1.50', '2.55']],
    ['esports', 'league.lol', 'Game 2', 'T1', 'GenG', '1', '0', ['1.60', '2.30']],
    ['esports', 'league.csgo', '08/06 21:00', 'Vitality', 'NAVI', '', '', ['1.45', '2.70']],
    ['esports', 'league.dota2', '08/07 20:00', 'Team Spirit', 'OG', '', '', ['1.70', '2.10']],
    ['american-football', 'NFL', '08/08 07:00', 'team.hawks', 'team.giants', '', '', ['1.35', '3.20']],
    ['ice-hockey', 'NHL', '08/07 09:00', 'team.mapleLeafs', 'team.blackhawks', '', '', ['1.80', '2.00']]
  ].map(function (r, i) { return { i: i, sp: r[0], lg: r[1], when: r[2], live: r[5] !== '', h: r[3], a: r[4], hs: r[5], as: r[6], o: r[7].length === 3 ? r[7] : [r[7][0], '—', r[7][1]] }; });
  function isKey(v) { return /^[a-z]+\.[A-Za-z0-9]+$/.test(v); }
  function lbl(v) { return isKey(v) ? tx(v) : esc(v); }
  function plain(v) { return isKey(v) ? t(v) : v; }
  var sportState = { sp: 'all', lg: '', q: '', picks: {} };
  function initSport(again) {
    var body = $('[data-fixtures]');
    if (!body) return;
    var st = sportState;
    var sides = ['sport.homeWin', 'sport.draw', 'sport.awayWin'];
    var lgs = [];
    FIXTURES.forEach(function (m) { if (lgs.indexOf(m.lg) < 0) lgs.push(m.lg); });
    var heroN = { live: FIXTURES.filter(function (m) { return m.live; }).length, sports: SPORTS.filter(function (x) { return FIXTURES.some(function (m) { return m.sp === x[0]; }); }).length, leagues: lgs.length };
    $$('[data-sp-hero]').forEach(function (el) { var k = el.getAttribute('data-sp-hero'); el.innerHTML = txn(el.getAttribute('data-key'), heroN[k]); });
    function inSport(m) { return st.sp === 'all' || m.sp === st.sp; }
    function drawTabs() {
      $('[data-sports]').innerHTML = SPORTS.map(function (s) {
        var n = FIXTURES.filter(function (m) { return s[0] === 'all' || m.sp === s[0]; }).length;
        return '<button type="button" class="pill shrink-0" data-sp="' + s[0] + '" aria-pressed="' + (st.sp === s[0]) + '">' + tx(s[1]) + '<span class="num text-xs opacity-70">' + n + '</span></button>';
      }).join('');
      var leagues = [];
      FIXTURES.forEach(function (m) { if (inSport(m) && leagues.indexOf(m.lg) < 0) leagues.push(m.lg); });
      if (st.lg && leagues.indexOf(st.lg) < 0) st.lg = '';
      var lt = $('[data-leagues]');
      lt.hidden = leagues.length < 2;
      lt.innerHTML = '<button type="button" class="pill shrink-0" data-lg="" aria-pressed="' + (!st.lg) + '">' + tx('sport.allLeagues') + '</button>' +
        leagues.map(function (l) { return '<button type="button" class="pill shrink-0" data-lg="' + esc(l) + '" aria-pressed="' + (st.lg === l) + '">' + lbl(l) + '</button>'; }).join('');
    }
    function rows() {
      var q = st.q.trim().toLowerCase();
      return FIXTURES.filter(function (m) {
        if (!inSport(m) || (st.lg && m.lg !== st.lg)) return false;
        if (!q) return true;
        return [m.lg, m.h, m.a].some(function (v) { return plain(v).toLowerCase().indexOf(q) >= 0 || v.toLowerCase().indexOf(q) >= 0; });
      });
    }
    function status(m) {
      return m.live ? '<span class="inline-flex items-center gap-1.5 font-extrabold text-live"><span class="pulse" aria-hidden="true"></span>LIVE ' + esc(m.when) + '</span>' : '<span class="num text-text-mid">' + esc(m.when) + '</span>';
    }
    function drawTable() {
      var list = rows();
      var cnt = $('[data-count]');
      cnt.setAttribute('data-i18n-n', list.length);
      cnt.textContent = t('sport.matchCount', { n: list.length });
      $('[data-fixtures-empty]').hidden = !!list.length;
      $('[data-fixtures-wrap]').hidden = !list.length;
      body.innerHTML = list.map(function (m) {
        var team = function (n, s) { return '<span class="flex items-center justify-between gap-3"><span class="truncate font-bold">' + lbl(n) + '</span>' + (s !== '' ? '<b class="num text-gold-hi">' + esc(s) + '</b>' : '') + '</span>'; };
        return '<tr><th scope="row" class="w-full min-w-40 max-w-64 text-left font-normal"><span class="mb-1 flex flex-wrap items-center gap-x-2 text-xs text-text-dim">' + lbl(m.lg) + '<span class="dt:hidden">' + status(m) + '</span></span>' +
          team(m.h, m.hs) + team(m.a, m.as) + '</th>' +
          '<td class="max-dt:hidden">' + status(m) + '</td>' +
          m.o.map(function (o, j) {
            var dis = o === '—';
            var on = st.picks[m.i] === j;
            return '<td class="r px-1 dt:px-2"><button type="button" class="odd w-13 dt:w-18" data-pick="' + m.i + '-' + j + '" aria-pressed="' + on + '"' + (dis ? ' disabled' : '') +
              ' aria-label="' + esc(plain(m.h) + ' vs ' + plain(m.a) + ' · ' + t(sides[j]) + ' ' + o) + '"><b class="num text-sm">' + o + '</b></button></td>';
          }).join('') + '</tr>';
      }).join('');
      drawSlip();
    }
    function drawSlip() {
      var keys = Object.keys(st.picks);
      var slip = $('[data-slip]');
      slip.setAttribute('data-count', keys.length);
      var combined = keys.reduce(function (a, k) { return a * Number(FIXTURES[k].o[st.picks[k]]); }, 1);
      $('[data-slip-count]').textContent = t('sport.slipCount', { n: keys.length });
      $('[data-slip-count]').setAttribute('data-i18n-n', keys.length);
      $('[data-slip-odds]').textContent = keys.length ? combined.toFixed(2) : '—';
      $('[data-slip-empty]').hidden = !!keys.length;
      $('[data-slip-list]').innerHTML = keys.map(function (k) {
        var m = FIXTURES[k], j = st.picks[k];
        return '<li class="flex items-center gap-2 border-t border-line py-2 first:border-t-0"><div class="min-w-0 flex-1"><p class="truncate text-xs text-text-dim">' + lbl(m.lg) + '</p>' +
          '<p class="truncate text-sm font-bold">' + lbl(m.h) + ' vs ' + lbl(m.a) + '</p><p class="text-xs text-text-mid">' + tx(sides[j]) + ' <b class="num text-gold-hi">' + m.o[j] + '</b></p></div>' +
          '<button type="button" class="icon-btn size-9 border-0 bg-transparent" data-unpick="' + k + '" data-i18n-aria="sport.remove" aria-label="' + esc(t('sport.remove')) + '">' + icon('x', 'size-4') + '</button></li>';
      }).join('');
      $$('[data-slip-action]').forEach(function (b) { b.disabled = !keys.length; });
    }
    function drawAll() { drawTabs(); drawTable(); }
    drawAll();
    if (again) return;
    var main = $('#main');
    main.addEventListener('click', function (e) {
      var sp = e.target.closest('[data-sp]');
      if (sp) { st.sp = sp.getAttribute('data-sp'); st.lg = ''; drawAll(); $('[data-sp="' + st.sp + '"]').focus(); return; }
      var lg = e.target.closest('[data-lg]');
      if (lg) { st.lg = lg.getAttribute('data-lg'); drawAll(); $('[data-lg="' + st.lg + '"]').focus(); return; }
      var pk = e.target.closest('[data-pick]');
      if (pk && !pk.disabled) {
        var p = pk.getAttribute('data-pick').split('-');
        var i = Number(p[0]), j = Number(p[1]);
        if (st.picks[i] === j) delete st.picks[i]; else st.picks[i] = j;
        drawTable();
        var nb = $('[data-pick="' + i + '-' + j + '"]');
        if (nb) nb.focus();
        return;
      }
      var un = e.target.closest('[data-unpick]');
      if (un) { delete st.picks[un.getAttribute('data-unpick')]; drawTable(); var first = $('[data-unpick]') || $('[data-slip] h2'); if (first) first.focus(); return; }
      if (e.target.closest('[data-slip-clear]')) { st.picks = {}; drawTable(); return; }
      if (e.target.closest('[data-slip-bet]')) toast(t('ui.mockAction'));
    });
    var input = $('[data-sport-search]');
    input.addEventListener('input', function () { st.q = input.value; drawTable(); });
    $('[data-sport-search-form]').addEventListener('submit', function (e) { e.preventDefault(); st.q = input.value; drawTable(); });
    document.addEventListener('v7:locale', drawAll);
  }

  /* ── 活動總覽 ── */
  function initEvents(again) {
    var grid = $('[data-event-grid]');
    if (!grid) return;
    grid.innerHTML = EVENTS.map(eventCard).join('');
  }

  /* 活動頁頂：剩餘次數／截止日與 NEW／HOT 取自 EVENTS，與首頁活動卡同一份資料 */
  function eventHero() {
    var e = EVENTS.filter(function (x) { return x.href === page; })[0];
    var meta = $('[data-ev-meta]');
    if (!e) return;
    var slot = $('.ev-hero [data-cover]');
    if (slot) slot.outerHTML = eventArt(e, true);
    if (!meta) return;
    meta.innerHTML = (e.badge ? '<span class="badge w-fit ' + (e.badge === 'new' ? 'badge-new' : 'badge-live') + '">' + (e.badge === 'new' ? 'NEW' : 'HOT') + '</span>' : '') +
      // Remaining chances live inside the H5 game (its own saved state), so the banner shows only the schedule.
      '<span class="num text-h3 text-gold-hi">' + (e.end ? txn(e.end[0], e.end[1]) : tx('ev.ongoing')) + '</span>';
  }

  /* ── 活動頁：沿用 v6 以 H5 寬 iframe 嵌入 event/，語系帶 ?lang=（巨鯊、巔峰另支援中文預覽），高度填滿視窗 ── */
  function initEventFrame(again) {
    var frame = document.getElementById('luckyWheelFrame');
    if (!frame || again) return;
    eventHero();
    var base = frame.getAttribute('data-src');
    function lang() {
      var l = I.current();
      return l === 'zh' && !portraitEvent ? 'en' : l;
    }
    function load() {
      try { if (frame.contentWindow && frame.contentWindow.EventI18n && frame.getAttribute('src')) { frame.contentWindow.EventI18n.applyLocale(); if (frame.hasAttribute('data-sync-locale')) return; } } catch (e) { /* 跨來源時改用重新載入 */ }
      var target = new URL(base, location.href);
      target.searchParams.set('lang', lang());
      if (frame.getAttribute('src') !== target.href) frame.setAttribute('src', target.href);
    }
    function fit() {
      var tb = document.getElementById('v7-tabbar');
      var bottom = tb && tb.offsetHeight && getComputedStyle(tb).display !== 'none' ? tb.offsetHeight : 0;
      var top = frame.getBoundingClientRect().top + window.pageYOffset;
      // Size these players to the space below the return row.
      if (portraitEvent) {
        frame.style.height = Math.max(page === 'summit-limit.html' ? 492 : 360, window.innerHeight - top - bottom - 12) + 'px';
        return;
      }
      // Stacked layout: size the game as if it started where the hero banner starts, so the banner does not shrink the H5 scene.
      var side = document.querySelector('.ev-side');
      if (side) { var sr = side.getBoundingClientRect(); if (sr.bottom <= frame.getBoundingClientRect().top + 1) top = sr.top + window.pageYOffset; }
      frame.style.height = Math.max(520, frame.clientWidth * 1.45, window.innerHeight - top - bottom - 12) + 'px';
    }
    load();
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    document.addEventListener('v7:locale', load);
  }

  /* ── 每日簽到：月曆＋統計＋本月紀錄；示範歷史相對今天產生，登入後進頁自動簽到（沿用 v6） ── */
  var CI_MISSED = [CI_STREAK, 24, 31, 32, 33];
  function ciKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ciAdd(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function ciReward(s) { var c = ((s - 1) % 7) + 1; return c === 7 ? 100 : c * 10; }
  var ciReady = false;
  function initCheckin() {
    var root = $('[data-checkin-root]');
    if (!root || !gate() || ciReady) return;
    ciReady = true;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var todayKey = ciKey(today);
    var checked = {};
    for (var i = 1; i <= 45; i++) if (CI_MISSED.indexOf(i) < 0) checked[ciKey(ciAdd(today, -i))] = true;
    var added = loadJSON('v7.checkin', []);
    added.forEach(function (k) { checked[k] = true; });
    if (!checked[todayKey]) { checked[todayKey] = true; added.push(todayKey); save('v7.checkin', JSON.stringify(added)); }
    var view = { y: today.getFullYear(), m: today.getMonth() };
    function entries() {
      var by = {};
      Object.keys(checked).sort().forEach(function (k, idx) {
        var p = k.split('-');
        var d = new Date(+p[0], +p[1] - 1, +p[2]);
        var prev = by[ciKey(ciAdd(d, -1))];
        var streak = prev ? prev.streak + 1 : 1;
        by[k] = { key: k, date: d, streak: streak, reward: ciReward(streak), reset: streak === 1 && idx > 0 };
      });
      return by;
    }
    function render() {
      var loc = { zh: 'zh-Hant', en: 'en', ko: 'ko', th: 'th' }[I.current()] + '-u-ca-gregory';
      var by = entries();
      var keys = Object.keys(by);
      var total = keys.reduce(function (a, k) { return a + by[k].reward; }, 0);
      var cur = by[todayKey] || by[ciKey(ciAdd(today, -1))];
      var doneToday = !!checked[todayKey];
      var streak = cur ? cur.streak : 0;
      var cycleDay = doneToday ? ((streak - 1) % 7) + 1 : (streak % 7) + 1;
      function stat(k, valKey, n) {
        return '<div><dt class="text-xs font-bold text-text-mid">' + tx(k) + '</dt><dd class="num m-0 mt-1 text-h3">' + txn(valKey, n) + '</dd></div>';
      }
      var cta = doneToday
        ? '<p class="inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-win-bg px-4 font-extrabold text-win ring-1 ring-win-line">' + icon('check', 'size-5') + tx('checkin.done') + '</p>'
        : '<button type="button" data-ci-checkin class="btn btn-gold btn-lg w-fit">' + icon('cal', 'size-5') + tx('checkin.today') + '</button>';
      var hero = '<section class="page-hero" aria-labelledby="ci-streak">' +
        '<img data-page-art class="page-hero-art" alt="" decoding="async" />' +
        '<p class="sec-kicker">' + tx('checkin.curStreak') + '</p>' +
        '<p id="ci-streak" class="num text-display text-gold-hi">' + txn('checkin.days', streak) + '</p>' +
        '<p class="text-sm text-text-mid">' + txn('checkin.nextReward', ciReward(doneToday ? streak + 1 : streak + 2)) + '</p>' +
        cta +
        '<dl class="m-0 mt-1 grid max-w-sm grid-cols-2 gap-4 border-t border-line pt-3">' + stat('checkin.totalDays', 'checkin.days', keys.length) + stat('checkin.totalRewards', 'checkin.points', fmt(total)) + '</dl></section>';
      var track = '';
      for (var td = 1; td <= 7; td++) {
        var stt = td < cycleDay ? 'done' : td === cycleDay ? (doneToday ? 'today' : 'next') : 'next';
        var isToday = td === cycleDay;
        var big = td === 7;
        var mark = stt === 'done' ? '<span class="badge badge-success">' + tx('checkin.stamp') + '</span>'
          : isToday ? '<span class="badge badge-new">' + tx('when.today') + '</span>' : '';
        var coin = stt === 'next' ? icon(big ? 'chest' : 'star', big ? 'size-7' : 'size-5') : icon('check', big ? 'size-7' : 'size-5');
        track += '<li class="ci-day' + (big ? ' ci-day-7' : '') + '" data-state="' + stt + '"' + (isToday ? ' aria-current="date"' : '') + '>' +
          '<span class="ci-coin">' + coin + '</span>' +
          '<span class="ci-day-n">' + txn('checkin.dayN', td) + (big ? '<b class="block text-sm text-text">' + tx('checkin.remarkBonus') + '</b>' : '') + '</span>' +
          '<span class="ci-amt num">' + txn('checkin.points', ciReward(td)) + '</span>' + mark + '</li>';
      }
      var month = new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'long' }).format(new Date(view.y, view.m, 1));
      var wdf = new Intl.DateTimeFormat(loc, { weekday: 'short' });
      var wd = '';
      for (var w = 0; w < 7; w++) wd += '<div class="py-1 text-center text-xs font-bold text-text-dim">' + esc(wdf.format(new Date(2023, 0, 1 + w))) + '</div>';
      var first = new Date(view.y, view.m, 1);
      var days = new Date(view.y, view.m + 1, 0).getDate();
      var cells = '';
      for (var b = 0; b < first.getDay(); b++) cells += '<div></div>';
      for (var d = 1; d <= days; d++) {
        var k = ciKey(new Date(view.y, view.m, d));
        var isToday = k === todayKey;
        var done = !!checked[k];
        cells += '<div class="relative grid min-h-14 grid-rows-[auto_1fr] rounded-md border p-1.5 dt:min-h-18 ' + (isToday ? 'border-gold bg-bg-3' : done ? 'border-line bg-bg-2' : 'border-line bg-bg-0') + '"' + (isToday ? ' aria-current="date"' : '') + '>' +
          '<span class="num w-fit rounded-sm px-1 text-xs font-bold ' + (isToday ? 'bg-gold text-gold-ink' : done ? 'text-text' : 'text-text-dim') + '">' + d + '</span>' +
          (done ? '<span class="badge badge-success self-end justify-self-center max-dt:px-1.5" role="img" data-i18n-aria="checkin.stampLabel" aria-label="' + esc(t('checkin.stampLabel')) + '">' + icon('check', 'size-3.5') +
            '<span class="max-dt:hidden" aria-hidden="true" data-i18n="checkin.stamp">' + esc(t('checkin.stamp')) + '</span></span>' : '') + '</div>';
      }
      var mk = keys.filter(function (k) { var e = by[k]; return e.date.getFullYear() === view.y && e.date.getMonth() === view.m; }).sort().reverse();
      var rowsHtml = mk.map(function (k) {
        var e = by[k];
        var remark = e.reset ? tx('checkin.remarkReset') : (((e.streak - 1) % 7) + 1 === 7 ? tx('checkin.remarkBonus') : txn('checkin.remarkStreak', e.streak));
        return '<tr><th scope="row" class="text-left font-semibold"><span class="num">' + k + '</span></th><td>' + tx('checkin.tierUnranked') + '</td><td class="r">' + txn('checkin.points', e.reward) + '</td><td class="wrap">' + remark + '</td></tr>';
      }).join('');
      var head = ['checkin.colDate', 'checkin.colLevel', 'checkin.colReward', 'checkin.colRemark'].map(function (h, i) { return '<th scope="col"' + (i === 2 ? ' class="r"' : '') + '>' + tx(h) + '</th>'; }).join('');
      var nav = function (dir) {
        var key = dir < 0 ? 'checkin.prevMonth' : 'checkin.nextMonth';
        return '<button type="button" class="icon-btn" data-ci-nav="' + dir + '" data-i18n-aria="' + key + '" aria-label="' + esc(t(key)) + '">' + icon(dir < 0 ? 'left' : 'right', 'size-4') + '</button>';
      };
      root.innerHTML = hero +
        '<section class="panel" aria-labelledby="ci-track"><div class="sec-head flex-wrap"><h2 id="ci-track" class="sec-title">' + tx('checkin.trackTitle') + '</h2>' +
        '<p class="num text-sm font-bold text-text-mid">' + txn('checkin.cycle', cycleDay) + '</p></div>' +
        '<ol class="ci-track">' + track + '</ol><p class="mt-3 text-xs text-text-mid">' + tx('checkin.rule') + '</p></section>' +
        '<section class="panel" aria-labelledby="ci-month">' +
        '<div class="mb-3 flex items-center justify-between gap-3">' + nav(-1) + '<h2 id="ci-month" class="text-h3" aria-live="polite">' + esc(month) + '</h2>' + nav(1) + '</div>' +
        '<div class="grid grid-cols-7 gap-1 dt:gap-2">' + wd + cells + '</div></section>' +
        '<section aria-labelledby="ci-rec"><h2 id="ci-rec" class="sec-title mb-(--gap-inner)">' + tx('checkin.records') + ' · ' + esc(month) + '</h2>' +
        (rowsHtml ? '<div class="rec-wrap" tabindex="0" role="region" aria-labelledby="ci-rec"><table class="rec"><thead><tr>' + head + '</tr></thead><tbody>' + rowsHtml + '</tbody></table></div>'
          : '<p class="panel panel-empty text-sm text-text-mid">' + tx('checkin.noRecords') + '</p>') + '</section>';
      applyPageArt(root);
    }
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-ci-checkin]')) {
        checked[todayKey] = true; added.push(todayKey); save('v7.checkin', JSON.stringify(added));
        render(); toast(t('checkin.toast'));
        var st = $('#ci-streak', root); if (st) { st.tabIndex = -1; st.focus(); }
        return;
      }
      var nv = e.target.closest('[data-ci-nav]');
      if (!nv) return;
      var dir = Number(nv.getAttribute('data-ci-nav'));
      view.m += dir;
      if (view.m < 0) { view.m = 11; view.y--; }
      if (view.m > 11) { view.m = 0; view.y++; }
      render();
      $('[data-ci-nav="' + dir + '"]', root).focus();
    });
    document.addEventListener('v7:locale', render);
    render();
  }

  /* ── 優惠活動：文案沿用 v6（12 項），分類頁籤可篩選；細則以 dialog 顯示 ── */
  var PROMOS = [
    { n: 1, tag: 'promo.tagLimited', cat: 'deposit', img: '12', href: 'deposit.html' },
    { n: 2, tag: 'promo.tagDaily', cat: '', img: '02', href: 'check-in.html' },
    { n: 3, tag: 'promo.tagLive', cat: 'rebate', img: '11', href: 'live.html' },
    { n: 4, tag: 'promo.tagSlot', cat: 'rebate', img: '02', href: 'slot.html' },
    { n: 5, tag: 'promo.tagSport', cat: '', img: '06', href: 'sport.html' },
    { n: 6, tag: 'promo.tagFish', cat: '', img: '04', href: 'fish.html' },
    { n: 7, tag: 'promo.tagMini', cat: '', img: '12', href: 'mini-games.html' },
    { n: 8, tag: 'promo.tagReferral', cat: '', img: '11', href: 'referral.html' },
    { n: 9, tag: 'promo.tagVip', cat: 'vip', img: '10', href: 'account.html' },
    { n: 10, tag: 'promo.tagCrypto', cat: 'deposit', img: '09', href: 'deposit.html' },
    { n: 11, tag: 'promo.tagWeekend', cat: '', img: '10', href: 'slot.html' },
    { n: 12, tag: 'promo.tagLottery', cat: '', img: '11', href: 'mall.html' }
  ];
  function promoImg(p) { return /^live/.test(p.img) ? 'assets/mock/' + p.img + '.webp' : coverN(p.img); }
  var promoCat = 'all';
  function initPromo(again) {
    var list = $('[data-promos]');
    if (!list) return;
    function draw() {
      var shown = PROMOS.filter(function (p) { return promoCat === 'all' || p.cat === promoCat; });
      $$('[data-promo-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-promo-cat') === promoCat)); });
      var cnt = $('[data-count]');
      cnt.setAttribute('data-i18n-n', shown.length);
      cnt.textContent = t('promo.count', { n: shown.length });
      list.innerHTML = shown.map(function (p, i) {
        return '<article class="panel lift grid grid-cols-[96px_minmax(0,1fr)] overflow-hidden p-0 dt:grid-cols-[128px_minmax(0,1fr)]">' +
          '<div class="relative bg-bg-2"><img src="' + promoImg(p) + '" alt="" width="480" height="640"' + (i < 4 ? '' : ' loading="lazy"') + ' class="size-full object-cover" />' +
          '<span class="badge badge-new absolute left-2 top-2">' + tx(p.tag) + '</span></div>' +
          '<div class="flex min-w-0 flex-col p-(--pad-card)"><h3 class="text-h3">' + tx('promo.title' + p.n) + '</h3>' +
          '<p class="mt-1 line-clamp-2 text-sm text-text-mid">' + tx('promo.desc' + p.n) + '</p>' +
          '<div class="mt-auto flex flex-wrap items-center gap-2 pt-3"><a class="btn btn-gold btn-sm" href="' + p.href + '">' + tx('promo.join') + '</a>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-promo-terms="' + p.n + '" aria-haspopup="dialog">' + tx('promo.terms') + '</button></div></div></article>';
      }).join('');
      $('[data-promo-empty]').hidden = !!shown.length;
    }
    draw();
    if (again) return;
    $$('[data-promo-cat]').forEach(function (b) { b.addEventListener('click', function () { promoCat = b.getAttribute('data-promo-cat'); draw(); }); });
    list.addEventListener('click', function (e) {
      var tb = e.target.closest('[data-promo-terms]');
      if (!tb) return;
      var p = PROMOS[Number(tb.getAttribute('data-promo-terms')) - 1];
      var d = dialog('v7-promo', 'm-auto w-[min(480px,calc(100vw-32px))] overflow-hidden rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
        '<img src="' + promoImg(p) + '" alt="" width="480" height="640" class="aspect-[16/7] w-full object-cover" />' +
        '<div class="p-(--pad-panel)"><div class="flex items-start justify-between gap-3"><div><span class="badge badge-new">' + tx(p.tag) + '</span>' +
        '<h2 class="mt-2 text-h3">' + tx('promo.title' + p.n) + '</h2></div>' + closeBtn('-mr-2 -mt-1') + '</div>' +
        '<p class="mt-2 text-sm text-text-mid">' + tx('promo.desc' + p.n) + '</p>' +
        '<div class="mt-5 grid grid-cols-2 gap-3"><button type="button" data-close class="btn btn-ghost btn-lg">' + tx('ui.close') + '</button><a class="btn btn-gold btn-lg" href="' + p.href + '">' + tx('promo.join') + '</a></div></div>');
      d.showModal();
    });
    document.addEventListener('v7:locale', draw);
  }

  /* ── 商城：活動切換、方案圖、馬上抽連結由 event/shared/mall-products.js 處理；這裡只做獎項清單 dialog ── */
  var MALL_RARITY = { common: '', rare: 'badge-success', epic: 'badge-warn', legendary: 'badge-new' };
  function initMall(again) {
    var ok = authed(), left = $('[data-mall-left]'), anon = $('[data-mall-left-anon]');
    if (left && anon) { left.hidden = !ok; anon.hidden = ok; }
    var btn = $('[data-mall-prizes]');
    if (!btn || again) return;
    btn.addEventListener('click', function () {
      var src = document.querySelector('script[data-mall-prize-source]');
      var cfg = window.EVENT_CONFIG && window.EVENT_CONFIG.defaultContent;
      var loc = I.current();
      var prizes = ((cfg && cfg.prizes) || []).filter(function (p) { return p && p.type !== 'empty' && !p.isLose; });
      var items = prizes.map(function (p) {
        var img = p.icon && src ? new URL(p.icon, new URL('../../', src.src)).href : '';
        var rk = p.rarity in MALL_RARITY ? p.rarity : '';
        var name = (p.name && (p.name[loc] || p.name.en)) || '';
        return '<li class="card grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3 py-2.5">' +
          '<span class="grid size-11 place-items-center rounded-md bg-bg-0">' + (img ? '<img src="' + esc(img) + '" alt="" width="30" height="30" loading="lazy" class="size-[30px] object-contain" />' : '') + '</span>' +
          '<span class="min-w-0 text-sm font-bold [overflow-wrap:anywhere]">' + esc(name) + '</span>' +
          (rk ? '<span class="badge ' + MALL_RARITY[rk] + '" data-rarity="' + rk + '">' + tx('mall.rarity.' + rk) + '</span>' : '') + '</li>';
      }).join('');
      var d = dialog('v7-prizes', 'm-auto max-h-[min(640px,calc(100svh-32px))] w-[min(440px,calc(100vw-32px))] overflow-y-auto rounded-lg border border-line-hi bg-bg-1 p-0 text-text',
        '<div class="p-(--pad-panel)" data-mall-prize-modal><div class="mb-4 flex items-center justify-between gap-3"><h2 class="text-h3">' + tx('mall.prizeList') + '</h2>' + closeBtn('-mr-2') + '</div>' +
        (items ? '<ul class="m-0 grid list-none gap-2 p-0" data-mall-prize-list>' + items + '</ul>' : '<p class="text-center text-text-mid">' + tx('mall.prizeEmpty') + '</p>') + '</div>');
      d.showModal();
    });
  }

  /* ── 關於我們：頁籤（?tab= 可直接開指定分頁）＋FAQ 原生 details ── */
  function csCards() {
    var box = $('[data-cs-cards]');
    if (!box) return;
    function card(ico, titleKey, value, extra, action) {
      return '<li class="card flex min-w-0 flex-col gap-3"><div class="flex items-start justify-between gap-2">' +
        '<span class="grid size-11 shrink-0 place-items-center rounded-full bg-bg-3 text-gold-hi">' + icon(ico, 'size-5') + '</span>' + extra + '</div>' +
        '<div class="min-w-0"><h3 class="text-h3">' + tx(titleKey) + '</h3><p class="mt-1 text-sm text-text-mid [overflow-wrap:anywhere]">' + value + '</p></div>' +
        '<div class="mt-auto">' + action + '</div></li>';
    }
    box.innerHTML =
      card('chat', 'cs.liveChatTitle', tx('cs.liveChatDesc'), '<span class="badge badge-success">' + icon('check', 'size-3.5') + tx('cs.chatOnline') + '</span>',
        '<button type="button" data-chat-open class="btn btn-gold w-full">' + tx('about.startChat') + '</button>') +
      card('send', 'cs.telegramTitle', '<span class="num">@' + esc(CS_TG.split('/').pop()) + '</span>', '',
        '<a class="btn btn-dark w-full" href="' + CS_TG + '" target="_blank" rel="noopener">' + tx('about.openTelegram') + '</a>') +
      card('mail', 'cs.emailTitle', '<span class="num">' + esc(CS_MAIL) + '</span>', '',
        '<a class="btn btn-dark w-full" href="mailto:' + CS_MAIL + '">' + tx('about.sendEmail') + '</a>');
  }
  function initAbout(again) {
    var tabs = $$('[data-about-tab]');
    if (!tabs.length || again) return;
    csCards();
    function activate(name, focus) {
      tabs.forEach(function (b) {
        var on = b.getAttribute('data-about-tab') === name;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      $$('[data-about-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-about-panel') !== name; });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { activate(b.getAttribute('data-about-tab')); });
      b.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (n == null) return;
        e.preventDefault();
        activate(tabs[(n + tabs.length) % tabs.length].getAttribute('data-about-tab'), true);
      });
    });
    var wanted = new URLSearchParams(location.search).get('tab');
    if (wanted && tabs.some(function (b) { return b.getAttribute('data-about-tab') === wanted; })) activate(wanted);
  }

  /* ── 設計後台（v4/studio）同步 ──
     studio 以同源 localStorage 保存「套用到本站」的設定；預覽 iframe 內則由 studio 直接呼叫
     window.__v7StudioApply 即時套用草稿，不寫 localStorage。可見語言與站名由 i18n.js 讀取。 */
  var ST_SECTIONS = 'v7.studio.sections';
  var ST_LAYOUT = 'v7.studio.layout';
  var shownSkin = null;
  function showSkin(next) {
    if (SKINS.indexOf(next) < 0) next = SKIN_DEFAULT;
    shownSkin = next;
    if (next !== SKIN_DEFAULT) document.documentElement.setAttribute('data-skin', next); else document.documentElement.removeAttribute('data-skin');
    $$('[data-skin-select]').forEach(function (s) { s.value = next; });
    $$('[data-skin-name]').forEach(function (lab) {
      lab.setAttribute('data-i18n', 'skin.' + next);
      lab.textContent = t('skin.' + next);
    });
  }
  function homeGrid() { return page === 'index.html' ? $('#main[data-grid12]') : null; }
  function applySections(map) {
    var g = homeGrid();
    if (!g || !map) return;
    $$('[data-section]', g).forEach(function (el) { el.hidden = map[el.getAttribute('data-section')] === false; });
  }
  /* layout = [{ key, span }]：依陣列順序 appendChild 回 #main（等同搬移），span 3–12 在 wide 斷點起生效。 */
  function applyLayout(layout) {
    var g = homeGrid();
    if (!g || !Array.isArray(layout)) return;
    layout.forEach(function (it) {
      var el = $('[data-section="' + it.key + '"]', g);
      if (!el) return;
      var n = Math.max(3, Math.min(12, Number(it.span) || 12));
      if (n === 12) el.removeAttribute('data-span'); else el.setAttribute('data-span', n);
      g.appendChild(el);
    });
  }
  function currentLayout() {
    var g = homeGrid();
    return g ? $$('[data-section]', g).map(function (el) { return { key: el.getAttribute('data-section'), span: Number(el.getAttribute('data-span')) || 12 }; }) : [];
  }
  var editOn = false;
  function initGridEdit() {
    var g = homeGrid();
    if (!g) return;
    var dragEl = null;
    function clear() { $$('[data-section]', g).forEach(function (o) { o.classList.remove('outline-2', 'outline-offset-4', 'outline-gold'); }); }
    $$('[data-section]', g).forEach(function (el) {
      if ($('[data-grid-handle]', el)) return;
      var h = document.createElement('span');
      h.setAttribute('data-grid-handle', '');
      h.setAttribute('aria-hidden', 'true');
      h.title = el.getAttribute('data-section');
      h.className = 'absolute left-1/2 top-1 z-10 grid h-6 w-12 -translate-x-1/2 cursor-grab place-items-center rounded-full border border-line-hi bg-bg-3 text-text-mid shadow-pop';
      h.innerHTML = '<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="9" r="1"/><circle cx="12" cy="9" r="1"/><circle cx="18" cy="9" r="1"/><circle cx="6" cy="15" r="1"/><circle cx="12" cy="15" r="1"/><circle cx="18" cy="15" r="1"/></svg>';
      el.classList.add('relative');
      el.appendChild(h);
      h.addEventListener('mousedown', function () { el.setAttribute('draggable', 'true'); });
      el.addEventListener('dragstart', function (e) { dragEl = el; el.classList.add('opacity-50'); if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'; });
      el.addEventListener('dragend', function () { el.classList.remove('opacity-50'); el.removeAttribute('draggable'); dragEl = null; clear(); });
      el.addEventListener('dragover', function (e) { if (!dragEl) return; e.preventDefault(); if (dragEl !== el) el.classList.add('outline-2', 'outline-offset-4', 'outline-gold'); });
      el.addEventListener('dragleave', function () { el.classList.remove('outline-2', 'outline-offset-4', 'outline-gold'); });
      el.addEventListener('drop', function (e) {
        e.preventDefault();
        clear();
        if (!dragEl || dragEl === el) return;
        g.insertBefore(dragEl, el);
        try { window.parent.postMessage({ type: 'v7-studio-reorder', layout: currentLayout() }, location.origin); } catch (err) { /* 非 studio 內嵌時沒有接收端 */ }
      });
    });
  }
  window.__v7StudioSetEditMode = function (on) { editOn = !!on; if (editOn) initGridEdit(); };
  window.__v7StudioApply = function (d) {
    if (!d) return;
    if (d.sections) applySections(d.sections);
    if (d.layout) applyLayout(d.layout);
    if (d.skin) showSkin(d.skin);
    var relabel = false;
    if ('sitename' in d) { I.setBrand(d.sitename); relabel = true; }
    if (d.locales) { I.setVisible(d.locales); relabel = true; }
    if (relabel) {
      renderShell();
      I.apply();
      document.dispatchEvent(new CustomEvent('v7:locale'));
    }
    if (editOn) initGridEdit();
  };
  function applyStored() {
    applySections(loadJSON(ST_SECTIONS, null));
    applyLayout(loadJSON(ST_LAYOUT, null));
  }

  /* ── 全域事件 ── */
  function pageInit(again) {
    applyPageArt();
    if (page === 'index.html') initHome(again);
    else if (page === 'hot-games.html') initHot(again);
    else if (page === 'deposit.html') initDeposit(again);
    else if (page === 'withdrawal.html') initWithdrawal(again);
    else if (page === 'account.html') initAccount(again);
    else if (page === 'personal-info.html') initPersonal(again);
    else if (page === 'change-password.html') initChangePassword(again);
    else if (page === 'referral.html') initReferral(again);
    else if (page === 'security.html') initSecurity(again);
    else if (LISTS[page]) initListing(again);
    else if (page === 'sport.html') initSport(again);
    else if (page === 'events.html') initEvents(again);
    else if (page === 'check-in.html') initCheckin(again);
    else if (page === 'promotion.html') initPromo(again);
    else if (page === 'mall.html') initMall(again);
    else if (page === 'about.html') initAbout(again);
    else if (document.getElementById('luckyWheelFrame')) initEventFrame(again);
    else if ($('[data-records]')) initRecords(again);
  }

  document.addEventListener('click', function (e) {
    var st = e.target.closest('[data-search-toggle]');
    if (st) { searchOpen(st.getAttribute('aria-expanded') !== 'true'); return; }
    var sp = $('#v7-search-pop');
    if (sp && !sp.hidden && !e.target.closest('[data-search-wrap]')) searchOpen(false);
    var au = e.target.closest('[data-open-login],[data-open-register]');
    if (au) { e.preventDefault(); var dr = document.getElementById('v7-drawer'); if (dr && dr.open) dr.close(); openAuth(au.hasAttribute('data-open-register') ? 'register' : 'login'); return; }
    if (e.target.closest('[data-open-drawer]')) { openDrawer(); return; }
    var c = e.target.closest('[data-close]');
    if (c) { var d = c.closest('dialog'); if (d) d.close(); return; }
    if (e.target.closest('[data-logout]')) { save('v7.auth', ''); refreshAuth(); return; }
    if (e.target.closest('[data-cs]')) { var dr2 = document.getElementById('v7-drawer'); if (dr2 && dr2.open) dr2.close(); openCs(); return; }
    if (e.target.closest('[data-chat-open]')) { openChat(); return; }
    if (e.target.closest('[data-sb-toggle]')) {
      var root = document.documentElement;
      root.setAttribute('data-sb-anim', '');
      clearTimeout(root._sbAnim);
      root._sbAnim = setTimeout(function () { root.removeAttribute('data-sb-anim'); }, 520);
      save('v7.sb', load('v7.sb', '') === 'mini' ? '' : 'mini');
      var side = $('#v7-sidebar');
      if (side) { side.innerHTML = sidebarInner('sb'); applySb(); I.apply(side); var tg = $('[data-sb-toggle]', side); if (tg) tg.focus(); }
      return;
    }
    var bell = e.target.closest('[data-bell]');
    if (bell) { toggleNotif(bell); return; }
    if (e.target.closest('[data-mock]')) { toast(t('ui.mockAction')); return; }
    if (e.target.closest('[data-dep-again]')) { $('[data-dep-done]').hidden = true; $('[data-dep-pay]').hidden = true; $('[data-dep-form]').hidden = false; $('#dep-amount').focus(); return; }
    var ng = e.target.closest('[data-nav-group]');
    if (ng) {
      var gid = ng.getAttribute('data-nav-group');
      var open = ng.getAttribute('aria-expanded') !== 'true';
      var closed = loadJSON('v7.navClosed', []).filter(function (x) { return x !== gid; });
      if (!open) closed.push(gid);
      save('v7.navClosed', JSON.stringify(closed));
      $$('[data-nav-group="' + gid + '"]').forEach(function (b) {
        b.setAttribute('aria-expanded', String(open));
        document.getElementById(b.getAttribute('aria-controls')).classList.toggle('closed', !open);
      });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-skin-select]')) { save('v7.skin', e.target.value); showSkin(e.target.value); return; }
    if (e.target.matches('[data-locale]')) {
      I.set(e.target.value);
      var inSide = !!e.target.closest('#v7-sidebar');
      var dr = document.getElementById('v7-drawer');
      renderShell();
      if (dr && dr.open) { dr.innerHTML = '<div class="absolute right-2 top-2">' + closeBtn() + '</div>' + sidebarInner('dr'); var s = $('[data-locale]', dr); if (s) s.focus(); }
      I.apply();
      if (inSide) $('#v7-sidebar [data-locale]').focus();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
    var b = $('[data-search-toggle]');
    if (b && b.offsetParent) { e.preventDefault(); searchOpen(true); }
  });
  if (!window.ResizeObserver) addEventListener('resize', syncTopNav);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var pop = $('#v7-search-pop');
    if (pop && !pop.hidden) { e.preventDefault(); searchOpen(false, true); }
  });

  function initReveal() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Only blocks that start below the fold fade in; anything visible at load stays put (no flash).
    var pending = $$('#main > section, #main > div, #main > article').filter(function (el) { return el.getBoundingClientRect().top >= innerHeight; });
    if (!pending.length) return;
    pending.forEach(function (el) { el.classList.add('rv'); });
    // Reveal everything whose top has reached the viewport, including blocks skipped by a jump
    // (End key, anchor, fast fling) which an IntersectionObserver would never report.
    var queued = false;
    function check() {
      queued = false;
      var edge = innerHeight * 0.92;
      pending = pending.filter(function (el) {
        if (el.getBoundingClientRect().top < edge) { el.classList.add('rv-in'); return false; }
        return true;
      });
      if (!pending.length) { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
    }
    function onScroll() { if (!queued) { queued = true; requestAnimationFrame(check); } }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
  }

  function initOffline() {
    var bar = null;
    function build() {
      if (bar) return bar;
      bar = document.createElement('div');
      bar.className = 'offline-bar';
      bar.setAttribute('role', 'alert');
      bar.hidden = true;
      bar.innerHTML = '<img src="' + IMG + 'empty/cms_v7_IMG1366_empty-offline-400.webp" alt="" width="64" height="64" decoding="async" />' +
        '<div class="min-w-0 flex-1"><p class="font-extrabold">' + tx('ui.offlineTitle') + '</p><p class="mt-0.5 text-sm text-text-mid">' + tx('ui.offlineBody') + '</p></div>' +
        '<button type="button" class="icon-btn icon-btn-ghost shrink-0" data-offline-close data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x', 'size-5') + '</button>';
      document.body.appendChild(bar);
      $('[data-offline-close]', bar).addEventListener('click', function () { bar.hidden = true; });
      return bar;
    }
    // Build early (hidden) so the illustration is already fetched before the connection drops.
    if (document.readyState === 'complete') build(); else addEventListener('load', build);
    addEventListener('offline', function () { build().hidden = false; });
    addEventListener('online', function () { if (bar) bar.hidden = true; });
    if (navigator.onLine === false) build().hidden = false;
  }

  renderShell();
  I.apply();
  pageInit(false);
  syncEventArt();
  applyStored();
  initReveal();
  initOffline();
})();
