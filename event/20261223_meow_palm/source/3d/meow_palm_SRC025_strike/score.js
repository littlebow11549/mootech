// Shared gesture, mute and pause bus. Keep only the active cue decoded.
function soundtrack25(cfg){
  let requested='menu',current=null,loading=null,serial=0;
  async function select(key,ctx,out){
    requested=key;
    if(!ctx||!out)return;
    if(key===loading)return;
    const token=++serial;
    if(current?.key===key){loading=null;return}
    loading=key;
    const spec=cfg.score25[key];
    try{
      const data=await ctx.decodeAudioData(await (await fetch(spec.src)).arrayBuffer());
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
    }catch(e){console.warn('Soundtrack decode',key,e.name)}
    finally{if(token===serial)loading=null}
  }
  return {select,unlock(ctx,out){select(requested,ctx,out)},get playing(){return current?.key}};
}
