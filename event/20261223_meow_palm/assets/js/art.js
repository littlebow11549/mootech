// Puts finished interface pictures over the CSS stand-ins, slot by slot (see `art` in config.js).
// Each loaded slot becomes one rule for [data-art=<slot>], so buttons built later pick it up too.
// A slot that is empty or fails to load keeps its stand-in.
const bare = 'background: none !important; border-color: transparent !important; border-radius: 0 !important; clip-path: none !important; box-shadow: none !important;';
function rule(name, slot, img) {
  const at = `[data-art="${name}"]`, url = `url("${img.src}")`; let css;
  if (slot.fit === 'slice') {
    const k = img.naturalWidth / slot.box[0];
    css = `${at} { ${bare} border-image: ${url} ${slot.slice.map(n => Math.round(n * k)).join(' ')} fill / ${slot.slice.map(n => n + 'px').join(' ')} / 0 stretch !important; }`;
  } else css = `${at} { ${bare} background: ${url} center / ${slot.fit} no-repeat border-box !important; } ${at} > i, ${at}::before, ${at}::after { visibility: hidden !important; }`;
  if (slot.replacesText) css += ` ${at} { color: transparent !important; }`;
  return css + ` :where(button${at}:disabled) { filter: saturate(.35) brightness(.75); }`;
}
export function createArt(slots, locale) {
  const sheet = document.head.appendChild(document.createElement('style')), cache = {}, failed = []; let turn = 0;
  const load = src => cache[src] || (cache[src] = new Promise(done => { const i = new Image(); i.onload = () => done(i); i.onerror = () => { failed.push(src); console.warn('Meow Palm: picture failed, using the stand-in', src); done(null); }; i.src = src; }));
  async function refresh() {
    const mine = ++turn, lang = locale();
    const rules = await Promise.all(Object.entries(slots).map(async ([name, s]) => { const src = s.file && (typeof s.file === 'string' ? s.file : s.file[lang]), img = src && await load(src); return img ? rule(name, s, img) : ''; }));
    if (mine === turn) sheet.textContent = rules.filter(Boolean).join('\n');
  }
  return { refresh, failed };
}
