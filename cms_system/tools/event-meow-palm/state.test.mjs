import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// The game files are .js without a package type, so each is loaded as a data URL, with its own imports inlined the same way.
const url = f => 'data:text/javascript;base64,' + Buffer.from(readFileSync(new URL('../../event/20261223_meow_palm/assets/js/' + f, import.meta.url), 'utf8').replace(/from '\.\/([\w-]+\.js)'/g, (_, k) => `from '${url(k)}'`)).toString('base64');
const load = f => import(url(f));
const { CONFIG: live } = await load('config.js');
// Bookkeeping is checked from an empty purse, with ten points a draw against a fixed order of prizes; `live` keeps the real odds.
const cfg = { ...live, wallet: { ...live.wallet, startCoins: 0 }, round: { ...live.round, pointsPerDraw: 10 }, draw: { ...live.draw, testSequence: ['empty', 'bronze', 'silver', 'gold'] } };
const { challenge, createLedger, createRound, party, reached, seenFrom, seeded } = await load('state.js');
const { createSimWallet, createIntents } = await load('wallet.js');
const { createWalker } = await load('walk.js');
const { createTurner } = await load('input.js');
const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };
const put = (r, id, kind, yaw = 0, band = 'near') => { const x = { id, kind, yaw, band, born: 0, dies: 99, claimed: false }; r.targets.push(x); return x; };
const quiet = { ...cfg, phases: [{ until: 60, every: 999, max: 0, life: 1, bands: ['near'], kinds: { wood: 1 } }] };
quiet.skills = cfg.skills.map(k => ({ ...k, rain: null }));

