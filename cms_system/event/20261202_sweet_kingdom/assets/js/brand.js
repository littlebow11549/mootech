/* Native 24-frame WebP; poster remains essential and reduced-motion fallback. */
(function () {
  var cfg = window.EVENT_CONFIG, overlay = document.getElementById('loading');
  var art = overlay && overlay.querySelector('.ev-loading-art'), image = art && art.querySelector('img');
  if (!image || !cfg.images.loadingAnimation) return;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var loaded = false, active = false;
  for (var i = 0; i < 8; i++) {
    var heart = document.createElement('span'); heart.className = 'candy-loading-heart';
    heart.textContent = '♥'; heart.style.setProperty('--heart-index', i); art.appendChild(heart);
  }
  function update() {
    var show = !overlay.hidden && !document.hidden && !reduced.matches;
    art.classList.toggle('is-hug-playing', show);
    if (show !== active || (show && loaded && !image.src.includes('IMG034'))) {
      active = show; image.src = show && loaded ? cfg.images.loadingAnimation : cfg.images.loadingEmblem;
    }
  }
  var animation = new Image(); animation.decoding = 'async'; animation.fetchPriority = 'low';
  animation.onload = function () { loaded = true; update(); };
  if (!reduced.matches) animation.src = cfg.images.loadingAnimation;
  new MutationObserver(update).observe(overlay, {attributes:true, attributeFilter:['hidden']});
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', function () { if (!loaded && !reduced.matches) animation.src = cfg.images.loadingAnimation; update(); });
  document.addEventListener('ev:locale', function () { document.title = 'Sweet Kingdom Drop — Rainbow Festival'; requestAnimationFrame(update); });
  update();
})();
