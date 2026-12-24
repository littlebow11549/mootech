// Sound layer for the prototype. Listens to app.js state through the DOM (data-state, dialog classes,
// progress value) so app.js stays untouched. Web Audio is unlocked on the first pointer/key gesture.
(() => {
  const base = "assets/sounds/cms_system_";
  const files = {
    press: "SFX026_psw-press", powerUp: "SFX027_psw-power-up", connected: "SFX028_psw-connected",
    powerDown: "SFX029_psw-power-down", open: "SFX030_psw-dialog-open", close: "SFX031_psw-dialog-close",
    tick: "SFX032_psw-update-tick", complete: "SFX033_psw-update-complete"
  };
  const gain = { press: .7, powerUp: .55, connected: .6, powerDown: .5, open: .45, close: .4, tick: .25, complete: .6 };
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

  const device = document.querySelector("#device"), panel = document.querySelector("#information"),
    progress = document.querySelector("#updateProgress");
  document.addEventListener("click", e => {
    const b = e.target.closest("#power, #updateNow, #close");
    if (b && !b.disabled && b.getAttribute("aria-disabled") !== "true") play("press");
  }, true);
  let prev = device.dataset.state;
  new MutationObserver(() => {
    const s = device.dataset.state; if (s === prev) return;
    if (s === "connecting") play("powerUp"); else if (s === "on") play("connected");
    else if (s === "off" && prev === "on") play("powerDown");
    prev = s;
  }).observe(device, { attributes: true, attributeFilter: ["data-state"] });
  let vis = false, done = false;
  new MutationObserver(() => {
    const c = panel.classList;
    if (c.contains("is-visible") && !vis) { vis = true; done = false; play("open"); }
    if (c.contains("is-complete") && vis && !done) { done = true; play("complete"); }
    if (c.contains("is-closing") && vis) { vis = false; if (!done) play("close"); }
  }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  let step = 0;
  new MutationObserver(() => {
    const v = +progress.getAttribute("aria-valuenow"), n = Math.floor(v / 10);
    if (v === 0) { step = 0; return; }
    if (n > step && v < 100) { step = n; play("tick"); }
  }).observe(progress, { attributes: true, attributeFilter: ["aria-valuenow"] });
})();