const bought = (s = mem(), pack = 'p5') => { const l = createLedger(s, cfg); l.buy('b', pack); return l; };
test('a new player starts with 50 coins; an unused older ledger is raised to that, a used one is left alone', () => {
  const at = l => l.state.coins, box = mem(), key = live.storageKey;
  assert.equal(at(createLedger(box, live)), 50); assert.equal(at(createLedger(box, live)), 50);
  const unused = mem(); createLedger(unused, cfg); assert.equal(at(createLedger(unused, live)), 50);
  const spent = mem(), l = createLedger(spent, cfg); l.buy('b', 'p1'); l.insertCoin('c'); assert.equal(at(l), 0); assert.equal(at(createLedger(spent, live)), 0);
  const saved = JSON.parse(spent.getItem(key)); assert.equal(saved.credit, 1);
});
test('refill: only with no coin and no credit, once per id, and nothing else changes', () => {
  const box = mem(), l = createLedger(box, live); assert.equal(l.refill('r0').reason, 'not-empty');
  for (let i = 0; i < 50; i++) l.insertCoin('c' + i); assert.equal(l.refill('r0').reason, 'not-empty');
  for (let i = 0; i < 50; i++) { l.openRound('o' + i); l.settle('o' + i, i ? 0 : 250); } const before = l.state;
  assert.ok(l.refill('r1').ok); assert.ok(l.refill('r1').replay); assert.deepEqual(l.state, { ...before, coins: 50 }); assert.ok(before.draws > 0);
});
test('buy, coin, double start and zero credit; repeating an id changes nothing', () => {
  const l = createLedger(mem(), cfg);
  assert.equal(l.insertCoin('c0').reason, 'no-coin'); assert.equal(l.openRound('a').reason, 'no-credit');
  l.buy('b1', 'p5'); l.buy('b1', 'p5'); assert.equal(l.state.coins, 5);
  assert.equal(l.insertCoin('c1').after, 1); assert.equal(l.insertCoin('c1').replay, true);
  assert.ok(l.openRound('r1').ok); assert.equal(l.openRound('r1').replay, true); assert.equal(l.openRound('r2').reason, 'already-open');
  assert.deepEqual([l.state.coins, l.state.credit], [4, 0]);
});
test('12 points gives 1 draw and carries 2; 8 more gives another and carries 0; replay adds nothing', () => {
  const s = mem(), l = bought(s);
  l.insertCoin('1'); l.insertCoin('2'); l.openRound('a');
  const r = createRound(quiet);
  put(r, 1, 'wood'); put(r, 2, 'wood', 12); put(r, 3, 'gold', -12); [1, 2, 3].forEach(i => r.strike(i)); r.tick(0.5);
  assert.equal(r.score, 12);
  let x = l.settle('a', r.score); assert.deepEqual([x.draws, x.carry], [1, 2]);
  l.settle('a', 999); assert.equal(l.state.draws, 1);
  l.openRound('b'); x = l.settle('b', 8); assert.deepEqual([x.draws, x.carry], [1, 0]);
  assert.equal(createLedger(s, cfg).state.draws, 2);
});
test('each draw and each badge is used once', () => {
  const l = bought(); l.insertCoin('1'); l.openRound('a'); l.settle('a', 30);
  assert.equal(l.draw('d1').result, 'empty'); assert.equal(l.draw('d2').result, 'bronze'); assert.equal(l.draw('d2').replay, true); assert.equal(l.draw('d3').result, 'silver');
  assert.equal(l.draw('d4').reason, 'no-draw'); assert.equal(l.state.badges.length, 2);
  assert.equal(l.redeem('x1', 'd3').after, 2); assert.equal(l.redeem('x1', 'd3').replay, true); assert.equal(l.redeem('x2', 'd3').reason, 'used');
  assert.deepEqual([l.state.credit, l.state.badges.length], [2, 1]);
});
test('a lost reply is retried under the same id and charges once', async () => {
  const l = bought(), sim = { delay: 0, fail: 'lost', once: true }; let n = 0; const ask = createIntents(createSimWallet(l, cfg, sim), () => 'u' + n++, 1000);
  assert.equal((await ask('insertCoin')).reason, 'network'); assert.ok((await ask('insertCoin')).ok); assert.deepEqual([l.state.coins, l.state.credit], [4, 1]);
});
test('records: each draw belongs to its own round, filters combine, replays add no entry', () => {
  let now = 1000; const s = mem(), l = createLedger(s, cfg, () => now); l.buy('b', 'p5'); for (const i of [1, 2, 3]) l.insertCoin('c' + i);
  l.openRound('a', 'street'); l.settle('a', 12, { counts: { wood: 2, gold: 1, rat: 0 }, combo: 3 }); now = 2000; l.openRound('b', 'gym'); l.settle('b', 18, {}); l.settle('b', 18, {});
  const d = [l.draw('d1'), l.draw('d2'), l.draw('d3')]; l.draw('d2'); assert.ok(d.every(x => x.ok)); l.redeem('x', 'd2'); l.redeem('x', 'd2');
  const [a, b] = l.history('rounds').list; assert.deepEqual([a.no, a.stage, a.score, a.combo, a.prizes.length], ['MP-0001', 'street', 12, 3, 1]); assert.deepEqual([b.no, b.draws, b.prizes.length], ['MP-0002', 2, 2]);
  assert.equal(l.history('rounds', { since: 1500 }).list.length, 1); assert.equal(l.history('rounds', { until: 2000 }).list.length, 1); assert.equal(l.history('rounds', { stage: 'gym', no: '0001' }).list.length, 0); assert.equal(l.history('rounds', { stage: 'gym', no: '0001' }).total, 2);
  assert.deepEqual(l.history('badges').list.map(x => [x.tier, x.state, x.no]), [['bronze', 'redeemed', 'MP-0002'], ['silver', 'kept', 'MP-0002']]);
  const c = l.history('credit').list; assert.equal(c.reduce((n, x) => n + x.after - x.before, 0), l.state.credit); assert.equal(c.length, 6);
  l.openRound('c', 'forest'); assert.equal(createLedger(s, cfg).history('rounds', { stage: 'forest' }).list[0].state, 'void');
});
test('records: reading changes nothing, sample rows say so, a badge pays once and keeps its receipt', () => {
  const s = mem(), l = createLedger(s, cfg); l.buy('b', 'p5'); l.insertCoin('c'); l.insertCoin('c2'); l.openRound('a', 'street'); l.settle('a', 27, {}); l.openRound('b', 'forest'); l.settle('b', 14, {});
  for (const i of [1, 2, 3, 4]) l.draw('d' + i); assert.equal(l.state.draws, 0); l.redeem('x', 'd2'); const again = l.redeem('y', 'd2'); assert.equal(again.ok, false);
  const before = s.getItem(cfg.storageKey), credit = l.state.credit, [a, b] = l.history('rounds').list; for (const k of ['rounds', 'badges', 'credit']) assert.ok(l.history(k).source === 'sample' && l.history(k).list.every(x => x.source === 'sample'));
  assert.equal(s.getItem(cfg.storageKey), before); assert.equal(l.state.credit, credit);
  // 27 leaves 7; 7 + 14 gives 2 draws and leaves 1. Draws stay with the round that earned them.
  assert.deepEqual([a.carryIn, a.draws, a.carry, a.prizes.map(p => p.id).join()], [0, 2, 7, 'd1,d2']); assert.deepEqual([b.carryIn, b.draws, b.carry, b.prizes.map(p => p.id).join()], [7, 2, 1, 'd3,d4']);
  assert.deepEqual(a.prizes.map(p => [p.tier, p.receipt, p.credit]), [[null, undefined, undefined], ['bronze', 'x', 1]]); assert.equal(b.prizes[0].receipt, undefined);
  assert.equal(l.history('credit').list.filter(x => x.type === 'redeem').length, 1);
});
test('a reload voids the open round', () => {
  const s = mem(), l = bought(s); l.insertCoin('1'); l.openRound('a');
  const again = createLedger(s, cfg); assert.equal(again.state.open, null); assert.equal(again.settle('a', 50).ok, false);
});
test('mouse floors at zero and breaks combo; combo speeds up MP only', () => {
  const r = createRound(quiet);
  put(r, 1, 'wood').rider = true; r.strike(1, 'rat'); r.tick(0.2); assert.equal(r.score, 0); assert.equal(r.targets.length, 1); r.targets.length = 0;
  put(r, 2, 'wood'); r.strike(2); r.tick(0.2); put(r, 3, 'wood'); r.strike(3); r.tick(0.2);
  assert.deepEqual([r.score, r.combo, r.mp], [2, 2, 2 * cfg.mp.wood]);
});
test('one target scores once', () => { const r = createRound(quiet); put(r, 1, 'gold'); assert.ok(r.strike(1)); assert.equal(r.strike(1), null); r.tick(1); assert.equal(r.score, 10); });
test('skills spare mice, are charged once and stop the clock', () => {
  const r = createRound(quiet); assert.equal(r.skill('flurry', 0), null);
  put(r, 1, 'wood'); put(r, 2, 'wood', 9).rider = true; put(r, 3, 'wood', 36).band = 'far';
  r.mp = 50; const k = r.skill('beam', 0); assert.equal(k.hits.length, 2); assert.equal(r.mp, 0); assert.equal(r.skill('beam', 0), null);
  r.tick(1); assert.equal(r.t, 0); assert.deepEqual([r.score, r.counts.rat], [2, 0]); r.tick(0.4); assert.equal(r.freeze, 0);
  r.mp = 100; const t = r.t; assert.equal(r.skill('flurry', 0).hits.length, 1); assert.equal(r.mp, 0); r.tick(4.9); assert.equal(r.t, t); r.tick(0.2); assert.ok(Math.abs(r.t - t - 0.1) < 1e-6);
});
test('crates broken by a skill score and build combo but give no MP; a palm hit still does', () => {
  for (const [id, cost] of [['beam', 50], ['flurry', 100]]) {
    const r = createRound(quiet); r.mp = 100; put(r, 1, 'wood'); put(r, 2, 'gold', 9); assert.equal(r.skill(id, 0).hits.length, 2); for (let i = 0; i < 170; i++) r.tick(1 / 30);
    assert.deepEqual([r.score, r.best, r.mp], [11, 2, 100 - cost]); r.mp = 0; put(r, 3, 'wood'); r.strike(3); r.tick(0.2); assert.ok(r.mp > 0);
  }
});
const area = { bound: 8.9, crates: 9.65 }, far = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
test('walking: stick and keys agree, diagonals are no faster, walls and crates hold, stepping back is free', () => {
  const w = createWalker(cfg.walk); w.step(1, 0); w.push(0, 1); w.step(1, 0); assert.deepEqual([w.x, w.z], [0, 0]);
  w.enter(area); w.push(0, 1); w.step(0.5, 0); assert.ok(Math.abs(w.z + 1.8) < 1e-9 && w.x === 0); w.enter(area); w.key('KeyW', true); w.key('KeyD', true); w.step(0.5, 0); assert.ok(Math.abs(Math.hypot(w.x, w.z) - 1.8) < 1e-9);
  w.enter(area); w.push(0, 1); w.step(0.5, Math.PI / 2); assert.ok(w.x > 1.79 && Math.abs(w.z) < 1e-9); for (let i = 0; i < 300; i++) w.step(1 / 30, 0.4); assert.ok(Math.abs(w.x) <= 8.9 && w.z === -8.9);
  w.enter(area); w.push(0, 1); const crate = { x: 0, z: -2 }; for (let i = 0; i < 90; i++) w.step(1 / 30, 0, [crate]); assert.ok(far(w, crate) >= cfg.walk.clear); const z = w.z; w.push(0, -1); w.step(0.1, 0, [crate]); assert.ok(w.z > z);
  w.key('KeyW', true); w.stop(); assert.equal(w.moving, false); w.enter(null); assert.equal(w.key('KeyW', true), false);
});
test('walking: every crate starts inside the stage, off the player and apart, then never moves; hits land from anywhere', () => {
  let seen = 0, behind = 0;
  for (let n = 1; n <= 60; n++) {
    const rng = seeded(n), r = createRound(cfg, rng, area), w = createWalker(cfg.walk), home = new Map(); let yaw = 0, turn = 0; w.enter(area);
    while (!r.over) {
      if (rng() < 0.05) { w.push(rng() * 2 - 1, rng() * 2 - 1); turn = (rng() * 2 - 1) * 200; } yaw += turn / 30; w.step(1 / 30, yaw * Math.PI / 180, r.targets);
      for (const e of r.tick(1 / 30, { x: w.x, z: w.z, yaw })) if (e.type === 'spawn') { const x = e.target; seen++; home.set(x.id, [x.x, x.z].join()); assert.ok(Math.abs(x.x) <= 9.6501 && Math.abs(x.z) <= 9.6501); if (!e.swap) assert.ok(far(x, w) >= 1.5, 'too close'); for (const o of r.targets) if (o !== x) assert.ok(far(x, o) > 0.9, 'overlap ' + far(x, o)); }
      for (const x of r.targets) assert.equal([x.x, x.z].join(), home.get(x.id)); if (rng() < 0.1 && r.targets[0]) { const at = { x: w.x, z: w.z, yaw }; if (Math.abs(seenFrom(at, r.targets[0]).yaw) > 90) behind++; const k = r.strike(r.targets[0].id, 'box', at); if (k) assert.ok(k.at - r.t >= cfg.strike.contact.near - 1e-9 && k.at - r.t <= cfg.strike.contact.far + 18 * cfg.strike.beyond); }
    }
    assert.ok(r.score > 0);
  }
  assert.ok(seen > 2000 && behind > 0, `${seen} crates`);
});
const gym = cfg.stages.find(x => x.id === 'gym').walk;
test('walking: the gym keeps its own edges, and neither player nor crate ends up in the equipment', () => {
  let seen = 0, reached = { x: 0, north: 0, south: 0 };
  for (let n = 1; n <= 60; n++) {
    const rng = seeded(n), r = createRound(cfg, rng, gym), w = createWalker(cfg.walk); let yaw = 0, turn = 0; w.enter(gym);
    while (!r.over) {
      if (rng() < 0.04) { w.push(rng() * 2 - 1, rng() * 2 - 1); turn = (rng() * 2 - 1) * 200; } yaw += turn / 30; w.step(1 / 30, yaw * Math.PI / 180, r.targets);
      assert.ok(Math.abs(w.x) <= 7.65 && w.z >= -8.85 && w.z <= 4.72); reached = { x: Math.max(reached.x, Math.abs(w.x)), north: Math.max(reached.north, -w.z), south: Math.max(reached.south, w.z) };
      for (const g of gym.gear) assert.ok(g.back ? !(Math.abs(w.x) > g.x && w.z < g.z) : Math.hypot(Math.abs(w.x) - g.x, w.z - g.z) >= 0.89, `player in gear at ${w.x},${w.z}`);
      for (const e of r.tick(1 / 30, { x: w.x, z: w.z, yaw })) if (e.type === 'spawn') { const x = e.target; seen++; assert.ok(Math.abs(x.x) <= 8.1001 && x.z >= -9.7301 && x.z <= 4.8401, `${x.x},${x.z}`); assert.ok(far(x, w) >= 1.5); for (const g of gym.gear) assert.ok(g.back ? !(Math.abs(x.x) > g.x && x.z < g.z) : Math.hypot(Math.abs(x.x) - g.x, x.z - g.z) >= 1.08, `crate in gear at ${x.x},${x.z}`); }
    }
  }
  assert.ok(seen > 2000 && reached.x === 7.65 && reached.south === 4.72 && reached.north > 8, JSON.stringify([seen, reached]));
});
test('walking: skills aim from where the player stands and looks', () => {
  const r = createRound(quiet, Math.random, area), at = { x: 4, z: 3, yaw: 90 }, add = (id, x, z) => r.targets.push({ id, kind: 'wood', band: 'near', yaw: 0, x, z, dies: 99, claimed: false }); r.mp = 100;
  add(1, 8, 3); add(3, -1, 3); assert.deepEqual(r.skill('beam', at).hits.map(h => h.target.id), [1]); for (let i = 0; i < 50; i++) r.tick(1 / 30, at);
  add(4, 7, 5); const k = r.skill('beam', at); assert.deepEqual(k.hits.map(h => h.target.id), [4]); assert.ok(k.hits[0].at >= cfg.skills.find(k => k.id === 'beam').impact && k.hits[0].at <= 1);
});
test('looking: all round and tilt only where allowed', () => {
  const t = createTurner(cfg.drag, () => true); const drag = (x, y) => { t.down(1, 0, 0, 0, 390, true); t.move(1, 10, 0, 10); t.move(1, x, y, 20); t.up(1, 30); t.step(1); };
  drag(900, 300); assert.ok(Math.abs(t.angle - cfg.drag.limit) < 1e-9 && t.pitch === 0); t.range(Infinity, cfg.walk.pitch); t.set(0); drag(3000, 100); assert.ok(t.angle > 2 * Math.PI && t.pitch < cfg.walk.pitch.start); drag(20, 9000); assert.equal(t.pitch, -43); t.range(); t.set(0); drag(900, 0); assert.ok(t.angle > 0 && t.angle <= cfg.drag.limit && t.pitch === 0);
});
test('looking: a captured mouse moves the aim at once, right is right and up is up', () => {
  const t = createTurner(cfg.drag); t.range(Infinity, cfg.walk.pitch); t.look(0.3, 0.1); assert.ok(Math.abs(t.angle - 0.3) < 1e-9 && t.pitch > cfg.walk.pitch.start); t.look(-0.5, -9); assert.ok(t.angle < 0 && t.pitch === cfg.walk.pitch.min);
});
test('last second: contact inside 60s counts, later contact does not', () => {
  for (const [at, want] of [[59.85, 1], [59.95, 0]]) { const r = createRound(quiet); r.tick(at); put(r, 1, 'wood'); r.strike(1); r.tick(0.05); r.tick(5); assert.ok(r.over); assert.equal(r.score, want); }
});
test('simulated output per round (information for reward tuning)', () => {
  for (const [label, rate, gap] of [['casual', 0.55, 0.75], ['steady', 0.75, 0.5], ['expert', 0.95, 0.3]]) {
    let sum = 0, n = 300;
    for (let i = 0; i < n; i++) { const rng = seeded(i + 1), r = createRound(cfg, rng); let next = 1; while (!r.over) { r.tick(1 / 30, 0); if (r.t >= next) { next = r.t + gap; const x = r.targets.find(x => x.kind !== 'rat' && !x.claimed); if (x && rng() < rate) r.strike(x.id); } } sum += r.score; }
    console.log(`${label}: average score ${(sum / n).toFixed(1)}, draws per CREDIT ${(sum / n / live.round.pointsPerDraw).toFixed(1)}`);
  }
});

