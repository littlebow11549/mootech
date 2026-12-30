/**
 * CMS_Frontend_v1.5 — 行為層(vanilla JS,無框架)。
 * 對照來源 Nuxt 專案的 layouts/default.vue、layouts/usercenter.vue:
 * Navbar/Footer/BottomNavbar/SideBar(浮動客服)這幾塊每頁共用的 chrome,
 * 集中在這裡用字串模板產生、掛到每頁 <body> 裡的掛載點,避免 25 個頁面
 * 各自貼一份重複 HTML(對應原始碼「所有頁面共用同一 layout」的關係)。
 */
(function () {
  'use strict';

  var D = window.WIN15_DATA || {};
  var IMG = 'assets/images/';
  var LOCALE_KEY = 'v15-locale';
  var LOCALE_CODES = ['en', 'ko'];
  var HTML_LANG_BY_LOCALE = { ko: 'ko', en: 'en', zh: 'zh-Hant' };
  var LOGIN_KEY = 'v15-logged-in';

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function pageName() {
    var seg = (location.pathname.split('/').pop() || 'index.html');
    return seg.replace(/\.html?$/, '') || 'index';
  }
  function icon(name) { return IMG + 'icon/' + name; }
  /* 對照 layouts/usercenter.vue 覆蓋的頁面清單 */
  var USER_CENTER_PAGES = ['account', 'deposit', 'withdrawal', 'betting-record', 'deposit-record',
    'profit-loss', 'withdrawal-record', 'mall-record', 'withdrawal-detail', 'account-record', 'banking-details',
    'personal-info', 'security', 'change-password', 'transaction-info', 'check-in', 'referral', 'card-pack', 'sweet-kingdom', 'summit-limit', 'meow-palm', 'porter', 'christmas-star', 'blind-box', 'survival-spin', 'lucky-wheel'];
  function isUserCenterPage() { return USER_CENTER_PAGES.indexOf(pageName()) !== -1; }
  /* 對照真實網站截圖:只有儲值/提款兩個交易頁面不顯示右下角浮動客服 */
  var HIDE_QUICK_SIDEBAR_PAGES = ['deposit', 'withdrawal'];
  /* 對照真實網站截圖:側欄清單沒有「儲值/提款」項目,在這兩頁(以及其明細頁)
     時側欄一律反白「帳戶總覽」,不是完全不反白 */
  var SIDEBAR_FALLBACK_TO_ACCOUNT = ['deposit', 'withdrawal', 'transaction-info'];
  function sidebarActivePage() {
    var p = pageName();
    return SIDEBAR_FALLBACK_TO_ACCOUNT.indexOf(p) !== -1 ? 'account' : p;
  }

  /* 靜態預覽無真實後端,用 localStorage 模擬登入狀態(同源同步,對照真實網站
     首頁未登入/會員頁已登入的行為);會員中心頁面本來就進不去除非已登入,
     所以一律視為已登入 */
  function isLoggedIn() {
    if (isUserCenterPage()) return true;
    try { return localStorage.getItem(LOGIN_KEY) === 'true'; } catch (e) { return false; }
  }
  function setLoggedIn(value) {
    try { localStorage.setItem(LOGIN_KEY, value ? 'true' : 'false'); } catch (e) { /* ignore */ }
  }

  /* 編輯用中文預覽：中文不在前台語系選單內，編輯者按 Ctrl+Alt+L（Mac 為
     Control+Option+L）切換。旗標只存在 sessionStorage（關掉分頁即失效），
     不寫進語系偏好；焦點在輸入框時不觸發，避免 AltGr（= Ctrl+Alt）鍵盤
     打字時誤切。 */
  var ZH_PREVIEW_KEY = 'cms-zh-preview';
  function zhPreviewOn() {
    try { return sessionStorage.getItem(ZH_PREVIEW_KEY) === '1'; } catch (e) { return false; }
  }
  function setZhPreview(on) {
    try { if (on) sessionStorage.setItem(ZH_PREVIEW_KEY, '1'); else sessionStorage.removeItem(ZH_PREVIEW_KEY); } catch (e) { /* ignore */ }
  }
  document.addEventListener('keydown', function (e) {
    if (!e.ctrlKey || !e.altKey || e.metaKey || e.shiftKey || e.code !== 'KeyL') return;
    var el = e.target;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    setZhPreview(!zhPreviewOn());
    location.reload();
  });
  /* 選單只列 LOCALE_CODES（玩家可選的語系），中文不列出。 */
  function selectableLanguages() {
    return (D.LANGUAGES || []).filter(function (l) { return LOCALE_CODES.indexOf(l.code) !== -1; });
  }

  // Expose this shell's own language policy only to the Porter embed.
  if (document.querySelector('iframe[data-porter]')) {
    window.V7I18N = { current: currentLocale, visible: function () { return LOCALE_CODES.slice(); }, set: setLocale };
  }
  function currentLocale() {
    if (zhPreviewOn()) return 'zh';
    try {
      var saved = localStorage.getItem(LOCALE_KEY);
      return LOCALE_CODES.indexOf(saved) !== -1 ? saved : 'en';
    } catch (e) { return 'en'; }
  }
  function setLocale(code) {
    if (LOCALE_CODES.indexOf(code) === -1) return;
    try { localStorage.setItem(LOCALE_KEY, code); } catch (e) { /* ignore */ }
    /* 中文預覽時頁面的動態內容是以中文產生的，離開預覽需整頁重新載入 */
    if (zhPreviewOn()) { setZhPreview(false); location.reload(); return; }
    applyLocale();
  }
  function t(key) {
    var dict = (D.I18N && D.I18N[currentLocale()]) || {};
    return dict[key] || key;
  }
  function applyLocale() {
    var loc = currentLocale();
    document.documentElement.setAttribute('lang', HTML_LANG_BY_LOCALE[loc] || 'en');
    qsa('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    qsa('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    qsa('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
    var entry = (D.LANGUAGES || []).filter(function (l) { return l.code === loc; })[0];
    qsa('[data-locale-label]').forEach(function (el) { el.textContent = entry ? entry.label : loc; });
    /* 切換語言不會整頁重新整理,頁面若有把翻譯後文字直接寫進動態產生的
       表格內容(例如狀態欄位),data-i18n 掃描不到,需要自行監聽這個事件
       重新 render 一次 */
    document.dispatchEvent(new CustomEvent('win15:localechange'));
  }

  /* ================================================================
   * Navbar(components/Navbar.vue)
   * ================================================================ */
  function mobileMenuItemHtml(item, isTop) {
    var hrefAttr = item.url ? ' data-nav-href="' + item.url + '"' : ' data-stub-item';
    var iconUrl = icon(item.icon);
    return (
      '<button type="button" class="group/mi h-14 flex flex-col items-center justify-center gap-1 rounded-2xl [&.is-active]:!bg-navy" data-nav-key="' + item.key + '"' + hrefAttr + '>' +
      '<span class="relative w-6 h-6">' +
      '<img src="' + iconUrl + '" alt="' + item.key + '" class="w-6 h-6 block group-[.is-active]/mi:hidden">' +
      '<span class="absolute inset-0 hidden group-[.is-active]/mi:block bg-[image:var(--g-primary)] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center] [-webkit-mask-size:contain] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center]" style="-webkit-mask-image:url(' + iconUrl + ');mask-image:url(' + iconUrl + ')"></span>' +
      '</span>' +
      '<span class="text-[14px] font-semibold text-white leading-none group-[.is-active]/mi:bg-[image:var(--g-primary)] group-[.is-active]/mi:bg-clip-text group-[.is-active]/mi:text-transparent" data-i18n="' + item.tKey + '">' + t(item.tKey) + '</span>' +
      '</button>'
    );
  }

  function headerHtml() {
    var isUserCenter = isUserCenterPage();
    /* 首頁/行銷頁預設未登入(對照真實網站首頁截圖 Login/Register 狀態);
       透過登入彈窗完成登入後改用 localStorage 記住狀態,重新整理/切換頁面
       都會維持已登入畫面,直到按登出為止 */
    var profile = isLoggedIn() ? D.MOCK_PROFILE : null;

    var mobileTop = D.MOBILE_TOP_ITEMS.map(function (i) { return mobileMenuItemHtml(i, true); }).join('');
    var mobileBottom = D.MOBILE_BOTTOM_ITEMS.map(function (i) { return mobileMenuItemHtml(i, false); }).join('');

    var mobileAccount = profile
      ? '<div class="flex items-center justify-between py-4 px-7"><div><div class="flex items-center gap-2"><span class="py-0.5 px-2 rounded-full bg-white text-navy text-[14px] font-bold">' + profile.player_level_id + '</span><span class="text-white text-[18px] font-semibold ml-2">' + profile.username + '</span></div><p class="text-yellow text-[14px] font-semibold mt-1">' + profile.balance + '</p></div>' +
        '<button type="button" data-logout><img src="' + icon('exit.svg') + '" alt="exit" class="w-6 h-6"></button></div>'
      : '<div class="flex justify-center items-center gap-3 py-4 px-7">' +
        /* main.css 的 button{padding:0;font:inherit;...} 是通用重置，
           unlayered stylesheet 優先權高於 tailwind.css 的 utilities layer，
           這裡 padding/font-weight 一律要加 ! 才蓋得過去 */
        '<button type="button" class="border-gradient-pill rounded-lg !py-2 !px-4 !font-semibold" data-open-auth="login"><span class="text-gradient block" data-i18n="auth.login">' + t('auth.login') + '</span></button>' +
        '<button type="button" class="border-gradient-pill rounded-lg !py-2 !px-4 !font-semibold" data-open-auth="register"><span class="text-gradient block" data-i18n="auth.register">' + t('auth.register') + '</span></button>' +
        '</div>';

    var desktopAccount = profile
      ? '<div class="flex items-center">' +
        '<div class="group/uid relative cursor-pointer flex items-center"><img src="' + icon('user.svg') + '" alt="user" class="w-5 h-5 mr-5"><span class="text-white group-hover/uid:text-link-hover">ID: ' + profile.username + '</span>' +
        '<div class="absolute left-[-14px] top-full z-[70] hidden group-hover/uid:block bg-black/90 border border-white/10 rounded-lg min-w-max"><button type="button" class="block w-full text-left whitespace-nowrap !py-2 !px-3 rounded-lg !text-white hover:!bg-[#404040]" data-href="deposit.html" data-i18n="userCenter.deposit">' + t('userCenter.deposit') + '</button><button type="button" class="block w-full text-left whitespace-nowrap !py-2 !px-3 rounded-lg !text-white hover:!bg-[#404040]" data-href="withdrawal.html" data-i18n="userCenter.withdrawal">' + t('userCenter.withdrawal') + '</button><button type="button" class="block w-full text-left whitespace-nowrap !py-2 !px-3 rounded-lg !text-white hover:!bg-[#404040]" data-href="account.html" data-i18n="userCenter.myAccount">' + t('userCenter.myAccount') + '</button></div>' +
        '</div>' +
        '<span class="py-0.5 px-2 rounded-full bg-white text-[#1c378e] font-bold mr-4 ml-2">' + profile.player_level_name + '</span>' +
        '<div class="flex flex-col leading-tight">' +
        '<div class="flex text-[14px]"><span class="w-15 text-white/70 mr-2" data-i18n="navbar.balance">' + t('navbar.balance') + '</span><span class="text-yellow">' + profile.balance + '</span></div>' +
        '<div class="flex text-[14px]"><span class="w-15 text-white/70 mr-2" data-i18n="navbar.points">' + t('navbar.points') + '</span><span class="text-yellow">' + profile.point_balance + '</span></div>' +
        '</div>' +
        '<button type="button" class="w-8 h-8 flex items-center justify-center ml-4" data-logout><img src="' + icon('exit.svg') + '" alt="exit" class="w-5 h-5"></button>' +
        '</div>'
      : '<div class="flex items-center gap-4">' +
        '<button type="button" class="h-10 inline-flex items-center justify-center rounded-md !border !border-white !text-white !text-[16px] !py-2 !px-3 whitespace-nowrap" data-open-auth="login" data-i18n="auth.login">' + t('auth.login') + '</button>' +
        '<button type="button" class="h-10 inline-flex items-center justify-center rounded-md !border !border-white !text-white !text-[16px] !py-2 !px-3 whitespace-nowrap" data-open-auth="register" data-i18n="auth.register">' + t('auth.register') + '</button>' +
        '</div>';

    var langSwitcherDesktop =
      '<div class="relative group/lang" data-lang-switcher>' +
      '<button type="button" class="box-border inline-flex items-center justify-center h-10 gap-1 !text-white !border !border-white rounded-md !py-2 !px-3 !text-[14px] whitespace-nowrap" data-lang-trigger>' +
      '<img src="' + icon('lang-us.svg') + '" alt="lang" class="w-6 h-6 mr-1">' +
      '<span data-locale-label>' + ((D.LANGUAGES || []).filter(function (l) { return l.code === currentLocale(); })[0] || {}).label + '</span>' +
      '</button>' +
      '<div class="absolute left-1/2 -translate-x-1/2 mt-1.5 bg-black border border-white/10 rounded-lg p-2 min-w-[130px] hidden group-[.is-open]/lang:block z-[80]">' +
      selectableLanguages().map(function (l) {
        return '<button type="button" class="flex items-center gap-1.5 w-full h-6 rounded-xl !px-1.5 !text-white !text-[14px] hover:!bg-white/10" data-set-locale="' + l.code + '"><img src="' + icon(l.image) + '" alt="' + l.code + '" class="w-6 h-3.5"><span>' + l.label + '</span></button>';
      }).join('') +
      '</div></div>';

    /* 對照真實原始碼 Navbar.vue:桌機導覽的圖示 span 整段是註解(/-、//-),
       實際沒有渲染,只留純文字,選中項目靠 .is-active 的漸層底線區分 */
    var desktopNav = D.DESKTOP_NAV.map(function (item) {
      return '<div class="group font-normal flex items-center gap-2 pb-2 border-b-[1.3px] border-transparent [&.is-active]:[border-image:var(--g-primary-270)] [&.is-active]:[border-image-slice:1]" data-nav-key="' + item.key + '" data-nav-href="' + item.url + '">' +
        '<span class="text-[14px] text-white/50 group-hover:text-white group-[.is-active]:text-white" data-i18n="' + item.tKey + '">' + t(item.tKey) + '</span></div>';
    }).join('');

    return (
      '<header class="fixed top-0 left-0 right-0 z-[200] bg-navy">' +
      '<div class="flex items-center justify-between h-16 px-5 [body.is-usercenter_&]:hidden xl:hidden">' +
      '<a href="index.html"><img src="' + IMG + 'index/img-logo.png" alt="logo" class="h-9 w-auto"></a>' +
      '<button type="button" class="w-9 h-9" data-toggle-mobile-menu><img src="' + icon('menu.svg') + '" alt="menu" class="w-9 h-9"></button>' +
      '</div>' +
      '<div class="fixed left-0 right-0 top-[63px] z-[200] bg-[rgba(6,12,52,0.8)] text-white hidden [&.is-open]:block xl:!hidden" data-mobile-menu>' +
      '<div class="grid grid-cols-3 py-2 px-5 border-b border-white/30">' + mobileTop + '</div>' +
      '<div class="grid grid-cols-3 gap-y-6 py-2 px-5">' + mobileBottom + '</div>' +
      mobileAccount +
      '</div>' +
      '<div class="hidden xl:block">' +
      '<div class="h-33 flex justify-between ' + (isUserCenter ? 'px-10' : 'px-24') + '">' +
      '<div class="flex items-center"><a href="index.html"><img src="' + IMG + 'index/img-logo.png" alt="logo" class="w-50 min-w-50 cursor-pointer"></a></div>' +
      '<div class="w-full h-full flex flex-col justify-between">' +
      '<div class="flex justify-end items-center gap-4 mt-2">' + desktopAccount + langSwitcherDesktop + '</div>' +
      '<nav class="flex justify-end gap-6 pb-4 whitespace-nowrap">' + desktopNav + '</nav>' +
      '</div></div></div>' +
      '</header>'
    );
  }

  function bindHeader(root) {
    var menuBtn = qs('[data-toggle-mobile-menu]', root);
    var menuPanel = qs('[data-mobile-menu]', root);
    on(menuBtn, 'click', function () { menuPanel.classList.toggle('is-open'); });

    bindNavLinks(root);
    qsa('[data-href]', root).forEach(function (el) {
      on(el, 'click', function () { location.href = el.getAttribute('data-href'); });
    });
    qsa('[data-logout]', root).forEach(function (el) {
      on(el, 'click', function () { setLoggedIn(false); location.href = 'index.html'; });
    });
    qsa('[data-stub-item]', root).forEach(function (el) {
      on(el, 'click', function () { window.alert('此為靜態設計預覽,此功能尚未實作。'); });
    });

    qsa('[data-open-auth]', root).forEach(function (el) {
      on(el, 'click', function () { showAuthModal(el.getAttribute('data-open-auth')); });
    });
  }

  /* header(桌機)與 footer 各自有一份 .header-lang-switcher 標記(data-lang-switcher),
     兩者是各自獨立的 DOM 節點,需逐一綁定;footer 比 header 晚掛載,所以統一在
     mountChrome() 兩者都掛載完後才呼叫一次,而不是在 bindHeader() 裡面綁(那時
     footer 的節點還不存在於文件中) */
  function bindLangSwitchers(root) {
    qsa('[data-lang-switcher]', root).forEach(function (switcher) {
      if (switcher.__langBound) return;
      switcher.__langBound = true;
      var trigger = qs('[data-lang-trigger]', switcher);
      on(trigger, 'click', function (e) {
        e.stopPropagation();
        switcher.classList.toggle('is-open');
      });
      qsa('[data-set-locale]', switcher).forEach(function (el) {
        on(el, 'click', function () {
          setLocale(el.getAttribute('data-set-locale'));
          switcher.classList.remove('is-open');
        });
      });
      on(document, 'click', function () { switcher.classList.remove('is-open'); });
    });
  }

  function syncActiveNav(root) {
    var current = pageName();
    var currentType = new URLSearchParams(location.search).get('type');
    qsa('[data-nav-key]', root).forEach(function (el) {
      /* 沒有 data-nav-href 的是 stub 項目(點數商城/分享等尚未實作的功能,
         見 data-stub-item),不對應任何頁面,不能參與 active 比對——否則
         href 會被當成空字串,下面 || 'index' 的 fallback 讓它們在首頁
         時被誤判成 active */
      var href = el.getAttribute('data-nav-href');
      if (!href) { el.classList.remove('is-active'); return; }
      var hrefPage = href.split('?')[0].replace(/\.html$/, '') || 'index';
      var hrefType = href.indexOf('type=') !== -1 ? href.split('type=')[1] : null;
      var isActive = hrefPage === current && (hrefType == null || hrefType === currentType);
      el.classList.toggle('is-active', isActive);
    });
  }

  /* ================================================================
   * Footer(components/Footer.vue)
   * ================================================================ */
  function footerHtml() {
    var imgs = (D.FOOTER_PARTNERS || []).map(function (name) {
      return '<img src="' + IMG + 'footer/' + name + '" alt="footer" class="h-15 mr-10">';
    }).join('');
    return (
      '<footer class="w-full bg-navy py-4 px-6 pb-20 xl:py-8 xl:px-21">' +
      '<div class="w-full h-15 overflow-hidden flex items-center"><div class="flex shrink-0 w-max whitespace-nowrap animate-[footer-marquee_30s_linear_infinite]">' + imgs + imgs + '</div></div>' +
      '<div class="flex justify-end mt-12 xl:hidden">' +
      '<div class="relative group/lang" data-lang-switcher>' +
      '<button type="button" class="flex items-center gap-1 w-32.5 h-8 !border !border-white/60 rounded-lg !py-0 !px-2 !text-white !text-[14px]" data-lang-trigger>' +
      '<img src="' + icon('lang-us.svg') + '" alt="lang" class="w-5 h-5">' +
      '<span data-locale-label>' + ((D.LANGUAGES || []).filter(function (l) { return l.code === currentLocale(); })[0] || {}).label + '</span></button>' +
      '<div class="absolute left-1/2 -translate-x-1/2 mt-1.5 bg-black border border-white/10 rounded-lg p-2 min-w-[130px] hidden group-[.is-open]/lang:block z-[80]">' +
      selectableLanguages().map(function (l) {
        return '<button type="button" class="flex items-center gap-1.5 w-full h-6 rounded-xl !px-1.5 !text-white !text-[14px] hover:!bg-white/10" data-set-locale="' + l.code + '"><img src="' + icon(l.image) + '" alt="' + l.code + '" class="w-6 h-3.5"><span>' + l.label + '</span></button>';
      }).join('') +
      '</div></div></div>' +
      '<div class="flex justify-start xl:justify-center"><img src="' + IMG + 'index/img-logo.png" alt="logo" class="w-22 xl:w-50"></div>' +
      '<div class="my-8 xl:text-center xl:mt-14">' +
      '<p class="text-subtitle text-[14px] m-0" data-i18n="footer.desc">' + t('footer.desc') + '</p>' +
      '<p class="text-subtitle text-[14px] m-0" data-i18n="footer.desc2">' + t('footer.desc2') + '</p>' +
      '<p class="text-[#888] text-[14px] mt-2" data-i18n="footer.copyright">' + t('footer.copyright') + '</p>' +
      '</div>' +
      '</footer>'
    );
  }

  /* ================================================================
   * 手機底部導覽(components/BottomNavbar.vue)
   * ================================================================ */
  function bottomNavHtml() {
    var items = (D.BOTTOM_NAV_ITEMS || []).map(function (item) {
      return (
        '<li><button type="button" class="group/bn w-full max-w-[84px] h-15 flex flex-col items-center justify-center gap-1.5 rounded-2xl mx-auto [&.is-active]:!bg-white" data-nav-key="' + item.key + '" data-nav-href="' + item.url + '">' +
        '<img src="' + icon(item.icon) + '" alt="' + item.key + '" class="w-7 h-7 group-[.is-active]/bn:invert">' +
        '<span class="text-[14px] font-bold text-white group-[.is-active]/bn:text-[#0a1140]" data-i18n="' + item.tKey + '">' + t(item.tKey) + '</span></button></li>'
      );
    }).join('');
    return '<nav class="fixed left-0 right-0 -bottom-px z-20 bg-navy border-t-2 border-transparent [border-image:var(--g-primary)] [border-image-slice:1] [body.usc-sidebar-open_&]:hidden xl:hidden"><ul class="max-w-[520px] mx-auto py-2 px-4 grid grid-cols-5 gap-2.5 justify-center">' + items + '</ul></nav>';
  }

  /* ================================================================
   * 浮動客服/活動 SideBar(components/SideBar.vue)
   * ================================================================ */
  function quickSidebarHtml() {
    /* 對照 components/SideBar.vue items(液晶客服/Telegram 推播頻道/常見問題,分別導向
       客服彈窗/官方 Telegram/about.html?tab=faq)。對齊其他版本統一為固定圖示
       +hover 彈出黑底標籤,不再使用點擊展開的 popover 選單與禮物收合面板。 */
    var items = [
      { icon: 'sidebar-service.svg', tKey: 'sidebar.liveChat', action: 'liveChat' },
      { icon: 'sidebar-telegram.svg', tKey: 'sidebar.promoChannel', action: 'telegram' },
      { icon: 'sidebar-helps.svg', tKey: 'about.tabs.faq', action: 'faq' },
    ];
    return '<div data-quick-rail class="fixed top-1/2 right-2 -translate-y-1/2 z-[100] flex flex-col gap-2.5 py-2.5 px-1.5 rounded-full bg-white/[0.14] [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)] border border-white/25 shadow-[0_18px_50px_rgba(10,17,64,0.18)] max-[720px]:right-1.5 max-[720px]:gap-2">' + items.map(function (item) {
      return (
        '<button type="button" class="group/qr relative w-11.5 h-11.5 rounded-full !bg-navy flex items-center justify-center shadow-[0_18px_50px_rgba(10,17,64,0.18)] max-[720px]:!w-10 max-[720px]:!h-10" data-quick-action="' + item.action + '" aria-label="' + t(item.tKey) + '">' +
        '<img src="' + icon(item.icon) + '" alt="" class="w-full h-full">' +
        '<span class="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-1.5 py-2 px-3.5 rounded-full bg-black/90 text-white text-[13px] font-bold whitespace-nowrap opacity-0 pointer-events-none shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-[opacity,transform] duration-[180ms] ease group-hover/qr:opacity-100 group-hover/qr:translate-x-0 group-focus-visible/qr:opacity-100 group-focus-visible/qr:translate-x-0 max-[720px]:!opacity-0 max-[720px]:!translate-x-1.5">' + t(item.tKey) + '</span>' +
        '</button>'
      );
    }).join('') + '</div>';
  }

  /* 手機寬度右側快捷比照 v2 手機版：快捷列貼齊右緣，左側小把手點一下收起／展開，
     把手可上下拖曳（位移超過 6px 才算拖曳、不觸發收合），位置以視窗高度比例存在
     localStorage，範圍夾在頁首下緣與底部導覽列上緣之間。桌機寬度外層 dock 為
     display:contents，快捷列維持原本的定位。 */
  function initQuickRailDock() {
    var rail = document.querySelector('[data-quick-rail]');
    if (!rail || rail.parentElement.hasAttribute('data-qr-dock')) return;
    var mq = window.matchMedia('(max-width: 720px)');
    var dock = document.createElement('div');
    dock.setAttribute('data-qr-dock', '');
    dock.className = 'contents max-[720px]:flex max-[720px]:fixed max-[720px]:right-0 max-[720px]:top-1/2 max-[720px]:-translate-y-1/2 max-[720px]:items-center max-[720px]:z-[100] group/qrd';
    var handle = document.createElement('button');
    handle.type = 'button';
    handle.className = 'hidden max-[720px]:grid h-12 w-5 place-items-center rounded-l-xl border! border-r-0! cursor-pointer touch-none bg-navy! border-white/25! text-white! [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)] shadow-[0_18px_50px_rgba(10,17,64,0.18)]';
    handle.setAttribute('data-qr-dock-toggle', '');
    handle.setAttribute('aria-expanded', 'true');
    handle.setAttribute('aria-label', t('userCenter.customerService'));
    handle.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="rotate-180 transition-transform group-[.is-collapsed]/qrd:rotate-0" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>';
    rail.parentElement.insertBefore(dock, rail);
    if (document.getElementById('luckyWheelFrame')) {
      dock.classList.add('is-collapsed');
      handle.setAttribute('aria-expanded', 'false');
    }
    dock.appendChild(handle);
    dock.appendChild(rail);
    rail.className += ' max-[720px]:static max-[720px]:translate-y-0 max-[720px]:[transform:none] max-[720px]:gap-2.5 max-[720px]:p-1.5 max-[720px]:rounded-[27px_0_0_27px] max-[720px]:border-r-0 max-[720px]:group-[.is-collapsed]/qrd:hidden';
    var POS_KEY = 'cms-v1.5-qr-rail-y';
    function bottomBarTop() {
      var top = window.innerHeight;
      var hits = document.elementsFromPoint ? document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - 20) : [];
      for (var i = 0; i < hits.length; i++) {
        var el = hits[i];
        while (el && el !== document.body) {
          var cs = window.getComputedStyle(el);
          if (cs.position === 'fixed' && el.offsetWidth >= window.innerWidth * 0.8) {
            var r = el.getBoundingClientRect();
            if (r.bottom >= window.innerHeight - 24 && r.height < window.innerHeight / 3) return Math.min(top, r.top);
          }
          el = el.parentElement;
        }
      }
      return top;
    }
    function clampY(y) {
      var half = dock.offsetHeight / 2;
      var header = document.querySelector('header');
      var headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      var min = headerBottom + 8 + half;
      var max = bottomBarTop() - 8 - half;
      if (max < min) return min;
      return Math.max(min, Math.min(max, y));
    }
    function placeAt(y) { dock.style.top = clampY(y) + 'px'; }
    function savedY() {
      var v = null;
      try { v = parseFloat(localStorage.getItem(POS_KEY)); } catch (e) { v = null; }
      return v ? v * window.innerHeight : null;
    }
    function place() {
      if (!mq.matches) { dock.style.top = ''; return; }
      var y = savedY();
      placeAt(y != null ? y : window.innerHeight / 2);
    }
    var drag = null, justDragged = false;
    handle.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;
      drag = { startY: e.clientY, startCenter: dock.getBoundingClientRect().top + dock.offsetHeight / 2, moved: false };
      try { handle.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    handle.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dy = e.clientY - drag.startY;
      if (!drag.moved && Math.abs(dy) < 6) return;
      drag.moved = true;
      placeAt(drag.startCenter + dy);
    });
    function endDrag() {
      if (!drag) return;
      if (drag.moved) {
        justDragged = true;
        setTimeout(function () { justDragged = false; }, 0);
        var center = dock.getBoundingClientRect().top + dock.offsetHeight / 2;
        try { localStorage.setItem(POS_KEY, String(center / window.innerHeight)); } catch (err) { /* storage unavailable */ }
      }
      drag = null;
    }
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
    handle.addEventListener('click', function () {
      if (justDragged) return;
      var collapsed = dock.classList.toggle('is-collapsed');
      handle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      if (dock.style.top) placeAt(parseFloat(dock.style.top));
    });
    window.addEventListener('resize', place);
    if (mq.addEventListener) mq.addEventListener('change', place); else if (mq.addListener) mq.addListener(place);
    setTimeout(place, 0);
  }

  function bindQuickSidebar(root) {
    qsa('[data-quick-action]', root).forEach(function (btn) {
      on(btn, 'click', function () {
        var action = btn.getAttribute('data-quick-action');
        if (action === 'telegram') {
          window.open('https://t.me/win10096cs', '_blank', 'noopener,noreferrer');
        } else if (action === 'faq') {
          location.href = 'about.html?tab=faq';
        } else {
          openChatWidget();
        }
      });
    });
  }

  /* 右下角客服對話視窗:純前端模擬,無真實客服後端。開一次後只切換顯示/
     縮小,不重複建立節點。使用者送出訊息後,固定延遲顯示一則罐頭回覆,
     模擬「客服已收到、稍後回覆」的效果。 */
  var chatWidgetRoot = null;
  function scrollChatToBottom() {
    var body = chatWidgetRoot && chatWidgetRoot.querySelector('[data-chat-body]');
    if (body) body.scrollTop = body.scrollHeight;
  }
  function appendChatMsg(kind, text) {
    var body = chatWidgetRoot.querySelector('[data-chat-body]');
    var row = document.createElement('div');
    var isBot = kind === 'bot';
    row.className = 'flex items-end gap-2 max-w-[88%]' + (isBot ? '' : ' self-end flex-row-reverse');
    row.innerHTML = (isBot ? '<img src="' + IMG + 'index/img-logo.png" class="w-5.5 h-5.5 rounded-full bg-[#f5f5f7] object-contain p-0.5 shrink-0" alt="">' : '') +
      '<div class="px-3 py-2.25 rounded-[14px] text-[13px] leading-[1.5] ' + (isBot ? 'bg-[#f5f5f7] text-navy rounded-bl-[4px]' : 'bg-[image:var(--g-primary)] text-white rounded-br-[4px]') + '" data-chat-bubble></div>';
    row.querySelector('[data-chat-bubble]').textContent = text;
    body.appendChild(row);
    scrollChatToBottom();
  }
  function openChatWidget() {
    if (chatWidgetRoot) { chatWidgetRoot.classList.remove('is-minimized'); return; }
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed right-4.5 bottom-4.5 z-[1001] w-[320px] max-w-[calc(100vw-36px)] rounded-2xl bg-white text-navy shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col max-[520px]:right-2.5 max-[520px]:bottom-2.5 max-[520px]:w-[calc(100vw-20px)]" data-chat-widget>' +
      '<div class="flex items-center gap-2.5 p-3.5 pl-4 bg-[image:var(--g-primary)] text-white">' +
      '<img src="' + IMG + 'index/img-logo.png" class="w-8 h-8 rounded-full bg-white object-contain p-0.75 shrink-0" alt="">' +
      '<div class="flex-1 min-w-0"><strong class="block text-[14px]">' + t('sidebar.liveChat') + '</strong>' +
      '<span class="flex items-center gap-1.25 text-[11.5px] opacity-90"><i class="w-1.5 h-1.5 rounded-full bg-[#3ddc84] inline-block"></i>' + t('sidebar.chatOnline') + '</span></div>' +
      '<button type="button" class="w-6.5 h-6.5 shrink-0 grid place-items-center rounded-full hover:!bg-white/22" data-chat-min aria-label="' + t('sidebar.chatMinimize') + '">–</button>' +
      '<button type="button" class="w-6.5 h-6.5 shrink-0 grid place-items-center rounded-full hover:!bg-white/22" data-chat-close aria-label="' + t('sidebar.chatClose') + '">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '</div>' +
      '<div class="p-3.5 max-h-[320px] overflow-y-auto flex flex-col gap-2.5 [.is-minimized_&]:hidden" data-chat-body></div>' +
      '<form class="flex items-center gap-2 py-2.5 px-3 border-t border-border [.is-minimized_&]:hidden" data-chat-form>' +
      '<input type="text" class="flex-1 min-w-0 border border-border rounded-full px-3.5 py-2 !text-[13px] bg-[#f5f5f7] text-navy" data-chat-input placeholder="' + t('sidebar.chatPlaceholder') + '" autocomplete="off">' +
      '<button type="submit" class="w-8.5 h-8.5 shrink-0 rounded-full grid place-items-center !bg-[image:var(--g-primary)] !text-white" aria-label="' + t('sidebar.chatSend') + '"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 9-18 9 4-9Z"/></svg></button>' +
      '</form></div>';
    chatWidgetRoot = wrap.firstElementChild;
    document.body.appendChild(chatWidgetRoot);
    appendChatMsg('bot', t('sidebar.chatGreeting'));
    on(chatWidgetRoot.querySelector('[data-chat-close]'), 'click', function () { chatWidgetRoot.remove(); chatWidgetRoot = null; });
    on(chatWidgetRoot.querySelector('[data-chat-min]'), 'click', function () { chatWidgetRoot.classList.toggle('is-minimized'); });
    on(chatWidgetRoot.querySelector('[data-chat-form]'), 'submit', function (e) {
      e.preventDefault();
      var input = chatWidgetRoot.querySelector('[data-chat-input]');
      var text = input.value.trim();
      if (!text) return;
      appendChatMsg('user', text);
      input.value = '';
      setTimeout(function () {
        if (chatWidgetRoot) appendChatMsg('bot', t('sidebar.chatAutoReply'));
      }, 700);
    });
  }

  /* 點擊客服 icon 彈出的選單(液晶客服/Telegram 推播頻道二選一),取代原本
     的 window.alert 佔位提示 */
  var csModalRoot = null;
  function ensureCsModalRoot() {
    if (csModalRoot) return csModalRoot;
    csModalRoot = document.createElement('div');
    document.body.appendChild(csModalRoot);
    return csModalRoot;
  }
  function showCustomerServiceModal() {
    var root = ensureCsModalRoot();
    root.innerHTML =
      '<div class="fixed inset-0 z-[1000] flex items-center justify-center bg-[rgba(40,38,46,0.8)] p-4" data-cs-backdrop>' +
      '<div class="relative w-full max-w-[360px] rounded-2xl bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] p-4 flex flex-col gap-3">' +
      '<button type="button" class="absolute -top-4 -right-4 w-8 h-8 rounded-full !bg-white !border !border-pink flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)]" data-cs-close><img src="' + icon('sidebar-close.svg') + '" alt="close" class="w-3.5 h-3.5"></button>' +
      '<h3 class="m-0 pb-3 border-b border-border text-navy text-[18px] font-bold text-center">' + t('sidebar.selectCustomerService') + '</h3>' +
      '<button type="button" class="flex items-center gap-2.5 h-12 rounded-full !px-4 !bg-[image:var(--g-action)] !text-navy !text-[15px] !font-bold text-left" data-cs-action="liveChat"><img src="' + icon('sidebar-service.svg') + '" alt="" class="w-5 h-5">' + t('sidebar.liveChatCenter') + '</button>' +
      '<button type="button" class="flex items-center gap-2.5 h-12 rounded-full !px-4 !bg-[image:var(--g-action)] !text-navy !text-[15px] !font-bold text-left" data-cs-action="telegram"><img src="' + icon('sidebar-telegram.svg') + '" alt="" class="w-5 h-5">' + t('sidebar.promoAnnouncementRoom') + '</button>' +
      '</div></div>';
    function close() { root.innerHTML = ''; }
    on(qs('[data-cs-close]', root), 'click', close);
    on(qs('[data-cs-backdrop]', root), 'click', function (e) { if (e.target === e.currentTarget) close(); });
    on(qs('[data-cs-action="liveChat"]', root), 'click', function () {
      close();
      showAlert({ type: 'confirmation', confirmText: t('common.gotIt'), message: t('common.previewNotImplemented') });
    });
    on(qs('[data-cs-action="telegram"]', root), 'click', function () {
      window.open('https://t.me/win10096cs', '_blank', 'noopener,noreferrer');
      close();
    });
  }

  /* [data-nav-href] 出現在 header 導覽/手機選單/底部導覽三處,只在這裡綁一次;
     bindHeader() 只負責 header 自己專屬的 chrome(選單開關/語言/登入登出)。 */
  function bindNavLinks(root) {
    qsa('[data-nav-href]', root).forEach(function (el) {
      if (el.__navBound) return;
      el.__navBound = true;
      on(el, 'click', function () { location.href = el.getAttribute('data-nav-href'); });
    });
    syncActiveNav(root);
  }

  /* ================================================================
   * 會員中心殼 — UserNavbar.vue(手機標題列)/ UserSidebar.vue
   * ================================================================ */
  var USER_CENTER_TITLES = {
    'check-in': 'nav.Check-in',
    'card-pack': 'nav.CardPack',
    'sweet-kingdom': 'nav.SweetKingdom',
    'summit-limit': 'nav.SummitLimit',
    'meow-palm': 'nav.MeowPalm',
    'porter': 'nav.Porter',
    'christmas-star': 'nav.ChristmasStar',
    'blind-box': 'nav.BlindBox',
    'survival-spin': 'nav.SurvivalSpin',
    'lucky-wheel': 'nav.LuckyWheel',
    referral: 'nav.Referral',
    account: 'userCenter.sidebar.accountOverview',
    deposit: 'userCenter.deposit',
    withdrawal: 'userCenter.withdrawal',
    'deposit-record': 'userCenter.sidebar.depositRecord',
    'withdrawal-record': 'userCenter.sidebar.withdrawalRecord',
    'mall-record': 'nav.MallRecord',
    'withdrawal-detail': 'userCenter.sidebar.withdrawalDetail',
    'betting-record': 'userCenter.sidebar.bettingRecord',
    'profit-loss': 'userCenter.sidebar.profitAndLoss',
    'account-record': 'userCenter.sidebar.accountRecord',
    'banking-details': 'userCenter.bankingDetails',
    'personal-info': 'userCenter.sidebar.personalInfo',
    security: 'userCenter.sidebar.securityCenter',
  };

  function userNavbarHtml() {
    var titleKey = USER_CENTER_TITLES[pageName()] || '';
    return (
      '<header class="sticky top-0 w-full h-8 z-50 bg-white flex items-center justify-between px-4 xl:hidden">' +
      /* 會員中心頁面手機版不顯示全站 .site-header,這裡補一個回首頁的
         入口,避免使用者在這幾頁的手機版無路可回大廳 */
      '<a href="index.html" class="w-8 h-8 flex items-center justify-center" aria-label="Home">' +
      '<svg viewBox="0 0 24 24" class="w-5.5 h-5.5 text-navy"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 11 12 4l9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8Z"></path></svg></a>' +
      '<h1 class="text-navy text-[20px] text-center flex-1" data-i18n="' + titleKey + '">' + t(titleKey) + '</h1>' +
      '<button type="button" class="w-8 h-8 flex items-center justify-center" data-toggle-user-sidebar aria-label="Toggle menu">' +
      '<svg viewBox="0 0 24 24" class="w-6 h-6 text-navy"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
      '<line x1="5" y1="6" x2="19" y2="6"></line><line x1="5" y1="12" x2="19" y2="12"></line><line x1="5" y1="18" x2="19" y2="18"></line>' +
      '</g></svg></button>' +
      '</header>'
    );
  }

  function userSidebarNavItemHtml(item) {
    var isActive = !!item.url && sidebarActivePage() === item.url.replace(/\.html$/, '');
    var itemIcon = item.mask || icon(item.iconPath || ('usercenter/' + item.icon));
    return (
      '<li class="px-6 mb-4 xl:px-8 xl:pl-8 xl:pr-7.5">' +
      '<button type="button" class="group/usn w-full h-9 flex items-center gap-2 !py-0 !px-2 rounded-card border-b border-white/15 !text-navy xl:gap-1 xl:!text-white [&:hover:not(.is-active)]:xl:!bg-pink-hover [&:hover:not(.is-active)]:xl:!border-transparent [&.is-active]:xl:!bg-[image:var(--g-primary)] [&.is-active]:xl:!border-transparent' + (isActive ? ' is-active' : '') + '" data-usc-item="' + item.id + '"' +
      (item.url ? ' data-nav-href="' + item.url + '"' : ' data-open-cs') + '>' +
      '<span class="w-6 h-6 shrink-0 bg-[image:var(--g-primary)] [mask-repeat:no-repeat] [mask-position:center] [mask-size:contain] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] [-webkit-mask-size:contain] xl:group-[:hover:not(.is-active)]/usn:!bg-none xl:group-[:hover:not(.is-active)]/usn:!bg-white xl:group-[.is-active]/usn:!bg-none xl:group-[.is-active]/usn:!bg-navy" style="-webkit-mask-image:url(' + itemIcon + ');mask-image:url(' + itemIcon + ')"></span>' +
      '<span class="flex-1 bg-[#f4f4f4] rounded-card py-2 px-2 text-left font-semibold xl:bg-transparent xl:p-0 xl:group-[:hover:not(.is-active)]/usn:!text-white xl:group-[:hover:not(.is-active)]/usn:!bg-transparent xl:group-[.is-active]/usn:!bg-transparent xl:group-[.is-active]/usn:!text-navy" data-i18n="' + item.tKey + '">' + t(item.tKey) + '</span>' +
      '</button></li>'
    );
  }

  /* 桌機版 sidebar 頂部的 Deposit/Withdrawal 分頁指示器(pill,依目前頁面
     反白),手機版另有底部深色按鈕(.user-sidebar-mobile-actions)取代它,
     兩者分屬不同斷點,不是互斥的替代品 */
  function userSidebarToggleBtnHtml(url, tKey) {
    var isActive = pageName() === url.replace(/\.html$/, '');
    var base = 'flex-1 min-w-0 text-center !font-bold !text-[14px] !py-2 !px-1.5 rounded-card';
    return isActive
      ? '<button type="button" class="' + base + ' !bg-[image:var(--g-primary)] !text-navy" data-nav-href="' + url + '">' +
        '<span data-i18n="' + tKey + '">' + t(tKey) + '</span></button>'
      : '<button type="button" class="' + base + ' border-gradient-pill" data-nav-href="' + url + '">' +
        '<span class="text-gradient" data-i18n="' + tKey + '">' + t(tKey) + '</span></button>';
  }

  function userSidebarActionBtnHtml(url, tKey) {
    return '<button type="button" class="flex-1 !bg-navy !text-white text-center !font-bold !py-2 !px-2 rounded-card" data-nav-href="' + url + '" data-i18n="' + tKey + '">' + t(tKey) + '</button>';
  }

  function userSidebarHtml() {
    var itemsHtml = (D.USER_SIDEBAR_GROUPS || []).map(function (g) {
      return '<li class="group/mg" data-member-group><button type="button" class="flex w-full items-center justify-between !px-6 !pt-1 !pb-3 xl:!px-8 !bg-transparent !border-0 !text-[12px] !font-bold uppercase tracking-wide !text-navy/50 xl:!text-white/60 cursor-pointer" data-member-group-toggle aria-expanded="true"><span data-i18n="' + g.tKey + '">' + t(g.tKey) + '</span><svg class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-[.is-collapsed]/mg:-rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>' +
        '<ul class="list-none m-0 p-0 group-[.is-collapsed]/mg:hidden">' + g.items.map(userSidebarNavItemHtml).join('') + '</ul></li>';
    }).join('');
    var toggles =
      '<div class="hidden gap-2 py-1.5 px-6 mb-4 xl:flex xl:gap-3 xl:py-0 xl:px-8">' +
      userSidebarToggleBtnHtml('deposit.html', 'userCenter.deposit') +
      userSidebarToggleBtnHtml('withdrawal.html', 'userCenter.withdrawal') +
      '</div>';
    var actions =
      '<div class="flex gap-2 px-6 pt-4 pb-4 xl:!hidden">' +
      userSidebarActionBtnHtml('deposit.html', 'userCenter.deposit') +
      userSidebarActionBtnHtml('withdrawal.html', 'userCenter.withdrawal') +
      '</div>';
    return (
      '<nav class="relative w-full bg-white xl:fixed xl:top-31 xl:bottom-0 xl:left-0 xl:w-65 xl:bg-navy xl:py-4.5 xl:overflow-y-auto">' +
      '<div class="hidden fixed inset-0 top-8 z-10 bg-transparent [&.is-open]:block xl:!hidden" data-usc-overlay></div>' +
      '<ul class="hidden list-none m-0 p-0 [&.is-open]:block [&.is-open]:fixed [&.is-open]:top-8 [&.is-open]:bottom-0 [&.is-open]:right-0 [&.is-open]:w-full [&.is-open]:overflow-y-auto [&.is-open]:z-20 [&.is-open]:bg-white xl:!block xl:static xl:bg-transparent" data-usc-panel>' +
      toggles + actions + itemsHtml +
      '</ul>' +
      '</nav>'
    );
  }

  function bindUserSidebar(root) {
    if (!document.__memberGroupToggleBound) {
      document.__memberGroupToggleBound = true;
      document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('[data-member-group-toggle]');
        if (!btn) return;
        var collapsed = btn.closest('[data-member-group]').classList.toggle('is-collapsed');
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }
    var panel = qs('[data-usc-panel]', root);
    var overlay = qs('[data-usc-overlay]', root);
    var toggleBtn = qs('[data-toggle-user-sidebar]', root);
    /* account.html 是唯一同時保留 .mobile-bottom-nav 又有 .user-sidebar
       的會員中心頁面(其餘子頁 bottom-nav 直接不掛載),兩者手機版都是
       position:fixed 且 z-index 相同,side 展開時會疊在一起把底部導覽
       壓爛,所以側欄展開時額外隱藏 bottom-nav,收合時再還原 */
    function close() {
      if (panel) panel.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
      document.body.classList.remove('usc-sidebar-open');
    }
    on(toggleBtn, 'click', function () {
      if (panel) panel.classList.toggle('is-open');
      if (overlay) overlay.classList.toggle('is-open');
      document.body.classList.toggle('usc-sidebar-open', panel && panel.classList.contains('is-open'));
    });
    on(overlay, 'click', close);
    qsa('[data-open-cs]', root).forEach(function (el) {
      on(el, 'click', function () { close(); showCustomerServiceModal(); });
    });
    qsa('[data-usc-item]', root).forEach(function (el) {
      on(el, 'click', close);
    });
  }

  /* ================================================================
   * 全站彈窗(components/AlertModal.vue)——success/error/confirmation 共用
   * ================================================================ */
  var alertRoot = null;
  function ensureAlertRoot() {
    if (alertRoot) return alertRoot;
    alertRoot = document.createElement('div');
    document.body.appendChild(alertRoot);
    return alertRoot;
  }
  /**
   * opts: { type: 'success'|'error'|'confirmation', message, title, confirmText, redirectUrl, onConfirm }
   */
  function showAlert(opts) {
    var root = ensureAlertRoot();
    var type = opts.type || 'success';
    var iconName = type === 'error' ? 'error.svg' : type === 'confirmation' ? 'confirmation.svg' : 'success.svg';
    var title = opts.title || t(type === 'error' ? 'common.warning' : type === 'confirmation' ? 'common.confirmation' : 'common.success');
    var confirmText = opts.confirmText || (type === 'confirmation' ? t('common.submit') : t('common.gotIt'));
    root.innerHTML =
      '<div class="fixed inset-0 z-[1000] flex items-center justify-center bg-[rgba(40,38,46,0.8)] p-4"><div class="relative w-full max-w-[360px] rounded-[28px] bg-[#3a3a3a] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border-[3px] border-transparent [background-image:linear-gradient(#3a3a3a,#3a3a3a),var(--g-primary)] [background-origin:border-box] [background-clip:padding-box,border-box]">' +
      '<div class="flex flex-col items-center gap-3 pt-6 px-6 pb-4">' +
      '<img src="' + icon(iconName) + '" alt="' + type + '" class="w-20 h-20">' +
      '<h3 class="text-white text-[20px] font-bold text-center m-0">' + title + '</h3>' +
      '<p class="text-white/50 text-[16px] text-center m-0">' + (opts.message || '') + '</p>' +
      '</div>' +
      '<div class="pt-0 px-6 pb-5">' +
      '<button type="button" class="w-full h-10 rounded-full !bg-[image:var(--g-primary)] !text-[rgba(6,12,52,0.8)] !text-[18px] !font-bold" data-alert-confirm>' + confirmText + '</button>' +
      (opts.cancellable && type !== 'success' ? '<button type="button" class="mt-2 w-full h-10 rounded-lg !text-white/60 !font-semibold" data-alert-cancel>' + t('common.cancel') + '</button>' : '') +
      '</div></div></div>';
    on(qs('[data-alert-confirm]', root), 'click', function () {
      root.innerHTML = '';
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
      if (opts.redirectUrl) location.href = opts.redirectUrl;
    });
    on(qs('[data-alert-cancel]', root), 'click', function () { root.innerHTML = ''; });
  }

  /* ================================================================
   * 登入/註冊彈窗(components/Login.vue)——login/register/forgotPassword/
   * resetPassword 四種模式共用同一個左圖右表單版型
   * ================================================================ */
  var authRoot = null;
  function ensureAuthRoot() {
    if (authRoot) return authRoot;
    authRoot = document.createElement('div');
    document.body.appendChild(authRoot);
    return authRoot;
  }
  /* main.css 的 input{font:inherit} 是全站通用重置，unlayered stylesheet
     優先權高於 utilities layer，只有 font 相關屬性（含 font-size/line-height）
     受影響，需要 ! 蓋過去；background/border/padding/color 不受這條
     影響，不用加 !（跟 <button> 的通用重置範圍不一樣，見 header 那次
     commit 記錄的 button 版本）。 */
  var AUTH_LABEL_CLS = 'block text-white font-bold text-[14px] mb-1.5';
  var AUTH_INPUT_CLS = 'w-full h-10.5 rounded-lg border border-white/15 bg-[#1e2450] text-white px-3.5 !text-[14px] placeholder:text-white/40';
  var AUTH_PW_INPUT_CLS = 'w-full h-10.5 rounded-lg border border-white/15 bg-[#1e2450] text-white pl-3.5 pr-10.5 !text-[14px] placeholder:text-white/40';
  function authPwToggleHtml() {
    return '<button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5" data-auth-pw-toggle><img src="' + icon('eye.svg') + '" alt="toggle" class="w-full h-full opacity-70"></button>';
  }
  var AUTH_FIELD = {
    username: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.username') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="username" placeholder="' + t('auth.usernamePlaceholder') + '">',
    password: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.password') + '</label><div class="relative"><input type="password" class="' + AUTH_PW_INPUT_CLS + '" data-auth-field="password" placeholder="' + t('auth.passwordPlaceholder') + '">' + authPwToggleHtml() + '</div>',
    confirmPassword: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.confirmPassword') + '</label><div class="relative"><input type="password" class="' + AUTH_PW_INPUT_CLS + '" data-auth-field="confirmPassword" placeholder="' + t('auth.passwordPlaceholder') + '">' + authPwToggleHtml() + '</div>',
    newPassword: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.newPassword') + '</label><div class="relative"><input type="password" class="' + AUTH_PW_INPUT_CLS + '" data-auth-field="newPassword" placeholder="' + t('auth.newPasswordPlaceholder') + '">' + authPwToggleHtml() + '</div>',
    confirmNewPassword: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.confirmPassword') + '</label><div class="relative"><input type="password" class="' + AUTH_PW_INPUT_CLS + '" data-auth-field="confirmNewPassword" placeholder="' + t('auth.newPasswordPlaceholder') + '">' + authPwToggleHtml() + '</div>',
    email: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.email') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="email" placeholder="' + t('auth.emailPlaceholder') + '">',
    realName: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.realName') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="realName" placeholder="' + t('auth.realNamePlaceholder') + '">',
    mobile: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.mobile') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="mobile" placeholder="' + t('auth.mobilePlaceholder') + '">',
    birthday: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.birthday') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="birthday" placeholder="' + t('auth.birthdayPlaceholder') + '">',
    invitationCode: '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.invitationCode') + '</label><input type="text" class="' + AUTH_INPUT_CLS + '" data-auth-field="invitationCode" placeholder="' + t('auth.invitationCodePlaceholder') + '">',
  };
  function authCaptchaField() {
    return (
      '<label class="' + AUTH_LABEL_CLS + '">' + t('auth.captcha') + '</label>' +
      '<div class="flex items-center gap-2.5"><input type="text" class="' + AUTH_INPUT_CLS + ' flex-1" data-auth-field="captcha" placeholder="' + t('auth.captchaPlaceholder') + '">' +
      '<span class="shrink-0 w-21 h-10.5 rounded-lg bg-white text-navy font-bold italic tracking-[2px] flex items-center justify-center" data-auth-captcha-code></span></div>'
    );
  }
  function randomCaptcha() {
    var s = '';
    for (var i = 0; i < 5; i++) s += Math.floor(Math.random() * 10);
    return s;
  }
  var AUTH_TITLE_CLS = 'text-gradient text-center text-[22px] font-extrabold m-0 mb-1 pb-4 border-b-2 border-transparent [border-image:var(--g-primary)] [border-image-slice:1] md:text-left md:border-0 md:pb-0';
  /* .auth-btn 原本靠 line-height:44px 讓文字垂直置中(沒有另外設 padding),
     <button> 的 unlayered 重置是 font:inherit 完整簡寫,line-height 也包含
     在內,要用 ! 蓋過去,跟 font-size/font-weight 同一組。 */
  var AUTH_BTN_CLS = 'block w-full h-11 rounded-lg mt-4 text-center !leading-11 !font-bold !text-[15px]';
  var AUTH_BTN_OUTLINE_CLS = AUTH_BTN_CLS + ' !bg-transparent !border !border-pink !text-pink';
  var AUTH_BTN_FILL_CLS = AUTH_BTN_CLS + ' !bg-[image:var(--g-primary)] !text-navy';
  var AUTH_CHECKBOX_ROW_CLS = 'flex items-center gap-2 mt-4 text-white text-[13px] font-semibold';
  /* main.css 的 a{color:inherit;text-decoration:none} 也是 unlayered 全站
     重置,套用在真的有文字顏色/底線的 <a> 上時一樣要用 ! 蓋過去。 */
  var AUTH_FORGOT_LINK_CLS = 'block text-right mt-4 !text-white text-[13px] !underline cursor-pointer';
  function authModalBody(mode) {
    if (mode === 'register') {
      return (
        '<h2 class="' + AUTH_TITLE_CLS + '">' + t('auth.register') + '</h2>' +
        '<div class="mt-4">' + AUTH_FIELD.username + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.password + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.confirmPassword + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.email + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.realName + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.mobile + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.birthday + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.invitationCode + '</div>' +
        '<div class="mt-4">' + authCaptchaField() + '</div>' +
        '<label class="' + AUTH_CHECKBOX_ROW_CLS + '"><input type="checkbox" class="w-4.5 h-4.5 accent-pink" data-auth-field="agree"><span>' + t('auth.agreeTerms') + '</span></label>' +
        '<button type="button" class="' + AUTH_BTN_OUTLINE_CLS + '" data-auth-submit>' + t('common.submit') + '</button>' +
        '<button type="button" class="' + AUTH_BTN_FILL_CLS + '" data-auth-switch="login">' + t('auth.login') + '</button>'
      );
    }
    if (mode === 'forgotPassword') {
      return (
        '<h2 class="' + AUTH_TITLE_CLS + '">' + t('auth.forgotPassword') + '</h2>' +
        '<div class="mt-4">' + AUTH_FIELD.username + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.email + '</div>' +
        '<button type="button" class="' + AUTH_BTN_OUTLINE_CLS + '" data-auth-submit>' + t('common.submit') + '</button>'
      );
    }
    if (mode === 'resetPassword') {
      return (
        '<h2 class="' + AUTH_TITLE_CLS + '">' + t('auth.resetPassword') + '</h2>' +
        '<div class="mt-4">' + AUTH_FIELD.username + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.newPassword + '</div>' +
        '<div class="mt-4">' + AUTH_FIELD.confirmNewPassword + '</div>' +
        '<button type="button" class="' + AUTH_BTN_OUTLINE_CLS + '" data-auth-submit>' + t('common.submit') + '</button>'
      );
    }
    /* login(預設) */
    return (
      '<h2 class="' + AUTH_TITLE_CLS + '">' + t('auth.login') + '</h2>' +
      '<div class="mt-4">' + AUTH_FIELD.username + '</div>' +
      '<div class="mt-4">' + AUTH_FIELD.password + '</div>' +
      '<label class="' + AUTH_CHECKBOX_ROW_CLS + '"><input type="checkbox" class="w-4.5 h-4.5 accent-pink" data-auth-field="remember"><span>' + t('auth.remember') + '</span></label>' +
      '<button type="button" class="' + AUTH_BTN_OUTLINE_CLS + '" data-auth-submit>' + t('auth.login') + '</button>' +
      '<button type="button" class="' + AUTH_BTN_FILL_CLS + '" data-auth-switch="register">' + t('auth.register') + '</button>' +
      '<button type="button" class="' + AUTH_BTN_FILL_CLS + '" data-auth-promo-channel>' + t('auth.promotionChannel') + '</button>' +
      '<a class="' + AUTH_FORGOT_LINK_CLS + '" data-auth-switch="forgotPassword">' + t('auth.forgotPassword') + '?</a>'
    );
  }
  var AUTH_BACKDROP_CLS = 'fixed inset-0 z-[300] bg-black/70 flex items-center justify-center p-5 overflow-y-auto';
  var AUTH_MODAL_CLS = 'relative w-full max-w-[360px] max-h-[calc(100vh-40px)] overflow-y-auto bg-navy rounded-[20px] pt-8 px-5 pb-6 md:max-w-[700px] md:h-[600px] md:p-0 md:flex md:rounded-3xl md:overflow-hidden';
  function showAuthModal(mode) {
    var root = ensureAuthRoot();
    root.innerHTML =
      '<div class="' + AUTH_BACKDROP_CLS + '" data-auth-backdrop><div class="' + AUTH_MODAL_CLS + '">' +
      '<button type="button" class="absolute right-4 top-4 z-[2] w-5 h-5" data-auth-close><img src="' + icon('close.svg') + '" alt="close" class="w-full h-full brightness-0 invert md:filter-none"></button>' +
      '<div class="hidden md:block md:shrink-0 md:w-[46%]"><img src="' + IMG + 'index/login.webp" alt="win10096" class="w-full h-full object-cover"></div>' +
      '<div class="flex flex-col md:flex-1 md:pt-10 md:px-9 md:pb-8 md:overflow-y-auto md:h-full">' + authModalBody(mode) + '</div>' +
      '</div></div>';
    var captchaEl = qs('[data-auth-captcha-code]', root);
    if (captchaEl) captchaEl.textContent = randomCaptcha();
    on(qs('[data-auth-close]', root), 'click', function () { root.innerHTML = ''; });
    on(qs('[data-auth-backdrop]', root), 'click', function (e) { if (e.target === e.currentTarget) root.innerHTML = ''; });
    qsa('[data-auth-switch]', root).forEach(function (el) {
      on(el, 'click', function () { showAuthModal(el.getAttribute('data-auth-switch')); });
    });
    qsa('[data-auth-pw-toggle]', root).forEach(function (btn) {
      on(btn, 'click', function () {
        var input = btn.previousElementSibling;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.querySelector('img').src = show ? icon('eye-show.svg') : icon('eye.svg');
      });
    });
    on(qs('[data-auth-promo-channel]', root), 'click', function () {
      window.open('https://t.me/win10096cs', '_blank', 'noopener,noreferrer');
    });
    on(qs('[data-auth-submit]', root), 'click', function () {
      if (mode === 'forgotPassword') {
        root.innerHTML =
          '<div class="' + AUTH_BACKDROP_CLS + '" data-auth-backdrop><div class="' + AUTH_MODAL_CLS + '">' +
          '<button type="button" class="absolute right-4 top-4 z-[2] w-5 h-5" data-auth-close><img src="' + icon('close.svg') + '" alt="close" class="w-full h-full brightness-0 invert md:filter-none"></button>' +
          '<div class="hidden md:block md:shrink-0 md:w-[46%]"><img src="' + IMG + 'index/login.webp" alt="win10096" class="w-full h-full object-cover"></div>' +
          '<div class="flex flex-col md:flex-1 md:pt-10 md:px-9 md:pb-8 md:overflow-y-auto md:h-full">' +
          '<h2 class="' + AUTH_TITLE_CLS + '">' + t('auth.forgotPassword') + '</h2>' +
          '<p class="text-white text-[14px] text-center my-5">' + t('auth.forgotPasswordSent') + '</p>' +
          '<button type="button" class="' + AUTH_BTN_OUTLINE_CLS + '" data-auth-close>' + t('common.done') + '</button>' +
          '</div></div></div>';
        on(qs('[data-auth-close]', root), 'click', function () { root.innerHTML = ''; });
        return;
      }
      root.innerHTML = '';
      if (mode === 'login' || mode === 'register') {
        setLoggedIn(true);
        window.WIN15.showAlert({
          type: 'success',
          message: t(mode === 'login' ? 'auth.loginSuccess' : 'auth.registerSuccess'),
          onConfirm: function () { location.reload(); },
        });
        return;
      }
      window.WIN15.showAlert({ type: 'success', message: t('common.profileUpdateSuccess') });
    });
  }

  /* ================================================================
   * Chrome 掛載
   * ================================================================ */
  function mountChrome() {
    var headerMount = qs('[data-mount="header"]');
    var footerMount = qs('[data-mount="footer"]');
    var bottomNavMount = qs('[data-mount="bottom-nav"]');
    var quickSidebarMount = qs('[data-mount="quick-sidebar"]');
    var userNavbarMount = qs('[data-mount="user-navbar"]');
    var userSidebarMount = qs('[data-mount="user-sidebar"]');

    /* 會員中心頁面手機版改用 .user-navbar 當頂部列,靠這個 class 讓
       CSS 隱藏重複的 .site-header-mobile(見 main.css) */
    if (isUserCenterPage()) document.body.classList.add('is-usercenter');

    if (headerMount) { headerMount.outerHTML = headerHtml(); bindHeader(document); }
    /* 對照真實網站截圖:會員中心頁面不顯示頁尾(合作夥伴/免責聲明/版權),
       只有一般前台頁面才掛載;會員中心側欄比主內容區高時,頁尾殘留會跟
       側欄下半段重疊 */
    if (footerMount) {
      if (isUserCenterPage()) {
        footerMount.remove();
      } else {
        footerMount.outerHTML = footerHtml();
        bindNavLinks(document);
      }
    }
    /* 對照 BottomNavbar.vue syncActiveByRoute():showBottomNavbar = !path.startsWith('/usercenter/'),
       只有帳戶總覽(/usercenter 本身)例外仍顯示,其餘會員中心子頁一律不掛載 */
    if (bottomNavMount) {
      if (isUserCenterPage() && pageName() !== 'account') {
        bottomNavMount.remove();
      } else {
        bottomNavMount.outerHTML = bottomNavHtml();
        bindNavLinks(document);
      }
    }
    /* 對照真實網站截圖:只有儲值/提款這兩個交易頁面不顯示右下角浮動客服
       快速選單,其餘會員中心頁面(帳戶總覽/個人資料等)仍會掛載 */
    if (quickSidebarMount) {
      if (HIDE_QUICK_SIDEBAR_PAGES.indexOf(pageName()) !== -1) {
        quickSidebarMount.remove();
      } else {
        quickSidebarMount.outerHTML = quickSidebarHtml();
        bindQuickSidebar(document);
        initQuickRailDock();
      }
    }
    if (userNavbarMount) userNavbarMount.outerHTML = userNavbarHtml();
    if (userSidebarMount) { userSidebarMount.outerHTML = userSidebarHtml(); bindNavLinks(document); }
    if (userNavbarMount || userSidebarMount) bindUserSidebar(document);
    bindLangSwitchers(document);
  }

  /* 紀錄頁「自動刷新倒數」共用元件(withdrawalRecord/depositRecord/withdrawalDetail
     皆為同一個 .record-refresh 標記):倒數歸零自動刷新並重置為 30 秒,點擊圖示
     則立即刷新並重置倒數,避免每頁各自重寫一份計時器 */
  function initAutoRefresh(onRefresh) {
    var el = qs('[data-record-refresh]') || qs('.record-refresh');
    if (!el) return;
    var secondsEl = qs('strong', el);
    var seconds = 30;
    function reset() {
      seconds = 30;
      secondsEl.textContent = seconds;
    }
    setInterval(function () {
      seconds -= 1;
      if (seconds <= 0) {
        seconds = 30;
        onRefresh();
      }
      secondsEl.textContent = seconds;
    }, 1000);
    on(qs('[data-refresh-btn]', el), 'click', function () {
      reset();
      onRefresh();
    });
  }

  /* 日期範圍選擇器(對照 components/DateRangePicker.vue:PrimeVue DatePicker
     selectionMode="range" + showButtonBar 快速鍵,桌機雙月曆/手機單月曆,
     不可選未來日期)。btn 為 .record-date-btn 元素,onApply(startDate,endDate)
     於按下確認時呼叫。 */
  function initDateRangePicker(btn, onApply) {
    if (!btn) return;
    var WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    function fmt(d) {
      function pad(n) { return String(n).padStart(2, '0'); }
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }
    function sameDay(a, b) { return a && b && fmt(a) === fmt(b); }
    function parseBtnRange() {
      var m = (btn.textContent || '').trim().match(/(\d{4}-\d{2}-\d{2})\s*~\s*(\d{4}-\d{2}-\d{2})/);
      if (!m) return null;
      return [new Date(m[1]), new Date(m[2])];
    }
    function isoWeekStart(d) {
      var x = new Date(d);
      x.setHours(0, 0, 0, 0);
      var day = x.getDay() || 7;
      x.setDate(x.getDate() - (day - 1));
      return x;
    }

    var initial = parseBtnRange();
    var pendingStart = initial ? initial[0] : null;
    var pendingEnd = initial ? initial[1] : null;
    var viewYear = (pendingStart || today).getFullYear();
    var viewMonth = (pendingStart || today).getMonth();

    var panel = document.createElement('div');
    panel.className = 'fixed z-[260] w-[min(320px,calc(100vw-24px))] bg-white rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.25)] p-3 md:w-[552px]';
    panel.hidden = true;
    panel.innerHTML =
      '<div class="flex gap-4"><div class="flex-1 min-w-0" data-dr-grid="0"></div><div class="flex-1 min-w-0 hidden md:block" data-dr-grid="1"></div></div>' +
      '<div class="flex flex-wrap gap-2 pt-3 mt-3 border-t border-border">' +
      '<button type="button" class="!py-1.5 !px-2.5 rounded-lg !border !border-border !text-navy !text-[12px]" data-dr-quick="today">' + t('common.dateRange.today') + '</button>' +
      '<button type="button" class="!py-1.5 !px-2.5 rounded-lg !border !border-border !text-navy !text-[12px]" data-dr-quick="yesterday">' + t('common.dateRange.yesterday') + '</button>' +
      '<button type="button" class="!py-1.5 !px-2.5 rounded-lg !border !border-border !text-navy !text-[12px]" data-dr-quick="thisWeek">' + t('common.dateRange.thisWeek') + '</button>' +
      '<button type="button" class="!py-1.5 !px-2.5 rounded-lg !border !border-border !text-navy !text-[12px]" data-dr-quick="lastWeek">' + t('common.dateRange.lastWeek') + '</button>' +
      '<button type="button" class="!py-1.5 !px-2.5 rounded-lg !border !border-border !text-navy !text-[12px]" data-dr-quick="lastMonth">' + t('common.dateRange.lastMonth') + '</button>' +
      '</div>' +
      '<div class="flex justify-end gap-2 mt-3 pt-3 border-t border-border">' +
      '<button type="button" class="h-8.5 rounded-lg !px-4 !font-bold !text-[13px] !text-navy !border !border-border" data-dr-clear>' + t('common.reset') + '</button>' +
      '<button type="button" class="h-8.5 rounded-lg !px-4 !font-bold !text-[13px] !bg-[image:var(--g-primary)] !text-navy" data-dr-apply>' + t('common.confirm') + '</button>' +
      '</div>';
    document.body.appendChild(panel);

    function monthCaption(y, m) { return y + '.' + String(m + 1).padStart(2, '0'); }

    function buildGrid(y, m) {
      var first = new Date(y, m, 1);
      var startOffset = (first.getDay() || 7) - 1; /* 週一為第一天 */
      var gridStart = new Date(y, m, 1 - startOffset);
      var cells = [];
      for (var i = 0; i < 42; i++) {
        var d = new Date(gridStart);
        d.setDate(gridStart.getDate() + i);
        cells.push(d);
      }
      return cells;
    }

    /* 導覽箭頭對照真實雙月曆呈現方式,附著在各自月曆頭部(左月曆左上/右
       月曆右上),而非合併成單一橫列;gridIndex 0 額外補一顆手機專用的
       「下一月」箭頭(桌機隱藏),讓手機只顯示一個月曆時仍能雙向翻頁 */
    function renderGrid(gridEl, y, m, gridIndex) {
      var cells = buildGrid(y, m);
      var navCls = 'w-7 h-7 rounded-lg !text-navy !font-bold shrink-0 hover:!bg-[#f2f2f2]';
      var titleCls = 'flex-1 text-center text-navy font-bold text-[13px]';
      var head = gridIndex === 0
        ? '<button type="button" class="' + navCls + '" data-dr-prev>‹</button><span class="' + titleCls + '">' + monthCaption(y, m) + '</span><button type="button" class="' + navCls + ' visible md:invisible" data-dr-next>›</button>'
        : '<span class="' + titleCls + '">' + monthCaption(y, m) + '</span><button type="button" class="' + navCls + '" data-dr-next>›</button>';
      var html = '<div class="flex items-center justify-between mb-1.5">' + head + '</div>' +
        '<div class="grid grid-cols-7 gap-0.5">' + WEEKDAYS.map(function (w) { return '<span class="text-center text-[#9ca3af] text-[11px] py-1">' + w + '</span>'; }).join('') + '</div>' +
        '<div class="grid grid-cols-7 gap-0.5">' + cells.map(function (d) {
          var isCurrentMonth = d.getMonth() === m;
          var isDisabled = d.getTime() > today.getTime();
          var isRangeEdge = (pendingStart && sameDay(d, pendingStart)) || (pendingEnd && sameDay(d, pendingEnd));
          var isInRange = pendingStart && pendingEnd && d.getTime() > pendingStart.getTime() && d.getTime() < pendingEnd.getTime();
          var stateCls;
          if (isRangeEdge) {
            stateCls = '!bg-navy !text-white !font-bold';
          } else if (isInRange) {
            stateCls = '!bg-[#e7e7e7] !text-[#334155] !rounded-none';
          } else if (isDisabled) {
            stateCls = '!text-[#e5e7eb] !cursor-not-allowed';
          } else if (!isCurrentMonth) {
            stateCls = '!text-[#d1d5db] hover:!bg-[#f2f2f2]';
          } else {
            stateCls = '!text-navy hover:!bg-[#f2f2f2]';
          }
          var cls = 'aspect-square w-full rounded-lg !text-[12px] ' + stateCls;
          return '<button type="button" class="' + cls + '" data-dr-day="' + fmt(d) + '"' + (isDisabled ? ' disabled' : '') + '>' + d.getDate() + '</button>';
        }).join('') + '</div>';
      gridEl.innerHTML = html;
      qsa('[data-dr-day]:not([disabled])', gridEl).forEach(function (dayBtn) {
        on(dayBtn, 'click', function () {
          var d = new Date(dayBtn.getAttribute('data-dr-day'));
          if (!pendingStart || (pendingStart && pendingEnd)) {
            pendingStart = d;
            pendingEnd = null;
          } else if (d.getTime() < pendingStart.getTime()) {
            pendingEnd = pendingStart;
            pendingStart = d;
          } else {
            pendingEnd = d;
          }
          renderPanel();
        });
      });
      qsa('[data-dr-prev]', gridEl).forEach(function (btn) {
        on(btn, 'click', function () {
          viewMonth -= 1;
          if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
          renderPanel();
        });
      });
      qsa('[data-dr-next]', gridEl).forEach(function (btn) {
        on(btn, 'click', function () {
          viewMonth += 1;
          if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
          renderPanel();
        });
      });
    }

    function renderPanel() {
      renderGrid(qs('[data-dr-grid="0"]', panel), viewYear, viewMonth, 0);
      var nextY = viewMonth + 1 > 11 ? viewYear + 1 : viewYear;
      var nextM = viewMonth + 1 > 11 ? 0 : viewMonth + 1;
      renderGrid(qs('[data-dr-grid="1"]', panel), nextY, nextM, 1);
    }

    function setRange(start, end) {
      pendingStart = start;
      pendingEnd = end;
      viewYear = start.getFullYear();
      viewMonth = start.getMonth();
      renderPanel();
    }

    on(qs('[data-dr-quick="today"]', panel), 'click', function () { setRange(new Date(today), new Date(today)); });
    on(qs('[data-dr-quick="yesterday"]', panel), 'click', function () {
      var d = new Date(today); d.setDate(d.getDate() - 1);
      setRange(d, new Date(d));
    });
    on(qs('[data-dr-quick="thisWeek"]', panel), 'click', function () {
      var start = isoWeekStart(today);
      var end = new Date(start); end.setDate(end.getDate() + 6);
      setRange(start, end.getTime() > today.getTime() ? new Date(today) : end);
    });
    on(qs('[data-dr-quick="lastWeek"]', panel), 'click', function () {
      var thisStart = isoWeekStart(today);
      var start = new Date(thisStart); start.setDate(start.getDate() - 7);
      var end = new Date(start); end.setDate(end.getDate() + 6);
      setRange(start, end);
    });
    on(qs('[data-dr-quick="lastMonth"]', panel), 'click', function () {
      var firstThisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      var start = new Date(firstThisMonth.getFullYear(), firstThisMonth.getMonth() - 1, 1);
      var end = new Date(firstThisMonth.getFullYear(), firstThisMonth.getMonth(), 0);
      setRange(start, end);
    });
    on(qs('[data-dr-clear]', panel), 'click', function () {
      pendingStart = null;
      pendingEnd = null;
      renderPanel();
    });
    on(qs('[data-dr-apply]', panel), 'click', function () {
      if (pendingStart) {
        var end = pendingEnd || pendingStart;
        btn.textContent = fmt(pendingStart) + ' ~ ' + fmt(end);
        if (typeof onApply === 'function') onApply(pendingStart, end);
      }
      closePanel();
    });

    function positionPanel() {
      var r = btn.getBoundingClientRect();
      var panelWidth = panel.offsetWidth || 320;
      var left = Math.min(r.left, window.innerWidth - panelWidth - 12);
      panel.style.top = (r.bottom + 6) + 'px';
      panel.style.left = Math.max(12, left) + 'px';
    }
    function openPanel() {
      renderPanel();
      panel.hidden = false;
      positionPanel();
      document.addEventListener('click', onOutsideClick, true);
    }
    function closePanel() {
      panel.hidden = true;
      document.removeEventListener('click', onOutsideClick, true);
    }
    function onOutsideClick(e) {
      if (panel.contains(e.target) || btn.contains(e.target)) return;
      closePanel();
    }
    on(btn, 'click', function (e) {
      e.stopPropagation();
      if (panel.hidden) openPanel();
      else closePanel();
    });
    window.addEventListener('resize', function () { if (!panel.hidden) positionPanel(); }, { passive: true });
  }

  /* 廠商卡（素底、置中 logo、立即遊戲）：首頁真人／體育列與分類頁的廠商分頁共用 */
  var VENDOR_CARD_CLS = 'flex flex-col items-center justify-center rounded-2xl bg-navy-soft cursor-pointer ';
  function vendorCardHtml(v, layout) {
    return (
      '<div class="' + VENDOR_CARD_CLS + layout + '" data-vendor-card>' +
      '<div class="w-full h-12 flex items-center justify-center"><img class="!max-w-[70%] max-h-12 object-contain" src="' + (v.logoUrl || 'assets/images/index/mainGame/live/' + encodeURIComponent(v.logo)) + '" alt="' + v.vendor + '"></div>' +
      '<span class="py-2 px-3 rounded-[10px] bg-[image:var(--g-primary)] text-navy text-[12px] font-bold whitespace-nowrap md:px-6 md:text-[length:inherit]" data-i18n="hotGame.playNow">' + t('hotGame.playNow') + '</span>' +
      '</div>'
    );
  }
  /* 像 macOS Dock 一樣放大並讓位；view 是捲動容器，room 是卡片上方可用的空間 */
  function vendorDock(track, view, room) {
    if (window.CmsDock) window.CmsDock(track, { item: '[data-vendor-card]', view: view, room: room, peak: .15, part: 'img' });
  }

  window.WIN15 = {
    vendorCardHtml: vendorCardHtml,
    vendorDock: vendorDock,
    t: t,
    currentLocale: currentLocale,
    setLocale: setLocale,
    applyLocale: applyLocale,
    pageName: pageName,
    icon: icon,
    IMG: IMG,
    qs: qs,
    qsa: qsa,
    on: on,
    showAlert: showAlert,
    showAuthModal: showAuthModal,
    initAutoRefresh: initAutoRefresh,
    initDateRangePicker: initDateRangePicker,
  };

  /* ============================================================
   * 每日簽到（check-in.html）與推薦中心（referral.html）。
   * 簽到：月曆可切上／下個月，已簽到日期蓋章、未簽到留白；連續天數依前一天
   * 是否有簽到逐日累計，漏簽即從 Day 1 重算。簽到歷史為相對「今天」產生的
   * 示範資料；進入頁面即自動完成今日簽到並寫入 localStorage。
   * 推薦中心：推薦碼（4–12 位英數，寫入 localStorage）＋推薦連結（複製）＋
   * 推薦好友列表（示範資料；帳號中間以 *** 遮蔽，獎勵千分位）。
   * ========================================================== */
  var CR_CHECKIN_KEY = 'cms_v15tw_checkin_added';
  var CR_REFERRAL_KEY = 'cms_v15tw_referral_code';
  var CR_CHECKIN_MISSED = [9, 24, 31, 32, 33];
  var CR_CHECKIN_SPAN = 45;
  var CR_REFERRAL_DEFAULT = 'pro003';
  var CR_REFERRAL_BASE = 'https://www.100.gg/?partnercode=';
  var CR_REFERRAL_RE = /^[A-Za-z0-9]{4,12}$/;
  var CR_FRIENDS = [
    { reg: '2026-10-12 21:08', account: 'kimminjun88', login: '2026-10-15 22:41', done: true, reward: 10000 },
    { reg: '2026-10-09 14:32', account: 'luckystar07', login: '2026-10-14 09:15', done: true, reward: 25000 },
    { reg: '2026-10-05 18:47', account: 'parkjiho', login: '2026-10-05 19:02', done: false, reward: 0 },
    { reg: '2026-09-28 11:20', account: 'winnerlee', login: '2026-10-13 23:58', done: true, reward: 150000 },
    { reg: '2026-09-21 09:55', account: 'choiyuna22', login: '2026-09-22 10:31', done: false, reward: 0 },
    { reg: '2026-09-14 16:03', account: 'jackpotking', login: '2026-10-11 20:17', done: true, reward: 1250000 },
    { reg: '2026-09-02 13:44', account: 'hanseoyeon', login: '2026-09-02 13:50', done: false, reward: 0 }
  ];
  var CR_CLS = {
    stats: 'grid grid-cols-3 gap-3 max-md:grid-cols-1 max-md:gap-1.5',
    stat: 'rounded-[14px] bg-white py-4 px-5 max-md:flex max-md:items-center max-md:justify-between max-md:gap-3 max-md:py-2.5 max-md:px-3.5',
    statLabel: 'text-[13px] font-bold text-subtitle',
    statVal: 'mt-1 text-[22px] font-extrabold text-navy whitespace-nowrap [font-variant-numeric:tabular-nums] max-md:mt-0 max-md:text-[15px]',
    panel: 'rounded-[14px] bg-white p-4',
    panelTitle: 'm-0 mb-4 text-[18px] font-bold text-navy',
    sectionTitle: 'm-0 -mb-3 text-[18px] font-bold text-navy',
    calHead: 'flex items-center gap-2.5 mb-4 max-md:flex-wrap',
    calTitle: 'm-0 min-w-[150px] text-center text-[18px] font-bold text-navy max-md:flex-1 max-md:min-w-0',
    navBtn: 'w-9 h-9 grid place-items-center shrink-0 rounded-full !border !border-border !bg-white !text-navy cursor-pointer hover:!border-navy',
    calGrid: 'grid grid-cols-7 gap-2 max-xl:gap-1',
    wd: 'py-1 text-center text-[12px] font-bold text-subtitle',
    day: 'relative min-h-19 py-1.5 px-2 rounded-lg border bg-white max-xl:min-h-14 max-xl:py-0.75 max-xl:px-1 border-border',
    dayToday: 'relative min-h-19 py-1.5 px-2 rounded-lg border bg-white max-xl:min-h-14 max-xl:py-0.75 max-xl:px-1 border-pink',
    dayEmpty: 'min-h-19 max-xl:min-h-14',
    dayNum: 'text-[12px] font-bold text-navy [font-variant-numeric:tabular-nums] max-xl:text-[10.5px] max-xl:leading-[1.2]',
    stamp: 'absolute inset-x-0 top-5.5 bottom-1.5 flex flex-col items-center justify-center gap-0.75 text-pink max-xl:top-6 max-xl:bottom-1',
    stampRing: 'grid place-items-center w-8 h-8 rounded-full border-2 border-current bg-pink/10 -rotate-12 max-xl:w-5 max-xl:h-5 max-xl:border-[1.5px] max-xl:[&_svg]:w-3 max-xl:[&_svg]:h-3',
    stampText: 'text-[10px] font-bold max-xl:hidden',
    note: 'mt-3.5 mb-0 text-[12.5px] text-subtitle',
    tableWrap: 'overflow-x-auto',
    tableInner: '',
    table: 'w-full min-w-[700px] border-collapse bg-white rounded-[10px] overflow-hidden text-[13px] text-center',
    thead: '[&>tr]:bg-yellow [&>tr]:text-navy [&>tr]:font-bold',
    tbody: '[&>tr]:border-b [&>tr]:border-border [&>tr]:text-navy [&>tr:last-child]:border-b-0',
    th: 'py-3 px-2 whitespace-nowrap',
    thNum: 'py-3 px-2 whitespace-nowrap',
    td: 'py-3 px-2 whitespace-nowrap',
    tdNum: 'py-3 px-2 whitespace-nowrap',
    pillOk: 'font-bold text-[#1dbf73]',
    pillPend: 'font-bold text-[#d19200]',
    rfRowFirst: 'grid grid-cols-[140px_minmax(0,1fr)] items-center gap-x-4 max-md:grid-cols-1 max-md:gap-y-2 pb-3.5',
    rfRow: 'grid grid-cols-[140px_minmax(0,1fr)] items-center gap-x-4 max-md:grid-cols-1 max-md:gap-y-2 pt-3.5 border-t border-border-soft',
    rfLabel: 'text-[14px] font-bold text-navy',
    rfField: 'flex gap-2.5 min-w-0',
    input: 'flex-1 min-w-0 h-10 rounded-[10px] border border-subtitle px-4 text-navy outline-none focus:border-navy',
    saveBtn: 'flex-none min-w-24 h-10 px-4 rounded-lg !border !border-navy !bg-white !text-navy !font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed max-md:min-w-19',
    copyBtn: 'h-10 px-4 rounded-lg !bg-navy !text-white !font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex-none min-w-24 max-md:min-w-19',
    error: 'col-start-2 mt-2 mb-0 text-[12.5px] font-semibold text-danger max-md:col-start-1 max-md:mt-0'
  };
  function crT(key, fallback) { var v = t(key); return v && v !== key ? v : fallback; }
  function crLocale() { return currentLocale(); }
  function crOnLocaleChange(fn) { document.addEventListener('win15:localechange', fn); }
  function crEsc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function crFmt(path, fallback, n) { return crT(path, fallback).replace('{n}', n); }
  function crDayKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function crAddDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
  function crReward(streakDay) {
    var cycleDay = ((streakDay - 1) % 7) + 1;
    return cycleDay === 7 ? 100 : cycleDay * 10;
  }
  function crIntlLang() {
    var map = { zh: 'zh-Hant', en: 'en', ko: 'ko', th: 'th' };
    return (map[crLocale()] || 'en') + '-u-ca-gregory';
  }

  /* mall.html「獎項清單」：讀盲盒活動 config（與活動頁同一份來源）的獎項，排除空獎；
     icon 路徑相對於活動根目錄（index.html 所在處），故以 config.js 上兩層解析。外框沿用客服彈窗樣式。
     t() 找不到字串會回傳 key，因此帶英文後備。 */
  function initMallPrizes() {
    var btns = qsa('[data-mall-prizes]');
    if (!btns.length) return;
    var RARITY = { common: '!border-border text-subtitle', rare: '!border-navy text-navy', epic: '!border-navy bg-[#fff3d6] text-navy', legendary: '!border-transparent bg-[image:var(--g-action)] text-navy' };
    var FB = { 'nav.mallPrizeList': 'Prize List', 'nav.mallPrizeEmpty': 'No prizes available', 'nav.mallRarityCommon': 'Common', 'nav.mallRarityRare': 'Rare', 'nav.mallRarityEpic': 'Super Rare', 'nav.mallRarityLegendary': 'Legendary' };
    var RKEY = { common: 'nav.mallRarityCommon', rare: 'nav.mallRarityRare', epic: 'nav.mallRarityEpic', legendary: 'nav.mallRarityLegendary' };
    function tf(k) { var v = t(k); return v === k ? FB[k] : v; }
    var root = null;
    function close() { if (root) { root.remove(); root = null; } }
    on(document, 'keydown', function (e) { if (e.key === 'Escape') close(); });
    btns.forEach(function (btn) { on(btn, 'click', openPrizes); });
    function openPrizes() {
      var src = qs('script[data-mall-prize-source]');
      var cfg = window.EVENT_CONFIG && window.EVENT_CONFIG.defaultContent;
      var loc = currentLocale();
      var items = ((cfg && cfg.prizes) || []).filter(function (p) { return p && p.type !== 'empty' && !p.isLose; }).map(function (p) {
        var src2 = p.icon && src ? new URL(p.icon, new URL('../../', src.src)).href : '';
        var rk = RARITY[p.rarity] ? p.rarity : ''; // 轉盤類活動沒有稀有度，不顯示標籤
        var name = (p.name && (p.name[loc] || p.name.en)) || '';
        return '<li class="grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-xl border border-border bg-[#f6f6f6] px-3 py-2.5 text-left">' +
          '<span class="grid h-11 w-11 place-items-center rounded-lg bg-white">' + (src2 ? '<img class="h-[30px] w-[30px] object-contain" src="' + crEsc(src2) + '" alt="" loading="lazy">' : '') + '</span>' +
          '<span class="min-w-0 text-[14px] font-bold text-navy [overflow-wrap:anywhere]">' + crEsc(name) + '</span>' +
          (rk ? '<span class="whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold ' + RARITY[rk] + '" data-rarity="' + rk + '">' + crEsc(tf(RKEY[rk])) + '</span>' : '') + '</li>';
      }).join('');
      close();
      root = document.createElement('div');
      root.setAttribute('data-mall-prize-modal', '');
      root.innerHTML =
        '<div class="fixed inset-0 z-[1000] flex items-center justify-center bg-[rgba(40,38,46,0.8)] p-4" data-mall-prize-backdrop>' +
        '<div class="relative w-full max-w-[360px] rounded-2xl bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] p-4 flex flex-col gap-3" role="dialog" aria-modal="true" aria-labelledby="mallPrizeTitle">' +
        '<button type="button" class="absolute -top-4 -right-4 w-8 h-8 rounded-full !bg-white !border !border-pink flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)]" data-mall-prize-close aria-label="close"><img src="' + icon('sidebar-close.svg') + '" alt="" class="w-3 h-3"></button>' +
        '<h3 class="m-0 pb-3 border-b border-border text-navy text-[18px] font-bold text-center" id="mallPrizeTitle">' + crEsc(tf('nav.mallPrizeList')) + '</h3>' +
        (items ? '<ul class="m-0 p-0 list-none flex flex-col gap-2 max-h-[60vh] overflow-y-auto" data-mall-prize-list>' + items + '</ul>'
          : '<p class="m-0 text-center text-subtitle text-[14px]">' + crEsc(tf('nav.mallPrizeEmpty')) + '</p>') +
        '</div></div>';
      document.body.appendChild(root);
      on(qs('[data-mall-prize-close]', root), 'click', close);
      on(qs('[data-mall-prize-backdrop]', root), 'click', function (e) { if (e.target === e.currentTarget) close(); });
    }
  }

  function initCheckinPage() {
    var root = document.getElementById('ci-root');
    if (!root) return;
    var today = new Date();
    today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var todayKey = crDayKey(today);
    var checked = {};
    for (var i = 1; i <= CR_CHECKIN_SPAN; i++) {
      if (CR_CHECKIN_MISSED.indexOf(i) === -1) checked[crDayKey(crAddDays(today, -i))] = true;
    }
    var added = [];
    try { added = JSON.parse(localStorage.getItem(CR_CHECKIN_KEY) || '[]') || []; } catch (e) { added = []; }
    added.forEach(function (k) { checked[k] = true; });
    if (!checked[todayKey]) {
      checked[todayKey] = true;
      added.push(todayKey);
      try { localStorage.setItem(CR_CHECKIN_KEY, JSON.stringify(added)); } catch (e) {}
    }
    var view = { y: today.getFullYear(), m: today.getMonth() };

    function computeEntries() {
      var keys = Object.keys(checked).sort();
      var byKey = {};
      keys.forEach(function (k, idx) {
        var p = k.split('-');
        var d = new Date(+p[0], +p[1] - 1, +p[2]);
        var prev = byKey[crDayKey(crAddDays(d, -1))];
        var streak = prev ? prev.streak + 1 : 1;
        byKey[k] = { key: k, date: d, streak: streak, reward: crReward(streak), reset: streak === 1 && idx > 0 };
      });
      return byKey;
    }

    function render() {
      var lang = crIntlLang();
      var byKey = computeEntries();
      var keys = Object.keys(byKey);
      var totalReward = keys.reduce(function (sum, k) { return sum + byKey[k].reward; }, 0);
      var cur = byKey[todayKey] || byKey[crDayKey(crAddDays(today, -1))];

      var stat = function (label, val) {
        return '<div class="' + CR_CLS.stat + '"><div class="' + CR_CLS.statLabel + '">' + crEsc(label) + '</div><div class="' + CR_CLS.statVal + '">' + crEsc(val) + '</div></div>';
      };
      var summary = '<div class="' + CR_CLS.stats + '">' +
        stat(crT('checkin.totalDays', 'Total Check-in Days'), crFmt('checkin.days', '{n} days', keys.length)) +
        stat(crT('checkin.streak', 'Current Streak'), crFmt('checkin.days', '{n} days', cur ? cur.streak : 0)) +
        stat(crT('checkin.totalRewards', 'Total Check-in Rewards'), crFmt('checkin.points', '{n} Points', totalReward.toLocaleString('en-US'))) +
        '</div>';

      var monthTitle = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long' }).format(new Date(view.y, view.m, 1));
      var wdFmt = new Intl.DateTimeFormat(lang, { weekday: 'short' });
      var wd = '';
      for (var w = 0; w < 7; w++) wd += '<div class="' + CR_CLS.wd + '">' + crEsc(wdFmt.format(new Date(2023, 0, 1 + w))) + '</div>';
      var first = new Date(view.y, view.m, 1);
      var daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
      var cells = '';
      for (var b = 0; b < first.getDay(); b++) cells += '<div class="' + CR_CLS.dayEmpty + '"></div>';
      var stampLabel = crT('checkin.stampLabel', 'Completed Attendance');
      for (var dd = 1; dd <= daysInMonth; dd++) {
        var k = crDayKey(new Date(view.y, view.m, dd));
        var stamp = checked[k]
          ? '<span class="' + CR_CLS.stamp + '" role="img" aria-label="' + crEsc(stampLabel) + '"><span class="' + CR_CLS.stampRing + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg></span><small class="' + CR_CLS.stampText + '">' + crEsc(crT('checkin.stamp', 'Done')) + '</small></span>'
          : '';
        cells += '<div class="' + (k === todayKey ? CR_CLS.dayToday : CR_CLS.day) + '"><span class="' + CR_CLS.dayNum + '">' + dd + '</span>' + stamp + '</div>';
      }
      var arrow = function (dir) {
        var path = dir === 'prev' ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6';
        var label = dir === 'prev' ? crT('checkin.prevMonth', 'Previous month') : crT('checkin.nextMonth', 'Next month');
        return '<button type="button" class="' + CR_CLS.navBtn + '" data-ci-nav="' + dir + '" aria-label="' + crEsc(label) + '" title="' + crEsc(label) + '"><svg width="16" height="16" viewBox="0 0 24 24"><path d="' + path + '" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>';
      };
      var calendar = '<div class="' + CR_CLS.panel + '">' +
        '<div class="' + CR_CLS.calHead + '">' + arrow('prev') + '<h2 class="' + CR_CLS.calTitle + '">' + crEsc(monthTitle) + '</h2>' + arrow('next') + '</div>' +
        '<div class="' + CR_CLS.calGrid + '">' + wd + cells + '</div>' +
        '<p class="' + CR_CLS.note + '">' + crEsc(crT('checkin.rule', 'Missing a day resets your streak — your next check-in starts again from Day 1.')) + '</p>' +
        '</div>';

      var tier = crT('checkin.tierUnranked', 'Unranked');
      var monthKeys = keys.filter(function (key) { var e = byKey[key]; return e.date.getFullYear() === view.y && e.date.getMonth() === view.m; }).sort().reverse();
      var rows = monthKeys.map(function (key) {
        var e = byKey[key];
        var remark = e.reset ? crT('checkin.remarkReset', 'Streak reset after a missed day · Day 1')
          : (((e.streak - 1) % 7) + 1 === 7 ? crT('checkin.remarkBonus', '7-day streak bonus') : crFmt('checkin.remarkStreak', 'Streak Day {n}', e.streak));
        return '<tr><td class="' + CR_CLS.td + '">' + crEsc(key) + '</td><td class="' + CR_CLS.td + '">' + crEsc(tier) + '</td><td class="' + CR_CLS.td + '">' + crEsc(crFmt('checkin.points', '{n} Points', e.reward)) + '</td><td class="' + CR_CLS.td + '">' + crEsc(remark) + '</td></tr>';
      }).join('');
      if (!rows) rows = '<tr><td class="' + CR_CLS.td + '" colspan="4">' + crEsc(crT('checkin.noRecords', 'No check-in records this month.')) + '</td></tr>';
      var th = function (path, fb) { return '<th class="' + CR_CLS.th + '">' + crEsc(crT(path, fb)) + '</th>'; };
      var records = '<h2 class="' + CR_CLS.sectionTitle + '">' + crEsc(crT('checkin.records', 'Check-in Records')) + ' · ' + crEsc(monthTitle) + '</h2>' +
        '<div class="' + CR_CLS.tableWrap + '"><div class="' + CR_CLS.tableInner + '"><table class="' + CR_CLS.table + '"><thead class="' + CR_CLS.thead + '"><tr>' +
        th('checkin.colDate', 'Date') + th('checkin.colLevel', 'Member Level') + th('checkin.colReward', 'Reward') + th('checkin.colRemark', 'Remark') +
        '</tr></thead><tbody class="' + CR_CLS.tbody + '">' + rows + '</tbody></table></div></div>';

      root.innerHTML = summary + calendar + records;
    }

    root.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-ci-nav]');
      if (nav) {
        view.m += nav.getAttribute('data-ci-nav') === 'prev' ? -1 : 1;
        if (view.m < 0) { view.m = 11; view.y--; }
        if (view.m > 11) { view.m = 0; view.y++; }
        render();
      }
    });
    crOnLocaleChange(render);
    render();
  }

  function crMaskAccount(name) {
    if (name.length <= 4) return name.charAt(0) + '***';
    return name.slice(0, 2) + '***' + name.slice(-2);
  }
  function initReferralPage() {
    var root = document.getElementById('rf-root');
    if (!root) return;
    var code = CR_REFERRAL_DEFAULT;
    try { code = localStorage.getItem(CR_REFERRAL_KEY) || CR_REFERRAL_DEFAULT; } catch (e) {}

    function render() {
      var draft = root.querySelector('#rf-code');
      var draftVal = draft ? draft.value : code;
      var rows = CR_FRIENDS.map(function (f) {
        var pill = f.done
          ? '<span class="' + CR_CLS.pillOk + '">' + crEsc(crT('referral.statusDone', 'Completed')) + '</span>'
          : '<span class="' + CR_CLS.pillPend + '">' + crEsc(crT('referral.statusPending', 'Not completed')) + '</span>';
        return '<tr><td class="' + CR_CLS.td + '">' + crEsc(f.reg) + '</td><td class="' + CR_CLS.td + '">' + crEsc(crMaskAccount(f.account)) + '</td><td class="' + CR_CLS.td + '">' + crEsc(f.login) + '</td>' +
          '<td class="' + CR_CLS.td + '">' + pill + '</td><td class="' + CR_CLS.tdNum + '">' + crEsc(f.reward.toLocaleString('en-US')) + '</td></tr>';
      }).join('');
      var th = function (path, fb, cls) { return '<th class="' + (cls || CR_CLS.th) + '">' + crEsc(crT(path, fb)) + '</th>'; };
      root.innerHTML =
        '<div class="' + CR_CLS.panel + '">' +
          '<h2 class="' + CR_CLS.panelTitle + '">' + crEsc(crT('referral.settings', 'Referral Code Settings')) + '</h2>' +
          '<div class="' + CR_CLS.rfRowFirst + '">' +
            '<label class="' + CR_CLS.rfLabel + '" for="rf-code">' + crEsc(crT('referral.code', 'Referral Code')) + '</label>' +
            '<div class="' + CR_CLS.rfField + '"><input id="rf-code" class="' + CR_CLS.input + '" maxlength="12" autocomplete="off" spellcheck="false" value="' + crEsc(draftVal) + '">' +
            '<button type="button" class="' + CR_CLS.saveBtn + '" data-rf-save disabled>' + crEsc(crT('referral.save', 'Save')) + '</button></div>' +
            '<p class="' + CR_CLS.error + '" data-rf-error hidden>' + crEsc(crT('referral.codeRule', 'Referral code must be 4–12 letters or numbers.')) + '</p>' +
          '</div>' +
          '<div class="' + CR_CLS.rfRow + '">' +
            '<label class="' + CR_CLS.rfLabel + '" for="rf-link">' + crEsc(crT('referral.link', 'Referral Link')) + '</label>' +
            '<div class="' + CR_CLS.rfField + '"><input id="rf-link" class="' + CR_CLS.input + '" readonly value="' + crEsc(CR_REFERRAL_BASE + code) + '">' +
            '<button type="button" class="' + CR_CLS.copyBtn + '" data-rf-copy>' + crEsc(crT('referral.copy', 'Copy')) + '</button></div>' +
          '</div>' +
        '</div>' +
        '<h2 class="' + CR_CLS.sectionTitle + '">' + crEsc(crT('referral.friends', 'Referred Friends')) + '</h2>' +
        '<div class="' + CR_CLS.tableWrap + '"><div class="' + CR_CLS.tableInner + '"><table class="' + CR_CLS.table + '"><thead class="' + CR_CLS.thead + '"><tr>' +
          th('referral.colReg', 'Registration Date') + th('referral.colAccount', 'Friend Account') + th('referral.colLogin', 'Last Login Date') + th('referral.colStatus', 'Status') + th('referral.colReward', 'Referral Reward', CR_CLS.thNum) +
        '</tr></thead><tbody class="' + CR_CLS.tbody + '">' + rows + '</tbody></table></div></div>';
      bind();
    }

    function bind() {
      var codeInput = root.querySelector('#rf-code');
      var linkInput = root.querySelector('#rf-link');
      var saveBtn = root.querySelector('[data-rf-save]');
      var copyBtn = root.querySelector('[data-rf-copy]');
      var errEl = root.querySelector('[data-rf-error]');
      function syncSave() {
        var v = codeInput.value.trim();
        var valid = CR_REFERRAL_RE.test(v);
        errEl.hidden = valid || v === '';
        saveBtn.disabled = !valid || v === code;
      }
      codeInput.addEventListener('input', syncSave);
      saveBtn.addEventListener('click', function () {
        var v = codeInput.value.trim();
        if (!CR_REFERRAL_RE.test(v)) return;
        code = v;
        codeInput.value = v;
        try { localStorage.setItem(CR_REFERRAL_KEY, v); } catch (e) {}
        linkInput.value = CR_REFERRAL_BASE + v;
        syncSave();
        var o = saveBtn.textContent; saveBtn.textContent = crT('referral.saved', 'Saved'); setTimeout(function () { saveBtn.textContent = o; }, 1500);
      });
      copyBtn.addEventListener('click', function () {
        var fallback = function () { linkInput.select(); try { document.execCommand('copy'); } catch (err) {} };
        try {
          var p = navigator.clipboard.writeText(linkInput.value);
          if (p && p.catch) p.catch(fallback);
        } catch (e) { fallback(); }
        var o = copyBtn.textContent; copyBtn.textContent = crT('referral.copied', 'Copied'); setTimeout(function () { copyBtn.textContent = o; }, 1500);
      });
      syncSave();
    }

    crOnLocaleChange(render);
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    mountChrome();
    applyLocale();
    if (typeof window.WIN15_PAGE_INIT === 'function') window.WIN15_PAGE_INIT();
    initCheckinPage();
    initMallPrizes();
    initReferralPage();
  });
})();

/* 對應 CSS 的 html:not(.i18n-ready) 隱藏：setTimeout 排在所有 DOMContentLoaded
   handler（含翻譯與 JS 渲染的 header/footer）之後才顯示頁面。 */
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () { document.documentElement.classList.add('i18n-ready'); }, 0);
});
