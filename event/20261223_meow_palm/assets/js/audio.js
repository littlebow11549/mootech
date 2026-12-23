// Short sounds only. The bank downloads after the first gesture, so it never competes with the page.
// The music shares the gesture, mute and pause of the sounds. Only the playing track stays decoded, and none is fetched while sound is off.
function createMusic(cfg, on){
  let requested='menu',current=null,loading=null,serial=0;
  async function select(key,ctx,out){
    requested=key;
    if(!ctx||!out||!on())return;
    if(key===loading)return;
    const token=++serial;
    if(current?.key===key){loading=null;return}
    loading=key;
    const spec=cfg.music[key];
    try{
      const r=await fetch(spec.src);if(!r.ok)throw Error(r.status);const data=await ctx.decodeAudioData(await r.arrayBuffer());
      if(token!==serial)return;
      const node=ctx.createBufferSource(),gain=ctx.createGain(),time=ctx.currentTime;
      node.buffer=data;node.loop=true;node.loopStart=spec.start;node.loopEnd=Math.min(data.duration,spec.end);
      gain.gain.value=0;gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(spec.level,time+.36);
      node.connect(gain).connect(out);
      if(current){
        const old=current;old.gain.gain.cancelScheduledValues(time);
        old.gain.gain.setValueAtTime(old.gain.gain.value,time);old.gain.gain.linearRampToValueAtTime(0,time+.29);
        old.node.stop(time+.31);
      }
      node.start(time);current={key,node,gain};
    }catch(e){console.warn('Meow Palm: music failed',key,e.message)}
    finally{if(token===serial)loading=null}
  }
  return {select,unlock(ctx,out){select(requested,ctx,out)},get playing(){return current?.key}};
}

export function createAudio(cfg, store, { onPlay = null } = {}) {
  const music = createMusic(cfg, () => on), KEY = 'meow-palm:sound', bank = {}, turn = {}, lastAt = {}, live = new Set(); let ctx = null, out = null, on = store.getItem(KEY) !== '0', loading = null;
  let duel = null;
  async function load() {
    const files = [...new Set(Object.values(cfg.sounds).flatMap(s => s.files))];
    await Promise.all(files.map(async f => { try { const r = await fetch(f); if (r.ok) bank[f] = await ctx.decodeAudioData(await r.arrayBuffer()); } catch (e) { /* a missing sound stays silent */ } }));
  }
  return {
    score(key) { music.select(key, ctx, out); }, get playing() { return music.playing; },
    get on() { return on; }, get ready() { return loading; }, get context() { return ctx; }, get loaded() { return Object.keys(bank).length; },
    // Browsers allow sound only from a gesture; call this from pointer and key handlers.
    unlock() {
      if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ctx = new C(); } catch (e) { return; } out = ctx.createGain(); out.gain.value = on ? cfg.volume : 0; out.connect(ctx.destination); loading = load(); }
      music.unlock(ctx, out); if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
    },
    set(v) { on = !!v; try { store.setItem(KEY, on ? '1' : '0'); } catch (e) { /* session only */ } if (out) out.gain.setTargetAtTime(on ? cfg.volume : 0, ctx.currentTime, 0.015); if (on && ctx) music.unlock(ctx, out); },
    play(name, { gain = 1, rate = 1, delay = 0 } = {}) {
      const s = cfg.sounds[name]; if (!s) return; const n = turn[name] = ((turn[name] ?? -1) + 1) % s.files.length, file = s.files[n], level = s.gain * gain;
      if (onPlay) onPlay({ name, file, gain: level, rate, delay });
      if (!ctx || !on || ctx.state !== 'running' || !bank[file]) return;
      // Many crates can break in one frame; copies closer than 25 ms only add loudness.
      const at = ctx.currentTime + delay; if (at - (lastAt[name] ?? -1) < 0.025) return; lastAt[name] = at;
      const src = ctx.createBufferSource(), g = ctx.createGain();
      if (name === 'duelHit') {
        if (duel) { duel.g.gain.setTargetAtTime(0, at, .004); duel.src.stop(at + .017); }
        duel = { src, g };
      }
      src.buffer = bank[file]; src.playbackRate.value = rate; g.gain.value = level; src.connect(g).connect(out); live.add(src); src.onended = () => live.delete(src); src.start(at);
    },
    stopAll() { for (const s of live) try { s.stop(); } catch (e) { /* already ended */ } live.clear(); }
  };
}
