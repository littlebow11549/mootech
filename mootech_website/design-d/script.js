/* MOOTECH 官網 D 未來光感 版腳本。2026-12-01 已清除 A／B／C／E 版型留下、D 頁面用不到的程式。 */
(function () {
  /* Recruitment links go to the MOOTECH company page on 104. */
  var RECRUIT_URL = "https://www.104.com.tw/company/1a2x6bjqez?jobsource=index_s_ac";
  document.querySelectorAll("a[data-recruit]").forEach(function (a) { if (RECRUIT_URL) a.href = RECRUIT_URL; });

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 亞太互連地圖的陸地點陣 ---------- */
  /* 由 Natural Earth 1:50m 陸地資料預先算好（每格 1 bit，base64；tools/map-mask.mjs 產生），執行時不必做多邊形運算 */
  var MASK = {"c": {"s": 1.5, "c": 66, "r": 65, "b": "////////4AH/////////AD/////////wC/////////wA/////////wA////////+gA////////8AA////////4wA////////xwA///////+AAA///////8BgA//////4YDAA///////MHAA//////8M/AA//////8B4AA//////+DAAA//////+AAAA//////+AAAA//////+AAAA//////8AAAA//////4AAAAB/////yAAAAA/////AAAAAAP/H/kAAAAAAP8D/sAAAAAAP4B/gDAAAAAHwBfwCAAAAAHwAf4CAAAAADwEf4DgAAAADgAR4BQAAAABgARgBAAAAABQAYAAwAAAAAYAIAAwAAAAAABmAYAAAAAAAA2A4AAAAAAAAeD4AAAAAAAAOP7kAAAAAAAOH0BgAAAAAAHn2A2AAAAAADgnG/wAAAAABgFAH4QAAAAA/AAD9EAAAAAPIAD8AAAAAAAEwAjAAAAAAAAAAAAAAAAAAAB4wAAAAAAAAL4wAAAAAAAAf44AAAAAAAB/+4AAAAAAAB//8AAAAAAAH//+AAAAAAAf///AAAAAAB////AAAAAAB////gAAAAAA////wAAAAAA////wAAAAAA////wAAAAAA////wAAAAAAf+//wAAAAAAfAP/gAAAAAAYAD/AAAAAAAAAB/AAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAOAA"}};

  /* ---------- 效能：只在看得到時才動 ---------- */
  var LOW = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || !!(navigator.connection && navigator.connection.saveData);
  var viewIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      e.target._vis = e.isIntersecting; e.target.classList.toggle("off", !e.isIntersecting);
      if (e.isIntersecting && e.target._needDraw && e.target._draw) { e.target._needDraw = false; e.target._draw(performance.now(), 16); }
    });
    kick();
  }, { rootMargin: "120px 0px" }) : null;
  function watch(el) { if (el._watched) return; el._watched = true; el._vis = !viewIO; if (viewIO) viewIO.observe(el); }
  function live(el) { return !!el._vis && !document.hidden; }
  document.querySelectorAll(".vd-cta, .vd-hero, .pt-marquee").forEach(watch);
  document.addEventListener("visibilitychange", kick);

  /* ---------- 畫布藝術 ---------- */
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  var ARTS = {
    /* 亞太互連地圖（參考老闆範例）：節點間弧線、訪客市場流量、可疑流量在抵達前被攔截 */
    interconnect: function (cv) {
      var ctx = cv.getContext("2d"), off = document.createElement("canvas"), o = off.getContext("2d"), key = "", C = {}, L = [], hp = [], up = [], pk = [], acc = 0;
      var HB = [["SIN", "新加坡", 103.82, 1.35, "l"], ["TPE", "台灣", 121.56, 25.03, "r"], ["HKG", "香港", 114.17, 22.32, "l"], ["TYO", "東京", 139.69, 35.68, "r"]];
      var UM = [["泰國", 100.5, 13.75], ["越南", 106.7, 10.8], ["馬來西亞", 101.69, 3.14], ["斯里蘭卡", 79.85, 6.93], ["印度", 77.2, 28.6], ["", 72.88, 19.08], ["印尼", 106.8, -6.2], ["韓國", 126.98, 37.57], ["菲律賓", 121, 14.6]];
      var HL = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], UL = [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 2], [3, 0], [4, 0], [4, 2], [5, 0], [6, 0], [7, 3], [7, 1], [8, 1], [8, 2]];
      cv._fps = LOW ? 20 : innerWidth < 760 ? 24 : 30;
      function nm(z) { return typeof lang !== "undefined" && lang === "en" && typeof EN !== "undefined" && EN[z] ? EN[z] : z; }
      function colors() { var cs = getComputedStyle(cv); ["bg", "dot", "hub", "user", "link", "ulink", "pk", "bad", "tx", "tx2"].forEach(function (k) { C[k] = cs.getPropertyValue("--im-" + k).trim(); }); }
      function lay(w, h, dpr) {
        colors(); off.width = w; off.height = h; SPR = {};
        var nar = w / dpr < 760, V = nar ? [68, 145, 45, -10] : [62, 152, 52, -12];
        var pT = (nar ? 52 : 34) * dpr, pB = (nar ? 86 : 34) * dpr, bw = w, bh = h - pT - pB, sc = Math.min(bw / (V[1] - V[0]), bh / (V[2] - V[3]));
        var ox = (bw - sc * (V[1] - V[0])) / 2, oy = pT + (bh - sc * (V[2] - V[3])) / 2;
        function P(lo, la) { return [ox + (lo - V[0]) * sc, oy + (V[2] - la) * sc]; }
        o.clearRect(0, 0, w, h); o.fillStyle = C.dot;
        var mk = MASK.c, bin = atob(mk.b), r = Math.max(1 * dpr, sc * mk.s * .21);
        for (var k = 0; k < mk.r * mk.c; k++) {
          if (!(bin.charCodeAt(k >> 3) & (128 >> (k & 7)))) continue;
          var lo = 61 + (k % mk.c) * mk.s, la = 55 - Math.floor(k / mk.c) * mk.s;
          if (lo < V[0] - 2 || lo > V[1] + 2 || la > V[2] + 2 || la < V[3] - 2) continue;
          var q = P(lo, la); o.beginPath(); o.arc(q[0], q[1], r, 0, 6.283); o.fill();
        }
        hp = HB.map(function (x) { return P(x[2], x[3]); }); up = UM.map(function (x) { return P(x[1], x[2]); });
        function arc(a, b) { return { a: a, b: b, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(a[0] - b[0], a[1] - b[1]) * .24] }; }
        L = HL.map(function (l) { return arc(hp[l[0]], hp[l[1]]); }).concat(UL.map(function (l) { var x = arc(up[l[0]], hp[l[1]]); x.u = 1; return x; }));
        /* 線路底光（靜態，預先畫好，不佔每格效能） */
        o.lineCap = "round";
        L.forEach(function (l) {
          o.beginPath(); o.moveTo(l.a[0], l.a[1]); o.quadraticCurveTo(l.m[0], l.m[1], l.b[0], l.b[1]);
          o.strokeStyle = l.u ? C.ulink : C.link; o.lineWidth = (l.u ? 1 : 1.8) * dpr;
          o.shadowColor = l.u ? C.user : C.hub; o.shadowBlur = (l.u ? 4 : 10) * dpr; o.stroke(); o.shadowBlur = 0;
        });
        pk = [];
        if (reduce) for (var i = 0; i < 10; i++) { spawn(); pk[i].t = .15 + Math.random() * .6; }
      }
      /* 光暈改用預先畫好的放射漸層貼圖，避免每格 shadowBlur 的高成本 */
      var SPR = {};
      function sprite(col, r) {
        var c = document.createElement("canvas"), x = c.getContext("2d"), d = Math.ceil(r * 2); c.width = c.height = d;
        var gr = x.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, col); gr.addColorStop(.25, col); gr.addColorStop(1, "rgba(0,0,0,0)");
        x.globalAlpha = .55; x.fillStyle = gr; x.fillRect(0, 0, d, d); return c;
      }
      /* 淺色地圖使用清楚實心光點，避免放射貼圖在淡底上形成灰黑光暈。 */
      function glow(col, q, r) { var k = col + r, sp = SPR[k] || (SPR[k] = sprite(col, r)); ctx.drawImage(sp, q[0] - sp.width / 2, q[1] - sp.height / 2); }
      function bz(l, t) { var k = 1 - t; return [k * k * l.a[0] + 2 * k * t * l.m[0] + t * t * l.b[0], k * k * l.a[1] + 2 * k * t * l.m[1] + t * t * l.b[1]]; }
      function spawn() { var l = L[Math.random() * L.length | 0], bad = !!l.u && Math.random() < .2, fwd = bad || Math.random() < .5; pk.push({ l: l, t: fwd ? 0 : 1, d: fwd ? 1 : -1, bad: bad, s: .00028 + Math.random() * .00028 }); }
      return function (now, dt) {
        var w = cv.width, h = cv.height, dpr = cv._dpr || 1, kk = w + "x" + h;
        if (kk !== key) { key = kk; lay(w, h, dpr); }
        dt = Math.min(dt || 16, 80);
        ctx.clearRect(0, 0, w, h); ctx.drawImage(off, 0, 0);
        /* 沿線流動的光點虛線（參考折線圖的流光） */
        ctx.lineCap = "round";
        [0, 1].forEach(function (u) {
          ctx.setLineDash(u ? [1 * dpr, 9 * dpr] : [1.5 * dpr, 7 * dpr]);
          ctx.lineDashOffset = reduce ? 0 : -(now || 0) * (u ? .012 : .028) * dpr;
          ctx.strokeStyle = u ? C.user : C.pk; ctx.globalAlpha = u ? .45 : .8; ctx.lineWidth = (u ? 1.2 : 1.8) * dpr;
          ctx.beginPath();
          L.forEach(function (l) { if (!!l.u !== !!u) return; ctx.moveTo(l.a[0], l.a[1]); ctx.quadraticCurveTo(l.m[0], l.m[1], l.b[0], l.b[1]); });
          ctx.stroke();
        });
        ctx.setLineDash([]); ctx.globalAlpha = 1;
        if (!reduce) { acc += dt; while (acc > 420) { acc -= 420; spawn(); } }
        pk.forEach(function (p) {
          if (!reduce) p.t += p.s * dt * p.d;
          var q = bz(p.l, Math.max(0, Math.min(1, p.t)));
          if (p.bad && p.t >= .86) {
            p.bu = (p.bu || 0) + dt / 480;
            ctx.globalAlpha = Math.max(0, 1 - p.bu); ctx.strokeStyle = C.bad; ctx.lineWidth = 2 * dpr;
            ctx.beginPath(); ctx.arc(q[0], q[1], (6 + p.bu * 30) * dpr, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
            if (p.bu >= 1) p.x = 1; return;
          }
          /* 光束拖尾：沿弧線往回取樣，越後越淡越細 */
          var col = p.bad ? C.bad : C.pk, prev = q, TL = p.l.u ? 9 : 12;
          ctx.strokeStyle = col;
          for (var j = 1; j <= TL; j++) {
            var tt = p.t - p.d * j * .014; if (tt < 0 || tt > 1) break;
            var qq = bz(p.l, tt); ctx.globalAlpha = (1 - j / (TL + 1)) * .85; ctx.lineWidth = (2.6 - j * 1.8 / TL) * dpr;
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(qq[0], qq[1]); ctx.stroke(); prev = qq;
          }
          ctx.globalAlpha = 1;
          glow(p.bad ? C.bad : C.hub, q, 12 * dpr);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(q[0], q[1], (p.bad ? 3.6 : 3.2) * dpr, 0, 6.283); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(q[0], q[1], 1.3 * dpr, 0, 6.283); ctx.fill();
          if (p.t >= 1 || p.t <= 0) p.x = 1;
        });
        pk = pk.filter(function (p) { return !p.x; });
        var nar = w / dpr < 760, fs = (nar ? 10.5 : 12) * dpr;
        ctx.textAlign = "center";
        up.forEach(function (q, i) {
          ctx.strokeStyle = C.user; ctx.fillStyle = C.bg; ctx.lineWidth = 2 * dpr;
          ctx.beginPath(); ctx.arc(q[0], q[1], 3.6 * dpr, 0, 6.283); ctx.fill(); ctx.stroke();
          if (UM[i][0]) { ctx.font = "500 " + fs + 'px "Noto Sans TC", system-ui, sans-serif'; ctx.fillStyle = C.tx2; ctx.fillText(nm(UM[i][0]), q[0], q[1] - 9 * dpr); }
        });
        hp.forEach(function (q, i) {
          var ph = ((now || 0) / 1000 + i * .5) % 2 / 2;
          if (reduce) ph = .35;
          ctx.strokeStyle = C.hub; ctx.globalAlpha = 1 - ph; ctx.lineWidth = 1.5 * dpr;
          ctx.beginPath(); ctx.arc(q[0], q[1], (6 + ph * 20) * dpr, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
          ctx.globalAlpha = .35; ctx.lineWidth = 1 * dpr; ctx.beginPath(); ctx.arc(q[0], q[1], 9 * dpr, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
          glow(C.hub, q, 16 * dpr);
          ctx.fillStyle = C.hub; ctx.beginPath(); ctx.arc(q[0], q[1], 5 * dpr, 0, 6.283); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.globalAlpha = .85; ctx.beginPath(); ctx.arc(q[0], q[1], 2 * dpr, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
          ctx.font = "700 " + (nar ? 11.5 : 13.5) * dpr + 'px "Noto Sans TC", system-ui, sans-serif'; ctx.fillStyle = C.tx;
          var left = HB[i][4] === "l" || (nar && i === 3); ctx.textAlign = left ? "right" : "left";
          ctx.fillText(HB[i][0] + " " + nm(HB[i][1]), q[0] + (left ? -12 : 12) * dpr, q[1] + (i === 1 ? -4 : i === 2 ? 12 : i === 3 && nar ? 20 : 4) * dpr);
        });
      };
    },
    /* 粒子雙螺旋：每條鏈由 3 道粒子組成緞帶，橫檔也是粒子；依深度與色階分 12 批一次填色 */
    helix: function (cv) {
      var ctx = cv.getContext("2d"), small = LOW || innerWidth < 700, n = small ? 70 : 160, rnd = seeded(5), jit = [];
      var COLS = [[41, 182, 232], [80, 196, 200], [130, 206, 150], [185, 216, 90]], ALPHA = [.32, .62, 1];
      for (var q = 0; q < n * 8; q++) jit.push(rnd() - .5);
      cv._fps = LOW ? 20 : small ? 24 : 30;
      function dot(out, x, y, z, u, r) {
        var di = z < -.33 ? 0 : z < .33 ? 1 : 2, ci = Math.min(3, (u * 4) | 0), size = r * (.7 + (z + 1) * .55);
        out[ci * 3 + di].moveTo(x + size, y); out[ci * 3 + di].arc(x, y, size, 0, 6.283);
      }
      function strandSet(w, h, cx, tilt, R, t, dir, out) {
        var r = 1.9 * cv._dpr, ribbon = small ? 2 : 3;
        for (var i = 0; i < n; i++) {
          var u = i / (n - 1), ax = cx + tilt * (u - .5) * 2, ay = -h * .08 + u * h * 1.16, base = u * 2.2 * 6.283 + t * .0006 * dir;
          var pts = [];
          for (var s2 = 0; s2 < 2; s2++) {
            for (var k = 0; k < ribbon; k++) {
              var ph = base + s2 * 3.1416 + (k - (ribbon - 1) / 2) * .09, z = Math.sin(ph);
              dot(out, ax + Math.cos(ph) * R + jit[i * 8 + k] * 3 * cv._dpr, ay + z * R * .18 + jit[i * 8 + k + 3] * 2 * cv._dpr, z, u, r);
            }
            pts.push([ax + Math.cos(base + s2 * 3.1416) * R, ay + Math.sin(base + s2 * 3.1416) * R * .18, Math.sin(base + s2 * 3.1416)]);
          }
          if (i % (small ? 3 : 2) === 0) for (var m = 1; m < 7; m++) {
            var f = m / 7, zz = pts[0][2] + (pts[1][2] - pts[0][2]) * f;
            dot(out, pts[0][0] + (pts[1][0] - pts[0][0]) * f, pts[0][1] + (pts[1][1] - pts[0][1]) * f, zz * .6, u, r * .7);
          }
        }
      }
      return function (t) {
        var w = cv.width, h = cv.height, R = Math.min(w, h) * (small ? .22 : .17), out = [];
        for (var k = 0; k < 12; k++) out.push(new Path2D());
        ctx.clearRect(0, 0, w, h);
        var edge = small ? .02 : .1;
        strandSet(w, h, w * edge, w * .06, R, t, 1, out);
        strandSet(w, h, w * (1 - edge), -w * .06, R, t + 4000, -1, out);
        for (var c = 0; c < 4; c++) for (var d = 0; d < 3; d++) {
          ctx.fillStyle = "rgba(" + COLS[c].join(",") + "," + ALPHA[d] + ")"; ctx.fill(out[c * 3 + d]);
        }
      };
    }
  };
  var running = [], raf = 0;
  function setupArt(root) {
    running = [];
    root.querySelectorAll("canvas[data-art]").forEach(function (cv) {
      if (!cv._draw) cv._draw = ARTS[cv.getAttribute("data-art")](cv);
      watch(cv); running.push(cv);
      if (artRO) artRO.observe(cv);
    });
    if (!artRO) requestAnimationFrame(resize);
  }
  function canRun(cv) { return live(cv) && (!cv._active || cv._active()); }
  /* 畫布尺寸：用 ResizeObserver 在瀏覽器排版完成後取得，不在初始化時強制整頁排版 */
  function sizeArt(cv, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, LOW ? 1 : 1.5);
    cv._dpr = dpr; cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
    /* 只立即重畫看得到的畫布；畫面外的（例如頁面下方的地圖）等第一次進入畫面才畫 */
    cv._t = 0; if (cv._vis) cv._draw(performance.now(), 16); else cv._needDraw = true;
  }
  var artRO = "ResizeObserver" in window ? new ResizeObserver(function (es) {
    es.forEach(function (e) { if (running.indexOf(e.target) > -1) sizeArt(e.target, e.contentRect.width, e.contentRect.height); });
  }) : null;
  function resize() {
    running.forEach(function (cv) { var r = cv.getBoundingClientRect(); sizeArt(cv, r.width, r.height); });
  }
  /* 單一 rAF 迴圈：沒有任何畫布在畫面上就完全停止；每張畫布依自己的幀率上限繪製 */
  function loop(now) {
    raf = 0;
    var any = false;
    running.forEach(function (cv) {
      if (!canRun(cv)) return;
      any = true;
      var gap = now - (cv._t || 0);
      if (gap >= 1000 / cv._fps - 2) { cv._draw(now, Math.min(80, gap)); cv._t = now; }
    });
    if (any) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && !reduce && running.some(canRun)) raf = requestAnimationFrame(loop); }
  var rz = 0;
  if (!artRO) window.addEventListener("resize", function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(resize); });

  /* ---------- 啟動：畫布動畫與 Turnstile ---------- */
  function show() {
    setupArt(document.getElementById("vd")); kick();
    renderTurnstile();
  }

  var anchorNavigation = 0;
  /* 區塊捲動不改動網址 hash，避免與版型切換衝突 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-scroll]"); if (!a) return;
    var t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
    e.preventDefault();
    var head = document.querySelector(".v:not([hidden]) header");
    function target() { return Math.max(0, Math.round(t.getBoundingClientRect().top + window.scrollY - (head ? head.offsetHeight : 0) + 1)); }
    /* Resolve deferred section heights before measuring; scroll only once. */
    var variant = t.closest('.v');
    if (variant) variant.classList.add('anchor-ready');
    var navigation = ++anchorNavigation;
    target(); // Flush layout so newly needed fonts are included in fonts.ready.
    var fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(function () {
      requestAnimationFrame(function () {
        if (navigation !== anchorNavigation || (variant && variant.hidden)) return;
        window.scrollTo({ top: target(), behavior: reduce ? "instant" : "smooth" });
      });
    });
  });

  /* Cloudflare Turnstile：只渲染目前顯示版型的聯絡表單；固定 normal 尺寸（高 65px，手機容器 70px）。 */
  var tsFailed = false;
  function renderTurnstile() {
    if (!window.turnstile) return;
    document.querySelectorAll("form[data-form] .cf-turnstile").forEach(function (el) {
      var v = el.closest(".v");
      if (el.getAttribute("data-widget-id") || (v && v.hidden)) return;
      var language = document.documentElement.lang.indexOf("en") === 0 ? "en" : "zh-tw";
      var id = window.turnstile.render(el, { sitekey: el.getAttribute("data-sitekey"), theme: el.getAttribute("data-theme") || "auto", size: "normal", language: language });
      if (id) el.setAttribute("data-widget-id", id);
    });
  }
  window.mootechTurnstileLoad = renderTurnstile;
  /* 中英切換時以新語言重新渲染（會清掉已完成的驗證） */
  window.mootechTurnstileRelang = function () {
    if (!window.turnstile) return;
    document.querySelectorAll("form[data-form] .cf-turnstile[data-widget-id]").forEach(function (el) {
      window.turnstile.remove(el.getAttribute("data-widget-id"));
      el.removeAttribute("data-widget-id");
    });
    renderTurnstile();
  };
  if (document.querySelector("form[data-form] .cf-turnstile")) {
    var tsScript = document.createElement("script");
    tsScript.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=mootechTurnstileLoad";
    tsScript.async = true;
    tsScript.onerror = function () { tsFailed = true; };
    document.head.appendChild(tsScript);
  }

  /* 聯絡表單送出：JSON POST 到寄信 API；長度上限與欄位 maxlength 一致 */
  var SEND_EMAIL_URL = "https://www.mootech.asia/api/v1/send_email";
  var FIELD_LIMITS = { company: [200, "公司名稱", "Company name"], name: [100, "聯絡人", "Contact person"], phone: [30, "聯絡電話", "Phone"], message: [5000, "需求描述", "Message"] };
  var EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  /* 寄信 API 只允許同源（CORS）；在其他主機（如 github.io 預覽站）改開郵件程式並帶入表單內容 */
  var API_SAME_ORIGIN = (function () { try { return new URL(SEND_EMAIL_URL).origin === location.origin; } catch (e) { return false; } })();
  function mailtoFallback(f, note) {
    var d = formData(f), problem = formProblem(d), en = lang === "en";
    if (problem) { note.textContent = problem; return; }
    var rows = en
      ? [["Company", d.company], ["Contact person", d.name], ["Email", d.email], ["Phone", d.phone], ["Message", d.message]]
      : [["公司名稱", d.company], ["聯絡人", d.name], ["電子郵件", d.email], ["聯絡電話", d.phone], ["需求描述", d.message]];
    var body = rows.filter(function (r) { return r[1]; }).map(function (r) { return r[0] + (en ? ": " : "：") + r[1]; }).join("\n");
    var subject = (en ? "MOOTECH inquiry - " : "MOOTECH 諮詢 - ") + (d.company || d.name);
    location.href = "mailto:contact@mootech.asia?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    note.textContent = en ? "Your email app has been opened with this message. Please send it from there." : "已開啟郵件程式並帶入內容，請在郵件程式中送出。";
  }
  function formData(f) {
    var val = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ""; };
    return { company: val("company"), name: val("name"), email: val("email"), phone: val("phone"), message: val("message") };
  }
  function formProblem(d) {
    var en = lang === "en";
    if (!d.name) return en ? "Please enter a contact person." : "請填寫聯絡人。";
    if (!EMAIL_RE.test(d.email)) return en ? "Please enter a valid email address." : "請輸入正確的電子郵件格式。";
    for (var k in FIELD_LIMITS) {
      var lim = FIELD_LIMITS[k];
      if (d[k].length > lim[0]) return en ? lim[2] + " can be at most " + lim[0] + " characters." : lim[1] + "最多 " + lim[0] + " 個字。";
    }
    return "";
  }

  document.querySelectorAll("form[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f._sending) return;
      var note = f.querySelector(".form-note"), ts = f.querySelector(".cf-turnstile");
      if (!API_SAME_ORIGIN) { mailtoFallback(f, note); return; }
      var id = ts && ts.getAttribute("data-widget-id");
      if (ts) {
        if (!window.turnstile || !id) {
          note.textContent = tsFailed
            ? (lang === "en" ? "Verification could not load. Please try again later or email contact@mootech.asia." : "驗證元件無法載入，請稍後再試，或直接寄信至 contact@mootech.asia。")
            : (lang === "en" ? "Verification is loading. Please try again in a moment." : "驗證載入中，請稍候再送出。");
          return;
        }
        if (!window.turnstile.getResponse(id)) {
          note.textContent = lang === "en" ? "Please complete the verification before sending." : "請先完成驗證再送出。";
          return;
        }
      }
      var token = id ? window.turnstile.getResponse(id) : "";
      var data = formData(f), problem = formProblem(data);
      if (problem) { note.textContent = problem; return; }
      data["cf-turnstile-response"] = token;
      var btn = f.querySelector('[type="submit"]');
      f._sending = true; if (btn) btn.disabled = true;
      note.textContent = lang === "en" ? "Sending…" : "送出中…";
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : 0;
      fetch(SEND_EMAIL_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          f.reset();
          note.textContent = lang === "en" ? "Thanks, we have received your request and will get back to you soon." : "已收到您的需求，我們會盡快與您聯繫。";
        })
        .catch(function (err) {
          if (window.console) console.error("send_email failed", err);
          note.textContent = lang === "en" ? "Sending failed. Please try again later or email contact@mootech.asia." : "送出失敗，請稍後再試，或直接寄信至 contact@mootech.asia。";
        })
        .then(function () {
          clearTimeout(timer);
          f._sending = false; if (btn) btn.disabled = false;
          if (id) window.turnstile.reset(id); // token 只能使用一次
        });
    });
  });

  show();

  /* ---------- 選單、捲動進場 ---------- */
  document.querySelectorAll("[data-menu]").forEach(function (b) {
    var head = b.closest("header");
    b.addEventListener("click", function () { var o = head.classList.toggle("menu-open"); b.setAttribute("aria-expanded", String(o)); });
    head.querySelectorAll("nav a").forEach(function (a) { a.addEventListener("click", function () { head.classList.remove("menu-open"); b.setAttribute("aria-expanded", "false"); }); });
  });

  var RV = ".vd-head2,.vd-card,.vd-why > div,.vd-steps li,.vd-facts > div,.vd-about-text,.vd-loc > div,.vd-ctasec .wrap > *,.sp-line,.sp-group";
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(RV).forEach(function (el) {
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--d", Math.min(sib, 5) * 0.08 + "s");
      el.classList.add("rv"); io.observe(el);
    });
  }

  /* ---------- 動畫插圖（無人物）：直播、網路、國際線路、架構優化、系統整合、軟體開發 ---------- */
  var ILL = (function () {
    function grid() { var g = '<rect width="320" height="200" fill="var(--ill-bg)"/><g class="g">'; for (var x = 20; x < 320; x += 20) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="200"/>'; for (var y = 20; y < 200; y += 20) g += '<line x1="0" y1="' + y + '" x2="320" y2="' + y + '"/>'; return g + "</g>"; }
    function mover(d, cls, dur, delay) { return '<circle r="2.6" class="' + cls + '"><animateMotion dur="' + dur + 's" begin="' + delay + 's" repeatCount="indefinite" path="' + d + '"/></circle>'; }
    function rack(x, y, w, h, n, seed) {
      var o = '<rect class="card" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2"/>', uh = (h - 6) / n, grp = ["", "", ""];
      for (var i = 0; i < n; i++) {
        var yy = y + 3 + i * uh;
        o += '<rect x="' + (x + 3) + '" y="' + yy.toFixed(1) + '" width="' + (w - 6) + '" height="' + (uh - 1.5).toFixed(1) + '" rx="1" fill="none" stroke="var(--ill-line)" stroke-width=".6"/>';
        for (var k = 0; k < 3; k++) { var r = ((seed * 9301 + i * 49297 + k * 233) % 233280) / 233280; grp[(i + k + seed) % 3] += '<rect class="' + (r < .7 ? "fa" : "fb") + '" x="' + (x + 6 + k * 4) + '" y="' + (yy + uh / 2 - 1.5).toFixed(1) + '" width="2.2" height="1.6"/>'; }
      }
      /* LED 分三組一起閃爍：動畫數量從數十個降到 3 個 */
      return o + grp.map(function (g, gi) { return '<g class="blink" style="animation-delay:-' + (gi * .73 + seed * .21).toFixed(2) + 's">' + g + "</g>"; }).join("");
    }
    var A = {
      software: function () {
        var o = grid();
        /* 需求規劃：左側需求清單卡 */
        o += '<rect class="card" x="18" y="58" width="52" height="80" rx="4"/>';
        o += '<rect x="18" y="58" width="52" height="13" rx="4" fill="var(--ill-a)" opacity=".14"/><circle cx="26" cy="64.5" r="2" class="fa"/><rect x="31" y="63" width="28" height="3" rx="1.5" class="fl"/>';
        for (var i = 0; i < 4; i++) { var ry = 82 + i * 13; o += '<rect x="24" y="' + ry + '" width="7" height="7" rx="1.5" class="' + (i < 2 ? "fa" : "card") + '"/><rect x="35" y="' + (ry + 1.5) + '" width="' + (26 - i * 4) + '" height="3" rx="1.5" class="fl"/>'; }
        /* 需求 → 編輯器 */
        var f1 = "M70 98 L92 100"; o += '<path class="ln" d="' + f1 + '"/>' + mover(f1, "fa", 1.6, 0);
        /* 程式編輯器（主體） */
        o += '<rect class="card" x="92" y="42" width="122" height="118" rx="6"/>';
        o += '<rect x="92" y="42" width="122" height="14" rx="6" fill="var(--ill-a)" opacity=".12"/><line x1="92" y1="56" x2="214" y2="56" class="ln" opacity=".6"/>';
        o += '<circle cx="102" cy="49" r="2.3" class="fr"/><circle cx="111" cy="49" r="2.3" class="fa"/><circle cx="120" cy="49" r="2.3" class="fb"/>';
        o += '<text x="200" y="52.5" text-anchor="middle" class="tx" style="font-size:9px;opacity:.75">&lt;/&gt;</text>';
        o += '<line x1="112" y1="58" x2="112" y2="158" class="ln" opacity=".4"/>';
        var CL = [[0, [[12, "fa"], [22, "fl"]]], [1, [[8, "fb"], [16, "fl"], [10, "fa"]]], [1, [[24, "fl"]]], [2, [[10, "fa"], [15, "fl"]]], [0, [[16, "fb"], [12, "fl"]]], [1, [[8, "fa"], [26, "fl"]]], [2, [[18, "fl"], [8, "fb"]]]], cur = 156;
        CL.forEach(function (r, idx) { var x = 118 + r[0] * 9, y = 70 + idx * 12; o += '<text x="108" y="' + (y + 1.5) + '" text-anchor="end" class="tx" style="font-size:6px;opacity:.45">' + (idx + 1) + '</text>'; r[1].forEach(function (seg) { o += '<rect x="' + x + '" y="' + (y - 3) + '" width="' + seg[0] + '" height="4" rx="1.5" class="' + seg[1] + '" opacity=".9"/>'; x += seg[0] + 5; }); if (idx === 4) cur = x; });
        o += '<rect x="' + cur + '" y="' + (70 + 4 * 12 - 4) + '" width="2.4" height="8" class="fa blink"/>';
        /* 介面設計：右上線框 */
        o += '<rect class="card" x="236" y="46" width="66" height="52" rx="4"/>';
        o += '<rect x="236" y="46" width="66" height="11" rx="4" fill="var(--ill-b)" opacity=".16"/><circle cx="243" cy="51.5" r="1.6" class="fb"/><rect x="248" y="50" width="22" height="3" rx="1.5" class="fl"/>';
        o += '<rect x="242" y="62" width="17" height="30" rx="2" class="card"/><rect x="264" y="62" width="33" height="7" rx="1.5" class="fl"/><rect x="264" y="73" width="33" height="7" rx="1.5" class="fl" opacity=".55"/><rect x="264" y="84" width="22" height="8" rx="4" class="fb"/>';
        var f2 = "M214 74 L236 70"; o += '<path class="lnB" d="' + f2 + '"/>' + mover(f2, "fb", 1.9, -.5);
        /* 功能開發：右下旋轉齒輪 */
        var gx = 266, gy = 138, teeth = "";
        for (var t = 0; t < 8; t++) { var a = t * Math.PI / 4, x1 = gx + Math.cos(a) * 16, y1 = gy + Math.sin(a) * 16, x2 = gx + Math.cos(a) * 22, y2 = gy + Math.sin(a) * 22; teeth += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" class="ln" stroke-width="3"/>'; }
        o += '<g><animateTransform attributeName="transform" attributeType="XML" type="rotate" from="0 ' + gx + ' ' + gy + '" to="360 ' + gx + ' ' + gy + '" dur="16s" repeatCount="indefinite"/>' + teeth + '<circle cx="' + gx + '" cy="' + gy + '" r="16" class="card"/><circle cx="' + gx + '" cy="' + gy + '" r="7.5" class="ln"/></g>';
        o += '<circle cx="' + gx + '" cy="' + gy + '" r="2.6" class="fa pulse"/>';
        var f3 = "M214 128 Q238 134 251 138"; o += '<path class="lnB" d="' + f3 + '"/>' + mover(f3, "fb", 2.1, -1);
        o += '<text class="tx" x="14" y="192">PLANNING · UI DESIGN · DEVELOPMENT</text>';
        return o;
      },
      live: function () {
        var o = grid(), src = [78, 100], scr = [[236, 46], [236, 100], [236, 154]];
        for (var i = 0; i < 3; i++) o += '<circle class="ring" cx="78" cy="100" r="26" style="animation-delay:' + (i * .85) + 's"/>';
        scr.forEach(function (p, i) {
          var d = "M100 100 C160 100 170 " + p[1] + " 214 " + p[1];
          o += '<path class="ln" d="' + d + '"/>' + mover(d, "fa", 2.2, -i * .7);
          o += '<rect class="card" x="214" y="' + (p[1] - 18) + '" width="64" height="38" rx="4"/><rect x="220" y="' + (p[1] - 12) + '" width="52" height="22" rx="2" fill="var(--ill-a)" opacity=".16"/>' +
               '<path d="M243 ' + (p[1] - 6) + ' l10 5 -10 5z" class="fa"/><rect x="220" y="' + (p[1] + 13) + '" width="30" height="2" class="fl"/>';
        });
        var bd = "M78 128 C78 176 180 176 214 112";
        o += '<path class="lnB" d="' + bd + '"/>' + mover(bd, "fb", 3.2, -1) + '<text class="tx" x="120" y="186">BACKUP · FAILOVER</text>';
        o += '<rect class="card" x="56" y="84" width="44" height="32" rx="5"/><path d="M73 92 l12 8 -12 8z" class="fa"/>';
        o += '<rect x="40" y="38" width="40" height="15" rx="7.5" class="fr"/><circle cx="49" cy="45.5" r="3" fill="#fff" class="pulse"/><text x="55" y="48.5" style="font:700 7.5px var(--mono);fill:#fff">LIVE</text>';
        o += '<text class="tx" x="214" y="22">REAL-TIME · LOW LATENCY</text>';
        return o;
      },
      network: function () {
        var o = grid() + '<g class="bob"><circle cx="160" cy="100" r="72" class="ln"/><ellipse cx="160" cy="100" rx="72" ry="26" class="ln"/><ellipse cx="160" cy="100" rx="30" ry="72" class="ln"/><ellipse cx="160" cy="100" rx="56" ry="72" class="ln" opacity=".6"/>';
        var P = [[112, 62], [196, 54], [222, 112], [178, 150], [110, 132], [150, 92]], L = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
        L.forEach(function (l, i) { var a = P[l[0]], b = P[l[1]], d = "M" + a[0] + " " + a[1] + " Q160 100 " + b[0] + " " + b[1]; if (l[1] !== 5) d = "M" + a[0] + " " + a[1] + " L" + b[0] + " " + b[1]; o += '<path class="lnA" d="' + d + '" opacity=".55"/>' + (i % 2 ? "" : mover(d, "fa", 2.4, -i * .4)); });
        P.forEach(function (p, i) { o += (i === 5 ? '<circle class="ring" cx="150" cy="92" r="8"/>' : "") + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === 5 ? 6 : 4) + '" class="' + (i === 5 ? "fa" : "fb") + '"/>'; });
        o += "</g>" + '<text class="tx" x="18" y="186">INTERNET ACCESS · CDN · CN / SEA ROUTES</text>';
        return o;
      },
      transit: function () {
        var o = grid();
        function bld(x, lbl) { var r = '<rect class="card" x="' + x + '" y="96" width="40" height="62" rx="2"/>'; for (var i = 0; i < 4; i++) for (var k = 0; k < 3; k++) r += '<rect x="' + (x + 6 + k * 11) + '" y="' + (104 + i * 13) + '" width="6" height="7" class="' + ((i + k) % 3 ? "fl" : "fa") + ((i * k) % 2 ? " blink" : "") + '" style="animation-delay:-' + (i * .4 + k * .3) + 's"/>'; return r + '<text class="txA" x="' + x + '" y="172">' + lbl + "</text>"; }
        o += bld(24, "HQ") + bld(256, "BRANCH");
        var arc = "M64 112 Q160 18 256 112";
        o += '<path class="ln" d="' + arc + '" stroke-width="6" opacity=".35"/><path class="flow" d="' + arc + '"/>';
        [[112, 66, "HKIX"], [208, 66, "SGIX"]].forEach(function (x) { o += '<rect class="card" x="' + (x[0] - 20) + '" y="' + (x[1] - 9) + '" width="40" height="16" rx="8"/><text class="txA" x="' + (x[0] - 13) + '" y="' + (x[1] + 2) + '">' + x[2] + "</text>"; });
        o += '<text class="tx" x="132" y="28">IPLC · DEDICATED</text>';
        for (var i = 0; i < 5; i++) { var ex = 70 + i * 45, d = "M160 186 Q" + (160 + (ex - 160) * .4) + " 150 " + ex + " 128"; o += '<path class="lnB" d="' + d + '"/>' + mover(d, "fb", 2.8, -i * .5); }
        o += '<circle cx="160" cy="186" r="5" class="fb"/><text class="tx" x="176" y="190">IP TRANSIT · IPv4 / IPv6</text>';
        return o;
      },
      optimise: function () {
        var o = grid(), N = [[46, 60], [96, 46], [70, 108], [120, 100], [52, 156], [118, 156]], E = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]];
        E.forEach(function (e) { var a = N[e[0]], b = N[e[1]]; o += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="ln"/>'; });
        N.forEach(function (n, i) { o += '<rect x="' + (n[0] - 9) + '" y="' + (n[1] - 7) + '" width="18" height="14" rx="3" class="card"/><circle cx="' + n[0] + '" cy="' + n[1] + '" r="2.6" class="fa pulse" style="animation-delay:' + (i * .3) + 's"/>'; });
        o += '<rect class="card" x="160" y="34" width="144" height="134" rx="6"/><text class="tx" x="170" y="50">TRAFFIC · LATENCY</text>';
        for (var i = 0; i < 9; i++) o += '<rect class="fb grow" x="' + (172 + i * 14) + '" y="96" width="8" height="58" opacity=".35" style="animation-delay:-' + (i * .35) + 's"/>';
        o += '<path class="lnA draw" d="M170 132 L186 120 L200 126 L216 100 L232 106 L248 84 L264 90 L280 70 L296 74"/>';
        o += '<path d="M222 160 a28 28 0 0 1 56 0" class="ln"/><line x1="250" y1="160" x2="250" y2="138" class="lnA sway"/>';
        o += '<text class="tx" x="18" y="186">TOPOLOGY REVIEW · MONITORING · TESTING</text>';
        return o;
      },
      integrate: function () {
        var o = grid();
        o += '<path class="card" d="M126 62 a18 18 0 0 1 8-34 a24 24 0 0 1 44-6 a18 18 0 0 1 20 22 a14 14 0 0 1-4 18z"/><text class="txA" x="146" y="52">CLOUD</text>';
        o += rack(30, 104, 52, 76, 6, 3) + rack(238, 104, 52, 76, 6, 7);
        o += '<polygon points="160,112 176,121 176,139 160,148 144,139 144,121" class="card"/><text class="txA" x="153" y="133">SI</text><circle class="ring" cx="160" cy="130" r="14"/>';
        [["M56 104 C56 76 110 56 130 56", -.2], ["M264 104 C264 76 210 56 196 56", -1.1], ["M82 142 L144 132", -.6], ["M238 142 L176 132", -1.6], ["M160 68 L160 112", -.9]].forEach(function (d) { o += '<path class="ln" d="' + d[0] + '"/>' + mover(d[0], "fa", 2.2, d[1]); });
        o += '<text class="tx" x="18" y="194">ON-PREM</text><text class="tx" x="262" y="194">ON-PREM</text>';
        return o;
      }
    };
    return function (el) {
      if (el._ill) return; el._ill = true;
      var k = el.getAttribute("data-ill"); if (!A[k]) return;
      el.innerHTML = '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' + A[k]() + "</svg>";
      var svg = el.firstChild;
      if (svg.pauseAnimations) svg.pauseAnimations();
    };
  })();
  /* 頁面載入完成後才開始繪製；只有畫面上看得到的插圖會播放 */
  var illReady = false, illVis = new Set();
  var illLive = false;
  /* SMIL 一律暫停，改由共用時鐘以約 30fps 推進畫面上的插圖：
     原生 SMIL 每格都觸發整張 SVG 重繪，降到 30fps 並集中在同一格更新，主執行緒負擔明顯下降 */
  var illRun = new Set(), illT0 = 0, illLast = 0, illTicking = false;
  function illTick(now) {
    if (!illRun.size || document.hidden) { illTicking = false; return; }
    if (now - illLast >= 33) { illLast = now; var t = now - illT0; illRun.forEach(function (svg) { svg.setCurrentTime(t / 1000); if (svg._an) svg._an.forEach(function (a) { a.currentTime = t; }); }); }
    requestAnimationFrame(illTick);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && illRun.size && !illTicking) { illTicking = true; requestAnimationFrame(illTick); } });
  function illSet(el, on) {
    if (on && illReady) ILL(el);
    on = on && illLive; el._live = on;
    el.classList.toggle("off", !on);
    var svg = el.firstChild;
    if (!svg || !svg.setCurrentTime || reduce) return;
    /* SVG 子元素的 CSS 動畫無法交給合成器，同樣暫停後由共用時鐘推進 */
    if (on && !svg._an && svg.getAnimations) { svg._an = svg.getAnimations({ subtree: true }); svg._an.forEach(function (a) { a.pause(); }); }
    if (on) { if (!illT0) illT0 = performance.now(); illRun.add(svg); if (!illTicking) { illTicking = true; requestAnimationFrame(illTick); } }
    else illRun.delete(svg);
  }
  var illIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) illVis.add(e.target); else illVis.delete(e.target); illSet(e.target, e.isIntersecting); });
  }, { rootMargin: "0px" }) : null;
  document.querySelectorAll(".ill[data-ill]").forEach(function (el) { if (illIO) illIO.observe(el); });
  function illStart() { illReady = true; if (illIO) illVis.forEach(function (el) { illSet(el, true); }); else document.querySelectorAll(".ill[data-ill]").forEach(ILL); }
  window.addEventListener("load", function () { (window.requestIdleCallback || function (f) { setTimeout(f, 600); })(illStart, { timeout: 2500 }); });
  /* 插圖先靜態顯示；訪客開始捲動或互動後才播放動畫，避免拖慢首屏 */
  function illGo() { if (illLive) return; illLive = true; illVis.forEach(function (el) { illSet(el, true); }); }
  ["scroll", "pointerdown", "touchstart", "keydown", "wheel"].forEach(function (ev) { window.addEventListener(ev, illGo, { once: true, passive: true }); });

  /* ---------- 中英切換 ---------- */
  var EN = {"創立於2012 · 新加坡 · 台灣": "SINCE 2012 · SINGAPORE · TAIWAN", "MOOTECH｜全方位 IT 解決方案，佈局先機": "MOOTECH | Complete IT solutions, one move ahead.", "主選單": "Main menu", "關於我們": "About", "解決方案": "Solutions", "全球據點": "Global", "聯絡我們": "Contact", "開啟選單": "Open menu", "直播": "Live Streaming", "網路連線": "Connectivity", "網路架構": "Network Architecture", "系統整合": "System integration", "國際專線": "Private line", "服務": "Services", "網路": "Network", "IPLC 國際專線": "IPLC private line", "架構優化與系統整合": "Optimisation and system integration", "直播串流": "Live streaming", "線路類型": "Line types", "網路架構優化": "Network optimisation", "即時串流": "Real-time picture", "畫面即時送達觀眾，活動、發表會與賽事都能同步呈現。": "Pictures reach viewers in real time, keeping events, launches and matches in sync.", "低延遲": "Low-latency picture", "縮短從拍攝到觀看的時間差，互動更即時。": "Shorter delay from camera to viewer for more immediate interaction.", "不間斷與容錯": "Redundancy", "* MOOTECH 僅提供串流技術；客戶須自行取得所在地區的合法執照與轉播版權，並遵守當地法規。": "* Mootech provides only streaming technology. Customers are responsible for obtaining all licenses and broadcast rights required in their jurisdiction and for complying with local laws and regulations.", "備援線路與容錯機制，讓直播服務不中斷。": "Backup paths and failover keep the stream running without interruption.", "網際網路接取": "Internet access", "使用低延遲線路或東南亞區域優化線路，為客戶傳輸受歡迎的應用或內容。": "Low-latency routes, or routes optimised for Southeast Asia, carry your popular applications and content.", "IPLC 國際私人租用線路": "IPLC international private leased circuits", "為跨國企業提供國際點對點專線，在總部與全球各地分行之間提供專用、可靠、安全的連接。": "International point-to-point lines give multinationals dedicated, reliable and secure links between headquarters and branches worldwide.", "CDN 服務": "CDN services", "立即提升網站效能，改善載入時間與安全性、減少頻寬成本並強化內容備援。": "Boost website performance right away: faster loads, better security, lower bandwidth costs and stronger content redundancy.", "涵蓋率遍佈全球": "Global coverage", "支援 IPv6 與 IPv4": "IPv6 and IPv4 support", "優良的國際流量線路規劃": "Well-planned international routes", "東南亞區域專有的優化線路": "Optimised routes for Southeast Asia", "安全性高的點對點資料傳輸": "Secure point-to-point data transfer", "兼具高可用性與低延遲": "High availability with low latency", "與 HKIX、MYIX、SGIX、Equinix JPIX 對等互聯": "Peering with HKIX, MYIX, SGIX and Equinix JPIX", "網際網路交換中心對等互聯": "Internet exchange peering", "服務安全性與可靠性": "Service security and reliability", "兼具靈活性與擴展性": "Flexible and scalable", "網路配置與品質優化": "Configuration and quality", "調整網路配置，提升連線品質。": "Tune configuration to improve connection quality.", "網路架構設計": "Architecture design", "網路架構設計與拓樸圖審核。": "Network architecture design and topology review.", "庫存管理": "Inventory management", "設備庫存管理。": "Equipment inventory management.", "網路流量監控": "Traffic monitoring", "網路流量表現分析。": "Traffic performance analysis.", "網路優化": "Optimisation", "網路優化方案、網路漏洞測試與驗證。": "Optimisation plans plus vulnerability testing and validation.", "諮詢服務": "Consulting", "IT 系統整合諮詢服務。": "IT system integration consulting.", "部署與遷移": "Deployment and migration", "IT 解決方案的建置與資料遷移。": "Building IT solutions and migrating data.", "客製化需求": "Custom requirements", "客製化測試情境、驗收條件與文件紀錄。": "Custom test scenarios, acceptance criteria and documentation.", "建置後支援": "Post-launch support", "建置完成後的支援服務。": "Support after go-live.", "雲端與機房整合": "Cloud and data-center integration", "整合雲端與在地系統。": "Integrating cloud and on-premises systems.", "代客操作服務": "Remote hands", "受過專業訓練的技術人員到場代客操作、安裝，並為您的機房設備排查問題，快速且可靠。": "Trained engineers come on site to operate, install and troubleshoot your data-center equipment, quickly and reliably.", "對等互聯": "Peering", "香港": "Hong Kong", "吉隆坡": "Kuala Lumpur", "新加坡": "Singapore", "東京": "Tokyo", "優化線路": "Optimised routes", "東南亞區域": "Southeast Asia", "系統整合 / 代客操作": "System integration / remote hands", "其他": "Other", "據點": "Locations", "流程": "Process", "查詢": "Look up", "成立": "Founded", "大解決方案": "core solutions", "雙據點": "Two offices", "首頁": "Home", "穩定，": "Stability", "從架構開始。": "starts with architecture.", "架構規劃": "Architecture planning", "成立年份，深耕企業 IT 服務": "Founded, serving enterprise IT ever since", "新加坡 · 台灣": "Singapore · Taiwan", "雙據點，服務全球客戶": "Two offices serving clients worldwide", "直播示意圖": "Live streaming", "網路連線示意圖": "Connectivity", "網路架構示意圖": "Network architecture", "系統整合示意圖": "System integration", "為什麼選擇 MOOTECH": "Why MOOTECH", "高可用性": "High availability", "靈活迅速": "Fast and flexible", "從核心解決方案到加值功能，以靈活、反應迅速的方式交付。": "From core solutions to value-added features, we deliver quickly and adapt as you go.", "全球視野": "Global reach", "合作流程": "How we work", "需求諮詢": "Consultation", "了解您的業務目標、現有系統與預算。": "We learn your business goals, current systems and budget.", "架構設計": "Architecture design", "規劃網路與系統架構，選出最適合的解決方案。": "We plan the network and system architecture and choose the best-fit solution.", "部署導入": "Deployment", "實施核心解決方案，完成系統整合與測試。": "We implement the core solution and complete integration and testing.", "維運支援": "Ongoing support", "提供專業支援與優化，並依需求擴充加值功能。": "We provide expert support and optimisation, and add value-added features as you grow.", "穩定，從架構開始。": "Stability starts with architecture.", "從架構規劃到上線維運，MOOTECH 與您一起打造穩定、安全的 IT 基礎。": "From architecture planning to day-to-day operations, MOOTECH builds a stable, secure IT foundation with you.", "預約諮詢": "Book a consultation", "立足新加坡與台灣，服務全球客戶。": "Based in Singapore and Taiwan, serving clients worldwide.", "辦公室": "Office", "新加坡、台灣": "Singapore, Taiwan", "電子郵件": "Email", "訊息": "Message", "地點": "Locations", "台灣": "Taiwan", "社群": "Social", "加入我們": "Join Us", "架構優化": "Network Optimisation", "查看解決方案": "View solutions", "提供六個服務模組，可獨立導入，也能組合成完整的 IT 基礎架構解決方案。": "Six service modules, used independently or together as your enterprise IT foundation.", "立足新加坡與台灣，": "Based in Singapore and Taiwan,", "服務全球客戶。": "serving clients worldwide.", "告訴我們您的需求，工程團隊會盡快回覆。": "Tell us what you need and our engineering team will get back to you soon.", "關於": "About", "聯絡": "Contact", "© 2026 版權所有": "© 2026 All rights reserved", "IPLC 專線兼具高可用性與低延遲，直播服務具備不間斷的容錯機制。": "IPLC lines combine high availability with low latency, and live streams have uninterrupted failover.", "與 HKIX、MYIX、SGIX、Equinix JPIX 對等互聯，並提供東南亞區域優化線路。": "Peering with HKIX, MYIX, SGIX and Equinix JPIX, plus optimised routes for Southeast Asia.", "IX 對等互聯": "IX peering", "電信營運商": "Carriers", "雲端與資安": "Cloud and security", "網路設備": "Network equipment", "中華電信": "Chunghwa Telecom", "電訊盈科 PCCW": "PCCW", "合作夥伴": "Partners", "與亞太主要電信營運商、雲端與資安平台及網路設備品牌合作，為您提供穩定的線路與完整的服務。": "We work with leading Asia-Pacific carriers, cloud and security platforms and network equipment brands to deliver stable connectivity and complete services.", "國際線路": "International Lines", "國際線路示意圖": "International lines", "MOOTECH 於 2012 年在新加坡成立總部，2016 年設立台灣分公司，專注為企業打造低延遲、高可用的網路傳輸環境。我們的服務涵蓋企業級連線、國際專線、高併發直播串流，以及量身規劃的網路架構優化與系統整合。": "Headquartered in Singapore since 2012 with a branch office established in Taiwan in 2016, MOOTECH specializes in building low-latency, high-availability network transmission environments for enterprises. Our services encompass enterprise connectivity, international private leased circuits, high-concurrency live streaming, as well as tailored network architecture optimization and system integration.", "我們建置亞洲區域優化線路，並在香港、馬來西亞、新加坡與日本等核心網路交換中心直接對等互聯（Peering）。流量不必繞經多層轉接，路由更短、延遲更低，讓您的關鍵業務隨時保持安全、流暢與穩定。": "We operate regionally optimized routes across Asia and maintain direct peering at major internet exchange points, including Hong Kong, Malaysia, Singapore, and Japan. By eliminating unnecessary multi-hop transit, we deliver shorter routing paths and lower latency—ensuring your mission-critical operations remain secure, seamless, and reliable at all times.", "面對快速變動的市場，IT 不只是後勤支援，更是企業領先的關鍵。我們以全局視角為您打造完整的科技基礎建設，協助企業預見趨勢、超前部署，在數位轉型浪潮中始終快人一步。": "In a rapidly evolving market, IT is more than support—it’s your competitive edge. With a holistic view of your technology ecosystem, we build complete, future-ready IT foundations that keep your business one move ahead of change.", "IP Transit 涵蓋全球、支援 IPv4 與 IPv6。": "IP Transit with global coverage, IPv4 and IPv6 support.", "全球線路": "Global transit", "東南亞優化線路": "Optimised routes for SE Asia", "流量監控": "Traffic monitoring", "亞太互連示意圖 · 動畫示意，非即時數據": "Asia-Pacific interconnect map · Illustrative animation, not live data", "亞太互連示意圖：新加坡、台灣、香港、東京節點，與泰國、越南、馬來西亞、斯里蘭卡、印度、印尼、韓國、菲律賓之間的連線動畫": "Asia-Pacific interconnect map: animated links between the Singapore, Taiwan, Hong Kong and Tokyo nodes and visitors from Thailand, Vietnam, Malaysia, Sri Lanka, India, Indonesia, South Korea and the Philippines", "MOOTECH 節點": "MOOTECH nodes", "主要訪客市場（示意）": "Main visitor markets (illustrative)", "正常流量": "Normal traffic", "被攔截的可疑流量": "Blocked suspicious traffic", "泰國": "Thailand", "越南": "Vietnam", "馬來西亞": "Malaysia", "斯里蘭卡": "Sri Lanka", "印度": "India", "印尼": "Indonesia", "韓國": "South Korea", "菲律賓": "Philippines", "公司名稱（選填）": "Company name (optional)", "聯絡人": "Contact person", "聯絡電話（選填）": "Phone (optional)", "簡單描述需求（選填）": "Briefly describe your needs (optional)", "送出需求": "Send request", "查看詳情": "View details", "收合詳情": "Hide details", "軟體開發": "Software Development", "需求規劃・介面設計・功能開發": "Planning · UI design · Development", "需求規劃": "Requirements planning", "介面設計": "Interface design", "功能開發": "Development", "整理使用情境與功能需求，作為後續規劃方向。": "Outline user scenarios and requirements for future planning.", "規劃操作流程與畫面示意。": "Explore user flows and interface concepts.", "依需求範圍安排開發與測試。": "Plan development and testing around the agreed scope.", "全球覆蓋・IPv4 / IPv6・區域優化": "Global coverage · IPv4 / IPv6 · Optimised routes", "點對點專線・低延遲・對等互聯": "Private lines · Low latency · Peering", "安全防護・可靠服務・彈性擴充": "Protection · Reliability · Scalability", "即時串流・低延遲・備援容錯": "Real-time streaming · Low latency · Failover", "網路接取・國際專線・CDN 加速": "Internet access · Private lines · CDN", "架構設計・流量監控・品質優化": "Architecture · Monitoring · Optimisation", "部署遷移・雲端整合・維運支援": "Migration · Cloud integration · Support", "六大解決方案": "Six core solutions", "直播串流、網路連線、國際線路、架構優化、系統整合、軟體開發": "Live streaming, connectivity, international lines, optimisation, integration and software development", "軟體開發示意圖": "Software development illustration", "團隊生活照片輪播": "Team life photo carousel", "上一個主題": "Previous topic", "下一個主題": "Next topic", "明亮開放的辦公空間、綠色座椅與植栽": "A bright, open office with green chairs and plants", "團隊一起聚餐分享美食": "The team sharing a meal", "團隊共同討論網路架構與分享知識": "The team sharing knowledge around a network architecture diagram", "招募職缺": "Career opportunities"};
  var lang = "zh", done = [];
  /* 頁面標題：英文頁載入時已是英文，反查字典取回中文標題 */
  var zhTitle = document.title;
  Object.keys(EN).forEach(function (k) { if (EN[k] === zhTitle) zhTitle = k; });
  function setLang(l) {
    if (l === lang) return;
    if (l === "en") {
      document.querySelectorAll(".v [data-en]").forEach(function (el) { el._zh = el.innerHTML; el.innerHTML = el.getAttribute("data-en"); done.push([el, "html"]); });
      document.querySelectorAll(".v").forEach(function (root) {
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) {
          var k = n.nodeValue.trim();
          if (k && EN[k]) { done.push([n, "text", n.nodeValue]); n.nodeValue = n.nodeValue.replace(k, EN[k]); }
        }
        root.querySelectorAll("[alt],[aria-label]").forEach(function (el) {
          ["alt", "aria-label"].forEach(function (a) { var v = el.getAttribute(a); if (v && EN[v]) { done.push([el, a, v]); el.setAttribute(a, EN[v]); } });
        });
      });
    } else {
      for (var i = done.length - 1; i >= 0; i--) {
        var r = done[i];
        if (r[1] === "html") r[0].innerHTML = r[0]._zh; else if (r[1] === "text") r[0].nodeValue = r[2]; else r[0].setAttribute(r[1], r[2]);
      }
      done = [];
    }
    lang = l;
    running.forEach(function (cv) { if (!cv._draw) return; if (cv._vis) cv._draw(performance.now(), 0); else cv._needDraw = true; });
    document.documentElement.lang = l === "en" ? "en" : "zh-Hant";
    if (window.mootechTurnstileRelang) window.mootechTurnstileRelang();
    document.title = l === "en" ? (EN[zhTitle] || zhTitle) : zhTitle;
    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) { b.textContent = l === "en" ? "中文" : "EN"; b.setAttribute("aria-label", l === "en" ? "中文 切換為中文" : "EN 切換為英文"); });
  }
  /* 中英切換不換頁：就地替換文字，網址與捲動位置不變；記住手動選擇，之後載入優先使用 */
  document.querySelectorAll("[data-lang-toggle]").forEach(function (b) { b.addEventListener("click", function () {
    setLang(lang === "en" ? "zh" : "en");
    try { localStorage.setItem("mootech-lang", lang); } catch (e) {}
  }); });
  if (window.MOOTECH_LANG === "en") setLang("en");
  /* 依訪客所在地切換語系（台灣中文，其餘英文），之後仍可用按鈕手動切換 */
  if (window.MOOTECH_GEO) window.MOOTECH_GEO.then(function (l) { setLang(l); document.documentElement.classList.remove("lang-pending"); });
})();

