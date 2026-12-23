import { CONFIG as cfg } from './config.js';
import { createLedger, createRound, seeded } from './state.js';
import { createSimWallet, createIntents } from './wallet.js';
import { createTurner } from './input.js';
import { createAudio } from './audio.js';
import { createArt } from './art.js';
import { t, apply, getLocale } from './i18n.js';
import { createMenu } from './menu.js';

const $ = id => document.getElementById(id);
const query = new URLSearchParams(location.search), dev = query.get('dev') === '1', fromHub = query.get('from') === 'game-center';
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
let store; try { store = localStorage; store.getItem('x'); } catch (e) { const m = {}; store = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }

// Reduced motion follows the device until the player sets it here.
const CALM = 'meow-palm:calm', device = matchMedia('(prefers-reduced-motion: reduce)'); let chosen = store.getItem(CALM);
const calm = () => chosen == null ? device.matches : chosen === '1', showCalm = () => document.body.classList.toggle('is-calm', calm());
showCalm(); device.addEventListener('change', showCalm);
const batch = query.get('trial') === '1' ? cfg.trial.base : query.get('trial'), trialBase = cfg.trial[cfg.trial.base];
const trial = ['07', '08'].includes(batch) && cfg.trial.hosts.includes(location.hostname) ? { ...trialBase, from: [...cfg.trial[batch].from, ...trialBase.from] } : null;
if (trial) { document.body.dataset.trial = batch; for (const s of cfg.stages) s.glb = s.glb || trial.stages[s.id] || null; for (const k in trial.props) cfg.props[k] = cfg.props[k] || trial.props[k]; }

const ledger = createLedger(store, cfg), sim = {};
if (dev && query.has('coins')) ledger.resetForTest(Math.max(0, parseInt(query.get('coins'), 10) || 0));
const wallet = createSimWallet(ledger, cfg, sim), ask = createIntents(wallet, uid, cfg.wallet.timeoutMs);
const art = createArt(cfg.art, getLocale, trial), turner = createTurner(cfg.drag, calm), heard = [], audio = createAudio(cfg, store, { onPlay: dev ? e => { if (heard) heard.push({ at: clock, ...e }); } : null });

// Flow: coin (home) -> select -> play <-> paused -> result -> draw -> select or coin. Menu pages open from the bottom tabs.
let view = null, failed = false, screen = 'coin', stageAt = 0, round = null, roundId = null, lastStrike = -1, starting = false, saved = null;
let manual = false, seed = null, lost = false, dirty = true, last = performance.now(), clock = 0, tickAt = 0;
const notes = { coinNotice: ['coin.hint'], selectNotice: ['select.hint'], resultNotice: null, drawNotice: null, pauseNotice: null };
function say(id, key, vars) { notes[id] = key ? [key, vars] : null; $(id).textContent = key ? t(key, vars) : ''; }
const soundTo = slot => { if (!slot.contains(soundKey)) slot.append(soundKey); }, soundKey = $('btnSound');
function show(name) {
  screen = name; document.body.dataset.screen = name;
  $('nav').hidden = !['coin', 'select', 'menu'].includes(name); $('menuScreen').hidden = name !== 'menu'; if (name !== 'menu') { menu.close(); menu.tabs('home'); }
  $('coinScreen').hidden = name !== 'coin'; $('selectScreen').hidden = name !== 'select';
  $('paused').hidden = name !== 'paused'; $('result').hidden = name !== 'result'; $('draw').hidden = name !== 'draw';
  $('hud').hidden = name !== 'play' && name !== 'paused'; dirty = true;
  // One switch, moved to where the current screen shows it.
  $('soundTop').hidden = name !== 'coin' && name !== 'select'; if (name !== 'menu') soundTo($(name === 'paused' ? 'soundPause' : 'soundTop'));
}

