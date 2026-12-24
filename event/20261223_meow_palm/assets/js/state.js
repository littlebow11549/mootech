// Rules and ledger only: no DOM, no Three.js, so node can test it.
import { edges, inGear } from './walk.js';
// The rules of a challenge round, made from the normal ones.
export function challenge(cfg) {
  const c = cfg.challenge, fewer = p => ({ ...p, every: p.every * c.every, max: Math.max(2, Math.round(p.max * c.max)), life: p.life * c.life, rider: p.rider && p.rider + c.rider });
  return { ...cfg, score: { ...cfg.score, wood: cfg.score.wood * c.score, gold: cfg.score.gold * c.score }, phases: cfg.phases.map(fewer), skills: cfg.skills.map(k => k.rain ? { ...k, rain: { ...k.rain, every: k.rain.every * c.rain } } : k), bonus: { ...cfg.bonus, over: c.bonusOver },
    spawn: { ...cfg.spawn, few: 1, ahead: { ...cfg.spawn.ahead, count: 1 } } };
}
// The rules of the party stage, made from the normal ones. The music has a fixed length, so no skill stops the clock.
export function party(cfg) {
  const p = cfg.party;
  return { ...cfg, dots: p.dots, auto: p.auto, dancers: p.dancers, finale: p.finale, guards: p.guards, round: { ...cfg.round, seconds: p.seconds }, strike: { ...cfg.strike, cooldown: p.cooldown }, phases: p.phases, bonus: { ...cfg.bonus, over: Infinity },
    skills: cfg.skills.map(k => k.basic ? k : { ...k, clock: 'run' }), items: { ...cfg.items, ...p.itemTimes, list: [...cfg.items.list.map(i => p.boost[i.id] ? Object.assign(Object.create(i), { points: 0, combo: p.boost[i.id] }) : i), ...p.extraItems].filter(i => !(p.dancers && p.dancers.ready && i.penalty)) } };
}
// The prize stages a best combo has reached.
export const reached = (cfg, combo) => cfg.party.stages.filter(x => combo >= x.combo);
// How the price of a party splits over a balance: coins first, then CREDIT where it is accepted, and what is still short.
export function partyShare(cfg, { coins, credit }) {
  const n = cfg.party.coins, c = Math.min(coins, n), k = cfg.party.takesCredit ? Math.min(credit, n - c) : 0;
  return { coins: c, credit: k, short: n - c - k };
}
export function createLedger(storage, cfg, now = () => Date.now(), random = Math.random) {
  // pool holds unspent draws with the round that earned them, oldest first.
  const fresh = coins => ({ coins, credit: 0, carry: 0, rounds: 0, drawn: 0, dry: 0, pool: [], badges: [], claims: {}, open: null, streak: 0, tickets: 0, passes: 0, log: [] });
  let s;
  try { s = JSON.parse(storage.getItem(cfg.storageKey)); } catch (e) { s = null; }
  // A ledger that was opened but never used gets the starting coins as well, so a raised startCoins reaches earlier visitors.
  if (!s || !Array.isArray(s.log) || (!s.log.length && !s.coins && !s.credit)) s = fresh(cfg.wallet.startCoins); s.claims = s.claims || {}; s.dry = s.dry || 0; s.streak = s.streak || 0; s.tickets = s.tickets || 0; s.passes = s.passes || 0;
  const save = () => { try { storage.setItem(cfg.storageKey, JSON.stringify(s)); } catch (e) { /* session only */ } };
  const find = (type, id) => s.log.find(e => e.type === type && e.id === id);
  const write = (type, id, data) => { const e = { type, id, at: now(), ...data }; s.log.push(e); if (s.log.length > cfg.history.keep) s.log.shift(); save(); return e; };
  // One result by the odds; whatever they leave is an empty crate. The guarantee turns the last draw of a dry run into its tier.
  function roll() {
    const { odds, guarantee: g, testSequence: list } = cfg.draw; let result = 'empty';
    if (list) result = list[s.drawn % list.length];
    else if (g && s.dry >= g.within - 1) result = g.tier;
    else { let n = random() * 100; for (const tier in odds) { n -= odds[tier]; if (n < 0) { result = tier; break; } } }
    s.dry = g && result === g.tier ? 0 : s.dry + 1; return result;
  }
  // Settles a party: draws go to the pool, badges straight to the collection, each with an entry of its own. Points and what was carried stay as they are.
  function prizes(id, score, detail) {
    const won = reached(cfg, detail.combo || 0), draws = won.reduce((n, x) => n + (x.draws || 0), 0); s.open = null; if (draws) s.pool.push({ round: id, left: draws });
    const e = write('settle', id, { score, draws, stages: won.map(x => ({ ...x })), counts: detail.counts || null, combo: detail.combo || 0, view: detail.view || null });
    for (const x of won) if (x.badge) for (let i = 0; i < x.n; i++) { const badge = `${id}:${x.combo}:${i}`; s.badges.push({ id: badge, tier: x.badge, state: 'kept' }); write('draw', badge, { round: id, result: x.badge, badge, stageAt: x.combo, left: unspent() }); }
    return { ok: true, replay: false, ...e };
  }
  const unspent = () => s.pool.reduce((n, p) => n + p.left, 0);
  // A round left open by a reload is closed unscored; it can never be settled later.
  // A party pass costs thirty coins, so the one of a round cut off this way comes back.
  if (s.open) { const id = s.open; s.open = null; if ((find('open', id) || {}).mode === 'party') s.passes += 1; write('void', id, {}); }
  save();
  return {
    get state() { return { coins: s.coins, credit: s.credit, carry: s.carry, draws: unspent(), dry: s.dry, badges: s.badges.map(b => ({ ...b })), claims: { ...s.claims }, open: s.open, streak: s.streak, tickets: s.tickets, passes: s.passes }; },
    // Every call repeats safely: the same id returns the first outcome and changes nothing.
    buy(id, packId) {
      const done = find('buy', id); if (done) return { ok: true, replay: true, ...done };
      const pack = cfg.wallet.packs.find(p => p.id === packId);
      if (!pack) return { ok: false, reason: 'no-pack' };
      const before = s.coins; s.coins += pack.coins;
      return { ok: true, ...write('buy', id, { pack: packId, before, after: s.coins }) };
    },
    // Gives the starting coins again to a player who has neither a coin nor a credit left. Badges, draws and records stay.
    refill(id) {
      const done = find('refill', id); if (done) return { ok: true, replay: true, ...done };
      if (s.coins > 0 || s.credit > 0) return { ok: false, reason: 'not-empty' };
      s.coins = cfg.wallet.startCoins; return { ok: true, ...write('refill', id, { before: 0, after: s.coins }) };
    },
    // The daily top-up of the game centre: the caller knows the day, the ledger keeps the record.
    topUp(id, coins) { const before = s.coins; s.coins = coins; return { ok: true, ...write('daily', id, { before, after: coins }) }; },
    // Takes the orders the CMS shop left in its inbox, each one once, and returns how many coins came in.
    collect() {
      const { orders: key, amounts } = cfg.mall.coinOrders; let list, got = 0;
      try { list = JSON.parse(storage.getItem(key)); } catch (e) { list = null; }
      if (!Array.isArray(list) || !list.length) return 0;
      for (const o of list) {
        if (!o || typeof o.id !== 'string' || !amounts.includes(o.coins) || find('buy', o.id)) continue;
        const before = s.coins; s.coins += o.coins; got += o.coins; write('buy', o.id, { pack: 'cms', before, after: s.coins });
      }
      storage.setItem(key, '[]'); return got;
    },
    // One coin, or several at once, all or none. Each counts toward challenge mode; coins past a ticket start the next count.
    insertCoin(id, n = 1) {
      const done = find('coin', id); if (done) return { ok: true, replay: true, ...done };
      if (!(n === 1 || n === cfg.wallet.coinsAtOnce) || s.coins < n) return { ok: false, reason: 'no-coin' };
      const before = s.credit;
      s.coins -= n; s.credit += n * cfg.wallet.creditPerCoin; s.streak += n;
      const won = s.streak >= cfg.challenge.coins; while (s.streak >= cfg.challenge.coins) { s.streak -= cfg.challenge.coins; s.tickets += 1; }
      return { ok: true, ...write('coin', id, { before, after: s.credit, ...(n > 1 && { coins: n }), ...(won && { ticket: true }) }) };
    },
    // The whole price of a party at once. It buys the pass and does not count toward challenge mode.
    insertParty(id) {
      const done = find('coin', id); if (done) return { ok: true, replay: true, ...done };
      const n = partyShare(cfg, s); if (n.short) return { ok: false, reason: 'no-coin' };
      const before = s.credit; s.coins -= n.coins; s.credit += cfg.party.credit - n.credit; s.passes += 1;
      return { ok: true, ...write('coin', id, { before, after: s.credit, coins: n.coins, pass: true }) };
    },
    openRound(id, stage = null, mode = 'normal') {
      const done = find('open', id); if (done && s.open === id) return { ok: true, replay: true, ...done };
      if (s.open || done) return { ok: false, reason: 'already-open' };
      const price = mode === 'party' ? 0 : cfg.wallet.creditPerRound;
      if (s.credit < price) return { ok: false, reason: 'no-credit' };
      if (mode === 'challenge' && s.tickets < 1 || mode === 'party' && s.passes < 1) return { ok: false, reason: 'no-ticket' };
      const before = s.credit;
      s.credit -= price; s.open = id; s.rounds += 1; s.streak = 0; if (mode === 'challenge') s.tickets -= 1; if (mode === 'party') s.passes -= 1;
      return { ok: true, ...write('open', id, { no: cfg.history.prefix + String(s.rounds).padStart(4, '0'), stage, mode, before, after: s.credit }) };
    },
    settle(id, score, detail = {}) {
      const done = find('settle', id);
      if (done) return { ok: true, replay: true, ...done };
      if (s.open !== id) return { ok: false, reason: 'not-open' };
      const carryIn = s.carry, total = score + carryIn, fest = (find('open', id) || {}).mode === 'party';
      if (fest) return prizes(id, score, detail);
      const draws = Math.floor(total / cfg.round.pointsPerDraw);
      s.carry = total % cfg.round.pointsPerDraw; s.open = null; if (draws) s.pool.push({ round: id, left: draws });
      return { ok: true, replay: false, ...write('settle', id, { score, draws, carryIn, carry: s.carry, counts: detail.counts || null, combo: detail.combo || 0, view: detail.view || null }) };
    },
    // A draw is spent and its result fixed in one step; showing it again never draws again.
    draw(id) {
      const done = find('draw', id); if (done) return { ok: true, replay: true, ...done };
      const from = s.pool[0]; if (!from) return { ok: false, reason: 'no-draw' };
      const result = roll(), badge = result === 'empty' ? null : id;
      from.left -= 1; if (!from.left) s.pool.shift(); s.drawn += 1; if (badge) s.badges.push({ id: badge, tier: result, state: 'kept' });
      return { ok: true, ...write('draw', id, { round: from.round, result, badge, left: unspent() }) };
    },
    // Spends every draw in one step and one answer. Each keeps its own entry, so badges and records read as if drawn one by one.
    drawAll(id) {
      const mine = () => s.log.filter(e => e.type === 'draw' && e.batch === id).map(e => ({ ...e })), had = mine(); if (had.length) return { ok: true, replay: true, list: had, left: unspent() };
      if (!s.pool.length) return { ok: false, reason: 'no-draw' };
      const list = [];
      for (let i = 0; s.pool.length; i++) {
        const from = s.pool[0], one = id + ':' + i, result = roll(), badge = result === 'empty' ? null : one;
        from.left -= 1; if (!from.left) s.pool.shift(); s.drawn += 1; if (badge) s.badges.push({ id: badge, tier: result, state: 'kept' });
        list.push({ ...write('draw', one, { batch: id, round: from.round, result, badge, left: unspent() }) });
      }
      return { ok: true, list, left: 0 };
    },
    // Each badge converts once; the badge id is part of the check, so a second request finds it used.
    redeem(id, badgeId) {
      const done = find('redeem', id); if (done) return { ok: true, replay: true, ...done };
      const b = s.badges.find(x => x.id === badgeId); if (!b || b.state !== 'kept') return { ok: false, reason: 'used' };
      const before = s.credit; b.state = 'redeemed'; s.credit += cfg.draw.credit[b.tier]; s.badges = s.badges.filter(x => x.state === 'kept');
      return { ok: true, ...write('redeem', id, { badge: badgeId, tier: b.tier, before, after: s.credit }) };
    },
    // The badges listed, all or none, in one step. Each keeps its own entry, so records read as if converted one by one.
    redeemAll(id, badgeIds) {
      const sum = list => ({ list, before: list[0].before, after: list.at(-1).after }), had = s.log.filter(e => e.type === 'redeem' && e.batch === id).map(e => ({ ...e })); if (had.length) return { ok: true, replay: true, ...sum(had) };
      const wanted = [...new Set(badgeIds)], picked = s.badges.filter(b => b.state === 'kept' && wanted.includes(b.id)); if (!picked.length || picked.length < wanted.length) return { ok: false, reason: 'used' };
      s.badges = s.badges.filter(b => !picked.includes(b));
      return { ok: true, ...sum(picked.map((b, i) => { const before = s.credit; s.credit += cfg.draw.credit[b.tier]; return { ...write('redeem', id + ':' + i, { batch: id, badge: b.id, tier: b.tier, before, after: s.credit }) }; })) };
    },
    // Trades sets of badges for a reward. The badges leave and the reward is recorded in one step, oldest badges first.
    claim(id, rewardId) {
      const done = find('claim', id); if (done) return { ok: true, replay: true, ...done };
      const { perTier, list } = cfg.rewards, reward = list.find(x => x.id === rewardId), had = s.claims[rewardId] || 0;
      if (!reward || had >= reward.limit) return { ok: false, reason: 'used' };
      const spent = Object.keys(cfg.draw.credit).flatMap(tier => s.badges.filter(b => b.tier === tier && b.state === 'kept').slice(0, reward.sets * perTier).map(b => b.id));
      if (spent.length < reward.sets * perTier * Object.keys(cfg.draw.credit).length) return { ok: false, reason: 'missing' };
      s.badges = s.badges.filter(b => !spent.includes(b.id)); s.claims[rewardId] = had + 1;
      return { ok: true, ...write('claim', id, { reward: rewardId, spent }) };
    },
    // Read only, oldest first. source says where a record comes from: this ledger is a stand-in, so all of its records are samples. kind: 'rounds' | 'badges' | 'credit'; since/until are epoch ms, until excluded.
    history(kind, { since = -Infinity, until = Infinity, stage = '', no = '' } = {}) {
      const rounds = new Map(), won = new Map(), credit = [], text = no.trim().toUpperCase();
      for (const e of s.log) {
        const r = rounds.get(e.type === 'draw' ? e.round : e.id);
        if (e.type === 'open') rounds.set(e.id, { id: e.id, no: e.no, stage: e.stage, mode: e.mode || 'normal', at: e.at, state: 'open', score: null, prizes: [] });
        else if (e.type === 'settle' && r) Object.assign(r, { state: 'done', score: e.score, draws: e.draws, carryIn: e.carryIn, carry: e.carry, stages: e.stages, counts: e.counts, combo: e.combo, view: e.view });
        else if (e.type === 'void' && r) r.state = 'void';
        else if (e.type === 'draw') { const p = { id: e.id, at: e.at, tier: e.badge ? e.result : null, ...(e.stageAt && { stageAt: e.stageAt }), state: e.badge ? 'kept' : 'empty', no: r && r.no, stage: r && r.stage }; if (e.badge) won.set(e.badge, p); if (r) r.prizes.push(p); }
        else if (e.type === 'redeem' && won.has(e.badge)) Object.assign(won.get(e.badge), { state: 'redeemed', credit: e.after - e.before, redeemedAt: e.at, receipt: e.id });
        else if (e.type === 'claim') for (const b of e.spent) if (won.has(b)) Object.assign(won.get(b), { state: 'claimed', reward: e.reward, claimedAt: e.at, receipt: e.id });
        if ((e.type === 'coin' || e.type === 'open' || e.type === 'redeem') && e.before !== e.after) credit.push({ id: e.id, type: e.type, pass: !!e.pass, at: e.at, before: e.before, after: e.after, tier: e.tier, no: e.no || (won.get(e.badge) || {}).no, stage: e.stage || (won.get(e.badge) || {}).stage });
      }
      const all = kind === 'rounds' ? [...rounds.values()] : kind === 'badges' ? [...won.values()] : credit;
      return { ok: true, source: 'sample', total: all.length, list: all.map(x => ({ ...x, source: 'sample' })).filter(x => x.at >= since && x.at < until && (!stage || x.stage === stage) && (!text || (x.no || '').includes(text))) };
    },
    resetForTest(coins) { s = fresh(coins); save(); },
    get log() { return s.log; }
  };
}

