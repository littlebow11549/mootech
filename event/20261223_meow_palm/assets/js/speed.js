// Speed lines behind the cat of the home picture. They are blended into a copy of the picture on a canvas, because phones drop
// a CSS blend mode on an animated layer and would show the lines as white patches. overlay keeps the blue behind them; a little
// screen gives them their light. The mask keeps them off the cat, the paw and the crate.
const FRAMES = 13, SECONDS = 1.08;
export function createSpeed(canvas, { picture, lines, mask, active, calm }) {
  const ctx = canvas.getContext('2d'), film = document.createElement('canvas'), f = film.getContext('2d'); let W = 0, H = 0, at = -1;
  const cover = (c, img, w = img.naturalWidth, h = img.naturalHeight, y = 0) => { const k = Math.max(W / w, H / h); c.drawImage(img, 0, y, w, h, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k); };
  function fit() {
    const k = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * k), h = Math.round(canvas.clientHeight * k); if (!w || !h) return false;
    if (w !== W || h !== H) { W = canvas.width = film.width = w; H = canvas.height = film.height = h; at = -1; } return true;
  }
  function paint(i) {
    if (!fit() || i === at) return; at = i; const h = lines.naturalHeight / FRAMES;
    f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, W, H); cover(f, lines, lines.naturalWidth, h, i * h); f.globalCompositeOperation = 'destination-in'; cover(f, mask);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; cover(ctx, picture);
    ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(film, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.34; ctx.drawImage(film, 0, 0);
  }
  function loop(now) { requestAnimationFrame(loop); if (active()) paint(calm() ? 0 : Math.floor(now / 1000 / SECONDS * FRAMES) % FRAMES); }
  requestAnimationFrame(loop);
}