/* 線上客服（目前在 D 版以 CSS 隱藏）：選擇題式對話，分求職者／需求方／其他三條路線，2～3 輪問答後
   整理成已填好內容的郵件（網站沒有後端，使用訪客自己的郵件程式寄出）。 */
(function () {
  var root = document.getElementById("mt-chat"); if (!root) return;
  /* 收件信箱：HR_EMAIL 請改成公司正式的人資信箱 */
  var SALES_EMAIL = "contact@mootech.asia", HR_EMAIL = "contact@mootech.asia";
  var $ = function (id) { return document.getElementById(id); };
  var call = $("mtc-call"), fab = $("mtc-fab"), log = $("mtc-log");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function en() { return document.documentElement.lang === "en"; }
  function L(zh, enS) { return en() ? enS : zh; }
  var T = {
    name: ["MOOTECH 客服", "MOOTECH Support"], role: ["MOOTECH 線上客服", "MOOTECH Assistant"],
    calling: ["接線中…", "Connecting…"], live: ["通話中", "Live"],
    accept: ["開啟 MOOTECH 客服對話", "Open MOOTECH support"], min: ["縮小", "Minimise"], reopen: ["開啟線上客服", "Open chat"],
    end: ["結束通話", "End call"], mic: ["按下說話，用語音選擇", "Tap to answer by voice"], hide: ["縮小視窗", "Minimise"],
    note: ["點選選項回覆 · 約 1 分鐘完成", "Tap an option · takes about a minute"], restart: ["重新開始", "Start over"],
    listening: ["聆聽中…", "Listening…"],
    noMic: ["您的瀏覽器不支援語音輸入，請直接點選選項", "Voice input isn’t supported in this browser. Just tap an option"],
    denied: ["沒有取得麥克風權限，請直接點選選項。", "Microphone access was blocked. Just tap an option."],
    noMatch: ["我沒聽清楚，請直接點選上面的選項", "I didn’t catch that. Please tap one of the options"]
  };
  function t(k) { return T[k][en() ? 1 : 0]; }

  /* ---------- 對話流程 ---------- */
  var state = {}, busy = false, voiceReply = false, curOpts = [];
  function scroll() { log.scrollTop = log.scrollHeight; }
  function bubble(cls, text) { var d = document.createElement("div"); d.className = "mtc-msg " + cls; d.textContent = text; log.appendChild(d); scroll(); return d; }
  function say(text, next) {
    busy = true;
    var typing = document.createElement("div"); typing.className = "mtc-msg bot mtc-typing"; typing.innerHTML = "<i></i><i></i><i></i>"; log.appendChild(typing); scroll();
    setTimeout(function () { typing.remove(); bubble("bot", text); speak(text); busy = false; if (next) next(); }, reduce ? 120 : 550 + Math.min(text.length * 6, 500));
  }
  /* 顯示選項；點選後收起選項並把選擇顯示成使用者訊息 */
  function ask(opts) {
    var box = document.createElement("div"); box.className = "mtc-opts"; curOpts = [];
    opts.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "mtc-opt"; b.textContent = o.label;
      b.addEventListener("click", function () { pick(box, o); });
      box.appendChild(b); curOpts.push({ box: box, o: o });
    });
    log.appendChild(box); scroll();
  }
  function pick(box, o) { if (busy || box.classList.contains("done")) return; box.classList.add("done"); curOpts = []; bubble("me", o.label.replace(/^\S+\s/, "")); o.go(); }

  function start() {
    log.innerHTML = ""; state = {}; say(L("您好，歡迎聯絡 MOOTECH！ 請問今天想做什麼呢？", "Welcome to MOOTECH! What brings you here today?"), function () {
      ask([
        { label: L("🙋 我想應徵工作", "🙋 I'd like to apply for a job"), k: /應徵|工作|求職|職缺|履歷|apply|job|career|hiring/i, go: job1 },
        { label: L("🏢 我有網路／直播服務需求", "🏢 I need network or streaming services"), k: /需求|服務|網路|直播|報價|專線|service|network|stream|quote|business/i, go: biz1 },
        { label: L("💬 其他問題", "💬 Something else"), k: /其他|別的|問題|other|else|question/i, go: other1 }
      ]);
    });
  }
  /* 求職者：職位 → 地點 → 簡單資料 → 寄履歷到 HR */
  function job1() {
    say(L("太好了！我們正在找熱愛網路與直播技術的夥伴。你想應徵哪個方向？", "Great! We're looking for people who love networks and live-streaming tech. Which role interests you?"), function () {
      ask([
        { label: L("🌐 網路工程師", "🌐 Network engineer"), k: /網路|network/i, go: function () { state.role = L("網路工程師", "Network engineer"); job2(); } },
        { label: L("📡 直播技術工程師", "📡 Live-streaming engineer"), k: /直播|串流|stream|live/i, go: function () { state.role = L("直播技術工程師", "Live-streaming engineer"); job2(); } },
        { label: L("🧩 系統整合工程師", "🧩 Systems integration engineer"), k: /系統|整合|system|integration/i, go: function () { state.role = L("系統整合工程師", "Systems integration engineer"); job2(); } },
        { label: L("✨ 其他職位", "✨ Another role"), k: /其他|別的|other/i, go: function () { state.role = L("其他職位", "Other role"); job2(); } }
      ]);
    });
  }
  function job2() {
    say(L("希望的工作地點是？", "Where would you like to work?"), function () {
      ask([
        { label: L("🇸🇬 新加坡", "🇸🇬 Singapore"), k: /新加坡|singapore/i, go: function () { state.loc = L("新加坡", "Singapore"); job3(); } },
        { label: L("🇹🇼 台北", "🇹🇼 Taipei"), k: /台北|台灣|臺北|taipei|taiwan/i, go: function () { state.loc = L("台北", "Taipei"); job3(); } },
        { label: L("🌏 都可以", "🌏 Either is fine"), k: /都可以|都行|皆可|either|both|any/i, go: function () { state.loc = L("新加坡或台北皆可", "Singapore or Taipei"); job3(); } }
      ]);
    });
  }
  function job3() {
    say(L("最後留下簡單的資料，我幫你整理成應徵信，再請你把履歷寄給我們的人資團隊 📄", "Last step: leave a few details and I'll draft your application email, then send your CV to our HR team 📄"), function () {
      contactForm(function (v) {
        var subj = L("【應徵】", "[Application] ") + state.role + " - " + v.name + " - " + state.loc;
        var body = [L("您好，我想應徵 MOOTECH 的職缺：", "Hello, I'd like to apply to MOOTECH:"), "",
          L("應徵職位：", "Role: ") + state.role, L("希望地點：", "Location: ") + state.loc].concat(contactLines(v), ["",
          L("履歷已附在這封信中，謝謝！", "My CV is attached. Thank you!")]).join("\n");
        say(L("謝謝你，" + v.name + "！🙌 請按下方按鈕開啟郵件，內容我已幫你填好，記得附上履歷（PDF）再寄到人資信箱 " + HR_EMAIL + "。", "Thanks, " + v.name + "! 🙌 Tap below to open the email I've drafted, attach your CV (PDF) and send it to our HR inbox at " + HR_EMAIL + "."), function () {
          links([{ hot: 1, label: L("📧 開啟郵件並附上履歷", "📧 Open email and attach CV"), href: mail(HR_EMAIL, subj, body) }, { label: L("複製人資信箱", "Copy HR email"), copy: HR_EMAIL }]);
        });
      });
    });
  }
  /* 需求方：服務 → 地區 → 聯絡資料 → 寄需求信／填網站表單 */
  var SVC = [
    { zh: "軟體開發", en: "Software development", need: "軟體開發", ic: "💻", k: /軟體|開發|software|develop|application/i, dzh: "從需求規劃、介面設計到功能開發與測試，依您的使用情境打造合適的軟體。", den: "From requirements planning and interface design to development and testing, we build software around how you work." },
    { zh: "直播串流", en: "Live streaming", need: "直播串流", ic: "📡", k: /直播|串流|live|stream/i, dzh: "即時、低延遲的直播傳輸，搭配備援線路與容錯機制，活動、發表會、賽事都不中斷。", den: "Real-time, low-latency streaming with backup routes and failover, so events and matches never drop." },
    { zh: "網路連線（IP Transit・IPLC・CDN）", en: "Connectivity (IP Transit, IPLC, CDN)", need: "IPLC 國際專線", ic: "🌐", k: /連線|網路|transit|iplc|cdn|專線|頻寬|connect/i, dzh: "全球 IP Transit、總部與分行之間的 IPLC 國際專線，以及加速網站的 CDN；並提供東南亞優化線路。", den: "Global IP Transit, IPLC private lines between HQ and branches, and CDN acceleration, with optimised SE Asia routes." },
    { zh: "網路架構優化", en: "Network optimisation", need: "網路架構優化", ic: "🛠", k: /優化|架構|監控|optimi|architecture|monitor/i, dzh: "先了解您的使用狀態與瓶頸，再提供配置調整、架構設計、流量監控與漏洞測試。", den: "We map your usage and bottlenecks, then tune configuration, design architecture, monitor traffic and test for weak spots." },
    { zh: "系統整合・代客操作", en: "System integration & remote hands", need: "系統整合 / 代客操作", ic: "🧩", k: /系統|整合|代客|機房|雲端|integration|remote|data/i, dzh: "從諮詢、部署遷移到建置後支援，整合雲端與機房，也有技術人員到場安裝與排查。", den: "From consulting and migration to post-launch support, joining cloud and data centres, with on-site engineers when needed." },
    { zh: "還不確定，想先諮詢", en: "Not sure yet, I'd like advice", need: "其他", ic: "🤔", k: /不確定|諮詢|不知道|not sure|advice|unsure/i, dzh: "沒問題！告訴我們您的情況，我們會幫您找出最適合的組合。", den: "No problem. Tell us about your situation and we'll suggest the right mix." }
  ];
  function biz1() {
    say(L("了解！您想了解哪一類服務呢？", "Got it! Which kind of service are you interested in?"), function () {
      ask(SVC.map(function (x) { return { label: x.ic + " " + (en() ? x.en : x.zh), k: x.k, go: function () { state.svc = x; say(en() ? x.den : x.dzh, biz2); } }; }));
    });
  }
  function biz2() {
    say(L("需求大概在哪個地區？", "Where is the requirement?"), function () {
      var R = [[L("台灣", "Taiwan"), /台灣|台北|taiwan|taipei/i], [L("新加坡・東南亞", "Singapore & SE Asia"), /新加坡|東南亞|singapore|asia|sea/i], [L("跨國多地", "Multiple countries"), /跨國|多地|全球|multi|global|countries/i]];
      ask(R.map(function (r) { return { label: "📍 " + r[0], k: r[1], go: function () { state.region = r[0]; biz3(); } }; }));
    });
  }
  function biz3() {
    say(L("請留下聯絡方式，我們的業務會盡快與您聯繫 🤝", "Leave your contact details and our team will get back to you shortly 🤝"), function () {
      contactForm(function (v) {
        var svc = en() ? state.svc.en : state.svc.zh;
        var subj = L("【服務諮詢】", "[Enquiry] ") + svc + " - " + (v.company || v.name);
        var body = [L("您好，我想了解 MOOTECH 的服務：", "Hello, I'd like to know more about MOOTECH's services:"), "",
          L("服務類型：", "Service: ") + svc, L("地區：", "Region: ") + state.region].concat(contactLines(v)).join("\n");
        say(L("收到，" + v.name + "！我已把您的需求整理好，按下方按鈕寄出，業務會盡快回覆您。", "Thanks, " + v.name + "! I've summarised your request. Send it below and our team will reply soon."), function () {
          links([{ hot: 1, label: L("📧 寄出需求信", "📧 Send request email"), href: mail(SALES_EMAIL, subj, body) }, { label: L("改填網站聯絡表單", "Use the contact form"), fill: { company: v.company, name: v.name, email: v.email, phone: v.phone, msg: L("服務類型：", "Service: ") + svc + "\n" + L("地區：", "Region: ") + state.region + "\n" + (v.message || "") } }]);
        });
      });
    });
  }
  /* 其他：公司介紹／據點／合作夥伴／留言，之後可轉到另外兩條路線 */
  function other1() {
    say(L("沒問題，想了解什麼呢？", "Sure, what would you like to know?"), function () {
      ask([
        { label: L("🏛 公司介紹", "🏛 About MOOTECH"), k: /公司|介紹|關於|about|company/i, go: function () { say(L("MOOTECH 成立於 2016 年，專注網路連線、IPLC 國際專線、CDN 與直播串流，為企業打造低延遲、不中斷的網路。", "Founded in 2016, MOOTECH specialises in connectivity, IPLC private lines, CDN and live streaming, building low-latency, always-on networks for businesses."), other2); } },
        { label: L("📍 據點與聯絡方式", "📍 Locations & contact"), k: /據點|地址|聯絡|在哪|location|contact|where/i, go: function () { say(L("我們的據點在新加坡與台灣，並與 HKIX、MYIX、SGIX、JPIX 對等互聯。業務信箱：" + SALES_EMAIL, "We're in Singapore and Taiwan, peering at HKIX, MYIX, SGIX and JPIX. Email: " + SALES_EMAIL), other2); } },
        { label: L("🤝 合作夥伴", "🤝 Partners"), k: /合作|夥伴|partner/i, go: function () { say(L("我們與中華電信、PCCW、Telstra、AWS、Cloudflare、Cisco、Juniper 等夥伴合作。", "We work with partners including Chunghwa Telecom, PCCW, Telstra, AWS, Cloudflare, Cisco and Juniper."), other2); } },
        { label: L("✉️ 我想留言", "✉️ Leave a message"), k: /留言|訊息|message/i, go: otherMsg }
      ]);
    });
  }
  function other2() {
    say(L("還有什麼我可以幫忙的嗎？", "Anything else I can help with?"), function () {
      ask([
        { label: L("🙋 我也想應徵工作", "🙋 I'd like to apply for a job"), k: /應徵|工作|job|apply/i, go: job1 },
        { label: L("🏢 我有服務需求", "🏢 I need a service"), k: /需求|服務|service/i, go: biz1 },
        { label: L("✉️ 留言給我們", "✉️ Leave a message"), k: /留言|message/i, go: otherMsg },
        { label: L("👍 沒有了，謝謝", "👍 That's all, thanks"), k: /沒有|謝謝|不用|no|thanks|that's all/i, go: function () { say(L("不客氣！有需要隨時再找我", "You're welcome! Call me anytime"), function () { }); } }
      ]);
    });
  }
  function otherMsg() {
    say(L("請留下您的聯絡方式與想說的話：", "Leave your details and message:"), function () {
      contactForm(function (v) {
        var body = contactLines(v).join("\n");
        say(L("謝謝您的留言！按下方按鈕寄出，我們會盡快回覆。", "Thanks! Send it below and we'll reply soon."), function () {
          links([{ hot: 1, label: L("📧 寄出留言", "📧 Send message"), href: mail(SALES_EMAIL, L("【網站留言】", "[Website message] ") + v.name, body) }]);
        });
      });
    });
  }

  /* The active public contact form is the single source for field labels, order and requirements. */
  function contactForm(done) {
    var source = document.querySelector('.v:not([hidden]) form[data-form]');
    if (!source) return;
    var fields = Array.prototype.map.call(source.querySelectorAll('input:not([type="hidden"]),textarea'), function (el) {
      return { n: el.name, l: el.labels[0].textContent.trim(), req: el.required, ac: el.autocomplete,
        type: el.type, area: el.tagName === 'TEXTAREA', maxLength: el.maxLength };
    });
    form(fields, source.querySelector('[type="submit"]').textContent.trim(), done);
  }
  function contactLines(v) {
    return [L("公司名稱：", "Company: ") + (v.company || "-"), L("聯絡人：", "Contact person: ") + v.name,
      L("電子郵件：", "Email: ") + v.email, L("聯絡電話：", "Phone: ") + (v.phone || "-"), "",
      L("需求說明：", "Details: ") + (v.message || "-")];
  }

  /* ---------- 迷你表單、郵件連結 ---------- */
  function mail(to, subj, body) { return "mailto:" + to + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body); }
  function form(fields, submitLabel, done) {
    var f = document.createElement("form"); f.className = "mtc-mini"; f.noValidate = true;
    fields.forEach(function (x) {
      var lab = document.createElement("label"); lab.textContent = x.l;
      var el;
      if (x.sel) { el = document.createElement("select"); x.sel.forEach(function (o) { var op = document.createElement("option"); op.textContent = o; el.appendChild(op); }); }
      else if (x.area) el = document.createElement("textarea");
      else { el = document.createElement("input"); el.type = x.type || "text"; }
      el.name = x.n; if (x.ac) el.autocomplete = x.ac; if (x.req) el.required = true; if (x.maxLength >= 0) el.maxLength = x.maxLength;
      lab.appendChild(el); f.appendChild(lab);
    });
    var err = document.createElement("div"); err.className = "mtc-err"; err.setAttribute("role", "alert"); f.appendChild(err);
    var btn = document.createElement("button"); btn.type = "submit"; btn.textContent = submitLabel; f.appendChild(btn);
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var v = {}, bad = "";
      fields.forEach(function (x) { var el = f.elements[x.n]; v[x.n] = el.value.trim(); if (!bad && x.req && !v[x.n]) bad = L("請填寫「" + x.l + "」", "Please fill in " + x.l); });
      if (!bad && f.elements.email && !f.elements.email.checkValidity()) bad = L("電子郵件格式不正確", "That email doesn't look right");
      if (bad) { err.textContent = bad; return; }
      err.textContent = ""; f.classList.add("sent"); done(v);
    });
    log.appendChild(f); scroll();
    var first = f.querySelector("input,select,textarea"); if (first && matchMedia("(min-width: 721px)").matches) first.focus({ preventScroll: true });
  }
  function links(items) {
    var box = document.createElement("div"); box.className = "mtc-links";
    items.forEach(function (x) {
      var el;
      if (x.href) { el = document.createElement("a"); el.href = x.href; }
      else { el = document.createElement("button"); el.type = "button"; }
      el.textContent = x.label; if (x.hot) el.className = "hot";
      if (x.copy) el.addEventListener("click", function () { var done = function () { el.textContent = L("已複製 ✓", "Copied ✓"); }; if (navigator.clipboard) navigator.clipboard.writeText(x.copy).then(done, done); else done(); });
      if (x.fill) el.addEventListener("click", function () { fillSiteForm(x.fill); });
      box.appendChild(el);
    });
    log.appendChild(box); scroll();
  }
  /* 把資料帶入目前版型的聯絡表單並捲過去 */
  function fillSiteForm(d) {
    var v = document.querySelector(".v:not([hidden])"); if (!v) return;
    var id = v.id + "-contact", sec = document.getElementById(id); if (!sec) return;
    var f = sec.querySelector("form");
    if (f) {
      var set = function (sel, val) { var el = f.querySelector(sel); if (el && val) el.value = val; };
      set('[name="company"]', d.company); set('[name="name"]', d.name); set('[name="email"]', d.email); set('[name="phone"]', d.phone); set('[name="message"]', d.msg);
    }
    hide();
    var a = document.createElement("a"); a.href = "#" + id; a.setAttribute("data-scroll", ""); a.style.display = "none"; v.appendChild(a); a.click(); a.remove();
  }

  /* ---------- 語音：用說的選擇選項；用語音互動時，小熊也用語音回覆 ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, listening = false, mic = $("mtc-mic");
  function speak(text) {
    if (!voiceReply || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, " "));
      u.lang = en() ? "en-US" : "zh-TW"; u.rate = en() ? 1 : 1.05; u.pitch = .9;
      var vs = speechSynthesis.getVoices().filter(function (x) { return x.lang.replace("_", "-").indexOf(u.lang) === 0; }); if (vs.length) u.voice = vs[0];
      u.onstart = function () { root.classList.add("speaking"); }; u.onend = u.onerror = function () { root.classList.remove("speaking"); };
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function stopListen() { listening = false; mic.classList.remove("listening"); mic.setAttribute("aria-pressed", "false"); $("mtc-note").textContent = t("note"); }
  function shutUp() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} root.classList.remove("speaking"); if (rec && listening) { try { rec.abort(); } catch (e) {} stopListen(); } }
  mic.addEventListener("click", function () {
    if (!SR) { bubble("bot", t("noMic")); return; }
    if (listening) { try { rec.stop(); } catch (e) {} return; }
    if (busy) return;
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    rec = new SR(); rec.lang = en() ? "en-US" : "zh-TW"; rec.interimResults = true; rec.continuous = false;
    var said = "";
    rec.onstart = function () { listening = true; mic.classList.add("listening"); mic.setAttribute("aria-pressed", "true"); $("mtc-note").textContent = t("listening"); };
    rec.onresult = function (ev) { said = ""; for (var i = 0; i < ev.results.length; i++) said += ev.results[i][0].transcript; $("mtc-note").textContent = "🎙 " + said; };
    rec.onerror = function (ev) { stopListen(); if (ev.error === "not-allowed" || ev.error === "service-not-allowed") bubble("bot", t("denied")); };
    rec.onend = function () {
      stopListen(); said = said.trim(); if (!said) return;
      voiceReply = true;
      var hit = null; curOpts.forEach(function (c) { if (!hit && c.o.k && c.o.k.test(said)) hit = c; });
      if (hit) pick(hit.box, hit.o); else { bubble("me", said); say(t("noMatch")); }
    };
    try { rec.start(); } catch (e) { stopListen(); }
  });

  /* ---------- 通話外觀：來電、接通、縮小、掛斷 ---------- */
  var timer = 0, t0 = 0, started = false;
  function renderStatic() {
    $("mtc-cname").textContent = t("name"); $("mtc-cname").title = t("name"); $("mtc-cstat").textContent = t("calling");
    $("mtc-name").textContent = t("name"); if (!t0) $("mtc-timer").textContent = t("role") + " · 00:00"; $("mtc-live").textContent = t("live");
    call.setAttribute("aria-label", t("accept")); $("mtc-min").setAttribute("aria-label", t("min")); fab.setAttribute("aria-label", t("reopen"));
    $("mtc-end").setAttribute("aria-label", t("end")); mic.setAttribute("aria-label", t("mic")); $("mtc-hide").setAttribute("aria-label", t("hide")); $("mtc-top-min").setAttribute("aria-label", t("hide"));
    $("mtc-note").textContent = t("note"); $("mtc-restart").textContent = t("restart");
  }
  function tick() { var s = Math.floor((Date.now() - t0) / 1000), txt = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2); $("mtc-timer").textContent = t("role") + " · " + txt; $("mtc-pill").textContent = txt; }
  function answer() {
    if (root.classList.contains("open") || root.classList.contains("connecting")) return;
    var go = function () {
      root.classList.remove("connecting"); root.classList.add("open", "incall"); root.classList.remove("mini");
      if (!t0) t0 = Date.now(); tick(); clearInterval(timer); timer = setInterval(tick, 1000);
      if (!started) { started = true; start(); }
    };
    if (root.classList.contains("mini") || reduce) { go(); return; }
    root.classList.add("connecting"); setTimeout(go, 1300);
  }
  function hide() { shutUp(); root.classList.remove("open"); root.classList.add("mini"); fab.focus({ preventScroll: true }); }
  function end() { shutUp(); root.classList.remove("open", "incall"); root.classList.add("mini"); clearInterval(timer); t0 = 0; started = false; voiceReply = false; log.innerHTML = ""; fab.focus({ preventScroll: true }); }
  $("mtc-restart").addEventListener("click", function () { if (!busy) { shutUp(); start(); } });

  /* 來電進場：頁面載入後約 2.5 秒，以全像投影效果彈出 */
  function ringIn() { root.classList.remove("pre"); if (reduce || root.classList.contains("mini")) return; root.classList.add("ringin"); setTimeout(function () { root.classList.remove("ringin"); }, 1600); }
  if (document.readyState === "complete") setTimeout(ringIn, 2500); else addEventListener("load", function () { setTimeout(ringIn, 2500); });
  /* 不定時震動：每隔 4～10 秒隨機震一下；通話視窗打開、拖曳中、分頁在背景時不震 */
  (function buzzLoop() {
    setTimeout(function () {
      if (!reduce && !document.hidden && !root.classList.contains("pre") && !root.classList.contains("ringin") && !root.classList.contains("open") && !root.classList.contains("dragging") && !root.classList.contains("connecting")) {
        root.classList.remove("buzz"); void root.offsetWidth; root.classList.add("buzz");
        setTimeout(function () { root.classList.remove("buzz"); }, 750);
      }
      buzzLoop();
    }, 4000 + Math.random() * 6000);
  })();
  /* 縮小頭像拖曳：移動超過 6px 才算拖曳，否則視為點擊打開；放開時吸附到最近的左右邊緣 */
  var pos = null, drag = null, justDragged = false;
  try { pos = JSON.parse(localStorage.getItem("mtc-pos") || "null"); } catch (e) {}
  function applyPos() {
    if (!root.classList.contains("mini") || root.classList.contains("open") || !pos) { root.style.left = root.style.top = root.style.right = root.style.bottom = ""; return; }
    var w = fab.offsetWidth || 58, h = fab.offsetHeight || 58;
    var x = Math.min(Math.max(8, pos.x), innerWidth - w - 8), y = Math.min(Math.max(8, pos.y), innerHeight - h - 16);
    if (!root.classList.contains("dragging")) pos.y = y;
    root.style.left = x + "px"; root.style.top = y + "px"; root.style.right = "auto"; root.style.bottom = "auto";
  }
  new MutationObserver(applyPos).observe(root, { attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", applyPos);
  fab.addEventListener("pointerdown", function (e) {
    if (!root.classList.contains("mini") || root.classList.contains("open") || e.button > 0) return;
    var r = fab.getBoundingClientRect(); drag = { sx: e.clientX, sy: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, on: false, id: e.pointerId };
  });
  addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return; drag.on = true; root.classList.add("dragging"); try { fab.setPointerCapture(e.pointerId); } catch (er) {} }
    pos = { x: e.clientX - drag.ox, y: e.clientY - drag.oy }; applyPos(); e.preventDefault();
  }, { passive: false });
  function dropFab(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var was = drag.on; drag = null; if (!was) return;
    root.classList.remove("dragging");
    var w = fab.offsetWidth; pos.x = pos.x + w / 2 < innerWidth / 2 ? 12 : innerWidth - w - 12; applyPos();
    try { localStorage.setItem("mtc-pos", JSON.stringify(pos)); } catch (er) {}
    justDragged = true; setTimeout(function () { justDragged = false; }, 0);
  }
  addEventListener("pointerup", dropFab); addEventListener("pointercancel", dropFab);
  call.addEventListener("click", function (e) { if (e.target.closest(".mtc-min")) return; answer(); });
  call.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); answer(); } });
  $("mtc-min").addEventListener("click", function (e) { e.stopPropagation(); root.classList.add("mini"); });
  fab.addEventListener("click", function () { if (justDragged) return; answer(); });
  $("mtc-end").addEventListener("click", end);
  $("mtc-hide").addEventListener("click", hide);
  $("mtc-top-min").addEventListener("click", hide);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("open")) hide(); });
  new MutationObserver(renderStatic).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  renderStatic();
})();

