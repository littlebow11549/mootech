// Short sounds only. The bank downloads after the first gesture, so it never competes with the page.
export function createAudio(cfg, store, { onPlay = null } = {}) {
  const KEY = 'meow-palm:sound', bank = {}, turn = {}, lastAt = {}, live = new Set(); let ctx = null, out = null, on = store.getItem(KEY) !== '0', loading = null;
  async function load() {
    const files = [...new Set(Object.values(cfg.sounds).flatMap(s => s.files))];
    await Promise.all(files.map(async f => { try { const r = await fetch(cfg.soundPath + f); if (r.ok) bank[f] = await ctx.decodeAudioData(await r.arrayBuffer()); } catch (e) { /* a missing sound stays silent */ } }));
  }
  return {
    get on() { return on; }, get ready() { return loading; }, get context() { return ctx; }, get loaded() { return Object.keys(bank).length; },
    // Browsers allow sound only from a gesture; call this from pointer and key handlers.
    unlock() {
      if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ctx = new C(); } catch (e) { return; } out = ctx.createGain(); out.gain.value = on ? cfg.volume : 0; out.connect(ctx.destination); loading = load(); }
      if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
    },
    set(v) { on = !!v; try { store.setItem(KEY, on ? '1' : '0'); } catch (e) { /* session only */ } if (out) out.gain.setTargetAtTime(on ? cfg.volume : 0, ctx.currentTime, 0.015); },
    play(name, { gain = 1, rate = 1, delay = 0 } = {}) {
      const s = cfg.sounds[name]; if (!s) return; const n = turn[name] = ((turn[name] ?? -1) + 1) % s.files.length, file = s.files[n], level = s.gain * gain;
      if (onPlay) onPlay({ name, file, gain: level, rate, delay });
      if (!ctx || !on || ctx.state !== 'running' || !bank[file]) return;
      // Many crates can break in one frame; copies closer than 25 ms only add loudness.
      const at = ctx.currentTime + delay; if (at - (lastAt[name] ?? -1) < 0.025) return; lastAt[name] = at;
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bank[file]; src.playbackRate.value = rate; g.gain.value = level; src.connect(g).connect(out); live.add(src); src.onended = () => live.delete(src); src.start(at);
    },
    stopAll() { for (const s of live) try { s.stop(); } catch (e) { /* already ended */ } live.clear(); }
  };
}
