// Checks delivered pictures and models against config.js and STAGE_CONTRACT.md before they are connected.
// Usage: node intake.cjs <base-url> <out-dir> [slot=file ...]
//   slot: street, gym, forest, wood, gold, rat, pawL, pawR, character, art.<name>, art.title.<en|ko|th|zh>
//   With no slot=file it checks what config.js points at now. Nothing in the project is changed.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [base, out, ...pairs] = process.argv.slice(2), ROOT = path.join(__dirname, '../../event/20261223_meow_palm'), STAGES = ['street', 'gym', 'forest'], PROPS = ['wood', 'gold', 'rat', 'pawL', 'pawR'];
// Guides, not measured limits: triangles, material batches, megabytes.
const GUIDE = { stage: [60000, 60, 6], wood: [1500, 2, .5], gold: [1500, 2, .5], rat: [3000, 3, .5], pawL: [8000, 3, 1], pawR: [8000, 3, 1], character: [40000, 6, 4] };
const count = { PASS: 0, WARN: 0, FAIL: 0 }, say = (level, slot, text) => { count[level]++; console.log(level.padEnd(4), slot.padEnd(18), text); };
const need = (ok, slot, text, soft) => say(ok ? 'PASS' : soft ? 'WARN' : 'FAIL', slot, text);

