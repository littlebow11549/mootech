(() => {
  const device=document.querySelector("#device"),power=document.querySelector("#power"),
    status=document.querySelector("#status"),timer=document.querySelector("#timer"),hint=document.querySelector("#hint"),
    updateNow=document.querySelector("#updateNow");
  let state="off",started=0,pending=null,updated=false;
  // Integration point: define window.connectVPN as a function returning a promise. Rejecting or resolving to false plays the failure animation; without it the connection always succeeds.
  const connect=()=>new Promise(resolve=>resolve(typeof window.connectVPN==="function"?window.connectVPN():true)).then(ok=>ok!==false,()=>false);
  // CONNECTED_AT is the flash in the power-on clip, CLIP_END its length, RED_AT the point in the failure clip where the light turns red.
  const CONNECTED_AT=1000,CLIP_END=2250,RED_AT=1280;
  const format=seconds=>[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,"0")).join(":");
  function tick(){if(timer)timer.textContent=format(state==="on"?Math.max(0,Math.floor((Date.now()-started)/1000)):0)}
  const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(next) {
    // data-from has to be in place before data-state changes, since the CSS transition reads both.
    device.dataset.from=state;state=next;device.dataset.state=next;
    power.setAttribute("aria-pressed",String(next==="on"));
    power.setAttribute("aria-disabled",String(next==="connecting"||next==="updating"));
    hint.textContent=next==="on"?"Tap to disconnect":next==="connecting"?"Please wait…":next==="updating"?"0%":next==="failed"?"Tap to try again":"Tap to connect";
    status.textContent=next==="on"?"Connected":next==="connecting"?"Connecting…":next==="updating"?"Updating…":next==="failed"?"Connection failed":"Disconnected";
    if(next==="on")started=Date.now();else started=0;
    tick();
  }
  // Simulated staged update: variable transfer speed, installation and a short final check.
  // No files are installed or VPN/network connections changed by this prototype.
  function runUpdate(){
    const phases=[
      [0,0],[500,7],[1200,24],[1900,40],[2700,58],[3500,72],
      [4050,76],[4700,88],[5400,94],[5900,98],[6350,100]
    ];
    show("updating");device.dataset.updated="";updateNow.disabled=true;
    return new Promise(done=>{
      const start=performance.now();
      const step=now=>{
        const elapsed=Math.max(0,now-start);
        let i=1;while(i<phases.length-1&&elapsed>phases[i][0])i++;
        const [t0,p0]=phases[i-1],[t1,p1]=phases[i];
        const p=Math.min(100,Math.floor(p0+(p1-p0)*Math.max(0,Math.min(1,(elapsed-t0)/(t1-t0)))));
        hint.style.setProperty("--progress",p+"%");hint.textContent=p+"%";
        if(p<100){requestAnimationFrame(step);return}
        updated=true;setTimeout(done,400);
      };
      requestAnimationFrame(step);
    });
  }
  function startConnection(){
    delete device.dataset.outcome;
    show("connecting");
    const pressed=performance.now(),after=(ms,run)=>{pending=setTimeout(run,Math.max(0,ms-(performance.now()-pressed)))};
    connect().then(ok=>{
      if(ok){after(CONNECTED_AT,()=>show("on"));return}
      if(reduced()){after(CONNECTED_AT,()=>show("failed"));return}
      device.dataset.outcome="failed";
      after(CLIP_END,()=>{pending=setTimeout(()=>show("failed"),RED_AT)});
    });
  }
  power.addEventListener("click",()=>{
    if(state==="connecting"||state==="updating")return;
    if(state==="on"){clearTimeout(pending);show("off");return}
    // Connecting before the required update runs the update first, then carries on.
    if(updated)startConnection();else runUpdate().then(startConnection);
  });
  updateNow.addEventListener("click",()=>{
    if(state!=="off")return;
    power.focus({preventScroll:true});
    runUpdate().then(()=>show("off"));
  });
  // Focus moves by script when the notice goes away, which browsers outline like keyboard focus. Show outlines only once a key is used.
  document.addEventListener("keydown",()=>device.classList.add("is-keyboard"),true);
  document.addEventListener("pointerdown",()=>device.classList.remove("is-keyboard"),true);
  document.addEventListener("visibilitychange",tick);
  setInterval(tick,250);show("off");
})();
