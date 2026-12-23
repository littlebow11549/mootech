// Menu pages behind the bottom tabs: shop, history, round detail, badge collection, rules, settings.
// Balances and records come only from the wallet; this file never changes them itself.
import { t, getLocale, setLocale, canChoose, locales } from './i18n.js';

export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v != null) k === 'on' ? el.addEventListener('click', v) : k in el && k !== 'list' ? el[k] = v : el.setAttribute(k, v);
  el.append(...kids.flat().filter(k => k != null && k !== false)); return el;
}
const ICON = {
  home: 'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10', history: 'M3 5v5h5M4 10a9 9 0 1 1 1 8M12 7v6l4 2', collection: 'M2 9h20v4H2zM4 13v8h16v-8M12 9V21M12 9C-1 8 8 -3 12 9C25 8 16 -3 12 9',
  rules: 'M3 4q4 -2 9 1 5 -3 9 -1v15q-4 -2 -9 1 -5 -3 -9 -1zM12 5v15', settings: 'M3 6h6m5 0h7M3 12h11m5 0h2M3 18h3m5 0h10M9 4h5v4H9zM14 10h5v4h-5zM6 16h5v4H6z'
};
const TIERS = ['gold', 'silver', 'bronze'], NAMES = { en: 'English', ko: '한국어', th: 'ไทย', zh: '繁體中文' };

