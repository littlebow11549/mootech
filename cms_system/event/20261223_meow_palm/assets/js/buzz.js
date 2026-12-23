// A mouse was hit: the phone buzzes and the picture jolts.
// iPhones have no vibration call for web pages; a switch control that changes gives a tick there, on the systems that allow it.
let tick = null;
function pulse(pattern) {
  try {
    if (typeof navigator.vibrate === 'function') { navigator.vibrate(pattern); return 'vibrate'; }
    if (!matchMedia('(pointer: coarse)').matches) return null;
    if (!tick) { tick = document.createElement('label'); tick.style.display = 'none'; tick.setAttribute('aria-hidden', 'true'); const box = document.createElement('input'); box.type = 'checkbox'; box.setAttribute('switch', ''); tick.append(box); document.head.append(tick); }
    let at = 0; pattern.forEach((ms, i) => { if (i % 2 === 0) setTimeout(() => tick.click(), at); at += ms; });
    return 'switch';
  } catch (e) { return null; /* a phone that refuses still shows the jolt */ }
}
export function createBuzz(cfg, parts, calm) {
  let runs = [];
  return () => {
    const how = pulse(cfg.pattern); if (calm()) return how; const p = cfg.px;
    for (const r of runs) r.cancel();
    runs = [...parts()].map(el => el.animate([[0, 0], [-1, .5], [1, -.6], [-.8, -.4], [.7, .5], [-.4, .2], [.2, -.1], [0, 0]].map(([x, y]) => ({ transform: `translate(${x * p}px,${y * p}px)` })), { duration: cfg.ms, easing: 'linear' }));
    return how;
  };
}
