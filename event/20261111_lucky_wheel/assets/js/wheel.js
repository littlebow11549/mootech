(function () {
  'use strict';

  var cfg = window.EVENT_CONFIG;
  var I18n = window.EventI18n;
  var Sound = window.EventSound;
  var t = I18n.t;
  var pick = I18n.pick;
  var content = window.EventStore.load();
  var invalid = !window.EventStore.isValid(content);
  var prizes = invalid ? [] : content.prizes;
  var n = prizes.length;
  var seg = n ? 360 / n : 0;
  var HUB = window.EVENT_HUB;
  var SAVE = 'event_' + cfg.eventId;
  var PLAYER_KEY = SAVE + '_player' + (HUB ? HUB.saveSuffix : '');
  // Saves from before the two wheels, and the game centre, kept their own.
  var OLD_PLAYER_KEYS = [SAVE + '_player', 'event_20261111_lucky_wheel_player'];
  var LABELS_KEY = SAVE + '_labels';
  var QUICK_KEY = SAVE + '_quick';

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage');
  var disc = $('wheelDisc');
  var btnSpin = $('btnSpin');
  var modal = $('resultModal');
  var toast = $('toast');
  var mascot = $('mascot');

  var encodePlayer = window.createPlayerEncoder();
  var player = loadPlayer();
  var recordPager = window.createRecordPager($('recordList'), t, renderRecords);
  var rotation = 0;
  var spinning = false;
  var toastTimer = null;
  var idleTimer = null;
  var idleIndex = 0;
  var mascotState = 'idle';
  var lastPrize = null;
  var autoResults = null;
  var autoRemaining = 0;
  var autoTotal = 0;
  var autoBatch = 0;
  var autoFast = false;
  var autoStopping = false;
  var celebrating = false;
  var quick = false;
  try { quick = localStorage.getItem(QUICK_KEY) === 'on'; } catch (e) { /* off by default */ }
  var spinFinish = null;
  var resultFinish = null;
  var spinTimer = null;
  var resultTimer = null;
  var resultPending = false;
  var resultArtCache = {};

  function loadResultArt(src, priority) {
    if (!src) return Promise.resolve(true);
    var url = new URL(src, document.baseURI).href;
    var entry = resultArtCache[url];
    if (!entry || entry.failed) {
      var image = new Image();
      entry = { image: image, failed: false };
      resultArtCache[url] = entry;
      entry.promise = new Promise(function (resolve) {
        image.onload = function () {
          var decoded = image.decode ? image.decode() : Promise.resolve();
          decoded.then(function () { resolve(true); }, function () { entry.failed = true; resolve(false); });
        };
        image.onerror = function () { entry.failed = true; resolve(false); };
      });
      image.decoding = 'async';
      image.fetchPriority = priority;
      image.src = url;
    } else entry.image.fetchPriority = priority;
    return entry.promise;
  }

  function prepareResultArt(priority, prize) {
    if (prize && prize.icon) loadResultArt(prize.icon, priority);
    return Promise.all([
      loadResultArt(pick(cfg.images.modalBg), priority),
      loadResultArt(pick(cfg.images.btnPrimary), priority)
    ]).then(function (ready) { return ready.every(Boolean); });
  }

  function waitForResultArt(prize) {
    return new Promise(function (resolve) {
      var timer = setTimeout(function () { resolve(false); }, 5000);
      prepareResultArt('high', prize).then(function (ready) { clearTimeout(timer); resolve(ready); });
    });
  }

  function autoCount() { return Math.min(10, Math.max(0, Math.trunc(player.chances))); }

  function renderAutoControls() {
    btnSpin.classList.toggle('is-disabled', resultPending || player.chances <= 0 || !n);
    var auto = $('btnAutoSpin');
    var running = !!autoResults && spinning && !celebrating;
    auto.disabled = running ? autoFast || autoStopping || autoRemaining < 2 : spinning || resultPending || !modal.hidden || player.chances <= 0 || !n;
    auto.textContent = running
      ? (autoStopping ? t('auto.stopping') : t('auto.stop', { n: autoResults.length + 1, total: autoTotal }))
      : HUB && n && player.chances <= 0 ? t('hub.tomorrow') : t('auto.start', { n: autoCount() });
    $('btnSkipSpin').hidden = false;
    $('btnSkipSpin').disabled = !spinning || celebrating;
    $('btnQuick').setAttribute('aria-pressed', String(quick));
  }

  function stopAuto() {
    autoStopping = true;
    autoRemaining = Math.min(autoRemaining, 1);
    renderAutoControls();
  }

  function autoSpin() {
    if (spinning || resultPending || !modal.hidden || player.chances <= 0 || !n) return;
    autoResults = [];
    autoBatch = Date.now();
    autoTotal = autoCount();
    autoRemaining = autoTotal;
    autoFast = false;
    autoStopping = false;
    spin(true);
  }

  function skipSpin() {
    if (!spinning || celebrating) return;
    Sound.stopSpin();
    if (autoResults) autoFast = true;
    if (spinFinish) spinFinish();
    if (resultFinish) resultFinish();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // 後台改過內容（updatedAt 變了）就重發次數，避免沿用舊獎項的紀錄。
  function readPlayer(key) {
    try {
      var s = JSON.parse(localStorage.getItem(key));
      if (s && s.version === content.updatedAt && typeof s.chances === 'number' && Array.isArray(s.records)) return s;
    } catch (e) { /* localStorage 不可用時退回記憶體狀態 */ }
    return null;
  }

  function loadPlayer() {
    var own = readPlayer(PLAYER_KEY);
    for (var i = 0; !own && i < OLD_PLAYER_KEYS.length; i++) own = readPlayer(OLD_PLAYER_KEYS[i]);
    return own || freshPlayer();
  }

  function freshPlayer() {
    return { version: content.updatedAt, chances: Number(content.freeSpins) || 0, records: [] };
  }

  function savePlayer() {
    try { localStorage.setItem(PLAYER_KEY, encodePlayer(player)); } catch (e) { /* 同上 */ }
  }

  // 版面元件圖（徽章、卡片框…）以 CSS 變數 --ev-img-<key> 提供給 event.css；沒設定的 key 走 CSS 預設樣式
  function applyImageVars() {
    var root = document.documentElement.style;
    Object.keys(cfg.images).forEach(function (key) {
      var src = pick(cfg.images[key]);
      // CSS 變數裡的 url() 會以「使用它的樣式表」為基準解析相對路徑，所以先轉成絕對網址
      if (typeof src === 'string' && src) root.setProperty('--ev-img-' + key, 'url("' + new URL(src, document.baseURI).href + '")');
    });
  }

  function applyImages() {
    applyImageVars();
    document.querySelectorAll('[data-img]').forEach(function (el) {
      var key = el.getAttribute('data-img');
      var src = pick(cfg.images[key]);
      if (!src) return;
      if (el.tagName === 'IMG') { el.decoding = 'async'; el.src = src; }
      else el.style.backgroundImage = 'url("' + src + '")';
    });
  }

  function wheelColor(i) {
    var css = getComputedStyle(document.documentElement);
    var len = parseInt(css.getPropertyValue('--ev-wheel-count'), 10) || 1;
    var k = i % len;
    // 獎項數除不盡色數時，最後一格可能與第一格同色而相鄰，改用下一個顏色
    if (i === n - 1 && n > 1 && k === 0) k = 1 % len;
    // 後台可為單一獎項指定顏色（color／textColor）；沒指定的用預設色票輪流
    var own = prizes[i] || {};
    if (own.color) return { bg: own.color, text: own.textColor || '#ffffff' };
    return {
      bg: css.getPropertyValue('--ev-wheel-' + (k + 1)).trim(),
      text: css.getPropertyValue('--ev-wheel-' + (k + 1) + '-text').trim()
    };
  }

  function point(deg, r) {
    var a = deg * Math.PI / 180;
    return [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];
  }

  function renderWheel() {
    var R = 300;
    var paths = '';
    var lines = '';
    for (var i = 0; i < n; i++) {
      var c = wheelColor(i);
      var p1 = point(i * seg - seg / 2, R);
      var p2 = point(i * seg + seg / 2, R);
      paths += '<path d="M0 0L' + p1.join(' ') + 'A' + R + ' ' + R + ' 0 0 1 ' + p2.join(' ') + 'Z" fill="' + c.bg + '"/>';
      lines += '<line x1="0" y1="0" x2="' + p2[0] + '" y2="' + p2[1] + '"/>';
    }
    disc.querySelector('svg').innerHTML = paths + '<g class="ev-wheel-dividers">' + lines + '</g>';
    var list = $('wheelLabels');
    list.style.setProperty('--ev-label-w', Math.min(34, 2 * 30 * Math.sin(Math.PI / n)) + '%');
    list.classList.toggle('is-dense', n > 8);
    renderWheelLabels();
  }

  function renderWheelLabels() {
    $('wheelLabels').innerHTML = prizes.map(function (p, i) {
      var name = String(pick(p.label || p.name));
      return '<li style="--ev-angle:' + (i * seg) + 'deg;--ev-label-color:' + wheelColor(i).text + '">' +
        '<span class="ev-wheel-label' + (name.length > 12 ? ' is-long' : '') + '">' +
        (p.icon ? '<img src="' + esc(p.icon) + '" alt="" />' : '') +
        '<span>' + esc(name) + '</span></span></li>';
    }).join('');
  }

  // 燈泡分三層：全部熄燈（不動）＋奇數亮燈一組＋偶數亮燈一組；閃爍只切換兩組的透明度，
  // 24 顆燈泡共用 2 個動畫，手機上比每顆各自動畫省很多
  function renderBulbs() {
    var off = '', on = ['', ''];
    for (var i = 0; i < cfg.bulbCount; i++) {
      var a = (i / cfg.bulbCount) * Math.PI * 2;
      var pos = '<i style="left:' + (50 + 46.6 * Math.sin(a)).toFixed(2) + '%;top:' + (50 - 46.6 * Math.cos(a)).toFixed(2) + '%"></i>';
      off += pos;
      on[i % 2] += pos;
    }
    $('wheelBulbs').innerHTML = '<div class="ev-bulbs-off">' + off + '</div>' +
      '<div class="ev-bulbs-on">' + on[0] + '</div><div class="ev-bulbs-on ev-bulbs-on--b">' + on[1] + '</div>';
  }

  function renderContent() {
    $('period').textContent = content.period ? t('period', { p: content.period }) : '';
    $('rulesTitle').textContent = pick(content.rulesTitle) || t('rules.title');
    var rules = (pick(content.rules) || []).filter(function (r) { return String(r).trim(); });
    $('rulesList').innerHTML = rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
    $('rulesList').hidden = !rules.length;
    $('rulesEmpty').hidden = rules.length > 0;
  }

  // 中獎跑馬燈：winners 由後台提供（prize 為獎項索引或 {en,ko,th,zh} 名稱）；內容複製一份讓捲動無縫
  function renderTicker() {
    var list = (content.winners || []).map(function (w) {
      var prize = typeof w.prize === 'number' ? (prizes[w.prize] || {}).name : w.prize;
      return prize ? t('ticker.item', { name: esc(w.name), prize: esc(pick(prize)) }) : '';
    }).filter(Boolean);
    $('ticker').hidden = !list.length;
    var html = list.map(function (x) { return '<span class="ev-ticker-item">' + x + '</span>'; }).join('');
    $('tickerItems').innerHTML = html + html;
  }

  function prizeOf(record) {
    return prizes.find(function (p) { return record.id ? p.id === record.id : p.name.en === record.name.en; }) || { name: record.name };
  }

  // 同一次連抽的紀錄合併成一組
  function recordGroups() {
    var groups = [];
    player.records.forEach(function (r) {
      var last = groups[groups.length - 1];
      if (r.batch && last && last.batch === r.batch) last.items.push(r);
      else groups.push({ batch: r.batch, items: [r] });
    });
    return groups;
  }

  function tally(list) {
    var rows = [];
    list.forEach(function (prize) {
      var row = rows.find(function (x) { return x.prize === prize || x.prize.name.en === prize.name.en; });
      if (row) row.count++;
      else rows.push({ prize: prize, count: 1 });
    });
    return rows.sort(function (a, b) { return (a.prize.isLose ? 1 : 0) - (b.prize.isLose ? 1 : 0) || a.prize.weight - b.prize.weight; });
  }

  function renderRecords() {
    var list = $('recordList');
    var fragment = document.createDocumentFragment();
    $('recordEmpty').hidden = player.records.length > 0;
    recordPager.slice(recordGroups()).forEach(function (group) {
      var li = document.createElement('li');
      var first = group.items[0];
      var time = '<time>' + esc(first.time) + '</time>';
      if (group.items.length > 1) {
        li.className = 'ev-record ev-record--batch';
        li.innerHTML = '<span>' + esc(t('records.batch', { n: group.items.length })) + '</span>' + time +
          '<span class="ev-record-icons">' + tally(group.items.map(prizeOf)).map(function (row) {
            return '<span' + (row.prize.isLose ? ' class="is-back"' : '') + '>' + (row.prize.icon ? '<img src="' + esc(row.prize.icon) + '" alt="' + esc(pick(row.prize.name)) + '" />' : esc(pick(row.prize.name))) + '×' + row.count + '</span>';
          }).join('') + '</span>';
      } else {
        var prize = prizeOf(first);
        li.className = 'ev-record' + (prize.isLose ? ' is-back' : '');
        li.innerHTML = '<span>' + esc(pick(prize.name)) + (prize.isLose ? '<small>' + esc(t('records.back')) + '</small>' : '') + '</span>' + time;
      }
      fragment.appendChild(li);
    });
    list.replaceChildren($('recordEmpty'), fragment);
    renderCollection();
  }

  // 各獎品累計：只在遊戲中心版顯示
  function renderCollection() {
    var box = $('collection');
    box.hidden = !HUB || !n;
    if (box.hidden) return;
    var kinds = prizes.filter(function (p) { return !p.isLose; }).sort(function (a, b) { return a.weight - b.weight; });
    var counts = kinds.map(function (p) { return player.records.filter(function (r) { return prizeOf(r) === p; }).length; });
    $('collectionTitle').textContent = t('collection.title', { n: counts.filter(Boolean).length, total: kinds.length });
    $('collectionList').innerHTML = kinds.map(function (p, i) {
      return '<li' + (counts[i] ? '' : ' class="is-missing"') + '><img src="' + esc(p.icon) + '" alt="" /><b>' + counts[i] + '</b><span>' + esc(pick(p.label || p.name)) + '</span></li>';
    }).join('');
  }

  // 生存轉盤的樓層：每轉 cfg.floorSize 次過一層
  function renderFloors() {
    var box = $('floors');
    box.hidden = !HUB || !cfg.floorSize || !n;
    if (box.hidden) return;
    var passed = player.passed || 0;
    var step = passed % cfg.floorSize;
    var pips = '';
    for (var i = 0; i < cfg.floorSize; i++) pips += '<i' + (i < step ? ' class="is-on"' : '') + '></i>';
    box.innerHTML = '<b>' + esc(t('floor.label', { f: Math.floor(passed / cfg.floorSize) + 1 })) + '</b><span aria-hidden="true">' + pips + '</span><em>' + step + '/' + cfg.floorSize + '</em>';
  }

  function renderChances() {
    $('chances').textContent = player.chances;
    renderAutoControls();
    btnSpin.classList.toggle('is-disabled', resultPending || player.chances <= 0 || !n);
  }

  function renderAssetLabels() {
    var specs = cfg.assetSpecs;
    document.querySelectorAll('[data-asset]').forEach(function (el) {
      el.textContent = el.getAttribute('data-asset').split(' ').map(function (k) {
        return specs[k].replace('{locale}', I18n.getLocale()).replace('{state}', mascotState);
      }).join('\n');
    });
  }

  // iframe 嵌入模式另有版面樣式；素材標籤僅在明確開啟時顯示。
  var embedded = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  document.documentElement.classList.toggle('is-embedded', embedded);
  function labelsOn() {
    try {
      var v = localStorage.getItem(LABELS_KEY);
      return v === 'on';
    } catch (e) { return false; }
  }

  function renderLabelToggle() {
    var on = document.body.classList.contains('show-asset-labels');
    $('btnLabels').setAttribute('aria-pressed', String(on));
    $('labelsState').textContent = t(on ? 'mock.on' : 'mock.off');
  }

  // 所有吉祥物 GIF 都從同一張基準幀開始、回到同一張結束，且每段長度相同（cfg.mascot.loopMs），
  // 所以切換時等目前這段播完一輪（剛好回到基準幀）再換，畫面不會跳；第一次顯示則立即換。
  var mascotShownAt = 0;
  var mascotSwapTimer = null;

  // Keep the current frame visible until the requested animation loads successfully.
  var mascotCache = {};
  function loadMascot(src, done) {
    if (!src) { if (done) done(false); return; }
    var entry = mascotCache[src];
    if (!entry || entry.failed) {
      entry = mascotCache[src] = { ready: false, failed: false, cbs: [] };
      var img = new Image();
      img.decoding = 'async';
      img.fetchPriority = 'low';
      function settle(ok) {
        entry.ready = ok;
        entry.failed = !ok;
        entry.cbs.splice(0).forEach(function (cb) { cb(ok); });
      }
      img.onload = function () { settle(true); };
      img.onerror = function () { settle(false); };
      img.src = src;
    }
    if (done) { if (entry.ready) done(true); else entry.cbs.push(done); }
  }
  // 第一段動畫可用後再依序預載其他動作；省流量模式／2G 改為按需載入。
  function preloadMascots() {
    var net = navigator.connection || {};
    if (net.saveData || /2g/.test(net.effectiveType || '')) return;
    var list = [cfg.mascot.spinning, cfg.mascot.result, cfg.mascot.lose].concat(cfg.mascot.idle).filter(Boolean);
    (function next(i) { if (i < list.length) loadMascot(list[i], function () { next(i + 1); }); })(0);
  }

  var mascotWant = null;
  function showMascot(src, state) {
    if ((document.documentElement.classList.contains('host-2d-v5') || document.documentElement.classList.contains('host-2d-v6')) && window.matchMedia('(prefers-reduced-motion: reduce)').matches) src = cfg.mascot.poster;
    clearTimeout(mascotSwapTimer);
    mascotWant = src;
    var swap = function () {
      if (mascotWant !== src) return;
      mascot.src = src;
      mascotShownAt = performance.now();
      mascotState = state;
      renderAssetLabels();
    };
    loadMascot(src, function (ready) {
      if (!ready || mascotWant !== src) return;
      var loop = cfg.mascot.loopMs;
      if (!mascotShownAt || !loop) { swap(); return; }
      var wait = (loop - (performance.now() - mascotShownAt) % loop) % loop;
      mascotSwapTimer = setTimeout(swap, wait);
    });
  }

  function setMascot(state, outcome) {
    if ((document.documentElement.classList.contains('host-2d-v5') || document.documentElement.classList.contains('host-2d-v6')) && state === 'result' && outcome && outcome.isLose) state = 'lose';
    if (["3d","3d-v2","3d-v3"].includes(new URLSearchParams(location.search).get("host"))) window.dispatchEvent(new CustomEvent("ar066-host-state", { detail: { state: state, win: !!outcome && !outcome.isLose } }));
    clearTimeout(idleTimer);
    if (state === 'idle') {
      var i = idleIndex % cfg.mascot.idle.length;
      var src = cfg.mascot.idle[i];
      showMascot(src, src.split('/').pop().replace(/\.[a-z]+$/, ''));
      idleTimer = setTimeout(function () {
        idleIndex++;
        setMascot('idle');
      }, cfg.idleSwapMs);
    } else {
      // 「失望」動作還沒交付時先用「慶祝」那段
      var key = state === 'lose' && !cfg.mascot.lose ? 'result' : state;
      showMascot(cfg.mascot[key], state);
    }
  }

  /** 開獎光效等級：後台沒給 tier 的獎項，依中獎機率高低換算。 */
  function glowTier(prize) {
    if (prize.isLose) return 0;
    if (prize.tier) return prize.tier + (prize.tier > 1 ? 1 : 0);
    var share = Number(prize.weight) / prizes.reduce(function (s, p) { return s + Number(p.weight); }, 0);
    return share < 0.02 ? 4 : share < 0.06 ? 3 : share < 0.15 ? 2 : 1;
  }
  /** 輪盤在畫面上的圓心與半徑；旋轉中的外框會變大，半徑改用版面寬度。 */
  function wheelSpot() {
    var b = disc.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: disc.offsetWidth / 2 };
  }

  function setStage(state) {
    stage.classList.toggle('is-spinning', state === 'spinning');
    stage.classList.toggle('is-result', state === 'result');
  }

  function pickIndex() {
    var total = prizes.reduce(function (s, p) { return s + Number(p.weight); }, 0);
    var r = Math.random() * total;
    for (var i = 0; i < n; i++) {
      r -= Number(prizes[i].weight);
      if (r < 0) return i;
    }
    return n - 1;
  }

  function showToast(text, ms) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, ms || 2200);
  }

  function now() {
    var d = new Date();
    var p = function (x) { return String(x).padStart(2, '0'); };
    return d.getFullYear() + '/' + p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function reveal(prize) {
    celebrating = true;
    renderAutoControls();
    return window.EventCelebrate.play({
      tier: prize.tier, icon: prize.icon, title: t('cel.' + prize.tier), name: pick(prize.name), tone: prize.color,
      host: cfg.mascot.result, coin: (prizes.find(function (p) { return p.id === 'coins'; }) || {}).icon, sound: Sound.isEnabled()
    }).then(function () { celebrating = false; });
  }

  function pressFeedback() {
    stopHoverMotion();
    Sound.click();
    btnSpin.classList.add('is-pressing');
    setTimeout(function () { btnSpin.classList.remove('is-pressing'); }, 140);
    // Vibration is optional: unsupported or denied devices retain visual feedback.
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(18);
    } catch (e) { /* The draw must not depend on device haptics. */ }
  }

  function spin(fromAuto) {
    if (spinning || resultPending || !modal.hidden || (autoResults && fromAuto !== true)) return;
    if (!n) { showToast(t('toast.noPrizes')); return; }
    // 另一個分頁可能剛抽過，先讀最新存檔
    player = readPlayer(PLAYER_KEY) || player;
    if (player.chances <= 0) { renderChances(); showToast(t(HUB ? 'hub.empty' : 'toast.noChances')); return; }
    if (HUB && window.EventCelebrate) window.EventCelebrate.prime();

    prepareResultArt('high');
    if (!autoFast) pressFeedback();
    var idx = pickIndex();
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var duration = autoFast ? 0 : reduced ? 600 : quick ? cfg.quickSpinMs : cfg.spinDurationMs;

    // 落點留 15% 邊界避免停在分隔線上；以「目前角度取模後」補齊，連續抽獎才不會偏移。
    var jitter = (Math.random() - 0.5) * seg * 0.7;
    var target = (360 - idx * seg + jitter) % 360;
    var current = ((rotation % 360) + 360) % 360;
    rotation += cfg.minFullTurns * 360 + (target - current + 360) % 360;

    spinning = true;
    // 結果在按下時就寫入存檔，中途重新整理不會白扣；畫面等揭曉才更新
    var prize = prizes[idx];
    var floor = 0;
    player.chances -= 1;
    $('chances').textContent = player.chances;
    if (prize.isLose) player.chances += 1;
    if (HUB && cfg.floorSize) {
      player.passed = (player.passed || 0) + 1;
      if (player.passed % cfg.floorSize === 0) { floor = player.passed / cfg.floorSize; player.chances += 1; }
    }
    var record = { name: prize.name, time: now() };
    if (prize.id) record.id = prize.id;
    if (autoResults) record.batch = autoBatch;
    player.records.push(record);
    savePlayer();
    renderAutoControls();
    btnSpin.setAttribute('aria-busy', 'true');
    if (!autoFast) { setStage('spinning'); setMascot('spinning'); }
    if (!autoFast) Sound.drumroll(duration);
    var charge = !autoFast && window.EventGlow ? window.EventGlow.charge(wheelSpot(), duration / 1000) : null;

    disc.style.transitionDuration = duration + 'ms';
    disc.style.transform = 'rotate(' + rotation + 'deg)';

    // Completion callbacks are cleared before settling so Skip cannot award twice.
    spinFinish = function () {
      if (!spinFinish) return;
      spinFinish = null;
      clearTimeout(spinTimer);
      // 進行中的 transition 不會因為改時長而停下，要先拿掉再落位
      disc.style.transition = 'none';
      disc.style.transform = 'rotate(' + rotation + 'deg)';
      void disc.offsetWidth;
      disc.style.transition = '';
      if (!autoFast) { setStage('result'); setMascot('result', prize); Sound.finale(false); renderRecords(); }
      if (charge) {
        charge.stop();
        // 大獎後面還有全螢幕慶祝，轉盤上先收著點。
        window.EventGlow.hit(wheelSpot(), HUB && prize.tier > 1 ? 2 : glowTier(prize), { half: seg * Math.PI / 360, turn: jitter * Math.PI / 180 });
      }
      renderChances();
      renderFloors();
      if (floor) showToast(t('floor.done', { f: floor }));
      resultFinish = function () {
        if (!resultFinish) return;
        resultFinish = null;
        clearTimeout(resultTimer);
        if (autoResults) { autoResults.push(prize); autoRemaining -= 1; }
        var more = !!autoResults && autoRemaining > 0 && player.chances > 0;
        var big = prize;
        if (autoFast) big = !more && tally(autoResults)[0].prize;
        if (HUB && big && big.tier > 1 && window.EventCelebrate) reveal(big).then(settle);
        else settle();
        function settle() {
          spinning = false;
          btnSpin.removeAttribute('aria-busy');
          if (more && autoRemaining > 0) { spin(true); if (spinning) return; }
          autoRemaining = 0;
          if (autoFast) { renderRecords(); setStage('result'); setMascot('result', prize); }
          openModal(prize);
          renderAutoControls();
        }
      };
      if (autoFast) resultFinish();
      else resultTimer = setTimeout(resultFinish, autoResults ? 180 : quick ? 250 : cfg.resultHoldMs);
    };
    spinTimer = setTimeout(spinFinish, duration ? duration + 50 : 0);
  }

  function renderModal() {
    if (!lastPrize) return;
    var summary = $('autoResults');
    summary.hidden = !autoResults;
    $('resultName').hidden = !!autoResults;
    if (autoResults) {
      $('resultTitle').textContent = t('auto.results', { n: autoResults.length });
      $('btnClose').textContent = t('modal.claim');
      summary.replaceChildren();
      tally(autoResults).forEach(function (row) {
        var li = document.createElement('li');
        li.className = row.prize.tier > 1 ? 'is-big' : '';
        li.innerHTML = (row.prize.icon ? '<img src="' + esc(row.prize.icon) + '" alt="" />' : '') + '<b>×' + row.count + '</b><span>' + esc(pick(row.prize.label || row.prize.name)) + '</span>';
        summary.appendChild(li);
      });
      return;
    }
    $('resultTitle').textContent = t(lastPrize.isLose ? 'modal.lose' : 'modal.win');
    $('btnClose').textContent = t(lastPrize.isLose ? 'modal.ok' : 'modal.claim');
    $('resultName').textContent = pick(lastPrize.name);
  }

  async function openModal(prize) {
    resultPending = true;
    btnSpin.setAttribute('aria-busy', 'true');
    renderAutoControls();
    var ready = await waitForResultArt(prize);
    modal.querySelector('.ev-modal-box').classList.toggle('is-art-fallback', !ready);
    lastPrize = prize;
    var icon = $('resultIcon');
    icon.hidden = !!autoResults || !prize.icon;
    if (prize.icon) icon.src = prize.icon;
    var best = Math.max.apply(null, (autoResults || [prize]).map(glowTier));
    modal.dataset.grade = best === 0 ? 'retry' : best >= 3 ? 'grand' : 'win';
    renderModal();
    resultPending = false;
    btnSpin.removeAttribute('aria-busy');
    modal.hidden = false;
    if (window.EventGlow) window.EventGlow.settle();
    renderAutoControls();
    if (!(HUB && !autoResults && prize.tier > 1)) Sound.reward(false);
    $('btnClose').focus();
  }

  function closeModal() {
    modal.hidden = true;
    autoResults = null;
    autoFast = false;
    renderAutoControls();
    setStage('idle');
    setMascot('idle');
    Sound.stopReward();
    Sound.bgmDuck(false);
    btnSpin.focus();
  }

  function renderSound() {
    var on = Sound.isEnabled();
    $('btnSound').setAttribute('aria-pressed', String(on));
    $('btnSound').setAttribute('aria-label', t(on ? 'sound.off' : 'sound.on'));
    $('soundIcon').src = on ? cfg.images.soundOn : cfg.images.soundOff;
  }

  function renderLocale() {
    document.title = t('title.alt');
    applyImages();
    if (n) renderWheelLabels();
    renderContent();
    renderTicker();
    renderRecords();
    renderSound();
    renderFloors();
    renderAutoControls();
    renderModal();
    renderLabelToggle();
    renderAssetLabels();
  }

  var hoverMotion = null;
  var hoverInside = false;
  var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  function stopHoverMotion() {
    if (hoverMotion) hoverMotion.cancel();
    hoverMotion = null;
  }
  function hoverTransform(scale) { return 'translate(-50%, -50%) scale(' + scale + ')'; }
  function startHoverMotion() {
    if (!hoverInside || spinning || btnSpin.classList.contains('is-disabled') || motionPreference.matches) return;
    var current = getComputedStyle(btnSpin).transform;
    stopHoverMotion();
    hoverMotion = btnSpin.animate([
      { transform: current, offset: 0, easing: 'ease-out' },
      { transform: 'translate(-50%, -50%) scale(1.10, 0.94)', offset: 0.35, easing: 'ease-in-out' },
      { transform: 'translate(-50%, -50%) scale(0.98, 1.05)', offset: 0.68, easing: 'ease-out' },
      { transform: hoverTransform(1), offset: 1 }
    ], { duration: 520 / 3, fill: 'forwards' });
  }
  btnSpin.addEventListener('pointerenter', function (e) {
    if (e.pointerType !== 'mouse') return;
    hoverInside = true;
    if (spinning || btnSpin.classList.contains('is-disabled')) return;
    Sound.hover();
    startHoverMotion();
  });
  btnSpin.addEventListener('pointerleave', function () {
    hoverInside = false;
    if (!hoverMotion) return;
    var current = getComputedStyle(btnSpin).transform;
    stopHoverMotion();
    if (!motionPreference.matches && !spinning) {
      hoverMotion = btnSpin.animate([
        { transform: current }, { transform: hoverTransform(1) }
      ], { duration: 220 / 3, easing: 'ease-out' });
    }
  });
  // Release the animation's transform before CSS applies the pressed state.
  btnSpin.addEventListener('pointerdown', stopHoverMotion);
  btnSpin.addEventListener('pointerup', function () {
    if (hoverInside && !spinning) requestAnimationFrame(startHoverMotion);
  });
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', function () {
    stopHoverMotion();
    if (!motionPreference.matches) startHoverMotion();
  });
  btnSpin.addEventListener('click', spin);
  $('btnAutoSpin').addEventListener('click', function () { if (autoResults && spinning) stopAuto(); else autoSpin(); });
  $('btnSkipSpin').addEventListener('click', skipSpin);
  $('btnQuick').addEventListener('click', function () {
    quick = !quick;
    try { localStorage.setItem(QUICK_KEY, quick ? 'on' : 'off'); } catch (e) { /* 只在本次頁面生效 */ }
    renderAutoControls();
  });
  window.addEventListener('storage', function (e) {
    if (e.key !== PLAYER_KEY || spinning || resultPending) return;
    player = readPlayer(PLAYER_KEY) || player;
    renderChances();
    renderRecords();
    renderFloors();
  });
  $('btnClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  $('btnSound').addEventListener('click', function () {
    Sound.setEnabled(!Sound.isEnabled());
    renderSound();
  });
  $('btnLabels').addEventListener('click', function () {
    var on = !document.body.classList.contains('show-asset-labels');
    document.body.classList.toggle('show-asset-labels', on);
    try { localStorage.setItem(LABELS_KEY, on ? 'on' : 'off'); } catch (e) { /* 只在本次頁面生效 */ }
    renderLabelToggle();
  });
  $('btnReset').addEventListener('click', function () {
    if (spinning || resultPending) return;
    player = freshPlayer();
    player.chances = cfg.mockResetSpins;
    savePlayer();
    renderChances();
    renderRecords();
    showToast(t('toast.reset', { n: player.chances }));
  });
  // 獎項數量預覽（內部用）：獎項本來就由後台決定、扇區由程式依數量畫出；這裡只在本分頁暫時增減，
  // 方便看 3～12 項時盤面的樣子。快捷鍵 Ctrl+Alt+↑／↓（Mac：Control+Option+↑／↓），內部面板也有按鈕。
  // 減少＝取前 N 項；增加＝補上「Prize N」假獎項（圖示沿用現有獎項輪流）。不會寫回後台。
  var PRIZE_PREVIEW_KEY = 'event-prize-preview';
  var basePrizes = prizes.slice();
  function previewPrizes(count) {
    var list = basePrizes.slice(0, count);
    for (var k = list.length; k < count; k++) {
      var src = basePrizes[k % basePrizes.length] || {};
      list.push({ name: I18n.all('mock.prize', { n: k + 1 }), icon: src.icon, weight: 10, isLose: false, preview: true });
    }
    return list;
  }
  function setPrizeCount(count, silent) {
    if (!basePrizes.length || spinning || resultPending) return;
    var lim = cfg.prizeLimits;
    if (count < lim.min || count > lim.max) {
      if (!silent) showToast(t('toast.prizeLimit', { min: lim.min, max: lim.max }));
      return;
    }
    prizes = previewPrizes(count);
    n = prizes.length;
    seg = 360 / n;
    rotation = 0;
    disc.style.transitionDuration = '0ms';
    disc.style.transform = 'rotate(0deg)';
    renderWheel();
    renderTicker();
    $('panelPrizeCount').textContent = n;
    try { sessionStorage.setItem(PRIZE_PREVIEW_KEY, String(n)); } catch (e) { /* 只在本次頁面生效 */ }
    if (!silent) showToast(t('toast.prizes', { n: n }));
  }
  document.addEventListener('keydown', function (e) {
    if (!e.ctrlKey || !e.altKey || e.metaKey || e.shiftKey) return;
    if (e.code !== 'ArrowUp' && e.code !== 'ArrowDown') return;
    var el = e.target;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    setPrizeCount(n + (e.code === 'ArrowUp' ? 1 : -1));
  });
  $('panelPrizeCount').textContent = n;
  // 內部面板（獎項數、重設次數、換圖標籤）平常隱藏（老闆／客戶看不到）；手機與電腦同一個面板、同樣叫法：
  // 畫面同一個位置連點三下（手指或滑鼠）。本分頁內記住狀態。
  // 連點判斷：每一下和前一下相隔 0.5 秒內、相距 40px 內就累計（一般人連點三下約 0.6～1 秒，
  // 不能用「三下總共幾秒內」判斷）；點在按鈕、連結、輸入框上不算，避免誤觸抽獎或關閉彈窗。
  var MOCK_KEY = 'event-mock-tools';
  var panel = $('prizePanel');
  function setPanel(open) {
    panel.hidden = !open;
    try { sessionStorage.setItem(MOCK_KEY, open ? 'on' : 'off'); } catch (e) { /* 只在本次頁面生效 */ }
    if (open) panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  try { panel.hidden = sessionStorage.getItem(MOCK_KEY) !== 'on'; } catch (e) { /* 預設隱藏 */ }
  var taps = [];
  document.addEventListener('pointerup', function (e) {
    if (e.target.closest('button, a, input, select, textarea, label, [role="button"], #prizePanel')) { taps = []; return; }
    var now = performance.now();
    var last = taps[taps.length - 1];
    if (!last || now - last.t > 500 || Math.abs(last.x - e.clientX) > 40 || Math.abs(last.y - e.clientY) > 40) taps = [];
    taps.push({ t: now, x: e.clientX, y: e.clientY });
    if (taps.length >= 3) { taps = []; setPanel(panel.hidden); }
  });
  $('panelPrizeMore').addEventListener('click', function () { setPrizeCount(n + 1); });
  $('panelPrizeLess').addEventListener('click', function () { setPrizeCount(n - 1); });
  $('panelPrizeClose').addEventListener('click', function () { setPanel(false); });
  try {
    var savedCount = Number(sessionStorage.getItem(PRIZE_PREVIEW_KEY));
    if (savedCount && savedCount !== n) setPrizeCount(savedCount, true);
  } catch (e) { /* 預設用後台數量 */ }

  document.addEventListener('ev:locale', renderLocale);
  document.addEventListener('ev:skin', function () { if (n) renderWheel(); });
  window.EventShare.init(showToast);
  if (HUB) $('btnShare').hidden = false;
  // Only the current locale and first-screen art gate interaction.
  function runLoading() {
    var overlay = $('loading');
    var urls = {};
    var keys = ['loadingEmblem', 'stageBg', 'title', 'stageFloor', 'spotlight', 'lightPool',
      'stageVignette', 'wheelFrame', 'wheelStand', 'wheelGloss', 'pointer',
      'btnGo', 'bulbOn', 'bulbOff', 'periodBadge', 'chancesBadge', 'tickerBar',
      'share', 'soundOn'];
    function add(src) { if (typeof src === 'string' && src) urls[new URL(src, document.baseURI).href] = true; }
    keys.forEach(function (key) { add(pick(cfg.images[key])); });
    (cfg.loadingImages || []).forEach(add);
    add(cfg.mascot.poster);
    prizes.forEach(function (p) { add(p.icon); });
    var list = Object.keys(urls);
    var done = 0;
    var finished = false;
    var deadline;
    function render() {
      var pct = list.length ? Math.round(done / list.length * 100) : 100;
      $('loadingFill').style.width = pct + '%';
      $('loadingPct').textContent = pct + '%';
      $('loadingProgress').setAttribute('aria-valuenow', pct);
    }
    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(deadline);
      overlay.hidden = true;
      document.body.classList.remove('is-loading');
      prepareResultArt('low');
      if (window.requestIdleCallback) requestIdleCallback(Sound.preloadFeedback, { timeout: 3000 });
      else setTimeout(Sound.preloadFeedback, 500);
      // Start the first animation after the stage is usable, then warm later states serially.
      setMascot('idle');
      if (HUB && !window.EVENT_STORAGE) showToast(t('hub.nosave'), 6000);
      loadMascot(cfg.mascot.idle[0], function () {
        if (window.requestIdleCallback) requestIdleCallback(preloadMascots, { timeout: 4000 });
        else setTimeout(preloadMascots, 1000);
      });
    }
    if (!overlay) { setMascot('idle'); return; }
    document.body.classList.add('is-loading');
    render();
    if (!list.length) { finish(); return; }
    // A stalled image must not trap the user behind the loading screen.
    deadline = setTimeout(finish, 10000);
    list.forEach(function (src) {
      var img = new Image();
      img.decoding = 'async';
      img.onload = img.onerror = function () {
        done += 1;
        render();
        if (done === list.length) finish();
      };
      img.src = src;
    });
  }
  // 支援的瀏覽器（Android 全螢幕／已安裝）直接鎖直向；不支援時由 .ev-rotate 提示層處理
  try {
    if (screen.orientation && screen.orientation.lock) screen.orientation.lock('portrait').catch(function () {});
  } catch (e) { /* 不支援 */ }

  document.body.classList.toggle('show-asset-labels', labelsOn());
  I18n.renderSwitcher($('langSwitch'));
  renderBulbs();
  if (n) renderWheel();
  else $('wheelEmpty').hidden = false;
  renderChances();
  if (cfg.mascot.poster) { mascot.decoding = 'async'; mascot.src = cfg.mascot.poster; }
  I18n.applyLocale();
  runLoading();
  if (window.EventDaily) window.EventDaily.watch({
    key: cfg.dailyKey,
    busy: function () { return spinning || celebrating || resultPending || autoRemaining > 0 || !modal.hidden || document.body.classList.contains('is-loading'); },
    read: function () { return player.chances; },
    write: function (chances) { player = readPlayer(PLAYER_KEY) || player; player.chances = chances; savePlayer(); renderChances(); renderAutoControls(); },
    done: function (added, message) { if (added > 0) showToast(message(I18n.getLocale())); }
  });
})();
