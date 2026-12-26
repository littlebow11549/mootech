// The cabinet GUI parts (default; ?ui=old keeps the previous look). Styles and pictures load in the background; the page changes over only once every one of them is in,
// so a missing file leaves the published look untouched. Pictures reach ui-cabinet.css as --ui-<name>.
export function skinCabinet(pictures) {
  const root = document.documentElement, link = document.createElement('link');
  const loaded = (el, attr, src) => new Promise((done, fail) => { el.onload = done; el.onerror = fail; el[attr] = src; });
  const waits = Object.entries(pictures).map(([name, src]) => {
    const url = new URL(src, document.baseURI).href; root.style.setProperty('--ui-' + name, `url("${url}")`); return loaded(new Image(), 'src', url);
  });
  link.rel = 'stylesheet';
  waits.push(loaded(link, 'href', 'assets/css/ui-cabinet.css' + new URL(document.querySelector('link[href*="main.css"]').href).search));
  document.head.append(link);
  return Promise.all(waits).then(() => { root.dataset.ui = 'new'; }, () => { link.remove(); console.warn('Meow Palm: GUI parts failed, keeping the published look'); });
}
