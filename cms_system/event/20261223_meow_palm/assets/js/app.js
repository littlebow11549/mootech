import { createPoints } from './points.js';
import { createBuzz } from './buzz.js';
import { CONFIG as cfg } from './config.js';
import { challenge, createLedger, createRound, locate, party, partyShare, reached, seenFrom, seeded } from './state.js';
import { createSimWallet, createIntents } from './wallet.js';
import { createTurner } from './input.js';
import { createWalker } from './walk.js';
import { createAudio } from './audio.js';
import { createArt } from './art.js';
import { skinCabinet } from './ui.js';
import { t, apply, rename, getLocale } from './i18n.js';
import { createMenu } from './menu.js';
import { createReveal } from './reveal.js';
import { createGuardDisplay } from './guard-display.js';
import { createVault } from './vault.js';

const $ = id => document.getElementById(id);
const query = new URLSearchParams(location.search), dev = query.get('dev') === '1', fromHub = query.get('from') === 'game-center';
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
let store; try { store = localStorage; store.getItem('x'); } catch (e) { const m = {}; store = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }

// Reduced motion follows the device until the player sets it here.
const CALM = 'meow-palm:calm', device = matchMedia('(prefers-reduced-motion: reduce)'); let chosen = store.getItem(CALM);
const calm = () => chosen == null ? device.matches : chosen === '1', showCalm = () => { document.body.classList.toggle('is-calm', calm()); document.body.classList.toggle('is-still', chosen === '1'); };
showCalm(); device.addEventListener('change', showCalm);
for (const i of cfg.items.list) i.shown = !!i.glb;
// ?party=demo opens the unfinished party stage, with stand-ins for the art that is still being made.
if (query.get('party') === 'demo') cfg.party.open = true;
if (cfg.party.open) { cfg.stages.push(cfg.party.stage); }
if (fromHub) cfg.party.takesCredit = true;
const batch = query.get('trial') === '1' ? cfg.trial.latest : query.get('trial');
const chain = []; for (let k = /^\d\d$/.test(batch) && cfg.trial[batch] && cfg.trial.hosts.includes(location.hostname) ? batch : null; k; k = cfg.trial[k].with) chain.push(k);
const trial = chain.length ? chain.map(k => cfg.trial[k]).reduce((a, b) => ({ ...b, ...a, from: [...(a.from || []), ...(b.from || [])] }), {}) : null;
if (trial) { if (trial.names) rename('title', trial.names); if (trial.rewards && !cfg.rewards.list.length) cfg.rewards = trial.rewards; }

// First or third person: a choice kept for the next visit, used by the next stage entered.
const VIEW = 'meow-palm:view', views = cfg.views.list; let seen = views.includes(store.getItem(VIEW)) ? store.getItem(VIEW) : cfg.views.start; const behind = () => seen !== 'first', nextView = () => views[(views.indexOf(seen) + 1) % views.length];

const ledger = createLedger(store, cfg), sim = {};
if (dev && query.has('coins')) ledger.resetForTest(Math.max(0, parseInt(query.get('coins'), 10) || 0));
ledger.collect();
const wallet = createSimWallet(ledger, cfg, sim), ask = createIntents(wallet, uid, cfg.wallet.timeoutMs);
if (query.get('ui') !== 'old') skinCabinet(cfg.ui);
const art = createArt(cfg.art, getLocale, trial), turner = createTurner(cfg.drag, calm), walker = createWalker(cfg.walk), heard = [], audio = createAudio(cfg, store, { onPlay: dev ? e => { if (heard) heard.push({ at: clock, ...e }); } : null });

// Flow: coin (home) -> select -> load -> ready (3, 2, 1) -> play <-> paused -> result -> draw -> select or coin. Menu pages open from the bottom tabs; the badge vault from a tab, the shop or the draw.
let view = null, failed = false, screen = 'coin', stageAt = 0, round = null, roundId = null, lastStrike = -1, starting = false, saved = null;
let manual = false, seed = null, lost = false, dirty = true, last = performance.now(), clock = 0, tickAt = 0;
const notes = { coinNotice: ['coin.hint'], selectNotice: ['select.hint'], resultNotice: null, drawNotice: null, pauseNotice: null };
function say(id, key, vars) { notes[id] = key ? [key, vars] : null; $(id).textContent = key ? t(key, vars) : ''; }
const soundTo = slot => { if (!slot.contains(soundKey)) slot.append(soundKey); }, soundKey = $('btnSound');
// The stage on offer plays its own track from the choice on, through the loading screen and into the round. Stages skipped on the way are not downloaded.
let tuning = 0;
function tune(name, wait = 0) { clearTimeout(tuning); const play = () => audio.score(['select', 'load', 'ready', 'play'].includes(name) ? cfg.stages[stageAt].id : 'menu'); if (wait) tuning = setTimeout(play, wait); else play(); }
function show(name) {
  if (name !== 'paused') tune(name);
  // A stick already held during the countdown keeps its hold when the clock starts.
  if (!(screen === 'ready' && name === 'play')) { walker.stop(); stick.release(); } screen = name; document.body.dataset.screen = name; $('gate').hidden = name !== 'load' && name !== 'ready';
  $('stick').hidden = $('viewKey').hidden = !walker.area || !['ready', 'play'].includes(name); if (!['ready', 'play'].includes(name)) mouse.release();
  $('nav').hidden = !['coin', 'select', 'menu'].includes(name); $('menuScreen').hidden = name !== 'menu'; if (name !== 'menu') { menu.close(); menu.tabs('home'); }
  $('coinScreen').hidden = name !== 'coin'; $('selectScreen').hidden = name !== 'select';
  $('paused').hidden = name !== 'paused'; $('result').hidden = name !== 'result'; $('draw').hidden = name !== 'draw'; $('vault').hidden = name !== 'vault';
  $('hud').hidden = !['ready', 'play', 'paused'].includes(name); dirty = true;
  // One switch, moved to where the current screen shows it.
  const topSound = $('soundTop'); topSound.hidden = name !== 'coin' && name !== 'select';
  if (name === 'coin' || name === 'select') $(name === 'coin' ? 'coinScreen' : 'selectScreen').querySelector('.mp-marquee').append(topSound);
  if (name !== 'menu') soundTo($(name === 'paused' ? 'soundPause' : 'soundTop'));
}

// --- the stick: its own finger, so the other hand can turn the view and strike at the same time
const stick = (() => {
  const el = $('stick'), knob = el.firstElementChild; let id = null;
  const release = () => { id = null; el.classList.remove('is-held'); knob.style.translate = ''; walker.push(0, 0); };
  const steer = e => { if (e.pointerId !== id) return; const b = el.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, r = Math.max(b.width * 0.32, Math.hypot(x, y)); walker.push(x / r, -y / r); knob.style.translate = `${x / r * 24}px ${y / r * 24}px`; };
  el.addEventListener('pointerdown', e => { if (id !== null || e.button !== 0) return; id = e.pointerId; el.classList.add('is-held'); el.setPointerCapture(id); steer(e); });
  el.addEventListener('pointermove', steer); for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, e => { if (e.pointerId === id) release(); });
  return { release };
})();

