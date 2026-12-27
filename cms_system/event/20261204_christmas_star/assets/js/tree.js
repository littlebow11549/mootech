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
  var PLAYER_KEY = 'event_20261204_christmas_star_player';
  var LABELS_KEY = 'event_20261204_christmas_star_labels';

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
  var spinning = false;
  var toastTimer = null;
  var performanceGeneration = 0;
  var idleIndex = 0;
  var mascotState = 'idle';
  var lastPrize = null;
  var anticipationIndex = 0;
  var resultIndex = 0, winIndex = 0, chaseTimer = 0, chaseStarted = 0;
  window.ChristmasActor.init();
  var autoResults = null;
  var autoRemaining = 0;
  var autoTotal = 0;
  var autoFast = false;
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

  function iconOf(prize) {
    var file = String(prize.icon || '').split('?')[0].split('/').pop();
    return (cfg.prizeIcons && cfg.prizeIcons[file]) || prize.icon;
  }

  function prepareResultArt(priority, prize) {
    if (prize && prize.icon) loadResultArt(iconOf(prize), priority);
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

  // 次數歸零且活動允許重來時，自動抽按鈕改為「再玩一輪」
  function canRestart() { return !!(cfg.restartSpins && n && player.chances <= 0 && !spinning && !resultPending && modal.hidden); }

  function restartRound() {
    if (!canRestart()) return;
    player.chances = cfg.restartSpins;
    savePlayer();
    renderChances();
    renderAutoControls();
    showToast(t('toast.reset', { n: player.chances }));
  }

  function renderAutoControls() {
    var maximum = Math.min(10, Math.max(0, Math.trunc(player.chances)));
    btnSpin.disabled = spinning || resultPending || !modal.hidden || !maximum || !n;
    btnSpin.textContent = t('spin.text');
    btnSpin.classList.toggle('is-disabled', resultPending || player.chances <= 0 || !n);
    $('btnAutoSpin').disabled = spinning || resultPending || !modal.hidden || (player.chances <= 0 && !canRestart()) || !n;
    $('btnAutoSpin').textContent = canRestart() ? t('round.again', { n: cfg.restartSpins }) : autoResults && spinning
      ? t('auto.progress', { n: autoResults.length + 1, total: autoTotal }) : t('auto.start', { n: autoCount() });
    $('btnSkipSpin').hidden = false;
    $('btnSkipSpin').disabled = !spinning;
  }

  function autoSpin() {
    if (spinning || resultPending || !modal.hidden || player.chances <= 0 || !n) return;
    autoResults = [];
    autoTotal = autoCount();
    resultIndex = 0;
    autoRemaining = autoTotal;
    autoFast = false;
    spin(true);
  }

  function skipSpin() {
    if (!spinning) return;
    Sound.stopSpin();
    window.ChristmasActor.skipAnticipation();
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
  function loadPlayer() {
    try {
      var s = JSON.parse(localStorage.getItem(PLAYER_KEY));
      if (s && s.version === content.updatedAt && typeof s.chances === 'number' && Array.isArray(s.records)) return s;
    } catch (e) { /* localStorage 不可用時退回記憶體狀態 */ }
    return freshPlayer();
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

  // Hook coordinates in the 680 × 800 tree art. The bottom centre hook is
  // painted separately so its loop sits in front of the LED cable.
  var hooks = [[441,311], [230,311], [339,311], [99,478], [280,473], [405,490], [191,478],
    [60,670], [249,675], [340,687], [451,694], [158,670]];
  // Each relocated ornament has a short gold tie from the painted ring to its hanging loop.
  var tieAnchors = { 0: [441,289], 1: [230,289], 2: [339,291], 3: [167,450],
    5: [405,473], 6: [167,450], 7: [109,645], 10: [451,675], 11: [109,645] };
  var hanging = [];
  var prizePool = prizes.slice();
  function tierOf(slot) { return slot < 3 ? 0 : slot < 7 ? 1 : 2; }
  function choose(items) { return items[Math.floor(Math.random() * items.length)]; }
  function resizeTree(count) {
    while (hanging.length !== count) {
      var occupied = hanging.map(function (gift) { return gift.slot; });
      var tiers = [0, 0, 0];
      occupied.forEach(function (slot) { tiers[tierOf(slot)]++; });
      if (hanging.length < count) {
        var free = hooks.map(function (_, i) { return i; }).filter(function (slot) { return !occupied.includes(slot); });
        var emptyTiers = free.filter(function (slot) { return tiers[tierOf(slot)] === 0; });
        var id = prizePool.findIndex(function (_, i) { return !hanging.some(function (gift) { return gift.id === i; }); });
        hanging.push({ id: id, slot: choose(emptyTiers.length ? emptyTiers : free) });
      } else {
        var positive = hanging.filter(function (gift) { return prizePool[gift.id].weight > 0; });
        var removable = hanging.filter(function (gift) { return positive.length > 1 || gift !== positive[0]; });
        var spare = removable.filter(function (gift) { return tiers[tierOf(gift.slot)] > 1; });
        hanging.splice(hanging.indexOf(choose(spare.length ? spare : removable)), 1);
      }
    }
    hanging.sort(function (a, b) { return a.id - b.id; });
    prizes = hanging.map(function (gift) { return prizePool[gift.id]; });
    n = prizes.length;
  }

  function lightStage() {
    var bulbs = document.createDocumentFragment();
    document.querySelectorAll('.cs-led-rim path').forEach(function (wire, tier) {
      var count = 7 + tier * 4;
      var length = wire.getTotalLength();
      for (var i = 0; i < count; i++) {
        var point = wire.getPointAtLength(length * (i + .5) / count);
        var lamp = document.createElementNS(wire.namespaceURI, 'g');
        lamp.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
        lamp.style.animationDelay = -(i * .71 + tier * 1.3) + 's';
        lamp.innerHTML = '<circle class="halo" r="12"/><circle class="lens" r="6.8"/><circle class="filament" r="3"/>';
        bulbs.append(lamp);
      }
    });
    document.querySelector('.cs-bulbs').appendChild(bulbs);
    var snow = $('stageSnow');
    for (var i = 0; i < 24; i++) {
      var flake = document.createElement('i');
      var size = 1 + Math.random() * 2.2;
      var duration = 7 + Math.random() * 7;
      flake.style.width = flake.style.height = size + 'px';
      flake.style.left = (i / 24 * 105 - 6) + '%';
      flake.style.setProperty('--snow-opacity', .30 + (size - 1) * .17);
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = -Math.random() * duration + 's';
      snow.append(flake);
    }
  }

  function renderTree() { renderGiftLabels(); }
  function renderGiftLabels() {
    var groups = [[], [], []];
    var ties = [];
    $('wheelLabels').classList.toggle('is-dense', n > 9);
    hanging.forEach(function (gift, index) {
      var name = String(pick(prizes[index].name));
      var hook = hooks[gift.slot];
      var anchor = tieAnchors[gift.slot];
      if (anchor) {
        var d = 'M' + anchor.join(' ') + ' Q' + (anchor[0] + hook[0]) / 2 + ' ' +
          (hook[1] - 5) + ' ' + hook[0] + ' ' + hook[1];
        ties.push('<path d="' + d + '" stroke="#8f5714" stroke-width="5"/><path d="' +
          d + '" stroke="#f8d389" stroke-width="2.5"/>');
      }
      var x = hook[0] / 680 * 100, y = hook[1] / 800 * 100;
      groups[tierOf(gift.slot)].push('<li class="cs-gift" data-prize="' + index + '" data-hook="' + hook.join(',') + '" style="left:' + x + '%;top:' + y + '%;--gift-size:15%" title="' + esc(name) + '"><button type="button" class="cs-gift-button" data-prize="' + index + '" aria-label="' + esc(name) + '"><img src="' + esc(cfg.images.gift) + '" alt=""/><span class="cs-gift-number">' + (gift.id + 1) + '</span></button><span class="cs-gift-name">' + esc(name) + '</span></li>');
    });
    $('giftTies').innerHTML = ties.join('');
    $('wheelLabels').innerHTML = groups.map(function (items, i) { return '<li class="cs-tier" data-tier="' + i + '"><ol>' + items.join('') + '</ol></li>'; }).join('');
    $('extraTreeHook').toggleAttribute('hidden', !hanging.some(function (gift) { return gift.slot === 9; }));
    if (stage.classList.contains('is-result')) finishChase(Number(stage.dataset.winner));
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
    var rows = Array.isArray(content.winners) ? content.winners : [];
    var sample = !rows.length;
    if (sample) {
      var available = prizes.filter(function (prize) { return !prize.isLose && prize.weight > 0; });
      var names = ['Yu***07', 'Mi***28', 'Ji***16', 'Ha***52', 'Su***39', 'Bo***81'];
      rows = available.length ? names.map(function (name, i) {
        return { name: name, prize: available[i % available.length].name };
      }) : [];
    }
    var group = document.createElement('span');
    group.className = 'cs-ticker-group';
    rows.forEach(function (row) {
      if (!row) return;
      var prize = typeof row.prize === 'number' ? (content.prizes[row.prize] || {}).name : row.prize;
      if (!row.name || !prize) return;
      var item = document.createElement('span');
      item.className = 'ev-ticker-item';
      item.textContent = t(sample ? 'ticker.sample' : 'ticker.item', { name: row.name, prize: pick(prize) });
      group.append(item);
    });
    var track = $('tickerItems');
    if (!group.childElementCount) { track.textContent = t('ticker.empty'); return; }
    var copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.replaceChildren(group, copy);
  }

  function renderRecords() {
    var list = $('recordList');
    var fragment = document.createDocumentFragment();
    $('recordEmpty').hidden = player.records.length > 0;
    recordPager.slice(player.records).forEach(function (r) {
      var li = document.createElement('li');
      li.className = 'ev-record';
      li.innerHTML = '<span>' + esc(pick(r.name)) + '</span><time>' + esc(r.time) + '</time>';
      fragment.appendChild(li);
    });
    list.replaceChildren($('recordEmpty'), fragment);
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
        return (specs[k] || k).replace('{locale}', I18n.getLocale()).replace('{state}', mascotState);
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

  // The waiting pose and the celebration of the next draw are ready before the tap.
  function keepClips(state) {
    var next = function (list, index) { return list[index % list.length]; };
    var clips = [next(cfg.mascot.result, winIndex), cfg.mascot.idle[0]];
    if (state !== 'spinning') clips.unshift(next(cfg.mascot.spinning, anticipationIndex));
    return window.ChristmasActor.keep(clips);
  }

  function setMascot(state, outcome) {
    if ((document.documentElement.classList.contains('host-2d-v5') || document.documentElement.classList.contains('host-2d-v6')) && state === 'result' && outcome && outcome.isLose) state = 'lose';
    if (["3d","3d-v2","3d-v3"].includes(new URLSearchParams(location.search).get("host"))) window.dispatchEvent(new CustomEvent("ar066-host-state", { detail: { state: state, win: !!outcome && !outcome.isLose } }));
    var generation = ++performanceGeneration;
    mascotState = state;
    renderAssetLabels();
    if (state === 'idle') {
      var idle = cfg.mascot.idle;
      function schedule(breathing) {
        if (generation !== performanceGeneration) return;
        var src = breathing ? idle[0] : idle[1 + idleIndex++ % (idle.length - 1)];
        window.ChristmasActor.request(src, breathing ? cfg.idleBreathingLoops : 1, function () {
          schedule(!breathing);
        });
      }
      schedule(true);
    } else {
      var clip = cfg.mascot[state];
      if (state === 'spinning') clip = clip[anticipationIndex++ % clip.length];
      if (state === 'result') clip = clip[winIndex++ % clip.length];
      if (state === 'result' || ((document.documentElement.classList.contains('host-2d-v5') || document.documentElement.classList.contains('host-2d-v6')) && state === 'lose')) {
        window.ChristmasActor.request(clip, 1, function () {
          if (generation === performanceGeneration) window.ChristmasActor.request(cfg.mascot.idle[0]);
        });
      } else window.ChristmasActor.request(clip);
    }
    keepClips(state);
  }

  function finishChase(index) {
    clearTimeout(chaseTimer); chaseTimer = 0;
    document.querySelectorAll('.cs-gift').forEach(function (el) { el.classList.toggle('is-lit', Number(el.dataset.prize) === index); });
    stage.dataset.winner = String(index);
  }
  function startChase(index, duration) {
    clearTimeout(chaseTimer);
    document.querySelectorAll('.cs-gift').forEach(function (el) { el.classList.remove('is-lit'); });
    chaseStarted = performance.now();
    if (!duration || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var step = 0;
    function next() {
      var progress = Math.min(1, (performance.now() - chaseStarted) / duration);
      var active = progress > 0.9 ? index : step++ % n;
      if (!document.hidden) document.querySelectorAll('.cs-gift').forEach(function (el) { el.classList.toggle('is-lit', Number(el.dataset.prize) === active); });
      if (window.EventGlow && giftEl(active)) window.EventGlow.tick(giftEl(active));
      if (progress < 1) chaseTimer = setTimeout(next, 45 + Math.pow(progress, 3) * 240);
    }
    next();
  }

  /** 開獎光效等級：後台沒給 tier 的獎項，依中獎機率高低換算。 */
  function glowTier(prize) {
    if (prize.isLose) return 0;
    if (prize.tier) return prize.tier + (prize.tier > 1 ? 1 : 0);
    var share = Number(prize.weight) / prizes.reduce(function (s, p) { return s + Number(p.weight); }, 0);
    return share < 0.02 ? 4 : share < 0.06 ? 3 : share < 0.15 ? 2 : 1;
  }
  /** 禮物本身很小，爆發範圍放大到看得清楚。 */
  function bigger(el) { var b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: Math.max(70, b.width) }; }
  /** 樹頂星星的位置：光從這裡開始。 */
  function treeTop() { var b = disc.getBoundingClientRect(); return { x: b.left + b.width * 0.5, y: b.top + b.height * 0.095 }; }
  function giftEl(index) { return document.querySelector('.cs-gift[data-prize="' + index + '"]'); }

  function setStage(state) {
    if (state === 'idle') document.querySelectorAll('.cs-gift').forEach(function (el) { el.classList.remove('is-lit'); });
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

  function showToast(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  function now() {
    var d = new Date();
    var p = function (x) { return String(x).padStart(2, '0'); };
    return d.getFullYear() + '/' + p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function pressFeedback() {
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
    if (player.chances <= 0) { showToast(t('toast.noChances')); return; }

    if (!autoFast) pressFeedback();
    var idx = pickIndex();
    prepareResultArt('high', prizes[idx]);
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var duration = autoFast ? 0 : reduced ? 600 : cfg.spinDurationMs;

    spinning = true;
    player.chances -= 1;
    savePlayer();
    renderChances();
    btnSpin.setAttribute('aria-busy', 'true');
    if (!autoFast) { setStage('spinning'); setMascot('spinning'); }
    renderAutoControls();
    if (!autoFast) Sound.drumroll(duration);

    var charge = !autoFast && window.EventGlow ? window.EventGlow.charge(disc, duration / 1000, { home: treeTop() }) : null;
    startChase(idx, duration);
    disc.dataset.selected = String(idx);

    // Completion callbacks are cleared before settling so Skip cannot award twice.
    spinFinish = function () {
      if (!spinFinish) return;
      spinFinish = null;
      clearTimeout(spinTimer);
      finishChase(idx);
      var prize = prizes[idx];
      if (!autoFast) setStage('result');
      setMascot('result', prize);
      if (charge) { charge.stop(); window.EventGlow.hit(giftEl(idx) ? bigger(giftEl(idx)) : disc, glowTier(prize), { home: treeTop() }); }
      if (!autoFast) Sound.finale(prize.isLose);
      if (prize.isLose) player.chances += 1;
      player.records.push({ name: prize.name, time: now() });
      savePlayer();
      renderChances();
      if (!autoFast) renderRecords();
      resultFinish = function () {
        if (!resultFinish) return;
        resultFinish = null;
        clearTimeout(resultTimer);
        spinning = false;
        btnSpin.removeAttribute('aria-busy');
        if (autoResults) {
          autoResults.push(prize);
          autoRemaining -= 1;
          if (autoRemaining > 0 && player.chances > 0) {
            spin(true);
            return;
          }
        }
        if (autoFast) { renderRecords(); setStage('result'); }
        openModal(prize);
        renderAutoControls();
      };
      if (autoFast) resultFinish();
      else resultTimer = setTimeout(resultFinish, cfg.resultHoldMs);
    };
    spinTimer = setTimeout(spinFinish, duration ? duration + 50 : 0);
  }

  function renderModal() {
    if (!lastPrize) return;
    var results = autoResults || [lastPrize];
    resultIndex = Math.min(resultIndex, results.length - 1);
    var prize = results[resultIndex];
    var summary = $('autoResults');
    summary.replaceChildren();
    summary.hidden = !autoResults;
    if (autoResults) autoResults.forEach(function (entry) { var li = document.createElement('li'); li.textContent = pick(entry.name); summary.appendChild(li); });
    $('resultTitle').textContent = t(prize.isLose ? 'modal.lose' : 'modal.win');
    $('resultName').hidden = false;
    $('resultName').textContent = pick(prize.name);
    $('resultName').title = pick(prize.name);
    $('resultIcon').hidden = !prize.icon;
    if (prize.icon) $('resultIcon').src = iconOf(prize);
    modal.dataset.grade = (prize.tier || glowTier(prize)) >= 3 ? 'grand' : 'ordinary';
    $('btnClose').textContent = t(autoResults ? 'modal.collectAll' : prize.isLose ? 'modal.ok' : 'modal.claim');
    $('resultPager').hidden = results.length < 2;
    $('resultPage').textContent = (resultIndex + 1) + ' / ' + results.length;
    $('btnPrev').disabled = resultIndex === 0;
    $('btnNext').disabled = resultIndex === results.length - 1;
  }

  function syncRewardRopes() {
    if (modal.hidden) return;
    var card = modal.getBoundingClientRect();
    var host = $('mascotCanvas').parentElement.getBoundingClientRect();
    // The new side-step opens a palm as far left as x=64 on the 600px canvas.
    var available = host.left + host.width * 64 / 600 - card.left - 3;
    modal.style.setProperty('--cs-reward-space', Math.max(0, available) + 'px');
    modal.style.setProperty('--cs-rope-length', Math.max(0, card.top - stage.getBoundingClientRect().top) + 'px');
  }
  window.addEventListener('resize', syncRewardRopes);

  async function openModal(prize) {
    resultPending = true;
    btnSpin.setAttribute('aria-busy', 'true');
    renderAutoControls();
    var ready = await waitForResultArt(prize);
    modal.querySelector('.ev-modal-box').classList.toggle('is-art-fallback', !ready);
    lastPrize = prize;
    resultIndex = 0;
    renderModal();
    resultPending = false;
    btnSpin.removeAttribute('aria-busy');
    modal.hidden = false;
    if (window.EventGlow) window.EventGlow.settle();
    syncRewardRopes();
    stage.classList.add('has-reward');
    modal.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    renderAutoControls();
    Sound.reward(autoResults ? !autoResults.some(function (result) { return !result.isLose; }) : prize.isLose);
    $('btnClose').focus({ preventScroll: true });
  }

  function closeModal() {
    modal.hidden = true;
    stage.classList.remove('has-reward');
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
    var skin = cfg.skins[cfg.activeSkin];
    if (skin && skin.strings && skin.strings['title.alt']) document.title = t('title.alt');
    applyImages();
    if (n) renderGiftLabels();
    renderContent();
    renderTicker();
    renderRecords();
    renderSound();
    renderAutoControls();
    renderModal();
    renderLabelToggle();
    renderAssetLabels();
  }

  function enabledControl(target) {
    var control = target.closest('button, a[href], [role="button"]');
    return control && !control.matches(':disabled, [aria-disabled="true"]') ? control : null;
  }
  document.addEventListener('pointerover', function (event) {
    if (event.pointerType === 'touch') return;
    var control = enabledControl(event.target);
    if (control && !control.contains(event.relatedTarget)) Sound.hover();
  });
  // Capture before a pager disables the arrow that was just activated.
  document.addEventListener('click', function (event) {
    var control = enabledControl(event.target);
    if (control && control.id !== 'btnSound') Sound.click();
  }, true);
  $('wheelLabels').addEventListener('click', function (event) { var button = event.target.closest('.cs-gift-button'); if (button) showToast(pick(prizes[Number(button.dataset.prize)].name)); });
  $('btnPrev').addEventListener('click', function () { resultIndex--; renderModal(); });
  $('btnNext').addEventListener('click', function () { resultIndex++; renderModal(); });
  btnSpin.addEventListener('click', function () { spin(); });
  $('btnAutoSpin').addEventListener('click', function () { if (canRestart()) restartRound(); else autoSpin(); });
  $('btnSkipSpin').addEventListener('click', skipSpin);
  $('btnClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  $('btnSound').addEventListener('click', function () {
    Sound.setEnabled(!Sound.isEnabled());
    if (Sound.isEnabled()) Sound.click();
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
  var PRIZE_PREVIEW_KEY = 'event-christmas-star-prize-preview';
  var layoutKey = PRIZE_PREVIEW_KEY + '-hooks';
  var contentKey = JSON.stringify([content.updatedAt, content.prizes]);
  var configuredCount = n;
  if (configuredCount) {
    for (var k = configuredCount; k < cfg.prizeLimits.max; k++) {
      prizePool.push({ name: I18n.all('mock.prize', { n: k + 1 }), icon: prizes[k % configuredCount].icon,
        weight: 10, isLose: false, preview: true });
    }
    var initialCount = configuredCount;
    try {
      var saved = JSON.parse(sessionStorage.getItem(layoutKey));
      if (saved && saved.version === contentKey && Array.isArray(saved.gifts)) {
        var entries = saved.gifts;
        if (entries.length >= cfg.prizeLimits.min && entries.length <= cfg.prizeLimits.max &&
            entries.every(function (entry) { return entry && Number.isInteger(entry.slot) && hooks[entry.slot] && Number.isInteger(entry.id) && prizePool[entry.id]; }) &&
            new Set(entries.map(function (entry) { return entry.slot; })).size === entries.length &&
            new Set(entries.map(function (entry) { return entry.id; })).size === entries.length &&
            entries.some(function (entry) { return prizePool[entry.id].weight > 0; })) {
          hanging = entries; initialCount = hanging.length;
        }
      } else if (!saved) {
        var legacyCount = Number(sessionStorage.getItem(PRIZE_PREVIEW_KEY));
        if (Number.isInteger(legacyCount) && legacyCount >= cfg.prizeLimits.min && legacyCount <= cfg.prizeLimits.max) initialCount = legacyCount;
      }
    } catch (e) { /* Storage is optional. */ }
    if (!hanging.length) resizeTree(configuredCount);
    resizeTree(initialCount);
    rememberLayout();
  }
  function rememberLayout() {
    try { sessionStorage.setItem(layoutKey, JSON.stringify({ version: contentKey, gifts: hanging })); } catch (e) { /* In-memory preview. */ }
  }
  function setPrizeCount(count, silent) {
    if (!configuredCount || spinning || resultPending || !modal.hidden) return;
    var lim = cfg.prizeLimits;
    if (count < lim.min || count > lim.max) {
      if (!silent) showToast(t('toast.prizeLimit', { min: lim.min, max: lim.max }));
      return;
    }
    resizeTree(count);
    rememberLayout();
    renderTree();
    renderTicker();
    $('panelPrizeCount').textContent = n;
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
  var MOCK_KEY = 'event-christmas-star-mock-tools';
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
  document.addEventListener('ev:locale', renderLocale);
  document.addEventListener('ev:skin', function () { if (n) renderTree(); });
  window.EventShare.init(showToast);
  // Only the current locale and first-screen art gate interaction.
  function runLoading() {
    var overlay = $('loading');
    var urls = {};
    var keys = ['loadingEmblem', 'stageBg', 'title', 'tree', 'gift', 'btnPrimary',
      'periodBadge', 'chancesBadge', 'tickerBar', Sound.isEnabled() ? 'soundOn' : 'soundOff'];
    function add(src) { if (typeof src === 'string' && src) urls[new URL(src, document.baseURI).href] = true; }
    keys.forEach(function (key) { add(pick(cfg.images[key])); });
    add(cfg.mascot.poster);
    var list = Object.keys(urls);
    var done = 0;
    var finished = false;
    var deadline;
    var failed = false;
    var retry = document.createElement('button'); retry.type = 'button'; retry.className = 'cs-retry'; retry.textContent = t('loading.retry'); retry.hidden = true; overlay.querySelector('.ev-loading-box').appendChild(retry);
    retry.addEventListener('click', function () { retry.remove(); runLoading(); });
    function render() {
      var pct = list.length ? Math.round(done / list.length * 100) : 100;
      $('loadingFill').style.width = pct + '%';
      $('loadingPct').textContent = pct + '%';
      $('loadingProgress').setAttribute('aria-valuenow', pct);
    }
    // The first waiting pose joins the loading screen, for a limited time, so a quick first tap shows it.
    var firstPose = Promise.race([keepClips('idle'), new Promise(function (done) { setTimeout(done, 4000); })]);
    function finish() {
      if (finished || failed) return;
      finished = true;
      clearTimeout(deadline);
      // The new controls join the loading screen for a limited time as well.
      Promise.all([firstPose, Promise.race([window.EVENT_UI_READY, new Promise(function (done) { setTimeout(done, 6000); })])]).then(open);
    }
    function open() {
      overlay.hidden = true;
      document.body.classList.remove('is-loading');
      stage.inert = false;
      document.querySelector('.ev-info').inert = false;
      prepareResultArt('low');
      if (window.requestIdleCallback) requestIdleCallback(Sound.preloadFeedback, { timeout: 3000 });
      else setTimeout(Sound.preloadFeedback, 500);
      setMascot('idle');
    }
    if (!overlay) { setMascot('idle'); return; }
    document.body.classList.add('is-loading');
    stage.inert = true;
    document.querySelector('.ev-info').inert = true;
    render();
    if (!list.length) { finish(); return; }
    // A stalled image must not trap the user behind the loading screen.
    function failure() { if (finished) return; clearTimeout(deadline); failed = true; retry.hidden = false; $('loadingTitle').textContent = t('loading.failed'); }
    deadline = setTimeout(failure, 20000);
    list.forEach(function (src) {
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        img.decode().then(function () { done += 1; render(); if (done === list.length) finish(); }, failure);
      };
      img.onerror = failure;
      img.src = src;
    });
  }
  // 支援的瀏覽器（Android 全螢幕／已安裝）直接鎖直向；不支援時由 .ev-rotate 提示層處理
  try {
    if (screen.orientation && screen.orientation.lock) screen.orientation.lock('portrait').catch(function () {});
  } catch (e) { /* 不支援 */ }

  document.body.classList.toggle('show-asset-labels', labelsOn());
  lightStage();
  I18n.renderSwitcher($('langSwitch'));
  if (n) renderTree();
  else $('wheelEmpty').hidden = false;
  renderChances();
  if (cfg.mascot.poster) { mascot.decoding = 'async'; mascot.src = cfg.mascot.poster; }
  I18n.applyLocale();
  var inView = true;
  function pauseEnvironment() { stage.classList.toggle('is-paused', document.hidden || !inView); }
  new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; pauseEnvironment(); }).observe(stage);
  document.addEventListener('visibilitychange', pauseEnvironment);
  runLoading();
  if (window.EventDaily) window.EventDaily.watch({
    key: 'christmas_star',
    busy: function () { return spinning || resultPending || autoRemaining > 0 || !modal.hidden || document.body.classList.contains('is-loading'); },
    read: function () { return player.chances; },
    write: function (chances) { player.chances = chances; savePlayer(); renderChances(); renderAutoControls(); },
    done: function (added, message) { if (added > 0) showToast(message(I18n.getLocale())); }
  });
})();
