// Daily top-up for games opened from the game centre: PER_DAY for every new day on the player's own calendar, never above CAP.
// The first visit only starts the calendar. What is above CAP when a day changes is not kept.
window.EventDaily = (function () {
  'use strict';
  var PER_DAY = 10, CAP = 50, DAY = 86400000;
  var on = new URLSearchParams(location.search).get('from') === 'game-center';
  var TEXT = {
    en: 'Daily top-up: +{n}', ko: '오늘의 보너스 +{n}회', th: 'เติมสิทธิ์ประจำวัน +{n}', zh: '每日補充 +{n} 抽', ja: '本日の補充 +{n}回'
  };
  function dayOf(ms) { var d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
  // The Date header of the page's own server, so moving the device clock does not start a new day.
  // Offline, or without the header, the device clock is used.
  function serverDay() {
    return fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var ms = Date.parse(r.headers.get('Date') || '');
      return ms ? dayOf(ms) : dayOf(Date.now());
    }).catch(function () { return dayOf(Date.now()); });
  }
  // game: { key, busy(), read(), write(balance), done(added, message) }. `busy` holds the top-up back until the game is at rest.
  function watch(game) {
    if (!on) return;
    var key = 'event-daily:' + game.key, timer = 0, asking = false;
    function later(ms) { clearTimeout(timer); timer = setTimeout(check, ms); }
    function last() { var raw = localStorage.getItem(key); return raw === null ? NaN : Number(raw); }
    function check() {
      later(30000);
      try { if (asking || last() === dayOf(Date.now())) return; } catch (e) { return; /* without storage there is no day to compare with */ }
      asking = true;
      serverDay().then(function (now) {
        asking = false;
        // The device disagrees with the server about the date: ask again less often.
        if (now !== dayOf(Date.now())) later(300000);
        apply(now);
      });
    }
    function apply(now) {
      try {
        var before = last();
        if (before === now) return;
        // A clock that was set back starts the calendar again.
        if (!Number.isInteger(before) || before > now) { localStorage.setItem(key, String(now)); return; }
        if (game.busy()) { setTimeout(function () { apply(now); }, 400); return; }
        localStorage.setItem(key, String(now));
        var had = game.read(), next = Math.min(CAP, had + PER_DAY * (now - before));
        if (next === had) return;
        game.write(next);
        if (game.done) game.done(next - had, function (locale) { return (TEXT[locale] || TEXT.en).replace('{n}', next - had); });
      } catch (e) { /* as above */ }
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    window.addEventListener('pageshow', check);
    check();
  }
  return { watch: watch };
})();