// --- balances
const wallets = [...document.querySelectorAll('[data-wallet]')].map(host => {
  const coins = document.createElement('div'), credit = document.createElement('button'), plus = document.createElement('button');
  coins.className = 'mp-chip'; coins.dataset.art = credit.dataset.art = 'chip'; coins.append(document.createElement('i'), document.createElement('b')); coins.firstChild.dataset.art = 'coin'; plus.type = credit.type = 'button';
  plus.className = 'mp-plus'; plus.textContent = '+'; plus.addEventListener('click', () => go('shop')); plus.hidden = fromHub; coins.append(plus);
  credit.className = 'mp-chip is-credit'; credit.append('CREDIT', document.createElement('b')); credit.addEventListener('click', () => { if (screen === 'select' && !starting) toCoin(); });
  // The records entry sits between the two counters on the machine itself.
  const entry = document.createElement('button'); entry.type = 'button'; entry.className = 'mp-entry'; entry.dataset.art = 'button'; entry.dataset.i18n = 'nav.history'; entry.addEventListener('click', () => go('history'));
  host.append(coins, ...(host.closest('#coinScreen') ? [entry] : []), credit); return { coins, credit, plus };
});
// The Game Center has no shop, so there the slot hands out the starting coins again once everything is spent.
const spent = () => fromHub && wallet.state.coins < 1 && wallet.state.credit < 1;
function balances() {
  const s = wallet.state;
  for (const w of wallets) {
    w.coins.querySelector('b').textContent = s.coins; w.credit.querySelector('b').textContent = String(s.credit).padStart(2, '0');
    w.coins.setAttribute('aria-label', `${t('wallet.coins')} ${s.coins}`); w.plus.setAttribute('aria-label', t('wallet.add')); w.credit.setAttribute('aria-label', `${t('wallet.credit')}: ${s.credit}`);
  }
  const n = s.credit; $('slotText').textContent = spent() ? t('coin.refill', { n: cfg.wallet.startCoins }) : t(n ? 'select.title' : 'coin.insert'); $('slot').disabled = failed || (!n && s.coins < 1 && !spent());
  $('coin').disabled = failed || s.coins < 1; $('coinTen').disabled = failed || s.coins < 1 || inserting; $('coinTen').classList.toggle('is-short', s.coins < cfg.wallet.coinsAtOnce); $('start').disabled = failed || !view || starting; $('hubBack').hidden = !fromHub;
}
// Coins in a row toward challenge mode; a round in between starts the count again.
{ const host = $('streak').lastChild; for (let i = 0; i < cfg.challenge.coins; i++) { const c = document.createElement('i'); c.dataset.art = 'coin'; host.append(c); } }
function streakView(n = wallet.state.streak) {
  const on = n > 0 && !failed; $('streak').hidden = !on; $('coinNotice').hidden = on; if (!on) return;
  $('streak').firstChild.textContent = n < cfg.challenge.coins ? t('challenge.left', { n: cfg.challenge.coins - n }) : t('challenge.open'); [...$('streak').lastChild.children].forEach((c, i) => c.classList.toggle('is-on', i < n));
}
// The mode of the next round. A ticket is offered first, and can be kept for later.
// What a party costs now, and the wording that names CREDIT where it is accepted.
const partyCost = () => partyShare(cfg, wallet.state), partyWord = key => cfg.party.takesCredit ? key + 'Hub' : key;
// The party has a stage of its own and is the only mode there; the other stages offer the normal round and the challenge.
const atParty = () => cfg.stages[stageAt].id === cfg.party.stage.id, locked = () => atParty() && !wallet.state.passes;
let wanted = 'challenge'; const modeNow = () => atParty() ? 'party' : wanted === 'challenge' && wallet.state.tickets > 0 ? 'challenge' : 'normal';
const partyKey = () => { $('partyCoins').hidden = !cfg.party.open || failed; $('partyCoins').disabled = inserting; const [name, ...cost] = (wallet.state.passes ? t('party.go') : t(partyWord('party.buy'), { n: cfg.party.coins })).split('\n'); $('partyCoins').firstChild.textContent = name; $('partyCoins').lastChild.textContent = cost.join('\n'); $('partyCoins').classList.toggle('is-two', cost.length > 1); $('partyCoins').dataset.art = wallet.state.passes ? 'party-ticket-own' : 'party-ticket'; $('partyCoins').parentNode.classList.toggle('has-party', cfg.party.open); };
const lockWords = () => { const n = cfg.party.coins, m = partyCost().short; return m > 0 ? [partyWord('party.lockedShort'), { n, m }] : [partyWord('party.locked'), { n }]; };
const price = () => { $('start').lastElementChild.textContent = locked() ? t('party.need', { n: cfg.party.coins }) : atParty() ? t('party.pass') : '1 CREDIT'; };
function modesView() {
  const { tickets, passes } = wallet.state, fun = atParty(), on = (tickets > 0 || cfg.party.open) && !failed, key = m => $('modes').querySelector(`[data-mode=${m}]`); $('modes').hidden = !on; $('selectNotice').hidden = on; if (on) art.want('modes'); key('challenge').textContent = t('challenge.name'); key('normal').hidden = fun; key('challenge').hidden = fun || !tickets; $('modes').classList.toggle('is-one', fun || !tickets); for (const box of document.querySelectorAll('.mp-pic[data-party]')) { const a = 'card-party' + (passes ? '' : '-locked'); if (box.dataset.art !== a) box.dataset.art = a; } key('party').textContent = t('party.name'); key('party').hidden = !fun;
  $('lockTip').hidden = !locked(); if (locked()) $('lockTip').lastChild.textContent = t(...lockWords());
  for (const b of $('modes').children) { const on = b.dataset.mode === modeNow() && !locked(); b.setAttribute('aria-pressed', on); b.dataset.art = 'mode-' + b.dataset.mode + (on ? '-on' : ''); } price();
}
for (const b of $('modes').children) b.addEventListener('click', () => { if (starting) return; wanted = b.dataset.mode; modesView(); });
const coinHint = () => say('coinNotice', failed ? 'view.failed' : wallet.state.credit > 0 ? 'coin.ready' : wallet.state.coins > 0 ? 'coin.hint' : fromHub ? 'coin.emptyHub' : 'coin.empty', { n: spent() ? cfg.wallet.startCoins : wallet.state.credit });
function toCoin() { clearTimeout(onward); show('coin'); $('coin').classList.remove('is-in', 'is-next'); $('coinDrop').hidden = true; coinHint(); streakView(); balances(); partyKey(); }
function toSelect() { clearTimeout(onward); $('unlocked').hidden = true; show('select'); say('selectNotice', failed ? 'view.failed' : 'select.hint'); modesView(); balances(); place(false); rails(cfg.stages[stageAt].id); }

// --- menu pages. A stage picture is the finished card, or a snapshot of the current stage until one exists.
const shots = {};
function card(id) { const box = document.createElement('div'), c = document.createElement('canvas'); c.width = 680; c.height = 440; c.dataset.stage = id; box.className = 'mp-pic'; box.dataset.art = 'card-' + id; if (id === cfg.party.stage.id) box.dataset.party = ''; box.append(c); return box; }
card.paint = () => document.querySelectorAll('.mp-pic canvas').forEach(c => { const from = shots[c.dataset.stage]; if (from && !c.dataset.done) { c.getContext('2d').drawImage(from, 0, 0, c.width, c.height); c.dataset.done = '1'; } });
const menu = createMenu({
  cfg, wallet, ask, card, go, calm, onBalance: balances, play: name => audio.play(name),
  setCalm(on) { chosen = on ? '1' : '0'; try { store.setItem(CALM, chosen); } catch (e) { /* this visit only */ } showCalm(); }
});
// The vault returns to wherever it was opened: the draw, the shop, or one of the two machine screens.
let vaultFrom = 'coin';
const vault = createVault({ cfg, wallet, ask, art, audio, calm, onBalance: balances, leave() { balances(); if (vaultFrom === 'draw') { show('draw'); drawView(); } else if (vaultFrom === 'select') toSelect(); else if (vaultFrom === 'shop') go('shop'); else toCoin(); } });
function toVault(tier) { vaultFrom = screen === 'draw' || screen === 'select' ? screen : screen === 'menu' && menu.page === 'shop' ? 'shop' : 'coin'; show('vault'); vault.open(tier); }
// Coins are sold by the shop of the site around the game, or by the v2 shop when the game stands alone. ?dev=1&shop=page opens the built-in page.
const ownShop = cfg.wallet.shop === 'page' || (dev && query.get('shop') === 'page');
function toShop() {
  const url = new URL('../../v2/site/mall.html', location.href); let host = window;
  try { const at = new URL(parent.location.href); if (parent !== window && at.origin === location.origin && /\/(?:v[\d.]+|archived-design-\d+)\/site(?:-mobile)?\/[^/]*$/.test(at.pathname)) { host = parent; url.pathname = new URL('mall.html', at).pathname; if (at.searchParams.has('skin')) url.searchParams.set('skin', at.searchParams.get('skin')); } } catch (e) { /* cross-origin host */ }
  url.searchParams.set('event', 'meow_palm'); url.searchParams.set('lang', getLocale()); host.location.assign(url.href);
}
// Orders left by that shop, also from another tab or when the browser brings this page back.
const collect = () => { if (ledger.collect()) { balances(); if (screen === 'coin') coinHint(); } };
addEventListener('storage', e => { if (e.key === cfg.mall.coinOrders.orders) collect(); }); addEventListener('pageshow', collect);
function go(name) { if (name === 'shop' && !ownShop && !(starting || inserting || vault.busy)) return toShop(); if (starting || inserting || menu.locked || vault.busy) return; if (name === 'collection') return toVault(); if (name === 'home') return toCoin(); if (name === 'select') return toSelect(); if (['rules', 'history'].includes(name)) art.want('arrow'); if (name === 'rules') { art.want('guide'); art.want('modes'); art.want('result'); } const from = screen; if (screen !== 'menu') show('menu'); menu.open(name, from === 'select' ? 'select' : from === 'coin' ? 'home' : undefined); }
$('selectBack').addEventListener('click', () => go('home'));

