// The only door to money-like state. The page awaits these calls and never edits balances itself,
// so a CMS service can replace createSimWallet by offering the same members. history() answers with source: 'server'
// there and 'sample' here; the records page labels everything that is not from the server, and never mixes the two.
export function createSimWallet(ledger, cfg, sim = {}) {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // sim.fail: 'declined' is a definite no; 'refused' never reaches the ledger; 'lost' is recorded but the reply is dropped.
  const call = run => async (...args) => {
    await wait(sim.delay ?? cfg.wallet.simDelayMs);
    const mode = sim.fail; if (sim.once) sim.fail = null;
    if (mode === 'declined') return { ok: false, reason: 'declined' };
    if (mode === 'refused') return { ok: false, reason: 'network' };
    const out = run(...args);
    return mode === 'lost' ? { ok: false, reason: 'network' } : out;
  };
  return {
    simulated: true,
    get state() { return ledger.state; },
    buy: call((id, pack) => ledger.buy(id, pack)),
    refill: call(id => ledger.refill(id)),
    insertCoin: call((id, n) => ledger.insertCoin(id, n)),
    insertParty: call(id => ledger.insertParty(id)),
    openRound: call((id, stage, mode) => ledger.openRound(id, stage, mode)),
    draw: call(id => ledger.draw(id)),
    drawAll: call(id => ledger.drawAll(id)),
    redeem: call((id, badge) => ledger.redeem(id, badge)),
    redeemAll: call((id, badges) => ledger.redeemAll(id, badges)),
    claim: call((id, reward) => ledger.claim(id, reward)),
    settle: call((id, score, detail) => ledger.settle(id, score, detail)),
    history: call((kind, filter) => ledger.history(kind, filter))
  };
}
// Keeps one id per intent, and one per pack, badge or reward, until a definite answer arrives: a retry after a lost reply cannot charge twice.
export function createIntents(wallet, uid, timeoutMs) {
  const ids = {}, busy = {};
  return async (type, ...args) => {
    if (busy[type]) return { ok: false, reason: 'busy' };
    busy[type] = true;
    const key = ['buy', 'redeem', 'claim', 'insertCoin'].includes(type) ? type + ':' + args[0] : type, id = ids[key] || (ids[key] = uid());
    try {
      const out = await Promise.race([wallet[type](id, ...args), new Promise(r => setTimeout(r, timeoutMs, { ok: false, reason: 'network' }))]);
      if (out.reason !== 'network') delete ids[key];
      return { ...out, intent: id };
    } catch (e) { return { ok: false, reason: 'network' }; } finally { busy[type] = false; }
  };
}
