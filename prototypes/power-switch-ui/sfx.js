// Sound layer for the prototype. Listens to app.js state through the DOM (data-state and dialog classes) so app.js carries no sound code. Web Audio is unlocked on the first pointer/key gesture.
(() => {
  const base = "assets/sounds/cms_system_";
  const files = {
    press: "SFX026_psw-press", charge: "SFX043_psw-power-charge",
    powerDown: "SFX029_psw-power-down", open: "SFX042_psw-dialog-open", close: "SFX031_psw-dialog-close"
  };
  const gain = { press: .7, charge: .8, powerDown: .5, open: .85, close: .4 };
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
  ["pointerdown", "keydown"].forEach(t => addEventListener(t, unlock, { capture: true, passive: true }));

  const device = document.querySelector("#device"), panel = document.querySelector("#information");
  // The power press waits one task: when it starts the power-on or opens the dialog, that sound replaces the click.
  let booted = false;
  document.addEventListener("click", e => {
    const b = e.target.closest("#power, #updateNow, #close");
    if (!b || b.disabled || b.getAttribute("aria-disabled") === "true") return;
    if (b.id !== "power") { play("press"); return; }
    booted = false; setTimeout(() => { if (!booted && panel.hidden) play("press"); }, 0);
  }, true);
  const video = document.querySelector("#bootVideo");
  let leaveTimer = null;
  function hideVideo(now) {
    clearTimeout(leaveTimer);
    video.classList.remove("is-playing");
    if (now) { video.classList.remove("is-leaving"); video.pause(); return; }
    video.classList.add("is-leaving");
    leaveTimer = setTimeout(() => { video.classList.remove("is-leaving"); video.pause(); }, 240);
  }
  video.addEventListener("ended", () => hideVideo(false));
  function playVideo() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearTimeout(leaveTimer); video.classList.remove("is-leaving");
    try { video.currentTime = 0; } catch (e) {}
    const p = video.play(); if (p && p.catch) p.catch(() => {});
    video.classList.add("is-playing");
  }
  let prev = device.dataset.state;
  new MutationObserver(() => {
    const s = device.dataset.state; if (s === prev) return;
    if (s === "connecting") { booted = true; play("charge"); playVideo(); }
    else if (s === "off" && prev === "on") { hideVideo(true); play("powerDown"); }
    prev = s;
  }).observe(device, { attributes: true, attributeFilter: ["data-state"] });
  let vis = false, done = false;
  new MutationObserver(() => {
    const c = panel.classList;
    if (c.contains("is-visible") && !vis) { vis = true; done = false; booted = true; play("open"); }
    if (c.contains("is-complete") && vis) done = true;
    if (c.contains("is-closing") && vis) { vis = false; if (!done) play("close"); }
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
})();
