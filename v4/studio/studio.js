/* CMS_Studio_v4：左側草稿即時呼叫預覽 iframe（同源）內 site.js 的 window.__v7StudioApply；
   「套用到本站」才寫進 localStorage，前台 i18n.js／site.js 與頁首的換膚腳本讀同一組 key。 */
(function () {
  'use strict';

  var K = {
    sections: 'v7.studio.sections',
    layout: 'v7.studio.layout',
    sitename: 'v7.studio.sitename',
    locales: 'v7.studio.locales',
    skin: 'v7.studio.skin',
    visitorSkin: 'v7.skin'
  };
  var DEFAULT_NAME = 'Bet100';

  /* id 需與前台 i18n.js 的 LOCALES 一致 */
  var LOCALES = [
    { id: 'en', label: 'English' },
    { id: 'ko', label: '한국어' },
    { id: 'th', label: 'ไทย' }
  ];
  var SKINS = [
    { id: 'amber', label: '鈷藍', desc: '炭黑底、寶藍主強調（預設）' },
    { id: 'amethyst', label: '紫晶', desc: '紫黑底＋紫色主強調' },
    { id: 'sapphire', label: '藍寶', desc: '深海軍藍＋電光藍主強調' },
    { id: 'platinum', label: '白金黑', desc: '中性黑底＋白金主強調' },
    { id: 'rose', label: '玫瑰紅', desc: '酒黑底＋玫瑰紅主強調' },
    { id: 'teal', label: '青綠', desc: '墨綠底＋青綠主強調' },
    { id: 'lime', label: '萊姆綠', desc: '綠黑底＋萊姆綠主強調' }
  ];
  /* 順序＝首頁 index.html 的 [data-section] 預設順序 */
  var SECTIONS = [
    ['hero', '主視覺與累積獎池'],
    ['categories', '遊戲分類'],
    ['hot-games', '熱門遊戲'],
    ['vendors', '合作廠商'],
    ['recent-winners', '近期贏家'],
    ['events', '進行中活動'],
    ['sports-wins', '體育直播與最新大獎'],
    ['vip-checkin-mall', 'VIP、每日簽到、商城'],
    ['my-records', '我的紀錄'],
    ['club', '獎勵俱樂部'],
    ['poker-games', '熱門撲克遊戲與錦標賽'],
    ['features', '火力全開，盡情暢玩'],
    ['explore-more', '探索更多'],
    ['reviews', '玩家評價'],
    ['intro', '平台介紹']
  ];
  var SPANS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  var PAGES = [
    ['首頁與遊戲', [
      ['index.html', '大廳'], ['hot-games.html', '熱門遊戲'], ['slot.html', '老虎機'], ['live.html', '真人娛樂'],
      ['sport.html', '體育'], ['fish.html', '捕魚達人'], ['mini-games.html', '小遊戲']
    ]],
    ['優惠與活動', [
      ['promotion.html', '優惠活動'], ['events.html', '活動'], ['mall.html', '商城'],
      ['meow-palm.html', '活動 - 喵來神掌'],
      ['porter.html', '活動 - 狗狗波特的驚喜'],
      ['christmas-star.html', '活動 - 聖誕星願'], ['sweet-kingdom.html', '活動 - 甜點王國'], ['card-pack.html', '活動 - 宇宙神奇魔幻卡包'],
      ['blind-box.html', '活動 - 沙漠精靈的贈禮'], ['survival-spin.html', '活動 - 生存轉盤'], ['lucky-wheel.html', '活動 - 幸運轉盤'], ['check-in.html', '每日簽到']
    ]],
    ['會員', [
      ['account.html', '會員中心'], ['deposit.html', '儲值'], ['withdrawal.html', '提款'], ['withdrawal-detail.html', '提款明細'],
      ['betting-record.html', '投注紀錄'], ['deposit-record.html', '儲值紀錄'], ['withdrawal-record.html', '提款紀錄'],
      ['mall-record.html', '商城紀錄'], ['account-record.html', '帳戶紀錄'], ['profit-loss.html', '損益報表'],
      ['personal-info.html', '個人資料'], ['security.html', '安全中心'], ['change-password.html', '修改登入密碼'], ['referral.html', '推薦中心']
    ]],
    ['其他', [['about.html', '關於我們'], ['unavailable.html', '頁面已停用']]]
  ];

  function $(id) { return document.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function getJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function label(key) { for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i][0] === key) return SECTIONS[i][1]; return key; }
  function pageLabel(path) {
    for (var g = 0; g < PAGES.length; g++) for (var i = 0; i < PAGES[g][1].length; i++) if (PAGES[g][1][i][0] === path) return PAGES[g][1][i][1];
    return path;
  }

  function defaultLayout() { return SECTIONS.map(function (s) { return { key: s[0], span: 12 }; }); }
  /* 保存的版位只保留已知區塊，缺的依預設順序補在後面 */
  function normLayout(raw) {
    var out = [];
    if (Array.isArray(raw)) raw.forEach(function (it) {
      if (!it || !SECTIONS.some(function (s) { return s[0] === it.key; }) || out.some(function (o) { return o.key === it.key; })) return;
      var n = Number(it.span);
      out.push({ key: it.key, span: SPANS.indexOf(n) >= 0 ? n : 12 });
    });
    SECTIONS.forEach(function (s) { if (!out.some(function (o) { return o.key === s[0]; })) out.push({ key: s[0], span: 12 }); });
    return out;
  }
  function normLocales(ids) {
    var f = Array.isArray(ids) ? LOCALES.map(function (l) { return l.id; }).filter(function (id) { return ids.indexOf(id) >= 0; }) : [];
    return f.length ? f : LOCALES.map(function (l) { return l.id; });
  }

  function loadApplied() {
    var skin = get(K.skin) || get(K.visitorSkin);
    if (skin === 'jade') skin = 'sapphire';
    var sec = getJSON(K.sections);
    return {
      sections: sec && typeof sec === 'object' ? sec : {},
      layout: normLayout(getJSON(K.layout)),
      sitename: get(K.sitename) || '',
      locales: normLocales(getJSON(K.locales)),
      skin: SKINS.some(function (s) { return s.id === skin; }) ? skin : 'amber'
    };
  }
  function isApplied() { return [K.sections, K.layout, K.sitename, K.locales, K.skin].some(function (k) { return get(k) != null; }); }

  var draft = loadApplied();
  var frame = $('st-frame');

  function liveApply() {
    var win = frame && frame.contentWindow;
    if (!win || !win.__v7StudioApply) return;
    try {
      win.__v7StudioApply({ sections: draft.sections, layout: draft.layout, sitename: draft.sitename, locales: draft.locales, skin: draft.skin });
      if (win.__v7StudioSetEditMode) win.__v7StudioSetEditMode(true);
    } catch (e) { /* iframe 尚未就緒時由 load 事件補套用 */ }
  }

  function renderSkins() {
    var wrap = $('st-skins');
    wrap.innerHTML = SKINS.map(function (s) {
      var on = draft.skin === s.id;
      return '<button type="button" role="radio" aria-checked="' + on + '" data-skin-opt="' + s.id + '" class="card flex min-h-14 flex-col items-start justify-center px-3 py-2 text-left' +
        (on ? ' border-gold bg-bg-3' : '') + '">' +
        '<span class="text-base font-extrabold' + (on ? ' text-gold-hi' : '') + '">' + s.label + '</span><span class="text-xs text-text-dim">' + s.desc + '</span></button>';
    }).join('');
    $('st-sum-skin').textContent = SKINS.filter(function (s) { return s.id === draft.skin; })[0].label;
  }
  function setStudioSkin() {
    if (draft.skin !== 'amber') document.documentElement.setAttribute('data-skin', draft.skin); else document.documentElement.removeAttribute('data-skin');
  }

  function renderLocales() {
    $('st-locales').innerHTML = LOCALES.map(function (l) {
      return '<button type="button" class="pill" data-locale="' + l.id + '" aria-pressed="' + (draft.locales.indexOf(l.id) >= 0) + '">' + l.label + '</button>';
    }).join('');
    $('st-sum-locales').textContent = draft.locales.length + ' / ' + LOCALES.length + ' 個語言';
  }

  function moveTo(fromKey, toIndex) {
    var from = -1;
    draft.layout.forEach(function (it, i) { if (it.key === fromKey) from = i; });
    if (from < 0 || toIndex < 0 || toIndex >= draft.layout.length || from === toIndex) return false;
    draft.layout.splice(toIndex, 0, draft.layout.splice(from, 1)[0]);
    return true;
  }

  var GRIP = '<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></svg>';
  var UP = '<svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  var DOWN = '<svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function renderSections(focusSel) {
    var ol = $('st-sections');
    var last = draft.layout.length - 1;
    ol.innerHTML = draft.layout.map(function (it, i) {
      var on = draft.sections[it.key] !== false;
      var name = label(it.key);
      return '<li draggable="true" data-row="' + it.key + '" class="card grid gap-2 p-2.5' + (on ? '' : ' opacity-60') + '">' +
        '<div class="flex items-center gap-2">' +
        '<span class="grid size-9 flex-none cursor-grab place-items-center rounded-sm text-text-dim" title="拖曳排序">' + GRIP + '</span>' +
        '<span class="num w-5 flex-none text-xs font-bold text-text-dim">' + (i + 1) + '</span>' +
        '<span class="min-w-0 flex-1 text-sm font-bold [overflow-wrap:anywhere]">' + name + '</span>' +
        '<button type="button" class="pill" data-toggle="' + it.key + '" aria-pressed="' + on + '" aria-label="顯示' + name + '">' + (on ? '顯示中' : '已隱藏') + '</button>' +
        '</div>' +
        '<div class="flex items-center gap-2 pl-11">' +
        '<label class="flex min-w-0 flex-1 items-center gap-2 text-xs text-text-dim"><span class="shrink-0 whitespace-nowrap">寬度</span><select class="field" data-span="' + it.key + '" aria-label="' + name + ' 寬度">' +
        SPANS.map(function (n) { return '<option value="' + n + '"' + (it.span === n ? ' selected' : '') + '>' + n + ' / 12</option>'; }).join('') + '</select></label>' +
        '<button type="button" class="icon-btn" data-move="' + it.key + '" data-dir="-1" aria-label="' + name + ' 上移"' + (i === 0 ? ' disabled' : '') + '>' + UP + '</button>' +
        '<button type="button" class="icon-btn" data-move="' + it.key + '" data-dir="1" aria-label="' + name + ' 下移"' + (i === last ? ' disabled' : '') + '>' + DOWN + '</button>' +
        '</div></li>';
    }).join('');
    $('st-sum-sections').textContent = draft.layout.filter(function (it) { return draft.sections[it.key] !== false; }).length + ' / ' + draft.layout.length + ' 個顯示中';
    if (focusSel) { var f = ol.querySelector(focusSel); if (f && !f.disabled) f.focus(); }
  }

  function renderPages() {
    var sel = $('st-page');
    var n = 0;
    sel.innerHTML = PAGES.map(function (g) {
      return '<optgroup label="' + g[0] + '">' + g[1].map(function (p) { n++; return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    $('st-page-count').textContent = n;
  }
  function showPage(path) {
    frame.src = '../site/' + path;
    $('st-open').href = '../site/' + path;
    $('st-preview-label').textContent = '即時預覽 — ' + pageLabel(path);
    $('st-sum-page').textContent = pageLabel(path);
  }

  function refreshApplied() { $('st-applied').hidden = !isApplied(); }
  function syncName() { $('st-sitename').value = draft.sitename; $('st-sum-site').textContent = draft.sitename || DEFAULT_NAME; }
  function renderAll() { renderSkins(); renderLocales(); renderSections(); syncName(); setStudioSkin(); }

  /* ── 事件 ── */
  $('st-sitename').addEventListener('input', function (e) {
    draft.sitename = e.target.value.trim();
    $('st-sum-site').textContent = draft.sitename || DEFAULT_NAME;
    liveApply();
  });
  $('st-page').addEventListener('change', function (e) { showPage(e.target.value); });

  document.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-skin-opt]'))) {
      draft.skin = b.getAttribute('data-skin-opt');
      renderSkins(); setStudioSkin(); liveApply();
      $('st-skins').querySelector('[data-skin-opt="' + draft.skin + '"]').focus();
    } else if ((b = e.target.closest('[data-locale]'))) {
      var id = b.getAttribute('data-locale');
      var i = draft.locales.indexOf(id);
      if (i >= 0) { if (draft.locales.length <= 1) return; draft.locales.splice(i, 1); }
      else { draft.locales.push(id); draft.locales = normLocales(draft.locales); }
      renderLocales(); liveApply();
      $('st-locales').querySelector('[data-locale="' + id + '"]').focus();
    } else if ((b = e.target.closest('[data-toggle]'))) {
      var key = b.getAttribute('data-toggle');
      draft.sections[key] = draft.sections[key] === false;
      renderSections('[data-toggle="' + key + '"]'); liveApply();
    } else if ((b = e.target.closest('[data-move]'))) {
      var mk = b.getAttribute('data-move');
      var dir = Number(b.getAttribute('data-dir'));
      var idx = -1;
      draft.layout.forEach(function (it, j) { if (it.key === mk) idx = j; });
      if (moveTo(mk, idx + dir)) { renderSections('[data-move="' + mk + '"][data-dir="' + dir + '"]'); liveApply(); }
    } else if ((b = e.target.closest('[data-pane-btn]'))) {
      $('st-shell').setAttribute('data-pane', b.getAttribute('data-pane-btn'));
      $$('[data-pane-btn]').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    } else if ((b = e.target.closest('[data-width]'))) {
      var mobile = b.getAttribute('data-width') === 'mobile';
      frame.classList.toggle('w-full', !mobile);
      frame.classList.toggle('w-97.5', mobile);
      frame.classList.toggle('flex-none', mobile);
      $$('[data-width]').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    }
  });
  document.addEventListener('change', function (e) {
    var key = e.target.getAttribute && e.target.getAttribute('data-span');
    if (!key) return;
    draft.layout.forEach(function (it) { if (it.key === key) it.span = Number(e.target.value); });
    liveApply();
  });

  /* 清單原生拖曳排序 */
  var dragKey = null;
  var list = $('st-sections');
  function clearDrop() { $$('[data-row]', list).forEach(function (r) { r.classList.remove('border-gold'); }); }
  list.addEventListener('dragstart', function (e) {
    var row = e.target.closest && e.target.closest('[data-row]');
    if (!row) return;
    dragKey = row.getAttribute('data-row');
    row.classList.add('opacity-50');
    if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragKey); } catch (err) { /* 舊瀏覽器 */ } }
  });
  list.addEventListener('dragover', function (e) {
    var row = e.target.closest && e.target.closest('[data-row]');
    if (!row || !dragKey) return;
    e.preventDefault();
    clearDrop();
    if (row.getAttribute('data-row') !== dragKey) row.classList.add('border-gold');
  });
  list.addEventListener('drop', function (e) {
    var row = e.target.closest && e.target.closest('[data-row]');
    if (!row || !dragKey) return;
    e.preventDefault();
    var to = -1;
    draft.layout.forEach(function (it, j) { if (it.key === row.getAttribute('data-row')) to = j; });
    moveTo(dragKey, to);
    dragKey = null;
    renderSections(); liveApply();
  });
  list.addEventListener('dragend', function () { dragKey = null; clearDrop(); $$('[data-row]', list).forEach(function (r) { r.classList.remove('opacity-50'); }); });

  /* 預覽 iframe 內拖曳區塊後回報新順序 */
  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow || e.origin !== location.origin) return;
    var d = e.data;
    if (!d || d.type !== 'v7-studio-reorder' || !Array.isArray(d.layout)) return;
    draft.layout = normLayout(d.layout);
    renderSections();
  });

  $('st-apply').addEventListener('click', function () {
    try {
      localStorage.setItem(K.sections, JSON.stringify(draft.sections));
      localStorage.setItem(K.layout, JSON.stringify(draft.layout));
      if (draft.sitename) localStorage.setItem(K.sitename, draft.sitename); else localStorage.removeItem(K.sitename);
      localStorage.setItem(K.locales, JSON.stringify(draft.locales));
      localStorage.setItem(K.skin, draft.skin);
      localStorage.setItem(K.visitorSkin, draft.skin);
    } catch (e) { /* 私密模式寫不進去時，只有本次預覽有效 */ }
    refreshApplied();
    liveApply();
  });
  $('st-reset').addEventListener('click', function () {
    try {
      if (get(K.skin) != null) localStorage.removeItem(K.visitorSkin);
      [K.sections, K.layout, K.sitename, K.locales, K.skin].forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* 同上 */ }
    draft = loadApplied();
    renderAll(); refreshApplied(); liveApply();
  });

  frame.addEventListener('load', liveApply);
  renderPages();
  renderAll();
  refreshApplied();
  liveApply();
})();
