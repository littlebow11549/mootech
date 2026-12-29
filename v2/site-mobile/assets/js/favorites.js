/* 收藏功能，port 自 v2/site 桌機版 site.js 的 favoriteIds/toggleFavorite/
   favIdFor/favToggleHtml/initFavorites()（見該檔 89-157 行一帶）。localStorage
   key（win100-static-favorites）跟 id 組成規則（kind|provider|i，live 用
   kind|<桌名>，真實遊戲用 game|<id>）都刻意跟桌機版共用同一套，同一使用者在桌機/手機收藏同一張
   卡，兩邊狀態互通。home.js/category.js/live.js 產生卡片時呼叫
   window.__v2mFav.favToggleHtml() 取得按鈕 markup，實際的點擊切換靠這裡
   掛在 document 的委派事件處理（卡片本身是動態塞入/會整批重繪，委派在
   document 上才不會每次重繪後失效）。 */
(function () {
  'use strict';
  var D = window.WIN100_DATA || {};

  function t(key) { return window.__v2mT ? window.__v2mT(key) : key; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var FAVORITES_KEY = 'win100-static-favorites';
  function favoriteIds() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function saveFavoriteIds(ids) {
    try { window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids)); } catch (e) { /* ignore */ }
  }
  function isFavorite(id) { return favoriteIds().indexOf(id) !== -1; }
  function toggleFavorite(id) {
    var ids = favoriteIds();
    var idx = ids.indexOf(id);
    if (idx === -1) ids.push(id); else ids.splice(idx, 1);
    saveFavoriteIds(ids);
    return idx === -1; /* true = now favorited */
  }
  function favIdFor(provider, i, kind) {
    if (kind === 'live') {
      var names = D.LIVE_GAME_NAMES || ['Game'];
      return kind + '|' + names[i % names.length];
    }
    return kind + '|' + provider + '|' + i;
  }
  function parseFavId(id) {
    var sep = id.indexOf('|');
    if (id.slice(0, sep) === 'game') return { kind: 'game', provider: '', i: 0, game: D.realById ? D.realById(id.slice(sep + 1)) : null };
    var kind = id.slice(0, sep);
    var rest = id.slice(sep + 1);
    if (kind === 'live') return { kind: kind, provider: '', i: (D.LIVE_GAME_NAMES || []).indexOf(rest) };
    var lastSep = rest.lastIndexOf('|');
    return { kind: kind, provider: rest.slice(0, lastSep), i: parseInt(rest.slice(lastSep + 1), 10) || 0 };
  }

  function heartSvg(active) {
    return '<svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' +
      (active ? 'fill-current' : 'fill-none') + '" aria-hidden="true">' +
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.5 4.04 3 5.5l7 7Z"></path></svg>';
  }
  function favToggleHtml(id, posClass) {
    var active = isFavorite(id);
    return '<button type="button" class="fav-toggle absolute ' + (posClass || 'right-2 bottom-2') + ' z-10 h-7 w-7 grid place-items-center rounded-full border backdrop-blur-sm transition-colors' +
      (active ? ' border-primary/50 bg-bg/85 text-primary' : ' border-border bg-bg/70 text-text-3') +
      '" data-fav-id="' + esc(id) + '" aria-pressed="' + active + '" aria-label="' + esc(t('nav.favorites')) + '">' +
      heartSvg(active) + '</button>';
  }

  /* 委派在 document 上（不綁在特定容器），卡片是整批動態重繪，容器綁定
     的事件在重繪後就失效；按鈕包在可點擊的卡片 <a> 裡面，一定要
     stopPropagation + preventDefault，不然點愛心會連帶觸發卡片本身的
     連結跳轉。 */
  function initFavoritesToggle() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.fav-toggle');
      if (!btn) return;
      e.stopPropagation();
      e.preventDefault();
      var id = btn.getAttribute('data-fav-id');
      if (!id) return;
      var active = toggleFavorite(id);
      /* 同一款遊戲在網格裡可能出現多次（共用同一個收藏 id），全部一起更新，
         不然只有被點的那顆變色、重新整理後其他張才跟著變 */
      document.querySelectorAll('.fav-toggle').forEach(function (b) {
        if (b.getAttribute('data-fav-id') !== id) return;
        b.classList.toggle('border-primary/50', active);
        b.classList.toggle('bg-bg/85', active);
        b.classList.toggle('text-primary', active);
        b.classList.toggle('border-border', !active);
        b.classList.toggle('bg-bg/70', !active);
        b.classList.toggle('text-text-3', !active);
        b.setAttribute('aria-pressed', String(active));
        var svg = b.querySelector('svg');
        if (svg) {
          svg.classList.toggle('fill-current', active);
          svg.classList.toggle('fill-none', !active);
        }
      });
      document.dispatchEvent(new CustomEvent('win100-favorite-change', { detail: { id: id, active: active } }));
    });
  }

  document.addEventListener('DOMContentLoaded', initFavoritesToggle);

  /* 真實遊戲卡片：分類頁、真人頁與收藏頁共用 */
  window.__v2mGameCard = function (g, href) {
    var live = g.cat === 'live';
    var studio = D.realStudio(g);
    return '<a href="' + esc(href || '#') + '" class="rounded-2xl overflow-hidden bg-surface border border-border-soft" data-vendor="' + esc(studio) + '">' +
      '<div class="relative aspect-[3/4] overflow-hidden bg-surface">' +
        '<img src="' + esc(g.img) + '" alt="" class="h-full w-full object-cover" loading="lazy">' +
        (live
          ? '<span class="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white">' +
            '<span class="h-1.5 w-1.5 rounded-full" style="background:rgb(var(--c-danger))"></span>LIVE</span>'
          : '') +
        favToggleHtml('game|' + g.id, live ? 'right-2 top-2' : 'right-2 bottom-2') +
      '</div>' +
      '<div class="p-2.5">' +
        '<p class="text-[12.5px] font-bold text-text truncate">' + esc(g.name) + '</p>' +
        '<p class="text-[10.5px] text-text-3 truncate">' + esc(studio) + '</p>' +
      '</div>' +
    '</a>';
  };
  /* 用真實遊戲填滿網格並建立對應的廠商標籤；沒有資料時回傳 false，由各頁沿用佔位卡片 */
  window.__v2mRealGrid = function (grid, kind, tags) {
    var list = D.realGames ? D.realGames(kind) : [];
    if (!list.length) return false;
    grid.innerHTML = list.map(function (g) { return window.__v2mGameCard(g); }).join('');
    if (tags) {
      var vendors = [];
      list.forEach(function (g) { var s = D.realStudio(g); if (vendors.indexOf(s) === -1) vendors.push(s); });
      window.__v2mVendorTags(grid, vendors);
    }
    return true;
  };

  window.__v2mFav = {
    favoriteIds: favoriteIds,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    favIdFor: favIdFor,
    parseFavId: parseFavId,
    favToggleHtml: favToggleHtml,
  };
})();