const sets = { ...cfg, rewards: { perTier: 1, list: [{ id: 'one', sets: 1, limit: 1 }, { id: 'two', sets: 2, limit: 2 }] } };
function stocked(n, s = mem()) { const l = createLedger(s, sets); l.buy('b', 'p5'); l.insertCoin('c'); l.openRound('r', 'gym'); l.settle('r', n * 10); for (let i = 0; i < n; i++) l.draw('d' + i); return l; }
test('a reward takes whole sets once, oldest first, and the badges stay on record', () => {
  const l = stocked(8), before = l.state.credit; assert.equal(l.state.badges.length, 6);
  const got = l.claim('k1', 'one'); assert.deepEqual([got.ok, [...got.spent].sort()], [true, ['d1', 'd2', 'd3']]); assert.equal(l.claim('k1', 'one').replay, true);
  assert.equal(l.claim('k2', 'one').reason, 'used'); assert.equal(l.claim('k3', 'two').reason, 'missing'); assert.equal(l.claim('k4', 'nothing').reason, 'used');
  assert.deepEqual([l.state.badges.length, l.state.credit, l.state.claims], [3, before, { one: 1 }]); assert.equal(l.redeem('x', 'd3').reason, 'used');
  assert.deepEqual(l.history('badges').list.map(x => [x.state, x.reward]), [['claimed', 'one'], ['claimed', 'one'], ['claimed', 'one'], ['kept', undefined], ['kept', undefined], ['kept', undefined]]);
});
test('a claim whose reply was lost is asked again under the same id; no rewards are offered by default', async () => {
  const l = stocked(4), sim = { delay: 0, fail: 'lost', once: true }, ask = createIntents(createSimWallet(l, sets, sim), () => String(++stockId), 1000);
  assert.equal((await ask('claim', 'one')).reason, 'network'); const again = await ask('claim', 'one'); assert.deepEqual([again.ok, again.replay], [true, true]);
  assert.equal(l.log.filter(e => e.type === 'claim').length, 1); assert.equal(cfg.rewards.list.length, 0);
});
test('a ledger saved before rewards existed still opens', () => {
  const s = mem(), l = stocked(4, s), old = JSON.parse(s.getItem(cfg.storageKey)); delete old.claims; s.setItem(cfg.storageKey, JSON.stringify(old)); assert.deepEqual(createLedger(s, sets).state.claims, {}); assert.equal(createLedger(s, sets).claim('k', 'one').ok, true); assert.ok(l);
});
let stockId = 0;