// --- coin: tap, or drag into the slot. Releasing anywhere else changes nothing.
// After a coin the machine waits a moment for the next one, then goes on to the stages.
let inserting = false, onward = 0;
// Plays the coin into the slot, or back out of it, and resolves when it is through. A page in the background gets no animation events, so a timer ends it too.
function dropCoin(from, back = false, coin = $('coin')) {
  const box = $('coinDrop'), home = coin.offsetLeft + coin.offsetWidth / 2 - box.parentNode.clientWidth / 2; box.hidden = true; box.classList.toggle('is-back', back); box.style.setProperty('--x', home + (back ? 0 : from.x) + 'px'); box.style.setProperty('--y', (back ? 0 : from.y) + 'px'); void box.offsetWidth; box.hidden = false;
  return new Promise(done => { box.firstElementChild.addEventListener('animationend', done, { once: true }); setTimeout(done, calm() ? 30 : 1100); });
}
async function opened() { wanted = 'challenge'; $('unlocked').lastChild.textContent = t('challenge.how', { n: cfg.challenge.score }); $('unlocked').hidden = false; audio.play('badge'); await new Promise(f => setTimeout(f, cfg.challenge.call)); }
async function insert(from = { x: 0, y: 0 }) {
  const coin = $('coin'); if (coin.disabled || inserting) return; inserting = true; clearTimeout(onward);
  coin.disabled = $('coinTen').disabled = true; coin.classList.add('is-in'); $('slot').classList.add('is-busy'); if ($('streak').hidden) say('coinNotice', 'coin.busy');
  const [r] = await Promise.all([ask('insertCoin'), dropCoin(from)]); $('slot').classList.remove('is-busy'); if (!r.ok) await dropCoin(from, true);
  $('coinDrop').hidden = true; coin.classList.remove('is-in', 'is-next'); if (r.ok) { void coin.offsetWidth; coin.classList.add('is-next'); }
  if (r.ok) { audio.play('coin', { late: 1.5 }); balances(); streakView();
    if (r.ticket) { await opened(); inserting = false; return toSelect(); }
    inserting = false; balances(); onward = setTimeout(() => { if (screen === 'coin' && !inserting) toSelect(); }, wallet.state.coins > 0 ? cfg.challenge.linger : 520);
  } else { inserting = false; balances(); $('streak').hidden = true; $('coinNotice').hidden = false; say('coinNotice', r.reason === 'network' ? 'net.retry' : 'coin.returned'); }
}
// Several coins at once: the pile gives them one after another, and the lamps, the CREDIT and the balance follow each coin.
async function insertTen(from = { x: 0, y: 0 }) {
  const many = cfg.wallet.coinsAtOnce, pile = $('coinTen'), { coins, credit, streak } = wallet.state; if (pile.disabled || inserting) return;
  if (coins < many) { $('streak').hidden = true; $('coinNotice').hidden = false; return say('coinNotice', 'coin.short', { n: many - coins }); }
  inserting = true; clearTimeout(onward); $('coin').disabled = pile.disabled = true; partyKey(); $('slot').classList.add('is-busy');
  const count = i => { streakView(Math.min(cfg.challenge.coins, streak + i)); for (const w of wallets) { w.coins.querySelector('b').textContent = coins - i; w.credit.querySelector('b').textContent = String(credit + i * cfg.wallet.creditPerCoin).padStart(2, '0'); } pile.classList.remove('is-give'); void pile.offsetWidth; pile.classList.add('is-give'); };
  const [r] = await Promise.all([ask('insertCoin', many), pour(many, many, pile, count, from)]); $('slot').classList.remove('is-busy'); pile.classList.remove('is-give'); if (!r.ok) await dropCoin({ x: 0, y: 0 }, true, pile); $('coinDrop').hidden = true;
  if (r.ok) { balances(); await opened(); } inserting = false; balances(); partyKey(); if (r.ok) return toSelect();
  $('streak').hidden = true; $('coinNotice').hidden = false; say('coinNotice', r.reason === 'network' ? 'net.retry' : 'coin.returned');
}
// A run of coins, counted in the window above the slot.
async function pour(total, runs, from, each, first) {
  const box = $('coinDrop'), was = $('slotText').textContent; box.style.setProperty('--drop', '.24s');
  for (let i = 1; i <= runs; i++) { audio.play('coin', { late: 1.5 }); $('slotText').textContent = `${Math.round(total * i / runs)} / ${total}`; await dropCoin(i === 1 ? first : { x: 0, y: 0 }, false, from); each(i); }
  box.style.removeProperty('--drop'); box.hidden = true; setTimeout(() => { $('slotText').textContent = was; }, 900);
}
// All the coins of a party in one go. Short of coins, the shop is next.
async function insertParty(from = { x: 0, y: 0 }) {
  if (inserting || starting) return; if (wallet.state.passes) { inserting = true; clearTimeout(onward); $('coin').disabled = $('coinTen').disabled = true; $('slot').classList.add('is-busy'); const back = await insertPass(null, from); $('slot').classList.remove('is-busy'); inserting = false; toParty(); return back(); } if (partyCost().short) { say('coinNotice', partyWord('party.short'), { n: partyCost().short }); $('streak').hidden = true; $('coinNotice').hidden = false; return; }
  inserting = true; partyKey(); clearTimeout(onward); $('slot').classList.add('is-busy'); $('coin').disabled = $('coinTen').disabled = true; const [r, back] = await Promise.all([ask('insertParty'), insertPass(partyCost(), from)]); $('slot').classList.remove('is-busy'); balances();
  if (!r.ok) { back(); balances(); inserting = false; partyKey(); say('coinNotice', r.reason === 'network' ? 'net.retry' : 'coin.returned'); return; }
  audio.play('badge'); $('unlocked').firstChild.textContent = t('party.open'); $('unlocked').lastChild.textContent = t('party.how', { n: cfg.party.seconds }); $('unlocked').hidden = false; await new Promise(f => setTimeout(f, cfg.challenge.call)); $('unlocked').firstChild.textContent = t('challenge.open'); inserting = false; toParty(); back();
}
// The pass itself goes into the slot; bought just now, its coins are counted off meanwhile.
async function insertPass(cost, from) {
  const key = $('partyCoins'), box = $('passDrop'), { coins, credit } = wallet.state, copy = key.cloneNode(true); copy.removeAttribute('id'); copy.tabIndex = -1; copy.disabled = false; copy.classList.remove('is-held'); box.style.setProperty('--x', from.x + 'px'); box.style.setProperty('--y', from.y + 'px'); box.replaceChildren(copy, document.createElement('b')); key.style.visibility = 'hidden'; box.hidden = false;
  const count = async () => { for (let i = 1; cost && i <= 6; i++) { if (!calm()) await new Promise(f => setTimeout(f, 110)); audio.play('coin', { late: 1.5, gain: 0.6 }); const paid = Math.round((cost.coins + cost.credit) * i / 6), c = Math.min(paid, cost.coins); for (const w of wallets) { w.coins.querySelector('b').textContent = coins - c; w.credit.querySelector('b').textContent = String(credit - paid + c).padStart(2, '0'); } } };
  await Promise.all([count(), new Promise(done => { copy.addEventListener('animationend', done, { once: true }); setTimeout(done, calm() ? 30 : 1700); })]); audio.play('coin', { late: 1.5 });
  return () => { box.hidden = true; box.replaceChildren(); key.style.visibility = ''; };
}
function toParty() { stageAt = cfg.stages.findIndex(s => s.id === cfg.party.stage.id); toSelect(); }
async function refill() {
  inserting = true; $('slot').classList.add('is-busy'); const r = await ask('refill'); $('slot').classList.remove('is-busy'); inserting = false;
  balances(); if (r.ok) { audio.play('badge'); coinHint(); } else say('coinNotice', 'net.retry');
}
$('slot').addEventListener('click', () => { if (inserting) return; if (spent()) return refill(); wallet.state.credit > 0 ? toSelect() : insert(); });
// The coin, the pile and the pass can each be tapped or dragged; `use` gets how far from its place it was let go.
{
  const slot = $('slot'), over = e => { const b = slot.getBoundingClientRect(); return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top - 20 && e.clientY < b.bottom; };
  const drags = (el, use) => {
    let drag = null, suppress = false; const end = () => { drag = null; el.style.translate = ''; el.classList.remove('is-held'); slot.classList.remove('is-over'); }, home = () => { suppress = true; $('streak').hidden = true; $('coinNotice').hidden = false; say('coinNotice', 'coin.returned'); };
    el.addEventListener('pointerdown', e => { suppress = false; drag = { x: e.clientX, y: e.clientY, moved: false }; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 8) drag.moved = true;
      if (drag.moved) { el.classList.add('is-held'); el.style.translate = `${dx}px ${dy}px`; slot.classList.toggle('is-over', over(e)); }
    });
    el.addEventListener('pointerup', e => { if (!drag) return; const moved = drag.moved, hit = over(e), from = { x: e.clientX - drag.x, y: e.clientY - drag.y }; end(); if (!moved) return; if (hit) { suppress = true; use(from); } else home(); });
    el.addEventListener('pointercancel', () => { if (drag) { end(); home(); } });
    el.addEventListener('click', () => { if (suppress) { suppress = false; return; } use(); });
  };
  drags($('coin'), insert); drags($('coinTen'), insertTen); drags($('partyCoins'), insertParty);
}

// --- stage select: swipe, arrows, thumbnails or keyboard
const N = cfg.stages.length;
cfg.stages.forEach((s, i) => {
  $('track').append(card(s.id)); const b = document.createElement('button'), small = card(s.id), name = document.createElement('span');
  b.type = 'button'; b.className = 'mp-thumb'; b.append(small, name); b.addEventListener('click', () => choose(i)); $('thumbs').append(b);
});
function place(animate = true, offset = 0) {
  const track = $('track'); track.classList.toggle('is-drag', !animate); track.style.transform = `translateX(calc(${-stageAt * 100}% + ${offset}px))`;
  // Only what changed is written: this runs on every move of the finger, and each write paints the plate again.
  set($('stageName').firstElementChild, t('stage.' + cfg.stages[stageAt].id));
  [...$('thumbs').children].forEach((b, i) => { if (b.getAttribute('aria-pressed') !== String(i === stageAt)) b.setAttribute('aria-pressed', i === stageAt); set(b.lastChild, t('stage.' + cfg.stages[i].id)); });
  if (screen === 'select' && !offset) bringUp(animate);
  if (animate && screen === 'select') { modesView(); rails(cfg.stages[stageAt].id); tune('select', 250); }
}
// The strip of small pictures: more of them than fit are reached by a swipe or by the arrow at that side.
const strip = $('thumbs'), sides = () => { const room = strip.scrollWidth - strip.clientWidth; $('moreLeft').hidden = room < 4 || strip.scrollLeft < 4; $('moreRight').hidden = room < 4 || strip.scrollLeft > room - 4; };
const slide = (left, smooth = !calm()) => strip.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' });
function bringUp(smooth) { const one = strip.children[1].offsetLeft - strip.children[0].offsetLeft, at = Math.round(strip.scrollLeft / one); if (!one) return; slide(one * Math.min(stageAt, Math.max(at, stageAt - 2)), smooth); sides(); }
strip.addEventListener('scroll', sides, { passive: true }); $('moreLeft').addEventListener('click', () => slide(0)); $('moreRight').addEventListener('click', () => slide(strip.scrollWidth));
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