(function () {
  var button = document.querySelector('[data-top-btn]'), chat = document.getElementById('mt-chat');
  if (!button || !chat) return;
  function position() {
    button.classList.toggle('show', window.scrollY > 480);
    button.setAttribute('href', '#vd-top');
    button.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : '回到頂端');
    button.style.bottom = '';
    // Stay in the right corner; lift above the support widget or its panel when they overlap.
    var target = chat.classList.contains('open') ? document.getElementById('mtc-panel') : chat;
    var a = button.getBoundingClientRect(), b = target.getBoundingClientRect(), gap = 16;
    function overlaps(rect) { return rect.right + gap > b.left && rect.left - gap < b.right && rect.bottom + gap > b.top && rect.top - gap < b.bottom; }
    if (overlaps(a)) {
        button.style.bottom = Math.min(window.innerHeight - a.height - 8, Math.max(16, window.innerHeight - b.top + gap)) + 'px';
    }
  }
  window.addEventListener('scroll', position, { passive: true });
  window.addEventListener('resize', position);
  new MutationObserver(position).observe(chat, { attributes: true, attributeFilter: ['class', 'style'] });
  var sizeObserver = new ResizeObserver(position);
  sizeObserver.observe(chat); sizeObserver.observe(document.getElementById('mtc-panel'));
  document.getElementById('mtc-panel').addEventListener('transitionend', position);
  document.getElementById('mtc-panel').addEventListener('animationend', position);
  new MutationObserver(position).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  position();
})();