test('CMS orders: each id is taken once, odd amounts are dropped, the inbox is emptied', () => {
  const box = {}, storage = { getItem: k => box[k] ?? null, setItem: (k, v) => { box[k] = v; } }, key = cfg.mall.coinOrders.orders, put = list => { box[key] = JSON.stringify(list); };
  put([{ id: 'a', coins: 12 }, { id: 'a', coins: 12 }, { id: 'b', coins: 999 }, null, { coins: 1 }]);
  const l = createLedger(storage, cfg); assert.equal(l.collect(), 12); assert.equal(l.state.coins, 12); assert.equal(box[key], '[]');
  put([{ id: 'a', coins: 12 }, { id: 'c', coins: 1 }]); assert.equal(l.collect(), 1); assert.equal(l.state.coins, 13);
  assert.equal(createLedger(storage, cfg).state.coins, 13); box[key] = 'broken'; assert.equal(l.collect(), 0);
});
test('a palm in the air lands on time by distance, and one still flying when a skill starts lands during it and gives its MP', () => {
  const r = createRound(quiet, Math.random, area), at = { x: 0, z: 0, yaw: 0 }, add = (id, x, z) => { const t = { id, kind: 'wood', band: 'near', yaw: 0, x, z, dies: 99, claimed: false }; r.targets.push(t); };
  add(1, 0, -8); add(2, 0, 3); const k = r.strike(1, 'box', at); assert.ok(k.at - r.t > cfg.strike.contact.mid && k.at - r.t < cfg.strike.contact.far);
  r.mp = 100; const s = r.skill('flurry', at); assert.deepEqual(s.hits.map(h => h.target.id), [2]); for (let i = 0; i < 170; i++) r.tick(1 / 30, at); assert.deepEqual([r.score, r.mp], [2, cfg.mp.wood]);
});
test('walking: something is always ahead to shoot at, and some crates come up behind', () => {
  let behind = 0, seen = 0, none = 0, ticks = 0;
  for (let n = 1; n <= 30; n++) {
    const r = createRound(cfg, seeded(n), area), at = { x: 0, z: 0, yaw: 40 };
    while (!r.over) { for (const e of r.tick(1 / 30, at)) if (e.type === 'spawn') { seen++; if (Math.abs(seenFrom(at, e.target).yaw) > 90) behind++; } if (r.t > 2) { ticks++; if (!r.targets.some(x => Math.abs(seenFrom(at, x).yaw) <= 35)) none++; } }
  }
  assert.ok(behind / seen > 0.05 && none / ticks < 0.05, `${behind}/${seen} behind, ${none}/${ticks} empty`);
});
test('prizes follow the odds and a gold badge comes within every 50 draws', () => {
  const l = createLedger(mem(), { ...live, history: { ...live.history, keep: 5 } }, () => 0, seeded(7)); l.buy('b', 'p1'); l.insertCoin('c'); l.openRound('r', 'gym'); l.settle('r', 600000, {});
  const n = { gold: 0, silver: 0, bronze: 0, empty: 0 }; let dry = 0, most = 0; for (let i = 0; i < 6000; i++) { const x = l.draw('d' + i).result; n[x]++; dry = x === 'gold' ? 0 : dry + 1; most = Math.max(most, dry); }
  assert.equal(most, live.draw.guarantee.within - 1); assert.ok(n.silver > 240 && n.silver < 360 && n.bronze > 400 && n.bronze < 560 && n.gold > 150 && n.gold < 240, JSON.stringify(n));
});
test('basic attack: one crate, anywhere on the stage, no MP; the kick takes 50 MP and gives none; the flurry takes 100', () => {
  const r = createRound(quiet); put(r, 1, 'wood'); put(r, 2, 'wood', 5);
  assert.deepEqual(cfg.skills.map(k => k.cost), [0, 50, 100]); assert.equal(r.skill('wave'), null); assert.ok(cfg.strike.range > 2 * Math.hypot(9.65, 9.65)); { const q = createRound(quiet); put(q, 1, 'wood'); const k = q.strike(1, 'box', { x: 0, z: 15, yaw: 0 }); assert.ok(k && k.at - q.t > cfg.strike.contact.far); }
  assert.ok(r.strike(1)); assert.equal(r.strike(1), null); r.tick(0.3); assert.deepEqual([r.score, r.mp], [1, cfg.mp.wood]);
  r.mp = 49; assert.equal(r.skill('beam'), null); r.mp = 50; assert.equal(r.skill('beam').hits.length, 1); r.tick(1.4); assert.deepEqual([r.score, r.mp], [2, 0]);
  assert.equal(r.skill('flurry'), null); r.mp = 100; assert.ok(r.skill('flurry')); assert.equal(r.mp, 0);
});
test('a free, untimed kick never stretches the round, however often it is used; the flurry holds the clock', () => {
  for (const [skill, longest] of [['beam', 60.1], ['flurry', 200]]) {
    const c = structuredClone(cfg); Object.assign(c.skills[1], { cost: 0, clock: 'run' }); c.bonus.perRound = 0; const r = createRound(c, seeded(3), area), at = { x: 0, z: 0, yaw: 0 }; let real = 0;
    while (!r.over && real < 300) { if (skill === 'beam') r.skill(skill, at); else if (real % 20 < 0.03) { r.mp = 100; r.skill(skill, at); } r.tick(1 / 30, at); real += 1 / 30; }
    assert.ok(r.over && real <= longest, `${skill} ${real}`); if (skill === 'flurry') assert.ok(real > 61);
    assert.equal(r.freeze, 0);
  }
});

test('open all: one answer, every draw its own entry, a repeat gives the same badges', () => {
  const l = bought(); l.insertCoin('c'); l.openRound('a'); l.settle('a', 60);
  const r = l.drawAll('x'); assert.equal(r.list.length, 6); assert.equal(l.state.draws, 0); const kept = l.state.badges.length; assert.equal(kept, r.list.filter(e => e.badge).length);
  const again = l.drawAll('x'); assert.equal(again.replay, true); assert.deepEqual(again.list.map(e => e.result), r.list.map(e => e.result)); assert.equal(l.state.badges.length, kept);
  assert.equal(l.drawAll('y').reason, 'no-draw'); assert.equal(l.history('rounds').list[0].prizes.length, 6);
  assert.equal(l.redeem('m', r.list.find(e => e.badge).badge).ok, true);
});

test('hits in a row: MP counts faster in steps, a shot at nothing or a mouse starts again, waiting does not', () => {
  const r = createRound(quiet); let id = 1; const one = () => { put(r, id, 'wood'); const mp = r.mp; r.strike(id++); r.tick(0.3); return +(r.mp - mp).toFixed(6); };
  const got = Array.from({ length: 6 }, one); assert.deepEqual(got, [...Array(5).fill(cfg.mp.wood), cfg.mp.wood * cfg.combo.mp[1][1]]); r.tick(5); assert.equal(r.combo, 6);
  put(r, 50, 'wood'); r.strike(50); assert.equal(r.miss(), false); r.tick(0.3); assert.equal(r.combo, 7); assert.equal(r.miss(), true); assert.deepEqual([r.combo, r.best, r.worth().mp], [0, 7, 1]); r.mp = 0; assert.equal(one(), cfg.mp.wood);
});
test('the flurry keeps crates coming, breaks them all and lasts longer after fifteen and thirty hits', () => {
  for (const [combo, seconds] of [[0, 5], [15, 6.5], [30, 8]]) {
    const r = createRound({ ...quiet, skills: cfg.skills }, seeded(3)); r.combo = combo; r.mp = 100; const k = r.skill('flurry', 0), before = r.t; assert.equal(k.seconds, seconds); let n = 0, hits = 0, time = 0;
    while (r.freeze > 0) { for (const e of r.tick(1 / 60, 0)) { if (e.type === 'spawn') n++; if (e.type === 'hit') hits++; } time += 1 / 60; }
    assert.ok(Math.abs(time - seconds) < 0.04 && n >= 6 && hits === n && !r.targets.some(x => x.claimed), JSON.stringify({ time, n, hits })); assert.ok(r.t - before < 0.02 && r.mp === 0);
  }
});