// Puts the player at the centre of a loaded stage, walking and turning all round where the stage allows it.
function enterStage(id) {
  const area = cfg.stages.find(s => s.id === id).walk; view.useStage(id); view.keepOnly(id); const dressed = dress(); view.setThird(behind(), area, seen); walker.enter(area); turner.range(area ? Infinity : undefined, area ? cfg.walk.pitch : null); turner.set(0); view.stand(0, 0, area ? turner.pitch : null);
  return dressed;
}
// Switches the view in the middle of a round. The cat is one more download, made once; the first person stays until it is in.
let swapping = false;
async function swapView() {
  if (!['play', 'ready'].includes(screen) || !walker.area || swapping || round.freeze > 0) return; const to = nextView(); swapping = true;
  try { if (to !== 'first') await view.loadBody(); seen = to; store.setItem(VIEW, to); if (['play', 'ready', 'paused'].includes(screen)) { view.setThird(to !== 'first', walker.area, to); view.stand(walker.x, walker.z, turner.pitch); dirty = true; } }
  catch (e) { console.warn('Meow Palm: the third-person view is not available', e); } finally { swapping = false; viewKey(); }
}
// The key names the view it leads to.
const viewKey = () => { const to = nextView(); $('viewKey').setAttribute('aria-label', t('mode.' + to)); $('viewKey').dataset.to = to; };
for (const [k, src] of Object.entries(cfg.viewKey)) $('viewKey').style.setProperty('--' + k, `url("${new URL(src, document.baseURI).href}")`);
$('viewKey').addEventListener('click', () => { swapView(); $('view').focus({ preventScroll: true }); });
// --- the mouse. Captured: moving it moves the aim and the crosshair stays put. Not captured (refused, or before the first click):
// the crosshair rides on the cursor and the view turns while it is near a side. Dragging with the right button turns it either way.
const mouse = (() => {
  const el = $('view'), c = cfg.crosshair, m = cfg.mouse, s = { x: c.x, y: c.y }; let push = 0, tip = 0, drag = null, stay = 0;
  const put = (x, y) => { s.x = x; s.y = y; $('cross').style.left = x * 100 + '%'; $('cross').style.top = y * 100 + '%'; }, held = () => document.pointerLockElement === el;
  let lostAt = -1e9, hand = matchMedia('(pointer: fine)').matches; addEventListener('pointerdown', e => { hand = e.pointerType === 'mouse'; }, true);
  const near = v => Math.sign(v - 0.5) * Math.max(0, Math.abs(v - 0.5) - 0.5 + m.edge) / m.edge;
  document.addEventListener('pointerlockchange', () => { document.body.classList.toggle('is-held', held()); if (held()) { push = tip = 0; put(c.x, c.y); } else { lostAt = performance.now(); if (screen === 'play' || screen === 'ready') pause(); } });
  return Object.assign(s, {
    get held() { return held(); }, get hand() { return hand; },
    // The browser itself uses Escape to let the mouse go; that press must not also close the pause panel.
    get justLost() { return performance.now() - lostAt < 400; },
    capture() { if (held() || !hand || !walker.area || !el.requestPointerLock) return; try { const p = el.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* the cursor aims instead */ } },
    release() { push = tip = 0; put(c.x, c.y); if (held()) document.exitPointerLock(); },
    centre() { push = tip = stay = 0; put(c.x, c.y); }, away() { push = tip = 0; },
    // The crosshair waits where it is during a right-button drag.
    grab(e) { push = tip = 0; drag = held() ? null : { x: e.clientX, y: e.clientY }; }, drop() { drag = null; },
    pull(e) { if (!drag) return; if (!(e.buttons & 2)) { drag = null; return; } turner.look((e.clientX - drag.x) * m.radPerPx, (drag.y - e.clientY) * m.radPerPx); drag = { x: e.clientX, y: e.clientY }; },
    over(e) {
      if (held()) { const { movementX: x, movementY: y } = e; if (Math.hypot(x, y) < m.jump) turner.look(x * m.radPerPx, -y * m.radPerPx); return; }
      if (drag) return; const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; put(x, y); push = near(x); tip = near(y);
    },
    // A finger strikes where it touches; the crosshair shows the place, stays for the next tap and goes back to the middle after a while or with a swipe.
    at(e) { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; },
    mark(x, y) { put(x, y); stay = cfg.drag.tap.aim; },
    step(dt) { if (stay > 0 && (stay -= dt) <= 0) put(c.x, c.y); if (push || tip) turner.look(push * m.rate * dt, -tip * m.rate * 0.5 * dt); }
  });
})();
const seat = () => ({ x: walker.x, z: walker.z, yaw: view.yaw });
// Feet are heard only while the player really moves: pushing against a wall is silent.
let foot = 0;
function footfall(moved) { if (moved < 0.002) { foot = cfg.walk.step * 0.7; return; } foot += moved; if (foot >= cfg.walk.step) { foot %= cfg.walk.step; audio.play('step'); } }
// One step of looking and walking. A skill holds the player in place but not the view.
function look(dt, solids, held = false) {
  mouse.step(dt); const angle = turner.step(dt); if (walker.area) { turner.tiltBy(walker.tilt * dt); const { x, z } = walker; if (!held) walker.step(dt, angle, solids); footfall(Math.hypot(walker.x - x, walker.z - z)); view.stand(walker.x, walker.z, turner.pitch); } return angle;
}
// --- the gate: one frame for loading, a failed load and the countdown. `now` is what it shows.
// The tall picture of the stage takes the place of the card once it is there.
function poster(id) {
  const src = cfg.world && cfg.world.posters[id], first = $('gatePic').firstChild; if (!src) return; const img = new Image(); img.alt = ''; img.src = src;
  img.decode().then(() => { if ($('gatePic').firstChild === first) $('gatePic').replaceChildren(img); }, () => {});
}
let now = { mode: 'load', id: cfg.stages[0].id, p: 0 }, visit = 0, retry = null, charging = false, count = 0;
function gate(more) {
  const was = now; now = { ...now, ...more }; const { mode, id } = now, percent = Math.round(Math.min(1, Math.max(0, now.p || 0)) * 100), on = m => mode !== m;
  if (was.id !== id || !$('gatePic').firstChild) { $('gatePic').replaceChildren(card(id)); card.paint(); poster(id); }
  $('gate').dataset.mode = mode; $('gateTitle').textContent = t('load.' + { load: 'title', failed: 'failed', ready: 'ready' }[mode], { stage: t('stage.' + id) });
  $('gateBar').hidden = $('gatePercent').hidden = on('load'); $('gateBar').setAttribute('aria-valuenow', percent); $('gateBar').firstChild.style.transform = `scaleX(${percent / 100})`; $('gatePercent').textContent = percent + '%';
  $('gateText').hidden = $('gateRetry').hidden = on('failed'); $('gateText').textContent = mode === 'failed' ? t('select.failed') : ''; $('gateBack').hidden = mode === 'ready' || charging; $('gateCount').hidden = on('ready'); $('gateKeys').hidden = on('ready') || !mouse.hand; $('gateKeys').textContent = t('keys.play');
}
// Brings a stage up behind the loading screen, then runs `arrive`. Leaving first cancels it; a failed load waits for Retry or Back.
async function reach(id, arrive) {
  const mine = ++visit, ready = performance.now() + (manual ? 0 : cfg.load.minMs); starting = true; charging = false; retry = () => reach(id, arrive); gate({ mode: 'load', id, p: 0 }); show('load'); balances();
  // The third-person cat is one more download, made once, behind the same bar.
  const part = [0, behind() && !view.body ? 0 : 1], bar = (i, p) => { part[i] = p; if (mine === visit) gate({ p: part[0] * 0.7 + part[1] * 0.3 }); };
  // The frames of this stage belong to the wait as well, or the round opens in the frames of the last one.
  try { await Promise.all([view.loadStage(id, p => bar(0, p)), railsSoon(id), behind() && view.loadBody(p => bar(1, p))]); }
  catch (e) { if (mine === visit) { starting = false; gate({ mode: 'failed' }); $('gateRetry').focus({ preventScroll: true }); } return; }
  if (mine !== visit) return; gate({ p: 1 }); const left = ready - performance.now(); if (left > 0) await new Promise(f => setTimeout(f, left)); if (mine !== visit) return;
  if (lost) { leaveGate(); say('selectNotice', 'view.lost'); return; }
  view.clear(); await enterStage(id); if (mine !== visit) return; await arrive();
}
function leaveGate() { if (screen !== 'load' || charging) return; visit++; starting = false; toSelect(); }
$('gateBack').addEventListener('click', leaveGate); $('gateRetry').addEventListener('click', () => { if (screen === 'load' && now.mode === 'failed') retry(); });

