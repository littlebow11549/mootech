import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const load = f => import('data:text/javascript;base64,' + Buffer.from(readFileSync(new URL('../../event/20261223_meow_palm/assets/js/' + f, import.meta.url))).toString('base64'));
const { CONFIG: cfg } = await load('config.js');
const { createLedger, createRound, seeded } = await load('state.js');
const { createSimWallet, createIntents } = await load('wallet.js');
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
