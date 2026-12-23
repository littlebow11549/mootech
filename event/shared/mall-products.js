(function () {
  'use strict';
  var eventRoot = new URL('../', document.currentScript.src);
  /* 各版在 script 標籤以 data-selector-class／data-button-class 指定自己的頁籤樣式；
     未指定時用 mall-products.css 的共用樣式。選中狀態同時給 active／is-active，對應各版既有的分頁寫法。 */
  var styleHook = document.currentScript.dataset || {};
  var keys = ['card_pack', 'blind_box', 'lucky_wheel', 'survival_spin', 'sweet_kingdom', 'christmas_star', 'porters_surprise', 'meow_palm'];
  var folders = ['20261118_card_pack', '20261118_blind_box', '20261111_lucky_wheel', '20261111_survival_spin', '20261202_sweet_kingdom', '20261204_christmas_star', '20261222_porters_surprise', '20261223_meow_palm'];
  var pages = ['card-pack.html', 'blind-box.html', 'lucky-wheel.html', 'survival-spin.html', 'sweet-kingdom.html', 'christmas-star.html', 'porter.html', 'meow-palm.html'];
  var labels = {
    en: ['Cosmic Magic Card Pack', 'Desert Genie’s Gift', 'Lucky Wheel', 'Survival Spin', 'Sweet Kingdom Drop', 'Christmas Star', 'Porter’s Surprise', 'Meow Fu Master'],
    zh: ['宇宙魔法卡包', '沙漠精靈的贈禮', '幸運轉盤', '生存轉盤', '甜點王國', '聖誕星願', '狗狗波特的驚喜', '喵來神掌'],
    ko: ['우주 마법 카드팩', '사막 정령의 선물', '행운의 룰렛', '서바이벌 스핀', '스위트 킹덤 드롭', '크리스마스 스타', '포터의 깜짝 선물', 'Meow Fu Master'],
    th: ['ซองการ์ดเวทมนตร์จักรวาล', 'ของขวัญจากภูตทะเลทราย', 'วงล้อนำโชค', 'สปินเอาตัวรอด', 'สวีตคิงดอม ดรอป', 'คริสต์มาส สตาร์', 'เซอร์ไพรส์จากพอร์เตอร์', 'Meow Fu Master']
  };
  var words = {
    en: ['Choose an event', 'Draw Packages', 'Unable to load this event. Please try again.', 'Draw Now'],
    zh: ['選擇活動', '抽獎方案', '無法載入活動，請重試。', '馬上抽'],
    ko: ['이벤트 선택', '뽑기 패키지', '이벤트를 불러올 수 없습니다. 다시 시도해 주세요.', '지금 뽑기'],
    th: ['เลือกกิจกรรม', 'แพ็กเกจลุ้นรางวัล', 'โหลดกิจกรรมไม่ได้ โปรดลองอีกครั้ง', 'ลุ้นเลย']
  };
  var slots = Array.from(document.querySelectorAll('.mall-promo-art'));
  if (slots.length !== 4) return;
  var grid = slots[0].parentElement.parentElement;
  var heading = grid.previousElementSibling;
  var prizeButtons = Array.from(document.querySelectorAll('[data-mall-prizes]'));
  var selector = document.createElement('div');
  selector.className = styleHook.selectorClass || 'mall-event-selector';
  selector.setAttribute('role', 'group');
  var status = document.createElement('p');
  status.className = 'mall-event-status';
  status.setAttribute('role', 'status');
  status.hidden = true;
  grid.parentNode.insertBefore(selector, heading);
  grid.parentNode.insertBefore(status, grid);
  var selected = 'card_pack';
  var activeConfig = window.EVENT_CONFIG;
  var cache = { card_pack: { config: activeConfig, script: document.querySelector('[data-mall-prize-source]') } };
  var serial = Promise.resolve();
  var request = 0;
  var busy = false;
  var failed = false;
  var buttons = keys.map(function (key) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = styleHook.buttonClass || 'mall-event-button';
    button.dataset.mallEvent = key;
    button.addEventListener('click', function () { select(key); });
    selector.appendChild(button);
    return button;
  });
  function locale() {
    var lang = (document.documentElement.lang || 'en').slice(0, 2);
    return labels[lang] ? lang : 'en';
  }
  /* 以替身文字蓋過原本的抽獎文案；原節點保留給各版 i18n 繼續更新，切回其他活動時直接還原。 */
  function cover(el, text) {
    if (!el) return;
    var stand = el.nextElementSibling && el.nextElementSibling.hasAttribute('data-mall-stand') ? el.nextElementSibling : null;
    if (text === null) { if (stand) stand.remove(); el.style.removeProperty('display'); return; }
    if (!stand) {
      stand = document.createElement(el.tagName);
      stand.className = el.className;
      stand.setAttribute('data-mall-stand', '');
      el.after(stand);
      el.style.display = 'none';
    }
    stand.textContent = text;
    stand.style.display = text ? '' : 'none';
  }
  // The Porter preview uses the regular product cards, never the payment or points API.
  var remaining = document.querySelector('[data-mall-count]');
  var originalCount = remaining && remaining.textContent;
  var previewLabels = {
    en: ['Trial', 'Free preview · Draws only. No charge, points or real rewards.', 'Storage unavailable. No draws added.', 'Daily trial limit reached.'],
    zh: ['試用', '免費試玩，只增加試玩次數，不扣款、不扣點、不發放實際獎勵。', '瀏覽器無法儲存，未增加次數。', '已達每日試用上限。'],
    ko: ['체험', '무료 체험 · 뽑기 횟수만 추가됩니다. 결제, 포인트 차감 및 실제 보상은 없습니다.', '저장할 수 없어 횟수가 추가되지 않았어요.', '오늘 체험 한도에 도달했어요.'],
    th: ['ทดลอง', 'ทดลองฟรี เพิ่มเฉพาะสิทธิ์สุ่ม ไม่มีการเรียกเก็บเงิน หักแต้ม หรือให้รางวัลจริง', 'บันทึกไม่ได้ จึงไม่ได้เพิ่มสิทธิ์', 'ครบขีดจำกัดทดลองวันนี้แล้ว']
  };
  // A game sold by the coin: heading, one card, its daily limit, what one coin buys, balance, note, play.
  var coinLabels = {
    en: ['Game Coins', '{n} coins', 'Up to {n} times a day · 1 coin = 1 round', 'Game coins', 'Free preview · Adds trial coins only. No charge, points or real rewards.', 'Play now', '1 coin'],
    zh: ['遊戲幣方案', '{n} 枚遊戲幣', '每日上限 {n} 次 · 1 枚可玩 1 局', '剩餘遊戲幣', '免費試玩，只增加試玩遊戲幣，不扣款、不扣點、不發放實際獎勵。', '前往遊戲', '1 枚遊戲幣'],
    ko: ['게임 코인', '코인 {n}개', '하루 최대 {n}회 · 코인 1개 = 1판', '보유 코인', '무료 체험 · 체험용 코인만 추가됩니다. 결제, 포인트 차감 및 실제 보상은 없습니다.', '게임하기', '코인 1개'],
    th: ['เหรียญเกม', '{n} เหรียญ', 'สูงสุดวันละ {n} ครั้ง · 1 เหรียญ = 1 รอบ', 'เหรียญคงเหลือ', 'ทดลองฟรี เพิ่มเฉพาะเหรียญทดลอง ไม่มีการเรียกเก็บเงิน หักแต้ม หรือให้รางวัลจริง', 'เล่นเลย', '1 เหรียญ']
  };
  var amounts = [1, 12, 30, 50], limits = [50, 20, 10, 5];
  function coins() { return activeConfig.coinOrders; }
  function stored(key, empty) { return JSON.parse(localStorage.getItem(key) || 'null') || empty; }
  function isPreview() { return selected === 'porters_surprise' || !!coins(); }
  function trialCount() {
    if (coins()) return stored(coins().orders, []).reduce(function (n, o) { return n + o.coins; }, stored(coins().balance, {}).coins || 0);
    var saved = localStorage.getItem(activeConfig.previewDrawKey);
    return saved === null ? activeConfig.defaultContent.freeOpens :
      (Number.isSafeInteger(+saved) && +saved >= 0 ? +saved : 0);
  }
  function notice(index) {
    status.hidden = false;
    status.textContent = index === 1 && coins() ? coinLabels[locale()][4] : previewLabels[locale()][index];
  }
  var navigating = false;
  window.addEventListener('pageshow', function (e) {
    navigating = false;
    if (e.persisted && isPreview()) render();
  });
  slots.forEach(function (slot, i) {
    var buy = slot.parentElement.querySelector('a[href]');
    if (!buy) return;
    buy.addEventListener('click', function (e) {
      if (busy || failed) { e.preventDefault(); return; }
      if (!isPreview() || e.defaultPrevented) return;
      e.preventDefault();
      if (navigating) return;
      var game = coins(), key = game ? game.orders : activeConfig.previewDrawKey;
      var today = new Date().toDateString();
      try {
        var usage = JSON.parse(localStorage.getItem(key + '.usage') || 'null');
        if (!usage || usage.day !== today) usage = {day: today, counts: [0, 0, 0, 0]};
        if (usage.counts[i] >= limits[i]) { notice(3); return; }
        var count = trialCount() + amounts[i];
        usage.counts[i]++;
        localStorage.setItem(key + '.usage', JSON.stringify(usage));
        // The game takes each order from this inbox once, by its id.
        localStorage.setItem(key, game ? JSON.stringify(stored(key, []).concat({ id: 'cms-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10), coins: amounts[i], at: Date.now() })) : String(count));
      } catch (err) { notice(2); return; }
      navigating = true;
      location.assign(buy.href);
    });
  });
  function render() {
    var lang = locale(), game = coins();
    selector.setAttribute('aria-label', words[lang][0]);
    buttons.forEach(function (button, i) {
      button.textContent = labels[lang][i];
      button.setAttribute('aria-pressed', String(keys[i] === selected));
      button.classList.toggle('active', keys[i] === selected);
      button.classList.toggle('is-active', keys[i] === selected);
      if (keys[i] === selected && selector.scrollWidth > selector.clientWidth) {
        selector.scrollLeft = Math.max(0, button.offsetLeft - selector.offsetLeft - (selector.clientWidth - button.offsetWidth) / 2);
      }
    });
    heading.removeAttribute('data-i18n');
    heading.textContent = labels[lang][keys.indexOf(selected)] + ' · ' + (game ? coinLabels[lang][0] : words[lang][1]);
    status.hidden = !failed;
    status.textContent = failed ? words[lang][2] : '';
    grid.setAttribute('aria-busy', String(busy));
    prizeButtons.forEach(function (button) { button.disabled = busy || failed; });
    var link = new URL(pages[keys.indexOf(selected)], location.href);
    link.searchParams.set('lang', lang);
    var porter = isPreview();
    if (porter && !failed) {
      notice(1);
      if (new URL(location.href).searchParams.has('skin')) link.searchParams.set('skin', new URL(location.href).searchParams.get('skin'));
    }
    if (remaining) {
      try { remaining.textContent = porter ? trialCount() : originalCount; }
      catch (err) { remaining.textContent = '—'; }
      cover(remaining.previousElementSibling && remaining.previousElementSibling.hasAttribute('data-mall-stand') ? remaining.previousElementSibling.previousElementSibling : remaining.previousElementSibling, game ? coinLabels[lang][3] : null);
    }
    slots.forEach(function (slot, i) {
      var card = slot.parentElement;
      var buy = card.querySelector('a[href]');
      if (!buy) return;
      buy.href = link.href;
      var name = card.querySelector('h3'), info = name && name.parentElement.querySelector('p');
      cover(name, game ? (amounts[i] === 1 ? coinLabels[lang][6] : coinLabels[lang][1].replace('{n}', amounts[i])) : null);
      cover(info, game ? coinLabels[lang][2].replace('{n}', limits[i]) : null);
      cover(name && name.parentElement.nextElementSibling !== buy.parentElement ? name.parentElement.nextElementSibling : null, game ? '' : null);
      cover(slot.querySelector('img + span'), game ? '' : null);
      var trial = card.querySelector('[data-trial-link]');
      if (porter) {
        if (!trial) {
          trial = document.createElement('a');
          trial.className = buy.className;
          trial.dataset.trialLink = '';
          trial.addEventListener('click', function (event) { event.preventDefault(); buy.click(); });
          buy.after(trial);
        }
        trial.href = link.href;
        trial.textContent = previewLabels[lang][0] + ' +' + amounts[i];
        buy.style.display = 'none';
      } else if (trial) {
        trial.remove();
        buy.style.removeProperty('display');
      }
    });
    /* 剩餘次數卡的「馬上抽」：前往目前選中的活動 */
    document.querySelectorAll('[data-mall-draw-now]').forEach(function (a) {
      a.href = link.href;
      a.textContent = game ? coinLabels[lang][5] : words[lang][3];
    });
  }
  function load(key) {
    if (cache[key]) return Promise.resolve(cache[key]);
    // This game keeps its settings in a module; the tag only marks where its pictures are.
    if (key === 'meow_palm') {
      var at = new URL(folders[keys.indexOf(key)] + '/assets/js/config.js?v=2', eventRoot).href;
      return import(at).then(function (module) {
        var tag = document.createElement('script');
        tag.type = 'module';
        tag.src = at;
        document.body.appendChild(tag);
        return (cache[key] = { config: module.CONFIG.mall, script: tag });
      });
    }
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = new URL(folders[keys.indexOf(key)] + '/assets/js/config.js?v=' + (key === 'porters_surprise' ? 'round50' : '20261201-four-events'), eventRoot).href;
      script.onload = function () {
        var config = window.EVENT_CONFIG;
        window.EVENT_CONFIG = activeConfig;
        if (!config || !config.mallProducts) { script.remove(); reject(new Error('Missing mall artwork')); return; }
        cache[key] = { config: config, script: script };
        resolve(cache[key]);
      };
      script.onerror = function () { script.remove(); reject(new Error('Event config unavailable')); };
      document.body.appendChild(script);
    });
  }
  function select(key) {
    if (keys.indexOf(key) < 0) key = 'card_pack';
    var id = ++request;
    busy = true;
    failed = false;
    render();
    // Serialize config scripts: each assigns EVENT_CONFIG, so parallel loads would race.
    var pending = serial.then(function () { return load(key); });
    serial = pending.catch(function () {});
    pending.then(function (entry) {
      if (id !== request) return;
      selected = key;
      activeConfig = entry.config;
      window.EVENT_CONFIG = activeConfig;
      document.querySelectorAll('[data-mall-prize-source]').forEach(function (s) { s.removeAttribute('data-mall-prize-source'); });
      entry.script.setAttribute('data-mall-prize-source', '');
      ['single', 'ten', 'value', 'vip'].forEach(function (tier, i) {
        var src = new URL(folders[keys.indexOf(key)] + '/' + activeConfig.mallProducts[tier], eventRoot).href;
        slots[i].querySelector('img').src = src;
      });
      var url = new URL(location.href);
      url.searchParams.set('event', key);
      history.replaceState(history.state, '', url);
      busy = false;
      render();
    }).catch(function () {
      if (id !== request) return;
      busy = false;
      failed = true;
      render();
    });
  }
  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  var asked = new URL(location.href).searchParams.get('event') || 'card_pack';
  // Links shared before the folder was renamed still carry the old key.
  select(asked === 'mystery_box' ? 'porters_surprise' : asked);
})();
