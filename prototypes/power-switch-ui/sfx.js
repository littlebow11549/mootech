// Sound layer for the prototype. Listens to app.js state through the DOM (data-state and dialog classes) so app.js carries no sound code. Web Audio is unlocked on the first pointer/key gesture.
(() => {
  const base = "assets/sounds/cms_system_";
  const files = {
    on: "SFX052_psw-power-on", off: "SFX053_psw-power-off", loading: "SFX046_psw-loading-loop", open: "SFX042_psw-dialog-open"
  };
  const gain = { on: .9, off: .9, loading: .7, open: .85 };
  let ctx = null, master = null; const buffers = {};
  function unlock() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
    Object.entries(files).forEach(([k, f]) => fetch(base + f + ".mp3").then(r => r.arrayBuffer())
      .then(b => ctx.decodeAudioData(b)).then(buf => { buffers[k] = buf; }).catch(() => {}));
  }
  function play(k) {
    if (!ctx || !buffers[k]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buffers[k]; g.gain.value = gain[k]; s.connect(g).connect(master); s.start();
  }
  // Loading runs as a loop for the whole update and fades out at 100%.
  let loop = null;
  function startLoop(k) {
    stopLoop(); if (!ctx || !buffers[k]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buffers[k]; s.loop = true; g.gain.value = gain[k]; s.connect(g).connect(master); s.start();
    loop = { s, g };
  }
  function stopLoop() {
    if (!loop) return; const { s, g } = loop, t = ctx.currentTime; loop = null;
    g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .12); s.stop(t + .14);
  }
  ["pointerdown", "keydown"].forEach(t => addEventListener(t, unlock, { capture: true, passive: true }));

  const device = document.querySelector("#device"), panel = document.querySelector("#information");
  // Each clip only becomes visible once its first frame is on screen; the layer below already shows that same frame.
  const onV = document.querySelector("#bootVideo"), offV = document.querySelector("#offVideo");
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function firstFrame(v, cb) {
    let fired = false; const go = () => { if (!fired) { fired = true; cb(); } };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(go); else v.addEventListener("playing", go, { once: true });
  }
  function rewind(v) { v.pause(); try { v.currentTime = 0; } catch (e) {} }
  function run(v, under, showFirst) {
    if (reduced()) return;
    if (showFirst) v.classList.add("is-shown");
    firstFrame(v, () => { v.classList.add("is-shown"); if (under !== v) { under.classList.remove("is-shown"); rewind(under); } });
    const p = v.play(); if (p && p.catch) p.catch(() => {});
  }
  let prev = device.dataset.state;
  new MutationObserver(() => {
    const s = device.dataset.state; if (s === prev) return;
    if (s === "connecting") { play("on"); rewind(onV); run(onV, offV, false); }
    else if (s === "off" && prev === "on") { play("off"); rewind(offV); run(offV, onV, true); }
    prev = s;
  }).observe(device, { attributes: true, attributeFilter: ["data-state"] });
  let vis = false, done = false;
  new MutationObserver(() => {
    const c = panel.classList;
    if (c.contains("is-visible") && !vis) { vis = true; done = false; play("open"); }
    if (c.contains("is-updating") && !loop) startLoop("loading");
    if (!c.contains("is-updating") && loop) stopLoop();
    if (c.contains("is-complete") && vis) done = true;
    if (c.contains("is-closing") && vis) vis = false;
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
})();
