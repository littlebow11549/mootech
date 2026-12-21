(function () {
  'use strict';

  var DICT = {
    zh: {
      'doc.title': '觸感實體｜Bet100',
      skip: '跳到主要內容', 'lang.legend': '語言',
      'hero.title': '按下去，|好運有重量',
      'hero.sub': '儲值、選遊戲、查紀錄——每一下都按得到底，也彈得回來。',
      'cta.deposit': '立即儲值', 'cta.hot': '看熱門遊戲', 'cta.detail': '查看明細', 'cta.cancel': '取消投注',
      'pad.title': '快捷入口',
      'q.hot': '熱門', 'q.slots': '電子', 'q.live': '真人', 'q.sports': '體育', 'q.fishing': '捕魚', 'q.mini': '小遊戲', 'q.promo': '優惠', 'q.event': '活動',
      'games.title': '本週熱門', 'games.prev': '上一組', 'games.next': '下一組', 'games.fav': '收藏', 'games.play': '開始遊戲',
      'board.title': '按鍵與控制', 'board.note': '滑過、按住、用 Tab 鍵走一遍：每顆鍵都有真實行程。',
      'board.matrix': '按鍵狀態', 'm.variant': '類型', 'm.primary': '主要', 'm.secondary': '次要', 'm.danger': '危險',
      's.default': '預設', 's.hover': '懸停', 's.pressed': '按下', 's.focus': '焦點', 's.disabled': '停用',
      'board.icons': '圖示鍵', 'icon.sound': '音效', 'icon.share': '分享', 'icon.fav': '收藏', 'icon.locked': '尚未開放',
      'board.switch': '切換開關', 'sw.sound': '音效', 'sw.notify': '派彩通知', 'sw.locked': '自動續投（未開放）',
      'board.segment': '分段選擇', 'seg.now': '目前選擇',
      'cat.all': '全部', 'cat.slot': '電子', 'cat.live': '真人', 'cat.sport': '體育', 'cat.fish': '捕魚',
      'board.stepper': '投注倍數', 'step.minus': '減少倍數', 'step.plus': '增加倍數', 'step.range': '範圍 1–10，到上下限時按鍵鎖住。',
      'board.chips': '儲值金額', 'chip.selected': '已選',
      'rec.title': '投注紀錄', 'rec.filter': '依遊戲類型篩選', 'rec.hint': '表格可左右滑動查看全部欄位', 'rec.caption': '投注紀錄，金額單位為點數',
      'tot.bet': '投注合計', 'tot.payout': '派彩合計', 'tot.net': '輸贏合計',
      'col.order': '訂單編號', 'col.game': '遊戲', 'col.time': '結算時間', 'col.bet': '投注金額', 'col.valid': '有效投注', 'col.payout': '派彩金額', 'col.net': '輸贏',
      'net.win': '贏', 'net.loss': '輸', 'net.even': '平',
      'empty.title': '這個分類還沒有投注紀錄', 'empty.sub': '換一個分類看看，或回到全部紀錄。', 'empty.cta': '查看全部紀錄',
      'toast.demo': '示範頁：「{x}」在正式版會開啟對應功能', 'toast.play': '示範頁：即將開啟 {x}'
    },
    en: {
      'doc.title': 'Tactile | Bet100',
      skip: 'Skip to main content', 'lang.legend': 'Language',
      'hero.title': 'Press down.| Luck has weight.',
      'hero.sub': 'Deposit, pick a game, check your bets — every press lands, every key springs back.',
      'cta.deposit': 'Deposit now', 'cta.hot': 'See hot games', 'cta.detail': 'View details', 'cta.cancel': 'Cancel bet',
      'pad.title': 'Quick links',
      'q.hot': 'Hot', 'q.slots': 'Slots', 'q.live': 'Live', 'q.sports': 'Sports', 'q.fishing': 'Fishing', 'q.mini': 'Mini games', 'q.promo': 'Promos', 'q.event': 'Events',
      'games.title': 'Hot this week', 'games.prev': 'Previous', 'games.next': 'Next', 'games.fav': 'Favorite', 'games.play': 'Play now',
      'board.title': 'Keys & controls', 'board.note': 'Hover, hold, or Tab through: every key has real travel.',
      'board.matrix': 'Key states', 'm.variant': 'Type', 'm.primary': 'Primary', 'm.secondary': 'Secondary', 'm.danger': 'Danger',
      's.default': 'Default', 's.hover': 'Hover', 's.pressed': 'Pressed', 's.focus': 'Focus', 's.disabled': 'Disabled',
      'board.icons': 'Icon keys', 'icon.sound': 'Sound', 'icon.share': 'Share', 'icon.fav': 'Favorite', 'icon.locked': 'Not available yet',
      'board.switch': 'Switches', 'sw.sound': 'Sound effects', 'sw.notify': 'Payout alerts', 'sw.locked': 'Auto re-bet (coming soon)',
      'board.segment': 'Segmented choice', 'seg.now': 'Selected',
      'cat.all': 'All', 'cat.slot': 'Slots', 'cat.live': 'Live', 'cat.sport': 'Sports', 'cat.fish': 'Fishing',
      'board.stepper': 'Bet multiplier', 'step.minus': 'Decrease multiplier', 'step.plus': 'Increase multiplier', 'step.range': 'Range 1–10. Keys lock at the limits.',
      'board.chips': 'Deposit amount', 'chip.selected': 'Selected',
      'rec.title': 'Bet history', 'rec.filter': 'Filter by game type', 'rec.hint': 'Swipe sideways to see every column', 'rec.caption': 'Bet history, amounts in points',
      'tot.bet': 'Total bets', 'tot.payout': 'Total payout', 'tot.net': 'Net result',
      'col.order': 'Order no.', 'col.game': 'Game', 'col.time': 'Settled at', 'col.bet': 'Bet amount', 'col.valid': 'Valid bet', 'col.payout': 'Payout', 'col.net': 'Win/Loss',
      'net.win': 'Win', 'net.loss': 'Loss', 'net.even': 'Even',
      'empty.title': 'No bets in this category yet', 'empty.sub': 'Try another category, or go back to all records.', 'empty.cta': 'View all records',
      'toast.demo': 'Demo: “{x}” opens its feature on the live site', 'toast.play': 'Demo: opening {x}'
    },
    ko: {
      'doc.title': '택타일 | Bet100',
      skip: '본문으로 건너뛰기', 'lang.legend': '언어',
      'hero.title': '눌러 보세요,| 행운에도 무게가 있습니다',
      'hero.sub': '충전, 게임 선택, 기록 확인까지 — 누를 때마다 확실히 눌리고 다시 튀어 오릅니다.',
      'cta.deposit': '지금 충전', 'cta.hot': '인기 게임 보기', 'cta.detail': '상세 보기', 'cta.cancel': '베팅 취소',
      'pad.title': '바로가기',
      'q.hot': '인기', 'q.slots': '슬롯', 'q.live': '라이브', 'q.sports': '스포츠', 'q.fishing': '피싱', 'q.mini': '미니게임', 'q.promo': '프로모션', 'q.event': '이벤트',
      'games.title': '이번 주 인기', 'games.prev': '이전', 'games.next': '다음', 'games.fav': '즐겨찾기', 'games.play': '게임 시작',
      'board.title': '키와 컨트롤', 'board.note': '마우스를 올리고, 누르고, Tab 키로 이동해 보세요. 모든 키에 실제 누름 깊이가 있습니다.',
      'board.matrix': '키 상태', 'm.variant': '유형', 'm.primary': '주요', 'm.secondary': '보조', 'm.danger': '위험',
      's.default': '기본', 's.hover': '호버', 's.pressed': '눌림', 's.focus': '포커스', 's.disabled': '비활성',
      'board.icons': '아이콘 키', 'icon.sound': '사운드', 'icon.share': '공유', 'icon.fav': '즐겨찾기', 'icon.locked': '준비 중',
      'board.switch': '스위치', 'sw.sound': '효과음', 'sw.notify': '당첨 알림', 'sw.locked': '자동 재베팅 (준비 중)',
      'board.segment': '세그먼트 선택', 'seg.now': '현재 선택',
      'cat.all': '전체', 'cat.slot': '슬롯', 'cat.live': '라이브', 'cat.sport': '스포츠', 'cat.fish': '피싱',
      'board.stepper': '베팅 배수', 'step.minus': '배수 줄이기', 'step.plus': '배수 늘리기', 'step.range': '범위 1–10, 한도에 닿으면 키가 잠깁니다.',
      'board.chips': '충전 금액', 'chip.selected': '선택',
      'rec.title': '베팅 내역', 'rec.filter': '게임 유형별 필터', 'rec.hint': '표를 좌우로 밀어 모든 열을 확인하세요', 'rec.caption': '베팅 내역, 금액 단위는 포인트',
      'tot.bet': '베팅 합계', 'tot.payout': '당첨 합계', 'tot.net': '손익 합계',
      'col.order': '주문 번호', 'col.game': '게임', 'col.time': '정산 시간', 'col.bet': '베팅 금액', 'col.valid': '유효 베팅', 'col.payout': '당첨 금액', 'col.net': '손익',
      'net.win': '승', 'net.loss': '패', 'net.even': '무',
      'empty.title': '이 분류에는 아직 베팅 내역이 없습니다', 'empty.sub': '다른 분류를 보거나 전체 내역으로 돌아가세요.', 'empty.cta': '전체 내역 보기',
      'toast.demo': '데모: 실제 사이트에서는 “{x}” 기능이 열립니다', 'toast.play': '데모: {x} 실행 중'
    },
    th: {
      'doc.title': 'แทกไทล์ | Bet100',
      skip: 'ข้ามไปยังเนื้อหาหลัก', 'lang.legend': 'ภาษา',
      'hero.title': 'กดลงไป| โชคก็มีน้ำหนัก',
      'hero.sub': 'เติมเงิน เลือกเกม ดูประวัติ — ทุกการกดลงสุดและเด้งกลับอย่างชัดเจน',
      'cta.deposit': 'เติมเงินเลย', 'cta.hot': 'ดูเกมยอดนิยม', 'cta.detail': 'ดูรายละเอียด', 'cta.cancel': 'ยกเลิกเดิมพัน',
      'pad.title': 'ทางลัด',
      'q.hot': 'ยอดนิยม', 'q.slots': 'สล็อต', 'q.live': 'คาสิโนสด', 'q.sports': 'กีฬา', 'q.fishing': 'ยิงปลา', 'q.mini': 'มินิเกม', 'q.promo': 'โปรโมชั่น', 'q.event': 'กิจกรรม',
      'games.title': 'ยอดนิยมสัปดาห์นี้', 'games.prev': 'ก่อนหน้า', 'games.next': 'ถัดไป', 'games.fav': 'รายการโปรด', 'games.play': 'เริ่มเล่น',
      'board.title': 'ปุ่มและตัวควบคุม', 'board.note': 'ลองชี้ กดค้าง หรือกด Tab ไล่ดู ทุกปุ่มมีระยะกดจริง',
      'board.matrix': 'สถานะปุ่ม', 'm.variant': 'ประเภท', 'm.primary': 'หลัก', 'm.secondary': 'รอง', 'm.danger': 'อันตราย',
      's.default': 'ปกติ', 's.hover': 'ชี้เมาส์', 's.pressed': 'กดค้าง', 's.focus': 'โฟกัส', 's.disabled': 'ปิดใช้งาน',
      'board.icons': 'ปุ่มไอคอน', 'icon.sound': 'เสียง', 'icon.share': 'แชร์', 'icon.fav': 'รายการโปรด', 'icon.locked': 'ยังไม่เปิดให้ใช้',
      'board.switch': 'สวิตช์', 'sw.sound': 'เสียงเอฟเฟกต์', 'sw.notify': 'แจ้งเตือนการจ่ายรางวัล', 'sw.locked': 'เดิมพันซ้ำอัตโนมัติ (เร็ว ๆ นี้)',
      'board.segment': 'ตัวเลือกแบบแบ่งส่วน', 'seg.now': 'ที่เลือกอยู่',
      'cat.all': 'ทั้งหมด', 'cat.slot': 'สล็อต', 'cat.live': 'คาสิโนสด', 'cat.sport': 'กีฬา', 'cat.fish': 'ยิงปลา',
      'board.stepper': 'ตัวคูณเดิมพัน', 'step.minus': 'ลดตัวคูณ', 'step.plus': 'เพิ่มตัวคูณ', 'step.range': 'ช่วง 1–10 ปุ่มจะล็อกเมื่อถึงขีดจำกัด',
      'board.chips': 'จำนวนเงินเติม', 'chip.selected': 'ที่เลือก',
      'rec.title': 'ประวัติการเดิมพัน', 'rec.filter': 'กรองตามประเภทเกม', 'rec.hint': 'เลื่อนตารางไปทางซ้าย–ขวาเพื่อดูทุกคอลัมน์', 'rec.caption': 'ประวัติการเดิมพัน หน่วยเป็นแต้ม',
      'tot.bet': 'ยอดเดิมพันรวม', 'tot.payout': 'ยอดจ่ายรวม', 'tot.net': 'ได้เสียรวม',
      'col.order': 'เลขที่คำสั่ง', 'col.game': 'เกม', 'col.time': 'เวลาที่ชำระ', 'col.bet': 'ยอดเดิมพัน', 'col.valid': 'ยอดเดิมพันที่มีผล', 'col.payout': 'ยอดจ่าย', 'col.net': 'ได้/เสีย',
      'net.win': 'ได้', 'net.loss': 'เสีย', 'net.even': 'เสมอ',
      'empty.title': 'หมวดนี้ยังไม่มีประวัติการเดิมพัน', 'empty.sub': 'ลองเลือกหมวดอื่น หรือกลับไปดูทั้งหมด', 'empty.cta': 'ดูประวัติทั้งหมด',
      'toast.demo': 'ตัวอย่าง: “{x}” จะเปิดฟังก์ชันจริงบนเว็บไซต์', 'toast.play': 'ตัวอย่าง: กำลังเปิด {x}'
    }
  };
  var HTML_LANG = { zh: 'zh-Hant', en: 'en', ko: 'ko', th: 'th' };

  var IMG = '../../assets/images/games/cms_v7_IMG';
  var GAMES = [
    { name: "Lion's Crown", img: '1236_game-cover-02' },
    { name: 'Golden Voyage', img: '1238_game-cover-04' },
    { name: 'Golden Pharaoh', img: '1239_game-cover-05' },
    { name: 'Treasure Hunt', img: '1321_game-cover-09' },
    { name: 'Wild Harvest', img: '1243_game-cover-09' },
    { name: 'Royal Roulette', img: '1244_game-cover-10' },
    { name: 'Blackjack Gold', img: '1245_game-cover-11' },
    { name: 'Coral Riches', img: '1246_game-cover-12' }
  ];

  var RECORDS = [
    ['202508120001', 'sport', '2025-08-12', '15:48', 50000, 50000, 92500],
    ['202508120002', 'slot', '2025-08-12', '15:31', 2000, 2000, 0],
    ['202508120003', 'live', '2025-08-12', '14:57', 10000, 10000, 19500],
    ['202508120004', 'slot', '2025-08-12', '14:20', 500, 500, 500],
    ['202508120005', 'sport', '2025-08-12', '13:42', 8000, 8000, 0],
    ['202508120006', 'live', '2025-08-12', '12:15', 25000, 0, 25000],
    ['202508120007', 'slot', '2025-08-12', '11:08', 1000, 1000, 12800],
    ['202508110008', 'sport', '2025-08-11', '22:36', 30000, 30000, 0],
    ['202508110009', 'live', '2025-08-11', '21:04', 5000, 5000, 9750],
    ['202508110010', 'slot', '2025-08-11', '20:47', 3000, 3000, 1200]
  ];

  var lang = 'zh';
  var recFilter = 'all';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return Math.abs(n).toLocaleString('en-US'); };
  var t = function (k) { return (DICT[lang] && DICT[lang][k]) || DICT.zh[k] || k; };

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var toastTimer;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2200);
  }

  /* 遊戲卡 */
  function renderGames() {
    var rail = $('#gameRail');
    var favs = {};
    $$('[data-game-fav]', rail).forEach(function (b) { favs[b.dataset.gameFav] = b.getAttribute('aria-pressed') === 'true'; });
    rail.innerHTML = GAMES.map(function (g, i) {
      var on = favs[i] ? 'true' : 'false';
      return '<li><article class="tile">' +
        '<div class="tile__media"><img class="tile__img" src="' + IMG + g.img + '.webp" width="480" height="640" alt="" loading="' + (i < 6 ? 'eager' : 'lazy') + '"></div>' +
        '<div class="tile__foot"><h3 class="tile__name">' + g.name + '</h3>' +
        '<div class="tile__acts">' +
        '<button type="button" class="key key--enamel key--icon key--sm key--latch" data-game-fav="' + i + '" aria-pressed="' + on + '" aria-label="' + t('games.fav') + ' ' + g.name + '">' +
        '<span class="key__cap"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="heart" d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0112 7.6 4.2 4.2 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/></svg></span></button>' +
        '<button type="button" class="key key--gold key--sm" data-game-play="' + i + '"><span class="key__cap">' + t('games.play') + '</span></button>' +
        '</div></div></article></li>';
    }).join('');
    updateRailKeys();
  }
  function updateRailKeys() {
    var rail = $('#gameRail');
    var max = rail.scrollWidth - rail.clientWidth - 2;
    $('[data-rail="-1"]').disabled = rail.scrollLeft <= 2;
    $('[data-rail="1"]').disabled = rail.scrollLeft >= max;
  }

  /* 投注紀錄 */
  function renderLedger() {
    var rows = RECORDS.filter(function (r) { return recFilter === 'all' || r[1] === recFilter; });
    var tot = { bet: 0, pay: 0 };
    $('#ledgerBody').innerHTML = rows.map(function (r) {
      var net = r[6] - r[4];
      tot.bet += r[4]; tot.pay += r[6];
      var kind = net > 0 ? 'win' : net < 0 ? 'loss' : 'even';
      var sign = net > 0 ? '+' : net < 0 ? '−' : '';
      return '<tr><td>' + r[0] + '</td>' +
        '<td><span class="cat">' + t('cat.' + r[1]) + '</span></td>' +
        '<td><span class="when">' + r[2] + '<span class="when__t">' + r[3] + '</span></span></td>' +
        '<td class="num">' + fmt(r[4]) + '</td>' +
        '<td class="num">' + fmt(r[5]) + '</td>' +
        '<td class="num">' + fmt(r[6]) + '</td>' +
        '<td class="num"><span class="net net--' + kind + '"><span class="sr-only">' + t('net.' + kind) + ' </span>' + sign + fmt(net) + '</span></td></tr>';
    }).join('');
    var empty = rows.length === 0;
    $('.table-scroll').hidden = empty;
    $('.scroll-hint').hidden = empty;
    $('#ledgerEmpty').hidden = !empty;
    var net = tot.pay - tot.bet;
    $('#totBet').textContent = fmt(tot.bet);
    $('#totPay').textContent = fmt(tot.pay);
    var nEl = $('#totNet');
    nEl.textContent = (net > 0 ? '+' : net < 0 ? '−' : '') + fmt(net);
    nEl.className = net > 0 ? 'is-win' : net < 0 ? 'is-loss' : '';
    ['all', 'sport', 'slot', 'live', 'fish'].forEach(function (c) {
      var n = RECORDS.filter(function (r) { return c === 'all' || r[1] === c; }).length;
      $('[data-count="' + c + '"]').textContent = n;
    });
  }

  /* 語言 */
  function applyLang(next) {
    lang = DICT[next] ? next : 'zh';
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t('doc.title');
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.dataset.i18n);
      if (v.indexOf('|') < 0) { el.textContent = v; return; }
      // 以 | 分段的標題：每段不可內部斷行，只在段落之間換行
      el.textContent = '';
      v.split('|').forEach(function (part) {
        var s = document.createElement('span');
        s.className = 'ph';
        s.textContent = part;
        el.appendChild(s);
      });
    });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    var heads = $$('.matrix__row--head [role="columnheader"]').slice(1);
    $$('.matrix__row:not(.matrix__row--head)').forEach(function (row) {
      $$('[role="cell"]', row).forEach(function (cell, i) { cell.setAttribute('data-label', heads[i].textContent); });
    });
    var checked = $('input[name="seg"]:checked');
    $('#segNow').textContent = t('cat.' + checked.value);
    renderGames();
    renderLedger();
    store('tactile-lang', lang);
  }

  /* 鍵盤按下時也給出下沉回饋（Enter 不會觸發 :active） */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var k = e.target.closest && e.target.closest('.key, .switch');
    if (k && !k.disabled) k.classList.add('is-pressed');
  });
  document.addEventListener('keyup', function () { $$('.key.is-pressed, .switch.is-pressed').forEach(function (k) { if (!k.closest('[inert]')) k.classList.remove('is-pressed'); }); });
  document.addEventListener('focusout', function (e) { if (e.target.classList && !e.target.closest('[inert]')) e.target.classList.remove('is-pressed'); });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('button, a');
    if (!el) return;
    if (el.hasAttribute('data-toggle') || el.hasAttribute('data-game-fav')) {
      el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    } else if (el.getAttribute('role') === 'switch') {
      el.setAttribute('aria-checked', el.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
    } else if (el.dataset.gamePlay) {
      toast(t('toast.play').replace('{x}', GAMES[+el.dataset.gamePlay].name));
    } else if (el.dataset.demo) {
      toast(t('toast.demo').replace('{x}', t(el.dataset.demo)));
    } else if (el.dataset.rail) {
      var rail = $('#gameRail');
      rail.scrollBy({ left: +el.dataset.rail * rail.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else if (el.dataset.step) {
      var v = Math.min(10, Math.max(1, +$('#stepVal').textContent + +el.dataset.step));
      $('#stepVal').textContent = v;
      syncStepper();
    } else if (el.id === 'emptyReset') {
      $('input[name="rec"][value="all"]').checked = true;
      recFilter = 'all';
      renderLedger();
      $('input[name="rec"][value="all"]').focus();
    } else if (el.getAttribute('href') === '#amount') {
      e.preventDefault();
      var tray = $('#amount');
      tray.scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('input[name="chip"]:checked').focus({ preventScroll: true });
    }
  });

  function syncStepper() {
    var v = +$('#stepVal').textContent;
    $('[data-step="-1"]').disabled = v <= 1;
    $('[data-step="1"]').disabled = v >= 10;
  }

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'lang') applyLang(el.value);
    else if (el.name === 'seg') $('#segNow').textContent = t('cat.' + el.value);
    else if (el.name === 'chip') $('#chipVal').textContent = fmt(+el.value);
    else if (el.name === 'rec') { recFilter = el.value; renderLedger(); }
  });

  $('#gameRail').addEventListener('scroll', function () { requestAnimationFrame(updateRailKeys); }, { passive: true });
  window.addEventListener('resize', updateRailKeys);

  var saved = store('tactile-lang');
  if (saved && DICT[saved]) {
    var r = $('input[name="lang"][value="' + saved + '"]');
    if (r) r.checked = true;
  }
  syncStepper();
  applyLang(saved && DICT[saved] ? saved : 'zh');
})();
