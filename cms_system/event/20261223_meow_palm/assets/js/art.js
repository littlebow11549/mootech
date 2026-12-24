// Puts finished interface pictures over the CSS stand-ins, slot by slot (see `art` in config.js).
// Each loaded slot becomes one rule for [data-art=<slot>], so buttons built later pick it up too.
// A slot without a file keeps its CSS drawing. With one, the drawing never shows: the place stays empty until the picture is in. Slots with a `group` load only once that group is asked for.
const bare = 'background: none !important; border-color: transparent !important; border-radius: 0 !important; clip-path: none !important; box-shadow: none !important;';
// Safari leaves out the border-image of an element on a layer of its own (will-change, transform, animation) unless it finds something else to paint there; a shadow of 1/255 is enough.
const seen = 'box-shadow: 0 0 0 1px rgb(0 0 0 / .004) !important;';
function rule(name, slot, img) {
  const at = `[data-art="${name}"]`, url = `url("${img.src}")`; let css;
  if (slot.fit === 'slice') {
    const k = img.naturalWidth / slot.box[0];
    css = `${at} { ${bare} ${seen} border-image: ${url} ${slot.slice.map(n => Math.round(n * k)).join(' ')} fill / ${slot.slice.map(n => n + 'px').join(' ')} / 0 stretch !important; } ${at}::before, ${at}::after { visibility: hidden; }`;
  } else css = `${at} { ${slot.fit === 'cover' ? bare.replace('border-radius: 0 !important; ', '') : bare} background: ${url} ${slot.at || 'center'} / ${slot.fit} no-repeat border-box !important; } ${at} > i, ${at} > canvas, ${at}::before, ${at}::after { visibility: hidden !important; }`;
  if (slot.replacesText) css += ` ${at} { color: transparent !important; }`;
  return css + ` :where(button${at}:disabled) { filter: saturate(.35) brightness(.75); }`;
}
const empty = name => { const at = `[data-art="${name}"]`; return `${at} { ${bare} background: none !important; } ${at}::before, ${at}::after { visibility: hidden !important; }`; };
export function createArt(slots, locale, trial = null) {
  const sheet = document.head.appendChild(document.createElement('style')), cache = {}, failed = [], groups = new Set(); let turn = 0, shown = new Map();
  const load = src => cache[src] || (cache[src] = new Promise(done => { const i = new Image(); i.onload = () => done(i); i.onerror = () => { failed.push(src); console.warn('Meow Palm: picture failed', src); done(null); }; i.src = src; }));
  const tryout = (name, lang) => {
    if (!trial) return null; const g = trial.from.find(x => x.slots.includes(name)); return g ? `${g.dir}${g.name || name.replace(g.cut || '', '')}.${g.type}` : null;
  };
  const source = (name, s, lang) => name === 'title' && trial && trial.title && trial.title[lang] || s.file && (typeof s.file === 'string' ? s.file : s.file[lang]) || tryout(name, lang);
  async function refresh() {
    const mine = ++turn, lang = locale(), ready = new Map();
    const rules = await Promise.all(Object.entries(slots).filter(([, s]) => !s.frames).map(async ([name, s]) => { const src = source(name, s, lang), img = src && (!s.group || groups.has(s.group)) && await load(src); if (!img) return src ? empty(name) : ''; ready.set(name, img); return rule(name, s, img); }));
    if (mine !== turn) return; shown = ready; sheet.textContent = rules.filter(Boolean).join('\n');
  }
  sheet.textContent = Object.entries(slots).filter(([name, s]) => !s.frames && source(name, s, locale())).map(([name]) => empty(name)).join('\n');
  const decoded = async img => { if (img) try { await img.decode(); } catch (e) { return null; } return img; };
  return {
    refresh, failed, has: name => shown.has(name),
    want(group) { if (groups.has(group)) return Promise.resolve(); groups.add(group); return refresh(); },
    // For canvases: the decoded picture of a slot, or every frame of a sequence, listed in `file`. null when any of it is missing.
    async picture(name) { const src = source(name, slots[name], locale()); return src ? decoded(await load(src)) : null; },
    async frames(name) {
      const list = slots[name].file; if (!list) return null;
      const all = await Promise.all(list.map(async src => decoded(await load(src)))); return all.every(Boolean) ? all : null;
    }
  };
}