export function createMenu({ cfg, wallet, ask, card, go, onBalance, sound, calm, setCalm, soundSlot, play }) {
  const $ = id => document.getElementById(id), body = $('menuBody');
  let page = null, back = 'home', notice = null, turn = 0;
  const F = { kind: 'rounds', from: '', to: '', stage: '', no: '' };
  let found = null, source = 'sample', detail = null, slow = 0, keepScroll = 0, pager = null, draft = { ...F };

  $('nav').append(...Object.keys(ICON).map(k => {
    const b = h('button', { type: 'button', on: () => go(k) }, h('span')); b.dataset.tab = k;
    b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`); return b;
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
    // A server reply is shown only as server records; anything else keeps its sample label.
    if (mine !== turn) return; if (r.ok) { source = r.source === 'server' ? 'server' : 'sample'; r.list = r.list.filter(x => source !== 'server' || x.source === 'server'); }
    found = r.ok ? { state: 'done', ...r } : { state: 'failed' }; if (page === 'history') results();
  }
  function row(x) {
    if (F.kind === 'credit') { const d = x.after - x.before; return h('div', { className: 'mp-row' }, h('div', { className: 'mp-info' }, h('b', {}, t('history.' + x.type)), x.no && h('small', {}, x.no), h('small', {}, when(x.at))), h('div', { className: 'mp-amount' + (d < 0 ? ' is-out' : '') }, h('b', {}, (d < 0 ? '−' : '+') + Math.abs(d)), h('small', {}, `${x.before} → ${x.after}`))); }
    if (F.kind === 'badges') return h('div', { className: 'mp-row' }, emblem(x.tier), h('div', { className: 'mp-info' }, h('b', {}, t('badge.' + x.tier)), x.no && h('small', {}, x.no), h('small', {}, when(x.at))), h('span', { className: 'mp-state', 'data-state': x.state }, t('history.' + x.state) + (x.credit ? ` +${x.credit}` : '')));
    const best = TIERS.find(k => x.prizes.some(p => p.tier === k)), more = x.prizes.filter(p => p.tier).length, left = (x.draws || 0) - x.prizes.length, b = h('button', { type: 'button', className: 'mp-row is-link', on: () => { detail = x; keepScroll = body.scrollTop; go('detail'); } }, card(x.stage), h('div', { className: 'mp-info' }, h('b', {}, t('stage.' + x.stage)), h('small', {}, when(x.at)), h('small', {}, x.no)),
      x.state === 'done' ? h('div', { className: 'mp-points' }, h('em', {}, String(x.score)), h('small', {}, t('detail.score'))) : h('span', { className: 'mp-state' }, t('history.void')),
      h('span', { className: 'mp-won' }, x.draws ? best || !left ? emblem(best) : chest() : '', more > 1 && h('small', {}, '×' + more))); b.dataset.round = x.id; return b;
  }
  function results() {
    const box = body.querySelector('[data-results]'); if (!box) return; const s = found ? found.state : 'loading', list = box.querySelector('[data-list]');
    box.setAttribute('aria-busy', s === 'loading'); let top = null, msg = null;
    if (s === 'done') {
      const a = found.list;
      top = F.kind === 'rounds' ? null : F.kind === 'badges' ? [[a.length, 'history.won'], [a.filter(x => x.state === 'kept').length, 'history.kept'], [a.filter(x => x.state === 'redeemed').length, 'history.redeemed']]
          : [[a.reduce((n, x) => n + Math.max(0, x.after - x.before), 0), 'history.in'], [a.reduce((n, x) => n + Math.max(0, x.before - x.after), 0), 'history.out']];
      if (!a.length) { top = null; msg = found.total ? 'history.nothing' : 'history.empty'; }
    } else msg = 'history.' + s;
    const rounds = s === 'done' && F.kind === 'rounds' && found.list.length ? found.list : null; sub(rounds ? `${t('history.best')} ${Math.max(...rounds.map(x => x.score || 0))}` : '');
    box.querySelector('[data-stats]').replaceChildren(...(top ? [stats(top)] : rounds ? [h('h3', {}, `${t('records.list')} · ${rounds.length}`)] : []));
    box.querySelector('[data-message]').replaceChildren(...(msg ? [h('p', {}, t(msg)), s === 'failed' && button(t('history.retry'), search, true)].filter(Boolean) : []));
    list.replaceChildren(...pager.slice(s === 'done' ? found.list : []).map(row)); card.paint();
  }
  // Filters apply as they change; typing waits for a short pause so each key does not ask the server.
  function soon(ms = 250) { clearTimeout(slow); slow = setTimeout(() => { if (page === 'history') search(); }, ms); }
  const sub = text => { $('menuSub').textContent = text; $('menuSub').hidden = !text; };
  function history() {
    draft = { ...F }; const field = (k, el) => { el.setAttribute('aria-label', t('history.' + k)); return el; }, money = F.kind === 'credit';
    const input = (k, type) => { const el = h('input', { type, value: draft[k], maxLength: type === 'text' ? 16 : undefined, autocomplete: 'off', placeholder: type === 'text' ? t('history.no') : null }); el.dataset.filter = k; el.addEventListener('input', () => { draft[k] = el.value; soon(); }); return el; };
    const stage = h('select', {}, h('option', { value: '' }, t('history.all')), cfg.stages.map(s => h('option', { value: s.id }, t('stage.' + s.id)))); stage.value = draft.stage; stage.dataset.filter = 'stage'; stage.addEventListener('change', () => { draft.stage = stage.value; soon(0); });
    const reset = h('button', { type: 'button', className: 'mp-reset', on: () => { Object.assign(F, { from: '', to: '', stage: '', no: '' }); render(); search(); } }, t('history.reset'));
    const form = h('form', { className: 'mp-filters' }, !money && field('stage', stage), !money && field('no', input('no', 'text')), !money && reset,
      h('div', { className: 'mp-dates' }, field('from', input('from', 'date')), h('span', { 'aria-hidden': 'true' }, '–'), field('to', input('to', 'date')), money && reset));
    form.addEventListener('submit', e => { e.preventDefault(); soon(0); });
    const list = h('div', { className: 'mp-list', 'data-list': '' });
    const out = [h('div', { className: 'mp-kinds', role: 'group' }, ['rounds', 'badges', 'credit'].map(k => { const b = h('button', { type: 'button', on: () => { Object.assign(F, draft, { kind: k }); render(); search(); } }, t('history.' + k)); b.setAttribute('aria-pressed', F.kind === k); b.dataset.kind = k; return b; })),
      form, h('div', { 'data-results': '' }, h('div', { 'data-stats': '' }), h('div', { className: 'mp-message', role: 'status', 'data-message': '' }), list)];
    pager = window.createRecordPager(list, t, results); return out;
  }
  // Prizes come from the draws recorded against this round. CREDIT shows only on a badge that has its conversion receipt.
  function details() {
    const x = detail, left = (x.draws || 0) - x.prizes.length, blank = x.prizes.filter(p => !p.tier).length; sub(x.no);
    const prize = (icon, name, note, value) => h('div', { className: 'mp-row' }, icon, h('div', { className: 'mp-info' }, h('b', {}, name), note && h('small', {}, note)), h('div', { className: 'mp-amount' }, h('b', {}, value)));
    return [h('div', { className: 'mp-row is-scene' }, card(x.stage), h('div', { className: 'mp-info' }, h('b', {}, t('stage.' + x.stage)), h('small', {}, when(x.at))), x.state === 'done' ? h('em', {}, String(x.score)) : h('span', { className: 'mp-state' }, t('history.void'))),
      x.state !== 'done' && h('p', { className: 'mp-message' }, t('detail.void')),
      x.state === 'done' && h('dl', { className: 'mp-lines' }, x.carryIn != null && line('detail.before', x.carryIn), line('detail.score', x.score), line('detail.draws', x.draws), line('detail.after', x.carry), ...(x.counts ? [line('result.wood', x.counts.wood), line('result.gold', x.counts.gold), line('result.rat', x.counts.rat), line('detail.combo', x.combo)] : [])),
      ...(x.state === 'done' ? [h('h3', {}, t('detail.prizes')), !x.draws && h('p', { className: 'mp-message' }, t('detail.none')), h('div', { className: 'mp-list' },
        x.prizes.filter(p => p.tier).map(p => prize(emblem(p.tier), t('badge.' + p.tier), t('history.' + p.state), p.receipt ? `+${p.credit} CREDIT` : '× 1')),
        blank > 0 && prize(emblem(), t('detail.empty'), '', '× ' + blank), left > 0 && prize(chest(), t('detail.left'), '', '× ' + left))] : [])].filter(Boolean);
  }

  // --- badges: every conversion is confirmed first
  let asking = null;
  function collection() {
    const mine = wallet.state.badges;
    return [source !== 'server' && h('small', { className: 'mp-sample' }, t('records.sample')), h('p', { className: 'mp-message' }, t('collection.note')), h('div', { className: 'mp-list' }, TIERS.map(k => {
      const set = mine.filter(b => b.tier === k), b = h('button', { type: 'button', className: 'mp-small', 'data-art': 'button', disabled: !set.length, on: () => confirm(set[0]) }, t('collection.convert')); b.dataset.convert = k; b.setAttribute('aria-label', `${t('collection.convert')} ${t('badge.' + k)}`);
      return h('div', { className: 'mp-row' }, emblem(k), h('div', { className: 'mp-info' }, h('b', {}, t('badge.' + k)), h('small', {}, t('collection.worth', { n: cfg.draw.credit[k] }))), h('em', {}, '×' + set.length), b);
    })), noticeLine()].filter(Boolean);
  }
  function confirm(badge) { asking = badge; $('confirmArt').dataset.art = 'badge-' + badge.tier; $('confirmArt').parentNode.dataset.result = badge.tier; confirmText(); $('confirmNotice').textContent = ''; $('confirm').hidden = false; $('confirmNo').focus(); }
  const confirmText = () => { if (asking) $('confirmText').textContent = `${t('badge.' + asking.tier)} → ${cfg.draw.credit[asking.tier]} CREDIT`; };
  function closeConfirm() { if (!asking || $('confirmYes').disabled) return; $('confirm').hidden = true; asking = null; $('menuTitle').focus({ preventScroll: true }); }
  $('confirmNo').addEventListener('click', closeConfirm);
  $('confirmYes').addEventListener('click', async () => {
    const both = [$('confirmYes'), $('confirmNo')]; both.forEach(b => { b.disabled = true; }); $('confirmNotice').textContent = t('shop.busy');
    const r = await ask('redeem', asking.id); both.forEach(b => { b.disabled = false; }); onBalance();
    if (r.reason === 'network') { $('confirmNotice').textContent = t('net.retry'); return; }
    if (r.ok) play('coin'); closeConfirm(); notice = r.ok ? ['draw.converted', r] : ['draw.used']; if (page === 'collection') render();
  });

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
  function rules() {
    const s = cfg.score, sign = n => (n > 0 ? '+' : '−') + Math.abs(n);
    return [h('div', { className: 'mp-card-box' }, h('p', {}, t('rules.start')), h('p', {}, t('rules.play', { n: cfg.round.seconds })), cfg.stages.some(x => x.walk) && h('p', {}, t('rules.walk')), h('p', {}, t('rules.mp'))),
      stats([[sign(s.wood), 'result.wood'], [sign(s.gold), 'result.gold'], [sign(s.rat), 'result.rat']]), h('h3', {}, t('rules.skills')),
      h('div', { className: 'mp-list' }, cfg.skills.map(k => h('div', { className: 'mp-row' }, h('i', { className: 'mp-dial', 'data-skill': k.id, 'data-art': 'skill-' + k.id }), h('div', { className: 'mp-info' }, h('b', {}, `${t('skill.' + k.id)} · ${k.cost} MP`), h('small', {}, t('rules.' + k.id)))))),
      h('h3', {}, t('rules.prizes')), h('p', { className: 'mp-message' }, t('rules.draw', { n: cfg.round.pointsPerDraw })),
      h('div', { className: 'mp-tiers' }, TIERS.map(k => h('div', {}, emblem(k), h('b', {}, t('badge.' + k)), h('small', {}, `${cfg.draw.credit[k]} CREDIT`))))];
  }
  function settings() {
    const toggle = h('button', { type: 'button', className: 'mp-switch', role: 'switch', id: 'calmSwitch', on: () => { setCalm(!calm()); toggle.setAttribute('aria-checked', calm()); } }, h('i')); toggle.setAttribute('aria-checked', calm()); toggle.setAttribute('aria-label', t('settings.calm'));
    const slot = h('span', { className: 'mp-soundslot' }); soundSlot(slot);
    return [canChoose() && h('div', { className: 'mp-card-box' }, h('h3', {}, t('settings.language')), h('div', { className: 'mp-langs' }, locales().map(l => { const b = button(NAMES[l], () => setLocale(l), l !== getLocale()); b.setAttribute('aria-pressed', l === getLocale()); b.dataset.lang = l; b.lang = l; return b; }))),
      h('div', { className: 'mp-card-box mp-setting' }, h('b', {}, t('sound.label')), slot), h('div', { className: 'mp-card-box mp-setting' }, h('b', {}, t('settings.calm')), toggle)].filter(Boolean);
  }

  const PAGES = { shop: ['shop.title', shop, null], history: ['history.title', history, 'history'], detail: ['history.title', details, 'history'], collection: ['badges.title', collection, 'collection'], rules: ['rules.title', rules, 'rules'], settings: ['settings.title', settings, 'settings'] };
  function render() {
    const [title, build, tab] = PAGES[page], records = tab === 'history', store = page === 'shop', full = records || store; $('menuTitle').textContent = t(title); sub('');
    // Records and the shop fill the screen under their own banner and leave by the buttons at the bottom; the tabs come back with the other pages.
    $('menuScreen').dataset.look = records ? 'records' : store ? 'shop' : ''; $('menuHead').dataset.art = records ? 'records-hero' : store ? 'shop-hero' : 'marquee'; $('nav').hidden = $('menuBack').hidden = full; $('recordsFoot').hidden = !records; $('shopFoot').hidden = !store;
    $('recordsBack').textContent = t(page === 'detail' ? 'records.back' : 'records.exit'); $('menuSample').hidden = !records || source === 'server';
    body.replaceChildren(...build()); body.dataset.page = page; tabs(tab); card.paint();
  }
  function open(name, from) { const returning = name === 'history' && page === 'detail' && found; notice = null; page = name; if (from) back = from; if (name === 'shop' && deal.mode !== 'error') Object.assign(deal, { mode: 'list', note: '' }); render(); if (name === 'history') { if (returning) { results(); body.scrollTop = keepScroll; const was = body.querySelector(`[data-round="${CSS.escape(detail.id)}"]`); if (was) was.focus({ preventScroll: true }); return; } search(); } body.scrollTop = 0; $('menuTitle').focus({ preventScroll: true }); }
  function goBack() { go(page === 'detail' ? 'history' : page === 'shop' ? back : 'home'); }
  for (const id of ['menuBack', 'recordsBack']) $(id).addEventListener('click', goBack);
  return {
    open, back: goBack, tabs, close() { page = null; turn++; closeConfirm(); }, get page() { return page; }, get asking() { return !!asking; }, get locked() { return page === 'shop' && deal.mode === 'wait'; }, closeConfirm,
    refresh() { if (!page) return; const y = body.scrollTop; render(); if (page === 'history') results(); confirmText(); body.scrollTop = y; }
  };
}
