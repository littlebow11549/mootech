// Visual prototype: no files are installed and no network connection is changed.
(() => {
  const $ = id => document.getElementById(id);
  const app = $("app"), title = $("title"), detail = $("detail"), timer = $("timer"), ip = $("ip"), ipLabel = $("ipLabel"), action = $("action"), label = $("label"), fill = $("fill");
  // Same integration point as ../power-switch-ui: define window.connectVPN returning a promise; false or a rejection means failure. Without it the connection always succeeds.
  const connectVPN = () => new Promise(done => done(typeof window.connectVPN === "function" ? window.connectVPN() : true)).then(ok => ok !== false, () => false);
  // Define window.getIP(connected) returning the address, or a promise of it, to show the real one. These samples are reserved for documentation (RFC 5737) and belong to nobody.
  const getIP = connected => new Promise(done => done(typeof window.getIP === "function" ? window.getIP(connected) : connected ? "198.51.100.17" : "203.0.113.24")).then(v => v || "Unavailable", () => "Unavailable");
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const views = {
    off: ["Not connected", "Tap Connect to start the VPN.", "Connect"],
    updating: ["Updating…", "Please keep this screen open.", "0%"],
    connecting: ["Connecting…", "This only takes a moment.", "Connecting…"],
    on: ["Connected", "", "Disconnect"],
    failed: ["Connection failed", "Check your network, then try again.", "Try again"]
  };
  const UPDATE_MS = 4000, CONNECT_MS = 1400;
  let state = "off", updated = false, since = 0, ipFor = null;

  function tick() {
    if (state !== "on") return;
    const s = Math.floor((Date.now() - since) / 1000);
    timer.textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, "0")).join(":");
  }
  async function showIP(connected) {
    if (ipFor === connected) return;
    ipFor = connected;
    ipLabel.textContent = connected ? "VPN IP" : "Your IP"; ip.textContent = "…";
    const value = await getIP(connected);
    if (ipFor === connected) ip.textContent = value; // a slow answer must not overwrite a newer state
  }
  function show(next) {
    state = app.dataset.state = next;
    const [heading, text, button] = views[next];
    title.textContent = heading; detail.textContent = text; label.textContent = button;
    detail.hidden = !text; timer.hidden = next !== "on"; fill.style.width = "0";
    // aria-disabled instead of disabled keeps keyboard focus on the button while it works.
    action.setAttribute("aria-disabled", String(next === "updating" || next === "connecting"));
    if (next === "on") { since = Date.now(); tick(); }
    showIP(next === "on");
  }
  function update() {
    show("updating"); app.dataset.updated = ""; // hidden by CSS but still laid out, so nothing below it moves
    return new Promise(done => {
      const start = performance.now();
      const step = now => {
        const p = Math.min(1, Math.max(0, now - start) / UPDATE_MS);
        fill.style.width = p * 100 + "%"; label.textContent = Math.floor(p * 100) + "%";
        if (p < 1) requestAnimationFrame(step); else { updated = true; setTimeout(done, 350); }
      };
      requestAnimationFrame(step);
    });
  }
  async function connect() {
    show("connecting");
    const [ok] = await Promise.all([connectVPN(), wait(CONNECT_MS)]);
    show(ok ? "on" : "failed");
  }
  action.addEventListener("click", async () => {
    if (state === "updating" || state === "connecting") return;
    if (state === "on") { show("off"); return; }
    // Connect before the required update runs the update first, then carries on connecting.
    if (!updated) await update();
    connect();
  });
  $("update").addEventListener("click", async () => {
    if (state !== "off") return;
    action.focus({ preventScroll: true });
    await update(); show("off");
  });
  showIP(false);
  setInterval(tick, 250);
  document.addEventListener("visibilitychange", tick);
})();