// `unanswered`: the last request to open a round got no reply, so its CREDIT may already be gone; START then asks about that same round.
let unanswered = false, hard = false, fest = false, rule = cfg;
// CREDIT is taken only after the stage is loaded and drawn once behind the gate; the countdown follows.
function start() {
  if (starting || !view || screen !== 'select') return;
  if (lost) { say('selectNotice', 'view.lost'); return; }
  if (!unanswered && locked()) { toCoin(); clearTimeout(onward); $('streak').hidden = true; $('coinNotice').hidden = false; say('coinNotice', ...lockWords()); return; }
  if (!unanswered && modeNow() !== 'party' && wallet.state.credit < cfg.wallet.creditPerRound) { toCoin(); return; }
  const id = cfg.stages[stageAt].id, mode = modeNow();
  reach(id, async () => {
    view.warm(); view.update(0.001, 0, true); view.render(); charging = true; gate(); const r = await ask('openRound', id, mode); charging = false; unanswered = r.reason === 'network';
    const refuse = key => { starting = false; toSelect(); $('modes').hidden = true; $('selectNotice').hidden = false; say('selectNotice', key, { n: mode === 'party' ? cfg.party.coins : cfg.challenge.coins }); };
    if (!r.ok) return refuse(r.reason === 'network' ? 'net.retry' : r.reason === 'no-ticket' ? mode === 'party' ? partyWord('party.none') : 'challenge.none' : 'select.failed');
    // A retry after a lost reply answers with the stage the round was opened on.
    if (r.stage && r.stage !== id) { stageAt = cfg.stages.findIndex(s => s.id === r.stage); place(false); charging = true; gate({ id: r.stage, p: 0 }); try { await Promise.all([view.loadStage(r.stage, p => gate({ p })), railsSoon(r.stage)]); await enterStage(r.stage); } catch (e) { return refuse('net.retry'); } finally { charging = false; } }
    starting = false; roundId = r.intent; hard = r.mode === 'challenge'; fest = r.mode === 'party'; savedShown = lostShown = 0; guardSlots.reset(); for (const n of $('guards').children) n.className = ''; rule = fest ? party(cfg) : hard ? challenge(cfg) : cfg; round = createRound(rule, seed == null ? Math.random : seeded(seed), cfg.stages[stageAt].walk); lastStrike = -1; saved = null; tickAt = 10;
    // The results screen and the chest download now, while the round is played.
    art.want('result'); reveal.load(); if (walker.area) view.loadBody().catch(() => {}); viewKey();
    // Under manual control the clock is the caller's, so there is no countdown to wait for.
    count = manual ? 0 : cfg.round.countdown; last = performance.now(); if (count > 0) { show('ready'); tally(true); } else whistle(); mouse.capture();
    balances(); hud(); $('view').focus({ preventScroll: true }); if (document.hidden || lost) pause();
  });
}
$('start').addEventListener('click', start);
// Right after a quick swipe the browser may drop the click of the next tap, so a finger lifted on START counts by itself. A click that still follows finds the screen already changed.
// Not when START leads back to the coins: the click would land on whatever lies there and pay for it.
const unpaid = () => locked() || (!atParty() && wallet.state.credit < cfg.wallet.creditPerRound);
$('start').addEventListener('pointerup', e => { if (e.pointerType !== 'touch' || !e.isPrimary || $('start').disabled || unpaid()) return; const b = $('start').getBoundingClientRect(); if (e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) start(); });
// The player can already look around; walking and striking wait for the whistle.
function tally(sound) { const n = String(Math.ceil(count)), el = $('gateCount'); gate({ mode: 'ready' }); if (el.textContent !== n || sound) { el.textContent = n; el.dataset.art = 'count-' + n; el.classList.toggle('is-pic', art.has('count-' + n)); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; if (sound) audio.play('count'); } }
function countdown(dt) { const was = Math.ceil(count); count = Math.max(0, count - dt); view.update(dt, look(dt, [], true), false); if (count <= 0) whistle(); else if (Math.ceil(count) < was) tally(true); }
function whistle() { count = 0; audio.play('start'); show('play'); audio.warm('result'); if (fest) audio.score(cfg.party.stage.id, true); hud(); }

// --- result
const record = () => Promise.race([wallet.settle(roundId, round.score, { counts: { ...round.counts }, combo: round.best, view: seen }), new Promise(f => setTimeout(f, cfg.wallet.timeoutMs, { ok: false }))]).catch(() => ({ ok: false }));
// Returns whether the score is saved. `quiet` leaves the result screen alone.
async function settle(quiet = false) {
  if (quiet) { const r = await record(); if (r.ok) saved = r; return !!r.ok; }
  $('again').disabled = $('toHome').hidden = $('toDraw').hidden = true; say('resultNotice', 'result.saving'); $('again').textContent = t('result.next');
  const r = await record();
  // The count-up runs on the saved receipt; an unsaved score is shown as it is.
  if (r.ok) { say('resultNotice'); await (fest ? reveal.score(r.combo, r.draws, (r.counts || {}).dot || 0) : reveal.score(r.score, r.draws, r.carry)); if (fest) partyPrizes(r); } else { $('finalScore').textContent = round.score; say('resultNotice', 'result.unsaved'); }
  saved = r.ok ? r : null; $('again').disabled = false; $('toHome').hidden = !r.ok;
  againLabel(); balances(); return !!r.ok;
}
// How far the next prize was.
function partyPrizes(r) { const next = cfg.party.stages.find(x => r.combo < x.combo); $('resultRatio').textContent = next ? t('party.more', { n: next.combo - r.combo, prize: prizeText(next) }) : ''; }
// --- prize draw: the wallet fixes the result first, the picture only shows it.
const reveal = createReveal({
  draw: $('draw'), canvas: $('drawFilm'), skip: $('drawSkip'), score: { points: $('finalScore'), draws: $('rDraws'), carry: $('rCarry') }, audio, calm,
  async pictures() {
    const tiers = Object.keys(cfg.draw.credit), [lids, ...badges] = await Promise.all([art.frames('chest'), ...tiers.map(k => art.picture('badge-' + k))]);
    return lids && badges.every(Boolean) ? { ...Object.fromEntries(lids.map((img, i) => ['lid' + i, img])), ...Object.fromEntries(tiers.map((k, i) => [k, badges[i]])) } : null;
  }
});
// allOut: an open-all whose answer has not come; asking again gets the same badges.
let prize = null, opening = false, allOut = false;
function openDraw() { prize = null; show('draw'); drawView(); say('drawNotice', 'draw.ready'); reveal.reset(); }
function drawView() {
  if (opening) return;
  const left = wallet.state.draws; $('prize').dataset.result = prize ? prize.result : 'closed'; $('prize').classList.toggle('is-open', !!prize); $('prize').firstChild.dataset.art = !prize ? 'prize-closed' : prize.badge ? 'badge-' + prize.result : 'prize-empty';
  $('drawLeft').textContent = t('draw.left', { n: left }); const badge = prize && prize.badge && !prize.settled; const all = allOut || !badge && left > 1, kept = prize && prize.haul && prize.badge; $('drawKeep').hidden = !badge && !kept; $('drawKeep').textContent = t(kept ? 'draw.vault' : 'draw.keep'); $('drawAll').hidden = !all; $('drawAll').textContent = t('draw.all', { n: left || '' }); $('drawMain').hidden = allOut; $('drawMain').disabled = $('drawKeep').disabled = $('drawAll').disabled = false;
  $('drawMain').textContent = badge ? t('draw.convert', { n: cfg.draw.credit[prize.result] }) : t(left > 0 ? 'draw.open' : 'draw.done');
}
$('toDraw').addEventListener('click', openDraw);
$('drawKeep').addEventListener('click', () => { if (opening) return; prize.settled = true; if (!prize.haul) say('drawNotice', 'draw.kept'); toVault(prize.result); });
// Everything at once: the badges are already in the vault when the chest opens.
$('drawAll').addEventListener('click', async () => {
  if (opening) return; opening = true; $('drawMain').disabled = $('drawKeep').disabled = $('drawAll').disabled = true; say('drawNotice', 'draw.busy');
  const r = await ask('drawAll'); allOut = !r.ok && r.reason === 'network'; let haul = null;
  if (r.ok) { haul = { gold: 0, silver: 0, bronze: 0, empty: 0 }; for (const x of r.list) haul[x.result] += 1; const best = Object.keys(haul).find(k => haul[k]); await reveal.play(best, haul); prize = { result: best, badge: best !== 'empty', settled: true, haul }; }
  opening = false; drawView(); balances(); if (!r.ok) say('drawNotice', allOut ? 'net.retry' : 'draw.none'); else if (!prize.badge) say('drawNotice', 'draw.empty'); else tellHaul();
});
function tellHaul() { notes.drawNotice = null; $('drawNotice').textContent = Object.entries(prize.haul).filter(([, n]) => n).map(([k, n]) => t('haul.' + k, { n })).join(t('haul.join')); }
$('drawMain').addEventListener('click', async () => {
  if (opening) return; const mine = prize;
  if (mine && mine.badge && !mine.settled) { vaultFrom = 'draw'; show('vault'); vault.trade(mine.result, mine.badge, r => { mine.settled = true; say('drawNotice', r.ok ? 'draw.converted' : 'draw.used', r); }); return; }
  if (wallet.state.draws < 1) { wallet.state.credit > 0 ? toSelect() : toCoin(); return; }
  opening = true; $('drawMain').disabled = $('drawKeep').disabled = true; say('drawNotice', 'draw.busy');
  const r = await ask('draw'); if (r.ok) { await reveal.play(r.result); prize = { ...r }; }
  opening = false; drawView(); balances(); say('drawNotice', !r.ok ? (r.reason === 'network' ? 'net.retry' : 'draw.none') : r.badge ? 'badge.' + r.result : 'draw.empty', r);
});
function againLabel() {
  const n = wallet.state.draws; $('toDraw').hidden = !saved || n < 1; $('toDraw').textContent = t('result.draw', { n }); $('again').dataset.art = $('toDraw').hidden ? 'button' : 'button-quiet';
  $('again').textContent = t(!saved ? 'result.retry' : wallet.state.credit > 0 ? 'result.next' : 'result.coin'); }