// --- balances
const wallets = [...document.querySelectorAll('[data-wallet]')].map(host => {
  const coins = document.createElement('div'), credit = document.createElement('button'), plus = document.createElement('button');
  coins.className = 'mp-chip'; coins.dataset.art = credit.dataset.art = 'chip'; coins.append(document.createElement('i'), document.createElement('b')); coins.firstChild.dataset.art = 'coin'; plus.type = credit.type = 'button';
  plus.className = 'mp-plus'; plus.textContent = '+'; plus.addEventListener('click', () => go('shop')); plus.hidden = fromHub; coins.append(plus);
  credit.className = 'mp-chip is-credit'; credit.append('CREDIT', document.createElement('b')); credit.addEventListener('click', () => { if (screen === 'select' && !starting) toCoin(); });
  host.append(coins, credit); return { coins, credit, plus };
});
function balances() {
  const s = wallet.state;
  for (const w of wallets) {
    w.coins.querySelector('b').textContent = s.coins; w.credit.querySelector('b').textContent = String(s.credit).padStart(2, '0');
    w.coins.setAttribute('aria-label', `${t('wallet.coins')} ${s.coins}`); w.plus.setAttribute('aria-label', t('wallet.add')); w.credit.setAttribute('aria-label', `${t('wallet.credit')}: ${s.credit}`);
  }
  const n = s.credit; $('slotText').textContent = t(n ? 'select.title' : 'coin.insert'); $('slot').disabled = failed || (!n && s.coins < 1);
  $('coin').disabled = failed || s.coins < 1; $('start').disabled = failed || !view || starting; $('hubBack').hidden = !fromHub;
}
const coinHint = () => say('coinNotice', failed ? 'view.failed' : wallet.state.credit > 0 ? 'coin.ready' : wallet.state.coins > 0 ? 'coin.hint' : fromHub ? 'coin.emptyHub' : 'coin.empty', { n: wallet.state.credit });
function toCoin() { show('coin'); $('coin').classList.remove('is-in'); coinHint(); balances(); }
function toSelect() { show('select'); say('selectNotice', failed ? 'view.failed' : 'select.hint'); balances(); place(false); }

// --- menu pages. A stage picture is the finished card, or a snapshot of the current stage until one exists.
const shots = {};
function card(id) { const box = document.createElement('div'), c = document.createElement('canvas'); c.width = 680; c.height = 440; c.dataset.stage = id; box.className = 'mp-pic'; box.dataset.art = 'card-' + id; box.append(c); return box; }
card.paint = () => document.querySelectorAll('.mp-pic canvas').forEach(c => { const from = shots[c.dataset.stage]; if (from && !c.dataset.done) { c.getContext('2d').drawImage(from, 0, 0, c.width, c.height); c.dataset.done = '1'; } });
const menu = createMenu({
  cfg, wallet, ask, card, go, calm, onBalance: balances, soundSlot: soundTo, play: name => audio.play(name),
  setCalm(on) { chosen = on ? '1' : '0'; try { store.setItem(CALM, chosen); } catch (e) { /* this visit only */ } showCalm(); }
});
function go(name) { if (starting || inserting) return; if (name === 'home') return toCoin(); if (name === 'select') return toSelect(); const from = screen; if (screen !== 'menu') show('menu'); menu.open(name, from === 'select' ? 'select' : from === 'coin' ? 'home' : undefined); }
$('selectBack').addEventListener('click', () => go('home'));

