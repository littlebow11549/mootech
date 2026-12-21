(function () {
  'use strict';
  var canvas, context, poster, current, queued, started = 0, frame = -1, raf = 0, visible = true, loading = null;
  var pending = [];
  var previousTick = 0, resumeElapsed = 0;
  var cfg = window.EVENT_CONFIG.mascot;
  var columns = cfg.atlas.columns;
  var partFrames = columns * cfg.atlas.rows;
  var cache = new Map();
  var warmSrc = null, warmImages = null;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function clip(src) { return cfg.clips[src]; }
  function trim(keep) {
    cache.forEach(function (_, key) { if (cache.size > 2 && key !== keep && (!current || key !== current.src) && (!queued || key !== queued.src)) cache.delete(key); });
  }
  function imageFor(url, priority) {
    var image = new Image();
    image.decoding = 'async';
    image.fetchPriority = priority;
    image.src = url;
    return image;
  }
  function warm(src) {
    var network = navigator.connection || {};
    if (!src || src === warmSrc || cache.has(src) || stopped() ||
        network.saveData || /2g/.test(network.effectiveType || '')) return;
    // Keep at most one upcoming gesture. Reuse these image requests on entry.
    warmSrc = src;
    warmImages = clip(src).images.map(function (url) { return imageFor(url, 'low'); });
  }
  function load(src) {
    if (!cache.has(src)) {
      var images = warmSrc === src ? warmImages : [];
      if (src === warmSrc) { warmSrc = null; warmImages = null; }
      cache.set(src, Promise.all(clip(src).images.map(function (url, i) {
        var image = images[i];
        if (!image || (image.complete && !image.naturalWidth)) image = imageFor(url, 'auto');
        else image.fetchPriority = 'auto';
        return image.decode().then(function () { return image; });
      })).then(function (decoded) { trim(src); return decoded; }).catch(function (error) { cache.delete(src); throw error; }));
    }
    var pending = cache.get(src);
    cache.delete(src); cache.set(src, pending);
    return pending;
  }
  function activate() {
    current = queued;
    queued = null;
    frame = -1;
    resumeElapsed = 0;
    canvas.dataset.clip = current.src;
    poster.hidden = true;
    canvas.hidden = false;
    trim(current.src);
    current.enter();
    queueNextAtFinalLoop();
    prepareNext();
  }
  // Preload the following idle during the last loop. A draw can replace it at
  // any time and always takes the next shared neutral pose.
  function queueNextAtFinalLoop() {
    if (!stopped() && current.loopsLeft === 1 && current.onLastLoop) {
      var callback = current.onLastLoop;
      current.onLastLoop = null;
      callback();
    }
  }
  function prepareNext() {
    if (loading || queued || !pending.length) return;
    var next = pending.shift();
    loading = next;
    load(next.src).then(function (images) {
      next.images = images;
      if (!next.cancelled) {
        queued = next;
        if (!current || (stopped() && (reduced.matches || frame === current.frameCount - 1))) {
          activate();
          resume();
        }
      }
    }).catch(function () {
      next.enter();
      if (!current) { canvas.hidden = true; poster.hidden = false; }
    }).finally(function () {
      loading = null;
      prepareNext();
    });
  }
  function discardWaiting(predicate) {
    pending = pending.filter(function (item) {
      if (!predicate(item)) return true;
      item.enter();
      return false;
    });
    if (loading && predicate(loading)) { loading.cancelled = true; loading.enter(); }
    if (queued && predicate(queued)) { queued.enter(); queued = null; }
  }
  function stopped() { return document.hidden || !visible || reduced.matches; }
  function draw(i) {
    var tileWidth = current.tileWidth, tileHeight = current.tileHeight;
    if ((i === 0 || i === current.frameCount - 1) && poster.complete && poster.naturalWidth) context.drawImage(poster, 0, 0, canvas.width, canvas.height);
    else {
      var local = i % partFrames;
      context.drawImage(current.images[Math.floor(i / partFrames)], local % columns * tileWidth, Math.floor(local / columns) * tileHeight, tileWidth, tileHeight, 0, 0, canvas.width, canvas.height);
    }
    canvas.dataset.frame = String(i);
  }
  function tick(time) {
    raf = 0;
    if (!current) return;
    if (stopped()) {
      if (reduced.matches) {
        var pose = current.celebrationPoseFrame || 0;
        if (frame !== pose) { frame = pose; draw(frame); }
      }
      return;
    }
    if (!started) { started = time - resumeElapsed; resumeElapsed = 0; }
    // First-use texture uploads can delay a callback on phones. Give each new
    // drawing a turn on screen instead of jumping over part of the gesture.
    if (previousTick) {
      started += Math.max(0, time - previousTick - current.durationMs / current.frameCount);
    }
    previousTick = time;
    var elapsed = time - started;
    if (elapsed >= current.durationMs) {
      if (queued) {
        // A late animation callback can jump past the outgoing anchor. Paint it
        // before starting the next clock, even after a long main-thread stall.
        if (frame !== current.frameCount - 1) {
          frame = current.frameCount - 1;
          draw(frame);
          raf = requestAnimationFrame(tick);
          return;
        }
        activate();
        elapsed = 0;
        frame = -1;
      } else if (current.playOnce) {
        // Hold the shared anchor while the next atlas decodes.
        elapsed = current.durationMs;
      } else {
        elapsed %= current.durationMs;
        if (current.loopsLeft > 1) { current.loopsLeft--; queueNextAtFinalLoop(); }
      }
      started = time - elapsed;
    }
    var i = Math.min(current.frameCount - 1, Math.floor(elapsed * current.frameCount / current.durationMs));
    if (i !== frame) { draw(i); frame = i; }
    raf = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(raf);
    raf = 0;
    started = 0;
    previousTick = 0;
    if (current && frame >= 0 && !reduced.matches) {
      // Resume the displayed drawing after a scroll or tab switch.
      resumeElapsed = (Math.max(0, frame) + 0.5) * current.durationMs / current.frameCount;
    } else {
      resumeElapsed = 0;
      frame = -1;
      if (current) {
        frame = reduced.matches ? current.celebrationPoseFrame || 0 : 0;
        draw(frame);
      }
    }
    if (!stopped() && current) { queueNextAtFinalLoop(); raf = requestAnimationFrame(tick); }
  }
  window.ChristmasActor = {
    load: load,
    warm: warm,
    init: function () {
      canvas = document.getElementById('mascotCanvas'); context = canvas.getContext('2d');
      poster = document.getElementById('mascot');
      // Every tile covers the whole canvas. Copy its color and alpha together.
      context.globalCompositeOperation = 'copy';
      context.imageSmoothingQuality = 'high';
      new IntersectionObserver(function (entries) {
        var inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .3;
        if (visible !== inView) {
          visible = inView;
          resume();
        }
      }, { threshold: [0, .3] }).observe(canvas.parentElement);
      document.addEventListener('visibilitychange', resume);
      reduced.addEventListener('change', resume);
    },
    skipAnticipation: function () {
      discardWaiting(function (item) { return cfg.spinning.includes(item.src); });
      prepareNext();
    },
    request: function (src, loops, onLastLoop) {
      // Idle is replaceable. Each settled draw owns a full celebration, even
      // when Collect or the next draw arrives while the atlas is decoding.
      discardWaiting(function (item) { return cfg.idle.includes(item.src); });
      var spec = clip(src);
      return new Promise(function (entered) {
        pending.push({ src: src, frameCount: spec.frameCount, durationMs: spec.durationMs,
          tileWidth: spec.tileWidth || cfg.atlas.tileWidth, tileHeight: spec.tileHeight || cfg.atlas.tileHeight,
          playOnce: spec.playOnce, loopsLeft: loops, onLastLoop: onLastLoop,
          celebrationPoseFrame: spec.celebrationPoseFrame, enter: entered });
        prepareNext();
      });
    }
  };
})();