const ratio = () => { if (fest) return saved && partyPrizes(saved); $('resultRatio').textContent = t('result.ratio', { n: cfg.round.pointsPerDraw }); }; ratio();
// After a party the big number is the best combo, and the rows show the badges it won.
const TIER_ROWS = [['rWood', 'bronze', 'wood'], ['rGold', 'silver', 'gold'], ['rRat', 'gold', 'rat']];
const wonOf = (tier, best) => reached(cfg, best).reduce((n, x) => n + (x.badge === tier ? x.n : 0), 0);
function sheet() {
  $('result').classList.toggle('is-party', fest); $('result').querySelector('h2').textContent = t(fest ? 'party.best' : 'result.title');
  for (const [id, tier, kind] of TIER_ROWS) { const row = $(id).closest('div'); row.querySelector('i').dataset.art = fest ? 'badge-' + tier : 'count-' + kind; row.querySelector('span').textContent = t(fest ? 'badge.' + tier : 'result.' + kind); if (fest) $(id).textContent = wonOf(tier, round.best); }
  $('rCarry').closest('div').querySelector('dt').textContent = t(fest ? 'party.dots' : 'result.carry');
}
// The prizes of the party on one rail: the light runs with the combo, a stage passed stays lit, the next one stands out.
const prizeArt = x => x.badge ? 'badge-' + x.badge : 'prize-closed', prizeCount = x => '×' + (x.draws || x.n);
for (const x of cfg.party.stages) { const n = document.createElement('span'); n.innerHTML = `<s data-art="ladder-locked"></s><i data-art="${prizeArt(x)}"></i><em>${prizeCount(x)}</em><b>${x.combo}</b>`; $('ladder').append(n); }
$('ladder').append(document.createElement('u')); $('ladder').lastChild.dataset.art = 'ladder-fill';
{ const box = document.createElement('div'); box.className = 'mp-guards'; box.id = 'guards'; for (let i = 0; i < cfg.party.guards; i++) { const n = document.createElement('i'); n.dataset.art = 'combo-guard'; box.append(n); } $('ladder').append(box); }
let savedShown = 0, lostShown = 0; const notePop = (kind, text) => { for (const old of $('pops').querySelectorAll('.is-guard')) old.remove(); const el = document.createElement('span'); el.className = 'mp-pop ' + kind; el.textContent = text; $('pops').append(el); setTimeout(() => el.remove(), 900); }; const guardSlots = createGuardDisplay(cfg.party.guards);
function guardsView() {
  const lit = guardSlots.sync(round.guards, round.saved); [...$('guards').children].forEach((n, i) => { const on = lit[i]; if (n.classList.contains('is-on') !== on) { n.classList.toggle('is-on', on); n.classList.toggle('is-spent', !on); } });
  if (round.saved > savedShown) { notePop('is-guard', t('party.saved')); audio.play('badge', { gain: 0.6 }); } savedShown = round.saved;
  if (round.lost > lostShown) notePop('is-guard is-lost', t('party.drop', { n: round.lost - lostShown })); lostShown = round.lost;
}
function climb() {
  guardsView();
  const list = cfg.party.stages, at = list.findIndex(x => round.best < x.combo), from = list.findLastIndex(x => round.combo >= x.combo), low = from < 0 ? 0 : list[from].combo, top = list[from + 1];
  const way = from + 1 + (top ? (round.combo - low) / (top.combo - low) : 0);
  // The light runs along the rail as far as the combo has come: from its left end to the first ring, then ring to ring.
  $('ladder').querySelector('u').style.setProperty('--run', (way <= 1 ? way * 7.5 : 7.5 + (way - 1) * 17.07).toFixed(2) + '%');
  [...$('ladder').querySelectorAll('span')].forEach((n, i) => { const now = at < 0 || i < at ? 'done' : i === at ? 'next' : ''; if (n.className !== now) { n.className = now; n.firstChild.dataset.art = 'ladder-' + (now || 'locked'); } });
}
const prizeText = x => x.draws ? t('party.draws', { n: x.draws }) : `${t('badge.' + x.badge)} ×${x.n}`;
function finish() {
  $('resultMode').hidden = !hard && !fest; $('resultMode').textContent = fest ? t('party.name') : t('challenge.tag', { n: cfg.challenge.score }); sheet(); $('resultRatio').textContent = ''; if (!fest) ratio();
  turner.cancel(); $('finalScore').textContent = 0; $('rDraws').textContent = $('rCarry').textContent = '–';
  if (!fest) { $('rWood').textContent = round.counts.wood; $('rGold').textContent = round.counts.gold; $('rRat').textContent = round.counts.rat; }
  points.begin(); view.clear(); $('pops').replaceChildren(); audio.play('end'); show('result'); clearTimeout(tuning); audio.score('result'); settle();
}
$('again').addEventListener('click', () => { if (!saved) settle(); else if (wallet.state.credit > 0) toSelect(); else toCoin(); });
// Without a voice file the mouth follows a short viseme track: [seconds, mouthClose, jawOpen, mouthWide, mouthRound].

$('toHome').addEventListener('click', () => { if (saved) toCoin(); });
$('hubBack').addEventListener('click', () => { history.length > 1 ? history.back() : location.assign('../../index.html'); });

