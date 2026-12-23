// Camera reference pack for the art team. Usage: node capture.cjs <base-url> <out-dir>
// Drives the page with a fixed clock, so the clip plays at true game speed on any machine.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [base, out] = process.argv.slice(2), tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mp-')), FPS = 30;
const POSE = [['wood', 'near', 0], ['gold', 'mid', 9], ['wood', 'far', -10]];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async (w, h) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage();
    await p.goto(base + '/event/20261223_meow_palm/?dev=1&coins=3&lang=en'); await p.waitForFunction(() => window.MeowPalm && MeowPalm.view);
    await p.click('#coin'); await p.evaluate(() => { MeowPalm.manual(true); MeowPalm.seed(11); }); await p.click('#start');
    await p.evaluate(() => { window.go = dt => { MeowPalm.step(dt); for (const a of document.getAnimations()) { a.pause(); const t = (a.currentTime || 0) + dt * 1000; t >= a.effect.getComputedTiming().endTime ? a.finish() : a.currentTime = t; } }; });
    return p;
  };
  const pose = (p) => p.evaluate(list => { const M = MeowPalm; M.round.t = 20; M.view.clear(); M.round.targets.length = 0; list.forEach(([kind, band, yaw], i) => { const x = { id: 900 + i, kind, band, yaw, born: 0, dies: 999, claimed: false }; M.round.targets.push(x); M.view.spawn(x); }); M.view.look(0, 0); M.view.update(.2, false); go(0.001); }, POSE);
  const shot = (p, n) => p.screenshot({ path: path.join(out, n) });
  const hud = (p, on) => p.evaluate(v => { for (const i of ['hud', 'pops']) document.getElementById(i).style.visibility = v ? '' : 'hidden'; }, on);

  const p = await open(390, 844); await pose(p); await shot(p, '01_view_with-hud.png'); await hud(p, false); await shot(p, '02_view_no-hud.png');
  const mask = async n => { await p.evaluate(() => { MeowPalm.view.pawMask(true); MeowPalm.view.render(); }); await p.screenshot({ path: path.join(tmp, n) }); await p.evaluate(() => MeowPalm.view.pawMask(false)); };
  await mask('guard.png'); fs.copyFileSync(path.join(tmp, 'guard.png'), path.join(out, '03_mask_paws-guard.png'));
  const strikes = [];
  for (const hand of [0, 1]) for (const [, band, yaw] of POSE) {
    await p.evaluate(([band, yaw, hand]) => { const v = MeowPalm.view, at = v.anchorPos(band, yaw); for (let i = 0; i < 20; i++) v.update(.05, true); let s = v.strike(at, .1); if ((s === 'L') !== !hand) { for (let i = 0; i < 20; i++) v.update(.05, true); s = v.strike(at, .1); } v.update(.12, true); }, [band, yaw, hand]);
    const f = `s${hand}${band}.png`; await mask(f); strikes.push(path.join(tmp, f));
  }
  await p.evaluate(() => { for (let i = 0; i < 20; i++) MeowPalm.view.update(.05, true); });
  const rects = p => p.evaluate(() => { const o = document.getElementById('stage').getBoundingClientRect(), r = id => { const b = document.getElementById(id).getBoundingClientRect(); return [b.x - o.x, b.y - o.y, b.width, b.height].map(n => Math.round(n)); }; const out = Object.fromEntries(['hudScore', 'hudTime', 'hudCombo', 'mpBar', 'skills'].map(i => [i, r(i)])); out.reservedShare = [o.width - 96, 8, 36, 36]; out.reservedSound = [o.width - 52, 8, 36, 36]; return out; });
  const info = p => p.evaluate(list => { const M = MeowPalm, c = M.cfg.camera, v = M.view, s = document.getElementById('stage'), W = s.clientWidth, H = s.clientHeight, f = n => +n.toFixed(3);
    return { viewport: [W, H], horizontalFov: f(Math.atan(Math.tan(c.fov * Math.PI / 360) * W / H) * 360 / Math.PI), targets: list.map(([kind, band, yaw]) => { const a = v.anchorPos(band, yaw), q = v.project(a), b = M.cfg.bands[band]; return { band, kind, yaw, distance: b.r, world: [f(a.x), f(a.y), f(a.z)], edgeMetres: b.size, screenCentre: [Math.round(q.x * W), Math.round(q.y * H)], screenEdgePx: Math.round(b.size * H / (2 * Math.tan(c.fov * Math.PI / 360) * Math.hypot(b.r, b.y - c.height))) }; }) }; }, POSE);
  const spec = { units: 'metres, Y up, camera looks down -Z at yaw 0, positive yaw turns right', camera: await p.evaluate(() => ({ position: [0, MeowPalm.cfg.camera.height, 0], ...MeowPalm.cfg.camera })), pawsInCameraSpace: { left: [-0.165, -0.27, -1], right: [0.165, -0.27, -1] }, bands: await p.evaluate(() => MeowPalm.cfg.bands), light: { sunDirectionFrom: [-12, 18, 4] }, views: [] };
  await hud(p, true); spec.views.push({ ...(await info(p)), hud: await rects(p) });
  for (const yaw of [-50, 50]) { await p.evaluate(y => { MeowPalm.view.look(y, 0); MeowPalm.view.update(.01, false); MeowPalm.view.render(); }, yaw); await shot(p, yaw < 0 ? '07_turn-limit_left.png' : '08_turn-limit_right.png'); }
  const q = await open(360, 640); await pose(q); await shot(q, '09_view_360x640.png'); spec.views.push({ ...(await info(q)), hud: await rects(q) });
  fs.writeFileSync(path.join(out, 'camera.json'), JSON.stringify(spec, null, 2) + '\n');
  fs.writeFileSync(path.join(tmp, 'in.json'), JSON.stringify({ strikes, rects: spec.views[0].hud, out }));
  execFileSync('python3', ['-c', `
import json,sys
from PIL import Image,ImageDraw,ImageChops
d=json.load(open(sys.argv[1]));o=d['out']+'/'
u=None
for f in d['strikes']:
    m=Image.open(f).convert('L').point(lambda v:255 if v>127 else 0); u=m if u is None else ImageChops.lighter(u,m)
g=Image.open(o+'03_mask_paws-guard.png').convert('L').point(lambda v:255 if v>127 else 0); g.save(o+'03_mask_paws-guard.png')
u.save(o+'04_mask_paws-strike.png')
h=Image.new('L',g.size,0);dr=ImageDraw.Draw(h)
for k,(x,y,w,H) in d['rects'].items(): dr.rectangle([x*2,y*2,(x+w)*2-1,(y+H)*2-1],fill=128 if k.startswith('reserved') else 255)
h.save(o+'05_mask_hud.png')
v=Image.open(o+'02_view_no-hud.png').convert('RGB')
for m,c in ((u,(255,190,40)),(g,(230,60,60)),(h,(40,120,255))): v=Image.composite(Image.blend(v,Image.new('RGB',v.size,c),.5),v,m.point(lambda x:255 if x else 0))
v.save(o+'06_overlay_all-masks.png')`, path.join(tmp, 'in.json')], { stdio: 'inherit' });

  // Clip: a scripted player turns, strikes and casts, over 14 s of game time from second 20.
  const c = await open(390, 844); await c.evaluate(() => { MeowPalm.round.t = 20; window.bot = { wait: .5, cast: false }; });
  for (let i = 0; i < 14 * FPS; i++) {
    await c.evaluate(dt => { const M = MeowPalm, v = M.view, r = M.round, good = r.targets.filter(x => x.kind !== 'rat' && !x.claimed && r.t - x.born > .3);
      bot.wait -= dt;
      const seen = good.map(x => ({ x, q: v.project(v.anchorPos(x.band, x.yaw)) })).filter(o => o.q.front && o.q.x > .1 && o.q.x < .9).sort((a, b) => a.x.dies - b.x.dies);
      if (bot.wait <= 0 && !r.freeze) { if (r.mp >= 40 && !bot.cast && seen.length > 1) { M.cast('wave'); bot.cast = true; bot.wait = 1; } else if (seen[0]) { M.hitAt(seen[0].q.x, seen[0].q.y); bot.wait = .42; } }
      if (!seen.length && good[0]) v.turn(Math.sign(good[0].yaw - v.yaw) * Math.min(1.8, Math.abs(good[0].yaw - v.yaw)), 0);
      go(dt); }, 1 / FPS);
    await c.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  console.log('clip', await c.evaluate(() => JSON.stringify({ t: MeowPalm.round.t, score: MeowPalm.round.score, counts: MeowPalm.round.counts, wave: bot.cast })));
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'), '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, '10_gameplay_30fps.mp4')]);
  fs.rmSync(tmp, { recursive: true });
})().catch(e => { console.error(e); process.exit(1); });
