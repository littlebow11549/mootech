// Sound layer for the prototype. Listens to app.js state through the DOM (data-state and dialog classes) so app.js carries no sound code. Web Audio is unlocked on the first pointer/key gesture.
(() => {
  const base = "assets/sounds/cms_system_";
  const files = {
    on: "SFX052_psw-power-on", off: "SFX053_psw-power-off", loading: "SFX046_psw-loading-loop", open: "SFX042_psw-dialog-open", failed: "SFX054_psw-connect-failed"
  };
  const gain = { on: .9, off: .9, loading: .7, open: .85, failed: .9 };
  let ctx = null, master = null; const buffers = {};
  // Downloaded up front: the first gesture is the Update button, whose sound has to follow at once.
  const bytes = Object.entries(files).map(([k, f]) => [k, fetch(base + f + ".mp3").then(r => r.arrayBuffer())]);
  bytes.forEach(([, b]) => b.catch(() => {}));
  function unlock() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
    bytes.forEach(([k, b]) => b.then(d => ctx.decodeAudioData(d)).then(buf => {
      buffers[k] = buf; if (k === "loading" && !loop && panel.classList.contains("is-updating")) startLoop(k);
    }).catch(() => {}));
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
  ["pointerdown", "click", "keydown"].forEach(t => addEventListener(t, unlock, { capture: true, passive: true }));

  const device = document.querySelector("#device"), panel = document.querySelector("#information");
  // Layer order: poster, off clip, on clip, failure clip, off loop, connected loop. The off clip stays painted underneath the on clip, resting on its first (lit) frame, so powering off only has to uncover it. Browsers can skip a paint while a covered video is uncovered, so .is-lit-under swaps the still below both clips to the lit frame for that moment.
  const onV = document.querySelector("#bootVideo"), offV = document.querySelector("#offVideo"), failV = document.querySelector("#failVideo"), loopV = document.querySelector("#loopVideo"), idleV = document.querySelector("#idleVideo");
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const afterPaint = cb => requestAnimationFrame(() => requestAnimationFrame(cb));
  function firstFrame(v, cb) {
    let fired = false; const go = () => { if (!fired) { fired = true; cb(); } };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(go); else v.addEventListener("playing", go, { once: true });
  }
  function rewind(v) { v.pause(); try { v.currentTime = 0; } catch (e) {} }
  function start(v) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  let turn = 0;
  // Two loops: the connected one opens and closes on the on clip's last frame, the off one on the idle frame, so each starts without a fade. Leaving can happen at any point of the cycle, so its light fades while the next clip already runs below.
  function runLoop(v) {
    const id = turn; rewind(v);
    firstFrame(v, () => { if (id === turn) v.classList.add("is-shown"); });
    start(v);
  }
  function leaveLoop(v) {
    const id = turn; v.classList.remove("is-shown");
    setTimeout(() => { if (id === turn) rewind(v); }, 350);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) [idleV, loopV].forEach(v => { if (v.classList.contains("is-shown") && v.paused) start(v); }); });
  function powerOn() {
    if (reduced()) return; const id = ++turn;
    failV.classList.remove("is-shown");
    rewind(onV);
    onV.onended = () => { if (id === turn) runLoop(loopV); };
    firstFrame(onV, () => { if (id !== turn) return; onV.classList.add("is-shown"); leaveLoop(idleV); afterPaint(() => { if (id === turn) { rewind(offV); offV.classList.add("is-shown"); device.classList.add("is-lit-under"); } }); });
    start(onV);
  }
  function powerOff() {
    if (reduced()) return; const id = ++turn;
    offV.onended = () => { if (id === turn) runLoop(idleV); };
    leaveLoop(loopV); rewind(offV); offV.classList.add("is-shown");
    firstFrame(offV, () => afterPaint(() => { if (id !== turn) return; onV.classList.remove("is-shown"); setTimeout(() => { if (id === turn) { device.classList.remove("is-lit-under"); rewind(onV); } }, 250); }));
    start(offV);
  }
  // Plays over the resting lit frame of the on clip, which the failure clip starts from; the layers below are reset once it covers them.
  function powerFail() {
    const id = ++turn; play("failed"); leaveLoop(loopV); rewind(failV);
    firstFrame(failV, () => { if (id !== turn) return; failV.classList.add("is-shown"); setTimeout(() => {
      if (id !== turn) return; offV.classList.remove("is-shown"); rewind(onV); device.classList.remove("is-lit-under");
    }, 250); });
    start(failV);
  }
  // A failure reported mid-clip waits for the power-on clip to finish; a later one starts at once.
  new MutationObserver(() => {
    if (device.dataset.outcome !== "failed" || reduced()) return; const id = turn;
    if (onV.ended) powerFail(); else onV.onended = () => { if (id === turn) powerFail(); };
  }).observe(device, { attributes: true, attributeFilter: ["data-outcome"] });
  // Idle rests on the on clip's own first frame, so the first power-on involves no layer change.
  const prime = () => { if (device.dataset.state === "off" && !turn) onV.classList.add("is-shown"); };
  if (onV.readyState >= 2) prime(); else onV.addEventListener("loadeddata", prime, { once: true });
  let prev = device.dataset.state;
  new MutationObserver(() => {
    const s = device.dataset.state; if (s === prev) return;
    if (s === "connecting") { play("on"); powerOn(); }
    else if (s === "off" && prev === "on") { play("off"); powerOff(); }
    prev = s;
  }).observe(device, { attributes: true, attributeFilter: ["data-state"] });
  // The off loop first starts once the update is done. Playing it for an instant inside the Update tap lets browsers that block autoplay start it later.
  document.querySelector("#updateNow").addEventListener("click", () => {
    if (reduced()) return; const p = idleV.play(); if (p && p.then) p.then(() => { if (!idleV.classList.contains("is-shown")) idleV.pause(); }, () => {});
  });
  let vis = panel.classList.contains("is-visible"), done = false;
  new MutationObserver(() => {
    const c = panel.classList;
    if (c.contains("is-visible") && !vis) { vis = true; done = false; play("open"); }
    if (c.contains("is-updating") && !loop) startLoop("loading");
    if (!c.contains("is-updating") && loop) stopLoop();
    if (c.contains("is-complete") && vis) done = true;
    if (c.contains("is-closing") && vis) { vis = false; if (done && !turn && !reduced()) runLoop(idleV); }
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
})();
