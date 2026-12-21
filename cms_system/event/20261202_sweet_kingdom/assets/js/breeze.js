// Two waves of sugar dust, painted together at 12 fps.
(function () {
  const scene = document.getElementById('scene');
  const loading = document.getElementById('loading');
  const reveal = document.getElementById('reveal');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const air = document.createElement('canvas');
  air.className = 'candy-breeze';
  air.setAttribute('aria-hidden', 'true');
  scene.appendChild(air);
  const ctx = air.getContext('2d');
  if (!ctx) return;

  function glow(color, star) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 32;
    const brush = tile.getContext('2d');
    const halo = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
    halo.addColorStop(0, '#fffdf1');
    halo.addColorStop(.14, '#fff4b6');
    halo.addColorStop(.32, color);
    halo.addColorStop(.64, color + '66');
    halo.addColorStop(1, color + '00');
    brush.fillStyle = halo;
    brush.fillRect(0, 0, 32, 32);
    if (star) {
      brush.fillStyle = '#fff9e7';
      brush.beginPath();
      brush.moveTo(16, 0);
      for (const [x, y] of [[18,13],[28,16],[18,19],[16,32],[14,19],[4,16],[14,13]]) brush.lineTo(x, y);
      brush.fill();
    }
    return tile;
  }
  const sprites = [glow('#ffae26', false), glow('#ffcd59', false), glow('#ffad21', true)];
  const dust = Array.from({length:640}, (_, i) => {
    const upper = i < 360;
    const star = i % 31 === 0;
    return {
      start:(upper ? 180 : 4200) + Math.random() * 880,
      duration:2450 + Math.random() * 750,
      height:(upper ? .28 : .74) + (Math.random() - .5) * .46,
      phase:Math.random() * Math.PI * 2,
      star,
      size:star ? 13 + Math.random() * 6 : 1.8 + Math.random() ** 2 * 5,
      alpha:star ? 1 : .45 + Math.random() * .5,
      sprite:sprites[star ? 2 : i % 2]
    };
  });
  let width = 0, height = 0, inView = false, timer = null, frame = 0;
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const time = frame * 1000 / 12;
    frame = (frame + 1) % 96;
    for (const p of dust) {
      const t = ((time - p.start + 8000) % 8000) / p.duration;
      if (t >= 1) continue;
      const x = (-.04 + 1.08 * t) * width;
      const y = (p.height - t * .13 + Math.sin(t * Math.PI * 2 + p.phase) * .046) * height;
      const shimmer = (.5 + .5 * Math.sin(12 * t + p.phase)) ** 2;
      const size = p.star ? p.size * (.65 + .55 * shimmer) : p.size;
      ctx.globalAlpha = p.alpha * (.6 + .4 * shimmer) * Math.min(1, t * 7, (1 - t) * 7);
      ctx.drawImage(p.sprite, x - size / 2, y - size / 2, size, size);
    }
  }
  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    air.width = Math.round(width * scale);
    air.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }).observe(scene);
  function update() {
    const active = inView && !document.hidden && !reduced.matches && loading.hidden && reveal.hidden;
    air.hidden = !active;
    if (active && timer === null) timer = setInterval(draw, 1000 / 12);
    if (!active && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }).observe(scene);
  const observer = new MutationObserver(update);
  [loading, reveal].forEach(el => observer.observe(el, {attributes:true, attributeFilter:['hidden']}));
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