function readGlb(slot, buf) {
  if (buf.toString('latin1', 0, 4) !== 'glTF' || buf.readUInt32LE(4) !== 2) { say('FAIL', slot, '不是 glTF 2.0 的 GLB 檔'); return null; }
  const g = JSON.parse(buf.toString('utf8', 20, 20 + buf.readUInt32LE(12))), bad = (g.extensionsRequired || []).filter(x => /draco|meshopt|basisu/.test(x));
  need(!bad.length, slot, bad.length ? '用了讀不到的壓縮：' + bad.join('、') : '沒有用到讀不到的壓縮格式');
  const away = [...(g.buffers || []), ...(g.images || [])].filter(x => x.uri && !x.uri.startsWith('data:')); if (away.length) say('FAIL', slot, '有外部檔案沒包進 GLB：' + away.map(x => x.uri).join('、'));
  const [tri, batch, mb] = GUIDE[STAGES.includes(slot) ? 'stage' : slot], size = buf.length / 1048576; need(size <= mb, slot, `檔案 ${size.toFixed(2)} MB（建議 ${mb} 以內）`, true);
  return { g, tri, batch, bad: bad.length + away.length };
}
(async () => {
  fs.mkdirSync(out, { recursive: true }); const given = Object.fromEntries(pairs.map(x => { const i = x.indexOf('='); return [x.slice(0, i), path.resolve(x.slice(i + 1))]; }));
  const cfg = (await import('file://' + path.join(ROOT, 'assets/js/config.js'))).CONFIG, wanted = {};
  if (!pairs.length) {
    for (const s of cfg.stages) if (s.glb) wanted[s.id] = path.join(ROOT, s.glb); for (const k of PROPS) if (cfg.props[k]) wanted[k] = path.join(ROOT, cfg.props[k]); if (cfg.character.glb) wanted.character = path.join(ROOT, cfg.character.glb);
    for (const [k, a] of Object.entries(cfg.art)) if (a.file) typeof a.file === 'string' ? wanted['art.' + k] = path.join(ROOT, a.file) : Object.entries(a.file).forEach(([l, f]) => { if (f) wanted[`art.${k}.${l}`] = path.join(ROOT, f); });
  } else Object.assign(wanted, given);
  const artOf = k => { const [, n, l] = k.split('.'); return { name: n, lang: l, slot: cfg.art[n] }; };
  for (const k of Object.keys(wanted)) { const known = k.startsWith('art.') ? artOf(k).slot : STAGES.includes(k) || PROPS.includes(k) || k === 'character'; if (!known) { say('FAIL', k, '沒有這個位置'); delete wanted[k]; } else if (!fs.existsSync(wanted[k])) { say('FAIL', k, '找不到檔案 ' + wanted[k]); delete wanted[k]; } }
  if (!Object.keys(wanted).length) { console.log('沒有可檢查的素材。'); process.exit(count.FAIL ? 1 : 0); }

  const url = k => 'intake/' + encodeURIComponent(k) + path.extname(wanted[k]), models = Object.keys(wanted).filter(k => !k.startsWith('art.')), arts = Object.keys(wanted).filter(k => k.startsWith('art.')), info = {};
  for (const k of models) info[k] = readGlb(k, fs.readFileSync(wanted[k]));
  const lines = [...models.filter(k => info[k] && !info[k].bad).map(k => STAGES.includes(k) ? `CONFIG.stages.find(s => s.id === '${k}').glb = '${url(k)}';` : k === 'character' ? `CONFIG.character.glb = '${url(k)}';` : `CONFIG.props.${k} = '${url(k)}';`), ...arts.map(k => { const a = artOf(k); return a.lang ? `CONFIG.art['${a.name}'].file.${a.lang} = '${url(k)}';` : `CONFIG.art['${a.name}'].file = '${url(k)}';`; })];
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  async function open(lang = 'en', connect = true) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); if (lang === 'zh') await c.addInitScript(() => sessionStorage.setItem('event-zh-preview', '1'));
    const p = await c.newPage(); p.on('pageerror', e => say('FAIL', 'page', e.message.slice(0, 200))); p.on('console', m => { if (/Meow Palm:/.test(m.text())) say('FAIL', 'page', m.text().slice(0, 200)); });
    if (connect) await p.route('**/js/config.js', async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()) + '\n' + lines.join('\n') }); });
    await p.route('**/intake/**', r => r.fulfill({ body: fs.readFileSync(wanted[decodeURIComponent(path.parse(new URL(r.request().url()).pathname).name)]), contentType: { '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' }[path.extname(new URL(r.request().url()).pathname)] || 'image/' + path.extname(new URL(r.request().url()).pathname).slice(1) }));
    await p.goto(`${base}/event/20261223_meow_palm/?dev=1&coins=5${lang === 'zh' ? '' : '&lang=' + lang}`); await p.waitForFunction(() => document.body.dataset.cards === 'ready', null, { timeout: 90000 }); return p;
  }
  const shot = (p, n) => p.screenshot({ path: path.join(out, n + '.png') });
  const enter = async (p, stage) => {
    await p.click('#coin'); await p.waitForFunction(() => MeowPalm.screen === 'select', null, { timeout: 15000 }); await p.evaluate(s => { MeowPalm.manual(true); MeowPalm.choose(MeowPalm.cfg.stages.findIndex(x => x.id === s)); }, stage); await p.waitForTimeout(350); await shot(p, stage + '_select');
    await p.click('#start'); await p.waitForFunction(() => MeowPalm.screen === 'play', null, { timeout: 40000 });
    await p.evaluate(() => { const M = MeowPalm; M.view.clear(); M.round.targets.length = 0; M.round.t = 20; M.round.score = 27; M.round.mp = 65; [['wood', 'near', -8], ['wood', 'mid', -10, true], ['gold', 'mid', 10], ['wood', 'far', -5], ['wood', 'near', 25], ['wood', 'far', 17, true]].forEach(([kind, band, yaw, rider], i) => { const x = { id: 900 + i, kind, band, yaw, rider: !!rider, born: 0, dies: 999, claimed: false }; M.round.targets.push(x); M.view.spawn(x); }); M.view.update(.3, 0, false); M.step(.001); });
  };

  // --- pictures
  if (arts.length) {
    const p = await open();
    for (const k of arts) {
      const { slot } = artOf(k), m = await p.evaluate(async src => { const i = new Image(); i.src = src; try { await i.decode(); } catch (e) { return null; } const c = document.createElement('canvas'), w = c.width = Math.min(400, i.naturalWidth), h = c.height = Math.round(w * i.naturalHeight / i.naturalWidth), x = c.getContext('2d'); x.drawImage(i, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; let clear = 0, edge = 0; for (let a = 3, n = 0; a < d.length; a += 4, n++) { if (d[a] < 250) clear++; const X = n % w, Y = (n / w) | 0; if (d[a] > 200 && (X === 0 || Y === 0 || X === w - 1 || Y === h - 1)) edge++; } return { w: i.naturalWidth, h: i.naturalHeight, clear: clear / w / h, edge: edge / (2 * (w + h)) }; }, url(k));
      if (!m) { say('FAIL', k, '圖片打不開'); continue; }
      const [bw, bh] = slot.box, kb = fs.statSync(wanted[k]).size / 1024; need(m.w >= bw * 2 * .98 && (slot.fit === 'contain' && k.startsWith('art.title') ? true : m.h >= bh * 2 * .98), k, `${m.w}×${m.h}，畫面上 ${bw}×${bh}（至少要 2 倍）`);
      const off = Math.abs(m.w / m.h / (bw / bh) - 1); if (!k.startsWith('art.title')) need(off < .03, k, `長寬比與位置相差 ${(off * 100).toFixed(1)}%`, slot.fit !== 'slice'); if (slot.fit !== 'cover' && !/marquee|deck/.test(k)) need(m.clear > .001, k, m.clear > .001 ? '有透明區' : '沒有透明區，會看到方形底', true); if (slot.fit === 'contain' && !/arrow/.test(k) && m.edge > .3) say('WARN', k, '圖案貼到畫布邊緣，可能被切到'); need(kb <= 300, k, `${kb.toFixed(0)} KB（建議 300 以內）`, true);
    }
    await p.context().close(); const langs = [...new Set(['en', ...arts.map(k => artOf(k).lang).filter(Boolean)])];
    await Promise.all(langs.map(async l => { const q = await open(l); await shot(q, `art_${l}_1coin`); if (l === 'en') { await q.click('.mp-plus >> visible=true'); await shot(q, 'art_en_2shop'); await q.click('#shopClose'); await enter(q, 'street'); await shot(q, 'art_en_3play'); await q.evaluate(() => { MeowPalm.round.score = 42; MeowPalm.round.t = 59.99; MeowPalm.step(.05); }); await q.waitForFunction(() => !document.getElementById('toDraw').hidden, null, { timeout: 8000 }); await shot(q, 'art_en_4result'); await q.click('#toDraw'); await shot(q, 'art_en_5draw'); for (const r of ['empty', 'bronze', 'silver', 'gold']) { await q.waitForFunction(() => !document.getElementById('drawMain').disabled); if (await q.isVisible('#drawKeep')) await q.click('#drawKeep'); await q.click('#drawMain'); await q.waitForFunction(r => document.getElementById('prize').dataset.result === r, r); await q.waitForTimeout(500); await shot(q, 'art_en_6' + r); } } await q.context().close(); }));
  }

  // --- models
  const good = models.filter(k => info[k] && !info[k].bad);
  if (good.length) {
    const p = await open(), old = await open('en', false), stage = good.find(k => STAGES.includes(k)) || 'street';
    for (const k of good) {
      const r = await p.evaluate(async ([k, src]) => {
        const THREE = await import(new URL('assets/js/vendor/three-gltf.min.js', document.baseURI)), { loadModel } = await import(new URL('assets/js/stages.js', document.baseURI)); let m; try { m = await loadModel(src, { tries: 1, timeoutMs: 60000 }); } catch (e) { return { error: String(e.message || e) }; }
        m.root.updateMatrixWorld(true); const seen = [], names = [], batches = []; let tri = 0, batch = 0, skins = 0, tex = 0; const wall = new Set(m.colliders);
        m.root.traverse(o => { if (o.name) names.push(o.name); if (!o.isMesh) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; if (wall.has(o)) return; seen.push(o); tri += n; batch++; if (o.isSkinnedMesh) skins++; for (const q of [].concat(o.material)) for (const v of Object.values(q)) if (v && v.isTexture && v.image) tex = Math.max(tex, v.image.width, v.image.height); });
        const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9], v = new THREE.Vector3(); for (const o of seen) for (let i = 0; i < o.geometry.attributes.position.count; i++) { o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld).toArray().forEach((n, j) => { min[j] = Math.min(min[j], n); max[j] = Math.max(max[j], n); }); } const res = { tri: Math.round(tri), batch, skins, tex, min, max, walls: m.colliders.length, lights: m.lights, clips: m.clips.map(c => `${c.name} ${c.duration.toFixed(2)}s`), names };
        if (MeowPalm.cfg.stages.some(s => s.id === k)) {
          m.root.traverse(o => { for (const q of o.isMesh ? [].concat(o.material) : []) q.side = 2; }); const eye = new THREE.Vector3(0, MeowPalm.cfg.camera.height, 0), ray = new THREE.Raycaster(), hits = (from, dir, far) => { ray.set(from, dir.clone().normalize()); ray.far = far; return ray.intersectObjects([...seen, ...m.colliders], false)[0]; }; res.blocked = [];
          for (const [band, B] of Object.entries(MeowPalm.cfg.bands)) for (const yaw of B.yaws) { const at = MeowPalm.view.anchorPos(band, yaw), side = new THREE.Vector3(Math.cos(yaw * Math.PI / 180), 0, Math.sin(yaw * Math.PI / 180)); for (const [u, v] of [[0, 0], [-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5], [0, .85]]) { const q = at.clone().addScaledVector(side, u * B.size); q.y += v * B.size; const d = q.clone().sub(eye), h = hits(eye, d, d.length() - B.size * .4); if (h) { res.blocked.push(`${band} ${yaw}° ← ${h.object.name || '未命名'}`); break; } } }
          const floor = hits(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, -1, 0), 20); res.floor = floor ? floor.point.y : null;
          let open = 0, all = 0; for (let y = -84; y <= 84; y += 6) for (const t of [-35, -20, -8]) { all++; const c = Math.cos(t * Math.PI / 180); if (!hits(eye, new THREE.Vector3(Math.sin(y * Math.PI / 180) * c, Math.sin(t * Math.PI / 180), -Math.cos(y * Math.PI / 180) * c), 160)) open++; } res.holes = open / all;
        }
        return res;
      }, [k, url(k)]);
      if (r.error) { say('FAIL', k, '載入失敗：' + r.error); continue; }
      need(r.tri <= info[k].tri, k, `${r.tri.toLocaleString('en')} 三角面（建議 ${info[k].tri.toLocaleString('en')} 以內）`, true); need(r.batch <= info[k].batch, k, `${r.batch} 個材質批次（建議 ${info[k].batch} 以內）`, true); if (r.tex) need(r.tex <= 2048, k, `最大貼圖 ${r.tex}px（建議 2048 以內）`, true);
      const size = r.max.map((v, i) => v - r.min[i]), mid = r.max.map((v, i) => (v + r.min[i]) / 2), f = a => a.map(n => n.toFixed(2)).join(' × ');
      if (STAGES.includes(k)) {
        need(r.floor != null && Math.abs(r.floor) <= .05, k, r.floor == null ? '玩家腳下沒有地面' : `玩家腳下地面高 ${r.floor.toFixed(2)} m（應為 0）`); need(!r.blocked.length, k, r.blocked.length ? `擋住 ${r.blocked.length} 個箱子位置：${r.blocked.slice(0, 6).join('、')}` : '沒有景物擋住 19 個箱子位置'); need(r.holes === 0, k, r.holes ? `水平線以下有 ${(r.holes * 100).toFixed(0)}% 的方向看穿到天空` : '左右 84° 內，水平線以下沒有破洞');
        console.log('     ', k, `碰撞網格 ${r.walls} 個、燈光${r.lights ? '用模型內的' : '用預設的'}、動畫 ${r.clips.join('、') || '無'}`);
      } else if (k === 'wood' || k === 'gold') { need(size.every(n => Math.abs(n - 1) <= .06), k, `大小 ${f(size)} m（應為 1 × 1 × 1）`); need(mid.every(n => Math.abs(n) <= .04), k, `中心在 ${f(mid)}（應為原點）`); }
      else if (k === 'rat') { need(Math.abs(r.min[1]) <= .03, k, `腳底高 ${r.min[1].toFixed(2)}（應為 0）`); need(size[1] >= .3 && size[1] <= .7, k, `身高 ${size[1].toFixed(2)} m（目前替代品 0.46）`, true); }
      else if (k.startsWith('paw')) { need(r.max[2] > -r.min[2] * 2, k, `前後範圍 z ${r.min[2].toFixed(2)}～${r.max[2].toFixed(2)}（手指朝 −Z，前臂往 +Z）`); need(size[0] >= .12 && size[0] <= .4, k, `寬 ${size[0].toFixed(2)} m（目前替代品約 0.2）`, true); }
      else { need(Math.abs(r.min[1]) <= .03, k, `腳底高 ${r.min[1].toFixed(2)}（應為 0）`); need(size[1] > 1 && size[1] < 1.8, k, `身高 ${size[1].toFixed(2)} m（目前替代品約 1.6，投幣畫面的鏡頭照這個高度取景）`, true); const miss = await p.evaluate(() => MeowPalm.view.character.missing); need(!miss.length, k, miss.length ? '對不到的名稱：' + miss.join('、') : '骨骼、口型、動畫名稱都對上'); if (miss.length) console.log('      模型裡的名稱：' + r.names.slice(0, 80).join(', ') + '\n      動畫：' + (r.clips.join('、') || '無')); }
      if (r.skins && ['wood', 'gold', 'rat'].includes(k)) say('FAIL', k, '含骨架。同畫面會複製多份，請交沒有骨架的模型');
    }
    if (good.includes('character')) { await p.waitForTimeout(400); await shot(p, 'character_1idle'); await p.evaluate(() => MeowPalm.view.character.setMouth({ mouthClose: 0, jawOpen: 1 })); await p.waitForTimeout(150); await shot(p, 'character_2mouth'); await p.evaluate(() => { MeowPalm.view.character.setMouth({ mouthClose: 1, jawOpen: 0 }); MeowPalm.view.character.play('strike'); }); await p.waitForTimeout(280); await shot(p, 'character_3strike'); await shot(old, 'character_0before'); }
    for (const [q, tag] of [[p, 'new'], [old, 'before']]) { await enter(q, stage); for (const [n, yaw] of [['front', 0], ['left', -52.7], ['right', 52.7]]) { await q.evaluate(a => { MeowPalm.view.update(.02, a * Math.PI / 180, false); MeowPalm.view.render(); }, yaw); await shot(q, `${stage}_${n}_${tag}`); } }
  }
  await b.close(); console.log(`\n通過 ${count.PASS}、提醒 ${count.WARN}、不合格 ${count.FAIL}。畫面在 ${out}，造型、材質、面向要用眼睛看。`); process.exit(count.FAIL ? 1 : 0);
})().catch(e => { console.error('STOPPED', e.message.slice(0, 600)); process.exit(1); });