// --- coin: tap, or drag into the slot. Releasing anywhere else changes nothing.
let inserting = false;
async function insert() {
  const coin = $('coin'); if (coin.disabled || inserting) return; inserting = true;
  coin.disabled = true; coin.classList.add('is-in'); $('slot').classList.add('is-busy'); say('coinNotice', 'coin.busy');
  const r = await ask('insertCoin'); $('slot').classList.remove('is-busy'); coin.classList.remove('is-in');
  if (r.ok) { audio.play('coin'); if (view) { view.character.play('strike'); await new Promise(f => setTimeout(f, calm() ? 0 : 520)); } inserting = false; toSelect(); } else { inserting = false; balances(); say('coinNotice', r.reason === 'network' ? 'net.retry' : 'coin.returned'); }
}
$('slot').addEventListener('click', () => { if (inserting) return; wallet.state.credit > 0 ? toSelect() : insert(); });
{
  const coin = $('coin'), slot = $('slot'); let drag = null, suppress = false;
  const over = e => { const b = slot.getBoundingClientRect(); return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top - 20 && e.clientY < b.bottom; };
  const end = () => { drag = null; coin.style.translate = ''; slot.classList.remove('is-over'); };
  coin.addEventListener('pointerdown', e => { suppress = false; drag = { x: e.clientX, y: e.clientY, moved: false }; coin.setPointerCapture(e.pointerId); });
  coin.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 8) drag.moved = true;
    if (drag.moved) { coin.style.translate = `${dx}px ${dy}px`; slot.classList.toggle('is-over', over(e)); }
  });
  coin.addEventListener('pointerup', e => { if (!drag) return; const moved = drag.moved, hit = over(e); end(); if (moved) { suppress = true; hit ? insert() : say('coinNotice', 'coin.returned'); } });
  coin.addEventListener('pointercancel', () => { if (drag) { suppress = true; end(); say('coinNotice', 'coin.returned'); } });
  coin.addEventListener('click', () => { if (suppress) { suppress = false; return; } insert(); });
}

// --- stage select: swipe, arrows, thumbnails or keyboard
const N = cfg.stages.length;
cfg.stages.forEach((s, i) => {
  $('track').append(card(s.id)); const b = document.createElement('button'), small = card(s.id), name = document.createElement('span');
  b.type = 'button'; b.className = 'mp-thumb'; b.append(small, name); b.addEventListener('click', () => choose(i)); $('thumbs').append(b);
});
function place(animate = true, offset = 0) {
  const track = $('track'); track.classList.toggle('is-drag', !animate); track.style.transform = `translateX(calc(${-stageAt * 100}% + ${offset}px))`;
  $('stageName').textContent = t('stage.' + cfg.stages[stageAt].id);
  [...$('thumbs').children].forEach((b, i) => { b.setAttribute('aria-pressed', i === stageAt); b.lastChild.textContent = t('stage.' + cfg.stages[i].id); });
}
function choose(i) { if (starting) return; stageAt = (i + N) % N; place(); }
{
  const el = $('carousel'); let g = null, eat = false;
  el.addEventListener('pointerdown', e => { eat = false; if (starting || !e.isPrimary) return; g = { id: e.pointerId, x: e.clientX, at: e.timeStamp, dx: 0, on: false }; });
  el.addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.id) return; g.dx = e.clientX - g.x;
    if (!g.on && Math.abs(g.dx) > 8) { g.on = true; el.setPointerCapture(e.pointerId); }
    const edge = (stageAt === 0 && g.dx > 0) || (stageAt === N - 1 && g.dx < 0); if (g.on) place(false, edge ? g.dx * 0.25 : g.dx);
  });
  const done = (e, cancel) => {
    if (!g || e.pointerId !== g.id) return; const { dx, on, at } = g; g = null; if (!on) return; eat = true;
    const far = Math.abs(dx) > el.clientWidth * 0.22 || Math.abs(dx) / Math.max(1, e.timeStamp - at) > 0.45;
    if (!cancel && far) stageAt = Math.min(N - 1, Math.max(0, stageAt - Math.sign(dx))); void $('track').offsetWidth; place();
  };
  el.addEventListener('pointerup', e => done(e, false)); el.addEventListener('pointercancel', e => done(e, true));
  el.addEventListener('click', e => { if (eat) { eat = false; e.stopPropagation(); } }, true);
  el.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') choose(stageAt - 1); else if (e.key === 'ArrowRight') choose(stageAt + 1); else return; e.preventDefault(); });
}
$('prev').addEventListener('click', () => choose(stageAt - 1)); $('next').addEventListener('click', () => choose(stageAt + 1));

