// Archived_Design_02 — 純靜態站 vanilla JS 行為層（無框架、無 build）。
(function () {
  'use strict';
  // 會員側欄分組（My Account／Event）可收合：點標題切換，事件委派所以不必等側欄渲染完
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-member-group-toggle]');
    if (!btn) return;
    var collapsed = btn.closest('[data-member-group]').classList.toggle('is-collapsed');
    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  });


  function safe(fn) { try { fn(); } catch (e) { /* 避免單一功能失敗拖垮整頁 */ } }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  /* 遊戲卡圖片載入失敗（404／網路錯誤）時的墊底畫面：把壞掉的 <img>
     藏起來，在 .game-tile-art 補一個沿用 --text-dim 配色的圖示墊底，
     不用另外準備圖檔。error 事件不會冒泡，只能在 capture 階段抓。 */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.nodeName !== 'IMG' || img.hidden) return;
    var art = img.closest('.game-tile-art');
    if (!art) return;
    img.hidden = true;
    if (art.querySelector('.game-tile-art-fallback')) return;
    art.insertAdjacentHTML('beforeend',
      '<span class="absolute inset-0 z-[1] grid place-items-center text-text-dim pointer-events-none game-tile-art-fallback" aria-hidden="true">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' +
          '<rect x="3" y="5" width="18" height="14" rx="2"></rect>' +
          '<circle cx="9" cy="10.5" r="1.6" fill="currentColor" stroke="none"></circle>' +
          '<path d="M4 17.5 9 12l3 3 3-3.5 5 5.5"></path>' +
          '<path d="M3 3l18 18"></path>' +
        '</svg>' +
      '</span>');
  }, true);

  /* studio（設計後台）套用首頁區塊顯示/站點名稱/skin：與 studio.js 共用同一把
     localStorage key,同源即可跨資料夾（../site/、../studio/）讀取,不受路徑影響。
     每個 applyStudioXxx 拆成「核心套用函式（接參數，可重複呼叫）」與「讀
     localStorage 的載入包裝」，讓 studio 開著 iframe 即時操作時可直接呼叫
     window.__cmsV5StudioApply 核心函式立即反映，不必等按下「套用到本站」、
     也不必整頁重整。 */
  var ORIGINAL_TITLE = document.title;
  var STUDIO_SECTIONS_KEY = 'cms-v5-studio-sections';
  var STUDIO_SITENAME_KEY = 'cms-v5-studio-sitename';
  var STUDIO_SKIN_KEY = 'cms-v5-studio-skin';
  var STUDIO_LAYOUT_KEY = 'cms-v5-studio-layout';

  function applySections(map) {
    Array.prototype.slice.call(document.querySelectorAll('[data-section]')).forEach(function (el) {
      var name = el.getAttribute('data-section');
      el.style.display = (map && map[name] === false) ? 'none' : '';
    });
  }
  function applySiteName(name) {
    document.title = name ? ORIGINAL_TITLE.replace(/^Archived_Design_02/, name) : ORIGINAL_TITLE;
  }
  function applySkin(skinId) {
    document.documentElement.setAttribute('data-skin', skinId || 'ignite-classic');
  }
  /* 首頁 12 欄版位:layout 是 [{key,span,variant}] 陣列,依陣列順序把對應
     [data-section] 元素依序 appendChild 回 .grid12(對已存在文件中的節點
     appendChild 等同於搬移到新位置,藉此同時做到「重新排序」),並更新
     data-span 決定跨欄數、data-variant 決定套用哪一種區塊變體(見
     assets/css/section-variants.css,v1 = 不覆寫,維持現況版面)。跟 studio
     的拖曳排序／寬度選單／變體選單共用這份格式。 */
  function applyLayout(layout) {
    var grid = document.querySelector('.grid12');
    if (!grid || !Array.isArray(layout)) return;
    layout.forEach(function (item) {
      var el = grid.querySelector('[data-section="' + item.key + '"]');
      if (!el) return;
      el.setAttribute('data-span', item.span || 3);
      el.setAttribute('data-variant', item.variant || 'v1');
      grid.appendChild(el);
    });
  }

  function applyStudioSections() {
    var raw;
    try { raw = JSON.parse(localStorage.getItem(STUDIO_SECTIONS_KEY)); } catch (e) { raw = null; }
    if (raw) applySections(raw);
  }
  function applyStudioSiteName() {
    var name;
    try { name = localStorage.getItem(STUDIO_SITENAME_KEY); } catch (e) { name = null; }
    if (name) applySiteName(name);
  }
  function applyStudioSkin() {
    var id;
    try { id = localStorage.getItem(STUDIO_SKIN_KEY); } catch (e) { id = null; }
    if (id) applySkin(id);
  }
  function applyStudioLayout() {
    var raw;
    try { raw = JSON.parse(localStorage.getItem(STUDIO_LAYOUT_KEY)); } catch (e) { raw = null; }
    if (raw) applyLayout(raw);
  }

  /* 12 欄版位的「直接在預覽畫面拖曳排序」:只有 studio 呼叫過
     __cmsV5StudioSetEditMode(true) 才會啟用,一般訪客直接開 index.html
     不會出現任何拖曳 UI／行為。每個模組左上角疊一個把手,只有從把手
     mousedown 才把該模組設成 draggable,放開/拖曳結束都還原,避免拖到
     模組內部的按鈕、輪播箭頭等既有互動。drop 完成後直接在 iframe 內
     appendChild 重新排序(同 applyLayout 的做法),再把最新順序透過
     postMessage 回報給同源的 studio 父頁,讓左側清單／localStorage 保持
     同步。 */
  var gridEditModeOn = false;
  function currentGridLayout() {
    var grid = document.querySelector('.grid12');
    if (!grid) return [];
    return Array.prototype.slice.call(grid.querySelectorAll('[data-section]')).map(function (el) {
      return { key: el.getAttribute('data-section'), span: Number(el.getAttribute('data-span')) || 3, variant: el.getAttribute('data-variant') || 'v1' };
    });
  }
  function notifyStudioReorder() {
    try { window.parent.postMessage({ type: 'cms-v5-studio-reorder', layout: currentGridLayout() }, location.origin); } catch (e) {}
  }
  function initGrid12DragEdit() {
    var grid = document.querySelector('.grid12');
    if (!grid) return;
    var dragEl = null;
    Array.prototype.slice.call(grid.querySelectorAll('[data-section]')).forEach(function (el) {
      if (el.querySelector('.grid12-drag-handle')) return; // 重複呼叫時不要疊加把手
      var handle = document.createElement('span');
      handle.className = 'grid12-drag-handle';
      handle.setAttribute('aria-hidden', 'true');
      handle.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></svg>';
      el.style.position = el.style.position || 'relative';
      el.appendChild(handle);
      on(handle, 'mousedown', function () { el.setAttribute('draggable', 'true'); });
      on(el, 'dragstart', function (e) {
        dragEl = el;
        el.classList.add('grid12-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      on(el, 'dragend', function () {
        el.classList.remove('grid12-dragging');
        el.removeAttribute('draggable');
        dragEl = null;
        Array.prototype.slice.call(grid.querySelectorAll('[data-section]')).forEach(function (o) { o.classList.remove('grid12-drop-target'); });
      });
      on(el, 'dragover', function (e) { e.preventDefault(); if (dragEl && dragEl !== el) el.classList.add('grid12-drop-target'); });
      on(el, 'dragleave', function () { el.classList.remove('grid12-drop-target'); });
      on(el, 'drop', function (e) {
        e.preventDefault();
        el.classList.remove('grid12-drop-target');
        if (!dragEl || dragEl === el) return;
        grid.insertBefore(dragEl, el);
        notifyStudioReorder();
      });
    });
  }
  window.__cmsV5StudioSetEditMode = function (on) {
    gridEditModeOn = !!on;
    document.documentElement.classList.toggle('cms-v5-grid-edit', gridEditModeOn);
    if (gridEditModeOn) safe(initGrid12DragEdit);
  };

  /* studio 父頁（同源）在 iframe load 後或任何控制項變動時直接呼叫這個函式，
     即時把草稿反映到畫面上，不經過 localStorage、不需重整。 */
  window.__cmsV5StudioApply = function (draft) {
    if (!draft) return;
    if (draft.sections) applySections(draft.sections);
    if ('sitename' in draft) applySiteName(draft.sitename);
    if (draft.skin) applySkin(draft.skin);
    if (draft.layout) applyLayout(draft.layout);
    if (draft.locales && window.CMS_I18N) window.CMS_I18N.setVisibleLocales(draft.locales);
    if (gridEditModeOn) safe(initGrid12DragEdit); // layout 套用後可能重新排過 DOM,把手要重新確保存在
  };

  /* 首頁 hero 輪播：固定 interval 換頁 + 手動箭頭/圓點,沒有 slide 就
     直接跳過（分類頁 hero 只有單一版面，不需要輪播控制項）。 */
  function initHeroCarousel() {
    var root = document.querySelector('[data-hero-carousel]');
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-hero-slide]'));
    if (slides.length < 2) return;
    var dots = Array.prototype.slice.call(root.querySelectorAll('[data-hero-dot]'));
    var idx = 0;
    var timer = null;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('active', n === idx); });
      dots.forEach(function (d, n) { d.classList.toggle('active', n === idx); });
    }
    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 6000);
    }
    on(root.querySelector('[data-hero-prev]'), 'click', function () { show(idx - 1); restart(); });
    on(root.querySelector('[data-hero-next]'), 'click', function () { show(idx + 1); restart(); });
    dots.forEach(function (d, n) { on(d, 'click', function () { show(n); restart(); }); });
    restart();
  }
  /* 首頁 hero 內嵌快速註冊卡：只收名字/姓氏/生日三欄（真正的帳密輸入
     仍在既有的登入註冊彈窗完成），必填由原生 required 屬性把關,送出後
     直接呼叫 openAuthModal('register') 接續同一套註冊流程,不另外做一套
     假的獨立表單邏輯。 */
  function initHeroSignup() {
    var form = document.querySelector('[data-hero-signup]');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      openAuthModal('register');
    });
  }

  /* 首頁置底提示條堆疊(APP 推廣條 + 加入提示條):
     - 「加入」按鈕接續同一套 openAuthModal('register') 流程,不另外做假流程。
     - APP 推廣條可關閉,關閉後堆疊高度變矮,重新量測回寫 body 底部留白,
       避免寫死高度跟實際內容對不上。
     - 只在桌機/平板寬度(跟 CSS 的 720px 斷點一致)保留這段底部留白,
       手機版此堆疊本來就整條隱藏,交給 .mobile-tabbar 的既有留白規則。 */
  /* =========================== 進站公告彈窗 ================================ */
  /* 比照 v1.5 Nuxt 版 components/PromotionModal.vue：首頁進站時，手機一次顯示
     一張、關閉後換下一張；桌機(md: 768px)同時列出全部（排同一列，寬度不夠時等比縮窄）。圖片沿用 v1.5
     既有 3 張（assets/images/promo-popup/，循環使用），文案跟其他版本共用
     同一組。「今天不再提醒」勾選才寫進 localStorage(key 每天自動換新)。 */
  var PROMO_POPUP = [
    {
      promotion_id: 1, image: 'index.png',
      title: { zh: '新會員首存200%獎金', en: 'New Member First Deposit 200% Bonus', ko: '신규 가입 첫 입금 200% 보너스', th: 'โบนัสฝากครั้งแรก 200% สำหรับสมาชิกใหม่' },
      content: {
        zh: '<p>首次加入 win100% 的會員專屬優惠,首存立即贈送200%獎金。</p><p>· 最低儲值金額:₩30,000<br>· 最高贈送金額:₩500,000<br>· 有效投注需求:儲值加獎金總額的1倍</p><p>詳情請洽詢客服中心。</p>',
        en: '<p>A special offer for members joining win100% for the first time. Receive an instant 200% bonus on your first deposit.</p><p>· Minimum deposit: ₩ 30,000<br>· Maximum bonus: ₩ 500,000<br>· Turnover requirement: 1x of deposit + bonus amount</p><p>Please contact customer service for more details.</p>',
        ko: '<p>win100%에 처음 가입하신 회원님을 위한 특별 혜택입니다. 첫 입금 시 200% 보너스를 즉시 지급해 드립니다.</p><p>· 최소 입금 금액: ₩ 30,000<br>· 최대 보너스 금액: ₩ 500,000<br>· 유효 베팅 조건: 입금 및 보너스 합산 금액의 1배</p><p>자세한 내용은 고객센터로 문의해 주세요.</p>',
        th: '<p>สิทธิพิเศษสำหรับสมาชิกที่สมัคร win100% เป็นครั้งแรก รับโบนัสทันที 200% เมื่อฝากเงินครั้งแรก</p><p>· ยอดฝากขั้นต่ำ: ₩30,000<br>· โบนัสสูงสุด: ₩500,000<br>· เงื่อนไขเทิร์นโอเวอร์: 1 เท่าของยอดฝากรวมโบนัส</p><p>สอบถามรายละเอียดเพิ่มเติมได้ที่ฝ่ายบริการลูกค้า</p>',
      },
    },
    {
      promotion_id: 2, image: 'promotion2.png',
      title: { zh: '每日簽到贈點', en: 'Daily Check-in Points', ko: '매일 출석 체크 포인트 지급', th: 'รับแต้มเช็คอินรายวัน' },
      content: {
        zh: '<p>每天登入後完成簽到,即可自動獲得點數。</p><p>· 重置時間:每日 00:00<br>· 連續簽到可獲得額外點數</p>',
        en: '<p>Simply check in after logging in every day to automatically earn points.</p><p>· Reset time: 00:00 daily<br>· Extra points for consecutive check-ins</p>',
        ko: '<p>매일 로그인 후 출석 체크만 하면 포인트가 자동으로 적립됩니다.</p><p>· 지급 시간: 매일 00:00 초기화<br>· 연속 출석 시 추가 포인트 지급</p>',
        th: '<p>เพียงเช็คอินหลังเข้าสู่ระบบทุกวัน รับแต้มสะสมอัตโนมัติ</p><p>· รีเซ็ตเวลา: 00:00 ทุกวัน<br>· เช็คอินต่อเนื่องรับแต้มพิเศษเพิ่ม</p>',
      },
    },
    {
      promotion_id: 3, image: 'promotionDetail.png',
      title: { zh: '老虎機流水返水1.5%', en: 'Slot Rolling Cashback 1.5%', ko: '슬롯 롤링 캐시백 1.5%', th: 'คืนเงินสล็อต 1.5%' },
      content: {
        zh: '<p>所有老虎機遊戲有效投注金額,每週可獲得1.5%返水。</p><p>· 結算週期:每週一<br>· 最高返水金額:₩1,000,000</p>',
        en: '<p>Receive a weekly 1.5% cashback on the total valid bets placed across all slot games.</p><p>· Settlement: every Monday<br>· Maximum cashback: ₩ 1,000,000</p>',
        ko: '<p>모든 슬롯 게임 유효 베팅 금액에 대해 매주 1.5% 캐시백을 지급합니다.</p><p>· 정산 주기: 매주 월요일<br>· 최대 캐시백 금액: ₩ 1,000,000</p>',
        th: '<p>รับคืนเงิน 1.5% ทุกสัปดาห์จากยอดเดิมพันที่ถูกต้องในเกมสล็อตทั้งหมด</p><p>· รอบชำระ: ทุกวันจันทร์<br>· คืนเงินสูงสุด: ₩1,000,000</p>',
      },
    },
    {
      promotion_id: 4, image: 'index.png',
      title: { zh: '老虎機免費旋轉活動', en: 'Slot Free Spin Event', ko: '슬롯 무료 스핀 이벤트', th: 'กิจกรรมฟรีสปินสล็อต' },
      content: {
        zh: '<p>指定老虎機遊戲每週提供50次免費旋轉。</p><p>· 參加方式:向客服中心申請<br>· 指定遊戲每週更換</p>',
        en: '<p>Get 50 free spins every week on selected slot games.</p><p>· How to join: apply via customer service<br>· Featured games rotate weekly</p>',
        ko: '<p>지정된 슬롯 게임에서 무료 스핀 50회를 매주 제공합니다.</p><p>· 참여 방법: 고객센터로 신청<br>· 지급 게임: 매주 변경</p>',
        th: '<p>รับฟรีสปิน 50 ครั้งทุกสัปดาห์ในเกมสล็อตที่กำหนด</p><p>· วิธีร่วมกิจกรรม: แจ้งฝ่ายบริการลูกค้า<br>· เกมที่ร่วมรายการเปลี่ยนทุกสัปดาห์</p>',
      },
    },
  ];
  function initPromoPopup() {
    if (currentPage() !== 'index.html') return;
    var dismissedIds = [];
    function todayKey() {
      var d = new Date();
      function pad(n) { return String(n).padStart(2, '0'); }
      return 'cms-v5-promo-popup-dismissed_' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }
    try { dismissedIds = JSON.parse(localStorage.getItem(todayKey()) || '[]'); } catch (e) {}
    var cards = PROMO_POPUP.filter(function (p) { return dismissedIds.indexOf(String(p.promotion_id)) === -1; });
    if (!cards.length) return;

    var isDesktop = window.matchMedia('(min-width: 768px)').matches;
    var loc = (window.CMS_I18N && window.CMS_I18N.getLocale) ? window.CMS_I18N.getLocale() : 'en';
    var backdrop = document.createElement('div');
    backdrop.className = 'fixed inset-0 z-[1200] bg-black/75 flex items-center justify-center p-4';

    function cardHTML(promo) {
      return (
        '<div class="flex flex-col w-[min(300px,calc(100vw-32px))] h-[min(480px,calc(100dvh-32px))] md:w-[320px] md:h-[560px] rounded-2xl border border-line-hi bg-bg-panel overflow-hidden" data-promo-card="' + promo.promotion_id + '">' +
        '<div class="flex-none flex items-center justify-between px-3.5 py-2.5 border-b border-line">' +
        '<span class="text-[13px] font-bold text-accent">WIN100%</span>' +
        '<button type="button" class="h-6 w-6 grid place-items-center rounded-full text-text-dim" data-promo-popup-close aria-label="Close">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"></path></svg>' +
        '</button></div>' +
        '<div class="flex-none cursor-pointer" data-promo-popup-content>' +
        '<img src="assets/images/promo-popup/' + promo.image + '" alt="' + (promo.title[loc] || promo.title.en) + '" class="w-full h-[160px] md:h-[200px] object-cover">' +
        '</div>' +
        '<div class="flex-1 min-h-0 overflow-y-auto px-3.5 py-3">' +
        '<p class="text-[14px] font-bold text-text mb-1.5">' + (promo.title[loc] || promo.title.en) + '</p>' +
        '<div class="text-[12px] leading-relaxed text-text-mid [&_p]:mb-2 [&_p:last-child]:mb-0">' + (promo.content[loc] || promo.content.en) + '</div>' +
        '</div>' +
        '<div class="flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 border-t border-line">' +
        '<input type="checkbox" data-promo-popup-remember class="h-[18px] w-[18px] accent-accent">' +
        '<span class="text-[12px] text-text-mid">' + tr('promotion.dontRemindToday', "Don't remind me again today") + '</span>' +
        '</div>' +
        '</div>'
      );
    }

    function persistDismiss(id) {
      var key = todayKey();
      var list = [];
      try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
      list.push(String(id));
      localStorage.setItem(key, JSON.stringify(list));
    }

    function bindCard(cardEl, promo) {
      on(cardEl.querySelector('[data-promo-popup-close]'), 'click', function (e) {
        e.stopPropagation();
        if (cardEl.querySelector('[data-promo-popup-remember]').checked) persistDismiss(promo.promotion_id);
        closeCard(promo.promotion_id);
      });
      on(cardEl.querySelector('[data-promo-popup-content]'), 'click', function () {
        location.href = 'promotion.html';
      });
    }

    var current = 0;
    function renderMobile() {
      if (current >= cards.length) { backdrop.remove(); return; }
      var promo = cards[current];
      backdrop.innerHTML = cardHTML(promo);
      bindCard(backdrop.firstElementChild, promo);
    }
    function closeCard(id) {
      if (isDesktop) {
        var el = backdrop.querySelector('[data-promo-card="' + id + '"]');
        if (el) el.remove();
        if (!backdrop.querySelector('[data-promo-card]')) backdrop.remove();
      } else {
        current += 1;
        renderMobile();
      }
    }

    document.body.appendChild(backdrop);
    if (isDesktop) {
      var shown = cards;
      backdrop.innerHTML = '<div class="min-w-0 flex items-center gap-5">' + shown.map(cardHTML).join('') + '</div>';
      shown.forEach(function (promo) {
        bindCard(backdrop.querySelector('[data-promo-card="' + promo.promotion_id + '"]'), promo);
      });
    } else {
      renderMobile();
    }
    function closeAll() {
      Array.prototype.forEach.call(backdrop.querySelectorAll('[data-promo-card]'), function (el) {
        var cb = el.querySelector('[data-promo-popup-remember]');
        if (cb && cb.checked) persistDismiss(el.getAttribute('data-promo-card'));
      });
      backdrop.remove();
      document.removeEventListener('keydown', onPopupKey);
    }
    function onPopupKey(e) { if (e.key === 'Escape' && backdrop.isConnected) closeAll(); }
    backdrop.addEventListener('click', function (e) { if (!e.target.closest('[data-promo-card]')) closeAll(); });
    document.addEventListener('keydown', onPopupKey);
  }

  function initBottomPromoStack() {
    var stack = document.querySelector('[data-bottom-promo-stack]');
    if (!stack) return;
    function syncPadding() {
      var isDesktop = window.matchMedia('(min-width: 721px)').matches;
      document.body.style.paddingBottom = isDesktop ? (stack.offsetHeight + 'px') : '';
    }
    syncPadding();
    window.addEventListener('resize', syncPadding);
    on(stack.querySelector('[data-join-bar-open]'), 'click', function () { openAuthModal('register'); });
    on(stack.querySelector('[data-app-banner-close]'), 'click', function (e) {
      var banner = e.target.closest('.app-banner');
      if (banner) banner.remove();
      syncPadding();
    });
  }

  function initFeatureCarousel() {
    var carousel = document.getElementById('featureCarousel');
    if (!carousel) return;
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.feature-card'));
    var len = slides.length;
    if (!len) return;
    var idx = 0;
    setInterval(function () {
      idx = (idx + 1) % len;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === idx); });
    }, 5000);
  }

  function initVendorSelect() {
    var rails = Array.prototype.slice.call(document.querySelectorAll('.vendor-rail'));
    rails.forEach(function (rail) {
      var card = rail.closest('.feature-card');
      var bg = card ? card.querySelector('.feature-card-bg') : null;
      var chips = Array.prototype.slice.call(rail.querySelectorAll('.feature-vendor-chip'));
      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
          if (bg && chip.dataset.bg) bg.style.backgroundImage = 'url(' + chip.dataset.bg + ')';
        });
      });
    });
  }

  function initRails() {
    var rails = Array.prototype.slice.call(document.querySelectorAll('.tile-grid.rail'));
    rails.forEach(function (rail) {
      var panel = rail.closest('.panel');
      var prevBtn = panel ? panel.querySelector('.rail-arrow-prev') : null;
      var nextBtn = panel ? panel.querySelector('.rail-arrow-next') : null;

      function updateArrows() {
        var maxScroll = rail.scrollWidth - rail.clientWidth;
        if (prevBtn) prevBtn.disabled = rail.scrollLeft <= 4;
        if (nextBtn) nextBtn.disabled = maxScroll <= 4 || rail.scrollLeft >= maxScroll - 4;
      }
      if (prevBtn) prevBtn.addEventListener('click', function () { rail.scrollBy({ left: -rail.clientWidth * 0.9, behavior: 'smooth' }); });
      if (nextBtn) nextBtn.addEventListener('click', function () { rail.scrollBy({ left: rail.clientWidth * 0.9, behavior: 'smooth' }); });
      rail.addEventListener('scroll', updateArrows);
      window.addEventListener('resize', updateArrows);
      updateArrows();

      // 滑鼠可直接按住拖曳橫向捲動（觸控裝置原生滑動已可用，這裡補上桌機滑鼠操作）。
      var dragging = false;
      var startX = 0;
      var startScroll = 0;
      rail.addEventListener('mousedown', function (e) {
        dragging = true;
        rail.classList.add('dragging');
        startX = e.pageX;
        startScroll = rail.scrollLeft;
      });
      window.addEventListener('mouseup', function () {
        if (!dragging) return;
        dragging = false;
        rail.classList.remove('dragging');
      });
      window.addEventListener('mousemove', function (e) {
        if (!dragging) return;
        e.preventDefault();
        rail.scrollLeft = startScroll - (e.pageX - startX);
      });
    });
  }

  /* 收藏：以 localStorage 保存，事件代理掛在 document 上,
     讓 tab 切換重繪卡片後仍然有效。 */
  var FAV_KEY = 'cms-v5-favorites';
  function favIds() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
  }
  function saveFavIds(ids) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(ids)); } catch (e) {}
  }
  function initFavorites() {
    var ids = favIds();
    Array.prototype.slice.call(document.querySelectorAll('.game-tile-fav')).forEach(function (btn) {
      var on = ids.indexOf(btn.getAttribute('data-fav-id')) !== -1;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.game-tile-fav');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var id = btn.getAttribute('data-fav-id');
      if (!id) return;
      var list = favIds();
      var idx = list.indexOf(id);
      if (idx === -1) list.push(id); else list.splice(idx, 1);
      saveFavIds(list);
      btn.classList.toggle('is-active', idx === -1);
      btn.setAttribute('aria-pressed', String(idx === -1));
      updateListingVisibility();
    });
  }

  /* 分類頁「廠商 / 收藏」頁簽 + 搜尋 + 顯示更多,統一計算每張卡片的顯示狀態,
     避免三種機制各自寫 hidden 互相覆蓋。搜尋有關鍵字時不受顯示更多的筆數
     上限限制（符合條件全部列出）；沒有 #listingLoadMore 按鈕的頁面（如運動
     賽事）視為沒有上限。 */
  function updateListingVisibility() {
    var grid = document.getElementById('listingGrid');
    if (!grid) return;
    var active = document.querySelector('.listing-tab.active');
    var mode = active ? active.getAttribute('data-listing-tab') : 'all';
    var ids = favIds();
    var searchWrap = document.querySelector('.listing-search');
    var input = searchWrap ? searchWrap.querySelector('input') : null;
    var q = input ? (input.value || '').trim().toLowerCase() : '';
    var loadMoreBtn = document.getElementById('listingLoadMore');
    var limit = loadMoreBtn ? (parseInt(grid.getAttribute('data-visible'), 10) || 20) : Infinity;
    var matched = 0;
    var shown = 0;
    /* .game-tile 用卡片名稱比對;.match-card（體育賽事）沒有單一名稱欄位,
       改比對 data-search（聯賽+雙方隊伍）。 */
    Array.prototype.slice.call(grid.querySelectorAll('.game-tile, .match-card')).forEach(function (card) {
      var isGameTile = card.classList.contains('game-tile');
      var name = isGameTile
        ? ((card.querySelector('.game-tile-name') || {}).textContent || '')
        : (card.getAttribute('data-search') || '');
      var matchesSearch = !q || name.toLowerCase().indexOf(q) !== -1;
      var matchesFav = true;
      if (isGameTile && mode === 'fav') {
        var favBtn = card.querySelector('.game-tile-fav');
        var id = favBtn ? favBtn.getAttribute('data-fav-id') : '';
        matchesFav = ids.indexOf(id) !== -1;
      }
      var show = false;
      if (matchesSearch && matchesFav) {
        matched++;
        show = q ? true : matched <= limit;
      }
      card.hidden = !show;
      if (show) shown++;
    });
    var empty = document.getElementById('listingEmpty');
    if (empty) empty.hidden = shown !== 0;
    if (loadMoreBtn) loadMoreBtn.hidden = !!q || matched <= limit;
  }
  /* mall-record.html：購買／抽獎分頁；網址 #draw 直接開抽獎分頁（商城「查看抽獎紀錄」入口） */
  function initMallRecordTabs() {
    var tabs = document.querySelector('[data-rec-tabs]');
    if (!tabs) return;
    function show(key) {
      Array.prototype.forEach.call(tabs.querySelectorAll('[data-rec-tab]'), function (b) {
        var onTab = b.getAttribute('data-rec-tab') === key;
        b.classList.toggle('active', onTab);
        b.setAttribute('aria-selected', String(onTab));
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-rec-panel]'), function (p) {
        p.hidden = p.getAttribute('data-rec-panel') !== key;
      });
    }
    on(tabs, 'click', function (e) { var b = e.target.closest('[data-rec-tab]'); if (b) show(b.getAttribute('data-rec-tab')); });
    if (location.hash === '#draw') show('draw');
  }

  /* mall.html「獎項清單」：讀盲盒活動 config（與活動頁同一份來源）的獎項，排除空獎。
     icon 路徑相對於活動根目錄（index.html 所在處），非 config.js 的 assets/js/，故以其上兩層解析。
     tr() 找不到字串會回傳 key，因此每段文字都帶英文後備。 */
  var MALL_RARITY = { common: 'border-line text-text-mid', rare: 'border-accent text-accent', epic: 'border-accent bg-bg text-accent-hi', legendary: 'border-accent bg-[image:var(--accent-grad)] text-accent-ink' };
  function mallText(key, fb) { var v = tr(key, fb); return (!v || v === key) ? fb : v; }
  function initMallPrizes() {
    var btn = document.querySelector('[data-mall-prizes]');
    if (!btn) return;
    on(btn, 'click', function () {
      var src = document.querySelector('script[data-mall-prize-source]');
      var cfg = window.EVENT_CONFIG && window.EVENT_CONFIG.defaultContent;
      var loc = window.CMS_I18N && window.CMS_I18N.getLocale ? window.CMS_I18N.getLocale() : 'en';
      var label = { common: 'Common', rare: 'Rare', epic: 'Super Rare', legendary: 'Legendary' };
      var prizes = ((cfg && cfg.prizes) || []).filter(function (p) { return p && p.type !== 'empty' && !p.isLose; });
      var items = prizes.map(function (p) {
        var icon = p.icon && src ? new URL(p.icon, new URL('../../', src.src)).href : '';
        var rk = MALL_RARITY[p.rarity] ? p.rarity : ''; // 轉盤類活動沒有稀有度，不顯示標籤
        var name = (p.name && (p.name[loc] || p.name.en)) || '';
        return '<li class="grid grid-cols-[44px_1fr_auto] items-center gap-3 p-[10px_12px] rounded-md border border-line bg-bg-panel">' +
          '<span class="w-11 h-11 rounded-md bg-bg grid place-items-center">' + (icon ? '<img class="w-[30px] h-[30px] object-contain" src="' + escapeHtml(icon) + '" alt="" loading="lazy">' : '') + '</span>' +
          '<span class="text-[14px] font-bold text-text min-w-0 [overflow-wrap:anywhere]">' + escapeHtml(name) + '</span>' +
          (rk ? '<span class="text-[11px] font-bold py-1 px-2.5 rounded-full border whitespace-nowrap ' + MALL_RARITY[rk] + '" data-rarity="' + rk + '">' + escapeHtml(mallText('mall.rarity.' + rk, label[rk])) + '</span>' : '') + '</li>';
      }).join('');
      var body = items ? '<ul class="list-none m-0 p-0 flex flex-col gap-2.5" data-mall-prize-list>' + items + '</ul>'
        : '<p class="m-0 text-center text-text-mid">' + escapeHtml(mallText('mall.prizeEmpty', 'No prizes available')) + '</p>';
      var root = openPayModal(escapeHtml(mallText('mall.prizeList', 'Prize List')), body);
      root.setAttribute('data-mall-prize-modal', '');
    });
  }

  function initListingTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.listing-tab'));
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        var grid = document.getElementById('listingGrid');
        if (grid) grid.setAttribute('data-visible', '20');
        updateListingVisibility();
      });
    });
    updateListingVisibility();
  }

  /* 分類頁搜尋：即時過濾卡片名稱（前台靜態站無後端,純前端比對）。 */
  function initListingSearch() {
    var wrap = document.querySelector('.listing-search');
    var grid = document.getElementById('listingGrid');
    if (!wrap || !grid) return;
    var input = wrap.querySelector('input');
    var btn = wrap.querySelector('button');
    input.addEventListener('input', updateListingVisibility);
    if (btn) btn.addEventListener('click', updateListingVisibility);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') updateListingVisibility(); });
  }

  /* 分類頁「顯示更多」：預設先顯示 20 筆,每次點擊再多顯示 20 筆,全部顯示後按鈕隱藏。 */
  function initListingLoadMore() {
    var btn = document.getElementById('listingLoadMore');
    var grid = document.getElementById('listingGrid');
    if (!btn || !grid) return;
    btn.addEventListener('click', function () {
      var limit = parseInt(grid.getAttribute('data-visible'), 10) || 20;
      grid.setAttribute('data-visible', String(limit + 20));
      updateListingVisibility();
    });
    updateListingVisibility();
  }

  /* ── 登入機制:前端模擬,無真實後端驗證 ──
     登入狀態存 localStorage（同源跨頁、跨 ../site/ ../studio/ 資料夾共用），
     任何非空用戶名即視為登入成功。header-auth 依狀態動態渲染,取代原本
     「首頁固定訪客態、會員頁固定登入態」的寫死版面;會員限定頁在未登入
     時直接導回首頁。 */
  var AUTH_KEY = 'cms-v5-auth';
  var DEFAULT_BALANCE = '₩1,000,000,000';
  var DEFAULT_POINTS = '0.00';
  var MEMBER_PAGES = ['account.html', 'deposit.html', 'withdrawal.html', 'betting-record.html',
    'deposit-record.html', 'withdrawal-record.html', 'withdrawal-detail.html', 'account-record.html', 'profit-loss.html',
    'personal-info.html', 'security.html', 'change-password.html', 'check-in.html', 'referral.html'];

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  function currentPage() { return location.pathname.split('/').pop() || 'index.html'; }
  /* i18n.js 需在 site.js 之前載入,見各頁 <head>；tr() 只是薄包裝,
     萬一漏載入也不會整頁壞掉,退回原始中文。 */
  function tr(key, fallback) { return window.CMS_I18N ? window.CMS_I18N.t(key) : fallback; }
  function loadAuth() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || null; } catch (e) { return null; }
  }
  function saveAuth(user) {
    try { if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user)); else localStorage.removeItem(AUTH_KEY); } catch (e) {}
  }
  function isLoggedIn() { return !!loadAuth(); }

  /* 訪客態只留「立即註冊／登錄」兩顆按鈕（比照參考站 JOIN／LOGIN 的
     極簡配置），不再像舊版把用戶名/密碼輸入框直接攤在 header 上——
     點「登錄」一律開登入彈窗,帳密輸入收斂到彈窗內完成。JOIN 是實心
     主要按鈕、LOGIN 是純文字連結,視覺層級對齊參考站。 */
  function guestAuthHtml() {
    return '<button type="button" class="py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px disabled:opacity-50 disabled:cursor-default disabled:pointer-events-none disabled:shadow-none btn-accent" data-auth-open="register">' + tr('auth.registerNow', '立即註冊') + '</button>' +
      '<button type="button" class="py-2.25 px-1.5 border border-transparent rounded-full bg-transparent text-text-on-header font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-none transition-[filter,transform] duration-150 hover:text-accent-hi disabled:opacity-50 disabled:cursor-default disabled:pointer-events-none btn-accent ghost" data-auth-open="login">' + tr('auth.login', '登錄') + '</button>';
  }
  function memberAuthHtml(user) {
    return '<a href="account.html" class="flex items-center gap-2 py-3.5 px-6 text-text-mid text-[13px] font-extrabold uppercase tracking-[0.02em] whitespace-nowrap transition-[background,color] duration-150 hover:bg-bg-soft hover:text-white header-nav-link">' + USER_ICON + escapeHtml(user.name) + '</a>' +
      '<span class="text-[11.5px] text-white/60 whitespace-nowrap header-forgot">' + tr('auth.balancePrefix', '餘額：') + escapeHtml(user.balance) + '</span>' +
      '<span class="text-[11.5px] text-white/60 whitespace-nowrap header-forgot">' + tr('auth.pointsPrefix', '點數：') + escapeHtml(user.points || DEFAULT_POINTS) + '</span>' +
      '<button type="button" class="py-2.25 px-1.5 border border-transparent rounded-full bg-white/8 text-text-on-header font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-none transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px btn-accent quiet" data-logout>' + tr('auth.logout', '登出') + '</button>';
  }
  /* 依登入狀態重繪 header-auth,取代原本每頁寫死的訪客/會員版面。
     訪客態的「登錄／立即註冊」一律開對應的登入彈窗完成帳密輸入。 */
  function renderHeaderAuth() {
    var bar = document.querySelector('.header-auth');
    if (!bar) return;
    var user = loadAuth();
    bar.innerHTML = user ? memberAuthHtml(user) : guestAuthHtml();
    if (!user) {
      on(bar.querySelector('[data-auth-open="login"]'), 'click', function () { openAuthModal('login'); });
      on(bar.querySelector('[data-auth-open="register"]'), 'click', function () { openAuthModal('register'); });
    }
  }
  // header-auth 是常駐可見的動態區塊,換語系時要立即重繪；其餘彈窗/選單
  // 本來就是每次開啟才重新產生 HTML,下次開啟自然是當前語系,不需另外處理。
  on(document, 'cms-v5:locale-changed', function () {
    renderHeaderAuth();
    if (currentPage() === 'withdrawal.html') renderWithdrawalUI();
  });
  function doLogin(name) {
    saveAuth({ name: name || 'meqomcao', balance: DEFAULT_BALANCE, points: DEFAULT_POINTS });
    renderHeaderAuth();
  }
  function doLogout() {
    saveAuth(null);
    if (MEMBER_PAGES.indexOf(currentPage()) !== -1) { location.href = 'index.html'; return; }
    renderHeaderAuth();
  }
  /* 會員限定頁在未登入時直接導回首頁;訪客可瀏覽的頁面不受影響。
     在 studio 的 iframe 預覽中略過此導向,否則設計後台無法預覽會員頁。 */
  function initAuthGuard() {
    if (window !== window.top) return;
    if (MEMBER_PAGES.indexOf(currentPage()) !== -1 && !isLoggedIn()) location.href = 'index.html';
  }
  /* 個人資料頁的「暱稱」要跟 header 顯示的登入名稱同一個來源(loadAuth().name),
     不能各自寫死一份,否則登入名稱一改兩處就對不上。 */
  function initPersonalInfoNickname() {
    var el = document.querySelector('[data-pi-nickname]');
    if (!el) return;
    var user = loadAuth();
    if (user && user.name) el.textContent = user.name;
  }
  /* 登出按鈕散落在會員頁 header／安全中心／手機選單,事件代理掛在
     document,手機選單是點擊 hamburger 後才動態插入 DOM,逐一綁定會
     抓不到後來才出現的登出按鈕。 */
  function initMemberLogout() {
    on(document, 'click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-logout]');
      if (!btn) return;
      doLogout();
    });
  }

  /* 全螢幕/遮罩型 overlay 開啟時鎖住背景捲動。計數器管理,避免多個
     overlay 疊開時互相解鎖;實際捲動的是 document.scrollingElement(=<html>),
     只鎖 body 蓋不住。 */
  var scrollLockCount = 0;
  function lockScroll() {
    if (scrollLockCount === 0) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
    scrollLockCount++;
  }
  function unlockScroll() {
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }

  var USER_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  /* ── 手機版全螢幕選單:header 漢堡鍵跟底部 tabbar「選單」鍵是兩個各自
     獨立目的的選單,不是同一顆——漢堡鍵開的是主要遊戲分類導覽（複製桌面
     .header-nav,避免另外維護一份重複資料）；tabbar「選單」開的是「我的
     帳戶」會員專區捷徑清單,icon 沿用 .member-sidebar-link／FAQ 連結既有
     的 svg path。兩者共用同一套 overlay/footer 渲染邏輯,只有 nav 清單
     內容不同。 ── */
  /* 左側會員選單與手機「Menu」選單共用這一份資料（以 v3 側欄為準：選單／活動／我的帳戶，
     頂部儲值／提款兩顆按鈕），改這裡兩邊會同步。 */
  var MEMBER_NAV = {
    actions: [
      { href: 'deposit.html', key: 'nav.deposit', fb: '儲值', primary: true },
      { href: 'withdrawal.html', key: 'sidebar.withdrawal', fb: '提款' }
    ],
    groups: [
      { key: 'nav.menu', fb: '選單', items: [
      { href: 'index.html', key: 'nav.lobby', fb: '大廳', icon: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z"/>' },
      { href: 'hot-games.html', key: 'nav.electronic', fb: '電子遊戲', icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>' },
      { href: 'mini-games.html', key: 'game.miniGames', fb: '小遊戲', icon: '<path d="M7 8h10a4 4 0 0 1 3.8 5.2l-1.1 3.4a2.2 2.2 0 0 1-3.5 1.1L14.5 16h-5l-1.7 1.7a2.2 2.2 0 0 1-3.5-1.1l-1.1-3.4A4 4 0 0 1 7 8Z"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="18" cy="14" r=".8" fill="currentColor" stroke="none"/>' },
      { href: 'slot.html', key: 'nav.slots', fb: '老虎機', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h3v6H7zM14 9h3v6h-3z"/>' },
      { href: 'sport.html', key: 'nav.sport', fb: '體育', icon: '<circle cx="12" cy="12" r="9"/><path d="m12 3 2.5 6M21 12l-6 2.5M12 21l-2.5-6M3 12l6-2.5"/>' },
      { href: 'live.html', key: 'nav.live', fb: '真人娛樂', icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>' },
      { href: 'fish.html', key: 'nav.fish', fb: '捕魚達人', icon: '<path d="M4 12c3-4 8-5 12-4l4-2v12l-4-2c-4 1-9 0-12-4Z"/>' },
      { href: 'promotion.html', key: 'nav.promotion', fb: '優惠活動', icon: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13h18"/>' },
      { href: 'mall.html', key: 'nav.Mall', fb: '商城', icon: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>' },
      ] },
      { key: 'nav.Event', fb: '活動', items: [
      { href: 'summit-limit.html', key: 'nav.SummitLimit', fb: 'Summit Limit', icon: '<path d="M2 20 10 6l4 7 2-3 6 10ZM7 12l3 1.5L13 12M10 6V2h6l-2 1.5L16 5h-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' },
      { href: 'meow-palm.html', key: 'nav.MeowPalm', fb: 'Meow Fu Master', icon: '<path d="M4.2 11V4.2l4.3 2.5a9.6 9.6 0 0 1 7 0l4.3-2.5V11a7.8 8.3 0 1 1-15.6 0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 11.4v.9M15 11.4v.9M9.8 15.2c.8.9 1.6.9 2.2 0 .6.9 1.4.9 2.2 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' },
      { href: 'porter.html', key: 'nav.Porter', fb: 'Porter’s Surprise', icon: '<path fill="currentColor" stroke="none" d="M6.2 13.9C8 12 9 9.8 12 9.8s4 2.2 5.8 4.1c3.7 3.8 1.9 8.1-1.9 7.5-1.4-.2-2.4-.9-3.9-.9s-2.5.7-3.9.9c-3.8.6-5.6-3.7-1.9-7.5Z"/><ellipse fill="currentColor" stroke="none" cx="3.3" cy="9" rx="2.15" ry="3" transform="rotate(-23 3.3 9)"/><ellipse fill="currentColor" stroke="none" cx="9" cy="5" rx="2.15" ry="3" transform="rotate(-9 9 5)"/><ellipse fill="currentColor" stroke="none" cx="15" cy="5" rx="2.15" ry="3" transform="rotate(9 15 5)"/><ellipse fill="currentColor" stroke="none" cx="20.7" cy="9" rx="2.15" ry="3" transform="rotate(23 20.7 9)"/>' },
      { href: 'christmas-star.html', key: 'nav.ChristmasStar', fb: 'Christmas Star', icon: '<path fill="currentColor" stroke="none" d="m12 .7 1.15 2.35 2.6.38-1.88 1.83.44 2.59L12 6.63l-2.31 1.22.44-2.59-1.88-1.83 2.6-.38z"></path><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="m9.55 8.7-3.1 3.65h2.8l-4.2 4.1H8l-4.35 4.1h16.7L16 16.45h2.95l-4.2-4.1h2.8l-3.1-3.65M12 20.55v2.3"></path>' },
      { href: 'sweet-kingdom.html', key: 'nav.SweetKingdom', fb: 'Sweet Kingdom Drop', icon: '<rect x="4" y="3" width="11" height="16" rx="2"></rect><path d="M8 21h9a2 2 0 0 0 2-2V7"></path><path d="M9.5 8l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"></path>' },
      { href: 'card-pack.html', key: 'nav.CardPack', fb: 'Magic Card Pack', icon: '<rect x="4" y="3" width="11" height="16" rx="2"></rect><path d="M8 21h9a2 2 0 0 0 2-2V7"></path><path d="M9.5 8l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"></path>' },
      { href: 'blind-box.html', key: 'nav.BlindBox', fb: 'Genie’s Gift', icon: '<rect x="3" y="7" width="18" height="4" rx="1"></rect><path d="M5 11v9h14v-9"></path><path d="M10 14.2a2 2 0 1 1 2.6 1.9c-.4.1-.6.5-.6.9v.3"></path><path d="M12 19.2h.01"></path>' },
      { href: 'survival-spin.html', key: 'nav.SurvivalSpin', fb: 'Survival Spin', icon: '<circle cx="12" cy="13" r="8"></circle><circle cx="12" cy="13" r="2"></circle><path d="M12 5v6M12 15v6M4 13h6M14 13h6M9.5 1.5h5L12 4.5z"></path>' },
      { href: 'lucky-wheel.html', key: 'nav.LuckyWheel', fb: 'Lucky Wheel', icon: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2.5"></circle><path d="M12 3v6.5M12 14.5V21M3 12h6.5M14.5 12H21M5.6 5.6l4.6 4.6M13.8 13.8l4.6 4.6M18.4 5.6l-4.6 4.6M10.2 13.8l-4.6 4.6"></path>' },
      { href: 'check-in.html', key: 'nav.Check-in', fb: 'Daily Check-in', icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
      ] },
      { key: 'sidebar.myAccount', fb: '我的帳戶', items: [
      { href: 'account.html', key: 'sidebar.overview', fb: '帳戶總覽', icon: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>' },
      { href: 'betting-record.html', key: 'sidebar.bettingRecord', fb: '投注紀錄', icon: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>' },
      { href: 'deposit-record.html', key: 'sidebar.depositRecord', fb: '儲值紀錄', icon: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>' },
      { href: 'mall-record.html', key: 'sidebar.mallRecord', fb: '商城紀錄', icon: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>' },
      { href: 'profit-loss.html', key: 'sidebar.profitLoss', fb: '損益報表', icon: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>' },
      { href: 'withdrawal-record.html', key: 'sidebar.withdrawalRecord', fb: '提款紀錄', icon: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 12v6"/><path d="m15 15-3-3-3 3"/>' },
      { href: 'withdrawal-detail.html', key: 'sidebar.withdrawalDetail', fb: '提款明細', icon: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="M13.3 16.3 15 18"/>' },
      { href: 'account-record.html', key: 'sidebar.accountRecord', fb: '帳戶紀錄', icon: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>' },
      { href: 'personal-info.html', key: 'sidebar.personalInfo', fb: '個人資料', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' },
      { href: 'security.html', key: 'sidebar.security', fb: '安全中心', icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>' },
      { href: 'referral.html', key: 'nav.Referral', fb: 'Referral Center', icon: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M19 8v6M16 11h6"/>' },
      { href: '#', key: 'sidebar.customerService', fb: '客服中心', icon: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>', cs: true },
      { href: 'about.html?tab=faq', key: 'notice.faq', fb: '常見問題', icon: '<circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1.2.9-1.2 1.8"/><path d="M12 17h.01"/>' }
      ] }
    ]
  };
  /* st：各處的樣式（桌機側欄／手機選單），結構相同、只有 class 不同。 */
  function memberNavHtml(st) {
    var page = currentPage();
    var acts = '<div class="' + st.actions + '">' + MEMBER_NAV.actions.map(function (a) {
      return '<a href="' + a.href + '" class="' + (a.primary ? st.btnPrimary : st.btnSecondary) + '" data-i18n="' + a.key + '">' + tr(a.key, a.fb) + '</a>';
    }).join('') + '</div>';
    return acts + MEMBER_NAV.groups.map(function (g, gi) {
      var links = g.items.map(function (item) {
        var active = !item.cs && item.href.split('?')[0] === page;
        return st.item(item, active, tr(item.key, item.fb));
      }).join('');
      return '<div class="group/mg" data-member-group><button type="button" class="' + st.head(gi) + '" data-member-group-toggle aria-expanded="true"><span data-i18n="' + g.key + '">' + tr(g.key, g.fb) + '</span><svg class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-[.is-collapsed]/mg:-rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>' +
        '<div class="' + st.list(gi) + ' group-[.is-collapsed]/mg:hidden">' + links + '</div></div>';
    }).join('');
  }
  function memberNavAttrs(item) {
    return 'href="' + item.href + '"' + (item.cs ? ' data-cs-open' : '');
  }
  var MEMBER_SIDEBAR_STYLE = {
    actions: 'flex gap-2 px-1 pb-2.5',
    btnPrimary: 'flex-1 text-center py-2 px-1.5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[12.5px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter] duration-150 hover:brightness-[1.06]',
    btnSecondary: 'flex-1 text-center py-2 px-1.5 border border-line rounded-full bg-white/8 text-accent-hi font-extrabold text-[12.5px] uppercase tracking-[0.02em] whitespace-nowrap transition-[filter] duration-150 hover:brightness-[1.06]',
    head: function (gi) { return 'flex w-full items-center justify-between px-3 pb-1.5 bg-transparent border-0 text-[12px] font-bold text-text-dim cursor-pointer hover:text-text' + (gi ? ' pt-3' : ' pt-1'); },
    list: function () { return 'flex flex-col gap-1'; },
    item: function (item, active, label) {
      return '<a ' + memberNavAttrs(item) + ' class="' + (active ? 'flex items-center gap-2.5 py-2.5 px-3 rounded-md text-[13.5px] font-bold transition-[background,color] duration-150 bg-[image:var(--accent-grad)] text-accent-ink member-sidebar-link active' : 'flex items-center gap-2.5 py-2.5 px-3 rounded-md text-[13.5px] font-bold transition-[background,color] duration-150 text-text-mid hover:bg-bg-soft hover:text-text member-sidebar-link') + '"><svg class="w-4.5 h-4.5 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + item.icon + '</svg><span data-i18n="' + item.key + '">' + label + '</span></a>';
    }
  };
  function renderMemberSidebar() {
    var el = document.querySelector('[data-member-nav]');
    if (el) el.innerHTML = memberNavHtml(MEMBER_SIDEBAR_STYLE);
  }
  var mobileMenuRoot = null;
  /* 漢堡鈕在選單開啟時要變成 X,關閉時要換回三線 icon;innerHTML 直接
     整顆換掉,不額外疊 class 控制顯示/隱藏兩組 svg。 */
  var HAMBURGER_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  var CLOSE_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  function closeMobileMenu() {
    if (!mobileMenuRoot) return;
    mobileMenuRoot.remove();
    mobileMenuRoot = null;
    unlockScroll();
    var trigger = document.querySelector('.header-menu-trigger');
    if (trigger) { trigger.innerHTML = HAMBURGER_ICON; trigger.setAttribute('aria-expanded', 'false'); }
  }
  /* 選單改成貼齊 header 右下角的收合面板(比照參考站的漢堡選單樣式),
     不再是蓋滿整個畫面的全螢幕抽屜——面板掛在 .site-header 底下用
     position:absolute 定位,scrim 只負責接住「點外面關閉」,本身透明
     不遮蔽頁面內容。 */
  function openMobileOverlay(navHtml) {
    closeMobileMenu();
    var header = document.querySelector('.site-header');
    if (!header) return;
    var mobileUser = loadAuth();
    var footHtml = mobileUser
      ? '<div class="flex items-center gap-2.5 pt-1.5 pb-3.5 text-[13.5px] font-bold text-text [&_svg]:w-5.5 [&_svg]:h-5.5 [&_svg]:text-accent-hi header-menu-account">' + USER_ICON + '<span>' + escapeHtml(mobileUser.name) + '・' + tr('auth.balancePrefix', '餘額：') + escapeHtml(mobileUser.balance) + '</span></div>' +
        '<button type="button" class="block w-full text-center no-underline mb-2 py-2.25 px-1.5 border border-transparent rounded-full bg-bg-panel text-accent-hi font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-none transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px btn-accent quiet" data-logout>' + tr('auth.logout', '登出') + '</button>'
      : '<button type="button" class="block w-full text-center no-underline mb-2 py-2.25 px-1.5 border border-transparent rounded-full bg-bg-panel text-accent-hi font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-none transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px btn-accent quiet" data-mobile-login>' + tr('auth.login', '登錄') + '</button>' +
        '<button type="button" class="block w-full text-center no-underline mb-2 py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px btn-accent" data-mobile-register>' + tr('auth.registerNow', '立即註冊') + '</button>';
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed inset-0 z-[10001] bg-transparent header-menu-scrim" data-mobile-overlay></div>' +
      '<div class="absolute top-full right-0 z-[10002] w-full max-w-[560px] max-h-[calc(100vh-72px)] max-[600px]:max-w-full flex flex-col bg-bg border border-line border-t-0 shadow-card overflow-hidden header-menu-panel">' +
      '<nav class="flex flex-col flex-1 min-h-0 overflow-y-auto header-menu-nav">' + navHtml + '</nav>' +
      '<div class="pt-3.5 px-5 pb-5 border-t border-line shrink-0 header-menu-foot">' + footHtml + '</div>' +
      '</div>';
    mobileMenuRoot = document.createElement('div');
    mobileMenuRoot.className = 'header-menu-root';
    while (wrap.firstChild) mobileMenuRoot.appendChild(wrap.firstChild);
    header.appendChild(mobileMenuRoot);
    // 面板固定撐到視窗底（扣掉 header 實際高度，header 可能因會員態分兩行而變高），
    // 底部帳戶區固定在面板最下方，分組收合或內容較短時面板高度都不變。
    var panelH = 'calc(100vh - ' + header.offsetHeight + 'px)';
    mobileMenuRoot.querySelector('.header-menu-panel').style.height = panelH;
    mobileMenuRoot.querySelector('.header-menu-panel').style.maxHeight = panelH;
    Array.prototype.slice.call(mobileMenuRoot.querySelectorAll('[data-cs-open]')).forEach(function (a) {
      on(a, 'click', function (e) { e.preventDefault(); closeMobileMenu(); openCsModal(); });
    });
    lockScroll();
    var trigger = document.querySelector('.header-menu-trigger');
    if (trigger) { trigger.innerHTML = CLOSE_ICON; trigger.setAttribute('aria-expanded', 'true'); }
    on(mobileMenuRoot.querySelector('[data-mobile-overlay]'), 'click', closeMobileMenu);
    var loginBtn = mobileMenuRoot.querySelector('[data-mobile-login]');
    var registerBtn = mobileMenuRoot.querySelector('[data-mobile-register]');
    if (loginBtn) on(loginBtn, 'click', function () { closeMobileMenu(); openAuthModal('login'); });
    if (registerBtn) on(registerBtn, 'click', function () { closeMobileMenu(); openAuthModal('register'); });
  }
  /* 漢堡選單的主分類改成 3 欄 icon 卡片網格(對齊參考站選單的圖示方塊
     配置)，而不是像 .mobile-menu-link 那樣一行一個的直向清單。 */
  function openHeaderMenu() {
    if (mobileMenuRoot) { closeMobileMenu(); return; }
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.header-nav .header-nav-link'));
    var navHtml = '<div class="grid grid-cols-3 gap-2.5 p-3.5 header-menu-grid">' + navLinks.map(function (a) {
      return '<a href="' + a.getAttribute('href') + '" class="flex flex-col items-center gap-2 py-4 px-1.5 rounded-md bg-bg-panel border border-line text-[12px] font-bold text-text text-center [&.active]:bg-[image:var(--accent-grad)] [&.active]:border-transparent [&.active]:text-accent-ink [&_svg]:w-6 [&_svg]:h-6 [&_svg]:text-text-mid [&_svg]:shrink-0 [&.active_svg]:text-accent-ink header-menu-grid-item' + (a.classList.contains('active') ? ' active' : '') + '">' + a.innerHTML + '</a>';
    }).join('') + '</div>';
    openMobileOverlay(navHtml);
  }
  /* 會員捷徑清單項目較多(10 項)，改成兩欄文字清單＋右側 chevron，
     對齊參考站選單第二段「更多功能」清單的樣式，跟上方 icon 網格
     區隔出不同的資訊密度層級。 */
  /* 手機「Menu」選單：跟左側會員選單同一份 MEMBER_NAV，只換成兩欄卡片的樣式。 */
  var MEMBER_MENU_STYLE = {
    actions: 'flex gap-2 pt-3.5 px-3.5',
    btnPrimary: 'flex-1 text-center py-2 px-1.5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[12.5px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter] duration-150 hover:brightness-[1.06]',
    btnSecondary: 'flex-1 text-center py-2 px-1.5 border border-line rounded-full bg-white/8 text-accent-hi font-extrabold text-[12.5px] uppercase tracking-[0.02em] whitespace-nowrap transition-[filter] duration-150 hover:brightness-[1.06]',
    head: function (gi) { return 'flex w-full items-center justify-between ' + (gi ? 'pt-4' : 'pt-3.5') + ' px-3.5 pb-2 bg-transparent border-0 text-[12px] leading-[inherit] font-bold text-text-dim cursor-pointer hover:text-text header-menu-section'; },
    list: function (gi) { return 'grid grid-cols-2 gap-2 pt-0 px-3.5 ' + (gi === MEMBER_NAV.groups.length - 1 ? 'pb-3.5' : 'pb-0') + ' header-menu-list'; },
    item: function (item, active, label) {
      return '<a ' + memberNavAttrs(item) + ' class="flex items-center justify-between gap-1.5 p-3 rounded-md bg-bg-panel border border-line text-[12.5px] font-bold text-text [&.active]:text-accent-hi [&.active]:border-accent-hi [&.active_.chevron]:text-accent-hi header-menu-list-item' + (active ? ' active' : '') + '"><span data-i18n="' + item.key + '">' + label + '</span><svg class="w-3.5 h-3.5 text-text-dim shrink-0 chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></a>';
    }
  };
  function openMemberMenu() {
    if (mobileMenuRoot) { closeMobileMenu(); return; }
    openMobileOverlay(memberNavHtml(MEMBER_MENU_STYLE));
  }
  function initHeaderMobileMenu() {
    on(document.querySelector('.header-menu-trigger'), 'click', openHeaderMenu);
    Array.prototype.slice.call(document.querySelectorAll('.mobile-tabbar-menu')).forEach(function (btn) {
      on(btn, 'click', openMemberMenu);
    });
  }

  /* ── 登入／註冊彈窗:前端模擬,不檢查密碼是否正確,送出即視為登入成功
     （與 header 上的即時登入共用 doLogin）。 ── */
  var authModalRoot = null;
  function closeAuthModal() { if (authModalRoot) { authModalRoot.remove(); authModalRoot = null; unlockScroll(); } }
  function authModalBodyHtml(mode) {
    var isRegister = mode === 'register';
    return (
      '<div class="flex gap-2 mb-4 auth-modal-tabs">' +
      '<button type="button" class="flex-1 py-2.25 text-center rounded-full border border-line text-[13px] font-bold text-text-mid [&.active]:bg-[image:var(--accent-grad)] [&.active]:border-transparent [&.active]:text-accent-ink auth-modal-tab' + (isRegister ? '' : ' active') + '" data-auth-switch="login">' + tr('auth.login', '登錄') + '</button>' +
      '<button type="button" class="flex-1 py-2.25 text-center rounded-full border border-line text-[13px] font-bold text-text-mid [&.active]:bg-[image:var(--accent-grad)] [&.active]:border-transparent [&.active]:text-accent-ink auth-modal-tab' + (isRegister ? ' active' : '') + '" data-auth-switch="register">' + tr('auth.register', '註冊') + '</button>' +
      '</div>' +
      '<div class="mb-4 form-field"><label class="block text-[13px] font-bold text-text mb-1.5 form-label">' + tr('auth.usernameLabel', '用戶名') + '</label><input type="text" class="w-full py-3 px-3.5 rounded-md border border-line bg-bg text-[14px] text-text form-input" placeholder="' + tr('auth.usernameInputPlaceholder', '請輸入用戶名') + '" data-auth-username></div>' +
      '<div class="mb-4 form-field"><label class="block text-[13px] font-bold text-text mb-1.5 form-label">' + tr('auth.passwordLabel', '密碼') + '</label><input type="password" class="w-full py-3 px-3.5 rounded-md border border-line bg-bg text-[14px] text-text form-input" placeholder="' + tr('auth.passwordInputPlaceholder', '請輸入密碼') + '"></div>' +
      (isRegister ? '<div class="mb-4 form-field"><label class="block text-[13px] font-bold text-text mb-1.5 form-label">' + tr('auth.confirmPasswordLabel', '確認密碼') + '</label><input type="password" class="w-full py-3 px-3.5 rounded-md border border-line bg-bg text-[14px] text-text form-input" placeholder="' + tr('auth.confirmPasswordPlaceholder', '請再次輸入密碼') + '"></div>' : '') +
      '<a href="#" class="py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px block w-full text-center no-underline mt-1.5 btn-accent auth-modal-submit" data-auth-submit>' + (isRegister ? tr('auth.register', '註冊') : tr('auth.login', '登錄')) + '</a>'
    );
  }
  function openAuthModal(mode) {
    closeAuthModal();
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed inset-0 z-[10002] flex items-center justify-center bg-black/72 p-5 auth-modal-overlay" data-auth-overlay>' +
      '<div class="w-full max-w-[380px] rounded-lg bg-bg text-text shadow-card overflow-hidden auth-modal-box">' +
      '<div class="flex items-center justify-between py-4 px-5 border-b border-line auth-modal-head"><h3 class="m-0 text-[16px] font-extrabold text-text auth-modal-title" data-auth-title></h3>' +
      '<button type="button" class="w-7 h-7 grid place-items-center rounded-full text-text-mid hover:bg-bg-panel auth-modal-close" aria-label="' + tr('cs.chatClose', '關閉') + '" data-auth-close><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="p-5 auth-modal-body" data-auth-body></div>' +
      '</div></div>';
    authModalRoot = wrap.firstElementChild;
    document.body.appendChild(authModalRoot);
    lockScroll();
    on(authModalRoot, 'click', function (e) { if (e.target === authModalRoot) closeAuthModal(); });
    on(authModalRoot.querySelector('[data-auth-close]'), 'click', closeAuthModal);
    function render(m) {
      authModalRoot.querySelector('[data-auth-title]').textContent = m === 'register' ? tr('auth.register', '註冊') : tr('auth.login', '登錄');
      var body = authModalRoot.querySelector('[data-auth-body]');
      body.innerHTML = authModalBodyHtml(m);
      Array.prototype.slice.call(body.querySelectorAll('[data-auth-switch]')).forEach(function (tab) {
        on(tab, 'click', function () { render(tab.getAttribute('data-auth-switch')); });
      });
      on(body.querySelector('[data-auth-submit]'), 'click', function (e) {
        e.preventDefault();
        var nameInput = body.querySelector('[data-auth-username]');
        doLogin(nameInput && nameInput.value);
        closeAuthModal();
      });
    }
    render(mode || 'login');
  }

  /* ── 客服彈窗 ── */
  var csModalRoot = null;
  function closeCsModal() { if (csModalRoot) { csModalRoot.remove(); csModalRoot = null; unlockScroll(); } }
  function openCsModal() {
    if (csModalRoot) return;
    var rows = [
      { icon: '<path d="M21 12c0 4.4-4 8-9 8a10 10 0 0 1-3.6-.7L3 21l1.4-4.5A8 8 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8Z"/>', title: tr('cs.liveChatTitle', '線上客服'), desc: tr('cs.liveChatDesc', '24 小時即時支援') },
      { icon: '<path d="m22 2-7 20-4-9-9-4Z"/>', title: tr('cs.telegramTitle', 'Telegram 頻道'), desc: tr('cs.telegramDesc', '最新活動與公告') },
      { icon: '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>', title: tr('cs.emailTitle', 'Email 信箱'), desc: 'support@bet100.gg' },
    ];
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed inset-0 z-[10002] flex items-center justify-center bg-black/72 p-5 cs-modal-overlay" data-cs-overlay>' +
      '<div class="w-full max-w-[340px] rounded-lg bg-bg text-text shadow-card overflow-hidden cs-modal-box">' +
      '<div class="flex items-center justify-between py-4 px-5 border-b border-line cs-modal-head"><h3 class="m-0 text-[15.5px] font-extrabold text-text cs-modal-title">' + tr('cs.title', '聯絡客服') + '</h3>' +
      '<button type="button" class="w-7 h-7 grid place-items-center rounded-full text-text-mid hover:bg-bg-panel cs-modal-close" aria-label="' + tr('cs.chatClose', '關閉') + '" data-cs-close><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="p-2.5 cs-modal-body">' +
      rows.map(function (r) {
        return '<a href="#" class="flex items-center gap-3 p-3 rounded-md no-underline hover:bg-bg-panel cs-opt"><span class="w-9 h-9 rounded-full grid place-items-center bg-[image:var(--accent-grad)] text-accent-ink shrink-0 cs-opt-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' + r.icon + '</svg></span>' +
          '<span class="cs-opt-text"><strong class="block text-[13.5px] text-text">' + r.title + '</strong><small class="text-[12px] text-text-dim">' + r.desc + '</small></span></a>';
      }).join('') +
      '</div></div></div>';
    csModalRoot = wrap.firstElementChild;
    document.body.appendChild(csModalRoot);
    lockScroll();
    on(csModalRoot, 'click', function (e) { if (e.target === csModalRoot) closeCsModal(); });
    on(csModalRoot.querySelector('[data-cs-close]'), 'click', closeCsModal);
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
    dock.className = 'contents max-[720px]:flex max-[720px]:fixed max-[720px]:right-0 max-[720px]:top-1/2 max-[720px]:-translate-y-1/2 max-[720px]:items-center max-[720px]:z-[900] group/qrd';
    var handle = document.createElement('button');
    handle.type = 'button';
    handle.className = 'hidden max-[720px]:grid h-12 w-5 place-items-center rounded-l-xl border border-r-0 cursor-pointer touch-none bg-[var(--panel-glass)] border-line-hi text-text-mid shadow-card [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)]';
    handle.setAttribute('data-qr-dock-toggle', '');
    handle.setAttribute('aria-expanded', 'true');
    handle.setAttribute('aria-label', tr('mobileTabbar.ariaLabel', '快捷選單'));
    handle.setAttribute('data-i18n-aria', 'mobileTabbar.ariaLabel');
    handle.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="rotate-180 transition-transform group-[.is-collapsed]/qrd:rotate-0" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>';
    rail.parentElement.insertBefore(dock, rail);
    if (document.getElementById('luckyWheelFrame')) {
      dock.classList.add('is-collapsed');
      handle.setAttribute('aria-expanded', 'false');
    }
    dock.appendChild(handle);
    dock.appendChild(rail);
    rail.className += ' max-[720px]:static max-[720px]:translate-y-0 max-[720px]:[transform:none] max-[720px]:gap-2.5 max-[720px]:p-1.5 max-[720px]:rounded-[27px_0_0_27px] max-[720px]:border-r-0 max-[720px]:group-[.is-collapsed]/qrd:hidden';
    var POS_KEY = 'cms-v5-qr-rail-y';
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

  function initCsTriggers() {
    /* [data-cs-open]：任何元素只要掛這個屬性都能開客服彈窗（首頁公告列
       「線上客服」連結即用此屬性),不綁定特定 class。quick-rail 的「線上
       客服」則改開右下角對話視窗(chat widget),兩者是不同入口。 */
    Array.prototype.slice.call(document.querySelectorAll('[data-cs-open]')).forEach(function (btn) {
      on(btn, 'click', function (e) { e.preventDefault(); openCsModal(); });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-chat-open]')).forEach(function (btn) {
      on(btn, 'click', function (e) { e.preventDefault(); openChatWidget(); });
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
    row.className = 'flex items-end gap-2 max-w-[88%]' + (isBot ? '' : ' self-end flex-row-reverse') + ' chat-msg chat-msg-' + kind;
    row.innerHTML = (isBot ? '<img src="logo.png" class="w-5.5 h-5.5 rounded-full bg-bg-panel object-contain p-0.5 shrink-0 chat-msg-avatar" alt="">' : '') +
      '<div class="py-2.25 px-3 rounded-[14px] text-[13px] leading-[1.5] ' + (isBot ? 'rounded-bl-[4px] bg-bg-panel text-text' : 'rounded-br-[4px] bg-[image:var(--accent-grad)] text-accent-ink') + ' chat-bubble"></div>';
    row.querySelector('.chat-bubble').textContent = text;
    body.appendChild(row);
    scrollChatToBottom();
  }
  function openChatWidget() {
    if (chatWidgetRoot) { chatWidgetRoot.classList.remove('is-minimized'); return; }
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed right-4.5 bottom-4.5 z-[10003] w-80 max-w-[calc(100vw-36px)] max-[520px]:right-2.5 max-[520px]:bottom-2.5 max-[520px]:w-[calc(100vw-20px)] rounded-lg bg-bg text-text shadow-card overflow-hidden flex flex-col group chat-widget" data-chat-widget>' +
      '<div class="flex items-center gap-2.5 py-3.5 pr-3.5 pl-4 bg-[image:var(--accent-grad)] text-accent-ink chat-widget-head">' +
      '<img src="logo.png" class="w-8 h-8 rounded-full bg-white object-contain p-0.75 shrink-0 chat-widget-avatar" alt="">' +
      '<div class="flex-1 min-w-0 chat-widget-head-text"><strong class="block text-[14px]">' + tr('cs.liveChatTitle', '線上客服') + '</strong>' +
      '<span class="flex items-center gap-1.25 text-[11.5px] opacity-85 chat-widget-status"><i class="w-1.5 h-1.5 rounded-full bg-[#3ddc84] inline-block"></i>' + tr('cs.chatOnline', '線上') + '</span></div>' +
      '<button type="button" class="w-6.5 h-6.5 shrink-0 grid place-items-center rounded-full text-inherit hover:bg-white/22 chat-widget-min" data-chat-min aria-label="' + tr('cs.chatMinimize', '縮小') + '">–</button>' +
      '<button type="button" class="w-6.5 h-6.5 shrink-0 grid place-items-center rounded-full text-inherit hover:bg-white/22 chat-widget-close" data-chat-close aria-label="' + tr('cs.chatClose', '關閉') + '">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '</div>' +
      '<div class="p-3.5 max-h-80 overflow-y-auto flex flex-col gap-2.5 group-[.is-minimized]:hidden chat-widget-body" data-chat-body></div>' +
      '<form class="flex items-center gap-2 py-2.5 px-3 border-t border-line group-[.is-minimized]:hidden chat-widget-form" data-chat-form>' +
      '<input type="text" class="flex-1 min-w-0 border border-line rounded-full py-2 px-3.5 text-[13px] bg-bg-panel text-text" data-chat-input placeholder="' + tr('cs.chatPlaceholder', '輸入訊息…') + '" autocomplete="off">' +
      '<button type="submit" class="w-8.5 h-8.5 shrink-0 rounded-full grid place-items-center bg-[image:var(--accent-grad)] text-accent-ink" aria-label="' + tr('cs.chatSend', '傳送') + '"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 9-18 9 4-9Z"/></svg></button>' +
      '</form></div>';
    chatWidgetRoot = wrap.firstElementChild;
    document.body.appendChild(chatWidgetRoot);
    appendChatMsg('bot', tr('cs.chatGreeting', '您好，有什麼能為您服務的嗎？客服人員將盡快為您回覆。'));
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
        if (chatWidgetRoot) appendChatMsg('bot', tr('cs.chatAutoReply', '感謝您的訊息，客服人員將盡快回覆，請稍候。'));
      }, 700);
    });
  }

  /* 關於我們頁：頁籤切換 + FAQ 手風琴。支援 ?tab= 帶入指定分頁,
     讓其他頁面（如首頁公告列「常見問題」）可以直接連到對應分頁。 */
  function initAboutTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.about-tab'));
    if (!tabs.length) return;
    function activate(tab) {
      tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
      var target = tab.getAttribute('data-about-tab');
      Array.prototype.slice.call(document.querySelectorAll('.about-panel')).forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-about-panel') !== target;
      });
    }
    tabs.forEach(function (tab) { on(tab, 'click', function () { activate(tab); }); });
    var wanted = new URLSearchParams(location.search).get('tab');
    var match = wanted && tabs.filter(function (t) { return t.getAttribute('data-about-tab') === wanted; })[0];
    if (match) activate(match);
  }
  function initFaqAccordion() {
    Array.prototype.slice.call(document.querySelectorAll('.faq-trigger')).forEach(function (btn) {
      on(btn, 'click', function () { btn.closest('.faq-card').classList.toggle('open'); });
    });
  }

  /* 體育串關展開列（目前只有 betting-record.html 有 .rt-parlay-toggle，
     其餘頁面 querySelectorAll 拿到空集合安全跳過）。展開/收合純粹是
     .rt-parlay-row 切 open class，子表顯示交給 CSS 的相鄰兄弟選擇器
     （.rt-parlay-row.open + .rt-parlay-detail），比照 .faq-card 寫法。 */
  function initBetRecordParlayRows() {
    Array.prototype.slice.call(document.querySelectorAll('.rt-parlay-toggle')).forEach(function (btn) {
      on(btn, 'click', function () {
        var row = btn.closest('.rt-parlay-row');
        if (!row) return;
        var open = row.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* 儲值／提款頁：付款方式頁籤 + 金額快選按鈕。兩頁共用同一套 class
     （pay-tabs/pay-amount-grid/pay-field），金額輸入框在標記中緊接於金額
     grid 之後，用 nextElementSibling 取得對應欄位。 */
  function initPayTabs() {
    Array.prototype.slice.call(document.querySelectorAll('.pay-tabs')).forEach(function (group) {
      var tabs = Array.prototype.slice.call(group.querySelectorAll('.pay-tab'));
      tabs.forEach(function (tab) {
        on(tab, 'click', function () {
          tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        });
      });
    });
  }
  function initPayAmount() {
    Array.prototype.slice.call(document.querySelectorAll('.pay-amount-grid')).forEach(function (grid) {
      var btns = Array.prototype.slice.call(grid.querySelectorAll('.pay-amount-btn'));
      var field = grid.nextElementSibling;
      if (!field || !field.classList.contains('pay-field')) field = null;
      btns.forEach(function (btn) {
        on(btn, 'click', function () {
          btns.forEach(function (b) { b.classList.toggle('selected', b === btn); });
          if (field) field.value = '₩ ' + btn.textContent.trim();
        });
      });
    });
  }

  /* 通用結果/表單彈窗:外殼沿用 .auth-modal-* class(純容器樣式,登入彈窗與
     這裡的儲值/提款流程共用,不含 auth 專屬邏輯)。 */
  var payModalRoot = null;
  function closePayModal() { if (payModalRoot) { payModalRoot.remove(); payModalRoot = null; unlockScroll(); } }
  function openPayModal(title, bodyHtml) {
    closePayModal();
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="fixed inset-0 z-[10002] flex items-center justify-center bg-black/72 p-5 auth-modal-overlay" data-pay-overlay>' +
      '<div class="w-full max-w-[380px] rounded-lg bg-bg text-text shadow-card overflow-hidden auth-modal-box">' +
      '<div class="flex items-center justify-between py-4 px-5 border-b border-line auth-modal-head"><h3 class="m-0 text-[16px] font-extrabold text-text auth-modal-title">' + title + '</h3>' +
      '<button type="button" class="w-7 h-7 grid place-items-center rounded-full text-text-mid hover:bg-bg-panel auth-modal-close" aria-label="' + tr('cs.chatClose', '關閉') + '" data-pay-close><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="p-5 auth-modal-body">' + bodyHtml + '</div>' +
      '</div></div>';
    payModalRoot = wrap.firstElementChild;
    document.body.appendChild(payModalRoot);
    lockScroll();
    on(payModalRoot, 'click', function (e) { if (e.target === payModalRoot) closePayModal(); });
    on(payModalRoot.querySelector('[data-pay-close]'), 'click', closePayModal);
    return payModalRoot;
  }
  function simplePayModal(title, message) {
    var root = openPayModal(title, '<p class="text-[13.5px] leading-[1.8] text-text-mid m-0 last:mb-0 about-text">' + message + '</p><button type="button" class="py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px block w-full btn-accent">' + tr('common.confirm', '確定') + '</button>');
    on(root.querySelector('.auth-modal-body .btn-accent'), 'click', closePayModal);
    return root;
  }

  /* 儲值送出流程:銀行卡先給轉帳資訊、LinePay/USDT 先給收款位址,使用者按
     「已完成」才算成功——純前端模擬,不接真實金流。 */
  var PAY_ADDR = { linepay: 'https://line.example/pay/8f3c1a92b7d4e05f', trc20: 'TXk9YmR2pQ7sN3vB1cE6hK8jL0tUw', erc20: '0x8f3c1a92b7d4e05fA1cE6hK8jL0tUw12' };
  function payMethodId(root) {
    var act = (root || document).querySelector('.pay-tabs .pay-tab.active');
    var label = act ? act.textContent.trim() : tr('pay.bankCard', '銀行卡');
    if (/LinePay/i.test(label)) return 'linepay';
    if (/TRC20/i.test(label)) return 'trc20';
    if (/ERC20/i.test(label)) return 'erc20';
    return 'bank';
  }
  function depositSuccessModal() {
    simplePayModal(tr('dp.successTitle', '儲值成功'), tr('dp.successMessage', '您的儲值申請已送出，請至「儲值紀錄」查看處理進度。'));
  }
  /* 示意用 QR Code:固定 seed 產生,只求視覺像 QR(三個定位角 + 隨機模組),
     不編碼真實內容,純介面展示。 */
  function fakeQrModules() {
    var s = '', seed = 7;
    function finder(x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#0b0e13"></rect><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"></rect><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#0b0e13"></rect>';
    }
    s += finder(0, 0) + finder(22, 0) + finder(0, 22);
    for (var y = 0; y < 29; y++) for (var x = 0; x < 29; x++) {
      if ((x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20)) continue;
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      if ((seed >> 16) % 100 < 46) s += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#0b0e13"></rect>';
    }
    return s;
  }
  function depositStepModal(methodId, amountVal) {
    var isBank = methodId === 'bank';
    var body;
    if (isBank) {
      body =
        '<div class="flex items-center gap-3 py-2.5 border-b border-line text-[13.5px] font-semibold text-text bank-row"><span>' + escapeHtml(tr('dp.receivingBank', '收款銀行')) + '</span><strong class="ml-auto">國民銀行</strong></div>' +
        '<div class="flex items-center gap-3 py-2.5 border-b border-line text-[13.5px] font-semibold text-text bank-row"><span>' + escapeHtml(tr('dp.receivingAccount', '收款帳號')) + '</span><strong class="ml-auto font-mono mono">881-234-567890</strong></div>' +
        '<div class="flex items-center gap-3 py-2.5 border-b-0 text-[13.5px] font-semibold text-text bank-row"><span>' + escapeHtml(tr('dp.depositAmountLabel', '儲值金額')) + '</span><strong class="ml-auto">' + escapeHtml(amountVal) + '</strong></div>' +
        '<p class="text-[12px] text-text-dim m-0 mb-4 pay-note">' + escapeHtml(tr('dp.transferNote', '完成轉帳後請點擊下方按鈕，系統將盡快為您確認入帳。')) + '</p>' +
        '<button type="button" class="py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px block w-full btn-accent" data-pay-done>' + escapeHtml(tr('dp.transferDoneBtn', '我已完成轉帳')) + '</button>';
    } else {
      var addr = PAY_ADDR[methodId] || PAY_ADDR.linepay;
      var addrLabel = methodId === 'linepay' ? tr('dp.paymentUrl', '付款網址') : tr('dp.receivingAddress', '收款地址');
      body =
        '<p class="text-[13.5px] leading-[1.8] text-text-mid m-0 last:mb-0 about-text">' + escapeHtml(tr('dp.scanPayDesc', '請使用手機掃描下方 QR Code，或複製{label}完成付款。').replace('{label}', addrLabel)) + '</p>' +
        '<div class="text-center mb-3.5"><svg width="176" height="176" viewBox="0 0 29 29" shape-rendering="crispEdges" role="img" aria-label="' + tr('pay.qrCodeLabel', '付款 QR Code') + '"><rect width="29" height="29" fill="#fff"></rect>' + fakeQrModules() + '</svg></div>' +
        '<label class="block text-[12.5px] font-extrabold m-0 mb-1.5 text-text member-panel-title">' + escapeHtml(addrLabel) + '</label>' +
        '<div class="flex gap-2">' +
        '<input class="flex-1 py-3 px-3.5 rounded-md border border-line bg-bg text-[15px] font-bold text-text pay-field" value="' + escapeHtml(addr) + '" readonly />' +
        '<button type="button" class="py-0 px-4 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px btn-accent" data-pay-copy>' + escapeHtml(tr('dp.copy', '複製')) + '</button>' +
        '</div>' +
        '<p class="text-[12px] text-text-dim m-0 mb-4 pay-note">' + escapeHtml(tr('dp.qrDemoNote', '此為示意用 QR Code 與{label}，僅供介面展示。').replace('{label}', addrLabel)) + '</p>' +
        '<button type="button" class="py-2.25 px-5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px block w-full btn-accent" data-pay-done>' + escapeHtml(tr('dp.paymentDoneBtn', '我已完成付款')) + '</button>';
    }
    var root = openPayModal(isBank ? tr('dp.transferInfoTitle', '轉帳資訊') : tr('dp.scanPayTitle', '掃碼付款'), body);
    var copyBtn = root.querySelector('[data-pay-copy]');
    if (copyBtn) on(copyBtn, 'click', function () {
      try { navigator.clipboard.writeText(PAY_ADDR[methodId] || ''); } catch (e) {}
      var original = copyBtn.textContent; copyBtn.textContent = tr('dp.copied', '已複製');
      setTimeout(function () { copyBtn.textContent = original; }, 1500);
    });
    on(root.querySelector('[data-pay-done]'), 'click', depositSuccessModal);
  }

  /* 提款帳戶管理:localStorage 模擬已綁定的收款帳戶清單。分成「銀行帳戶」
     /「加密錢包」兩大分組(bank / trc20+erc20),提款頁籤依目前選的分組決定
     卡片輪播內容與送出按鈕是否可按,呼應真實產品「先綁定收款帳戶才能
     提款」的流程;帳戶管理頁籤則依分組各自算「已登記提款帳戶 (N/5)」
     上限。 */
  var WD_ACCOUNTS_KEY = 'cms-v5-withdraw-accounts';
  /* 銀行帳戶上限 5 筆,加密錢包只能綁 1 筆(對照 v2 WALLET_ACCOUNTS 的
     (0/1) 上限,跟銀行帳戶的 (0/5) 不是同一個數字) */
  var WD_ACCOUNT_CAP = { bank: 5, crypto: 1 };
  var WD_TYPE_LABEL = { bank: tr('pay.bankCard', '銀行卡'), trc20: 'USDT-TRC20', erc20: 'USDT-ERC20' };
  var WD_TYPE_ICON = {
    bank: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    trc20: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    erc20: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  };
  var wdMethodGroup = 'bank';
  var wdManageGroup = 'bank';
  var wdCarouselIndex = 0;

  function wdGroupOf(type) { return type === 'bank' ? 'bank' : 'crypto'; }
  function loadWdAccounts() {
    var list;
    try { list = JSON.parse(localStorage.getItem(WD_ACCOUNTS_KEY)); } catch (e) { list = null; }
    if (!Array.isArray(list)) {
      // 預設帶 3 筆銀行卡示範資料,對齊此頁原本的示意設計,避免剛上線就是空清單。
      list = [
        { type: 'bank', bankName: 'KB Bank', holder: '', account: '********1234', boundAt: '2025-08-14' },
        { type: 'bank', bankName: 'Shinhan Bank', holder: '', account: '********5678', boundAt: '2025-09-05' },
        { type: 'bank', bankName: 'Woori Bank', holder: '', account: '********9012', boundAt: '2025-10-02' },
      ];
      try { localStorage.setItem(WD_ACCOUNTS_KEY, JSON.stringify(list)); } catch (e2) {}
    }
    return list;
  }
  function saveWdAccounts(list) {
    try { localStorage.setItem(WD_ACCOUNTS_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function wdMaskAccount(v) {
    v = (v || '').replace(/\s+/g, '');
    if (v.length <= 4) return v;
    return '********' + v.slice(-4);
  }
  function wdAccountBadgeText(acc) {
    return acc.type === 'bank' ? (acc.bankName || tr('pay.bankCard', '銀行卡')) : WD_TYPE_LABEL[acc.type];
  }
  function wdAccountNameText(acc) {
    return acc.type === 'bank' ? (acc.bankName || tr('pay.bankCard', '銀行卡')) : WD_TYPE_LABEL[acc.type];
  }
  function wdAccountNumberText(acc) {
    return acc.type === 'bank' ? wdMaskAccount(acc.account) : (acc.account || '');
  }
  function wdAccountCardHtml(acc, idx, withRemove) {
    return (
      '<div class="flex items-center gap-4 p-4 border border-line rounded-xl mb-3.5 bg-bg-panel wd-account-card">' +
      '<div class="w-20 h-13 rounded-md bg-bg-soft text-text flex items-center justify-center text-center text-[12px] font-extrabold p-1 shrink-0 leading-[1.15] wd-account-badge">' + escapeHtml(wdAccountBadgeText(acc)) + '</div>' +
      '<div class="flex flex-col gap-1 min-w-0 wd-account-info">' +
      '<span class="font-extrabold text-text text-[15px] wd-account-name">' + escapeHtml(wdAccountNameText(acc)) + '</span>' +
      '<span class="font-mono text-text-dim text-[13px] tracking-[0.5px] break-all wd-account-number">' + escapeHtml(wdAccountNumberText(acc)) + '</span>' +
      (acc.boundAt ? '<span class="text-text-dim text-[12.5px] wd-account-date">' + escapeHtml(acc.boundAt) + '</span>' : '') +
      '</div>' +
      (withRemove ? '<button type="button" class="w-7 h-7 grid place-items-center rounded-full text-text-mid hover:bg-bg-panel ml-auto shrink-0 auth-modal-close wd-account-remove" aria-label="' + tr('common.delete', '刪除') + '" data-wd-remove="' + idx + '"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg></button>' : '') +
      '</div>'
    );
  }
  function wdIndexedAccounts(group) {
    // 帶著原始陣列 index 一起濾出同分組帳戶,刪除時才能對回原陣列位置。
    return loadWdAccounts().map(function (acc, idx) { return { acc: acc, idx: idx }; })
      .filter(function (pair) { return wdGroupOf(pair.acc.type) === group; });
  }

  /* 帳戶管理頁籤:卡片清單 + 數量上限 + 新增按鈕。 */
  function renderWdAccountCards() {
    var box = document.querySelector('[data-wd-account-cards]');
    var countEl = document.querySelector('[data-wd-account-count]');
    var addBtn = document.querySelector('[data-wd-show-add-form]');
    var addBtnLabel = document.querySelector('[data-wd-add-btn-label]');
    if (!box) return;
    var pairs = wdIndexedAccounts(wdManageGroup);
    var cap = WD_ACCOUNT_CAP[wdManageGroup];
    var groupLabel = wdManageGroup === 'bank' ? tr('wd.manageBankAccount', '銀行帳戶') : tr('wd.cryptoWalletAddressLabel', '加密錢包地址');
    if (countEl) countEl.innerHTML = tr('wd.registeredAccounts', '已登記提款帳戶') + ' <b>(' + pairs.length + '/' + cap + ')</b>';
    box.innerHTML = pairs.length
      ? pairs.map(function (pair) { return wdAccountCardHtml(pair.acc, pair.idx, true); }).join('')
      : '<p class="text-[12px] text-text-dim m-0 mb-4 pay-note">' + tr('wd.noAccountBoundOfGroup', '尚未綁定任何{group}。').replace('{group}', groupLabel) + '</p>';
    if (addBtnLabel) addBtnLabel.textContent = wdManageGroup === 'bank' ? tr('wd.addBankAccount', '新增銀行帳戶') : tr('wd.addCryptoWallet', '新增加密錢包地址');
    if (addBtn) addBtn.disabled = pairs.length >= cap;
  }

  /* 提款頁籤:目前分組帳戶的單卡輪播。導覽列只顯示分組標籤+頁數(不夾帳戶
     內容),底下另用 .bank-row 顯示目前這筆帳戶的名稱/帳號,兩者分開對照
     畫面示例的排法(標籤列跟帳戶內容是各自獨立的兩塊)。 */
  function renderWdCarousel() {
    var wrap = document.querySelector('[data-wd-carousel-wrap]');
    var submitBtn = document.querySelector('.pay-submit');
    if (!wrap || currentPage() !== 'withdrawal.html') return;
    var pairs = wdIndexedAccounts(wdMethodGroup);
    var groupLabel = wdMethodGroup === 'bank' ? tr('wd.myBankAccounts', '我的銀行帳戶') : tr('wd.myCryptoWallets', '我的加密錢包');
    if (!pairs.length) {
      var emptyGroupLabel = wdMethodGroup === 'bank' ? tr('wd.groupBank', '銀行') : tr('wd.groupCrypto', '加密錢包');
      var linkHtml = '<button type="button" class="inline-flex items-center gap-2 py-2.5 px-4.5 rounded-md border border-badge text-badge bg-transparent font-bold text-[13.5px] mt-1.5 cursor-pointer hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed wd-account-add-btn" data-wd-goto-accounts>' + escapeHtml(tr('wd.gotoAccounts', '前往「帳戶管理」新增')) + '</button>';
      wrap.innerHTML = '<p class="text-[12px] text-text-dim m-0 mb-4 pay-note">' + tr('wd.noWithdrawAccountOfGroup', '尚未綁定{group}提款帳戶,請先至{link}').replace('{group}', escapeHtml(emptyGroupLabel)).replace('{link}', linkHtml) + '</p>';
      if (submitBtn) submitBtn.disabled = true;
      return;
    }
    if (wdCarouselIndex >= pairs.length) wdCarouselIndex = 0;
    var cur = pairs[wdCarouselIndex].acc;
    var multi = pairs.length > 1;
    wrap.innerHTML =
      '<div class="border border-line rounded-xl py-3.5 px-5 bg-bg-panel wd-carousel-box"><div class="flex items-center justify-center gap-3.5 wd-carousel">' +
      (multi ? '<button type="button" class="w-6.5 h-6.5 grid place-items-center rounded-full border border-line bg-bg-panel text-text-mid cursor-pointer shrink-0 disabled:opacity-30 disabled:cursor-not-allowed wd-carousel-arrow" data-wd-prev' + (wdCarouselIndex === 0 ? ' disabled' : '') + ' aria-label="' + escapeHtml(tr('common.prev', '上一筆')) + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>' : '') +
      '<span class="text-[13.5px] font-bold text-text-mid whitespace-nowrap [&_b]:text-text wd-carousel-label">' + escapeHtml(groupLabel) + (multi ? ' <b>' + (wdCarouselIndex + 1) + '/' + pairs.length + '</b>' : '') + '</span>' +
      (multi ? '<button type="button" class="w-6.5 h-6.5 grid place-items-center rounded-full border border-line bg-bg-panel text-text-mid cursor-pointer shrink-0 disabled:opacity-30 disabled:cursor-not-allowed wd-carousel-arrow" data-wd-next' + (wdCarouselIndex === pairs.length - 1 ? ' disabled' : '') + ' aria-label="' + escapeHtml(tr('common.next2', '下一筆')) + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>' : '') +
      '</div>' +
      '<div class="flex items-center gap-3 py-2.5 mt-2.5 pt-2.5 border-t border-line border-b-0 text-[13.5px] font-semibold text-text bank-row"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (WD_TYPE_ICON[cur.type] || WD_TYPE_ICON.bank) + '</svg> <span>' + escapeHtml(wdAccountNameText(cur)) + ' ' + escapeHtml(wdAccountNumberText(cur)) + '</span></div>' +
      '</div>';
    if (submitBtn) submitBtn.disabled = false;
  }
  function renderWithdrawalUI() {
    renderWdAccountCards();
    renderWdCarousel();
  }

  /* 提款頁頂層「提款／帳戶管理」頁籤,做法同 initAboutTabs:切換 active +
     顯示對應 data-wd-panel。 */
  function initWithdrawalTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-wd-tab]'));
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      on(tab, 'click', function () {
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        var target = tab.getAttribute('data-wd-tab');
        Array.prototype.slice.call(document.querySelectorAll('[data-wd-panel]')).forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-wd-panel') !== target;
        });
      });
    });
    // 提款頁籤內「前往帳戶管理」→ 直接跳到「帳戶管理」頁籤,沿用同一顆分頁按鈕的點擊邏輯。
    on(document, 'click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-wd-goto-accounts]');
      if (!btn) return;
      var accountsTab = document.querySelector('[data-wd-tab="accounts"]');
      if (accountsTab) accountsTab.click();
    });
    renderWithdrawalUI();
  }

  /* 提款分頁的銀行卡／加密錢包欄位差異:對照 v2 真實原始碼(initWithdrawalForms
     的 cryptoSection),加密錢包提款是完全獨立的表單——沒有金額快選按鈕、
     金額範圍是 100,000~20,000,000(銀行卡是 10,000~9,000,000),且要另外
     填錢包類型／錢包地址,不是沿用銀行卡流水區塊。 */
  function wdSyncMethodFields() {
    var isBank = wdMethodGroup === 'bank';
    Array.prototype.slice.call(document.querySelectorAll('[data-wd-panel="withdraw"] [data-wd-bank-fields]')).forEach(function (el) { el.hidden = !isBank; });
    Array.prototype.slice.call(document.querySelectorAll('[data-wd-panel="withdraw"] [data-wd-crypto-fields]')).forEach(function (el) { el.hidden = isBank; });
    var amountInput = document.querySelector('[data-wd-amount-input]');
    if (amountInput) amountInput.value = isBank ? '₩ 10,000' : '';
  }

  /* 提款頁籤的「銀行卡／加密錢包」分組切換:換組後輪播重置回第一筆。 */
  function initWithdrawalMethodToggle() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-wd-method] [data-wd-method-btn]'));
    if (!btns.length) return;
    btns.forEach(function (btn) {
      on(btn, 'click', function () {
        btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        wdMethodGroup = btn.getAttribute('data-wd-method-btn');
        wdCarouselIndex = 0;
        renderWdCarousel();
        wdSyncMethodFields();
      });
    });
    on(document, 'click', function (e) {
      var prev = e.target.closest && e.target.closest('[data-wd-prev]');
      var next = e.target.closest && e.target.closest('[data-wd-next]');
      if (prev && !prev.disabled) { wdCarouselIndex--; renderWdCarousel(); }
      if (next && !next.disabled) { wdCarouselIndex++; renderWdCarousel(); }
    });
    wdSyncMethodFields();
  }

  function initWdRefreshRow() {
    var btn = document.querySelector('[data-refresh-profile]');
    if (!btn) return;
    on(btn, 'click', function () {
      var svg = btn.querySelector('svg');
      svg.style.transition = 'transform 1s linear';
      svg.style.transform = 'rotate(360deg)';
      setTimeout(function () { svg.style.transform = 'rotate(0deg)'; }, 1000);
    });
  }

  /* 提款密碼顯示/隱藏切換,對照登入密碼欄目前站上都沒有這個功能——
     這裡先補這一處,其餘密碼欄不在這次異動範圍內。 */
  var EYE_PATH = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/>';
  var EYE_OFF_PATH = '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.4 18.4 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="m1 1 22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>';
  function initWdPasswordToggle() {
    var toggleBtn = document.querySelector('[data-toggle-pwd]');
    if (!toggleBtn) return;
    var input = document.querySelector('[data-wd-password]');
    var icon = document.querySelector('[data-pwd-icon]');
    on(toggleBtn, 'click', function () {
      var isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      icon.innerHTML = isPwd ? EYE_OFF_PATH : EYE_PATH;
    });
  }

  /* 帳戶管理頁籤的「銀行帳戶／加密錢包」分組切換:同步過濾新增表單裡的
     幣別頁籤(銀行分組只留「銀行卡」、加密分組只留 TRC20/ERC20),並收合
     表單、避免切分組時表單殘留另一組的欄位。 */
  function wdSyncAddTypeVisibility() {
    var typeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-wd-add-type] [data-wd-type]'));
    var firstVisible = null;
    typeBtns.forEach(function (btn) {
      var type = btn.getAttribute('data-wd-type');
      var show = wdGroupOf(type) === wdManageGroup;
      btn.hidden = !show;
      if (show && !firstVisible) firstVisible = btn;
    });
    if (firstVisible) {
      typeBtns.forEach(function (b) { b.classList.toggle('active', b === firstVisible); });
      var bankFields = document.querySelector('[data-wd-fields="bank"]');
      var cryptoFields = document.querySelector('[data-wd-fields="crypto"]');
      var type = firstVisible.getAttribute('data-wd-type');
      if (bankFields) bankFields.hidden = type !== 'bank';
      if (cryptoFields) cryptoFields.hidden = type === 'bank';
    }
  }
  function initWithdrawalManageToggle() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-wd-manage] [data-wd-manage-btn]'));
    if (!btns.length) return;
    btns.forEach(function (btn) {
      on(btn, 'click', function () {
        btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        wdManageGroup = btn.getAttribute('data-wd-manage-btn');
        var form = document.querySelector('[data-wd-add-form]');
        if (form) form.hidden = true;
        wdSyncAddTypeVisibility();
        renderWdAccountCards();
      });
    });
    wdSyncAddTypeVisibility();
  }

  function initWithdrawalAccountForm() {
    var typeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-wd-add-type] .pay-tab'));
    if (!typeBtns.length) return;
    var bankFields = document.querySelector('[data-wd-fields="bank"]');
    var cryptoFields = document.querySelector('[data-wd-fields="crypto"]');
    typeBtns.forEach(function (btn) {
      on(btn, 'click', function () {
        var type = btn.getAttribute('data-wd-type');
        typeBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        if (bankFields) bankFields.hidden = type !== 'bank';
        if (cryptoFields) cryptoFields.hidden = type === 'bank';
      });
    });
    var showFormBtn = document.querySelector('[data-wd-show-add-form]');
    var form = document.querySelector('[data-wd-add-form]');
    if (showFormBtn && form) {
      on(showFormBtn, 'click', function () {
        if (showFormBtn.disabled) { simplePayModal(tr('common.notice', '提示'), tr('wd.capReached', '已達提款帳戶數量上限（{cap} 筆），請先刪除不需要的帳戶。').replace('{cap}', WD_ACCOUNT_CAP[wdManageGroup])); return; }
        form.hidden = !form.hidden;
      });
    }
    var submitBtn = document.querySelector('[data-wd-add-submit]');
    if (!submitBtn) return;
    on(submitBtn, 'click', function () {
      if (wdIndexedAccounts(wdManageGroup).length >= WD_ACCOUNT_CAP[wdManageGroup]) { simplePayModal(tr('common.notice', '提示'), tr('wd.capReached', '已達提款帳戶數量上限（{cap} 筆），請先刪除不需要的帳戶。').replace('{cap}', WD_ACCOUNT_CAP[wdManageGroup])); return; }
      var activeBtn = document.querySelector('[data-wd-add-type] .pay-tab.active');
      var type = activeBtn ? activeBtn.getAttribute('data-wd-type') : 'bank';
      var acc = { type: type, boundAt: new Date().toISOString().slice(0, 10) };
      if (type === 'bank') {
        var bankName = (document.querySelector('[data-wd-field="bankName"]') || {}).value || '';
        var holder = (document.querySelector('[data-wd-field="holder"]') || {}).value || '';
        var account = (document.querySelector('[data-wd-field="account"]') || {}).value || '';
        if (!bankName.trim() || !holder.trim() || !account.trim()) { simplePayModal(tr('common.notice', '提示'), tr('wd.addBankFieldsError', '請完整填寫銀行名稱、收款人姓名與銀行卡號。')); return; }
        acc.bankName = bankName.trim(); acc.holder = holder.trim(); acc.account = account.trim();
      } else {
        var address = (document.querySelector('[data-wd-field="address"]') || {}).value || '';
        if (!address.trim()) { simplePayModal(tr('common.notice', '提示'), tr('wd.addWalletFieldsError', '請填寫收款錢包地址。')); return; }
        acc.account = address.trim();
      }
      var fundPassword = (document.querySelector('[data-wd-field="fundPassword"]') || {}).value || '';
      if (!fundPassword.trim()) { simplePayModal(tr('common.notice', '提示'), tr('wd.addFundPasswordError', '請輸入交易密碼。')); return; }
      var accounts = loadWdAccounts();
      accounts.push(acc);
      saveWdAccounts(accounts);
      Array.prototype.slice.call(document.querySelectorAll('[data-wd-add-type] input, [data-wd-fields] input, [data-wd-add-form] input[type="password"]')).forEach(function (i) { i.value = ''; });
      if (form) form.hidden = true;
      renderWithdrawalUI();
      simplePayModal(tr('wd.addSuccessTitle', '新增成功'), tr('wd.addSuccessMessage', '提款帳戶已新增，可於「提款」頁籤選用。'));
    });
    on(document, 'click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-wd-remove]');
      if (!btn) return;
      var idx = Number(btn.getAttribute('data-wd-remove'));
      var accounts = loadWdAccounts();
      accounts.splice(idx, 1);
      saveWdAccounts(accounts);
      renderWithdrawalUI();
    });
  }

  /* 儲值頁的「通道 A/B/C/D」:純前端示意用的付款通道分組,純前端展示不
     接真實金流,不同通道底下都給同一套付款方式,只切換 active 樣式。 */
  function initChannelTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-channel-tabs] [data-channel]'));
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      on(tab, 'click', function () {
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
      });
    });
  }

  /* 儲值／提款頁的「確認」送出按鈕:依目前頁面分流,兩者共用同一顆
     .pay-submit,行為完全不同,用 currentPage() 判斷比另外掛 data 屬性省事。 */
  function initPaySubmitHandlers() {
    var btn = document.querySelector('.pay-submit');
    if (!btn) return;
    var page = currentPage();
    on(btn, 'click', function () {
      if (btn.disabled) return;
      if (page === 'withdrawal.html') {
        if (wdMethodGroup === 'crypto') {
          var walletType = document.querySelector('[data-wd-wallet-type-select]');
          var walletAddr = document.querySelector('[data-wd-wallet-address-input]');
          if (walletType && !walletType.value) { walletType.focus(); simplePayModal(tr('common.notice', '提示'), tr('wd.selectWalletTypeError', '請先選擇錢包類型。')); return; }
          if (walletAddr && !walletAddr.value.trim()) { walletAddr.focus(); simplePayModal(tr('common.notice', '提示'), tr('wd.walletAddressError', '請先填寫收款錢包地址。')); return; }
        }
        var pwField = document.querySelector('[data-wd-panel="withdraw"] .pay-field[type="password"]');
        if (pwField && !pwField.value.trim()) { pwField.focus(); simplePayModal(tr('common.notice', '提示'), tr('wd.withdrawPasswordError', '請先輸入提款密碼。')); return; }
        simplePayModal(tr('wd.withdrawSuccessTitle', '提款成功'), tr('wd.withdrawSuccessMessage', '您的提款申請已送出，將於 1–24 小時內處理完成，請至「提款紀錄」查看進度。'));
      } else if (page === 'deposit.html') {
        depositStepModal(payMethodId(), (document.querySelector('.pay-field') || {}).value || '');
      }
    });
  }

  /* ============================================================
   * 每日簽到（check-in.html）與推薦中心（referral.html）。
   * 簽到：月曆可切上／下個月，已簽到日期蓋章、未簽到留白；連續天數依前一天
   * 是否有簽到逐日累計，漏簽即從 Day 1 重算。簽到歷史為相對「今天」產生的
   * 示範資料；進入頁面即自動完成今日簽到並寫入 localStorage。
   * 推薦中心：推薦碼（4–12 位英數，寫入 localStorage）＋推薦連結（複製）＋
   * 推薦好友列表（示範資料；帳號中間以 *** 遮蔽，獎勵千分位）。
   * ========================================================== */
  var CR_CHECKIN_KEY = 'cms_v5_checkin_added';
  var CR_REFERRAL_KEY = 'cms_v5_referral_code';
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
    stats: 'grid grid-cols-3 gap-3 max-[720px]:grid-cols-1 max-[720px]:gap-1.5',
    stat: 'rounded-lg border border-line bg-bg-panel shadow-card py-3.5 px-4.5 max-[720px]:flex max-[720px]:items-center max-[720px]:justify-between max-[720px]:gap-3 max-[720px]:py-2.5 max-[720px]:px-3.5',
    statLabel: 'text-[12px] font-bold uppercase tracking-[0.04em] text-text-dim',
    statVal: 'mt-1 text-[20px] font-black text-accent-hi whitespace-nowrap [font-variant-numeric:tabular-nums] max-[720px]:mt-0 max-[720px]:text-[15px]',
    panel: 'rounded-lg border border-line bg-bg-panel shadow-card p-5 member-panel',
    panelTitle: 'm-0 mb-4 text-[15px] font-black text-text',
    sectionTitle: 'm-0 -mb-1 text-[15px] font-black text-text',
    calHead: 'flex items-center gap-2.5 mb-4 max-[720px]:flex-wrap',
    calTitle: 'm-0 min-w-[150px] text-center text-[15px] font-black text-text max-[720px]:flex-1 max-[720px]:min-w-0',
    navBtn: 'w-8.5 h-8.5 grid place-items-center shrink-0 rounded-full border border-line bg-bg-soft text-text-mid cursor-pointer hover:text-text hover:border-line-hi',
    calGrid: 'grid grid-cols-7 gap-2 max-[720px]:gap-1',
    wd: 'py-1 text-center text-[11px] font-bold uppercase tracking-[0.06em] text-text-dim',
    day: 'relative min-h-19 py-1.5 px-2 rounded-md border bg-bg max-[720px]:min-h-14 max-[720px]:py-0.75 max-[720px]:px-1 max-[720px]:rounded-sm border-line',
    dayToday: 'relative min-h-19 py-1.5 px-2 rounded-md border bg-bg max-[720px]:min-h-14 max-[720px]:py-0.75 max-[720px]:px-1 max-[720px]:rounded-sm border-accent',
    dayEmpty: 'min-h-19 max-[720px]:min-h-14',
    dayNum: 'text-[12px] font-bold text-text-mid [font-variant-numeric:tabular-nums] max-[720px]:text-[10.5px] max-[720px]:leading-[1.2]',
    stamp: 'absolute inset-x-0 top-5.5 bottom-1.5 flex flex-col items-center justify-center gap-0.75 text-accent-hi max-[720px]:top-6 max-[720px]:bottom-1',
    stampRing: 'grid place-items-center w-8 h-8 rounded-full border-2 border-current bg-accent/14 -rotate-12 max-[720px]:w-5 max-[720px]:h-5 max-[720px]:border-[1.5px] max-[720px]:[&_svg]:w-3 max-[720px]:[&_svg]:h-3',
    stampText: 'text-[10px] font-extrabold uppercase tracking-[0.04em] max-[720px]:hidden',
    note: 'mt-3.5 mb-0 text-[12.5px] text-text-dim',
    tableWrap: 'overflow-x-auto rounded-md border border-line record-table-wrap',
    table: 'w-full border-collapse text-[13px] whitespace-nowrap [&_tr:last-child_td]:border-b-0 record-table',
    th: 'text-left py-2.5 px-3.5 bg-bg-soft text-text-mid font-bold text-[12px] border-b border-line',
    thNum: 'text-right py-2.5 px-3.5 bg-bg-soft text-text-mid font-bold text-[12px] border-b border-line',
    td: 'py-2.5 px-3.5 border-b border-line text-text',
    tdNum: 'py-2.5 px-3.5 border-b border-line text-text text-right [font-variant-numeric:tabular-nums]',
    pillOk: 'inline-flex items-center py-0.5 px-2.5 rounded-full border border-accent/40 bg-accent/12 text-accent-hi text-[11.5px] font-extrabold',
    pillPend: 'inline-flex items-center py-0.5 px-2.5 rounded-full border border-line-hi bg-bg-soft text-text-mid text-[11.5px] font-extrabold',
    rfRowFirst: 'grid grid-cols-[140px_minmax(0,1fr)] items-center gap-x-4 max-[720px]:grid-cols-1 max-[720px]:gap-y-2 pb-3.5',
    rfRow: 'grid grid-cols-[140px_minmax(0,1fr)] items-center gap-x-4 max-[720px]:grid-cols-1 max-[720px]:gap-y-2 pt-3.5 border-t border-line',
    rfLabel: 'text-[14px] font-bold text-text-mid',
    rfField: 'flex gap-2.5 min-w-0',
    input: 'flex-1 min-w-0 py-3 px-3.5 rounded-md border border-line bg-bg text-[14px] text-text font-[inherit] outline-none focus:border-accent form-input',
    saveBtn: 'flex-none min-w-24 rounded-full font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap px-5 max-[720px]:min-w-19 max-[720px]:px-3.5 border border-line-hi bg-transparent text-text cursor-pointer hover:border-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-line-hi',
    copyBtn: 'flex-none min-w-24 rounded-full font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap px-5 max-[720px]:min-w-19 max-[720px]:px-3.5 border border-transparent rounded-full bg-[image:var(--accent-grad)] text-accent-ink font-extrabold text-[13px] uppercase tracking-[0.02em] whitespace-nowrap shadow-accent transition-[filter,transform] duration-150 hover:brightness-[1.06] hover:-translate-y-px cursor-pointer',
    error: 'col-start-2 mt-2 mb-0 text-[12.5px] font-semibold text-badge max-[720px]:col-start-1 max-[720px]:mt-0'
  };
  function crT(key, fallback) {
    var v = window.CMS_I18N ? window.CMS_I18N.t(key) : null;
    return v && v !== key ? v : fallback;
  }
  function crLocale() { return window.CMS_I18N ? window.CMS_I18N.getLocale() : 'en'; }
  function crOnLocaleChange(fn) { document.addEventListener('cms-v5:locale-changed', fn); }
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
    if (isLoggedIn() && !checked[todayKey]) {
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
        '<div class="' + CR_CLS.tableWrap + '"><table class="' + CR_CLS.table + '"><thead><tr>' +
        th('checkin.colDate', 'Date') + th('checkin.colLevel', 'Member Level') + th('checkin.colReward', 'Reward') + th('checkin.colRemark', 'Remark') +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>';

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
        '<div class="' + CR_CLS.tableWrap + '"><table class="' + CR_CLS.table + '"><thead><tr>' +
          th('referral.colReg', 'Registration Date') + th('referral.colAccount', 'Friend Account') + th('referral.colLogin', 'Last Login Date') + th('referral.colStatus', 'Status') + th('referral.colReward', 'Referral Reward', CR_CLS.thNum) +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>';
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
    safe(initCheckinPage);
    safe(initReferralPage);
    safe(initAuthGuard);
    safe(renderHeaderAuth);
    safe(initPersonalInfoNickname);
    safe(initHeroCarousel);
    safe(initHeroSignup);
    safe(initPromoPopup);
    safe(initBottomPromoStack);
    safe(initFeatureCarousel);
    safe(initVendorSelect);
    safe(initRails);
    safe(initFavorites);
    safe(initListingTabs);
    safe(initListingSearch);
    safe(initListingLoadMore);
    safe(initMemberLogout);
    safe(renderMemberSidebar);
    safe(initHeaderMobileMenu);
    safe(initCsTriggers);
    safe(initQuickRailDock);
    safe(initAboutTabs);
    safe(initFaqAccordion);
    safe(initBetRecordParlayRows);
    safe(initChannelTabs);
    safe(initPayTabs);
    safe(initPayAmount);
    safe(initWithdrawalTabs);
    safe(initWithdrawalMethodToggle);
    safe(initWithdrawalManageToggle);
    safe(initWdRefreshRow);
    safe(initWdPasswordToggle);
    safe(initWithdrawalAccountForm);
    safe(initPaySubmitHandlers);
    safe(initMallRecordTabs);
    safe(initMallPrizes);
    safe(applyStudioSections);
    safe(applyStudioSiteName);
    safe(applyStudioSkin);
    safe(applyStudioLayout);
  });
})();
