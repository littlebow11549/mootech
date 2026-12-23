import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// The game files are .js without a package type, so each is loaded as a data URL, with its own imports inlined the same way.
const url = f => 'data:text/javascript;base64,' + Buffer.from(readFileSync(new URL('../../event/20261223_meow_palm/assets/js/' + f, import.meta.url), 'utf8').replace(/from '\.\/([\w-]+\.js)'/g, (_, k) => `from '${url(k)}'`)).toString('base64');
const load = f => import(url(f));
const { CONFIG: cfg } = await load('config.js');
const { createLedger, createRound, seenFrom, seeded } = await load('state.js');
const { createSimWallet, createIntents } = await load('wallet.js');
const { createWalker } = await load('walk.js');
const { createTurner } = await load('input.js');
const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };
const put = (r, id, kind, yaw = 0, band = 'near') => { const x = { id, kind, yaw, band, born: 0, dies: 99, claimed: false }; r.targets.push(x); return x; };
const quiet = { ...cfg, phases: [{ until: 60, every: 999, max: 0, life: 1, bands: ['near'], kinds: { wood: 1 } }] };

const bought = (s = mem(), pack = 'p5') => { const l = createLedger(s, cfg); l.buy('b', pack); return l; };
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
  assert.deepEqual([r.score, r.combo, r.mp], [2, 2, 10.5]);
});
test('one target scores once', () => { const r = createRound(quiet); put(r, 1, 'gold'); assert.ok(r.strike(1)); assert.equal(r.strike(1), null); r.tick(1); assert.equal(r.score, 10); });
test('skill needs MP, stops the clock, spares mice and is charged once', () => {
  const r = createRound(quiet); assert.equal(r.skill('wave', 0), null);
  r.mp = 25; put(r, 1, 'wood'); put(r, 2, 'wood', 9).rider = true; put(r, 3, 'wood', 36);
  const k = r.skill('wave', 0); assert.equal(k.hits.length, 2); assert.equal(r.skill('wave', 0), null); assert.equal(r.mp, 5);
  r.tick(0.5); assert.equal(r.t, 0); assert.deepEqual([r.score, r.counts.rat], [2, 0]);
  r.tick(0.5); assert.ok(Math.abs(r.t - 0.1) < 1e-6);
  r.mp = 100; assert.equal(r.skill('flurry', 0).hits.length, 1); assert.equal(r.mp, 0);
});
test('crates broken by a skill score and build combo but give no MP; a palm hit still does', () => {
  for (const [id, cost] of [['wave', 20], ['beam', 50], ['flurry', 100]]) {
    const r = createRound(quiet); r.mp = 100; put(r, 1, 'wood'); put(r, 2, 'gold', 9); assert.equal(r.skill(id, 0).hits.length, 2); for (let i = 0; i < 80; i++) r.tick(1 / 30);
    assert.deepEqual([r.score, r.best, r.mp], [11, 2, 100 - cost]); put(r, 3, 'wood'); r.strike(3); r.tick(0.2); assert.ok(r.mp > 100 - cost);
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
      for (const e of r.tick(1 / 30, { x: w.x, z: w.z, yaw })) if (e.type === 'spawn') { const x = e.target; seen++; home.set(x.id, [x.x, x.z].join()); assert.ok(Math.abs(x.x) <= 9.6501 && Math.abs(x.z) <= 9.6501); assert.ok(far(x, w) >= 1.5, 'too close'); for (const o of r.targets) if (o !== x) assert.ok(far(x, o) > 0.9, 'overlap ' + far(x, o)); }
      for (const x of r.targets) assert.equal([x.x, x.z].join(), home.get(x.id)); if (rng() < 0.1 && r.targets[0]) { const at = { x: w.x, z: w.z, yaw }; if (Math.abs(seenFrom(at, r.targets[0]).yaw) > 90) behind++; const k = r.strike(r.targets[0].id, 'box', at); if (k) assert.ok(k.at - r.t >= 0.0899 && k.at - r.t <= 0.1501); }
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
  add(1, 8, 3); add(2, 4, -2); add(3, -1, 3); assert.deepEqual(r.skill('wave', at).hits.map(h => h.target.id), [1]); for (let i = 0; i < 40; i++) r.tick(1 / 30, at);
  r.mp = 50; add(4, 7, 5); const k = r.skill('beam', at); assert.deepEqual(k.hits.map(h => h.target.id), [4]); assert.ok(k.hits[0].at >= cfg.skills[1].impact && k.hits[0].at <= 1);
});
test('looking: all round and tilt only where allowed', () => {
  const t = createTurner(cfg.drag, () => true); const drag = (x, y) => { t.down(1, 0, 0, 0, 390, true); t.move(1, 10, 0, 10); t.move(1, x, y, 20); t.up(1, 30); t.step(1); };
  drag(-900, 300); assert.ok(Math.abs(t.angle - cfg.drag.limit) < 1e-9 && t.pitch === 0); t.range(Infinity, cfg.walk.pitch); t.set(0); drag(-3000, 100); assert.ok(t.angle > 2 * Math.PI && t.pitch < -6); drag(-20, 9000); assert.equal(t.pitch, -43); t.range(); t.set(0); drag(-900, 0); assert.ok(t.angle <= cfg.drag.limit && t.pitch === 0);
});
test('last second: contact inside 60s counts, later contact does not', () => {
  for (const [at, want] of [[59.85, 1], [59.95, 0]]) { const r = createRound(quiet); r.tick(at); put(r, 1, 'wood'); r.strike(1); r.tick(0.05); r.tick(5); assert.ok(r.over); assert.equal(r.score, want); }
});
test('simulated output per round (information for reward tuning)', () => {
  for (const [label, rate, gap] of [['casual', 0.55, 0.75], ['steady', 0.75, 0.5], ['expert', 0.95, 0.3]]) {
    let sum = 0, n = 300;
    for (let i = 0; i < n; i++) { const rng = seeded(i + 1), r = createRound(cfg, rng); let next = 1; while (!r.over) { r.tick(1 / 30, 0); if (r.t >= next) { next = r.t + gap; const x = r.targets.find(x => x.kind !== 'rat' && !x.claimed); if (x && rng() < rate) r.strike(x.id); } } sum += r.score; }
    console.log(`${label}: average score ${(sum / n).toFixed(1)}, draws per CREDIT ${(sum / n / 10).toFixed(1)}`);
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

test('FPS single target, range, 50 MP kick and 100 MP flurry', () => {
  const fps = structuredClone(quiet);
  fps.fps = true;
  fps.skills[0].cost = 0;
  fps.strike.range = 10;
  const r = createRound(fps);
  put(r, 1, 'wood'); put(r, 2, 'wood', 5);
  assert.equal(r.skill('wave'), null);
  assert.equal(r.strike(1, 'box', {x:0,z:15,yaw:0}), null);
  assert.ok(r.strike(1)); assert.equal(r.strike(1), null); r.tick(.3);
  assert.equal(r.score, 1); assert.equal(r.mp, fps.mp.wood);
  r.mp = 49; assert.equal(r.skill('beam'), null); assert.equal(r.mp, 49);
  r.mp = 50;
  assert.equal(r.skill('beam').hits.length, 1);
  r.tick(1.4); assert.equal(r.score, 2); assert.equal(r.mp, 0);
  assert.equal(r.skill('flurry'), null);
  r.mp = 100; assert.ok(r.skill('flurry')); assert.equal(r.mp, 0);
});
