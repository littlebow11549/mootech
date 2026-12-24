// Daily top-up for games opened from the game centre: PER_DAY for every new day on the player's own calendar, never above CAP.
// The first visit only starts the calendar. What is above CAP when a day changes is not kept.
window.EventDaily = (function () {
  'use strict';
  var PER_DAY = 10, CAP = 50, DAY = 86400000;
  var on = new URLSearchParams(location.search).get('from') === 'game-center';
  var TEXT = {
    en: 'Daily top-up: +{n}', ko: '오늘의 보너스 +{n}회', th: 'เติมสิทธิ์ประจำวัน +{n}', zh: '每日補充 +{n} 抽'
  };
  function today() { var d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
  // game: { key, busy(), read(), write(balance), done(added, message) }. `busy` holds the top-up back until the game is at rest.
  function watch(game) {
    if (!on) return;
    var key = 'event-daily:' + game.key, timer = 0;
    function check() {
      clearTimeout(timer); timer = setTimeout(check, 30000);
      try {
        var now = today(), raw = localStorage.getItem(key), last = raw === null ? NaN : Number(raw);
        if (last === now) return;
        // A clock that was set back starts the calendar again.
        if (!Number.isInteger(last) || last > now) { localStorage.setItem(key, String(now)); return; }
        if (game.busy()) { clearTimeout(timer); timer = setTimeout(check, 400); return; }
        localStorage.setItem(key, String(now));
        var had = game.read(), next = Math.min(CAP, had + PER_DAY * (now - last));
        if (next === had) return;
        game.write(next);
        if (game.done) game.done(next - had, function (locale) { return (TEXT[locale] || TEXT.en).replace('{n}', next - had); });
      } catch (e) { /* without storage there is no day to compare with */ }
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    window.addEventListener('pageshow', check);
    check();
  }
  return { watch: watch };
})();