test('a short touch strikes even when the finger slides a little; a real drag, a long press or a mouse drag does not', () => {
  const run = (dx, ms, touch = true) => { const t = createTurner(cfg.drag); t.down(1, 100, 100, 0, 390, touch); t.move(1, 100 + dx, 100, ms / 2); return t.up(1, ms); };
  assert.equal(run(0, 90), true); assert.equal(run(12, 120), true); assert.equal(run(40, 120), false); assert.equal(run(12, 500), false); assert.equal(run(12, 120, false), false);
  const t = createTurner(cfg.drag); t.down(1, 100, 100, 0, 390, true); t.move(1, 160, 100, 60); t.move(1, 102, 100, 120); assert.equal(t.up(1, 140), false);
});

test('bonus: past 100 in a row the clock stops for ten seconds, every crate is golden, once a round', () => {
  const c = structuredClone(cfg), r = createRound(c, seeded(5)); r.tick(20); r.targets.length = 0;
  const chain = n => { for (let i = 0; i < n; i++) { put(r, 5000 + i + r.best * 1000, 'wood'); r.strike(5000 + i + r.best * 1000); r.tick(0.16); } };
  const own = [...r.targets]; c.phases.forEach(p => { p.max = 0; }); chain(100); assert.deepEqual([r.combo, r.bonus, own.length], [100, 0, 0]);
  put(r, 1, 'wood', 30).rider = true; put(r, 2, 'wood'); r.strike(2); const e = r.tick(0.16), at = r.played();
  assert.ok(e.some(x => x.type === 'bonus' && x.on)); assert.deepEqual([r.bonus, r.targets.map(x => [x.kind, x.rider])], [10, [['gold', false]]]);
  let gold = 0, ended = 0, real = 0; while (r.bonus) { real += 1 / 30; for (const x of r.tick(1 / 30)) { if (x.type === 'spawn') { gold++; assert.equal(x.target.kind, 'gold'); } if (x.type === 'bonus' && !x.on) ended++; } }
  assert.ok(gold > 5 && ended === 1 && Math.abs(real - 10) < 0.05); assert.ok(Math.abs(r.played() - at) < 0.04); assert.equal(r.targets.filter(x => !x.claimed && x.kind === 'gold').length, 0);
  r.combo = 0; r.tick(3); chain(105); assert.deepEqual([r.bonus, r.bonuses], [0, 1]);
});
test('a bonus won with the last hit is still played, and the round then ends', () => {
  const c = structuredClone(cfg); c.bonus.over = 0; const r = createRound({ ...c, phases: quiet.phases }); r.tick(59.8); put(r, 1, 'wood'); r.strike(1); let real = 0; while (!r.over && real < 30) { r.tick(1 / 30); real += 1 / 30; }
  assert.ok(real > 10 && real < 10.4, String(real)); assert.equal(r.score, 1);
});
test('a golden crate leaves sooner than a wooden one, in the round and in the bonus', () => {
  const stay = { wood: new Set(), gold: new Set() };
  for (let n = 1; n <= 20; n++) { const r = createRound(cfg, seeded(n), area); while (!r.over) for (const e of r.tick(1 / 30, { x: 0, z: 0, yaw: 0 })) if (e.type === 'spawn') stay[e.target.kind].add(+(e.target.dies - e.target.born).toFixed(3)); }
  assert.ok(stay.gold.size && Math.max(...stay.gold) < Math.min(...stay.wood), `${[...stay.gold]} against ${[...stay.wood]}`); assert.ok(cfg.bonus.phase.life * cfg.goldLife < Math.min(...stay.wood));
});

