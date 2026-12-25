// EventCelebrate.play({ tier, icon, title, name, tone, host, coin, sound }) covers the page with the reveal of a big prize.
// tier 3 is the grand prize, tier 2 a shorter version. Resolves when it ends or when the player taps to move on.
window.EventCelebrate = (function () {
  'use strict';
  var TIMES = { 3: { open: 620, end: 4600 }, 2: { open: 260, end: 2200 } };
  var LIGHT = { 3: '#ffd75e', 2: '#ffe9b0' }, EDGE = { 3: '#8a2b06', 2: '#4b1d6b' };
  var ctx = null;

  // Browsers only let audio start from a tap, so the draw button prepares it.
  function prime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && AC) ctx = new AC();
      if (ctx && ctx.state === 'suspended') ctx.resume();
    } catch (e) { ctx = null; }
  }
  function fanfare(tier, openMs) {
    if (!ctx || ctx.state !== 'running') return null;
    var out = ctx.createGain(), t0 = ctx.currentTime + 0.02, hit = t0 + openMs / 1000;
    out.gain.value = 0.5; out.connect(ctx.destination);
    function note(at, freq, dur, gain, type, to) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, at);
      if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(gain, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(out); o.start(at); o.stop(at + dur + 0.05);
    }
    if (tier === 3) note(t0, 130, openMs / 1000, 0.16, 'sawtooth', 780);
    note(hit, 120, 0.55, 0.8, 'sine', 38);
    // Short-short-short-long, then the chord.
    var tune = tier === 3 ? [[0, 523], [0.13, 523], [0.26, 523], [0.39, 659], [0.66, 587], [0.82, 659], [1.0, 784]] : [[0, 659], [0.12, 784], [0.24, 1047]];
    tune.forEach(function (n, i) {
      var long = i === tune.length - 1 ? 1.5 : 0.2;
      note(hit + n[0], n[1], long, 0.17, 'sawtooth'); note(hit + n[0], n[1] * 1.005, long, 0.1, 'square'); note(hit + n[0], n[1] / 2, long, 0.12, 'triangle');
    });
    var last = hit + tune[tune.length - 1][0];
    [1047, 1319, 1568].forEach(function (f, i) { note(last, f / 2, 1.5, 0.09, 'sawtooth'); if (tier === 3) for (var k = 0; k < 4; k++) note(last + 0.12 * (k * 3 + i), f * 2, 0.35, 0.06, 'sine'); });
    return out;
  }

  function picture(src) { var im = new Image(); im.src = src; return im; }

  function particles(canvas, o, openMs) {
    var g = canvas.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    var coin = o.coin ? picture(o.coin) : null, cx = w / 2, cy = h * 0.42, list = [], raf = 0, start = performance.now(), before = start, burst = false, rain = 0;
    var ribbon = ['#ffd75e', '#ff6b6b', '#5ad1ff', '#8df0a5', '#c89bff', '#ffffff'];
    var i, a, r;
    if (o.tier === 3) for (i = 0; i < 46; i++) { a = Math.random() * 6.28; r = Math.max(w, h) * (0.35 + Math.random() * 0.35); list.push({ k: 'in', a: a, r: r, d: Math.random() * 0.25 }); }
    function add(x, y, vx, vy, coinShare) {
      var isCoin = coin && Math.random() < coinShare;
      list.push({ k: isCoin ? 'coin' : 'bit', x: x, y: y, vx: vx, vy: vy, s: isCoin ? 22 + Math.random() * 20 : 6 + Math.random() * 7, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 9, flip: Math.random() * 6.28, vf: 5 + Math.random() * 8, c: ribbon[Math.random() * ribbon.length | 0] });
    }
    function frame(now) {
      var dt = Math.min(0.034, (now - before) / 1000), t = now - start; before = now;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      if (t >= openMs && !burst) {
        burst = true;
        for (var n = 0; n < (o.tier === 3 ? 90 : 44); n++) { var q = Math.random() * 6.28, v = 200 + Math.random() * 560; add(cx, cy, Math.cos(q) * v, Math.sin(q) * v - 220, 0.35); }
      }
      if (o.tier === 3 && t > openMs + 350 && t < 3800) { rain += dt * 34; while (rain > 1) { rain--; add(Math.random() * w, -30, (Math.random() - 0.5) * 60, 120 + Math.random() * 160, 0.45); } }
      if (burst && t < openMs + 130) { g.fillStyle = 'rgba(255,250,225,' + (1 - (t - openMs) / 130) * 0.85 + ')'; g.fillRect(0, 0, w, h); }
      list = list.filter(function (p) {
        if (p.k === 'in') {
          var e = Math.min(1, Math.max(0, t / openMs - p.d) / (1 - p.d)); if (e >= 1) return false;
          var far = p.r * (1 - e * e), tail = far + 26 + 50 * e;
          g.strokeStyle = 'rgba(255,221,120,' + e + ')'; g.lineWidth = 2.5; g.beginPath();
          g.moveTo(cx + Math.cos(p.a) * far, cy + Math.sin(p.a) * far); g.lineTo(cx + Math.cos(p.a) * tail, cy + Math.sin(p.a) * tail); g.stroke();
          return true;
        }
        p.vy += 620 * dt; p.vx *= 1 - 0.9 * dt; if (p.k === 'bit') p.vy = Math.min(p.vy, 260);
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.flip += p.vf * dt;
        if (p.y > h + 50) return false;
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
        if (p.k === 'coin') { if (coin.complete && coin.naturalWidth) { g.scale(Math.max(0.15, Math.abs(Math.cos(p.flip))), 1); g.drawImage(coin, -p.s / 2, -p.s / 2, p.s, p.s); } }
        else { g.scale(1, Math.cos(p.flip)); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s * 0.8, p.s, p.s * 1.6); }
        g.restore(); return true;
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return function () { cancelAnimationFrame(raf); };
  }

  function play(o) {
    return new Promise(function (resolve) {
      var time = TIMES[o.tier] || TIMES[2], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      var root = document.createElement('div');
      root.className = 'ev-cel ev-cel--' + o.tier; root.setAttribute('role', 'status'); root.tabIndex = -1;
      root.style.setProperty('--cel-light', LIGHT[o.tier]); root.style.setProperty('--cel-edge', EDGE[o.tier]); root.style.setProperty('--cel-tone', o.tone || '#5a2a86');
      root.innerHTML = '<div class="ev-cel-rays"></div><div class="ev-cel-ring"></div><canvas></canvas><div class="ev-cel-core"><img alt=""></div><img class="ev-cel-host" alt="" hidden><div class="ev-cel-text"><p class="ev-cel-title"></p><p class="ev-cel-name"></p></div>';
      root.querySelector('.ev-cel-core img').src = o.icon;
      root.querySelector('.ev-cel-title').textContent = o.title; root.querySelector('.ev-cel-name').textContent = o.name;
      if (o.host && o.tier === 3) { var host = root.querySelector('.ev-cel-host'); host.src = o.host; host.hidden = false; }
      document.body.appendChild(root); root.focus({ preventScroll: true });
      var openMs = still ? 0 : time.open, stop = still ? null : particles(root.querySelector('canvas'), o, openMs), audio = null, over = false;
      if (o.sound) { try { prime(); audio = fanfare(o.tier, openMs); } catch (e) { /* the reveal does not depend on sound */ } }
      var glow = still ? null : window.EventGlow, heart = { x: innerWidth / 2, y: innerHeight * 0.42, r: Math.min(innerWidth * 0.26, 115) };
      var charge = glow ? glow.charge(heart, openMs / 1000, { pal: 'gold', alt: 'fire', power: 1.3 }) : null;
      var opening = setTimeout(function () {
        root.classList.add('is-open');
        if (glow) { charge.stop(); glow.hit(heart, o.tier + 1, o.tier === 3 ? { pal: 'gold', alt: 'fire' } : { pal: 'night', alt: 'gold' }); }
        try { if (navigator.vibrate) navigator.vibrate(o.tier === 3 ? [40, 60, 40, 60, 160] : [40, 40, 60]); } catch (e) { /* optional */ }
      }, openMs);
      var ending = setTimeout(end, time.end);
      function end() {
        if (over) return; over = true;
        clearTimeout(opening); clearTimeout(ending); document.removeEventListener('keydown', key, true);
        if (audio) audio.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
        root.classList.add('is-closing');
        setTimeout(function () { if (stop) stop(); root.remove(); }, 230);
        resolve();
      }
      function key(e) { if (/^(Enter| |Escape)$/.test(e.key)) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) end(); } }
      // The press that started a skipped draw must not close the reveal at once.
      setTimeout(function () { if (!over) { root.addEventListener('click', end); document.addEventListener('keydown', key, true); } }, 350);
    });
  }
  return { play: play, prime: prime };
})();
