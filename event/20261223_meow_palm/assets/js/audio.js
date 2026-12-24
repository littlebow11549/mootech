// Short sounds only. The bank downloads after the first gesture, so it never competes with the page.
// The music shares the gesture, mute and pause of the sounds. Only the playing track stays decoded, and none is fetched while sound is off.
function createMusic(cfg, on){
  let requested='menu',current=null,loading=null,serial=0;const early={};
  const bytes=async src=>{const r=await fetch(src);if(!r.ok)throw Error(r.status);return r.arrayBuffer()};
  // `again` starts the track over from its beginning, for a round that runs in step with it.
  async function select(key,ctx,out,again=false){
    requested=key;
    if(!ctx||!out||!on())return;
    if(key===loading)return;
    const token=++serial;
    if(current?.key===key&&!again){loading=null;return}
    loading=key;
    const spec=cfg.music[key],data0=current?.key===key?current.node.buffer:null;
    try{
      let data=data0;if(!data){const got=early[key];delete early[key];data=await ctx.decodeAudioData(await got||await bytes(spec.src))}
      if(token!==serial)return;
      const node=ctx.createBufferSource(),gain=ctx.createGain(),time=ctx.currentTime;
      node.buffer=data;node.loop=!spec.then;node.loopStart=spec.start;node.loopEnd=Math.min(data.duration,spec.end);
      gain.gain.value=0;gain.gain.setValueAtTime(0,time);gain.gain.linearRampToValueAtTime(spec.level,time+(again||spec.then?.02:.36));
      node.connect(gain).connect(out);
      if(current){
        const old=current;old.gain.gain.cancelScheduledValues(time);
        old.gain.gain.setValueAtTime(old.gain.gain.value,time);old.gain.gain.linearRampToValueAtTime(0,time+.29);
        old.node.stop(time+.31);
      }
      node.start(time);current={key,node,gain,time,ctx,start:node.loopStart,end:node.loopEnd};
      if(spec.then)node.onended=()=>{if(current?.node!==node)return;current=null;if(requested===key)select(spec.then,ctx,out)};
    }catch(e){console.warn('Meow Palm: music failed',key,e.message)}
    finally{if(token===serial)loading=null}
  }
  return {select,warm(key){if(on()&&!early[key])early[key]=bytes(cfg.music[key].src).catch(()=>null)},unlock(ctx,out){select(requested,ctx,out)},get playing(){return current?.key},
    // Where the playing track is, in seconds of its own; null in silence.
    get at(){if(!current||current.ctx.state!=='running')return null;const {time,ctx,start,end}=current,t=ctx.currentTime-time;return t<end?t:start+(t-start)%(end-start)}};
}

export function createAudio(cfg, store, { onPlay = null } = {}) {
  const music = createMusic(cfg, () => on), KEY = 'meow-palm:sound', bank = {}, turn = {}, lastAt = {}, solo = {}, live = new Set(); let ctx = null, out = null, on = store.getItem(KEY) !== '0', loading = null, voice = null;
  // Sounds the very first touch may ask for are fetched before it; decoding has to wait for the touch.
  const get = f => fetch(f).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null), early = {}, jobs = {};
  for (const n of cfg.soundsFirst) for (const f of cfg.sounds[n].files) early[f] = get(f);
  // A missing sound stays silent.
  const ready = f => jobs[f] || (jobs[f] = (early[f] || get(f)).then(b => b && ctx.decodeAudioData(b)).then(b => { if (b) bank[f] = b; }).catch(() => {}));
  async function load() {
    const files = [...new Set(Object.values(cfg.sounds).flatMap(s => s.files))];
    await Promise.all(files.map(ready));
  }
  return {
    score(key, again) { music.select(key, ctx, out, again); }, warm: music.warm, get playing() { return music.playing; }, get at() { return music.at; },
    get on() { return on; }, get ready() { return loading; }, get context() { return ctx; }, get loaded() { return Object.keys(bank).length; },
    // Browsers allow sound only from a gesture; call this from pointer and key handlers.
    unlock() {
      if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ctx = new C(); } catch (e) { return; } out = ctx.createGain(); out.gain.value = on ? cfg.volume : 0; out.connect(ctx.destination); loading = load(); }
      music.unlock(ctx, out); if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {});
    },
    set(v) { on = !!v; try { store.setItem(KEY, on ? '1' : '0'); } catch (e) { /* session only */ } if (out) out.gain.setTargetAtTime(on ? cfg.volume : 0, ctx.currentTime, 0.015); if (on && ctx) music.unlock(ctx, out); },
    // late: seconds the sound may still come when the first touch has only just woken the audio.
    play(name, { gain = 1, rate = 1, delay = 0, late = 0 } = {}) {
      const s = cfg.sounds[name]; if (!s) return; const n = turn[name] = ((turn[name] ?? -1) + 1) % s.files.length, file = s.files[n], level = s.gain * gain;
      if (onPlay && !s.voice) onPlay({ name, file, gain: level, rate, delay });
      const start = () => {
      if (!ctx || !on || ctx.state !== 'running' || !bank[file]) return;
      // Many crates can break in one frame; copies closer than 25 ms only add loudness.
      const at = ctx.currentTime + delay; if (at - (lastAt[name] ?? -1) < 0.025) return;
      // One voice at a time: rapid basic attacks retain their SFX but never stack shouts. The ultimate interrupts a basic shout.
      if (s.voice && voice && voice.priority >= s.voice) return;
      if (s.voice && voice) { try { voice.src.stop(at); } catch (e) {} voice = null; }
      lastAt[name] = at; const before = s.solo && solo[name]; if (before) { before.g.gain.setTargetAtTime(0, at, 0.008); try { before.src.stop(at + 0.05); } catch (e) { /* already ended */ } }
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bank[file]; src.playbackRate.value = rate; g.gain.value = level; src.connect(g).connect(out); live.add(src); if (s.solo) solo[name] = { src, g }; src.onended = () => { live.delete(src); if (voice?.src === src) voice = null; };
      if (s.voice) { voice = { src, priority: s.voice }; if (onPlay) onPlay({ name, file, gain: level, rate, delay }); }
      src.start(at);
      };
      if (!late || !ctx || (ctx.state === 'running' && bank[file])) return start();
      const until = performance.now() + late * 1000; Promise.all([ready(file), ctx.state === 'running' ? null : ctx.resume()]).then(() => { if (performance.now() < until) start(); }, () => {});
    },
    stopAll() { for (const s of live) try { s.stop(); } catch (e) { /* already ended */ } live.clear(); voice = null; }
  };
}
