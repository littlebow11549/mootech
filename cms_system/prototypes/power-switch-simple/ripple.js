// Water ripple for the connected state: hairlines leave the shield quickly, slow down as they spread and thin out to nothing. No blur or glow.
(() => {
  const app = document.getElementById("app"), canvas = document.getElementById("ripple"), g = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const SIZE = 400, C = SIZE / 2, CRESTS = 6, LIFE = 10500, SWELL = 5250, FROM = 34, TO = 196, FADE_OUT = 650;
  const scale = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
  canvas.width = canvas.height = SIZE * scale;
  // Narrow opposite highlights turn slowly around the rings, so each line reads as a lit crest instead of a flat circle.
  const rgb = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);
  let wave, crest;
  const paint = () => { wave = rgb("--wave"); crest = rgb("--crest"); };
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const sheen = angle => {
    if (!g.createConicGradient) return `rgb(${wave})`;
    const s = g.createConicGradient(angle, C, C);
    for (let i = 0; i <= 24; i++) {
      const lit = Math.pow(.5 + .5 * Math.cos(i / 24 * Math.PI * 4), 3);
const tone = wave.map((v, k) => Math.round(v + (crest[k] - v) * lit));
      s.addColorStop(i / 24, `rgba(${tone},${(.34 + .66 * lit).toFixed(3)})`);
    }
    return s;
  };
  function draw(ms) {
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, SIZE, SIZE);
    g.strokeStyle = sheen(-2.2 + ms / 9000);
    // A swell of light runs outward faster than the lines and lifts each one as it passes.
    const swell = -.15 + 1.45 * ((ms / SWELL) % 1);
    // Every other line is a finer secondary crest between two main ones.
    for (let i = 0; i < CRESTS * 2; i++) {
      const u = (ms / LIFE + i / (CRESTS * 2)) % 1, minor = i % 2;
      const birth = Math.min(1, u / .14), lift = Math.exp(-Math.pow((u - swell) / .13, 2));
      g.globalAlpha = birth * birth * (3 - 2 * birth) * Math.pow(1 - u, 1.2) * (minor ? .2 + .35 * lift : .62 + .38 * lift);
      g.lineWidth = minor ? .6 : 1.5 - .8 * u + .35 * lift;
      g.beginPath();
      g.arc(C, C, FROM + (TO - FROM) * (1 - Math.pow(1 - u, 1.55)), 0, Math.PI * 2);
      g.stroke();
    }
  }
  let frame = 0, start = 0, stop = 0;
  const loop = now => { start = start || now; draw(now - start); frame = requestAnimationFrame(loop); };
  function sync() {
    const on = app.dataset.state === "on" && !calm.matches;
    app.classList.toggle("is-rippling", on);
    clearTimeout(stop);
    if (on && !frame) { start = 0; frame = requestAnimationFrame(loop); }
    // Keep moving until the fade-out has finished, then stop drawing.
    if (!on && frame) stop = setTimeout(() => { cancelAnimationFrame(frame); frame = 0; }, FADE_OUT);
  }
  new MutationObserver(sync).observe(app, { attributes: true, attributeFilter: ["data-state"] });
  calm.addEventListener("change", sync);
})();
