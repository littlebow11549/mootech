// Menu pages behind the bottom tabs: shop, history, round detail, rules, settings. The badge vault is a screen of its own (vault.js).
// Balances and records come only from the wallet; this file never changes them itself.
import { t, getLocale } from './i18n.js';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null) k === 'on' ? el.addEventListener('click', v) : k in el && k !== 'list' ? el[k] = v : el.setAttribute(k, v);
  el.append(...kids.flat().filter(k => k != null && k !== false)); return el;
}
const TABS = ['home', 'history', 'collection', 'rules', 'settings'];
const TIERS = ['gold', 'silver', 'bronze'];

export function createMenu({ cfg, wallet, ask, card, go, onBalance, sound, calm, setCalm, play }) {
  const $ = id => document.getElementById(id), body = $('menuBody');
  let page = null, back = 'home', notice = null, turn = 0;
  const F = { kind: 'rounds', from: '', to: '', stage: '', no: '' };
  let found = null, source = 'sample', detail = null, slow = 0, keepScroll = 0, pager = null, draft = { ...F };

  $('nav').append(...TABS.map((k, at) => {
    const b = h('button', { type: 'button', on: () => go(k) }, h('span')); b.dataset.tab = k;
    b.insertAdjacentHTML('afterbegin', `<i data-art="tab-${k}" aria-hidden="true"></i><i data-art="tab-${k}-on" class="is-on" aria-hidden="true"></i><em class="mp-tile" style="--at:${at}" aria-hidden="true"><em data-art="nav"></em></em>`); return b;
  }));
  function tabs(on) { for (const b of $('nav').children) { b.lastChild.textContent = t('nav.' + b.dataset.tab); b.toggleAttribute('aria-current', b.dataset.tab === on); } }

  const when = at => new Intl.DateTimeFormat({ zh: 'zh-Hant', th: 'th-u-ca-gregory' }[getLocale()] || getLocale(), { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);
  const stats = rows => h('div', { className: 'mp-stats' }, rows.map(([v, k]) => h('div', {}, h('b', {}, String(v)), h('span', {}, t(k)))));
  const line = (k, v) => h('div', {}, h('dt', {}, t(k)), h('dd', {}, v));
  const say = (key, vars) => { notice = key ? [key, vars] : null; const p = body.querySelector('[data-notice]'); if (p) p.textContent = key ? t(key, vars) : ''; };
  const noticeLine = () => h('p', { className: 'mp-notice', role: 'status', 'data-notice': '' }, notice ? t(...notice) : '');
  const emblem = tier => h('i', { className: 'mp-emblem', 'data-tier': tier || 'empty', 'data-art': tier ? 'badge-' + tier : 'prize-empty', 'aria-hidden': 'true' });
  const chest = () => h('i', { className: 'mp-emblem', 'data-tier': 'empty', 'data-art': 'prize-closed', 'aria-hidden': 'true' });
  const button = (label, on, quiet) => h('button', { type: 'button', className: 'mp-main' + (quiet ? ' is-quiet' : ''), 'data-art': quiet ? 'button-quiet' : 'button', on }, label);

  // --- history
  const dayStart = (v, plus = 0) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d + plus).getTime(); };
  async function search() {
    const mine = ++turn; Object.assign(F, draft); F.no = F.no.trim();
    if (F.from && F.to && F.from > F.to) { found = { state: 'order' }; return results(); }
    found = { state: 'loading' }; results();
    const money = F.kind === 'credit', filter = { ...(F.from && { since: dayStart(F.from) }), ...(F.to && { until: dayStart(F.to, 1) }), ...(!money && { stage: F.stage, no: F.no }) };
    const r = await Promise.race([wallet.history(F.kind, filter), new Promise(f => setTimeout(f, cfg.wallet.timeoutMs, { ok: false }))]).catch(() => ({ ok: false }));
    // Keep server records isolated. The local ledger contains actual in-game actions on this device.
    if (mine !== turn) return; if (r.ok) { source = r.source === 'server' ? 'server' : 'sample'; r.list = r.list.filter(x => source !== 'server' || x.source === 'server'); }
    found = r.ok ? { state: 'done', ...r } : { state: 'failed' }; if (page === 'history') results();
  }
  const outcome = x => t('history.' + x.state) + (x.reward ? ` · ${t('reward.' + x.reward)}` : '');
  function row(x) {
    if (F.kind === 'credit') { const d = x.after - x.before; return h('div', { className: 'mp-row', 'data-art': 'records-row' }, h('div', { className: 'mp-info' }, h('b', {}, t(x.pass ? 'party.pass' : 'history.' + x.type)), x.no && h('small', {}, x.no), h('small', {}, when(x.at))), h('div', { className: 'mp-amount' + (d < 0 ? ' is-out' : '') }, h('b', {}, (d < 0 ? '−' : '+') + Math.abs(d)), h('small', {}, `${x.before} → ${x.after}`))); }
    if (F.kind === 'badges') return h('div', { className: 'mp-row', 'data-art': 'records-row' }, emblem(x.tier), h('div', { className: 'mp-info' }, h('b', {}, t('badge.' + x.tier)), x.no && h('small', {}, x.no), h('small', {}, when(x.at))), h('span', { className: 'mp-state', 'data-state': x.state }, outcome(x), x.credit ? ` +${x.credit}` : ''));
    const best = TIERS.find(k => x.prizes.some(p => p.tier === k)), more = x.prizes.filter(p => p.tier).length, left = (x.draws || 0) - x.prizes.filter(p => !p.stageAt).length, b = h('button', { type: 'button', className: 'mp-row is-link', 'data-art': 'records-row', on: () => { detail = x; keepScroll = body.scrollTop; go('detail'); } }, card(x.stage), h('div', { className: 'mp-info' }, h('b', {}, t('stage.' + x.stage)), h('small', {}, when(x.at)), h('small', {}, h('span', {}, x.no), x.mode !== 'normal' && h('mark', {}, t(x.mode === 'party' ? 'party.name' : 'challenge.name')))),
      x.state === 'done' ? h('div', { className: 'mp-points' }, h('em', {}, String(x.score)), h('small', {}, t('detail.score'))) : h('span', { className: 'mp-state' }, t('history.void')),
      h('span', { className: 'mp-won' }, x.draws ? best || !left ? emblem(best) : chest() : '', more > 1 && h('small', {}, '×' + more)), h('span', { className: 'mp-rowarrow', 'data-art': 'fold-arrow' })); b.dataset.round = x.id; return b;
  }
  function results() {
    const box = body.querySelector('[data-results]'); if (!box) return; const s = found ? found.state : 'loading', list = box.querySelector('[data-list]');
    box.setAttribute('aria-busy', s === 'loading'); let top = null, msg = null;
    if (s === 'done') {
      const a = found.list;
      top = F.kind === 'rounds' ? null : F.kind === 'badges' ? [[a.length, 'history.won'], [a.filter(x => x.state === 'kept').length, 'history.kept'], [a.filter(x => x.state !== 'kept').length, 'history.redeemed']]
          : [[a.reduce((n, x) => n + Math.max(0, x.after - x.before), 0), 'history.in'], [a.reduce((n, x) => n + Math.max(0, x.before - x.after), 0), 'history.out']];
      if (!a.length) { top = null; msg = found.total ? 'history.nothing' : 'history.empty'; }
    } else msg = 'history.' + s;
    const rounds = s === 'done' && F.kind === 'rounds' && found.list.length ? found.list : null; sub(rounds ? `${t('history.best')} ${Math.max(...rounds.map(x => x.score || 0))}` : '');
    box.querySelector('[data-stats]').replaceChildren(...(top ? [stats(top)] : rounds ? [h('h3', {}, `${t('records.list')} · ${rounds.length}`)] : []));
    box.querySelector('[data-message]').toggleAttribute('data-empty', msg === 'history.empty');
    box.querySelector('[data-message]').replaceChildren(...(msg ? [h('p', {}, t(msg)), s === 'failed' && button(t('history.retry'), search, true)].filter(Boolean) : []));
    list.replaceChildren(...pager.slice(s === 'done' ? found.list : []).map(row)); card.paint();
  }
  // Filters apply as they change; typing waits for a short pause so each key does not ask the server.
  function soon(ms = 250) { clearTimeout(slow); slow = setTimeout(() => { if (page === 'history') search(); }, ms); }
  const sub = text => { $('menuSub').textContent = text; $('menuSub').hidden = !text; };
  function history() {
    draft = { ...F }; const field = (k, el) => { el.setAttribute('aria-label', t('history.' + k)); return h('label', { className: 'mp-field' }, h('span', {}, t('history.' + k)), el, el.tagName === 'SELECT' && h('i', { className: 'mp-listarrow', 'data-art': 'fold-arrow' })); }, money = F.kind === 'credit';
    const input = (k, type) => { const el = h('input', { type, value: draft[k], maxLength: type === 'text' ? 16 : undefined, autocomplete: 'off', placeholder: type === 'text' ? t('history.no') : null }); el.dataset.filter = k; el.addEventListener('input', () => { draft[k] = el.value; soon(); }); return el; };
    const stage = h('select', {}, h('option', { value: '' }, t('history.all')), cfg.stages.map(s => h('option', { value: s.id }, t('stage.' + s.id)))); stage.value = draft.stage; stage.dataset.filter = 'stage'; stage.addEventListener('change', () => { draft.stage = stage.value; soon(0); });
    const reset = h('button', { type: 'button', className: 'mp-reset', 'data-art': 'button-quiet', on: () => { Object.assign(F, { from: '', to: '', stage: '', no: '' }); render(); search(); } }, t('history.reset'));
    const form = h('form', { className: 'mp-filters' }, h('div', { className: 'mp-filter-heading' }, h('span', {}, t('history.filters')), reset), !money && field('stage', stage), !money && field('no', input('no', 'text')),
      h('div', { className: 'mp-dates' }, field('from', input('from', 'date')), field('to', input('to', 'date'))));
    form.addEventListener('submit', e => { e.preventDefault(); soon(0); });
    const list = h('div', { className: 'mp-list', 'data-list': '' });
    const out = [h('div', { className: 'mp-record-controls' }, h('div', { className: 'mp-kinds', role: 'group' }, ['rounds', 'badges', 'credit'].map(k => { const b = h('button', { type: 'button', on: () => { Object.assign(F, draft, { kind: k }); render(); search(); } }, t('history.' + k)); b.setAttribute('aria-pressed', F.kind === k); b.dataset.kind = k; b.dataset.art = F.kind === k ? 'button' : 'records-tab'; return b; })),
      form), h('div', { 'data-results': '' }, h('div', { 'data-stats': '' }), h('div', { className: 'mp-message', role: 'status', 'data-message': '' }), list)];
    pager = window.createRecordPager(list, t, results); return out;
  }
  // Prizes come from the draws recorded against this round. CREDIT shows only on a badge that has its conversion receipt.
  function details() {
    const x = detail, left = (x.draws || 0) - x.prizes.filter(p => !p.stageAt).length, blank = x.prizes.filter(p => !p.tier).length; sub(x.no);
    const prize = (icon, name, note, value) => h('div', { className: 'mp-row', 'data-art': 'records-row' }, icon, h('div', { className: 'mp-info' }, h('b', {}, name), note && h('small', {}, note)), h('div', { className: 'mp-amount' }, h('b', {}, value)));
    return [h('div', { className: 'mp-row is-scene', 'data-art': 'records-row' }, card(x.stage), h('div', { className: 'mp-info' }, h('b', {}, t('stage.' + x.stage)), h('small', {}, when(x.at))), x.state === 'done' ? h('em', {}, String(x.score)) : h('span', { className: 'mp-state' }, t('history.void'))),
      x.state !== 'done' && h('p', { className: 'mp-message' }, t('detail.void')),
      x.state === 'done' && h('dl', { className: 'mp-lines' }, x.carryIn != null && line('detail.before', x.carryIn), line('detail.score', x.score), x.mode !== 'normal' && line('challenge.pick', t(x.mode === 'party' ? 'party.name' : 'challenge.open')), x.view && line('mode.label', t('mode.' + x.view)), line('detail.draws', x.draws), x.mode !== 'party' && line('detail.after', x.carry), ...(x.counts ? [...(x.mode === 'party' ? [line('party.dots', x.counts.dot || 0)] : [line('result.wood', x.counts.wood), line('result.gold', x.counts.gold)]), line('result.rat', x.counts.rat), line('detail.combo', x.combo)] : [])),
      ...(x.state === 'done' ? [h('h3', {}, t('detail.prizes')), !x.draws && !x.prizes.length && h('p', { className: 'mp-message' }, t('detail.none')), h('div', { className: 'mp-list' },
        x.prizes.filter(p => p.tier).map(p => prize(emblem(p.tier), t('badge.' + p.tier), outcome(p), p.credit ? `+${p.credit} CREDIT` : '× 1')),
        blank > 0 && prize(emblem(), t('detail.empty'), '', '× ' + blank), left > 0 && prize(chest(), t('detail.left'), '', '× ' + left))] : [])].filter(Boolean);
  }

  // --- shop: list -> review -> wait -> ok, or error while the answer is unknown, or back to the list after a definite no.
  // An unanswered purchase stays open until it is settled, so the next attempt asks about the same one.
  const deal = { mode: 'list', pack: null, before: 0, after: 0, note: '' };
  const count = p => t(p.coins === 1 ? 'shop.pack1' : 'shop.pack', { n: p.coins }), packArt = p => h('i', { className: 'mp-packart', 'data-art': 'pack-' + p.id, 'aria-hidden': 'true' });
  function deals(mode, more) { Object.assign(deal, { note: '' }, more, { mode }); if (page !== 'shop') return; render(); body.scrollTop = 0; $('menuTitle').focus({ preventScroll: true }); }
  async function buy() {
    if (deal.mode !== 'review' && deal.mode !== 'error') return; deals('wait'); const r = await ask('buy', deal.pack.id);
    if (r.ok) { play('coin'); deals('ok', { before: r.before, after: r.after }); } else if (r.reason === 'network') deals('error'); else deals('list', { note: 'shop.fail' });
    onBalance();
  }
  function shop() {
    const { mode, pack } = deal, s = wallet.state, coins = mode === 'wait' || mode === 'error' ? deal.before : s.coins;
    const act = (key, on, quiet, id) => { const b = button(t(key), on, quiet); if (id) b.id = id; return b; }, leave = (quiet) => act('nav.back', goBack, quiet, 'shopClose');
    $('shopTest').hidden = !wallet.simulated;
    $('shopActs').replaceChildren(...{ list: () => [leave()], wait: () => [], review: () => [act('common.cancel', () => deals('list', { note: 'shop.canceled' }), true, 'shopCancel'), act('shop.buy', buy, false, 'shopBuy')],
      error: () => [leave(true), act('shop.retry', buy, false, 'shopBuy')], ok: () => [act('shop.more', () => deals('list'), true, 'shopMore'), leave()] }[mode]());
    return [h('div', { className: 'mp-purse' }, h('span', {}, h('i', { className: 'mp-coinface', 'data-art': 'coin' }), t('wallet.coins'), h('b', { 'data-have': '' }, String(coins))), h('span', {}, 'CREDIT', h('b', {}, String(s.credit).padStart(2, '0')))),
      ...(mode === 'list' ? [h('p', { className: 'mp-message', role: 'status', 'data-note': deal.note }, t(deal.note || (coins ? 'shop.hint' : 'shop.empty'))), h('h3', {}, t('shop.select')),
        h('div', { className: 'mp-offers' }, cfg.wallet.packs.map(p => h('button', { type: 'button', className: 'mp-offer', 'data-pack': p.id, on: () => deals('review', { pack: p, before: wallet.state.coins }) }, packArt(p), h('strong', { 'data-art': 'button' }, count(p))))),
        act('shop.badges', () => go('collection'), true, 'shopBadges')]
      : [h('div', { className: 'mp-receipt', role: 'status', 'data-mode': mode }, h('h3', {}, t('shop.' + mode)), packArt(pack), h('strong', {}, (mode === 'error' ? '' : '+ ') + count(pack)),
        mode === 'error' ? h('p', {}, t('shop.check')) : [h('p', {}, t('shop.balance')), h('b', {}, `${deal.before} → ${mode === 'ok' ? deal.after : deal.before + pack.coins}`)])])];
  }
  const unfolded = new Set();
  function rules() {
    const items = cfg.items.list.filter(i => i.shown), s = cfg.score, sign = n => (n > 0 ? '+' : '−') + Math.abs(n);
    // One line per thing: picture, name, what it gives.
    const gain = (pic, name, text, bad) => h('div', { className: 'mp-row' + (bad ? ' is-penalty' : '') }, h('i', { className: 'mp-itempic', 'data-art': pic }), h('div', { className: 'mp-info' }, h('b', {}, t(name))), h('div', { className: 'mp-amount' }, h('b', {}, text)));
    const text = (...lines) => lines.filter(Boolean).map(x => h('p', {}, x)), list = (kind, rows) => h('div', { className: 'mp-list ' + kind }, rows);
    // One panel: every subject is a line that says it in brief, and opens for the rest.
    const fold = (id, pic, name, brief, inner) => {
      const box = h('details', { className: 'mp-fold', 'data-fold': id }, h('summary', {}, h('i', { className: 'mp-itempic', 'data-art': pic }), h('div', { className: 'mp-info' }, h('b', {}, name), h('small', {}, brief)), h('i', { className: 'mp-foldarrow', 'data-art': 'fold-arrow' })), h('div', { className: 'mp-foldbody' }, inner));
      box.open = unfolded.has(id); box.addEventListener('toggle', () => { if (box.open) unfolded.add(id); else unfolded.delete(id); }); return box;
    };
    const p = cfg.party, auto = p.extraItems.find(x => x.auto);
    return [h('div', { className: 'mp-folds' }, [
      fold('play', 'coin', t('rules.title'), t('brief.play', { n: cfg.round.seconds }), [...text(t('rules.start'), t('rules.play', { n: cfg.round.seconds }), cfg.stages.some(x => x.walk) && t('rules.walk')), matchMedia('(pointer: fine)').matches && h('p', { id: 'ruleKeys', className: 'mp-keys' }, t('keys.play'))]),
      fold('score', 'count-gold', t('rules.score'), t('brief.score', { a: s.wood, b: s.gold }), [list('mp-items', [['wood', s.wood], ['gold', s.gold], ['rat', s.rat]].map(([k, n]) => gain((n < 0 ? 'item-' : 'count-') + k, 'result.' + k, sign(n), n < 0))), ...text(t('rules.bonus', { combo: cfg.bonus.over, n: cfg.bonus.seconds }))]),
      fold('skills', 'skill-wave', t('rules.skills'), t('brief.skills'), [...text(t('rules.mp')), list('mp-skilllist', cfg.skills.map(k => h('div', { className: 'mp-row' }, h('i', { className: 'mp-dial', 'data-skill': k.id, 'data-art': 'skill-' + k.id }), h('div', { className: 'mp-info' }, h('b', {}, `${t('skill.' + k.id)} · ${k.cost + ' MP'}`), h('small', {}, t('rules.' + k.id))))))]),
      items.length > 0 && fold('items', 'item-time', t('rules.items'), t('brief.items'), [...text(t('rules.itemsHow')), list('mp-items', items.map(x => gain('item-' + x.id, 'item.' + x.id, x.seconds ? t('pop.time', { n: x.seconds }) : x.mp ? `+${x.mp} MP` : sign(x.points), x.penalty)))]),
      fold('challenge', 'mode-badge-challenge', t('challenge.open'), t('brief.challenge', { n: cfg.challenge.coins, x: cfg.challenge.score }), text(t('rules.challenge', { n: cfg.challenge.coins, x: cfg.challenge.score }))),
      // The party and what each stage of its combo wins.
      p.open && fold('party', 'item-dot', t('party.name'), t('brief.party', { n: p.coins }), [...text(t(p.takesCredit ? 'rules.partyHub' : 'rules.party', { n: p.coins })),
        list('mp-stages', p.stages.map(x => h('div', { className: 'mp-row' }, x.badge ? emblem(x.badge) : chest(), h('div', { className: 'mp-info' }, h('b', {}, t('party.reached', { n: x.combo }))), h('div', { className: 'mp-amount' }, h('b', {}, x.badge ? `${t('badge.' + x.badge)} ×${x.n}` : t('party.draws', { n: x.draws })))))),
        ...text(t('rules.guard', { n: p.guards, slip: p.dots.slip })),
        list('mp-items mp-partyitems', [['dot', 'party.dot', t('party.plus', { n: 1 })], ['auto', 'party.auto', t('pop.time', { n: auto.auto }).replace('+', '')], ['score', 'item.score', t('party.plus', { n: p.boost.score })], ['rat', 'result.rat', t('party.drop', { n: p.dots.slip }), true], ['lady', 'item.lady', t('party.drop', { n: p.dots.slip }), true]].map(([k, name, what, bad]) => gain('item-' + k, name, what, bad)))]),
      fold('prizes', 'badge-gold', t('rules.prizes'), t('brief.prizes', { n: cfg.round.pointsPerDraw }), [...text(t('rules.draw', { n: cfg.round.pointsPerDraw })),
        h('div', { className: 'mp-tiers' }, TIERS.map(k => h('div', {}, emblem(k), h('b', {}, t('badge.' + k)), h('small', {}, `${cfg.draw.credit[k]} CREDIT`), h('small', { 'data-odds': k }, `${cfg.draw.odds[k]}%`)))),
        ...text(t('rules.odds', { n: 100 - TIERS.reduce((n, k) => n + cfg.draw.odds[k], 0), within: cfg.draw.guarantee.within, badge: t('badge.' + cfg.draw.guarantee.tier) }))])
    ])];
  }
  function settings() {
    const toggle = h('button', { type: 'button', className: 'mp-switch', role: 'switch', id: 'calmSwitch', on: () => { setCalm(!calm()); state(); } }, h('i')); toggle.setAttribute('aria-label', t('settings.calm'));
    // Built like the sound row of the pause panel: name, ON or OFF, and the control. The sound switch itself is on the home screen.
    const row = h('div', { className: 'mp-soundrow', 'data-art': 'chip' }, h('b', {}, t('settings.calm')), h('output'), toggle);
    const state = () => { toggle.setAttribute('aria-checked', calm()); row.querySelector('output').textContent = t(calm() ? 'sound.on' : 'sound.off'); row.classList.toggle('is-off', !calm()); };
    state(); row.addEventListener('click', e => { if (!toggle.contains(e.target)) toggle.click(); }); return [h('div', { className: 'mp-setbox' }, row)];
  }

  const PAGES = { shop: ['shop.title', shop, null], history: ['history.title', history, 'history'], detail: ['history.title', details, 'history'], rules: ['rules.title', rules, 'rules'], settings: ['settings.title', settings, 'settings'] };
  function render() {
    const [title, build, tab] = PAGES[page], records = tab === 'history', store = page === 'shop', full = records || store; $('menuTitle').textContent = t(title); sub('');
    // Records and the shop fill the screen under their own banner and leave by the buttons at the bottom; the tabs come back with the other pages.
    $('menuScreen').dataset.look = records ? 'records' : store ? 'shop' : ''; if (records) { $('menuScreen').dataset.art = 'records-full'; delete $('menuHead').dataset.art; delete $('recordsFoot').dataset.art; } else { delete $('menuScreen').dataset.art; $('menuHead').dataset.art = store ? 'shop-hero' : 'marquee'; } $('nav').hidden = $('menuBack').hidden = full; $('recordsFoot').hidden = !records; $('shopFoot').hidden = !store;
    $('recordsBack').textContent = t(page === 'detail' ? 'records.back' : 'records.exit');
    body.replaceChildren(...build()); body.dataset.page = page; tabs(tab); card.paint();
  }
  function open(name, from) { const returning = name === 'history' && page === 'detail' && found; notice = null; page = name; if (from) back = from; if (name === 'shop' && deal.mode !== 'error') Object.assign(deal, { mode: 'list', note: '' }); render(); if (name === 'history') { if (returning) { results(); body.scrollTop = keepScroll; const was = body.querySelector(`[data-round="${CSS.escape(detail.id)}"]`); if (was) was.focus({ preventScroll: true }); return; } search(); } body.scrollTop = 0; $('menuTitle').focus({ preventScroll: true }); }
  function goBack() { go(page === 'detail' ? 'history' : page === 'shop' ? back : 'home'); }
  for (const id of ['menuBack', 'recordsBack']) $(id).addEventListener('click', goBack);
  return {
    open, back: goBack, tabs, close() { page = null; turn++; }, get page() { return page; }, get locked() { return page === 'shop' && deal.mode === 'wait'; },
    refresh() { if (!page) return; const y = body.scrollTop; render(); if (page === 'history') results(); body.scrollTop = y; }
  };
}