test('100 points a draw: 137 gives one and keeps 37, 63 more give the next', () => {
  assert.equal(live.round.pointsPerDraw, 100); const l = createLedger(mem(), live); l.buy('b', 'p5'); l.insertCoin('1'); l.insertCoin('2'); l.openRound('a'); let x = l.settle('a', 137); assert.deepEqual([x.draws, x.carry], [1, 37]); l.openRound('b'); x = l.settle('b', 63); assert.deepEqual([x.draws, x.carry], [1, 0]);
});
test('trade all: every listed badge once, one answer, a repeat pays nothing more', () => {
  const s = mem(), l = bought(s); l.insertCoin('1'); l.openRound('a'); l.settle('a', 80); l.drawAll('d'); const had = l.state.badges.map(b => b.id), worth = l.state.badges.reduce((n, b) => n + cfg.draw.credit[b.tier], 0), before = l.state.credit; assert.equal(had.length, 6);
  assert.equal(l.redeemAll('x', [...had, 'nope']).reason, 'used'); assert.equal(l.state.credit, before);
  const r = l.redeemAll('x', had); assert.deepEqual([r.ok, r.before, r.after, r.list.length], [true, before, before + worth, 6]); assert.equal(l.redeemAll('x', had).replay, true); assert.equal(l.redeemAll('y', had).reason, 'used'); assert.equal(l.redeem('z', had[0]).ok, false);
  const again = createLedger(s, cfg); assert.deepEqual([again.state.credit, again.state.badges.length], [before + worth, 0]); const h = l.history('badges').list; assert.ok(h.every(b => b.state === 'redeemed')); assert.equal(h.reduce((n, b) => n + b.credit, 0), worth);
});
test('trade all: a lost reply asked again pays once', async () => {
  const l = bought(), sim = { delay: 0 }; let n = 0; const ask = createIntents(createSimWallet(l, cfg, sim), () => 'u' + n++, 1000); l.insertCoin('1'); l.openRound('a'); l.settle('a', 40); l.drawAll('d'); const ids = l.state.badges.map(b => b.id), before = l.state.credit;
  sim.fail = 'lost'; assert.equal((await ask('redeemAll', ids)).reason, 'network'); sim.fail = null; const r = await ask('redeemAll', ids); assert.ok(r.ok && r.replay); assert.equal(l.state.credit, before + 6);
});
{
  const items = o => ({ ...cfg, items: { ...cfg.items, first: [1, 1], every: [1, 1], list: cfg.items.list.filter(i => o.includes(i.id)).map(i => ({ ...i, ready: true })) } });
  const wait = (r, id) => { for (let i = 0; i < 200; i++) { const e = r.tick(0.05).find(e => e.type === 'spawn' && e.target.item); if (e) { assert.equal(e.target.kind, id); return e.target; } } assert.fail('no ' + id); };
  const hit = (r, x) => { assert.ok(r.strike(x.id)); for (let i = 0; i < 20; i++) { const e = r.tick(0.05).find(e => e.type === 'hit' && e.target === x); if (e) return e; } assert.fail('no hit'); };
  test('challenge: ten coins in a row give one ticket, a round in between starts again', () => {
    const m = {}, box = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }, L = createLedger(box, cfg, () => 0, seeded(1)), n = cfg.challenge.coins; L.resetForTest(40); const put = (k, tag) => { let r; for (let i = 0; i < k; i++) r = L.insertCoin(tag + i); return r; };
    put(n - 1, 'a'); assert.deepEqual([L.state.streak, L.state.tickets], [n - 1, 0]); assert.equal(L.openRound('x', 'street', 'challenge').reason, 'no-ticket'); assert.equal(L.state.credit, n - 1);
    assert.ok(L.openRound('r1', 'street').ok); assert.equal(L.state.streak, 0); L.settle('r1', 5); const last = put(n, 'b'); assert.equal(last.ticket, true); assert.deepEqual([L.state.streak, L.state.tickets], [0, 1]); L.insertCoin('b' + (n - 1)); assert.deepEqual([L.state.streak, L.state.tickets], [0, 1]);
    assert.ok(L.openRound('r2', 'gym', 'normal').ok); assert.equal(L.state.tickets, 1); L.settle('r2', 5); const again = createLedger(box, cfg, () => 0, seeded(1)); assert.equal(again.state.tickets, 1);
    assert.equal(again.openRound('r3', 'gym', 'challenge').mode, 'challenge'); assert.equal(again.openRound('r3', 'gym', 'challenge').replay, true); assert.equal(again.state.tickets, 0); again.settle('r3', 300); assert.equal(again.openRound('r4', 'gym', 'challenge').reason, 'no-ticket'); assert.deepEqual(again.history('rounds').list.map(x => x.mode), ['normal', 'normal', 'challenge']);
  });
  test('challenge: fewer crates, gone sooner, worth more; the normal rules stay as they are', () => {
    const before = JSON.stringify(cfg), hard = challenge(cfg), run = c => { let n = 0, most = 0; const r = createRound({ ...c, items: null }, seeded(3)); while (!r.over) { n += r.tick(1 / 30).filter(e => e.type === 'spawn').length; most = Math.max(most, r.targets.length); } return [n, most]; }, a = run(cfg), b = run(hard);
    assert.ok(b[0] < a[0] * 0.6 && b[1] < a[1], a + ' ' + b); assert.equal(hard.score.wood, cfg.score.wood * cfg.challenge.score); assert.equal(hard.score.rat, cfg.score.rat); assert.equal(JSON.stringify(cfg), before); console.log('crates normal', a, 'challenge', b);
  });
  test('items: none without a model, and the crates come exactly as before', () => {
    const run = c => { const r = createRound(c, seeded(5)), out = []; while (!r.over) r.tick(1 / 30).forEach(e => out.push(e.type + (e.target ? e.target.kind + e.target.id : ''))); return out.join(); }; const plain = { ...cfg }; delete plain.items; assert.equal(run(cfg), run(plain)); assert.ok(!/time|lady/.test(run(cfg)));
  });
  test('items: a missing model leaves the others their share', () => {
    const share = missing => { let n = 0; for (let s = 1; s <= 400; s++) { const r = createRound({ ...cfg, items: { ...cfg.items, list: cfg.items.list.map(i => ({ ...i, ready: i.id !== missing })) } }, seeded(s)); while (!r.over) n += r.tick(0.1).filter(e => e.type === 'spawn' && e.target.item && e.target.item.id !== 'lady').length; } return n / 400; };
    const all = share(''), some = share('lady'); assert.ok(Math.abs(all - some) < 0.35, all + ' ' + some); assert.ok(some > 2 && some < 7, String(some)); console.log('good items per round', all, some);
  });
  test('items: seconds, MP and points are given once', () => {
    let r = createRound(items(['time']), seeded(1)), x = wait(r, 'time'), left = 60 - r.played(), t = r.t; hit(r, x); assert.ok(Math.abs(60 - r.played() - (left + 5 - (r.t - t))) < 1e-6); while (!r.over) r.tick(0.1); assert.ok(Math.abs(r.t - 65) < 0.11 || r.t > 65);
    r = createRound(items(['mp']), seeded(1)); hit(r, wait(r, 'mp')); assert.deepEqual([r.mp, r.score], [30, 0]); r.mp = 90; hit(r, wait(r, 'mp')); assert.equal(r.mp, 100);
    r = createRound(items(['score']), seeded(1)); const e = hit(r, wait(r, 'score')); assert.deepEqual([e.points, e.delta, r.score], [20, 20, 20]);
  });
  test('items: Miss Meow costs points down to zero and the combo; skills leave her alone and take the rest', () => {
    let r = createRound(items(['lady']), seeded(1)), x = wait(r, 'lady'); r.score = 50; r.combo = 9; hit(r, x); assert.deepEqual([r.score, r.combo], [30, 0]); x = wait(r, 'lady'); r.score = 5; hit(r, x); assert.equal(r.score, 0);
    x = wait(r, 'lady'); r.mp = 100; assert.ok(!r.skill('flurry').hits.some(h => h.target === x));
    r = createRound(items(['score']), seeded(1)); x = wait(r, 'score'); r.mp = 100; assert.ok(r.skill('flurry').hits.some(h => h.target === x));
  });
  test('items: limits per round hold, one at a time, none in bonus time, clear of the crates', () => {
    for (let seed = 1; seed <= 12; seed++) { const c = items(['time', 'mp', 'score', 'lady']), n = {}, area = { crates: 9.65, gear: [] }, r = createRound(c, seeded(seed), area); while (!r.over) { const spawned = r.tick(1 / 30, { x: 1, z: -2, yaw: 40 }).filter(e => e.type === 'spawn' && e.target.item); if (r.targets.some(x => x.item)) assert.ok(r.targets.filter(x => x.item).length === 1); for (const e of spawned) { n[e.target.kind] = (n[e.target.kind] || 0) + 1; assert.ok(!r.bonus); for (const o of r.targets) if (o !== e.target) assert.ok(Math.hypot(o.x - e.target.x, o.z - e.target.z) >= cfg.walk.minTouch - 1e-9); } } assert.ok(Object.keys(n).length); for (const i of c.items.list) assert.ok((n[i.id] || 0) <= i.perRound); }
  });
}

