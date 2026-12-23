// Badge vault: the collection on its shelf, one badge or all of them for CREDIT, or whole sets for a reward.
// home -> review -> wait -> show -> done; error while the answer is unknown, used after a definite no.
// Nothing is shown as traded before the wallet confirms it, and an unanswered trade stays open: the next try asks about the same one.
import { t } from './i18n.js';
import { h } from './menu.js';
import { runShow } from './trade-show.js';

const TIERS = ['gold', 'silver', 'bronze'];
export function createVault({ cfg, wallet, ask, art, audio, calm, onBalance, leave }) {
  const $ = id => document.getElementById(id), root = $('vault'), body = $('vaultBody');
  const idle = () => ({ mode: 'home', tier: null, reward: null, id: null, all: null, before: 0, after: 0, done: null, direct: false });
  let deal = idle(), opened = false, fresh = null, skip = null, stage = null;
  const kept = tier => wallet.state.badges.filter(b => b.tier === tier && b.state === 'kept');
  const sets = () => Math.min(...TIERS.map(k => Math.floor(kept(k).length / cfg.rewards.perTier)));
  const face = name => h('i', { className: 'mp-emblem', 'data-tier': name.startsWith('badge-') ? name.slice(6) : 'empty', 'data-art': name, 'aria-hidden': 'true' });
  const goal = () => deal.reward ? 'reward-' + deal.reward.id : 'badge-' + deal.tier, value = list => list.reduce((n, b) => n + cfg.draw.credit[b.tier], 0), worth = () => deal.all ? value(deal.all) : cfg.draw.credit[deal.tier];
  const everything = () => TIERS.flatMap(kept);
  const act = (id, key, on, quiet) => { const b = h('button', { type: 'button', className: 'mp-main' + (quiet ? ' is-quiet' : ''), 'data-art': quiet ? 'button-quiet' : 'button', on }, t(key)); b.id = id; return b; };
  const credit = n => { $('vaultCredit').textContent = String(n).padStart(2, '0'); };
  const units = n => t(n === 1 ? 'vault.unit1' : 'vault.unit');

  function home() {
    const s = wallet.state, n = sets(), list = cfg.rewards.list;
    return [h('div', { className: 'mp-shelf' }, h('i', { className: 'mp-shelfpic', 'data-art': 'vault-shelf', 'aria-hidden': 'true' }), TIERS.map(k => {
      const have = kept(k), b = h('button', { type: 'button', className: 'mp-tierpick' + (fresh === k ? ' is-new' : ''), disabled: !have.length, on: () => review({ tier: k, id: have[0].id }) },
        face('badge-' + k), h('strong', {}, `${t('tier.' + k)} × ${have.length}`), h('b', { 'data-art': 'button' }, `+${cfg.draw.credit[k]} CREDIT`)); b.dataset.convert = k; b.dataset.tier = k; return b;
    })), h('p', { className: 'mp-message', role: 'status' }, t(s.badges.length ? 'vault.pick' : 'vault.empty')),
    list.length > 0 && h('section', { className: 'mp-rewards' }, h('h3', {}, t('vault.rewards')), h('p', {}, t('vault.set', { n: cfg.rewards.perTier })), list.map(r => {
      const over = (s.claims[r.id] || 0) >= r.limit, ok = !over && n >= r.sets, b = h('button', { type: 'button', className: 'mp-small', 'data-art': ok ? 'button' : 'button-quiet', disabled: !ok, on: () => review({ reward: r }) }, t(over ? 'vault.owned' : ok ? 'vault.claim' : 'vault.missing')); b.dataset.reward = r.id;
      return h('div', { className: 'mp-reward' }, face('reward-' + r.id), h('div', {}, h('strong', {}, t('reward.' + r.id)), h('small', {}, over ? `${r.sets} ${units(r.sets)}` : `${Math.min(n, r.sets)} / ${r.sets} ${units(r.sets)}`), h('meter', { min: 0, max: r.sets, value: over ? r.sets : Math.min(n, r.sets), 'aria-label': t('reward.' + r.id) })), b);
    }))].filter(Boolean);
  }
  // What leaves the collection, and what comes back for it.
  function terms() {
    const { reward, tier, before, all } = deal, many = k => reward ? reward.sets * cfg.rewards.perTier : all ? all.filter(b => b.tier === k).length : 1;
    return [h('h3', {}, t('vault.review')), h('div', { className: 'mp-take' }, (reward ? TIERS : all ? TIERS.filter(many) : [tier]).map(k => h('div', {}, face('badge-' + k), h('strong', {}, `${t('tier.' + k)} × ${many(k)}`)))), h('span', { className: 'mp-down', 'aria-hidden': 'true' }),
      reward ? face(goal()) : h('b', { className: 'mp-gain' }, `+${worth()} CREDIT`), h('strong', { className: 'mp-change' }, reward ? t('reward.' + reward.id) : `${before} → ${before + worth()}`), h('p', {}, t('vault.spent'))];
  }
  // The film plays on this canvas and its last frame stays as the receipt picture, so it is kept across renders.
  function film() {
    if (!stage) stage = { box: h('div', { className: 'mp-film' }, h('canvas', { 'aria-hidden': 'true' })), title: h('b', { className: 'mp-gain' }), note: h('p', { role: 'status' }) };
    const { reward, before, after, mode } = deal; stage.title.textContent = reward ? t('reward.' + reward.id) : `+${after - before} CREDIT`;
    stage.note.textContent = mode === 'show' ? t(reward ? 'vault.merging' : 'vault.changing') : reward ? t('vault.won') : `${t('vault.received')} · ${before} → ${after}`;
    return [stage.box, h('div', { className: 'mp-award' }, stage.title, stage.note)];
  }
  function render() {
    const { mode, before, after } = deal, scene = mode !== 'home'; root.dataset.mode = mode; if (mode !== 'show' && mode !== 'done') stage = null;
    credit(['review', 'wait', 'error', 'show'].includes(mode) ? before : mode === 'done' && !deal.reward ? after : wallet.state.credit);
    $('vaultNote').textContent = wallet.simulated ? t(cfg.rewards.sample ? 'vault.sample' : 'records.sample') : ''; $('vaultNote').hidden = !wallet.simulated; $('vaultStage').hidden = !scene;
    body.replaceChildren(...(!scene ? home() : [h('div', { className: 'mp-trade', 'data-mode': mode }, ...(mode === 'review' ? terms() : mode === 'show' || mode === 'done' ? film() : [h('h3', { role: 'status' }, t({ wait: 'vault.working', error: 'vault.unsure', used: 'vault.used' }[mode])), face(goal())]))]));
    $('vaultActs').replaceChildren(...{ home: () => { const all = everything(); if (all.length < 2) return [act('vaultClose', 'nav.back', back)]; const b = act('vaultAll', 'vault.all', () => review({ all, tier: all[0].tier })); b.textContent = t('vault.all', { n: value(all) }); return [act('vaultClose', 'nav.back', back, true), b]; }, review: () => [act('vaultCancel', 'common.cancel', back, true), act('vaultConfirm', 'common.confirm', confirm)], wait: () => [], error: () => [act('vaultLeave', 'nav.back', out, true), act('vaultConfirm', 'vault.retry', confirm)],
      used: () => [act('vaultEnd', 'nav.back', back)], show: () => [act('vaultSkip', 'draw.skip', () => skip && skip(), true)], done: () => [act('vaultEnd', 'draw.done', back)] }[mode]());
  }
  const turn = (mode, more) => { Object.assign(deal, more, { mode }); render(); body.scrollTop = 0; $('vaultTitle').focus({ preventScroll: true }); };
  const review = more => { fresh = null; turn('review', { ...idle(), before: wallet.state.credit, ...more }); };
  async function confirm() {
    if (deal.mode !== 'review' && deal.mode !== 'error') return; const mine = deal; turn('wait');
    const r = await (mine.reward ? ask('claim', mine.reward.id) : mine.all ? ask('redeemAll', mine.all.map(b => b.id)) : ask('redeem', mine.id));
    if (!r.ok) { onBalance(); if (r.reason === 'network') return turn('error'); if (mine.done) mine.done(r); return turn('used'); }
    onBalance(); if (mine.done) mine.done(r); turn('show', mine.reward ? { after: mine.before } : { before: r.before, after: r.after });
    const names = mine.reward ? TIERS.map(k => 'badge-' + k).concat(goal()) : [goal()], late = new Promise(f => setTimeout(f, 4000, []));
    const got = await Promise.race([Promise.all(names.map(n => art.picture(n))), late]), key = mine.reward ? mine.reward.id : mine.tier, images = {};
    names.forEach((n, i) => { images[n.replace(/^(badge|reward)-/, '')] = got[i]; });
    if (names.every((n, i) => got[i])) await runShow({ canvas: stage.box.firstChild, images, key, cost: mine.reward ? mine.reward.sets : 0, value: mine.reward ? 0 : mine.after - mine.before, audio, calm: calm(), font: getComputedStyle(root).getPropertyValue('--ev-font-display'), register: f => { skip = f; }, update: n => credit(mine.before + n) });
    else { stage.box.replaceChildren(face(goal())); audio.play(mine.reward ? 'badge' : 'coin'); }
    skip = null; turn('done'); $('vaultEnd').focus({ preventScroll: true });
  }
  function out() { const pending = deal.mode === 'error'; opened = false; if (!pending) deal = idle(); fresh = null; leave(); }
  // Back from a trade that was started elsewhere returns there; otherwise to the shelf.
  function back() { if (deal.mode === 'home' || deal.direct) out(); else turn('home', idle()); }
  return {
    // tier: the badge that has just been stored, lit up on its shelf.
    open(tier = null) { opened = true; art.want('vault'); fresh = tier; if (deal.mode === 'error') { deal.direct = false; return turn('error'); } turn('home', idle()); if (tier) audio.play('badge', { gain: 0.54, rate: 1.18 }); },
    trade(tier, id, done) { opened = true; art.want('vault'); review({ tier, id, done, direct: true }); },
    get busy() { return opened && (deal.mode === 'wait' || deal.mode === 'show'); }, get mode() { return opened ? deal.mode : null; },
    escape() { if (deal.mode === 'show') { if (skip) skip(); } else if (deal.mode === 'error') out(); else if (deal.mode !== 'wait') back(); },
    refresh() { if (opened) render(); }
  };
}