// --- play
// A suspended context keeps skill sounds in step with the frozen picture.
function pause() { if ((screen === 'play' || screen === 'ready') && !manual) { count = Math.ceil(count); turner.cancel(); if (audio.context) audio.context.suspend(); leaving = false; quitView(); show('paused'); $('resume').focus(); } }
function resume() { if (screen === 'paused' && !lost && !ending) { audio.unlock(); last = performance.now(); if (count > 0) { show('ready'); tally(true); } else show('play'); $('view').focus({ preventScroll: true }); mouse.capture(); } }
// Leaving asks once. The score so far is settled like any other round, so its draws and record are kept.
let leaving = false, ending = false;
function quitView() {
  $('pauseTitle').textContent = t(leaving ? 'pause.leave' : 'pause.title'); $('quit').textContent = t(leaving ? 'pause.end' : 'nav.toHome'); $('quit').disabled = ending; $('resume').disabled = lost || ending;
  say('pauseNotice', ending ? 'result.saving' : leaving ? 'pause.cost' : lost ? 'view.lost' : null, { n: round ? round.score : 0 });
}
$('quit').addEventListener('click', async () => {
  if (ending || screen !== 'paused') return; if (!leaving) { leaving = true; quitView(); return; }
  ending = true; quitView(); round.over = true; count = 0; audio.stopAll(); audio.unlock(); $('pops').replaceChildren();
  try { if (await settle(true)) toCoin(); else finish(); } finally { ending = leaving = false; view.clear(); quitView(); }
});
$('btnPause').addEventListener('click', () => pause()); $('resume').addEventListener('click', resume);
const soundButton = () => { $('btnSound').setAttribute('aria-pressed', audio.on);  for (const row of document.querySelectorAll('.mp-soundrow.is-sound')) { row.querySelector('output').textContent = t(audio.on ? 'sound.on' : 'sound.off'); row.classList.toggle('is-off', !audio.on); } }; soundButton();
// The whole strip answers, not only the small key.
$('soundRow').addEventListener('click', e => { if (!soundKey.contains(e.target)) soundKey.click(); });
$('btnSound').addEventListener('click', () => { audio.set(!audio.on); soundButton(); if (audio.on && screen !== 'paused') audio.play('tap'); });
for (const type of ['pointerup', 'keydown']) addEventListener(type, () => { if (screen !== 'paused') audio.unlock(); }, true);
// Heard exactly when the wobble is seen, and quickened with it.
addEventListener('animationstart', e => { if (e.animationName === 'mp-jelly') audio.play('jelly', { rate: 1.3 }); });
addEventListener('click', e => { if (!['ready', 'play', 'paused'].includes(screen) && e.target.closest('.mp-plus,.mp-link,.mp-arrow,.mp-thumb,.mp-main,.mp-back,.mp-nav button,.mp-kinds button,.mp-small,.mp-switch,.mp-row.is-link,.mp-offer,.mp-tierpick,.mp-tourback,.is-credit')) audio.play('tap'); }, true);
const set = (el, v) => { v = String(v); if (el.textContent !== v) el.textContent = v; };
function skillButtons() {
  $('skills').replaceChildren(...cfg.skills.map(k => {
    const b = document.createElement('button'), i = document.createElement('i'), s = document.createElement('small'); b.type = 'button'; b.className = 'mp-skill'; b.dataset.skill = k.id;
    i.dataset.art = 'skill-' + k.id; i.textContent = t('skill.' + k.id); s.textContent = k.cost; const key = document.createElement('em'); key.className = 'mp-key'; key.setAttribute('aria-hidden', 'true'); key.textContent = k.basic ? t('key.click') : cfg.skills.indexOf(k) + 1; const down = document.createElement('i'); down.dataset.art = 'skill-' + k.id + '-pressed'; down.className = 'is-down'; b.append(i, down, s, key); if (k.id === 'flurry') { const more = document.createElement('strong'); more.id = 'flurryMore'; more.className = 'mp-more'; b.append(more); } b.setAttribute('aria-label', `${t('skill.' + k.id)}, ${k.cost} MP`);
    // The basic attack answers on touch, and the same finger still turns the view.
    if (k.basic) {
      b.addEventListener('pointerdown', e => { if (e.button !== 0) return; if (e.pointerType !== 'mouse' && turner.down(e.pointerId, e.clientX, e.clientY, e.timeStamp, $('view').clientWidth, e.pointerType === 'touch')) b.setPointerCapture(e.pointerId); cast(k.id); });
      b.addEventListener('pointermove', e => turner.move(e.pointerId, e.clientX, e.clientY, e.timeStamp)); b.addEventListener('pointerup', e => turner.up(e.pointerId, e.timeStamp));
      for (const type of ['pointercancel', 'lostpointercapture']) b.addEventListener(type, e => { if (turner.active === e.pointerId) turner.cancel(); }); b.addEventListener('contextmenu', e => e.preventDefault());
    }
    b.addEventListener('click', e => { if (!k.basic || !e.detail) cast(k.id); $('view').focus({ preventScroll: true }); }); return b;
  }));
}
// The frames of the stage being played; until they are in, or without them, the plain ones show.
const rails = id => { const name = (k, by) => `rail-${k}-${by}`; return Promise.all(['top', 'bottom', 'face'].map(k => art.picture(cfg.art[name(k, id)] ? name(k, id) : name(k, cfg.stages.find(s => s.id === id).frames)))); };
// Frames that are slow to arrive do not hold the round back: it opens in the plain ones and changes when they are in.
const railsSoon = id => Promise.race([rails(id), new Promise(f => setTimeout(f, cfg.load.framesMs))]);
function wear(id, [top, bottom, face]) {
  const el = $('hud'); if (cfg.stages[stageAt].id !== id) return; if (!top || !bottom) { delete el.dataset.court; return; }
  if (el.dataset.court === id) return;
  el.dataset.court = id; for (const [k, img] of [['top', top], ['bottom', bottom], ['face', face]]) el.style.setProperty('--rail-' + k, img ? `url("${img.src}")` : 'none');
}
async function dress() {
  const id = cfg.stages[stageAt].id, got = await railsSoon(id); wear(id, got || []); if (!got) rails(id).then(late => wear(id, late));
}
function hud() {
  $('score').toggleAttribute('data-long', round.score >= 1000); if (round.combo >= 10) $('combo').dataset.long = round.combo >= 100 ? 3 : ''; else delete $('combo').dataset.long;
  const left = Math.max(0, Math.ceil(rule.round.seconds - round.played() - 1e-6));
  if (round.combo > shownCombo && round.combo > 1) comboPop(); shownCombo = round.combo;
  set($('score'), round.score); set($('time'), `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`); set($('combo'), round.combo);
  $('hudCombo').classList.toggle('is-off', round.combo < 2); $('hudTime').classList.toggle('is-last', left <= 10); $('hudTime').classList.toggle('is-held', round.bonus > 0);
  $('ladder').hidden = !fest; $('hud').classList.toggle('is-party', fest); $('modeTag').hidden = !hard || round.bonus > 0; if (hard) set($('modeTag'), '×' + cfg.challenge.score);
  if (fest) climb();
  $('bonus').hidden = !round.bonus && !round.auto; set($('bonus').firstChild, t(round.auto ? 'party.auto' : 'hud.bonus'));
  if (round.auto) { const whole = cfg.party.extraItems.find(i => i.auto).auto; set($('bonusLeft'), Math.ceil(round.auto - 1e-6)); $('bonusFill').style.transform = `scaleX(${round.auto / whole})`; } else if (round.bonus) { set($('bonusLeft'), Math.ceil(round.bonus - 1e-6)); $('bonusFill').style.transform = `scaleX(${round.bonus / cfg.bonus.seconds})`; }
  const mp = Math.floor(round.mp + 1e-6); $('mpFill').style.transform = `scaleX(${round.mp / cfg.mp.max})`; const more = round.worth(); set($('mpText'), more.mp > 1 ? `MP ×${more.mp}` : `MP ${mp}/${cfg.mp.max}`); $('mpBar').classList.toggle('is-more', more.mp > 1); set($('flurryMore'), more.flurry ? `+${more.flurry}s` : ''); $('mpBar').setAttribute('aria-valuenow', mp);
  [...$('skills').children].forEach((b, i) => { const k = cfg.skills[i], rest = k.cooldown ? round.wait(k.id) / k.cooldown : 0; b.disabled = !k.basic && (round.mp < k.cost || round.freeze > 0 || rest > 0); b.style.setProperty('--rest', rest.toFixed(3)); });
  const half = Math.atan(Math.tan(cfg.camera.fov * Math.PI / 360) * view.camera.aspect) * 180 / Math.PI, off = round.targets.map(x => seenFrom(seat(), locate(x, cfg)).yaw);
  $('edgeL').hidden = !off.some(d => d < -half); $('edgeR').hidden = !off.some(d => d > half);
}
// The hit of the giants' duel in Endless War, and under it the crate that breaks.
function crack(kind) {
  if (kind === 'rat') return audio.play('rat'); const gold = kind === 'gold';
  audio.play('duelHit', { gain: 1.45 }); audio.play('wood', { rate: gold ? 0.86 : 1, gain: gold ? 0.8 : 1 });
  if (gold) { audio.play('chisel', { delay: 0.046 }); audio.play('gold', { delay: 0.022 }); }
}
const points = createPoints($('pops')), buzz = createBuzz(cfg.buzz, () => document.querySelectorAll('#view,.mp-hits,.mp-moves,#hud'), calm);
// Each step of the combo lands large, shrinks to its place and wobbles like a button under the mouse.
let shownCombo = 0, comboRun = null; const COMBO = [[0, 2.5, 2.5], [0.3, 0.84, 0.84], [0.48, 1.3, 0.8], [0.66, 0.86, 1.24], [0.83, 1.1, 0.94], [1, 1, 1]].map(([offset, x, y]) => ({ offset, scale: `${x} ${y}`, easing: 'ease-out' }));
function comboPop() { if (calm()) return; if (comboRun) comboRun.cancel(); comboRun = $('combo').animate(COMBO, { duration: 460 }); }
// Four notes of one chord in turn, so quick hits stay clear; the full drop is kept for the steps of the combo.
const CHORD = [1, 1.19, 1.5, 1.78]; let note = 0;
function onDot(e, at) {
  const { big } = e.target; note = (note + 1) % 4; audio.play(big ? 'beat' : 'beatSmall', { rate: big ? 0.94 : 1.5 }); audio.play('duelHit', { rate: big ? 0.8 : CHORD[note], gain: big ? 0.62 : 0.34 }); points.hit(e, view.project(at), round.freeze > 0); view.bump(big ? 'gold' : 'wood'); onStage(e.stage);
}
function onStage(x) {
  if (!x) return; audio.play('flurry', { gain: 0.9 }); view.bump('gold'); const el = document.createElement('div'); el.className = 'mp-stagecall';
  el.innerHTML = `<i data-art="${prizeArt(x)}"></i><b>${prizeCount(x)}</b><span></span>`; el.lastChild.textContent = t('party.reached', { n: x.combo }); el.addEventListener('animationend', e => { if (e.target === el) el.remove(); }); $('pops').append(el);
}
function onHit(e) {
  const at = view.hit(e.target, e.kind); if (!at) return; if (e.kind === 'dot') return onDot(e, at); if (e.stage) onStage(e.stage); if (e.more) e.note = '+' + e.more; if (e.auto) e.note = t('party.auto');
  // The blows of the flurry carry the hit sound themselves.
  if (view.moves?.active === 'flurry') {
    if (e.kind === 'rat') audio.play('rat'); else { if (e.kind === 'gold') audio.play('gold', { gain: .42 }); audio.play('wood', { gain: 0.55 }); }
  } else if (!e.item) crack(e.kind);
  if (e.item) { audio.play(e.item.sound[0], { rate: e.item.sound[1] }); if (e.seconds) { tickAt = 10; e.note = t('pop.time', { n: e.seconds }); } else if (e.item.mp) e.note = `+${e.item.mp} MP`; }
  const p = view.project(at);
  points.hit(e, p, round.freeze > 0);
  view.bump(e.points < 0 ? 'rat' : e.kind); if (e.points < 0) buzz();
}
// One energy palm at a point of the picture: the crosshair in play, any point for tests.
function hitAt(x, y) {
  if (screen !== 'play' || round.freeze > 0 || (lastStrike >= 0 && round.t - lastStrike < rule.strike.cooldown)) return null;
  const p = view.aim(x, y, cfg.crosshair.assist, cfg.strike.range), claim = p.id && !p.short && round.strike(p.id, p.part, seat()); lastStrike = round.t;
  if (p.short) tooFar(p); else if (!claim) round.miss();
  view.strike(p.rayPoint || p.point, claim ? claim.at - round.t : cfg.strike.contact.near + cfg.strike.beyond * p.point.distanceTo(view.camera.position)); audio.play('wave', { rate: 1.45, gain: 0.5 }); audio.play('waveVoice'); return { ...p, claimed: !!claim };
}
const fire = () => hitAt(mouse.x, mouse.y);
// A tap during the short pause between two palms is kept and struck as soon as the paw is ready.
let kept = null;
// The crosshair moves with the palm that leaves for it, so it never marks a place nothing flies to.
function tapFire(e) { const at = mouse.at(e); if (screen === 'play' && round.freeze <= 0 && lastStrike >= 0 && round.t - lastStrike < rule.strike.cooldown) kept = at; else { mouse.mark(...at); fire(); } }
// The crosshair tells what a shot would hit right now.
let aimedAt = 0, farAt = -9;
function sight() { if (clock < aimedAt && clock > aimedAt - 1) return; aimedAt = clock + 0.08; const p = view.aim(mouse.x, mouse.y, cfg.crosshair.assist, cfg.strike.range); $('cross').dataset.on = p.id && !p.short ? p.part : ''; }
function tooFar(p) { if (clock - farAt < 0.7 && clock >= farAt) return; farAt = clock; const el = document.createElement('span'); el.className = 'mp-pop is-far'; el.textContent = t('hud.far', { n: Math.max(0.1, p.short).toFixed(1) }); $('pops').append(el); setTimeout(() => el.remove(), 720); }
function cast(id) { if (screen !== 'play') return; if (cfg.skills.find(k => k.id === id).basic) return fire(); const r = round.skill(id, seat()); if (r) { points.begin(); view.cast(id, r.band, r.hits, r.seconds); audio.play(id); if (id === 'flurry') audio.play('flurryVoice'); if (id === 'beam') audio.play('whoosh', { delay: 0.26, gain: 0.94, rate: 0.73 }); hud(); } }
{
  const el = $('view'), live = () => screen === 'play' || screen === 'ready';
  el.addEventListener('pointerdown', e => {
    if (!live()) return;
    if (e.pointerType === 'mouse') return;
    if (e.button !== 0) return;
    // The first finger on an empty screen: whatever is still held lost its end, so it must not block this one.
    if (e.isPrimary) turner.cancel();
    // A second finger strikes at once while the first one turns the view.
    if (turner.down(e.pointerId, e.clientX, e.clientY, e.timeStamp, el.clientWidth, e.pointerType === 'touch')) { try { el.setPointerCapture(e.pointerId); } catch (err) { /* already lifted */ } } else tapFire(e);
  });
  // Mouse buttons come from mousedown: pointerdown is silent for a second button while the first is held.
  el.addEventListener('mousedown', e => { if (!live() || !mouse.hand) return; if (e.button === 0) { mouse.over(e); mouse.capture(); fire(); } else if (e.button === 2) mouse.grab(e); });
  addEventListener('mousemove', e => { if (live()) mouse.pull(e); }); addEventListener('mouseup', e => { if (e.button === 2) mouse.drop(); }); addEventListener('contextmenu', e => { if (live()) e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') { turner.move(e.pointerId, e.clientX, e.clientY, e.timeStamp); if (turner.swiping && turner.active === e.pointerId) mouse.centre(); } else if (live()) mouse.over(e); });
  el.addEventListener('pointerleave', () => mouse.away());
  el.addEventListener('pointerup', e => { if (turner.up(e.pointerId, e.timeStamp)) tapFire(e); });
  el.addEventListener('pointercancel', e => { if (turner.active === e.pointerId) turner.cancel(); });
  // iOS may take a swipe for its own (page, selection, back) and cancel it; claiming the touch keeps it with the game.
  for (const type of ['touchstart', 'touchmove']) el.addEventListener(type, e => { if (live() && e.cancelable) e.preventDefault(); }, { passive: false });
  // An end that arrives elsewhere still ends the gesture.
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => { if (e.target !== el && turner.active === e.pointerId) turner.cancel(); }, true);
  el.addEventListener('lostpointercapture', e => { if (turner.active === e.pointerId) turner.cancel(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (mouse.justLost) return; if (screen === 'vault') vault.escape(); else if (screen === 'menu') menu.back(); else if (screen === 'load') leaveGate(); else if (screen !== 'paused') pause(); else if (leaving && !ending) { leaving = false; quitView(); } else resume(); return; }
    if (!['play', 'ready'].includes(screen) || e.ctrlKey || e.altKey || e.metaKey) return; const n = '123'.indexOf(e.key);
    if (e.code === 'Space' && !e.target.closest('button')) { e.preventDefault(); if (!e.repeat) fire(); return; }
    if (e.code === 'KeyV') { e.preventDefault(); if (!e.repeat) swapView(); return; }
    if (walker.key(e.code, true)) { e.preventDefault(); return; }
    if (e.key === 'ArrowLeft') turner.nudge(-cfg.drag.keyStep); else if (e.key === 'ArrowRight') turner.nudge(cfg.drag.keyStep);
    else if (n >= 0) { if (!e.repeat) cast(cfg.skills[n].id); } else return;
    e.preventDefault();
  });
  addEventListener('keyup', e => walker.key(e.code, false)); addEventListener('blur', () => { walker.stop(); stick.release(); mouse.drop(); });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }); addEventListener('blur', pause);

