(() => {
  const device=document.querySelector("#device"), power=document.querySelector("#power"), 
    status=document.querySelector("#status"), timer=document.querySelector("#timer"),
    popup=document.querySelector("#information"), close=document.querySelector("#close"),
    scrim=document.querySelector("#updateScrim"), updateNow=document.querySelector("#updateNow"),
    progress=document.querySelector("#updateProgress"),fill=document.querySelector("#updateProgressFill"),
    percent=document.querySelector("#updatePercent"),heading=document.querySelector("#information-title"),
    message=document.querySelector("#update-message");
  const originalHeading=heading.textContent,originalMessage=message.innerHTML;
  let state="off",started=0,pending=null,updated=false,updating=false;
  // Integration point: define window.connectVPN as a function returning a promise. Rejecting or resolving to false plays the failure animation; without it the connection always succeeds.
  const connect=()=>new Promise(resolve=>resolve(typeof window.connectVPN==="function"?window.connectVPN():true)).then(ok=>ok!==false,()=>false);
  // CONNECTED_AT is the flash in the power-on clip, CLIP_END its length, RED_AT the point in the failure clip where the light turns red.
  const CONNECTED_AT=1000,CLIP_END=2250,RED_AT=1280;
  const format=seconds=>[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,"0")).join(":");
  function tick(){if(timer)timer.textContent=format(state==="on"?Math.max(0,Math.floor((Date.now()-started)/1000)):0)}
  // Keep the panel mounted during its exit so the close action has an actual transition.
  let panelPhase=0, panelTimer=null;
  const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  function setPanel(open){
    const phase=++panelPhase;
    clearTimeout(panelTimer);
    if(open){
      popup.hidden=false;scrim.hidden=false;power.inert=true;
      popup.classList.remove("is-closing");
      // Two paint opportunities ensure the initial state is rendered before the transition.
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(phase!==panelPhase)return;
        scrim.classList.add("is-visible");popup.classList.add("is-visible");
        updateNow.focus({preventScroll:true});
      }));
      return;
    }
    popup.classList.add("is-closing");
    popup.classList.remove("is-visible");scrim.classList.remove("is-visible");
    const finish=()=>{
      if(phase!==panelPhase)return;
      popup.hidden=true;scrim.hidden=true;popup.classList.remove("is-closing");
      power.inert=false;power.focus({preventScroll:true});
    };
    if(reduced())finish();else panelTimer=setTimeout(finish,240);
  }
  function update(next) {
    state=next;device.dataset.state=next;
    power.setAttribute("aria-pressed",String(next==="on"));
    power.setAttribute("aria-disabled",String(next==="connecting"));
    power.setAttribute("aria-label",next==="on"?"Disconnect (simulation)":next==="connecting"?"Connecting (simulation)":next==="failed"?"Connection failed, try again (simulation)":"Connect (simulation)");
    status.textContent=next==="on"?"Connected":next==="connecting"?"Connecting…":next==="failed"?"Connection failed":"Disconnected";
    if(next==="on")started=Date.now();else started=0;
    tick();
  }
  power.addEventListener("click",()=>{
    if(state==="connecting"||!popup.hidden)return;
    if(state==="on"){clearTimeout(pending);update("off");return}
    if(!updated){setPanel(true);return}
    delete device.dataset.outcome;
    update("connecting");
    const pressed=performance.now(),after=(ms,run)=>{pending=setTimeout(run,Math.max(0,ms-(performance.now()-pressed)))};
    connect().then(ok=>{
      if(ok){after(CONNECTED_AT,()=>update("on"));return}
      if(reduced()){after(CONNECTED_AT,()=>update("failed"));return}
      device.dataset.outcome="failed";
      after(CLIP_END,()=>{pending=setTimeout(()=>update("failed"),RED_AT)});
    });
  });
  close.addEventListener("click",()=>{if(!updating)setPanel(false)});
  updateNow.addEventListener("click",()=>{
    if(updating)return;
    updating=true; updateNow.disabled=true;close.disabled=true;
    popup.classList.add("is-updating");
    updateNow.hidden=true;progress.hidden=false;
    progress.focus({preventScroll:true});
    heading.textContent="Updating…";
    // Simulated staged update: variable transfer speed, installation and a short final check.
    // No files are installed or VPN/network connections changed by this prototype.
    const phases=[
      [0,0],[500,7],[1200,24],[1900,40],[2700,58],[3500,72],
      [4050,76],[4700,88],[5400,94],[5900,98],[6350,100]
    ];
    const start=performance.now();let previous=-1,previousStage="";
    function render(p,stage){
      if(p!==previous){
        progress.setAttribute("aria-valuenow",String(p));
        fill.style.width=p+"%";percent.textContent=p+"%";previous=p;
      }
      if(stage!==previousStage){
        message.replaceChildren(document.createTextNode(stage),document.createElement("br"),document.createTextNode("Please keep this screen open."));
        previousStage=stage;
      }
    }
    function animate(now){
      const elapsed=Math.max(0,now-start);
      let i=1;while(i<phases.length-1&&elapsed>phases[i][0])i++;
      const [t0,p0]=phases[i-1],[t1,p1]=phases[i];
      const p=Math.min(100,Math.floor(p0+(p1-p0)*Math.max(0,Math.min(1,(elapsed-t0)/(t1-t0)))));
      const stage=p<72?"Downloading update…":p<95?"Installing update…":"Finishing update…";
      render(p,stage);
      if(elapsed<6350){requestAnimationFrame(animate);return}
      render(100,"Update complete.");
      heading.textContent="Update Complete";
      message.replaceChildren(document.createTextNode("Your update is ready."),document.createElement("br"),document.createTextNode("You can now connect."));
      popup.classList.remove("is-updating");popup.classList.add("is-complete");
      setTimeout(()=>{
        updating=false;updated=true;setPanel(false);update("off");
        setTimeout(()=>{
          progress.hidden=true;updateNow.hidden=false;updateNow.disabled=false;close.disabled=false;
          progress.setAttribute("aria-valuenow","0");fill.style.width="0%";percent.textContent="0%";
          popup.classList.remove("is-complete");
          heading.textContent=originalHeading;message.innerHTML=originalMessage;
        },260);
      },900);
    }
    render(0,"Downloading update…");requestAnimationFrame(animate);
  });
  document.addEventListener("keydown",e=>{
    if(popup.hidden)return;
    if(e.key==="Escape"&&!updating){setPanel(false);return}
    if(e.key==="Tab"){
      e.preventDefault();
      if(!updating)(document.activeElement===updateNow?close:updateNow).focus();
    }
  });
  // The panel moves focus by script, which browsers outline like keyboard focus. Show outlines only once a key is used.
  document.addEventListener("keydown",()=>device.classList.add("is-keyboard"),true);
  document.addEventListener("pointerdown",()=>device.classList.remove("is-keyboard"),true);
  document.addEventListener("visibilitychange",tick);
  setInterval(tick,250);update("off");
  // The update is required on entry; the power button reopens it if the panel was closed without updating.
  setPanel(true);
})();
