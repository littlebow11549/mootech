// Rules and ledger only: no DOM, no Three.js, so node can test it.
export function createLedger(storage, cfg, now = () => Date.now()) {
  // pool holds unspent draws with the round that earned them, oldest first.
  const fresh = coins => ({ coins, credit: 0, carry: 0, rounds: 0, drawn: 0, pool: [], badges: [], open: null, log: [] });
  let s;
  try { s = JSON.parse(storage.getItem(cfg.storageKey)); } catch (e) { s = null; }
  if (!s || !Array.isArray(s.log)) s = fresh(cfg.wallet.startCoins);
  const save = () => { try { storage.setItem(cfg.storageKey, JSON.stringify(s)); } catch (e) { /* session only */ } };
  const find = (type, id) => s.log.find(e => e.type === type && e.id === id);
  const write = (type, id, data) => { const e = { type, id, at: now(), ...data }; s.log.push(e); if (s.log.length > cfg.history.keep) s.log.shift(); save(); return e; };
  const unspent = () => s.pool.reduce((n, p) => n + p.left, 0);
  // A round left open by a reload is closed unscored; it can never be settled later.
  if (s.open) { const id = s.open; s.open = null; write('void', id, {}); }
  save();
  return {
    get state() { return { coins: s.coins, credit: s.credit, carry: s.carry, draws: unspent(), badges: s.badges.map(b => ({ ...b })), open: s.open }; },
    // Every call repeats safely: the same id returns the first outcome and changes nothing.
    buy(id, packId) {
      const done = find('buy', id); if (done) return { ok: true, replay: true, ...done };
      const pack = cfg.wallet.packs.find(p => p.id === packId);
      if (!pack) return { ok: false, reason: 'no-pack' };
      const before = s.coins; s.coins += pack.coins;
      return { ok: true, ...write('buy', id, { pack: packId, before, after: s.coins }) };
    },
    insertCoin(id) {
      const done = find('coin', id); if (done) return { ok: true, replay: true, ...done };
      if (s.coins < 1) return { ok: false, reason: 'no-coin' };
      const before = s.credit;
      s.coins -= 1; s.credit += cfg.wallet.creditPerCoin;
      return { ok: true, ...write('coin', id, { before, after: s.credit }) };
    },
    openRound(id, stage = null) {
      const done = find('open', id); if (done && s.open === id) return { ok: true, replay: true, ...done };
      if (s.open || done) return { ok: false, reason: 'already-open' };
      if (s.credit < cfg.wallet.creditPerRound) return { ok: false, reason: 'no-credit' };
      const before = s.credit;
      s.credit -= cfg.wallet.creditPerRound; s.open = id; s.rounds += 1;
      return { ok: true, ...write('open', id, { no: cfg.history.prefix + String(s.rounds).padStart(4, '0'), stage, before, after: s.credit }) };
    },
    settle(id, score, detail = {}) {
      const done = find('settle', id);
      if (done) return { ok: true, replay: true, ...done };
      if (s.open !== id) return { ok: false, reason: 'not-open' };
      const total = score + s.carry, draws = Math.floor(total / cfg.round.pointsPerDraw);
      s.carry = total % cfg.round.pointsPerDraw; s.open = null; if (draws) s.pool.push({ round: id, left: draws });
      return { ok: true, replay: false, ...write('settle', id, { score, draws, carry: s.carry, counts: detail.counts || null, combo: detail.combo || 0 }) };
    },
    // A draw is spent and its result fixed in one step; showing it again never draws again.
    draw(id) {
      const done = find('draw', id); if (done) return { ok: true, replay: true, ...done };
      const from = s.pool[0]; if (!from) return { ok: false, reason: 'no-draw' };
      const list = cfg.draw.testSequence, result = list[s.drawn % list.length], badge = result === 'empty' ? null : id;
      from.left -= 1; if (!from.left) s.pool.shift(); s.drawn += 1; if (badge) s.badges.push({ id: badge, tier: result, state: 'kept' });
      return { ok: true, ...write('draw', id, { round: from.round, result, badge, left: unspent() }) };
    },
    // Each badge converts once; the badge id is part of the check, so a second request finds it used.
    redeem(id, badgeId) {
      const done = find('redeem', id); if (done) return { ok: true, replay: true, ...done };
      const b = s.badges.find(x => x.id === badgeId); if (!b || b.state !== 'kept') return { ok: false, reason: 'used' };
      const before = s.credit; b.state = 'redeemed'; s.credit += cfg.draw.credit[b.tier]; s.badges = s.badges.filter(x => x.state === 'kept');
      return { ok: true, ...write('redeem', id, { badge: badgeId, tier: b.tier, before, after: s.credit }) };
    },
    // Read only, oldest first. kind: 'rounds' | 'badges' | 'credit'; since/until are epoch ms, until excluded.
    history(kind, { since = -Infinity, until = Infinity, stage = '', no = '' } = {}) {
      const rounds = new Map(), won = new Map(), credit = [], text = no.trim().toUpperCase();
      for (const e of s.log) {
        const r = rounds.get(e.type === 'draw' ? e.round : e.id);
        if (e.type === 'open') rounds.set(e.id, { id: e.id, no: e.no, stage: e.stage, at: e.at, state: 'open', score: null, prizes: [] });
        else if (e.type === 'settle' && r) Object.assign(r, { state: 'done', score: e.score, draws: e.draws, carry: e.carry, counts: e.counts, combo: e.combo });
        else if (e.type === 'void' && r) r.state = 'void';
        else if (e.type === 'draw') { const p = { id: e.id, at: e.at, tier: e.badge ? e.result : null, state: e.badge ? 'kept' : 'empty', no: r && r.no, stage: r && r.stage }; if (e.badge) won.set(e.badge, p); if (r) r.prizes.push(p); }
        else if (e.type === 'redeem' && won.has(e.badge)) Object.assign(won.get(e.badge), { state: 'redeemed', credit: e.after - e.before, redeemedAt: e.at });
        if (e.type === 'coin' || e.type === 'open' || e.type === 'redeem') credit.push({ id: e.id, type: e.type, at: e.at, before: e.before, after: e.after, tier: e.tier, no: e.no || (won.get(e.badge) || {}).no, stage: e.stage || (won.get(e.badge) || {}).stage });
      }
      const all = kind === 'rounds' ? [...rounds.values()] : kind === 'badges' ? [...won.values()] : credit;
      return { ok: true, total: all.length, list: all.filter(x => x.at >= since && x.at < until && (!stage || x.stage === stage) && (!text || (x.no || '').includes(text))) };
    },
    resetForTest(coins) { s = fresh(coins); save(); },
    get log() { return s.log; }
  };
}