function bonusOpens() {
  const el = document.createElement('span'); el.className = 'mp-pop mp-bonus-call'; el.textContent = t('hud.bonus'); el.addEventListener('animationend', () => el.remove(), { once: true }); $('pops').append(el);
  audio.play('start', { gain: 0.8, rate: 1.12 }); audio.play('gold', { delay: 0.12 });
}
function step(dt) {
  if (screen === 'ready') return countdown(dt); if (screen !== 'play') return;
  const frozen = round.freeze > 0, angle = look(dt, round.targets, frozen);
  view.update(dt, angle, frozen);
  for (const e of round.tick(dt, seat())) { if (e.type === 'spawn') view.spawn(e.target); else if (e.type === 'leave') view.leave(e.target.id); else if (e.type === 'hit') onHit(e); else if (e.type === 'bonus' && e.on) bonusOpens(); }
  clock += dt; const left = Math.ceil(rule.round.seconds - round.played()); if (left <= tickAt && left > 0 && !round.bonus) { tickAt = left - 1; audio.play('last'); }
  if (kept && round.t - lastStrike >= rule.strike.cooldown) { const [x, y] = kept; kept = null; mouse.mark(x, y); hitAt(x, y); }
  hud(); sight(); if (round.over) { kept = null; finish(); }
}
let pace = 0, paced = 0;
function frame(now) {
  requestAnimationFrame(frame); const gap = Math.max(0, now - last), dt = Math.min(0.1, gap / 1000); last = now;
  // A long gap is a pause or a hidden tab, not a slow picture.
  // A picture far too slow is not watched for the whole count: it loses detail at once and more of it.
  if (gap < 250 && !manual && ['play', 'ready'].includes(screen)) { pace += gap; const crawl = ++paced >= cfg.quality.frames / 4 && pace / paced > cfg.quality.slow * 1.6; if (crawl || paced >= cfg.quality.frames) { if (pace / paced > cfg.quality.slow && view) view.coarser(crawl ? 2 : 1); pace = paced = 0; } }
  if (manual || !view || document.hidden || lost) return;
  // Menus cover the canvas, so nothing is drawn there; a paused round keeps its last picture.
  if (screen === 'play' || screen === 'ready') { step(dt); view.render(); } else if (dirty && screen === 'paused') { view.render(); dirty = false; }
}
function resize() { if (!view) return; const el = $('stage'); view.resize(el.clientWidth, el.clientHeight); dirty = true; if (['ready', 'play', 'paused'].includes(screen)) view.render(); }

document.addEventListener('ev:locale', () => { art.refresh(); skillButtons(); menu.tabs('home'); menu.refresh(); vault.refresh(); quitView(); viewKey(); soundButton(); ratio(); gate(); balances(); partyKey(); if (screen === 'coin') streakView(); if (screen === 'select') modesView(); sheet(); place(false); againLabel(); if (hard) $('resultMode').textContent = t('challenge.tag', { n: cfg.challenge.score }); drawView(); for (const id in notes) $(id).textContent = notes[id] ? t(...notes[id]) : ''; if (prize && prize.haul && !notes.drawNotice) tellHaul(); if (round && view) hud(); });
// Deterministic control for tests and camera captures; never exposed without ?dev=1.
if (dev) window.MeowPalm = {
  cfg, ledger, wallet, sim, menu, vault, reveal, calm, turner, walker, audio, art, heard, get clock() { return clock; }, get view() { return view; }, get round() { return round; }, get screen() { return screen; }, get count() { return count; }, get stage() { return cfg.stages[stageAt].id; },
  manual(on) { manual = on; }, seed(n) { seed = n; }, step(dt) { step(dt); view.render(); }, hitAt, fire, get seen() { return seen; }, set seen(v) { seen = v; }, cast, choose
};

apply(); toCoin();
window.EventDaily?.watch({
  key: cfg.storageKey, busy: () => screen !== 'coin' || inserting || starting, read: () => wallet.state.coins,
  write: n => { ledger.topUp(uid(), n); balances(); partyKey(); }, done: n => { if (n > 0) say('coinNotice', 'coin.daily', { n }); }
});
const pictures = cfg.party.open ? art.want('party') : art.refresh();
try {
  // Let the first screen's pictures take the bandwidth before the 3D props (~7.7 MB) start downloading.
  await Promise.race([Promise.resolve(pictures).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
  const { createScene } = await import('./scene.js'), canvas = $('view');
  view = await createScene(canvas, cfg, { calm, still: () => chosen === '1', beat: () => audio.playing === cfg.party.stage.id ? audio.at : null, onJab: heavy => audio.play('duelHit', { gain: heavy ? 1.18 : 1 }) });
  const picture = gone => { lost = gone; if (gone) { pause(); } else resize(); quitView(); if (screen === 'select') say('selectNotice', gone ? 'view.lost' : 'select.hint'); };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); picture(true); }); canvas.addEventListener('webglcontextrestored', () => picture(false));
  new ResizeObserver(resize).observe($('stage')); resize(); balances(); requestAnimationFrame(frame);
  await pictures;
  const busy = () => starting || ['load', 'ready', 'play', 'paused'].includes(screen);
  // Cards show the real stage; one that fails to load stays blank and is retried on START.
  for (let i = 0; i < N; i++) {
    await new Promise(r => setTimeout(r, 0)); if (busy()) { i--; await new Promise(r => setTimeout(r, 300)); continue; }
    const id = cfg.stages[i].id; if (art.has('card-' + id) || id === cfg.party.stage.id) continue;
    try { await view.loadStage(id); if (busy()) { i--; continue; } const c = document.createElement('canvas'); c.width = 680; c.height = 440; view.snapshot(id, c); shots[id] = c; card.paint(); } catch (e) { /* retried on START */ }
  }
  document.body.dataset.cards = 'ready';
} catch (e) { failed = true; if (dev) console.error(e); say('selectNotice', 'view.failed'); coinHint(); balances(); }
