// Visual projection only. The current round.guards and round.saved remain authoritative.
// A successful acquisition fills the leftmost empty slot; a consumed guard greys
// out the leftmost lit slot, not the rightmost; slots do not shift or get renumbered.
// Call reset() once for a new round, before its first guardsView()/sync().
export function createGuardDisplay(cap=3) {
  let lit=Array(cap).fill(false), seenSaved=0;
  function removeLeft() { const i=lit.indexOf(true); if(i>=0) lit[i]=false; }
  function addLeft() { const i=lit.indexOf(false); if(i>=0) lit[i]=true; }
  return {
    reset(saved=0) { lit.fill(false); seenSaved=Math.max(0, Number(saved)||0); },
    sync(guards,saved=seenSaved) {
      const desired=Math.max(0,Math.min(cap,Math.trunc(Number(guards)||0)));
      saved=Math.max(0,Math.trunc(Number(saved)||0));
      // Saved tracks actual consumptions, including a gain & a consumption in one frame.
      for(let i=0,n=Math.min(cap,Math.max(0,saved-seenSaved));i<n;i++) removeLeft();
      seenSaved=saved;
      while(lit.filter(Boolean).length>desired) removeLeft();
      while(lit.filter(Boolean).length<desired) addLeft();
      return lit.slice();
    }
  };
}
