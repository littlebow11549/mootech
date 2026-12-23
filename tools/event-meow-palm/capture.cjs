// Camera reference pack for the art team. Usage: node capture.cjs <base-url> <out-dir> [stills|street|gym|forest]
// The last argument limits the run to one part, so the parts can run side by side.
// Drives the page with a fixed clock, so the clips play at true game speed on any machine. Needs ffmpeg and Pillow.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [base, out, only] = process.argv.slice(2), tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mp-')), FPS = 30, W = 390, H = 844;
const POSE = [['wood', 'near', -8, false], ['wood', 'mid', -10, true], ['gold', 'mid', 10, false], ['wood', 'far', -5, false], ['wood', 'near', 25, false], ['wood', 'far', 17, true]];
const CLIPS = [['street', 'wave', 7, 36], ['gym', 'beam', 11, 38], ['forest', 'flurry', 5, 46]], SECONDS = 10;
const sounds = path.join(__dirname, '../../event/20261223_meow_palm/assets/sounds/meow_palm_');
const probe = f => execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  const open = async (stage, seed) => {
    await p.goto(base + '/event/20261223_meow_palm/?dev=1&coins=2&lang=en'); await p.waitForFunction(() => document.body.dataset.cards === 'ready', null, { timeout: 90000 });
    await p.click('#coin'); await p.waitForFunction(() => MeowPalm.screen === 'select', null, { timeout: 15000 });
    await p.evaluate(([s, n]) => {
      const M = MeowPalm; M.manual(true); M.seed(n); M.choose(M.cfg.stages.findIndex(x => x.id === s));
      window.go = dt => { M.step(dt); for (const a of document.getAnimations()) { a.pause(); const t = (a.currentTime || 0) + dt * 1000; t >= a.effect.getComputedTiming().endTime ? a.finish() : a.currentTime = t; } };
    }, [stage, seed]);
    await p.click('#start'); await p.waitForFunction(() => MeowPalm.screen === 'play', null, { timeout: 30000 });
  };
  const shot = n => p.screenshot({ path: path.join(out, n) });
  const hud = on => p.evaluate(v => { for (const i of ['hud', 'pops']) document.getElementById(i).style.visibility = v ? '' : 'hidden'; }, on);
  const pose = list => p.evaluate(list => {
    const M = MeowPalm; M.view.clear(); M.round.targets.length = 0; M.round.t = 20; M.round.score = 27; M.round.mp = 65; M.round.combo = 4; M.turner.set(0);
    list.forEach(([kind, band, yaw, rider], i) => { const x = { id: 900 + i, kind, band, yaw, rider, born: 0, dies: 999, claimed: false }; M.round.targets.push(x); M.view.spawn(x); });
    M.view.update(.3, 0, false); for (let i = 0; i < 3; i++) go(.001);
    for (const a of document.getAnimations()) a.finish(); document.getElementById('hudCombo').classList.remove('is-off'); document.getElementById('combo').textContent = 4;
  }, list);

  // --- stills: one camera, three stages
  let spec = null;
  if (!only || only === 'stills') { for (const [stage] of CLIPS) {
    await open(stage, 1); await pose(POSE); await hud(true); await shot(`${stage}_1_hud.png`); await hud(false); await shot(`${stage}_2_clean.png`);
    const cam = await p.evaluate(list => { const v = MeowPalm.view, el = document.getElementById('stage'); return { camera: { position: v.camera.position.toArray(), pitch: MeowPalm.cfg.camera.pitch, fov: v.camera.fov, aspect: +v.camera.aspect.toFixed(4) }, targets: list.map(([kind, band, yaw]) => { const a = v.anchorPos(band, yaw), q = v.project(a); return { kind, band, yaw, world: a.toArray().map(n => +n.toFixed(3)), screen: [Math.round(q.x * el.clientWidth), Math.round(q.y * el.clientHeight)] }; }) }; }, POSE);
    if (!spec) spec = { viewport: [W, H], ...cam }; else if (JSON.stringify({ viewport: [W, H], ...cam }) !== JSON.stringify({ viewport: spec.viewport, camera: spec.camera, targets: spec.targets })) throw new Error('camera differs in ' + stage);
    if (stage === 'street') {
      const tiles = []; const mask = async n => { await p.evaluate(() => { MeowPalm.view.pawMask(true); MeowPalm.view.render(); }); await p.screenshot({ path: path.join(tmp, n) }); await p.evaluate(() => MeowPalm.view.pawMask(false)); return path.join(tmp, n); };
      const rest = await mask('rest.png');
      const reach = await p.evaluate(() => { const v = MeowPalm.view, all = []; for (const band in MeowPalm.cfg.bands) for (const yaw of MeowPalm.cfg.bands[band].yaws) { const q = v.project(v.anchorPos(band, yaw)); if (q.x > 0 && q.x < 1) all.push([band, yaw]); } return all; });
      for (const hand of ['L', 'R']) for (const [band, yaw] of reach) for (const k of [.5, 1.2]) {
        await p.evaluate(([band, yaw, hand, k]) => { const v = MeowPalm.view, settle = () => { for (let i = 0; i < 12; i++) v.update(.05, 0, true); }; settle(); if (v.strike(v.anchorPos(band, yaw), .1) !== hand) { settle(); v.strike(v.anchorPos(band, yaw), .1); } v.update(.1 * k, 0, true); }, [band, yaw, hand, k]);
        tiles.push(await mask(`s${tiles.length}.png`));
      }
      const rects = await p.evaluate(() => { const o = document.getElementById('stage').getBoundingClientRect(); return Object.fromEntries(['hudTop', 'cross', 'hudBottom', 'skills', 'mpBar'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return [id, [r.x - o.x, r.y - o.y, r.width, r.height].map(Math.round)]; })); });
      spec.hud = rects; fs.writeFileSync(path.join(tmp, 'in.json'), JSON.stringify({ rest, tiles, rects, out }));
    }
    await pose([]); await p.evaluate(() => { MeowPalm.view.idle(true); MeowPalm.view.render(); }); await shot(`${stage}_3_plate.png`);
    for (const side of [-1, 1]) { await p.evaluate(s => { const M = MeowPalm; M.view.update(.001, s * M.cfg.drag.limit, true); M.view.render(); }, side); await shot(`${stage}_${side < 0 ? '4_limit-left' : '5_limit-right'}.png`); }
  }
  const { hud: rects, ...rest } = spec; fs.writeFileSync(path.join(out, 'camera.json'), JSON.stringify({ units: 'metres, Y up, camera looks down -Z, positive yaw turns right; screen and hud in CSS px (x, y, width, height)', yawLimitDeg: 52.7, ...rest, hud: rects }, null, 1) + '\n');
  execFileSync('python3', ['-c', `
import json,sys
from PIL import Image,ImageDraw,ImageChops
d=json.load(open(sys.argv[1]));o=d['out']+'/'
bw=lambda f:Image.open(f).convert('L').point(lambda v:255 if v>127 else 0)
rest=bw(d['rest']);u=rest
for f in d['tiles']: u=ImageChops.lighter(u,bw(f))
h=Image.new('L',rest.size,0);dr=ImageDraw.Draw(h)
for k in ('hudTop','hudBottom'):
    x,y,w,H=d['rects'][k];dr.rounded_rectangle([x*2,y*2,(x+w)*2-1,(y+H)*2-1+(60 if k=='hudBottom' else 0)],radius=28 if k=='hudTop' else 40,fill=255)
x,y,w,H=d['rects']['cross'];dr.ellipse([x*2,y*2,(x+w)*2-1,(y+H)*2-1],fill=255)
rest.save(o+'mask_1_paws-rest.png');u.save(o+'mask_2_paws-reach.png');h.save(o+'mask_3_hud.png')
v=Image.open(o+'street_2_clean.png').convert('RGB')
for m,c in ((u,(255,190,40)),(rest,(230,60,60)),(h,(40,120,255))): v=Image.composite(Image.blend(v,Image.new('RGB',v.size,c),.5),v,m)
v.save(o+'mask_4_overlay.png')`, path.join(tmp, 'in.json')], { stdio: 'inherit' }); }

  // --- clips: a scripted player drags, slaps and casts one skill per stage
  for (const [stage, skill, seed, from] of CLIPS) {
    if (only && only !== stage) continue;
    await open(stage, seed); await hud(true);
    await p.evaluate(([id, from]) => { const M = MeowPalm; M.round.t = from; M.round.mp = M.cfg.skills.find(k => k.id === id).cost; M.heard.length = 0; window.bot = { wait: .3, t: 0, done: false, id, zero: null }; }, [skill, from]);
    for (let i = 0; i < SECONDS * FPS; i++) {
      await p.evaluate(dt => {
        const M = MeowPalm, v = M.view, r = M.round, open = r.targets.filter(x => !x.claimed && !x.rider && r.t - x.born > .25); bot.wait -= dt; bot.t += dt;
        const seen = open.map(x => ({ x, q: v.project(v.anchorPos(x.band, x.yaw)) })).filter(o => o.q.front && o.q.x > .12 && o.q.x < .88).sort((a, b) => a.x.dies - b.x.dies);
        if (bot.wait <= 0 && !r.freeze) {
          const save = !bot.done && bot.t > 3;
          if (save && (r.targets.length > 2 && seen.length > 1 || bot.t > 4.2)) { M.cast(bot.id); bot.done = true; bot.wait = .3; }
          else if (seen[0] && !save) { M.hitAt(seen[0].q.x, seen[0].q.y); bot.wait = .3; }
        }
        if (!seen.length && open[0] && !r.freeze) M.turner.nudge(Math.sign(open[0].yaw - v.yaw) * Math.min(.035, Math.abs(open[0].yaw - v.yaw) * Math.PI / 180));
        if (bot.zero == null) bot.zero = M.clock; go(dt);
      }, 1 / FPS);
      await p.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    const log = await p.evaluate(() => ({ heard: MeowPalm.heard.map(h => ({ ...h, at: h.at - bot.zero })), done: bot.done, score: MeowPalm.round.score, counts: MeowPalm.round.counts }));
    const args = [], chain = []; log.heard.filter(h => h.at + h.delay < SECONDS).forEach((h, i) => { args.push('-i', sounds + h.file); chain.push(`[${i + 1}:a]asetrate=${Math.round(44100 * h.rate)},aresample=44100,volume=${(h.gain * .8).toFixed(3)},adelay=${Math.max(0, Math.round((h.at + h.delay) * 1000))}:all=1[a${i}]`); });
    const n = chain.length; chain.push(chain.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${n}:normalize=0,alimiter=limit=0.9,apad[a]`);
    const file = path.join(out, `clip_${stage}_${skill}.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'), ...args, '-filter_complex', chain.join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-t', String(SECONDS), '-movflags', '+faststart', file]);
    console.log('clip', stage, skill, 'cast', log.done, 'score', log.score, JSON.stringify(log.counts), 'sounds', n, 'seconds', probe(file));
  }
  await b.close(); fs.rmSync(tmp, { recursive: true });
})().catch(e => { console.error(e); process.exit(1); });