(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-vision-carousel]').forEach(function (box) {
    var slides = box.querySelectorAll('[data-vision-slide]');
    var current = 0, paused = reduced.matches, hovered = false, focused = false, visible = false, cycle;
    function schedule() {
      if (!cycle) return;
      if (!paused && !hovered && !focused && visible && !document.hidden) cycle.play(); else cycle.pause();
    }
    function show(index) {
      if (cycle) cycle.cancel();
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.hidden = i !== current; });
      cycle = new Animation(new KeyframeEffect(null, [], { duration: 6000 }), document.timeline);
      cycle.pause(); cycle.onfinish = function () { show(current + 1); };
      schedule();
    }
    box.querySelector('[data-vision-prev]').addEventListener('click', function () { show(current - 1); });
    box.querySelector('[data-vision-next]').addEventListener('click', function () { show(current + 1); });
    box.addEventListener('mouseenter', function () { hovered = true; schedule(); });
    box.addEventListener('mouseleave', function () { hovered = false; schedule(); });
    box.addEventListener('focusin', function () { focused = true; schedule(); });
    box.addEventListener('focusout', function () { requestAnimationFrame(function () { focused = box.contains(document.activeElement); schedule(); }); });
    document.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; schedule(); }, { threshold: .2 }).observe(box); else visible = true;
    reduced.addEventListener('change', function () { paused = reduced.matches; schedule(); });
    show(0);
  });
})();
