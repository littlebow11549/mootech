// Every tunable number for the prototype lives here.
export const CONFIG = {
  storageKey: 'meow-palm:sim3',
  wallet: { startCoins: 0, creditPerCoin: 1, creditPerRound: 1, packs: [{ id: 'p1', coins: 1 }, { id: 'p5', coins: 5 }, { id: 'p12', coins: 12 }], simDelayMs: 350, timeoutMs: 8000 },
  // keep: ledger entries held in the browser. The service that replaces the simulation keeps its own history.
  history: { prefix: 'MP-', keep: 1500 },
  round: { seconds: 60, countdown: 3, pointsPerDraw: 10, minScore: 0 },
  score: { wood: 1, gold: 10, rat: -3 },
  mp: { max: 100, wood: 5, gold: 15, comboStep: 0.1, comboCap: 10, comboWindow: 2.0 },
  strike: { contact: { near: 0.09, mid: 0.12, far: 0.15 }, recover: 0.2, cooldown: 0.14 },
  // Seconds from the cast. wave: one palm in a cone, leaves at launch and reaches the far row at impact;
  // beam: sweeps the fullest row; flurry: every crate on stage.
  skills: [
    { id: 'wave', cost: 20, freeze: 0.9, launch: 0.16, impact: 0.4, halfAngle: 15 },
    { id: 'beam', cost: 50, freeze: 1.3, impact: 0.3, sweep: 0.7 },
    { id: 'flurry', cost: 100, freeze: 2.0, impact: 0.35, sweep: 1.3 }
  ],
  // Horizontal drag, same numbers as event/20261222_porters_surprise: radians per canvas width,
  // follow rates per second, release coast and per-pointer drag thresholds.
  drag: { radPerWidth: 2, limit: 0.92, followDrag: 76, followFree: 25, velocityMs: 34, velocityMax: 4, coast: 0.052, coastDecayMs: 38, touchPx: 4, mousePx: 8, keyStep: 0.09 },
  // Metres, Y up, camera looks down -Z at yaw 0; positive yaw turns right. Pitch changes only on a stage that can be walked.
  camera: { height: 1.55, pitch: -12, fov: 65, near: 0.2, far: 160 },
  // Stages with a `walk` area. speed in metres a second; clear: how close the player gets to a crate; minReach and minGap:
  // a new crate's distance from the player and from the others; pitch in degrees (perWidth: per canvas width dragged).
  walk: { speed: 3.6, clear: 0.87, minReach: 1.6, minGap: 1.25, gearClear: 0.89, gearGap: 1.08, keyPitch: 58, pitch: { min: -43, max: 28, start: -6, perWidth: 75 } },
  crosshair: { x: 0.5, y: 0.43 },
  bands: {
    near: { r: 3, y: 0.62, size: 0.8, yaws: [-42, -25, -8, 8, 25, 42] },
    mid: { r: 5.6, y: 1.05, size: 0.85, yaws: [-46, -28, -10, 10, 28, 46] },
    far: { r: 10, y: 1.85, size: 1.05, yaws: [-50, -39, -17, -5, 17, 39, 50] }
  },
  minHitPx: 44,
  phases: [
    { until: 10, every: 1.1, max: 3, life: 3.4, bands: ['near', 'mid'], gold: 0, rider: 0 },
    { until: 25, every: 0.9, max: 4, life: 3.0, bands: ['near', 'mid'], gold: 0.12, rider: 0.2 },
    { until: 40, every: 0.8, max: 5, life: 2.8, bands: ['near', 'mid', 'far'], gold: 0.12, rider: 0.2 },
    { until: 50, every: 0.6, max: 6, life: 2.3, bands: ['near', 'mid', 'far'], gold: 0.13, rider: 0.18 },
    { until: 60, every: 0.42, max: 8, life: 2.0, bands: ['near', 'mid', 'far'], gold: 0.2, rider: 0.15 }
  ],
  // Share of spawns placed near the current view, because portrait shows only about 33 degrees.
  spawnNearView: { share: 0.65, within: 24 },
  // Replayable placeholder results, one after another. Official odds are undecided and must come from the server.
  draw: { testSequence: ['empty', 'bronze', 'silver', 'gold'], credit: { bronze: 1, silver: 2, gold: 3 } },
  // Rewards for collected badges. One set is `perTier` badges of every tier; each entry: { id, sets, limit }, with its picture in
  // art['reward-<id>'] and its name in i18n 'reward.<id>'. Items and prices are undecided, so the list is empty and the section hidden.
  rewards: { perTier: 1, list: [] },
  // Names the rig must expose; left is this game's role, right is the node or morph name inside the GLB.
  character: {
    glb: null,
    bones: { jaw: 'jaw', head: 'head', upperArmL: 'upperArm_L', upperArmR: 'upperArm_R', handL: 'hand_L', handR: 'hand_R', palmL: 'palm_L', palmR: 'palm_R' },
    mouth: { mouthClose: 'mouthClose', jawOpen: 'jawOpen', mouthWide: 'mouthWide', mouthRound: 'mouthRound' },
    clips: { idle: 'idle', say: 'say', strike: 'strike' }
  },
  // glb: null draws the greybox. Set a path (relative to index.html) once the authored scene lands.
  // walk: null turns on the spot; { bound, crates, gear } lets the player walk, see walk.js.
  // ambience: true for a stage model that ambience.js knows.
  stages: [
    { id: 'street', glb: null, walk: null, ambience: false },
    { id: 'gym', glb: null, walk: null, ambience: false },
    { id: 'forest', glb: null, walk: null, ambience: false }
  ],
  // Shared models, same rule: null keeps the greybox. Origins are listed in docs/STAGE_CONTRACT.md.
  // Hit pictures for impact.js: { star, arc }, nine tiles each. Null keeps the plain shards.
  impact: null,
  // true: the authored skills of moves.js. false keeps the plain ones in scene.js.
  moves: false,
  props: { wood: null, gold: null, rat: null, pawL: null, pawR: null },
  // Interface pictures. file: null keeps the CSS stand-in. box is the CSS size on a 390x844 screen; draw at 2x or 3x.
  // contain keeps proportions, cover crops the edges, slice is a stretching frame whose [top, right, bottom, left]
  // edges (CSS px) never stretch. replacesText: the picture carries the word, the page keeps it for screen readers.
  art: {
    title: { fit: 'contain', box: [278, 120], replacesText: true, file: { en: null, ko: null, th: null, zh: null } },
    keyart: { fit: 'cover', box: [390, 396], file: null },
    marquee: { fit: 'slice', box: [390, 143], slice: [24, 40, 24, 40], file: null },
    deck: { fit: 'slice', box: [390, 238], slice: [24, 40, 24, 40], file: null },
    chip: { fit: 'slice', box: [118, 44], slice: [12, 14, 12, 14], file: null },
    coin: { fit: 'contain', box: [76, 76], replacesText: true, file: null },
    'coin-slot': { fit: 'contain', box: [300, 112], file: null },
    'coin-lip': { fit: 'contain', box: [300, 112], file: null },
    start: { fit: 'contain', box: [172, 172], file: null },
    'card-street': { fit: 'cover', box: [346, 230], file: null },
    'card-gym': { fit: 'cover', box: [346, 230], file: null },
    'card-forest': { fit: 'cover', box: [346, 230], file: null },
    'sound-on': { fit: '36px', box: [44, 44], file: null }, 'sound-off': { fit: '36px', box: [44, 44], file: null },
    nav: { fit: 'slice', box: [390, 72], slice: [16, 24, 8, 24], file: null },
    // The records banner keeps its text on the left half; records-deck is the deck picture seen from the top at full width.
    'records-hero': { fit: 'cover', box: [390, 130], file: null },
    'records-deck': { fit: '100% auto', at: 'top', box: [390, 78], file: null },
    // Coin shop: the banner keeps its title on the left; one picture for each pack id in wallet.packs.
    'shop-hero': { fit: 'cover', box: [390, 130], file: null },
    'pack-p1': { fit: 'cover', box: [116, 116], file: null }, 'pack-p5': { fit: 'cover', box: [116, 116], file: null }, 'pack-p12': { fit: 'cover', box: [116, 116], file: null },
    // Loading and countdown share one frame with a title plate across its top edge.
    'gate-panel': { fit: 'slice', box: [336, 196], slice: [44, 30, 30, 30], file: null }, 'gate-title': { fit: 'slice', box: [253, 55], slice: [12, 24, 12, 24], file: null },
    // Loaded on demand by group. Results: banner, backdrop, three counters. Draw: backdrop and the opening chest, 17 square frames of one camera.
    'result-hero': { group: 'result', fit: 'cover', box: [390, 130], file: null }, 'result-stage': { group: 'result', fit: '100% auto', at: 'top', box: [390, 552], file: null },
    'count-wood': { group: 'result', fit: 'contain', box: [70, 70], file: null }, 'count-gold': { group: 'result', fit: 'contain', box: [70, 70], file: null }, 'count-rat': { group: 'result', fit: '135%', box: [70, 70], file: null },
    'draw-stage': { group: 'result', fit: '100% 94%', at: 'top', box: [390, 844], file: null }, chest: { group: 'result', frames: 17, box: [240, 240], file: null },
    tray: { fit: '100% 100%', box: [390, 245], file: null },
    // Badge vault: cabinet with three stands, backdrop for a trade, one picture for each reward id.
    'vault-shelf': { group: 'vault', fit: 'cover', box: [390, 195], file: null }, 'vault-stage': { group: 'vault', fit: '100% 100%', box: [390, 665], file: null },
    'reward-glove': { group: 'vault', fit: 'contain', box: [90, 90], file: null }, 'reward-belt': { group: 'vault', fit: 'contain', box: [90, 90], file: null },
    stick: { fit: 'contain', box: [82, 82], file: null }, 'stick-knob': { fit: 'contain', box: [38, 38], file: null },
    'stage-frame': { fit: 'slice', box: [346, 249], slice: [28, 28, 28, 28], file: null },
    nameplate: { fit: 'slice', box: [194, 40], slice: [12, 24, 12, 24], file: null },
    'arrow-l': { fit: 'contain', box: [44, 64], file: null },
    'arrow-r': { fit: 'contain', box: [44, 64], file: null },
    'hud-top': { fit: 'slice', box: [374, 58], slice: [16, 24, 16, 24], file: null },
    'hud-bottom': { fit: 'slice', box: [390, 156], slice: [28, 32, 16, 32], file: null },
    portrait: { fit: 'contain', box: [46, 46], file: null },
    time: { fit: 'contain', box: [104, 44], file: null },
    pause: { fit: 'contain', box: [44, 44], file: null },
    'skill-wave': { fit: 'contain', box: [76, 76], replacesText: true, file: null },
    'skill-beam': { fit: 'contain', box: [76, 76], replacesText: true, file: null },
    'skill-flurry': { fit: 'contain', box: [76, 76], replacesText: true, file: null },
    'badge-bronze': { fit: 'contain', box: [116, 116], file: null },
    'badge-silver': { fit: 'contain', box: [116, 116], file: null },
    'badge-gold': { fit: 'contain', box: [116, 116], file: null },
    'prize-closed': { fit: 'contain', box: [116, 116], file: null },
    'prize-empty': { fit: 'contain', box: [116, 116], file: null },
    panel: { fit: 'slice', box: [350, 420], slice: [28, 28, 28, 28], file: null },
    button: { fit: 'slice', box: [310, 52], slice: [16, 24, 16, 24], file: null },
    'button-quiet': { fit: 'slice', box: [310, 52], slice: [16, 24, 16, 24], file: null }
  },
  // Archived art under review. It fills empty slots only with ?trial=16 down to 07 on these hosts, so a published page never asks
  // for it. Once a picture is approved, export it to assets/images and name it in `file` above.
  trial: {
    hosts: ['127.0.0.1', 'localhost'], base: '08', latest: '16',
    '08': {
      from: [
        { dir: 'source/images/meow_palm_SRC009_arcade/webp/', type: 'webp', slots: ['marquee', 'deck', 'coin', 'coin-slot', 'start', 'stage-frame', 'arrow-l', 'arrow-r', 'portrait', 'skill-wave', 'skill-beam', 'skill-flurry', 'badge-bronze', 'badge-silver', 'badge-gold', 'prize-closed', 'prize-empty'] },
        { dir: 'source/images/meow_palm_SRC009_arcade/cards/', type: 'webp', cut: 'card-', slots: ['card-street', 'card-gym', 'card-forest'] },
        { dir: 'source/images/meow_palm_SRC009_arcade/sound/', type: 'webp', cut: 'sound-', slots: ['sound-on', 'sound-off'] },
        { dir: 'source/images/meow_palm_SRC008_controls/png/', type: 'png', slots: ['chip', 'nameplate', 'hud-top', 'hud-bottom', 'time', 'pause', 'panel', 'button', 'button-quiet'] },
        { dir: 'source/images/meow_palm_SRC008_controls/', type: 'webp', slots: ['keyart'] }
      ],
      title: { zh: 'source/images/meow_palm_SRC008_controls/png/title.zh.png', other: 'source/images/meow_palm_SRC008_controls/png/title.en.png' },
      stages: { gym: 'source/3d/meow_palm_SRC010_fit/Gym.glb' },
      props: { wood: 'source/3d/meow_palm_SRC005_targets/models/Crate_Wood.glb', gold: 'source/3d/meow_palm_SRC005_targets/models/Crate_Gold.glb', rat: 'source/3d/meow_palm_SRC010_fit/Mouse_Peek.glb', pawL: 'source/effects/meow_palm_SRC003_waves/Waves/art/Paw_L.glb', pawR: 'source/effects/meow_palm_SRC003_waves/Waves/art/Paw_R.glb' }
    },
    // Each other batch lists only what it adds to 08, or replaces. ko and th names are drafts that still need a native check.
    '09': {
      title: { zh: 'source/images/meow_palm_SRC012_logo/title.zh.webp', ko: 'source/images/meow_palm_SRC012_logo/title.ko.webp', th: 'source/images/meow_palm_SRC012_logo/title.th.webp', other: 'source/images/meow_palm_SRC012_logo/title.en.webp' },
      names: { ko: '냥냥펀치 마스터', th: 'เหมียวฝ่ามือเทพ' },
      stages: { street: 'source/3d/meow_palm_SRC011_arenas/street.glb', forest: 'source/3d/meow_palm_SRC011_arenas/forest.glb' },
      walk: { street: { bound: 8.9, crates: 9.65 }, forest: { bound: 9.4, crates: 9.65 } }
    },
    '10': { with: '09', from: [
      { dir: 'source/images/meow_palm_SRC013_records/', type: 'webp', name: 'champion', slots: ['records-hero'] },
      { dir: 'source/images/meow_palm_SRC009_arcade/webp/', type: 'webp', name: 'deck', slots: ['records-deck'] }
    ] },
    '11': { with: '10', from: [
      { dir: 'source/images/meow_palm_SRC014_shop/', type: 'webp', name: 'counter', slots: ['shop-hero'] },
      { dir: 'source/images/meow_palm_SRC014_shop/', type: 'webp', cut: 'pack-', slots: ['pack-p1', 'pack-p5', 'pack-p12'] }
    ] },
    '12': { with: '11', from: [
      { dir: 'source/effects/meow_palm_SRC015_reveal/', type: 'webp', name: 'arena', slots: ['result-stage', 'draw-stage', 'vault-stage'] },
      { dir: 'source/effects/meow_palm_SRC015_reveal/lids/', type: 'webp', name: 'lid{n}', slots: ['chest'] },
      { dir: 'source/effects/meow_palm_SRC015_reveal/', type: 'webp', name: 'Crate_Wood', slots: ['count-wood'] }, { dir: 'source/effects/meow_palm_SRC015_reveal/', type: 'webp', name: 'Crate_Gold', slots: ['count-gold'] }, { dir: 'source/effects/meow_palm_SRC015_reveal/', type: 'webp', name: 'Mouse_Peek', slots: ['count-rat'] },
      { dir: 'source/images/meow_palm_SRC013_records/', type: 'webp', name: 'champion', slots: ['result-hero'] },
      { dir: 'source/images/meow_palm_SRC009_arcade/webp/', type: 'webp', name: 'deck', slots: ['tray'] }
    ] },
    // The rewards and their prices are samples for looking at the vault, not decided ones.
    '13': { with: '12', from: [
      { dir: 'source/effects/meow_palm_SRC016_vault/', type: 'webp', name: 'cabinet', slots: ['vault-shelf'] },
      { dir: 'source/effects/meow_palm_SRC016_vault/', type: 'webp', cut: 'reward-', slots: ['reward-glove', 'reward-belt'] }
    ], rewards: { perTier: 1, sample: true, list: [{ id: 'glove', sets: 1, limit: 1 }, { id: 'belt', sets: 3, limit: 1 }] } },
    // The gym can be walked too; its hanging bags and corner racks are kept clear.
    '14': { with: '13', ambience: true,
      stages: { gym: 'source/3d/meow_palm_SRC017_arenas/gym.glb', street: 'source/3d/meow_palm_SRC017_arenas/street.glb', forest: 'source/3d/meow_palm_SRC017_arenas/forest.glb' },
      walk: { gym: { bound: { x: 7.65, north: 8.85, south: 4.72 }, crates: { x: 8.1, north: 9.73, south: 4.84 }, gear: [{ x: 3.025, z: -11.19 }, { x: 6.22, z: -9.16 }, { x: 8.81, z: -6.01 }, { x: 6.3, z: -8.5, back: true }] } } },
    '15': { with: '14', impact: { star: 'source/3d/meow_palm_SRC018_impacts/fx/kaiju_hit_star.webp', arc: 'source/3d/meow_palm_SRC018_impacts/fx/kaiju_center_arc.webp' },
      props: { wood: 'source/3d/meow_palm_SRC018_impacts/Crate_Wood.glb', gold: 'source/3d/meow_palm_SRC018_impacts/Crate_Gold.glb', rat: 'source/3d/meow_palm_SRC018_impacts/Mouse_Peek.glb' } },
    '16': { with: '15', moves: true },
    '07': { from: [{ dir: 'source/images/meow_palm_SRC008_controls/png/', type: 'png', slots: ['marquee', 'deck', 'coin', 'coin-slot', 'start', 'stage-frame', 'arrow-l', 'arrow-r'] }] }
  },
  // timeoutMs: how long a download may stay silent. minMs keeps the loading screen from flashing past when the stage is already in memory.
  load: { tries: 2, timeoutMs: 20000, minMs: 600 },
  // Candidate sounds, sources in docs/SOUND_SOURCES.md. Several files under one name play in turn.
  volume: 0.8,
  sounds: {
    tap: { files: ['assets/sounds/meow_palm_SFX001_ui-tap.mp3'], gain: 0.8 },
    coin: { files: ['assets/sounds/meow_palm_SFX002_coin-in.mp3'], gain: 0.8 },
    start: { files: ['assets/sounds/meow_palm_SFX003_round-start.mp3'], gain: 1 },
    whoosh: { files: ['assets/sounds/meow_palm_SFX004_palm-whoosh.mp3'], gain: 0.4 },
    wood: { files: ['assets/sounds/meow_palm_SFX005_crate-break-1.mp3', 'assets/sounds/meow_palm_SFX006_crate-break-2.mp3', 'assets/sounds/meow_palm_SFX007_crate-break-3.mp3'], gain: 0.75 },
    gold: { files: ['assets/sounds/meow_palm_SFX008_gold-chime.mp3'], gain: 0.9 },
    // The same recordings again as a late echo; own names, so the echo never mutes the next hit.
    woodTail: { files: ['assets/sounds/meow_palm_SFX005_crate-break-1.mp3', 'assets/sounds/meow_palm_SFX006_crate-break-2.mp3', 'assets/sounds/meow_palm_SFX007_crate-break-3.mp3'], gain: 0.75 },
    goldTail: { files: ['assets/sounds/meow_palm_SFX008_gold-chime.mp3'], gain: 0.9 },
    rat: { files: ['assets/sounds/meow_palm_SFX009_mouse-squeak.mp3'], gain: 0.7 },
    wave: { files: ['assets/sounds/meow_palm_SFX010_palm-wave.mp3'], gain: 0.9 },
    beam: { files: ['assets/sounds/meow_palm_SFX011_meow-beam.mp3'], gain: 0.6 },
    flurry: { files: ['assets/sounds/meow_palm_SFX012_flurry-open.mp3'], gain: 0.7 },
    last: { files: ['assets/sounds/meow_palm_SFX013_last-ten.mp3'], gain: 0.55 },
    end: { files: ['assets/sounds/meow_palm_SFX014_round-end.mp3'], gain: 0.7 },
    badge: { files: ['assets/sounds/meow_palm_SFX015_badge.mp3'], gain: 0.8 },
    empty: { files: ['assets/sounds/meow_palm_SFX016_empty-box.mp3'], gain: 0.7 }
  }
};