export function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const RAD = Math.PI / 180, wrap = d => ((d % 360) + 540) % 360 - 180;
// Fixes a target's place in the stage, in metres. Without one of its own it stands on its band, seen from the centre.
export function locate(x, cfg) {
  if (x.x == null) { const b = cfg.bands[x.band]; x.x = Math.sin(x.yaw * RAD) * b.r; x.z = -Math.cos(x.yaw * RAD) * b.r; }
  return x;
}
// Where a target is from a viewer { x, z, yaw }: metres away, and degrees right of the view.
export const seenFrom = (at, x) => ({ r: Math.hypot(x.x - at.x, x.z - at.z), yaw: wrap(Math.atan2(x.x - at.x, at.z - x.z) / RAD - at.yaw) });
const viewer = v => typeof v === 'number' ? { x: 0, z: 0, yaw: v } : v;

// area: null for a stage that only turns, or { crates, gear } for one that can be walked: how far from the centre a crate may stand, and what it keeps clear of.
export function createRound(cfg, rng = Math.random, area = null) {
  const r = { t: 0, score: 0, mp: 0, combo: 0, best: 0, freeze: 0, over: false, bonus: 0, extra: 0, bonuses: 0, counts: { wood: 0, gold: 0, rat: 0 }, targets: [], auto: 0, guards: 0, saved: 0, lost: 0 };
  // r.t runs for everything on the stage; r.extra is the part of it the round clock did not count.
  const played = () => r.t - r.extra; let due = false;
  let nextAuto = 0, nextId = 1, nextSpawn = cfg.spawn.first, cast = null; const tier = list => list.reduce((v, [from, x]) => r.combo >= from ? x : v, 0), again = {};
  // Only items whose model has arrived take part; without any the crates come exactly as before.
  // An item whose model is missing still takes its turn, unseen, so that the others keep their share.
  const kit = cfg.items && cfg.items.list.some(i => i.ready) ? cfg.items.list : [], used = {}, between = ([a, b]) => a + rng() * (b - a); let nextItem = kit.length ? between(cfg.items.first) : Infinity;
  const contacts = [], rows = Object.entries(cfg.bands).map(([id, b]) => ({ id, ...b })).sort((a, b) => a.r - b.r);
  const rowAt = d => rows.reduce((a, b) => Math.abs(b.r - d) < Math.abs(a.r - d) ? b : a).id;
  // Seconds from the shot to the hit, read between the rows.
  const contactTime = d => {
    const i = rows.findIndex(b => d <= b.r); if (i <= 0) return cfg.strike.contact[rows.at(i).id] + (i < 0 ? (d - rows.at(-1).r) * cfg.strike.beyond : 0);
    const a = rows[i - 1], b = rows[i], u = (d - a.r) / (b.r - a.r); return cfg.strike.contact[a.id] * (1 - u) + cfg.strike.contact[b.id] * u;
  };
  // On a walkable stage a crate starts from where the player looks, then keeps that spot. The wanted direction is
  // turned in small steps until the crate is inside the stage, off the player and clear of the others.
  function stand(yaw, band, at) {
    let best = null, most = -Infinity; const { minGap, minReach, gearGap } = cfg.walk, side = edges(area.crates);
    for (let i = 0; i < 24; i++) {
      const turned = yaw + Math.ceil(i / 2) * (i % 2 ? -15 : 15), dx = Math.sin(turned * RAD), dz = -Math.cos(turned * RAD);
      const wall = (p, d, lo, hi) => Math.abs(d) < 1e-6 ? Infinity : ((d < 0 ? -lo : hi) - p) / d, r = Math.min(cfg.bands[band].r, wall(at.x, dx, side.x, side.x), wall(at.z, dz, side.north, side.south));
      if (r < minReach) continue;
      const x = at.x + dx * r, z = at.z + dz * r; if (inGear(area, x, z, gearGap)) continue; const gap = Math.min(minGap, ...gaps(x, z)); if (gap - 0.002 * i > most) { most = gap - 0.002 * i; best = { x, z, yaw: wrap(turned) }; }
      if (gap >= minGap) break;
    }
    // A crowded spot is left empty rather than letting two crates touch.
    return best && Math.min(minGap, ...gaps(best.x, best.z)) >= cfg.walk.minTouch ? best : null;
  }
  // The prize stage this hit reached for the first time in the round.
  let paid = 0;
  const newStage = () => { let last = null; for (const list = cfg.dots ? cfg.party.stages : []; paid < list.length && r.best >= list[paid].combo; paid++) last = list[paid]; return last; };
  // A slip ends the combo; among the dots a guard is spent instead, and without one the combo drops by `slip`. Nothing is lost while they are struck by themselves.
  const slip = () => { if (!cfg.dots) r.combo = 0; else if (r.auto || !r.combo) return; else if (r.guards) { r.guards -= 1; r.saved += 1; } else { const n = Math.min(r.combo, cfg.dots.slip); r.combo -= n; r.lost += n; } };
  // Dots hang in front of the player wherever that is, none over another.
  let hung = 0;
  // One too large for the room left gives way to another size and is tried again next time.
  const spawnDot = (phase, at) => (hung + 1) % cfg.dots.big.every === 0 && hangDot(phase, at, true) || hangDot(phase, at, false);
  function hangDot(phase, at, big) {
    const d = cfg.dots, side = area && edges(area.crates), n = rng(), kind = big ? { size: [d.big.size, d.big.size], r: [d.big.from, d.r[1]] } : d.sizes.find((k, i) => n < d.sizes.slice(0, i + 1).reduce((v, x) => v + x.share, 0)) || d.sizes.at(-1), size = kind.size[0] + rng() * (kind.size[1] - kind.size[0]), [near, far] = kind.r;
    const last = cfg.finale && played() >= cfg.finale.from, apart = last ? cfg.finale.apart : d.apart;
    for (let i = 0; i < 30; i++) {
      const off = (rng() * 2 - 1) * d.within, dist = near + rng() * (far - near), y = Math.max(d.y[0], size / 2 + 0.15) + rng() * (d.y[1] - Math.max(d.y[0], size / 2 + 0.15)), yaw = at.yaw + off, x = at.x + Math.sin(yaw * RAD) * dist, z = at.z - Math.cos(yaw * RAD) * dist;
      if (area && (Math.abs(x) > side.x || z < -side.north || z > side.south || inGear(area, x, z, cfg.walk.gearGap))) continue;
      const up = Math.atan2(y - cfg.camera.height, dist) / RAD; if (up > d.above || up + size / 2 / dist / RAD > d.above + 6) continue;
      if (r.targets.some(t => { if (last && t.dancer) return false; const s = seenFrom(at, t);
        // Small ones may hang in front of a huge one, never behind it.
        if (t.kind === 'dot' && (big && t.size < d.big.over && s.r < dist - 0.4 || t.big && size < d.big.over && dist < s.r - 0.4)) return false; return Math.hypot(wrap(s.yaw - off), Math.atan2((t.y ?? cfg.camera.height) - cfg.camera.height, s.r) / RAD - up) < Math.max(apart, ((size / dist + (t.size || d.size) / s.r) / 2 / RAD) * 1.12); })) continue;
      const target = { id: nextId++, kind: 'dot', size, big, rider: false, band: rowAt(dist), x, y, z, yaw: wrap(yaw), born: r.t, dies: r.t + phase.life, claimed: false }; r.targets.push(target); if (big || (hung + 1) % d.big.every) hung++; return target;
    }
    return null;
  }
  const crates = () => r.targets.reduce((n, x) => n + !x.item, 0), gaps = (x, z) => r.targets.map(t => Math.hypot(t.x - x, t.z - z));

  function spawn(phase, at, only = null) {
    if (cfg.dots) return spawnDot(phase, at);
    const viewYaw = area ? 0 : at.yaw, used = new Set(area ? [] : r.targets.map(x => x.band + x.yaw));
    let free = phase.bands.flatMap(b => cfg.bands[b].yaws.filter(y => !used.has(b + y)).map(yaw => ({ band: b, yaw }))), more = 0;
    const inView = free.filter(a => Math.abs(a.yaw - viewYaw) <= cfg.spawnNearView.within);
    if (inView.length && rng() < cfg.spawnNearView.share) free = inView;
    if (only) free = area ? only.bands.flatMap(band => only.yaws.map(yaw => ({ band, yaw }))) : free;
    else if (area) {
      // Something always stands ahead to shoot at; some of the others come up beside or behind.
      const { ahead, around } = cfg.spawn, close = r.targets.filter(x => !x.claimed && !x.item).map(x => seenFrom(at, x)).filter(s => s.r <= ahead.reach && Math.abs(s.yaw) <= ahead.within);
      const slots = ahead.yaws.filter(y => !close.some(s => Math.abs(s.yaw - y) < ahead.gap));
      if (close.length < ahead.count && slots.length) free = slots.map(yaw => ({ band: ahead.band, yaw }));
      else if (r.t >= around.after && rng() < around.share) { more = around.life; free = [{ band: 'near', yaw: (rng() < 0.5 ? -1 : 1) * (around.from + rng() * (around.to - around.from)) }]; }
    }
    if (!free.length) return null;
    const a = free[Math.floor(rng() * free.length)], n = rng();
    const kind = n < phase.gold ? 'gold' : 'wood', rider = kind === 'wood' && n < phase.gold + phase.rider;
    const spot = area ? stand(at.yaw + a.yaw, a.band, at) : a; if (!spot) return null;
    const target = { id: nextId++, kind, rider, ...a, ...spot, born: r.t, dies: r.t + (phase.life + more) * (kind === 'gold' ? cfg.goldLife : 1), claimed: false };
    r.targets.push(locate(target, cfg));
    return target;
  }
  // The first of its places in sight that is inside the stage and touches nothing, or none for now.
  function clear(item, at) {
    const from = Math.floor(rng() * item.yaws.length), side = area && edges(area.crates);
    for (const near of cfg.items.closer) for (let i = 0; i < item.yaws.length; i++) {
      const yaw = at.yaw + item.yaws[(from + i) % item.yaws.length], x = at.x + Math.sin(yaw * RAD) * item.r * near, z = at.z - Math.cos(yaw * RAD) * item.r * near;
      if (area && (Math.abs(x) > side.x || z < -side.north || z > side.south || inGear(area, x, z, cfg.walk.gearGap))) continue;
      if (gaps(x, z).every(d => d >= cfg.walk.minTouch)) return { x, z, yaw: wrap(yaw) };
    }
    return null;
  }
  // Dancers stand on the floor in front of the player, apart from each other; dots may hang before or behind them.
  let nextDancer = 1.2; const troupe = cfg.dancers && cfg.dancers.ready ? Object.fromEntries(cfg.dancers.kinds.map(i => [i.id, i])) : null, onFloor = () => r.targets.filter(x => x.dancer);
  function spawnDancer(at) {
    const d = cfg.dancers, side = area && edges(area.crates), id = rng() < d.ladies ? 'lady' : 'rat', item = troupe[id], here = onFloor();
    for (let i = 0; i < 16; i++) {
      const yaw = at.yaw + (rng() * 2 - 1) * d.within, dist = d.r[0] + rng() * (d.r[1] - d.r[0]), x = at.x + Math.sin(yaw * RAD) * dist, z = at.z - Math.cos(yaw * RAD) * dist;
      if (area && (Math.abs(x) > side.x || z < -side.north || z > side.south || inGear(area, x, z, cfg.walk.gearGap)) || here.some(t => Math.hypot(t.x - x, t.z - z) < d.apart)) continue;
      const target = { id: nextId++, kind: id, item, dancer: true, rider: false, band: rowAt(dist), x, z, yaw: wrap(yaw), born: r.t, dies: r.t + d.life[0] + rng() * (d.life[1] - d.life[0]), claimed: false }; r.targets.push(target); return target;
    }
    return null;
  }
  const drops = cfg.finale ? [...cfg.finale.auto] : [];
  // One that must come hangs over the crowd wherever the stage allows, whatever stands there.
  function drop(at) {
    const item = kit.find(i => i.auto && i.ready), side = area && edges(area.crates); if (!item) return null;
    for (const near of cfg.items.closer) for (const off of item.yaws) {
      const yaw = at.yaw + off, x = at.x + Math.sin(yaw * RAD) * item.r * near, z = at.z - Math.cos(yaw * RAD) * item.r * near; if (area && (Math.abs(x) > side.x || z < -side.north || z > side.south)) continue;
      const target = { id: nextId++, kind: item.id, item, rider: false, band: rowAt(item.r), x, z, yaw: wrap(yaw), born: r.t, dies: r.t + item.life, claimed: false }; r.targets.push(locate(target, cfg)); return target;
    }
    return null;
  }
  function spawnItem(at) {
    const list = kit.filter(i => (used[i.id] || 0) < i.perRound); if (!list.length) return null;
    let n = rng() * list.reduce((v, i) => v + i.weight, 0); const item = list.find(i => (n -= i.weight) < 0) || list.at(-1);
    const spot = item.ready && clear(item, at); if (item.ready && !spot) return null;
    used[item.id] = (used[item.id] || 0) + 1; if (!item.ready) return { passed: true };
    const target = { id: nextId++, kind: item.id, item, rider: false, band: rowAt(item.r), ...spot, born: r.t, dies: r.t + item.life, claimed: false }; r.targets.push(locate(target, cfg)); return target;
  }
  function take(target) {
    const { id, mp = 0, seconds = 0, penalty, auto = 0, combo: more = 0 } = target.item, safe = penalty && r.auto > 0, points = safe ? 0 : target.item.points || 0, before = r.score, mpBefore = r.mp;
    r.targets.splice(r.targets.indexOf(target), 1); r.counts[id] = (r.counts[id] || 0) + 1; if (penalty) slip(); if (more) { r.combo += more; r.best = Math.max(r.best, r.combo); } if (auto) { r.auto = Math.max(r.auto, auto); nextAuto = r.t; r.guards = Math.min(cfg.guards || 0, r.guards + 1); }
    r.score = Math.max(cfg.round.minScore, r.score + points); r.mp = Math.min(cfg.mp.max, r.mp + mp); r.extra += seconds;
    return { type: 'hit', target, kind: id, item: target.item, points, seconds, auto, safe, more, stage: more ? newStage() : null, delta: r.score - before, mpDelta: r.mp - mpBefore };
  }
  // part: 'box' breaks the crate, 'rat' hits the mouse on top and leaves the crate standing.
  // Crates broken by a skill score and build combo but give no MP, so a skill cannot pay for the next one.
  function score(target, part = 'box', bySkill = false) {
    if (target.item) return take(target);
    if (target.kind === 'dot') {
      const d = cfg.dots, before = r.score, mpBefore = r.mp; r.targets.splice(r.targets.indexOf(target), 1); r.counts.dot = (r.counts.dot || 0) + 1; r.combo += 1; r.best = Math.max(r.best, r.combo);
      const points = d.score * d.times[d.steps.findLastIndex(n => r.combo >= n)]; r.score += points; if (!bySkill) r.mp = Math.min(cfg.mp.max, r.mp + d.mp * tier(cfg.combo.mp));
      return { type: 'hit', target, kind: 'dot', points, delta: points, mpDelta: r.mp - mpBefore, before, stage: newStage() };
    }
    const kind = part === 'rat' ? 'rat' : target.kind, before = r.score, mpBefore = r.mp;
    if (kind === 'rat') { target.rider = false; target.claimed = false; r.combo = 0; }
    else r.targets.splice(r.targets.indexOf(target), 1);
    r.counts[kind] += 1;
    r.score = Math.max(cfg.round.minScore, r.score + cfg.score[kind]);
    if (kind !== 'rat') {
      const bonus = tier(cfg.combo.mp); r.combo += 1;
      r.best = Math.max(r.best, r.combo); if (r.combo > cfg.bonus.over && r.bonuses < cfg.bonus.perRound) due = true;
      if (!bySkill) r.mp = Math.min(cfg.mp.max, r.mp + cfg.mp[kind] * bonus);
    }
    return { type: 'hit', target, kind, points: cfg.score[kind], delta: r.score - before, mpDelta: r.mp - mpBefore };
  }
  // Crates already standing give way to golden ones on the same spot; palms in the air still land on theirs.
  function openBonus(events) {
    due = false; r.bonuses += 1; r.bonus = cfg.bonus.seconds; events.push({ type: 'bonus', on: true });
    for (const x of r.targets.filter(x => !x.claimed && !x.item && x.kind !== 'gold')) {
      const gold = { ...x, id: nextId++, kind: 'gold', rider: false, born: r.t, dies: r.t + cfg.bonus.phase.life * cfg.goldLife };
      r.targets.splice(r.targets.indexOf(x), 1, gold); events.push({ type: 'leave', target: x }, { type: 'spawn', target: gold, swap: true });
    }
  }
  return Object.assign(r, {
    // What the hits in a row are worth now: times the MP, and seconds more for the flurry.
    worth: () => ({ mp: tier(cfg.combo.mp), flurry: tier(cfg.combo.flurry) * cfg.combo.loop }),
    // A palm that breaks nothing. One already on its way forgives it, since that crate can no longer be picked.
    miss() { if (r.over || r.freeze > 0 || contacts.length) return false; slip(); return true; },
    // Seconds on the round clock.
    played,
    // Seconds until a skill with a cooldown is ready again.
    wait: id => Math.max(0, (again[id] || 0) - r.t),
    // One pending contact per target, scored at contact time.
    strike(id, part = 'box', view = 0) {
      const target = r.targets.find(x => x.id === id);
      if (!target || target.claimed || r.over || r.freeze > 0 || (part === 'rat' && !target.rider)) return null;
      if (cfg.strike.range && seenFrom(viewer(view), locate(target, cfg)).r > cfg.strike.range) return null;
      target.claimed = true;
      const at = r.t + contactTime(seenFrom(viewer(view), locate(target, cfg)).r);
      contacts.push({ at, target, part });
      return { at, target };
    },
    // Skills break crates only; a mouse on top jumps clear without a penalty.
    skill(id, view = 0) {
      const k = cfg.skills.find(x => x.id === id);
      if (!k || k.basic || r.over || r.freeze > 0 || r.mp < k.cost || r.wait(id) > 0) return null;
      const at = viewer(view), edge = Math.max(...rows.flatMap(b => b.yaws));
      // across: degrees along the beam's sweep, which is the stage itself, or the view once the player can walk.
      let list = r.targets.filter(x => !x.claimed && !(x.item && x.item.penalty)).map(target => { const s = seenFrom(at, locate(target, cfg)); return { target, r: s.r, yaw: s.yaw, across: area ? s.yaw : target.yaw, row: rowAt(s.r) }; }), band = null;
      if (id === 'beam') {
        if (area) list = list.filter(x => Math.abs(x.across) <= edge);
        band = Object.keys(cfg.bands).map(b => [b, list.filter(x => x.row === b).length]).sort((a, b) => b[1] - a[1])[0][0];
        list = list.filter(x => x.row === band);
      }
      list.sort((a, b) => a.across - b.across);
      const more = id === 'flurry' ? tier(cfg.combo.flurry) * cfg.combo.loop : 0, sweep = (k.sweep || 0) + more;
      const hits = list.map(({ target, across }, i) => { target.claimed = true; return { target, at: k.impact + (id === 'beam' ? sweep * (across + edge) / (2 * edge) : sweep * i / Math.max(1, list.length)) }; });
      r.mp -= k.cost; r.freeze = k.freeze + more; if (k.cooldown) again[id] = r.t + k.cooldown;
      // Palms already in the air land during the skill, on the player's own account.
      cast = { t: 0, running: k.clock === 'run', rain: k.rain && { ...k.rain, next: k.rain.first, end: k.freeze + more - k.rain.stop }, hits: [...hits, ...contacts.splice(0).map(c => ({ target: c.target, part: c.part, at: c.at - r.t, own: true }))] };
      return { skill: k, band, hits, seconds: k.freeze + more };
    },
    // view: degrees for a stage that only turns, or { x, z, yaw }.
    tick(dt, view = 0) {
      const events = [];
      if (r.over) return events;
      if (r.freeze > 0) {
        // A skill that costs MP stops the round clock while it plays. A free one lets it run, or repeating it would stretch the round.
        const used = Math.min(r.freeze, dt), running = cast.running; r.freeze -= used; if (!running) dt -= used; cast.t += used;
        const done = r.freeze <= 1e-9;
        for (const w = cast.rain; w && w.next <= Math.min(cast.t, w.end); w.next += w.every) {
          const target = spawn(r.bonus ? cfg.bonus.phase : cfg.phases.find(p => played() < p.until) || cfg.phases.at(-1), viewer(view), w); if (!target) continue;
          target.claimed = true; target.rider = false; target.dies = Infinity; cast.hits.push({ target, at: w.next + w.hit }); events.push({ type: 'spawn', target });
        }
        cast.hits = cast.hits.filter(h => { if (!done && h.at > cast.t) return true; events.push(score(h.target, h.part, !h.own)); return false; });
        if (!done && !running) return events;
        if (done) { r.freeze = 0; cast = null; events.push({ type: 'thaw' }); }
      }
      const free = Math.min(r.bonus, dt); r.extra += free; if (free) { r.bonus = r.bonus - free < 1e-9 ? 0 : r.bonus - free; }
      const end = Math.min(cfg.round.seconds + r.extra, r.t + dt);
      contacts.sort((a, b) => a.at - b.at);
      while (contacts.length && contacts[0].at <= end + 1e-9) { const c = contacts.shift(); r.t = c.at; events.push(score(c.target, c.part)); }
      r.t = end;
      for (; r.auto > 0 && nextAuto <= r.t; nextAuto += 1 / cfg.auto.rate) {
        const at = viewer(view), next = r.targets.filter(x => !x.claimed && x.kind === 'dot').sort((a, b) => Math.abs(seenFrom(at, a).yaw) - Math.abs(seenFrom(at, b).yaw))[0]; if (next) events.push({ ...score(next), byItem: true });
      }
      if (r.auto > 0) { r.auto = Math.max(0, r.auto - dt); if (!r.auto) events.push({ type: 'auto', on: false }); }
      if (free && !r.bonus) { events.push({ type: 'bonus', on: false }); for (const x of r.targets.filter(x => !x.claimed)) { r.targets.splice(r.targets.indexOf(x), 1); events.push({ type: 'leave', target: x }); } nextSpawn = r.t; }
      if (due) openBonus(events);
      for (const x of r.targets.filter(x => !x.claimed && r.t >= x.dies)) { r.targets.splice(r.targets.indexOf(x), 1); events.push({ type: 'leave', target: x }); }
      if (!r.bonus && played() >= cfg.round.seconds - 1e-9) { r.over = true; r.freeze = 0; cast = null; contacts.length = 0; events.push({ type: 'over' }); return events; }
      const phase = r.bonus ? cfg.bonus.phase : cfg.phases.find(p => played() < p.until);
      if (r.t >= nextSpawn) { nextSpawn = r.t + (area && crates() < cfg.spawn.few ? cfg.spawn.refill : phase.every); if (crates() < phase.max) { const target = spawn(phase, viewer(view)); if (target) events.push({ type: 'spawn', target }); } }
      if (drops.length && played() >= drops[0] && !r.targets.some(x => x.kind === 'auto')) { const target = drop(viewer(view)); if (target) { drops.shift(); events.push({ type: 'spawn', target }); } }
      // None during bonus time, and one that found no room tries again a second later.
      if (r.t >= nextItem) { const target = r.bonus || r.targets.some(x => x.item && !x.dancer) ? null : spawnItem(viewer(view)); nextItem = r.t + (target ? between(cfg.items.every) : 1); if (target && !target.passed) events.push({ type: 'spawn', target }); }
      if (troupe && r.t >= nextDancer) { nextDancer = r.t + (cfg.finale && played() >= cfg.finale.from ? cfg.finale.dancers : cfg.dancers.every); const most = (cfg.dancers.crowd.find(c => played() < c[0]) || cfg.dancers.crowd.at(-1))[1], target = onFloor().length < most ? spawnDancer(viewer(view)) : null; if (target) events.push({ type: 'spawn', target }); }
      return events;
    }
  });
}