test('coin: ten at once cost ten, give ten CREDIT and one challenge ticket, once per request; short of ten nothing moves', () => {
  const l = createLedger(mem(), live), have = l.state.coins; while (l.state.coins < 14) l.buy('b' + l.state.coins, cfg.wallet.packs[0].id); const c = l.state.coins; l.insertCoin('a'); l.insertCoin('b'); const r = l.insertCoin('t', 10); assert.ok(r.ok && r.ticket); assert.ok(l.insertCoin('t', 10).replay);
  assert.deepEqual([c - l.state.coins, l.state.credit, l.state.streak, l.state.tickets], [12, 12, 2, 1]); assert.equal(l.insertCoin('x', 7).ok, false);
  const poor = createLedger(mem(), live); assert.ok(poor.state.coins >= 0); if (poor.state.coins < 10) { const b = poor.state.coins; assert.equal(poor.insertCoin('n', 10).ok, false); assert.deepEqual([poor.state.coins, poor.state.credit], [b, 0]); }
});
// --- the party stage
const fest = party({ ...cfg, items: { ...cfg.items, list: cfg.items.list.map(i => ({ ...i })) }, party: { ...cfg.party, extraItems: cfg.party.extraItems.map(i => ({ ...i })) } }), bare = { ...fest, phases: [{ until: 90, every: 999, max: 0, life: 1, bands: ['mid'] }], items: null, spawn: { ...fest.spawn, few: 0 } };
const dot = (r, id, yaw = 0) => { const x = { id, kind: 'dot', x: Math.sin(yaw * Math.PI / 180) * 5, z: -Math.cos(yaw * Math.PI / 180) * 5, y: 1.5, yaw, band: 'mid', born: 0, dies: 99, claimed: false }; r.targets.push(x); return x; };
const strikes = (r, n, from = 1) => { for (let i = 0; i < n; i++) { dot(r, from + i); r.strike(from + i); r.tick(0.3); } };
const thing = (r, id, kind) => { const item = fest.items.list.find(i => i.id === kind), x = { id, kind, item, x: 0, z: -4, yaw: 0, band: 'mid', born: 0, dies: 99, claimed: false }; r.targets.push(x); r.strike(id); return r.tick(0.3).find(e => e.type === 'hit'); };
test('party: thirty coins at once buy one pass, give no CREDIT and do not count toward challenge mode; the same request never charges twice', () => {
  const l = createLedger(mem(), live); l.insertCoin('a'); const was = l.state; const r = l.insertParty('p'); assert.ok(r.ok && !r.replay); assert.ok(l.insertParty('p').replay);
  assert.deepEqual([l.state.coins, l.state.credit, l.state.passes, l.state.streak, l.state.tickets], [was.coins - 30, was.credit, 1, was.streak, 0]);
  assert.equal(l.insertParty('q').reason, 'no-coin'); assert.equal(l.state.passes, 1); assert.equal(l.history('credit').total, 1);
});
test('party from the game centre: CREDIT makes up for missing coins one for one, coins first; elsewhere it never pays', () => {
  const hub = { ...live, party: { ...live.party, takesCredit: true } }, give = (c, coins, credit) => { const box = mem(); const l = createLedger(box, c); l.resetForTest(coins + credit); for (let i = 0; i < credit; i++) l.insertCoin('c' + i); return l; };
  for (const [coins, credit, left] of [[40, 5, [10, 5]], [20, 15, [0, 5]], [0, 30, [0, 0]]]) { const l = give(hub, coins, credit), r = l.insertParty('p'); assert.ok(r.ok); assert.deepEqual([l.state.coins, l.state.credit, l.state.passes], [...left, 1]); assert.ok(l.insertParty('p').replay); assert.equal(l.state.credit, left[1]); }
  const short = give(hub, 10, 19); assert.equal(short.insertParty('p').reason, 'no-coin'); assert.deepEqual([short.state.coins, short.state.credit, short.state.passes], [10, 19, 0]);
  assert.equal(give(live, 20, 15).insertParty('p').reason, 'no-coin');
  const l = give(hub, 20, 15); l.insertParty('p'); const h = l.history('credit').list.find(x => x.pass); assert.deepEqual([h.before, h.after], [15, 5]);
});
test('party: a round takes the pass and nothing else; without a pass it does not open; one cut off by a reload gives the pass back', () => {
  const box = mem(), l = createLedger(box, live); assert.equal(l.openRound('x', 'gym', 'party').ok, false); l.insertParty('p'); assert.ok(l.openRound('r', 'gym', 'party').ok); assert.deepEqual([l.state.passes, l.state.credit], [0, 0]);
  const again = createLedger(box, live); assert.deepEqual([again.state.passes, again.state.open], [1, null]); assert.equal(again.settle('r', 500, { combo: 500 }).ok, false);
});
test('party: the best combo alone decides the prizes: every stage reached is paid once, points give none and what was carried stays', () => {
  assert.deepEqual([0, 19, 20, 99, 100, 299, 300].map(n => reached(live, n).length), [0, 0, 1, 2, 3, 5, 6]); assert.deepEqual(live.party.stages.map(x => x.combo), [20, 50, 100, 150, 200, 300]);
  const worth = n => reached(live, n).reduce((v, x) => v + (x.draws ? x.draws * 0.277 : x.n * live.draw.credit[x.badge]), 0); assert.ok(Math.abs(worth(150) - live.party.coins) < 1, 'worth ' + worth(150));
  const m = createLedger(mem(), live); m.insertParty('p'); m.openRound('r', 'gym', 'party'); const r = m.settle('r', 9000, { combo: 160 }); assert.deepEqual([r.draws, r.stages.length, m.state.draws, m.state.carry], [10, 4, 10, 0]);
  const tiers = () => ['bronze', 'silver', 'gold'].map(k => m.state.badges.filter(b => b.tier === k).length); assert.deepEqual(tiers(), [5, 5, 4]); assert.ok(m.settle('r', 1, { combo: 999 }).replay); assert.deepEqual(tiers(), [5, 5, 4]); assert.equal(m.state.draws, 10);
  const all = m.redeemAll('c', m.state.badges.map(b => b.id)); assert.equal(all.after, 27); assert.equal(m.redeem('d', 'r:150:0').ok, false);
  const h = m.history('rounds').list[0]; assert.deepEqual([h.mode, h.stages.length, h.prizes.length, h.prizes[0].stageAt], ['party', 4, 14, 50]); assert.equal(m.history('badges').list[0].state, 'redeemed');
});
test('party: the item for points adds to the combo instead', () => { const r = createRound(bare, seeded(1)); r.combo = 15; const e = thing(r, 1, 'score'); assert.deepEqual([r.combo, r.best, r.score, e.more], [25, 25, 0, 10]); });
test('party: every dot adds to the combo and is worth more at 20, 50, 100 and 200', () => {
  const r = createRound(bare, seeded(1)); strikes(r, 19); assert.deepEqual([r.combo, r.score], [19, 19]); strikes(r, 1, 50); assert.deepEqual([r.combo, r.score], [20, 21]); strikes(r, 30, 100); assert.deepEqual([r.combo, r.score], [50, 21 + 29 * 2 + 3]); assert.equal(r.counts.dot, 50);
});
test('party: a slip takes 30 off the combo and never below zero, the best stays, a dot that leaves by itself costs nothing', () => {
  const r = createRound(bare, seeded(1)); r.combo = r.best = 100; assert.ok(r.miss()); assert.equal(r.combo, 70); r.miss(); r.miss(); assert.equal(r.combo, 10); r.miss(); assert.deepEqual([r.combo, r.best, r.lost], [0, 100, 100]); r.miss(); assert.equal(r.lost, 100);
  r.combo = 33; dot(r, 9).dies = r.t + 0.1; assert.ok(r.tick(0.2).some(e => e.type === 'leave')); assert.equal(r.combo, 33); thing(r, 10, 'rat'); assert.equal(r.combo, 3); r.combo = 33; thing(r, 11, 'lady'); assert.equal(r.combo, 3);
});
test('party: the auto item strikes by itself for five seconds, at most three a round, and nothing breaks the combo meanwhile', () => {
  const r = createRound(bare, seeded(1)); assert.equal(fest.items.list.find(i => i.id === 'auto').perRound, 3); r.score = 100; thing(r, 1, 'auto'); assert.ok(r.auto > 4.6 && r.auto <= 5); for (let i = 0; i < 60; i++) dot(r, 100 + i, i % 30 - 15); let n = 0;
  for (let i = 0; i < 40; i++) n += r.tick(0.1).filter(e => e.byItem).length; assert.ok(n >= 36 && n <= 39, 'hits ' + n); const c = r.combo; r.miss(); assert.equal(r.combo, c); const e = thing(r, 2, 'lady'); assert.ok(e.safe && e.points === 0); assert.ok(r.combo >= c);
  let off = false; for (let i = 0; i < 20; i++) off ||= r.tick(0.1).some(e => e.type === 'auto' && !e.on); assert.ok(off && r.auto === 0);
});
test('party: ninety seconds with the clock running through every skill, never out of dots, never more than 24, or 32 at the end, all ahead and apart', () => {
  const r = createRound(fest, seeded(4), { crates: 9.65 }); let t = 0, most = 0, end = 0, few = 99; r.mp = 100; while (!r.over && t < 200) { r.tick(1 / 60, { x: 0, z: 0, yaw: 40 }); t += 1 / 60; const n = r.targets.length; if (t < 75) most = Math.max(most, n); else end = Math.max(end, n); if (t > 5 && t < 89) few = Math.min(few, n); if (Math.abs(t - 30) < 0.01) r.skill('flurry', { x: 0, z: 0, yaw: 40 }); }
  assert.ok(Math.abs(t - 90) < 0.1, 'lasted ' + t); assert.ok(most <= 24 + 1 && end <= 32 + 1 && few >= 4, `${few}..${most}`);
  for (const x of r.targets.filter(x => x.kind === 'dot')) assert.ok(Math.abs(seenFrom({ x: 0, z: 0, yaw: 40 }, x).yaw) <= 33.01);
});
test('party: a stage is announced once a round, also when an item jumps over it', () => {
  const r = createRound(bare, seeded(1)), told = []; const hitDot = id => { dot(r, id); r.strike(id); for (const e of r.tick(0.3)) if (e.stage) told.push(e.stage.combo); };
  for (let i = 1; i <= 21; i++) hitDot(i); r.combo = 5; for (let i = 30; i < 48; i++) hitDot(i); assert.deepEqual(told, [20]); r.combo = 45; assert.equal(thing(r, 99, 'score').stage.combo, 50); assert.deepEqual(live.party.dots.steps.slice(1), live.party.stages.map(x => x.combo));
});
test('party: before it opens, the guide has a picture for its dot and for every item it adds', () => { if (live.party.open) for (const k of ['item-dot', ...live.party.extraItems.map(i => 'item-' + i.id)]) assert.ok(live.art[k] && live.art[k].file, k); });
test('party: each auto item stores one combo guard, three at most; a slip spends a guard before it costs any combo', () => {
  const r = createRound(bare, seeded(1)); for (let i = 1; i <= 4; i++) thing(r, i, 'auto'); assert.equal(r.guards, 3); while (r.auto > 0) r.tick(0.25); r.combo = 130; r.targets.length = 0;
  for (const left of [2, 1, 0]) { r.miss(); assert.deepEqual([r.combo, r.guards], [130, left]); } assert.equal(r.saved, 3); r.miss(); assert.equal(r.combo, 100); const z = createRound(bare, seeded(1)); z.guards = 1; z.miss(); assert.equal(z.guards, 1);
});
test('party: the guard slots empty from the left, refill the leftmost gap and start each round empty', async () => {
  const { createGuardDisplay } = await import('../../event/20261223_meow_palm/assets/js/guard-display.js'), g = createGuardDisplay(3), as = l => l.map(Number).join('');
  assert.equal(as(g.sync(3, 0)), '111'); assert.equal(as(g.sync(2, 1)), '011'); assert.equal(as(g.sync(1, 2)), '001'); assert.equal(as(g.sync(2, 2)), '101'); assert.equal(as(g.sync(2, 3)), '101'); g.reset(); assert.equal(as(g.sync(0, 0)), '000');
});
test('party: the crowd grows to the end, stands apart in front of the player, and one struck costs points and combo; skills leave it alone', () => {
  const d = live.party.dancers, kinds = ['rat', 'lady'].map(id => [...live.items.list, ...live.party.extraItems].find(i => i.id === id)), rule = { ...fest, items: null, dancers: { ...d, ready: true, kinds } }, r = createRound(rule, seeded(3)), at = { x: 0, z: 0, yaw: 0 }, most = []; let start = 0;
  assert.ok(d.crowd.every((c, i) => !i || (c[0] > d.crowd[i - 1][0] && c[1] > d.crowd[i - 1][1])));
  for (const [until, n] of d.crowd) { let top = 0; while (!r.over && r.t < until - 0.05) { r.tick(0.05, at); const on = r.targets.filter(x => x.dancer); top = Math.max(top, on.length); for (const a of on) for (const b of on) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) >= d.apart - 1e-9); } most.push(top); assert.ok(top <= n + 0, `${top} of ${n}`); }
  assert.ok(most.at(-1) >= 6 && most[0] === 1, most.join());
  const q = createRound(rule, seeded(3)); while (!q.targets.some(x => x.dancer)) q.tick(0.05, at); const x = q.targets.find(x => x.dancer); q.combo = 60; q.score = 50; q.mp = 100; const cast = q.skill('flurry', at); assert.ok(!cast.hits.some(h => h.target.dancer)); while (q.freeze > 0) q.tick(0.1, at); if (q.targets.includes(x)) { q.combo = 60; const before = q.score; q.strike(x.id, 'box', at); for (let i = 0; i < 20 && q.combo === 60; i++) q.tick(0.05, at); assert.equal(q.combo, 30); assert.ok(q.score < before); }
});
test('party: open to players with its own music', () => { assert.equal(live.party.open, true); assert.match(live.music.party.src, /BGM005/); });
test('party: the last fifteen seconds fill the floor, hang more dots and bring the auto item twice for certain', () => {
  const list = [...live.items.list, ...live.party.extraItems].map(i => ({ ...i, ready: true })), p = { ...live.party, extraItems: live.party.extraItems.map(i => ({ ...i, ready: true })), dancers: { ...live.party.dancers, ready: true, kinds: ['rat', 'lady'].map(id => list.find(i => i.id === id)) } };
  const rule = party({ ...live, items: { ...live.items, list: live.items.list.map(i => ({ ...i, ready: true })) }, party: p }), at = { x: 0, z: 0, yaw: 0 };
  for (let k = 1; k <= 8; k++) {
    const r = createRound(rule, seeded(k), { crates: 9.65 }), most = { early: 0, late: 0 }, dots = { early: [], late: [] }, came = [];
    while (!r.over) { const own = r.extra, ev = r.tick(0.05, at), t = r.t - own; if (t > 60 && t < 75) { most.early = Math.max(most.early, r.targets.filter(x => x.dancer).length); dots.early.push(r.targets.filter(x => x.kind === 'dot').length); } if (t > 80) { most.late = Math.max(most.late, r.targets.filter(x => x.dancer).length); dots.late.push(r.targets.filter(x => x.kind === 'dot').length); } if (t >= 75) for (const e of ev) if (e.type === 'spawn' && e.target.kind === 'auto') came.push(t); }
    const mean = a => a.reduce((x, y) => x + y, 0) / a.length; assert.ok(most.early <= 6 && most.late >= 11 && most.late <= 13, JSON.stringify(most)); assert.ok(mean(dots.late) > mean(dots.early) * 1.25, mean(dots.early) + ' ' + mean(dots.late)); assert.ok(came.length >= 2, 'auto ' + came);
  }
});
test('party: dots come from tiny to huge, huge ones keep coming, and none sinks into the floor', () => {
  const all = []; for (let k = 1; k <= 6; k++) { const r = createRound(fest, seeded(k), { crates: 9.65 }), at = { x: 0, z: 0, yaw: 0 }; while (!r.over) for (const e of r.tick(0.05, at)) if (e.type === 'spawn' && e.target.kind === 'dot') all.push(e.target); }
  const share = f => all.filter(f).length / all.length; assert.ok(share(x => x.size < 0.37) > 0.3 && share(x => x.size >= 0.9 && !x.big) > 0.06 && share(x => x.big) > 0.04, [share(x => x.size < 0.37), share(x => x.size >= 0.9 && !x.big), share(x => x.big)].join()); assert.ok(all.every(x => x.y - x.size / 2 > 0.1)); assert.ok(Math.max(...all.map(x => x.size)) / Math.min(...all.map(x => x.size)) > 5);
});
