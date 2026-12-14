/* v7 殼層（側欄、頁首、頁尾、手機底部列、登入）與各頁互動。
   示意資料沿用 v6 既有內容；登入、儲值、收藏只寫 localStorage，不連後端。 */
(function () {
  var I = window.V7I18N;
  var t = I.t;
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\?.*$/, '') || 'index.html';

  /* ── 示意資料 ── */
  var GAMES = [
    { id: 'g01', name: "Dragon's Fortune", img: 'game-01', cat: 'slot' },
    { id: 'g02', name: 'Lucky Piggy Bank', img: 'game-02', cat: 'slot' },
    { id: 'g03', name: 'Golden Hex', img: 'game-03', cat: 'slot' },
    { id: 'g04', name: 'Golden Pharaoh', img: 'game-04', cat: 'slot' },
    { id: 'g05', name: 'Diamond Vault', img: 'game-05', cat: 'slot' },
    { id: 'g06', name: 'Wild Safari Riches', img: 'game-06', cat: 'slot' },
    { id: 'g07', name: 'Phoenix Rising', img: 'game-07', cat: 'slot' },
    { id: 'g08', name: "Dragon's Hoard", img: 'game-08', cat: 'slot' },
    { id: 'g09', name: 'Lucky Cascade', img: 'game-09', cat: 'slot' },
    { id: 'g10', name: 'Phoenix Reels', img: 'game-10', cat: 'slot' },
    { id: 'g11', name: 'Treasure Hunt', img: 'game-11', cat: 'slot' },
    { id: 'g12', name: 'Wild Harvest', img: 'game-12', cat: 'slot' },
    { id: 'l01', name: 'Evolution Gaming', img: 'live-01', cat: 'live' },
    { id: 'l02', name: 'SA Gaming', img: 'live-02', cat: 'live' },
    { id: 'l04', name: 'Dream Gaming', img: 'live-04', cat: 'live' },
    { id: 'l05', name: 'Sexy Gaming', img: 'live-05', cat: 'live' }
  ];
  var WINS = [
    { game: 'Golden Pharaoh', img: 'game-04', id: 'ID 85·····05', amt: '49,308,719.43' },
    { game: "Dragon's Fortune", img: 'game-01', id: 'ID 16·····92', amt: '16,217,889.53' },
    { game: 'Wild Safari Riches', img: 'game-06', id: 'ID 19·····75', amt: '15,872,000' },
    { game: 'Diamond Vault', img: 'game-05', id: 'ID 52·····18', amt: '10,000,000' },
    { game: 'Lucky Piggy Bank', img: 'game-02', id: 'ID 98·····62', amt: '7,628,625' },
    { game: 'Phoenix Rising', img: 'game-07', id: 'ID 24·····47', amt: '5,201,789.64' }
  ];
  var PROVIDERS = ['Evolution Gaming', 'Pragmatic Play', 'PG Soft', 'JILI Games', 'SA Gaming', 'Dream Gaming', 'Playtech', 'Habanero', "Play'n GO", 'Red Tiger', 'NetEnt', 'Spadegaming'];
  var USER = { name: 'meqomcao', balance: '₩1,000,000,000', turnover: '₩16,517.41', progress: 62, card: '**** **** **** 1234' };

  /* ── 狀態（localStorage 寫不進去時退回記憶體） ── */
  var memStore = {};
  function load(k, d) { var v; try { v = localStorage.getItem(k); } catch (e) { v = memStore[k]; } return v == null ? d : v; }
  function save(k, v) { memStore[k] = v; try { localStorage.setItem(k, v); } catch (e) { /* 只在本頁有效 */ } }
  function authed() { return load('v7.auth', '') === '1'; }
  function favs() { try { return JSON.parse(load('v7.favs', '[]')) || []; } catch (e) { return []; } }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ── 圖示（24 格線稿，currentColor） ── */
  var ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 2 1.5 3 2.5 3 0-3-1-5 0-8z"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.5h3.75a1.75 1.75 0 0 1 0 3.5h-2.5a1.75 1.75 0 0 0 0 3.5H14.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    slot: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14"/><path d="M5.5 12h1.5M11.25 12h1.5M17 12h1.5"/>',
    live: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"/>',
    sport: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10z"/>',
    fish: '<path d="M3 12c3-4 7-5 11-4 3 .8 5 2.5 6 4-1 1.5-3 3.2-6 4-4 1-8 0-11-4z"/><path d="M3 12 1 9M3 12l-2 3"/><circle cx="15" cy="11" r=".8"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12"/><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 1 6-1.5S14 5 12 9z"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    swatch: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    out: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4M6 12h10"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'size-5') + ' shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }

  /* ── 殼層 ── */
  var NAV = [
    { href: 'index.html', key: 'nav.home', icon: 'home' },
    { href: 'hot-games.html', key: 'nav.hot', icon: 'flame' },
    { href: 'deposit.html', key: 'nav.deposit', icon: 'coin' },
    { href: 'account.html', key: 'nav.account', icon: 'user' }
  ];
  var LATER = [
    { key: 'cat.sport', icon: 'sport' },
    { key: 'cat.fish', icon: 'fish' },
    { key: 'cat.promo', icon: 'gift' },
    { key: 'cat.event', icon: 'star' }
  ];

  function logo() {
    return '<a href="index.html" class="inline-flex min-h-11 items-center gap-0.5 font-display text-2xl font-bold tracking-tight">' +
      '<span class="foil-text">Bet</span><span class="text-text">100</span></a>';
  }

  function authBlock(compact) {
    if (authed()) {
      return '<a href="account.html" class="tkt foil-edge flex items-center gap-3 rounded-md px-4 py-2.5" style="--foil-fill: var(--ink-3)">' +
        '<span class="grid size-8 place-items-center rounded-full bg-ink-1 text-gold">' + icon('user', 'size-4') + '</span>' +
        '<span class="min-w-0 leading-tight"><span class="block truncate text-xs text-text-mid">' + esc(USER.name) + '</span>' +
        '<span class="block font-display text-sm font-bold tabular-nums text-gold-hi">' + USER.balance + '</span></span></a>';
    }
    return '<div class="flex gap-2' + (compact ? '' : ' w-full') + '">' +
      '<button type="button" data-open-login class="' + (compact ? '' : 'flex-1 ') + 'min-h-11 whitespace-nowrap rounded-md border border-line-hi px-3 text-sm font-semibold text-text hover:border-gold sm:px-4" data-i18n="auth.login">' + t('auth.login') + '</button>' +
      '<button type="button" data-open-login class="' + (compact ? 'v7-compact-register ' : 'flex-1 ') + 'min-h-11 whitespace-nowrap rounded-md bg-gold px-4 text-sm font-bold text-on-gold hover:bg-gold-hi" data-i18n="auth.register">' + t('auth.register') + '</button></div>';
  }

  function compactAuth() {
    if (authed()) {
      return '<a href="account.html" class="flex min-h-11 items-center gap-2 rounded-full border border-gold-deep bg-ink-2 py-1 pl-1 pr-4">' +
        '<span class="grid size-8 place-items-center rounded-full bg-ink-3 text-gold">' + icon('user', 'size-4') + '</span>' +
        '<span class="font-display text-sm font-bold tabular-nums text-gold-hi">' + USER.balance + '</span></a>';
    }
    return authBlock(true);
  }

  function prefs() {
    var loc = I.current();
    var skin = load('v7.skin', 'amber');
    var opts = { zh: '繁體中文', en: 'English', ko: '한국어', th: 'ไทย' };
    return '<div class="grid grid-cols-2 gap-2">' +
      '<label class="relative block"><span class="sr-only" data-i18n="ui.lang">' + t('ui.lang') + '</span>' +
      '<span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-dim">' + icon('globe', 'size-4') + '</span>' +
      '<select data-locale class="h-11 w-full appearance-none rounded-md border border-line bg-ink-1 pl-9 pr-3 text-sm text-text">' +
      I.locales.map(function (l) { return '<option value="' + l + '"' + (l === loc ? ' selected' : '') + '>' + opts[l] + '</option>'; }).join('') +
      '</select></label>' +
      '<button type="button" data-skin-toggle aria-pressed="' + (skin === 'jade') + '" class="flex h-11 items-center gap-2 rounded-md border border-line bg-ink-1 px-3 text-sm text-text">' +
      '<span class="text-gold">' + icon('swatch', 'size-4') + '</span><span class="sr-only" data-i18n="ui.skin">' + t('ui.skin') + '</span>' +
      '<span data-i18n="' + (skin === 'jade' ? 'skin.jade' : 'skin.amber') + '">' + t(skin === 'jade' ? 'skin.jade' : 'skin.amber') + '</span></button></div>';
  }

  function sidebarInner() {
    var nav = NAV.map(function (n) {
      var on = n.href === page;
      return '<li><a href="' + n.href + '"' + (on ? ' aria-current="page"' : '') +
        ' class="group relative flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold ' +
        (on ? 'bg-ink-3 text-gold-hi' : 'text-text-mid hover:bg-ink-2 hover:text-text') + '">' +
        (on ? '<span class="absolute inset-y-2 left-0 w-0.5 rounded-full bg-gold" aria-hidden="true"></span>' : '') +
        icon(n.icon) + '<span data-i18n="' + n.key + '">' + t(n.key) + '</span></a></li>';
    }).join('');
    var later = LATER.map(function (n) {
      return '<li class="flex min-h-10 items-center gap-3 px-3 text-sm text-text-dim">' + icon(n.icon, 'size-4') +
        '<span data-i18n="' + n.key + '">' + t(n.key) + '</span>' +
        '<span class="ml-auto rounded-sm border border-line px-1.5 text-[11px] leading-5" data-i18n="nav.laterShort">' + t('nav.laterShort') + '</span></li>';
    }).join('');
    return '<div class="flex h-full flex-col gap-5 p-4">' +
      '<div class="flex items-center justify-between">' + logo() + '</div>' +
      '<div data-auth-slot>' + authBlock(false) + '</div>' +
      '<div class="grid grid-cols-2 gap-2">' +
      '<a href="deposit.html" class="flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-gold text-sm font-bold text-on-gold hover:bg-gold-hi">' + icon('coin', 'size-4') + '<span data-i18n="nav.deposit">' + t('nav.deposit') + '</span></a>' +
      '<span aria-disabled="true" class="flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-line text-sm text-text-dim" title="' + esc(t('nav.later')) + '"><span data-i18n="nav.withdraw">' + t('nav.withdraw') + '</span></span></div>' +
      '<nav data-i18n-aria="nav.main" aria-label="' + esc(t('nav.main')) + '"><ul class="m-0 flex list-none flex-col gap-1 p-0">' + nav + '</ul></nav>' +
      '<div><p class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-widest text-text-dim" data-i18n="nav.later">' + t('nav.later') + '</p>' +
      '<ul class="m-0 list-none p-0">' + later + '</ul></div>' +
      '<div class="mt-auto">' + prefs() + '</div></div>';
  }

  function renderShell() {
    var side = $('#v7-sidebar');
    if (side) side.innerHTML = sidebarInner();

    var head = $('#v7-header');
    if (head) {
      head.innerHTML =
        '<div class="flex h-full items-center gap-3 px-4 lg:px-8">' +
        '<button type="button" data-open-drawer class="-ml-2 grid size-11 place-items-center rounded-md text-text-mid hover:text-text lg:hidden" data-i18n-aria="nav.openMenu" aria-label="' + esc(t('nav.openMenu')) + '">' + icon('menu') + '</button>' +
        '<div class="lg:hidden">' + logo() + '</div>' +
        '<form action="hot-games.html" class="relative hidden max-w-sm flex-1 lg:block" role="search">' +
        '<span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-dim">' + icon('search', 'size-4') + '</span>' +
        '<input name="q" type="search" value="' + esc(new URLSearchParams(location.search).get('q') || '') + '" data-i18n-placeholder="ui.search" placeholder="' + esc(t('ui.search')) + '" data-i18n-aria="ui.search" aria-label="' + esc(t('ui.search')) + '" class="h-11 w-full rounded-md border border-line bg-ink-1 pl-9 pr-3 text-text placeholder:text-text-dim focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold-deep" /></form>' +
        '<div class="ml-auto lg:hidden" data-auth-slot-compact>' + compactAuth() + '</div></div>';
    }

    var foot = $('#v7-footer');
    if (foot) {
      foot.innerHTML =
        '<div class="wave-band h-6" aria-hidden="true"></div>' +
        '<div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 lg:px-8">' +
        '<div class="flex flex-wrap items-center justify-between gap-4">' + logo() +
        '<a href="../../index.html" class="inline-flex min-h-11 items-center text-sm text-text-mid underline decoration-line-hi underline-offset-4 hover:text-gold-hi" data-i18n="footer.hub">' + t('footer.hub') + '</a></div>' +
        '<p class="flex items-start gap-2 text-sm text-text-mid"><span class="mt-0.5 rounded-sm border border-alert px-1 text-[11px] font-bold leading-4 text-alert">18+</span><span data-i18n="footer.rg">' + t('footer.rg') + '</span></p>' +
        '<p class="text-xs text-text-dim" data-i18n="footer.copy">' + t('footer.copy') + '</p></div>';
    }

    var dock = $('#v7-dock');
    if (dock) {
      function di(href, key, ic) {
        var on = href === page;
        return '<a href="' + href + '"' + (on ? ' aria-current="page"' : '') + ' class="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ' + (on ? 'text-gold-hi' : 'text-text-mid') + '">' + icon(ic) + '<span data-i18n="' + key + '">' + t(key) + '</span></a>';
      }
      dock.innerHTML =
        '<nav class="grid h-full grid-cols-5 items-end px-2" data-i18n-aria="nav.main" aria-label="' + esc(t('nav.main')) + '">' +
        di('index.html', 'nav.home', 'home') + di('hot-games.html', 'nav.hot', 'flame') +
        '<a href="deposit.html"' + (page === 'deposit.html' ? ' aria-current="page"' : '') + ' class="flex flex-col items-center gap-0.5 pb-1.5 text-[11px] font-bold text-gold-hi">' +
        '<span class="coin -mt-6 grid size-14 place-items-center">' + icon('coin', 'size-6') + '</span><span data-i18n="nav.deposit">' + t('nav.deposit') + '</span></a>' +
        di('account.html', 'nav.account', 'user') +
        '<button type="button" data-open-drawer class="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-text-mid">' + icon('menu') + '<span data-i18n="nav.menu">' + t('nav.menu') + '</span></button></nav>';
    }
  }

  /* ── 抽屜與登入（<dialog>） ── */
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

  function openDrawer() {
    var d = dialog('v7-drawer', 'm-0 h-svh max-h-none w-[min(320px,86vw)] max-w-none border-0 border-r border-line bg-ink-0 p-0 text-text',
      '<button type="button" data-close class="absolute right-2 top-2 grid size-11 place-items-center text-text-mid hover:text-text" data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x') + '</button>' + sidebarInner());
    d.showModal();
  }

  function openLogin() {
    var d = dialog('v7-login', 'm-auto w-[min(420px,calc(100vw-32px))] border-0 bg-transparent p-0 text-text',
      '<form method="dialog" novalidate class="tkt foil-edge guilloche overflow-hidden rounded-lg p-6" style="--tkt-y: 112px; --foil-fill: var(--ink-1); --g-size: 360px; --g-inset: -140px -120px auto auto; --g-opacity: .12">' +
      '<div class="flex items-start justify-between gap-4 pb-8"><div><p class="text-xs uppercase tracking-widest text-text-dim" data-i18n="brand.name">' + t('brand.name') + '</p>' +
      '<h2 class="mt-1 font-display text-2xl font-bold" data-i18n="auth.login">' + t('auth.login') + '</h2></div>' +
      '<button type="button" data-close class="-mr-2 -mt-2 grid size-11 place-items-center text-text-mid hover:text-text" data-i18n-aria="ui.close" aria-label="' + esc(t('ui.close')) + '">' + icon('x') + '</button></div>' +
      '<div class="perf -mx-6 mb-6 h-px" style="--tkt-y: 0"></div>' +
      field('login-user', 'auth.username', 'text', 'username') + field('login-pass', 'auth.password', 'password', 'current-password') +
      '<p class="mb-5 text-xs text-text-mid" data-i18n="auth.mockNote">' + t('auth.mockNote') + '</p>' +
      '<div class="flex gap-3"><button type="button" data-close class="min-h-12 flex-1 rounded-md border border-line-hi font-semibold" data-i18n="auth.cancel">' + t('auth.cancel') + '</button>' +
      '<button type="submit" value="ok" class="min-h-12 flex-1 rounded-md bg-gold font-bold text-on-gold hover:bg-gold-hi" data-i18n="auth.login">' + t('auth.login') + '</button></div></form>');
    var form = $('form', d);
    form.addEventListener('submit', function (e) {
      var ok = validate(form, 'login-user', 'auth.errUser') & validate(form, 'login-pass', 'auth.errPass');
      if (!ok) { e.preventDefault(); var bad = $('[aria-invalid="true"]', form); if (bad) bad.focus(); return; }
      save('v7.auth', '1');
      setTimeout(refreshAuth, 0);
    });
    d.showModal();
  }

  function field(id, key, type, ac) {
    return '<div class="mb-4"><label for="' + id + '" class="mb-1.5 block text-sm font-semibold" data-i18n="' + key + '">' + t(key) + '</label>' +
      '<input id="' + id + '" type="' + type + '" autocomplete="' + ac + '" aria-describedby="' + id + '-err" class="h-12 w-full rounded-md border border-line-hi bg-ink-0 px-3 text-text focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold-deep aria-[invalid=true]:border-alert" />' +
      '<p id="' + id + '-err" class="mt-1 min-h-5 text-sm text-alert"></p></div>';
  }
  function validate(form, id, errKey) {
    var el = $('#' + id, form);
    var ok = el.value.trim() !== '';
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    $('#' + id + '-err', form).textContent = ok ? '' : t(errKey);
    if (!ok && !el._live) { el._live = true; el.addEventListener('input', function () { validate(form, id, errKey); }); }
    return ok;
  }

  function refreshAuth() {
    renderShell();
    I.apply();
    pageInit(true);
    var target = $('[data-auth-content]:not([hidden]) h1, [data-auth-gate]:not([hidden]) h1') || $('#main');
    if (target) { if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.focus(); }
  }

  /* ── toast（popover，不搶焦點） ── */
  function toast(msg) {
    var el = document.getElementById('v7-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'v7-toast';
      el.setAttribute('role', 'status');
      el.className = 'pointer-events-none fixed inset-x-4 bottom-24 z-50 mx-auto max-w-sm rounded-md border border-line-hi bg-ink-3 px-4 py-3 text-center text-sm text-text shadow-cast lg:bottom-8';
      el.hidden = true;
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 3200);
  }

  function artSrc(img) {
    var m = /^game-(\d\d)$/.exec(img);
    return m ? 'assets/images/games/cms_v7_IMG' + (1234 + +m[1]) + '_game-cover-' + m[1] + '.webp' : 'assets/mock/' + img + '.webp';
  }

  /* ── 遊戲票券 ── */
  function gameTicket(g, size) {
    var fav = favs().indexOf(g.id) >= 0;
    var catKey = g.cat === 'live' ? 'cat.live' : 'cat.slot';
    return '<article class="gtk tkt-lift ' + (size || '') + '" data-game="' + g.id + '">' +
      '<div class="tkt foil-edge flex h-full flex-col overflow-hidden rounded-lg" style="--tkt-y: calc(100% - 68px); --foil-fill: var(--ink-2)">' +
      '<div class="gtk-art relative aspect-[3/4] overflow-hidden bg-ink-3">' +
      '<img src="' + artSrc(g.img) + '" alt="" width="480" height="640" loading="lazy" class="size-full object-cover" />' +
      '<button type="button" data-fav="' + g.id + '" aria-pressed="' + fav + '" aria-label="' + esc(t(fav ? 'ui.unfav' : 'ui.fav')) + '" class="absolute right-0 top-0 grid size-11 place-items-center">' +
      '<span class="grid size-8 place-items-center rounded-full bg-ink-0/70 ' + (fav ? 'text-gold-hi' : 'text-text') + '">' +
      '<svg class="size-4" viewBox="0 0 24 24" fill="' + (fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">' + ICON.star + '</svg></span></button>' +
      '<button type="button" data-play="' + g.id + '" class="gtk-play absolute inset-x-3 bottom-3 flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-gold text-sm font-bold text-on-gold">' + icon('play', 'size-4') + '<span data-i18n="ui.play">' + t('ui.play') + '</span></button></div>' +
      '<div class="perf flex h-[68px] flex-col justify-center px-4" style="--tkt-y: 0">' +
      '<h3 class="truncate text-sm font-bold text-text">' + esc(g.name) + '</h3>' +
      '<p class="text-xs text-text-dim" data-i18n="' + catKey + '">' + t(catKey) + '</p></div></div></article>';
  }

  function bindGameEvents(root, rerender) {
    root.addEventListener('click', function (e) {
      var f = e.target.closest('[data-fav]');
      if (f) {
        var id = f.getAttribute('data-fav');
        var list = favs();
        var i = list.indexOf(id);
        if (i >= 0) list.splice(i, 1); else list.push(id);
        save('v7.favs', JSON.stringify(list));
        if (rerender) rerender(); else f.outerHTML = $('[data-fav="' + id + '"]', wrapHTML(gameTicket(GAMES.filter(function (g) { return g.id === id; })[0]))).outerHTML;
        var again = $('[data-fav="' + id + '"]', root) || $('[data-empty-title]');
        if (again && !again.closest('[hidden]')) again.focus();
        return;
      }
      if (e.target.closest('[data-play]')) toast(t('hot.mockPlay'));
    });
  }
  function wrapHTML(html) { var d = document.createElement('div'); d.innerHTML = html; return d; }

  /* ── 首頁 ── */
  function initHome(again) {
    var odo = $('[data-odo]');
    if (odo && !again) {
      var target = odo.getAttribute('data-odo');
      odo.setAttribute('aria-label', '₩ ' + target);
      odo.innerHTML = target.split('').map(function (ch, i) {
        if (!/\d/.test(ch)) return '<span aria-hidden="true">' + ch + '</span>';
        return '<span class="odo-col" aria-hidden="true"><span class="odo-strip" style="--i:' + i + '">' +
          '0123456789'.split('').map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</span></span>';
      }).join('');
      var strips = $$('.odo-strip', odo);
      var digits = target.replace(/\D/g, '').split('');
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        strips.forEach(function (s, i) { s.style.setProperty('--d', digits[i]); });
      }); });
    }

    var mq = $('[data-marquee]');
    if (mq && !again) {
      var items = WINS.map(function (w) {
        return '<li class="flex items-center gap-2 whitespace-nowrap pr-8 text-sm">' +
          '<img src="' + artSrc(w.img) + '" alt="" width="28" height="28" loading="lazy" class="size-7 rounded-sm object-cover" />' +
          '<span class="font-semibold text-text">' + esc(w.game) + '</span><span class="text-text-dim">' + w.id + '</span>' +
          '<span class="font-display font-bold tabular-nums text-gold-hi">₩ ' + w.amt + '</span></li>';
      }).join('');
      $('.marquee-track', mq).innerHTML = '<ul class="m-0 flex list-none p-0">' + items + '</ul><ul class="m-0 flex list-none p-0" aria-hidden="true">' + items + '</ul>';
      var btn = $('[data-marquee-toggle]');
      btn.addEventListener('click', function () {
        var paused = mq.hasAttribute('data-paused');
        if (paused) mq.removeAttribute('data-paused'); else mq.setAttribute('data-paused', '');
        btn.setAttribute('aria-pressed', String(!paused));
        btn.setAttribute('data-i18n-aria', paused ? 'ui.pause' : 'ui.resume');
        btn.setAttribute('aria-label', t(paused ? 'ui.pause' : 'ui.resume'));
        btn.innerHTML = icon(paused ? 'pause' : 'play', 'size-4');
      });
    }

    var reward = $('[data-reward]');
    if (reward) {
      if (authed()) {
        reward.innerHTML =
          '<div class="flex items-center gap-5">' +
          '<div class="dial grid size-28 shrink-0 place-items-center" style="--p:' + USER.progress + '" role="img" data-i18n-aria="acct.progressAria" aria-label="' + esc(t('acct.progressAria')) + '">' +
          '<span class="font-display text-3xl font-bold tabular-nums text-gold-hi">' + USER.progress + '<span class="text-base">%</span></span></div>' +
          '<div class="min-w-0"><h2 class="font-display text-xl font-bold" data-i18n="home.rewards">' + t('home.rewards') + '</h2>' +
          '<p class="mt-1 text-sm text-text-mid" data-i18n="acct.progressMeta">' + t('acct.progressMeta') + '</p>' +
          '<dl class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm"><div class="flex gap-1.5"><dt class="text-text-dim" data-i18n="acct.current">' + t('acct.current') + '</dt><dd class="m-0 font-semibold" data-i18n="acct.unranked">' + t('acct.unranked') + '</dd></div>' +
          '<div class="flex gap-1.5"><dt class="text-text-dim" data-i18n="acct.nextLevel">' + t('acct.nextLevel') + '</dt><dd class="m-0 font-semibold text-gold-hi" data-i18n="acct.bronze">' + t('acct.bronze') + '</dd></div></dl></div></div>';
      } else {
        reward.innerHTML =
          '<div class="flex flex-col items-start gap-3"><span class="grid size-12 place-items-center rounded-full border border-gold-deep text-gold">' + icon('lock') + '</span>' +
          '<h2 class="font-display text-xl font-bold" data-i18n="home.rewardsGuest">' + t('home.rewardsGuest') + '</h2>' +
          '<p class="text-sm text-text-mid" data-i18n="home.rewardsGuestBody">' + t('home.rewardsGuestBody') + '</p>' +
          '<button type="button" data-open-login class="mt-1 min-h-11 rounded-md bg-gold px-5 text-sm font-bold text-on-gold hover:bg-gold-hi" data-i18n="auth.login">' + t('auth.login') + '</button></div>';
      }
    }

    var rail = $('[data-hot-rail]');
    if (rail) {
      var draw = function () { rail.innerHTML = GAMES.filter(function (g) { return g.cat === 'slot'; }).slice(0, 8).map(function (g) { return gameTicket(g, 'w-40 shrink-0 sm:w-44 lg:w-48'); }).join(''); };
      draw();
      if (!again) {
        bindGameEvents(rail, draw);
        var steps = $$('[data-rail-step]');
        var syncSteps = function () {
          var max = rail.scrollWidth - rail.clientWidth - 2;
          steps.forEach(function (b) { b.disabled = Number(b.getAttribute('data-rail-step')) < 0 ? rail.scrollLeft <= 2 : rail.scrollLeft >= max; });
        };
        rail.addEventListener('scroll', syncSteps, { passive: true });
        syncSteps();
        steps.forEach(function (b) {
          b.addEventListener('click', function () { rail.scrollBy({ left: Number(b.getAttribute('data-rail-step')) * rail.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
        });
      }
    }

    var tb = $('[data-top-wins]');
    if (tb && !again) {
      tb.innerHTML = WINS.map(function (w, i) {
        return '<tr class="border-t border-line"><td class="py-2.5 pr-3 font-display text-sm font-bold text-text-dim tabular-nums">' + (i + 1) + '</td>' +
          '<td class="py-2.5 pr-3"><span class="flex items-center gap-2"><img src="' + artSrc(w.img) + '" alt="" width="28" height="28" loading="lazy" class="size-7 rounded-sm object-cover" /><span class="truncate font-semibold">' + esc(w.game) + '</span></span></td>' +
          '<td class="hidden py-2.5 pr-3 text-text-dim sm:table-cell">' + w.id + '</td>' +
          '<td class="py-2.5 text-right font-display font-bold tabular-nums text-gold-hi">₩ ' + w.amt + '</td></tr>';
      }).join('');
    }

    var pv = $('[data-providers]');
    if (pv && !again) pv.innerHTML = PROVIDERS.map(function (p) { return '<li class="rounded-sm border border-line px-3 py-2 text-sm text-text-mid">' + esc(p) + '</li>'; }).join('');
  }

  /* ── 熱門遊戲 ── */
  function initHot(again) {
    var grid = $('[data-game-grid]');
    if (!grid) return;
    var params = new URLSearchParams(location.search);
    var state = window.__v7hot || (window.__v7hot = { cat: ['slot', 'live'].indexOf(params.get('cat')) >= 0 ? params.get('cat') : 'all', q: params.get('q') || '', fav: false });
    var input = $('[data-game-search]');
    if (!again) input.value = state.q;

    function draw() {
      var q = state.q.trim().toLowerCase();
      var fl = favs();
      var list = GAMES.filter(function (g) {
        return (state.cat === 'all' || g.cat === state.cat) && (!q || g.name.toLowerCase().indexOf(q) >= 0) && (!state.fav || fl.indexOf(g.id) >= 0);
      });
      $$('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === state.cat)); });
      $('[data-fav-only]').setAttribute('aria-pressed', String(state.fav));
      $('[data-count]').textContent = t('hot.count', { n: list.length });
      var empty = $('[data-empty]');
      if (list.length) {
        grid.innerHTML = list.map(function (g) { return gameTicket(g); }).join('');
        grid.hidden = false;
        empty.hidden = true;
      } else {
        grid.innerHTML = '';
        grid.hidden = true;
        empty.hidden = false;
        var favMode = state.fav && !q;
        $('[data-empty-title]').textContent = favMode ? t('hot.favEmpty') : t('hot.emptyTitle', { q: state.q });
        $('[data-empty-body]').textContent = favMode ? t('hot.favEmptyBody') : t('hot.emptyBody');
        $('[data-clear]').hidden = favMode;
      }
    }
    window.__v7hotDraw = draw;
    draw();
    if (again) return;

    $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { state.cat = b.getAttribute('data-cat'); draw(); }); });
    $('[data-fav-only]').addEventListener('click', function () { state.fav = !state.fav; draw(); });
    input.addEventListener('input', function () { state.q = input.value; draw(); });
    $('[data-game-search-form]').addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-clear]').addEventListener('click', function () { state.q = ''; input.value = ''; state.cat = 'all'; draw(); input.focus(); });
    bindGameEvents(grid, draw);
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
  function initDeposit() {
    if (!gate() || depositReady) return;
    depositReady = true;
    var form = $('[data-dep-form]');
    var amt = $('#dep-amount');
    $('[data-methods]').innerHTML = METHODS.map(function (m, i) {
      var label = m.key ? '<span data-i18n="' + m.key + '">' + t(m.key) + '</span>' : esc(m.label);
      return '<label class="relative block cursor-pointer">' +
        '<input type="radio" name="method" value="' + m.id + '" class="peer sr-only"' + (i === 0 ? ' checked' : '') + ' />' +
        '<span class="flex min-h-16 flex-col justify-center gap-1 rounded-md border border-line bg-ink-1 px-4 py-3 text-sm font-semibold text-text-mid peer-checked:border-gold peer-checked:bg-ink-3 peer-checked:text-text peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold-hi">' +
        '<span class="text-xs font-normal text-text-dim"><span data-i18n="dep.channel">' + t('dep.channel') + '</span> ' + 'ABCD'[i] + '</span>' + label + '</span>' +
        '<span class="pointer-events-none absolute right-3 top-3 hidden size-4 rounded-full border-4 border-gold peer-checked:block" aria-hidden="true"></span></label>';
    }).join('');

    $$('[data-chip]').forEach(function (c) {
      c.addEventListener('click', function () {
        amt.value = c.getAttribute('data-chip');
        $$('[data-chip]').forEach(function (o) { o.setAttribute('aria-pressed', String(o === c)); });
        check(amt._shown);
      });
    });
    amt.addEventListener('input', function () {
      var digits = amt.value.replace(/[^\d]/g, '');
      amt.value = digits ? Number(digits).toLocaleString('en-US') : '';
      $$('[data-chip]').forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-chip') === amt.value)); });
      if (amt._shown) check(true);
    });
    amt.addEventListener('blur', function () { if (amt.value) check(true); });

    function value() { return Number(amt.value.replace(/[^\d]/g, '')); }
    function check(show) {
      var v = value();
      var err = !amt.value ? 'dep.errEmpty' : (v < 10000 || v > 9000000) ? 'dep.errRange' : '';
      if (show) {
        amt._shown = true;
        amt.setAttribute('aria-invalid', err ? 'true' : 'false');
        var p = $('#dep-amount-err');
        p.textContent = err ? t(err) : '';
        p.setAttribute('data-err', err);
      }
      return !err;
    }
    document.addEventListener('v7:locale', function () { var p = $('#dep-amount-err'); var k = p.getAttribute('data-err'); p.textContent = k ? t(k) : ''; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!check(true)) { amt.focus(); return; }
      var m = METHODS.filter(function (x) { return x.id === form.method.value; })[0];
      var offer = form.offer.value;
      review({ method: m.key ? t(m.key) : m.label, amount: amt.value, offerKey: offer === 'first50' ? 'remark.firstDepositBonus50' : 'dep.offerNone' });
    });
  }

  function review(o) {
    var d = dialog('v7-review', 'm-auto w-[min(560px,calc(100vw-32px))] border-0 bg-transparent p-0 text-text',
      '<div class="tkt foil-edge overflow-hidden rounded-lg" style="--tkt-y: 50%; --foil-fill: var(--ink-1)">' +
      '<div class="grid sm:grid-cols-[1fr_auto]">' +
      '<div class="p-6"><p class="text-xs uppercase tracking-widest text-text-dim" data-i18n="dep.receipt">' + t('dep.receipt') + '</p>' +
      '<h2 class="mt-1 font-display text-xl font-bold" data-i18n="dep.reviewTitle">' + t('dep.reviewTitle') + '</h2>' +
      '<dl class="mt-5 grid gap-3 text-sm">' +
      row('dep.method', esc(o.method)) + row('dep.offer', '<span data-i18n="' + o.offerKey + '">' + t(o.offerKey) + '</span>') + '</dl></div>' +
      '<div class="perf-v relative flex flex-col justify-center border-t border-dashed border-line px-6 py-5 sm:border-t-0 sm:pl-8" style="--perf-x: 0">' +
      '<p class="text-xs text-text-dim" data-i18n="dep.amount">' + t('dep.amount') + '</p>' +
      '<p class="font-display text-3xl font-bold tabular-nums text-gold-hi">₩ ' + esc(o.amount) + '</p></div></div>' +
      '<div class="flex flex-col-reverse gap-3 border-t border-line p-6 sm:flex-row">' +
      '<button type="button" data-close autofocus class="min-h-12 flex-1 rounded-md border border-line-hi font-semibold" data-i18n="dep.back">' + t('dep.back') + '</button>' +
      '<button type="button" data-send class="min-h-12 flex-1 rounded-md bg-gold font-bold text-on-gold hover:bg-gold-hi disabled:opacity-60" data-i18n="dep.send">' + t('dep.send') + '</button></div></div>');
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
      send.setAttribute('data-i18n', 'dep.sending');
      send.textContent = t('dep.sending');
      setTimeout(function () {
        d.removeAttribute('data-busy');
        d.close();
        $('[data-dep-form]').hidden = true;
        var done = $('[data-dep-done]');
        done.hidden = false;
        $('[data-done-amount]').textContent = '₩ ' + o.amount;
        $('h2', done).focus();
      }, 900);
    });
    d.showModal();
  }
  function row(k, v) { return '<div class="flex justify-between gap-4"><dt class="text-text-dim" data-i18n="' + k + '">' + t(k) + '</dt><dd class="m-0 text-right font-semibold">' + v + '</dd></div>'; }

  /* ── 會員中心 ── */
  function initAccount() { gate(); }

  /* ── 全域事件 ── */
  function pageInit(again) {
    if (page === 'index.html') initHome(again);
    else if (page === 'hot-games.html') initHot(again);
    else if (page === 'deposit.html') initDeposit(again);
    else if (page === 'account.html') initAccount(again);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-login]')) { e.preventDefault(); var dr = document.getElementById('v7-drawer'); if (dr && dr.open) dr.close(); openLogin(); return; }
    if (e.target.closest('[data-open-drawer]')) { openDrawer(); return; }
    var c = e.target.closest('[data-close]');
    if (c) { var d = c.closest('dialog'); if (d) d.close(); return; }
    if (e.target.closest('[data-logout]')) { save('v7.auth', ''); refreshAuth(); return; }
    if (e.target.closest('[data-dep-again]')) { $('[data-dep-done]').hidden = true; $('[data-dep-form]').hidden = false; $('#dep-amount').focus(); return; }
    var sk = e.target.closest('[data-skin-toggle]');
    if (sk) {
      var next = load('v7.skin', 'amber') === 'jade' ? 'amber' : 'jade';
      save('v7.skin', next);
      if (next === 'jade') document.documentElement.setAttribute('data-skin', 'jade'); else document.documentElement.removeAttribute('data-skin');
      $$('[data-skin-toggle]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(next === 'jade'));
        var lab = b.querySelector('[data-i18n^="skin."]');
        lab.setAttribute('data-i18n', next === 'jade' ? 'skin.jade' : 'skin.amber');
        lab.textContent = t(lab.getAttribute('data-i18n'));
      });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-locale]')) {
      I.set(e.target.value);
      $$('[data-locale]').forEach(function (s) { s.value = e.target.value; });
    }
  });

  renderShell();
  I.apply();
  pageInit(false);
})();