export function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function createRound(cfg, rng = Math.random) {
  const r = { t: 0, score: 0, mp: 0, combo: 0, best: 0, freeze: 0, over: false, counts: { wood: 0, gold: 0, rat: 0 }, targets: [] };
  const limit = cfg.round.seconds;
  let nextId = 1, nextSpawn = 0.4, comboUntil = 0, cast = null;
  const contacts = [];

  function spawn(phase, viewYaw) {
    const used = new Set(r.targets.map(x => x.band + x.yaw));
    let free = phase.bands.flatMap(b => cfg.bands[b].yaws.filter(y => !used.has(b + y)).map(yaw => ({ band: b, yaw })));
    const inView = free.filter(a => Math.abs(a.yaw - viewYaw) <= cfg.spawnNearView.within);
    if (inView.length && rng() < cfg.spawnNearView.share) free = inView;
    if (!free.length) return null;
    const a = free[Math.floor(rng() * free.length)], n = rng();
    const kind = n < phase.gold ? 'gold' : 'wood', rider = kind === 'wood' && n < phase.gold + phase.rider;
    const target = { id: nextId++, kind, rider, ...a, born: r.t, dies: r.t + phase.life, claimed: false };
    r.targets.push(target);
    return target;
  }
  // part: 'box' breaks the crate, 'rat' hits the mouse on top and leaves the crate standing.
  // Crates broken by a skill score and build combo but give no MP, so a skill cannot pay for the next one.
  function score(target, part = 'box', bySkill = false) {
    const kind = part === 'rat' ? 'rat' : target.kind, before = r.score, mpBefore = r.mp;
    if (kind === 'rat') { target.rider = false; target.claimed = false; r.combo = 0; }
    else r.targets.splice(r.targets.indexOf(target), 1);
    r.counts[kind] += 1;
    r.score = Math.max(cfg.round.minScore, r.score + cfg.score[kind]);
    if (kind !== 'rat') {
      r.combo = r.t <= comboUntil ? r.combo + 1 : 1;
      r.best = Math.max(r.best, r.combo);
      comboUntil = r.t + cfg.mp.comboWindow;
      const bonus = 1 + cfg.mp.comboStep * Math.min(r.combo - 1, cfg.mp.comboCap);
      if (!bySkill) r.mp = Math.min(cfg.mp.max, r.mp + cfg.mp[kind] * bonus);
    }
    return { type: 'hit', target, kind, points: cfg.score[kind], delta: r.score - before, mpDelta: r.mp - mpBefore };
  }
  return Object.assign(r, {
    // One pending contact per target, scored at contact time.
    strike(id, part = 'box') {
      const target = r.targets.find(x => x.id === id);
      if (!target || target.claimed || r.over || r.freeze > 0 || (part === 'rat' && !target.rider)) return null;
      target.claimed = true;
      const at = r.t + cfg.strike.contact[target.band];
      contacts.push({ at, target, part });
      return { at, target };
    },
    // Skills break crates only; a mouse on top jumps clear without a penalty.
    skill(id, viewYaw) {
      const k = cfg.skills.find(x => x.id === id);
      if (!k || r.over || r.freeze > 0 || r.mp < k.cost) return null;
      let list = r.targets.filter(x => !x.claimed), band = null;
      if (id === 'wave') list = list.filter(x => Math.abs(x.yaw - viewYaw) <= k.halfAngle);
      if (id === 'beam') {
        band = Object.keys(cfg.bands).map(b => [b, list.filter(x => x.band === b).length]).sort((a, b) => b[1] - a[1])[0][0];
        list = list.filter(x => x.band === band);
      }
      list.sort((a, b) => a.yaw - b.yaw);
      const reach = Math.max(...Object.values(cfg.bands).map(b => b.r)), edge = Math.max(...Object.values(cfg.bands).flatMap(b => b.yaws));
      const hits = list.map((target, i) => { target.claimed = true; return { target, at: id === 'wave' ? k.launch + (k.impact - k.launch) * cfg.bands[target.band].r / reach : k.impact + (id === 'beam' ? k.sweep * (target.yaw + edge) / (2 * edge) : k.sweep * i / Math.max(1, list.length)) }; });
      r.mp -= k.cost; r.freeze = k.freeze; cast = { t: 0, hits: hits.slice() };
      return { skill: k, band, hits };
    },
    tick(dt, viewYaw = 0) {
      const events = [];
      if (r.over) return events;
      if (r.freeze > 0) {
        const used = Math.min(r.freeze, dt); r.freeze -= used; dt -= used; cast.t += used;
        const done = r.freeze <= 1e-9;
        cast.hits = cast.hits.filter(h => { if (!done && h.at > cast.t) return true; events.push(score(h.target, 'box', true)); return false; });
        if (!done) return events;
        r.freeze = 0; cast = null; events.push({ type: 'thaw' });
      }
      const end = Math.min(limit, r.t + dt);
      contacts.sort((a, b) => a.at - b.at);
      while (contacts.length && contacts[0].at <= end + 1e-9) { const c = contacts.shift(); r.t = c.at; events.push(score(c.target, c.part)); }
      r.t = end;
      if (r.t > comboUntil) r.combo = 0;
      for (const x of r.targets.filter(x => !x.claimed && r.t >= x.dies)) { r.targets.splice(r.targets.indexOf(x), 1); events.push({ type: 'leave', target: x }); }
      if (r.t >= limit) { r.over = true; contacts.length = 0; events.push({ type: 'over' }); return events; }
      const phase = cfg.phases.find(p => r.t < p.until);
      if (r.t >= nextSpawn) { nextSpawn = r.t + phase.every; if (r.targets.length < phase.max) { const target = spawn(phase, viewYaw); if (target) events.push({ type: 'spawn', target }); } }
      return events;
    }
  });
}