// CREDIT is taken only after the stage is on screen and ready.
async function start() {
  if (starting || !view || screen !== 'select') return;
  if (lost) { say('selectNotice', 'view.lost'); return; }
  if (wallet.state.credit < cfg.wallet.creditPerRound) { toCoin(); return; }
  const id = cfg.stages[stageAt].id; starting = true; balances(); say('selectNotice', 'select.loading', { p: 0 });
  try { await view.loadStage(id, p => say('selectNotice', 'select.loading', { p: Math.round(p * 100) })); }
  catch (e) { starting = false; balances(); say('selectNotice', 'select.failed'); return; }
  view.clear(); view.useStage(id); turner.set(0); view.update(0.001, 0, true); view.render();
  const r = await ask('openRound', id); starting = false;
  if (!r.ok) { balances(); say('selectNotice', r.reason === 'network' ? 'net.retry' : 'select.failed'); return; }
  // A retry after a lost reply answers with the stage the round was opened on.
  if (r.stage && r.stage !== id) { stageAt = cfg.stages.findIndex(s => s.id === r.stage); place(false); starting = true; try { await view.loadStage(r.stage); view.useStage(r.stage); } catch (e) { say('selectNotice', 'net.retry'); return; } finally { starting = false; } }
  roundId = r.intent; round = createRound(cfg, seed == null ? Math.random : seeded(seed)); lastStrike = -1; saved = null;
  audio.play('start'); tickAt = 10;
  show('play'); balances(); hud(); last = performance.now(); $('view').focus({ preventScroll: true });
  if (document.hidden) pause();
}
$('start').addEventListener('click', start);

// --- result
async function settle() {
  $('again').disabled = $('toHome').hidden = true; say('resultNotice', 'result.saving'); $('again').textContent = t('result.next');
  const r = await Promise.race([wallet.settle(roundId, round.score, { counts: { ...round.counts }, combo: round.best }), new Promise(f => setTimeout(f, cfg.wallet.timeoutMs, { ok: false }))]).catch(() => ({ ok: false }));
  saved = r.ok ? r : null; $('again').disabled = false; $('toHome').hidden = !r.ok;
  if (r.ok) { $('rDraws').textContent = r.draws; $('rCarry').textContent = r.carry; say('resultNotice'); } else say('resultNotice', 'result.unsaved');
  againLabel(); balances();
}
// --- prize draw: the wallet fixes the result first, the picture only shows it.
let prize = null;
function openDraw() { prize = null; show('draw'); drawView(); say('drawNotice'); }
function drawView() {
  const left = wallet.state.draws; $('prize').dataset.result = prize ? prize.result : 'closed'; $('prize').classList.toggle('is-open', !!prize); $('prize').firstChild.dataset.art = !prize ? 'prize-closed' : prize.badge ? 'badge-' + prize.result : 'prize-empty';
  $('drawLeft').textContent = t('draw.left', { n: left }); const badge = prize && prize.badge && !prize.settled; $('drawKeep').hidden = !badge; $('drawMain').disabled = $('drawKeep').disabled = false;
  $('drawMain').textContent = badge ? t('draw.convert', { n: cfg.draw.credit[prize.result] }) : t(left > 0 ? 'draw.open' : 'draw.done');
}
$('toDraw').addEventListener('click', openDraw);
$('drawKeep').addEventListener('click', () => { prize.settled = true; drawView(); say('drawNotice', 'draw.kept'); audio.play('tap'); });
$('drawMain').addEventListener('click', async () => {
  const badge = prize && prize.badge && !prize.settled; if (!badge && wallet.state.draws < 1) { wallet.state.credit > 0 ? toSelect() : toCoin(); return; }
  $('drawMain').disabled = $('drawKeep').disabled = true; say('drawNotice', badge ? 'shop.busy' : 'draw.busy');
  const r = badge ? await ask('redeem', prize.badge) : await ask('draw'); if (r.ok) { if (badge) prize.settled = true; else prize = { ...r }; }
  if (r.ok) audio.play(badge ? 'coin' : r.badge ? 'badge' : 'empty');
  drawView(); balances(); say('drawNotice', !r.ok ? (r.reason === 'network' ? 'net.retry' : 'draw.used') : badge ? 'draw.converted' : r.badge ? 'badge.' + r.result : 'draw.empty', r);
});
function againLabel() {
  const n = wallet.state.draws; $('toDraw').hidden = !saved || n < 1; $('toDraw').textContent = t('result.draw', { n }); $('again').dataset.art = $('toDraw').hidden ? 'button' : 'button-quiet';
  $('again').textContent = t(!saved ? 'result.retry' : wallet.state.credit > 0 ? 'result.next' : 'result.coin'); }
function finish() {
  turner.cancel(); $('finalScore').textContent = round.score; $('rDraws').textContent = $('rCarry').textContent = '–';
  $('rWood').textContent = round.counts.wood; $('rGold').textContent = round.counts.gold; $('rRat').textContent = round.counts.rat;
  view.clear(); $('pops').replaceChildren(); audio.play('end'); show('result'); settle();
}
$('again').addEventListener('click', () => { if (!saved) settle(); else if (wallet.state.credit > 0) toSelect(); else toCoin(); });
// Without a voice file the mouth follows a short viseme track: [seconds, mouthClose, jawOpen, mouthWide, mouthRound].
const LINE = [[0, 1, 0, 0, 0], [.08, 0, .5, .6, 0], [.2, 0, .3, 0, .9], [.36, 1, 0, 0, 0], [.46, 0, 1, .3, 0], [.7, 0, .4, 0, .7], [.9, 1, 0, 0, 0]];
$('keyart').addEventListener('click', () => { if (view) view.character.say(LINE); });
$('toHome').addEventListener('click', () => { if (saved) toCoin(); });
$('hubBack').addEventListener('click', () => { history.length > 1 ? history.back() : location.assign('../../index.html'); });

// --- play
// A suspended context keeps skill sounds in step with the frozen picture.
function pause() { if (screen === 'play' && !manual) { turner.cancel(); if (audio.context) audio.context.suspend(); show('paused'); $('resume').focus(); } }
function resume() { if (screen === 'paused' && !lost) { audio.unlock(); show('play'); last = performance.now(); $('view').focus({ preventScroll: true }); } }
$('btnPause').addEventListener('click', () => pause()); $('resume').addEventListener('click', resume);
const soundButton = () => { $('btnSound').setAttribute('aria-pressed', audio.on); $('btnSound').dataset.art = audio.on ? 'sound-on' : 'sound-off'; }; soundButton();
$('btnSound').addEventListener('click', () => { audio.set(!audio.on); soundButton(); if (audio.on && screen !== 'paused') audio.play('tap'); });
for (const type of ['pointerup', 'keydown']) addEventListener(type, () => { if (screen !== 'paused') audio.unlock(); }, true);
addEventListener('click', e => { if (screen !== 'play' && screen !== 'paused' && e.target.closest('.mp-plus,.mp-link,.mp-arrow,.mp-thumb,.mp-main,.mp-back,.mp-nav button,.mp-kinds button,.mp-small,.mp-switch,.mp-row.is-link:not(.mp-pack),.is-credit')) audio.play('tap'); }, true);
const set = (el, v) => { v = String(v); if (el.textContent !== v) el.textContent = v; };
function skillButtons() {
  $('skills').replaceChildren(...cfg.skills.map(k => {
    const b = document.createElement('button'), i = document.createElement('i'), s = document.createElement('small'); b.type = 'button'; b.className = 'mp-skill'; b.dataset.skill = k.id;
    i.dataset.art = 'skill-' + k.id; i.textContent = t('skill.' + k.id); s.textContent = k.cost; b.append(i, s); b.setAttribute('aria-label', `${t('skill.' + k.id)}, ${k.cost} MP`);
    b.addEventListener('click', () => { cast(k.id); $('view').focus({ preventScroll: true }); }); return b;
  }));
}
function hud() {
  const left = Math.max(0, Math.ceil(cfg.round.seconds - round.t - 1e-6));
  set($('score'), round.score); set($('time'), `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`); set($('combo'), round.combo);
  $('hudCombo').classList.toggle('is-off', round.combo < 2); $('hudTime').classList.toggle('is-last', left <= 10);
  const mp = Math.floor(round.mp + 1e-6); $('mpFill').style.transform = `scaleX(${round.mp / cfg.mp.max})`; set($('mpText'), `MP ${mp}/${cfg.mp.max}`); $('mpBar').setAttribute('aria-valuenow', mp);
  [...$('skills').children].forEach((b, i) => { b.disabled = round.mp < cfg.skills[i].cost || round.freeze > 0; });
  const half = Math.atan(Math.tan(cfg.camera.fov * Math.PI / 360) * view.camera.aspect) * 180 / Math.PI, off = round.targets.map(x => x.yaw - view.yaw);
  $('edgeL').hidden = !off.some(d => d < -half); $('edgeR').hidden = !off.some(d => d > half);
}
function onHit(e) {
  const at = view.hit(e.target, e.kind); if (!at) return; audio.play(e.kind === 'rat' ? 'rat' : 'wood', { rate: e.kind === 'gold' ? 1.15 : 1 }); if (e.kind === 'gold') audio.play('gold');
  const p = view.project(at);
  if (p.front && p.x > 0 && p.x < 1) { const el = document.createElement('span'); el.className = 'mp-pop is-' + e.kind; el.textContent = (e.points > 0 ? '+' : '−') + Math.abs(e.points); el.style.left = Math.min(0.9, Math.max(0.1, p.x)) * 100 + '%'; el.style.top = p.y * 100 + '%'; $('pops').append(el); el.addEventListener('animationend', () => el.remove()); }
  if (e.kind !== 'rat') view.bump(e.kind);
}
function hitAt(x, y) {
  if (screen !== 'play' || round.freeze > 0 || (lastStrike >= 0 && round.t - lastStrike < cfg.strike.cooldown)) return null;
  const p = view.pick(x, y), claim = p.id && round.strike(p.id, p.part); lastStrike = round.t;
  view.strike(p.point, claim ? claim.at - round.t : 0.12); audio.play('whoosh'); return { ...p, claimed: !!claim };
}
function cast(id) { if (screen !== 'play') return; const r = round.skill(id, view.yaw); if (r) { view.cast(id, r.band, r.hits); audio.play(id, { delay: id === 'wave' ? r.skill.launch : 0 }); hud(); } }
{
  const el = $('view'), box = () => el.getBoundingClientRect();
  el.addEventListener('pointerdown', e => { if (screen === 'play' && e.isPrimary && e.button === 0 && turner.down(e.pointerId, e.clientX, e.clientY, e.timeStamp, el.clientWidth, e.pointerType === 'touch')) el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => turner.move(e.pointerId, e.clientX, e.clientY, e.timeStamp));
  el.addEventListener('pointerup', e => { if (turner.up(e.pointerId, e.timeStamp)) { const b = box(); hitAt((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); } });
  el.addEventListener('pointercancel', () => turner.cancel());
  el.addEventListener('lostpointercapture', e => { if (turner.active === e.pointerId) turner.cancel(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (menu.asking) menu.closeConfirm(); else if (screen === 'menu') menu.back(); else screen === 'paused' ? resume() : pause(); return; }
    if (screen !== 'play' || e.ctrlKey || e.altKey || e.metaKey) return; const n = '123'.indexOf(e.key);
    if (e.key === 'ArrowLeft') turner.nudge(-cfg.drag.keyStep); else if (e.key === 'ArrowRight') turner.nudge(cfg.drag.keyStep);
    else if (e.key === ' ' && e.target === el) hitAt(cfg.crosshair.x, cfg.crosshair.y); else if (n >= 0) cast(cfg.skills[n].id); else return;
    e.preventDefault();
  });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }); addEventListener('blur', pause);

function step(dt) {
  if (screen !== 'play') return;
  const angle = turner.step(dt), frozen = round.freeze > 0;
  view.update(dt, angle, frozen);
  for (const e of round.tick(dt, view.yaw)) { if (e.type === 'spawn') view.spawn(e.target); else if (e.type === 'leave') view.leave(e.target.id); else if (e.type === 'hit') onHit(e); }
  clock += dt; const left = Math.ceil(cfg.round.seconds - round.t); if (left <= tickAt && left > 0) { tickAt = left - 1; audio.play('last'); }
  hud(); if (round.over) finish();
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
  if (manual || !view || document.hidden || lost) return;
  // Menus cover the canvas, so nothing is drawn there; a paused round keeps its last picture.
  if (screen === 'play') { step(dt); view.render(); } else if (dirty && screen === 'paused') { view.render(); dirty = false; }
  else if (screen === 'coin' && !art.has('keyart') && (!calm() || dirty)) { view.renderLobby(dt, $('keyart').offsetTop, $('keyart').offsetHeight); dirty = false; }
}
function resize() { if (!view) return; const el = $('stage'); view.resize(el.clientWidth, el.clientHeight); dirty = true; if (screen === 'play' || screen === 'paused') view.render(); }

document.addEventListener('ev:locale', () => { art.refresh(); skillButtons(); menu.tabs('home'); menu.refresh(); balances(); place(false); againLabel(); drawView(); for (const id in notes) $(id).textContent = notes[id] ? t(...notes[id]) : ''; if (round && view) hud(); });
apply(); toCoin(); const pictures = art.refresh();
try {
  const { createScene } = await import('./scene.js'), canvas = $('view');
  view = await createScene(canvas, cfg, { calm, onJab: () => audio.play('whoosh', { gain: 0.7, rate: 1.25 }) });
  const picture = gone => { lost = gone; if (gone) pause(); else resize(); $('resume').disabled = gone; say('pauseNotice', gone ? 'view.lost' : null); if (screen === 'select') say('selectNotice', gone ? 'view.lost' : 'select.hint'); };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); picture(true); }); canvas.addEventListener('webglcontextrestored', () => picture(false));
  new ResizeObserver(resize).observe($('stage')); resize(); balances(); requestAnimationFrame(frame);
  await pictures;
  // Cards show the real stage; one that fails to load stays blank and is retried on START.
  for (let i = 0; i < N; i++) {
    await new Promise(r => setTimeout(r, 0)); if (screen === 'play' || starting) { i--; await new Promise(r => setTimeout(r, 300)); continue; }
    const id = cfg.stages[i].id; if (art.has('card-' + id)) continue;
    try { await view.loadStage(id); if (screen === 'play' || starting) { i--; continue; } const c = document.createElement('canvas'); c.width = 680; c.height = 440; view.snapshot(id, c); shots[id] = c; card.paint(); } catch (e) { /* retried on START */ }
  }
  document.body.dataset.cards = 'ready';
} catch (e) { failed = true; if (dev) console.error(e); say('selectNotice', 'view.failed'); coinHint(); balances(); }

// Deterministic control for tests and camera captures; never exposed without ?dev=1.
if (dev) window.MeowPalm = {
  cfg, ledger, wallet, sim, menu, calm, turner, audio, art, heard, get clock() { return clock; }, get view() { return view; }, get round() { return round; }, get screen() { return screen; }, get stage() { return cfg.stages[stageAt].id; },
  manual(on) { manual = on; }, seed(n) { seed = n; }, step(dt) { step(dt); view.render(); }, hitAt, cast, choose
};
