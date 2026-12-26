// Every tunable number for the prototype lives here.
export const CONFIG = {
  storageKey: 'meow-palm:sim3',
  wallet: { shop: 'cms', startCoins: 50, creditPerCoin: 1, coinsAtOnce: 10, creditPerRound: 1, packs: [{ id: 'p1', coins: 1 }, { id: 'p5', coins: 5 }, { id: 'p12', coins: 12 }], simDelayMs: 350, timeoutMs: 8000 },
  // keep: ledger entries held in the browser. The service that replaces the simulation keeps its own history.
  history: { prefix: 'MP-', keep: 1500 },
  round: { seconds: 60, countdown: 3, pointsPerDraw: 100, minScore: 0 },
  score: { wood: 1, gold: 10, rat: -3 },
  // Challenge mode: `coins` inserted in a row, with no round between them, give one ticket, and one round spends it. In that round crates score
  // `score` times as much; every, max and life stretch the times between crates, the number standing and how long they stay; rain stretches the times
  // between the crates that keep coming during the flurry, rider is added to the share of mice, bonusOver is the combo that opens bonus time.
  // linger: ms the machine waits for the next coin, call: ms the news stays up.
  challenge: { coins: 10, score: 3, every: 3, max: 0.4, life: 0.55, rain: 2.2, rider: 0.08, bonusOver: 40, linger: 1500, call: 1700 },
  // The party stage. Not open to players until its art and music are in; ?party=demo opens it for trying the rules, with stand-ins.
  // `coins` put in at once buy one pass, which pays for the whole round; credit: how many CREDIT come back with it. stages: the prizes. Every stage the best combo has reached is paid, each with `draws` or `n` badges of a tier. Worth about 30 CREDIT together at a combo of 150, the price of the pass; points give no draws here.
  // dots: what is hit instead of crates. slip: what a slip takes off the combo; steps, times: points of a dot from each step on. within: degrees off the view, r and y: metres, above: degrees over eye level, so none hides behind the prizes, apart: least degrees between two, large ones keep clear of each other's rims. sizes: tiny, middle and large ones, each a share of all with its smallest and largest in metres and the distances it hangs at; big: every so many a huge one, not closer than `from`, dots below `over` metres may hang in front of it, with the full drum.
  // auto: that item strikes `rate` dots a second for `seconds` by itself, and nothing breaks the combo meanwhile. extraItems join the usual ones, mr mouse on his own feet among them.
  party: {
    // Its own stage, the fourth, locked without a pass. `frames`: the stage it borrows the portrait of the score bar from.
    // lasers: strength of the light show up to each second of the music; between the two last marks the music goes round.
    stage: { id: 'party', glb: 'assets/3d/models/meow_palm_3D040_stage-party.glb', frames: 'gym', walk: { bound: 8.6, crates: 9.2 }, lasers: { bpm: 135.04, power: [[21.33, 0.62], [28.44, 0.42], [Infinity, 0.95]] } },
    // takesCredit: CREDIT makes up for missing coins, one for one, coins first. Switched on for visitors from the game centre.
    open: true, coins: 30, credit: 0, takesCredit: false, seconds: 90, cooldown: 0.2, 
    stages: [{ combo: 20, draws: 10 }, { combo: 50, badge: 'bronze', n: 5 }, { combo: 100, badge: 'silver', n: 5 }, { combo: 150, badge: 'gold', n: 4 }, { combo: 200, badge: 'gold', n: 6 }, { combo: 300, badge: 'gold', n: 6 }],
    dots: { score: 1, mp: 2, slip: 30, steps: [0, 20, 50, 100, 150, 200, 300], times: [1, 2, 3, 4, 4, 5, 5], within: 33, r: [3.4, 7.6], y: [0.75, 2.7], above: 11, apart: 4.6, size: 0.62, sizes: [{ share: 0.42, size: [0.25, 0.36], r: [3.4, 4.8] }, { share: 0.38, size: [0.48, 0.7], r: [3.4, 7.6] }, { share: 0.2, size: [0.9, 1.12], r: [4.4, 7.6] }], big: { every: 7, size: 1.6, from: 5.6, over: 0.8 }, art: { big: 'assets/images/ui/meow_palm_IMG135_party-dot-large.webp', dot: 'assets/images/ui/meow_palm_IMG114_party-dot.webp', hit: 'assets/images/ui/meow_palm_IMG115_party-dot-hit.webp' } },
    // In step with the music, 135.04 beats a minute: the chorus first, four quiet bars from 21.3 s, the drop at 28.44 s. `every` counts in beats: 1/2, 2/5 and 1/4.
    phases: [
      { until: 14.22, every: 0.2222, max: 12, life: 3.4, bands: ['mid'], gold: 0, rider: 0 }, { until: 28.44, every: 0.1777, max: 16, life: 3.2, bands: ['mid'], gold: 0, rider: 0 },
      { until: 63.98, every: 0.1111, max: 24, life: 3, bands: ['mid'], gold: 0, rider: 0 }, { until: 75, every: 0.1111, max: 24, life: 2.6, bands: ['mid'], gold: 0, rider: 0 },
      { until: 90, every: 0.0889, max: 32, life: 2.6, bands: ['mid'], gold: 0, rider: 0 }
    ],
    // Mice and cats dancing between the dots, more of them the longer it goes. They cost what they cost elsewhere: points and the combo.
    // far: lighter copies for those standing further than `from` metres. crowd: how many at once until each second; ladies: share of cats; troupe: skeletons of each kind, beats between them, and heights before the item's own scale; r: metres from the player; within: degrees off the view; apart: metres; slide: metres to each side.
    dancers: { glb: { rat: 'assets/3d/models/meow_palm_3D043_dancer-rat-baked.glb', lady: 'assets/3d/models/meow_palm_3D044_dancer-lady-baked.glb' }, far: { from: 5, rat: 'assets/3d/models/meow_palm_3D045_dancer-rat-far-baked.glb', lady: 'assets/3d/models/meow_palm_3D046_dancer-lady-far-baked.glb' }, crowd: [[8, 1], [18, 2], [28.44, 3], [46, 4], [63.98, 5], [75, 6], [79, 9], [83, 11], [90, 13]], ladies: 0.42, troupe: { groups: 3, ahead: 10, tall: { lady: 1.5, rat: 0.5 } }, every: 0.8, r: [3.7, 7], within: 36, apart: 1.05, life: [6, 9], slide: 0.24, bpm: 135.04 },
    // The last fifteen seconds: the floor fills (a dancer every so many seconds), dots hang closer, before and behind the dancers too (apart: degrees), and the auto item comes for certain at these times, besides its share of the round.
    finale: { from: 75, dancers: 0.3, apart: 3.6, auto: [76.5, 84] },
    // The combo guard: each one struck is kept, up to this many, and one is spent instead of the combo at a slip.
    guards: 3,
    // The item that gives points elsewhere adds this much to the combo.
    boost: { score: 10 },
    itemTimes: { first: [4, 6], every: [2.5, 4.5] }, auto: { rate: 9 },
    extraItems: [
      { id: 'auto', glow: 0xc46bff, glowSize: 1.15, lit: 0.42, glb: 'assets/3d/models/meow_palm_3D041_item-auto.glb', weight: 1.4, perRound: 3, size: 0.72, y: 1.85, r: 5.2, yaws: [-10, -6, 0, 6, 10], life: 5, auto: 5, sound: ['gold', 1.4] },
      { id: 'rat', glow: 0xff6a5a, glowSize: 0.9, lit: 0.1, glb: 'assets/3d/models/meow_palm_3D006_rat.glb', scale: 1.9, weight: 1.6, perRound: 5, size: 1, y: 0.5, r: 4.4, yaws: [-9, -4, 4, 9], life: 4.5, points: -3, penalty: true, wide: 0.7, hurt: 0.5, sound: ['rat', 1] }
    ]
  },
  // Hits in a row without a miss: [hits, times the MP of a crate] and [hits, extra loops of the flurry, 1.5 s each]. A palm that
  // breaks nothing, or a mouse, starts the count again.
  mp: { max: 100, wood: 5, gold: 10 }, combo: { mp: [[0, 1], [5, 1.25], [15, 1.5], [30, 2]], flurry: [[0, 0], [15, 1], [30, 2]], loop: 1.5 },
  // First-person paws at rest: one breath in seconds, the share spent breathing in, then metres and radians at full breath.
  breath: { seconds: 3.4, inhale: 0.42, rise: 0.03, out: 0.009, reach: 0.018, tilt: 0.07 },
  // The basic attack: one palm to the crosshair per tap. range in metres, cooldown between two shots, contact: seconds of flight to each row, beyond: seconds more for every metre past the last.
  strike: { range: 60, cooldown: 0.24, contact: { near: 0.15, mid: 0.18, far: 0.215 }, beyond: 0.009, recover: 0.2 },
  // Seconds from the cast. basic: fired through `strike`; beam: a blade leaves at `leave` and cuts the fullest row when it gets there; flurry: every crate on stage, and rain: the ones that keep coming while it lasts.
  // clock 'run' keeps the round clock going during the skill; without it the clock waits. cooldown is optional.
  skills: [
    { id: 'wave', cost: 0, basic: true },
    { id: 'beam', cost: 50, freeze: 1.3, leave: 0.3, impact: 0.5, sweep: 0.2 },
    { id: 'flurry', cost: 100, freeze: 5.0, impact: 0.35, sweep: 4.25, rain: { first: 0.4, every: 0.45, stop: 0.8, hit: 0.28, yaws: [-26, -16, -7, 7, 16, 26], bands: ['near', 'mid', 'far'] } }
  ],
  // Finger drag: the view goes where the finger goes. radians per canvas width, follow rates per second, release coast
  // (0: the view stops with the finger) and per-pointer drag thresholds.
  drag: { radPerWidth: 2, limit: 0.92, followDrag: 76, followFree: 25, velocityMs: 34, velocityMax: 4, coast: 0, coastDecayMs: 38, touchPx: 4, mousePx: 8, keyStep: 0.09,
    // A short touch strikes even when the finger slid a little: at most this far and this long. aim: seconds the crosshair stays where it struck.
    tap: { px: 16, ms: 280, aim: 0.45 } },
  // Mouse, captured by the page: radians of view per px moved; `jump` drops the false leaps some browsers report.
  // Where it cannot be captured the crosshair rides on the cursor, and within `edge` of a side the view turns up to `rate` radians a second.
  mouse: { radPerPx: 0.0024, jump: 260, edge: 0.24, rate: 2.6 },
  // Metres, Y up, camera looks down -Z at yaw 0; positive yaw turns right. Pitch changes only on a stage that can be walked.
  camera: { lower: 0.154, height: 1.55, pitch: -12, fov: 88, near: 0.2, far: 160 },
  // Pixels of the 3D picture per CSS px. A device that averages over `slow` ms a frame for `frames` frames drops one step, down to `min`.
  quality: { max: 2, min: 1, step: 0.25, slow: 26, frames: 60, far: 5.5 },
  // Stages with a `walk` area. speed in metres a second; clear: how close the player gets to a crate; minReach and minGap:
  // a new crate's distance from the player and from the others; pitch in degrees (perWidth: per canvas width dragged).
  // step: metres walked for one footfall sound.
  walk: { speed: 3.6, step: 1, clear: 0.87, minReach: 1.6, minGap: 1.25, minTouch: 0.95, gearClear: 0.89, gearGap: 1.08, keyPitch: 58, pitch: { min: -43, max: 28, start: -8, perWidth: 75 } },
  // assist: CSS px around the crosshair in which the nearest crate still counts as aimed at.
  crosshair: { x: 0.5, y: 0.43, assist: 14 },
  // Three ways to see the same round: 'first' through the cat's eyes, 'head' close over its head, 'third' with the whole cat in view. Both cameras stand straight behind it, high enough that the head stays under the crosshair. Rules, reach and crosshair are shared.
  // third, in metres: how far behind, to the right of and above the ground the camera sits; `edge` is how far it may
  // go past the crates' limits, `wall` is kept from scenery, `low` from the floor; `lift` raises it when there is no room behind.
  // Pictures of the round key that switches the view: `lens` leads behind the cat, `sight` back to its eyes.
  viewKey: { lens: 'assets/images/ui/meow_palm_IMG101_view-lens.svg', sight: 'assets/images/ui/meow_palm_IMG102_view-aim.svg' },
  views: { list: ['first', 'head', 'third'], start: 'first', head: { back: 1.4, side: 0, height: 2.3, edge: 1.6, wall: 0.25, low: 0.35, lift: 0.5 }, third: { back: 3.8, side: 0, height: 2.2, edge: 1.6, wall: 0.25, low: 0.35, lift: 0.9 } },
  // The cat in the third-person view. hit: second of the palm clip in which it lands; lead: how much of the clip runs before that; stride: radians a metre.
  fighter: {
    glb: 'assets/3d/models/meow_palm_3D009_miao-v10.glb', scale: 1.15, hit: 17 / 30, lead: 0.2, aimHold: 0.55, stride: 4.2,
    bones: { thighL: 'thighL', thighR: 'thighR', shinL: 'shinL', shinR: 'shinR', footL: 'footL', upperArmL: 'upper_armL', upperArmR: 'upper_armR', spine: 'spine', tail: 'tail_01', socketL: 'palm_socketL', socketR: 'palm_socketR' },
    clips: { idle: 'Miao_Idle', palmL: 'Miao_Palm_L', palmR: 'Miao_Palm_R' },
    // Added on top of the standing clip while the cat neither walks nor strikes; radians, except swell (share of its height). look: first glance after so many seconds, then every so many.
    rest: { swell: 0.022, chest: 0.075, arms: 0.09, sway: 0.04, tail: 0.3, ear: 0.55, turn: 0.42, look: [2.2, 7.5] }
  },
  bands: {
    near: { r: 3, y: 0.62, size: 0.8, yaws: [-62, -37, -12, 12, 37, 62] },
    mid: { r: 5.6, y: 1.05, size: 0.85, yaws: [-46, -28, -10, 10, 28, 46] },
    far: { r: 10, y: 1.85, size: 1.05, yaws: [-50, -39, -17, -5, 17, 39, 50] }
  },
  minHitPx: 44,
  // Things that come up at random between the crates. An item without `glb` is not in the game and not in the rules, only its turn passes.
  // wait: ms a stage waits for item models still on their way. first, every: seconds, drawn between the two; one at a time. weight: share among the items; perRound: how often at most;
  // size: metres, y: height of its middle, r and yaws: metres from the player and degrees off the view, so it always comes up in sight (nearer by `closer` in front of a wall), life: seconds on stage. seconds, mp, points: what hitting it gives. glow, glowSize, glowUp: colour, reach and height above the middle, in metres, of the light around it; lit: share of its own colours it gives off. penalty: ends the combo too,
  // is never picked by the aim assist and skills pass it by. clips: names in the GLB, `hit` plays for `hurt` seconds before it leaves.
  items: { wait: 3000, first: [6, 9], every: [6, 10], closer: [1, 0.8, 0.62], list: [
    { id: 'time', glow: 0xff7a2e, glowSize: 1.05, lit: 0.42, glb: 'assets/3d/models/meow_palm_3D034_item-time.glb', weight: 1, perRound: 2, size: 0.72, y: 1.85, r: 5.2, yaws: [-10, -6, 0, 6, 10], life: 4.5, seconds: 5, sound: ['gold', 1.2] },
    { id: 'mp', glow: 0x35c4ff, glowSize: 1.05, lit: 0.42, glb: 'assets/3d/models/meow_palm_3D035_item-mp.glb', weight: 1.2, perRound: 3, size: 0.72, y: 1.85, r: 5.2, yaws: [-10, -6, 0, 6, 10], life: 4.5, mp: 30, sound: ['gold', 1] },
    { id: 'score', glow: 0xffc62e, glowSize: 1.05, lit: 0.42, glb: 'assets/3d/models/meow_palm_3D036_item-score.glb', weight: 1.2, perRound: 3, size: 0.72, y: 1.85, r: 5.2, yaws: [-10, -6, 0, 6, 10], life: 4, points: 20, sound: ['gold', 0.85] },
    { id: 'lady', glow: 0xff6fb4, glowSize: 1.3, glowUp: 0.1, lit: 0.12, glb: 'assets/3d/models/meow_palm_3D037_item-lady.glb', weight: 1.6, perRound: 4, size: 1.5, y: 0.75, r: 4.4, yaws: [-8, -3, 3, 8], life: 5, points: -20, penalty: true, wide: 0.56, hurt: 0.7, clips: { idle: 'Lady_Pose', hit: 'Lady_Hit' }, sound: ['lady', 1] }
  ] },
  // Hitting a mouse. pattern: ms on, off, on for the phone's motor; px and ms: how far and how long the picture jolts.
  buzz: { pattern: [70, 40, 110], px: 9, ms: 360 },
  // A golden crate stays this share of the time a wooden one would.
  goldLife: 0.6,
  // Once the combo passes `over`, the round clock stops for `seconds` and every crate is golden. perRound: how often in one round.
  bonus: { over: 100, seconds: 10, perRound: 1, phase: { every: 0.3, max: 8, life: 4.2, bands: ['near', 'mid'], gold: 1, rider: 0 } },
  phases: [
    { until: 10, every: 0.4, max: 7, life: 4.2, bands: ['near', 'mid'], gold: 0, rider: 0 },
    { until: 25, every: 0.36, max: 8, life: 4.2, bands: ['near', 'mid'], gold: 0.12, rider: 0.2 },
    { until: 40, every: 0.32, max: 9, life: 4.2, bands: ['near', 'mid', 'far'], gold: 0.12, rider: 0.2 },
    { until: 50, every: 0.28, max: 10, life: 4.2, bands: ['near', 'mid', 'far'], gold: 0.13, rider: 0.18 },
    { until: 60, every: 0.24, max: 12, life: 4.2, bands: ['near', 'mid', 'far'], gold: 0.2, rider: 0.15 }
  ],
  // Share of spawns placed near the current view, because portrait shows only about 33 degrees.
  spawnNearView: { share: 0.65, within: 24 },
  // Walkable stages. ahead: keep `count` crates within `reach` metres and these degrees of the view; around: the share that comes up
  // beside or behind the player instead, which stays longer because it has to be found; few/refill: below this many crates the next comes sooner.
  spawn: { first: 0.12, few: 3, refill: 0.14, ahead: { count: 2, reach: 3.2, within: 19, band: 'near', yaws: [-12, 12], gap: 20 }, around: { share: 0.2, after: 10, from: 70, to: 180, life: 1.5 } },
  // Percent for each tier, the rest is an empty crate; `within` draws bring at least one of the guaranteed tier. Same shape as
  // event/20261222_porters_surprise: grand prize 2, second 5, special 8, one guaranteed in 50. A real service has to draw on its own side.
  draw: { odds: { gold: 2, silver: 5, bronze: 8 }, guarantee: { tier: 'gold', within: 50 }, credit: { bronze: 1, silver: 2, gold: 3 } },
  // Rewards for collected badges. One set is `perTier` badges of every tier; each entry: { id, sets, limit }, with its picture in
  // art['reward-<id>'] and its name in i18n 'reward.<id>'. Items and prices are undecided, so the list is empty and the section hidden.
  rewards: { perTier: 1, list: [] },
  // glb is relative to index.html.
  // walk: null turns on the spot; { bound, crates, gear } lets the player walk, see walk.js.
  // ambience: true for a stage model that ambience.js knows.
  stages: [
    { id: 'street', glb: 'assets/3d/models/meow_palm_3D001_stage-street.glb', walk: { bound: 8.9, crates: 9.65 }, ambience: true },
    { id: 'gym', glb: 'assets/3d/models/meow_palm_3D002_stage-gym.glb', walk: { bound: { x: 7.65, north: 8.85, south: 4.72 }, crates: { x: 8.1, north: 9.73, south: 4.84 }, gear: [{ x: 3.025, z: -11.19 }, { x: 6.22, z: -9.16 }, { x: 8.81, z: -6.01 }, { x: 6.3, z: -8.5, back: true }] }, ambience: true },
    { id: 'forest', glb: 'assets/3d/models/meow_palm_3D003_stage-forest.glb', walk: { bound: 9.4, crates: 9.65 }, ambience: true }
  ],
  // Close-up surface maps of the stages, by the names ambience.js uses. One left out keeps the plain material.
  surfaces: {
    asphalt_02: 'assets/3d/textures/meow_palm_3D010_asphalt-02.webp',
    bark_brown_01: 'assets/3d/textures/meow_palm_3D011_bark-brown-01.webp',
    forest_leaves_03: 'assets/3d/textures/meow_palm_3D012_forest-leaves-03.webp',
    leather_white: 'assets/3d/textures/meow_palm_3D013_leather-white.webp',
    red_brick_03: 'assets/3d/textures/meow_palm_3D014_red-brick-03.webp',
    rubberized_track: 'assets/3d/textures/meow_palm_3D015_rubberized-track.webp'
  },
  // Planting, running water and finish of the stages, and the pictures of the loading screen.
  world: {
    maps: {
      material_detail_r3: 'assets/3d/textures/meow_palm_3D039_material-detail-r3.webp',
      prop_material_atlas: 'assets/3d/textures/meow_palm_3D038_prop-material-atlas.webp',
      concrete_floor_02: 'assets/3d/textures/meow_palm_3D016_concrete-floor-02.webp',
      fern_02: 'assets/3d/textures/meow_palm_3D017_fern-02.webp',
      flower_gazania: 'assets/3d/textures/meow_palm_3D018_flower-gazania.webp',
      forest_ground_04: 'assets/3d/textures/meow_palm_3D019_forest-ground-04.webp',
      grass_medium_02: 'assets/3d/textures/meow_palm_3D020_grass-medium-02.webp',
      mossy_rock: 'assets/3d/textures/meow_palm_3D021_mossy-rock.webp',
      periwinkle_plant: 'assets/3d/textures/meow_palm_3D022_periwinkle-plant.webp',
      river_small_rocks_diff: 'assets/3d/textures/meow_palm_3D023_river-small-rocks-diff.webp',
      river_small_rocks_nor_gl: 'assets/3d/textures/meow_palm_3D024_river-small-rocks-nor-gl.webp',
      rusty_metal_03: 'assets/3d/textures/meow_palm_3D025_rusty-metal-03.webp',
      weathered_planks: 'assets/3d/textures/meow_palm_3D026_weathered-planks.webp',
      wool_boucle: 'assets/3d/textures/meow_palm_3D027_wool-boucle.webp'
    },
    flora: 'assets/3d/models/meow_palm_3D028_flora.bin',
    posters: { gym: 'assets/images/ui/meow_palm_IMG076_load-gym.webp', street: 'assets/images/ui/meow_palm_IMG077_load-street.webp', forest: 'assets/images/ui/meow_palm_IMG078_load-forest.webp', party: 'assets/images/ui/meow_palm_IMG128_card-party.webp' }
  },
  // Hit pictures for impact.js, nine tiles each.
  impact: {
    star: 'assets/effects/meow_palm_VFX001_hit-star.webp',
    arc: 'assets/effects/meow_palm_VFX002_center-arc.webp',
    cross: 'assets/effects/meow_palm_VFX003_cross.webp',
    angle: 'assets/effects/meow_palm_VFX004_angle.webp',
    flare: 'assets/effects/meow_palm_VFX005_flare.webp',
    orb: 'assets/effects/meow_palm_VFX006_orb.webp',
    clash: 'assets/effects/meow_palm_VFX007_clash.webp',
    meteor: 'assets/effects/meow_palm_VFX010_meteor.webp'
  },
  // Shared models. Origins are listed in docs/STAGE_CONTRACT.md.
  props: { wood: 'assets/3d/models/meow_palm_3D004_wood.glb', gold: 'assets/3d/models/meow_palm_3D005_gold.glb', rat: 'assets/3d/models/meow_palm_3D006_rat.glb', pawL: 'assets/3d/models/meow_palm_3D007_paw-l.glb', pawR: 'assets/3d/models/meow_palm_3D008_paw-r.glb',
    // The hind leg of the kick in first person, and the crates seen from further away than quality.far.
    kickFoot: 'assets/3d/models/meow_palm_3D029_kick-foot.glb', woodFar: 'assets/3d/models/meow_palm_3D030_wood-far.glb', goldFar: 'assets/3d/models/meow_palm_3D031_gold-far.glb' },
  // Lighter paws, fetched only once the picture has turned out to be slow.
  lite: { pawL: 'assets/3d/models/meow_palm_3D032_paw-l-lite.glb', pawR: 'assets/3d/models/meow_palm_3D033_paw-r-lite.glb' },
  // Interface pictures. file: null: no picture yet, the CSS drawing stays. box is the CSS size on a 390x844 screen; draw at 2x or 3x.
  // contain keeps proportions, cover crops the edges, slice is a stretching frame whose [top, right, bottom, left]
  // edges (CSS px) never stretch. replacesText: the picture carries the word, the page keeps it for screen readers.
  // Cabinet GUI parts, default look, ?ui=old turns them off (AR-088): each becomes --ui-<name> for ui-cabinet.css. See ui.js.
  ui: {
    'modal-panel': 'assets/images/ui/meow_palm_IMG138_ui-modal-panel.webp',
    'modal-title': 'assets/images/ui/meow_palm_IMG139_ui-modal-title.webp',
    'setting-row': 'assets/images/ui/meow_palm_IMG140_ui-setting-row.webp',
    'settings-panel': 'assets/images/ui/meow_palm_IMG141_ui-settings-panel.webp',
    'button-primary': 'assets/images/ui/meow_palm_IMG142_ui-button-primary-normal.webp',
    'button-primary-pressed': 'assets/images/ui/meow_palm_IMG143_ui-button-primary-pressed.webp',
    'button-primary-disabled': 'assets/images/ui/meow_palm_IMG144_ui-button-primary-disabled.webp',
    'button-secondary': 'assets/images/ui/meow_palm_IMG145_ui-button-secondary-normal.webp',
    'button-secondary-pressed': 'assets/images/ui/meow_palm_IMG146_ui-button-secondary-pressed.webp',
    'button-secondary-disabled': 'assets/images/ui/meow_palm_IMG147_ui-button-secondary-disabled.webp',
    'button-quiet': 'assets/images/ui/meow_palm_IMG148_ui-button-quiet-normal.webp',
    'button-quiet-pressed': 'assets/images/ui/meow_palm_IMG149_ui-button-quiet-pressed.webp',
    'tab-selected': 'assets/images/ui/meow_palm_IMG150_ui-tab-selected.webp',
    'tab-unselected': 'assets/images/ui/meow_palm_IMG151_ui-tab-unselected.webp',
    'field': 'assets/images/ui/meow_palm_IMG152_ui-field-normal.webp',
    'field-focus': 'assets/images/ui/meow_palm_IMG153_ui-field-focus.webp',
    'record-score-row': 'assets/images/ui/meow_palm_IMG154_ui-record-score-row-normal.webp',
    'record-score-row-pressed': 'assets/images/ui/meow_palm_IMG155_ui-record-score-row-pressed.webp',
    'history-no-records': 'assets/images/ui/meow_palm_IMG156_ui-history-no-records.webp',
    'glyph-chevron': 'assets/images/ui/meow_palm_IMG157_ui-glyph-chevron.webp',
    'glyph-calendar': 'assets/images/ui/meow_palm_IMG158_ui-glyph-calendar.webp',
    'switch-off': 'assets/images/ui/meow_palm_IMG159_ui-switch-off.webp',
    'switch-on': 'assets/images/ui/meow_palm_IMG160_ui-switch-on.webp'
  },
  art: {
    title: { fit: 'contain', box: [278, 120], replacesText: true, file: { en: 'assets/images/title/meow_palm_IMG043_title-en.webp', ko: 'assets/images/title/meow_palm_IMG043_title-en.webp', th: 'assets/images/title/meow_palm_IMG043_title-en.webp', zh: 'assets/images/title/meow_palm_IMG046_title-zh.webp' } },
    keyart: { fit: 'cover', at: 'center top', box: [390, 780], file: 'assets/images/ui/meow_palm_IMG001_keyart.webp' },
    marquee: { fit: 'slice', box: [390, 143], slice: [24, 40, 24, 40], file: 'assets/images/ui/meow_palm_IMG002_marquee.webp' },
    deck: { fit: 'slice', box: [390, 238], slice: [24, 40, 24, 40], file: 'assets/images/ui/meow_palm_IMG003_deck.webp' },
    chip: { fit: 'slice', box: [118, 44], slice: [12, 14, 12, 14], file: 'assets/images/ui/meow_palm_IMG034_chip.webp' },
    coin: { fit: 'contain', box: [76, 76], replacesText: true, file: 'assets/images/ui/meow_palm_IMG014_coin.webp' },
    'coin-slot': { fit: 'contain', box: [300, 112], file: 'assets/images/ui/meow_palm_IMG015_coin-slot.webp' },
    start: { fit: 'contain', box: [172, 172], file: 'assets/images/ui/meow_palm_IMG016_start.webp' },
    'card-street': { fit: 'cover', box: [346, 230], file: 'assets/images/ui/meow_palm_IMG029_card-street.webp' },
    'card-gym': { fit: 'cover', box: [346, 230], file: 'assets/images/ui/meow_palm_IMG030_card-gym.webp' },
    'card-party': { group: 'party', fit: 'cover', box: [346, 230], file: 'assets/images/ui/meow_palm_IMG128_card-party.webp' }, 'card-party-locked': { group: 'party', fit: 'cover', box: [346, 230], file: 'assets/images/ui/meow_palm_IMG129_card-party-locked.webp' },
    'card-forest': { fit: 'cover', box: [346, 230], file: 'assets/images/ui/meow_palm_IMG031_card-forest.webp' },
    'sound-on': { fit: '36px', box: [44, 44], file: 'assets/images/ui/meow_palm_IMG032_sound-on.webp' }, 'sound-off': { fit: '36px', box: [44, 44], file: 'assets/images/ui/meow_palm_IMG033_sound-off.webp' },
    nav: { fit: 'slice', box: [390, 72], slice: [16, 24, 8, 24], file: 'assets/images/ui/meow_palm_IMG080_nav.webp' },
    'tab-home': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG081_tab-home.webp' }, 'tab-home-on': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG082_tab-home-on.webp' }, 'tab-history': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG083_tab-history.webp' }, 'tab-history-on': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG084_tab-history-on.webp' }, 'tab-collection': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG085_tab-collection.webp' }, 'tab-collection-on': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG086_tab-collection-on.webp' }, 'tab-rules': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG087_tab-rules.webp' }, 'tab-rules-on': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG088_tab-rules-on.webp' }, 'tab-settings': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG089_tab-settings.webp' }, 'tab-settings-on': { fit: 'contain', box: [30, 30], file: 'assets/images/ui/meow_palm_IMG090_tab-settings-on.webp' },
    // The records banner keeps its text on the left half; records-deck is the deck picture seen from the top at full width.
    'records-hero': { fit: 'cover', box: [390, 130], file: 'assets/images/ui/meow_palm_IMG009_banner.webp' },
    'records-full': { fit: 'slice', box: [390, 643], slice: [154, 20, 108, 20], file: 'assets/images/ui/meow_palm_IMG108_records-full.webp' },
    'records-tab': { fit: 'slice', box: [328, 44], slice: [12, 16, 12, 16], file: 'assets/images/ui/meow_palm_IMG105_tally-carry.webp' },
    'records-row': { fit: 'slice', box: [328, 74], slice: [14, 18, 14, 18], file: 'assets/images/ui/meow_palm_IMG103_tally-count.webp' },
    // Pictures of the guide, cut from the approved paintings (tools/event-meow-palm/cut-items.py).
    'fold-arrow': { group: 'arrow', fit: 'contain', box: [26, 26], file: 'assets/images/ui/meow_palm_IMG137_fold-arrow.webp' },
    'item-time': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG109_item-time.webp' },
    'item-mp': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG110_item-mp.webp' },
    'item-score': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG111_item-score.webp' },
    'item-lady': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG112_item-lady.webp' },
    // The party adds these two to the guide; their pictures come with its art.
    'item-dot': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG114_party-dot.webp' }, 'item-auto': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG134_item-auto.webp' },
    'item-rat': { group: 'guide', fit: 'contain', box: [64, 64], file: 'assets/images/ui/meow_palm_IMG113_item-rat.webp' },
    // Modes and party: cut from the sheets by tools/event-meow-palm/cut-modes.py.
    'mode-badge-challenge': { group: 'modes', fit: 'contain', box: [160, 60], file: 'assets/images/ui/meow_palm_IMG116_mode-badge-challenge.webp' },
    'mode-normal': { group: 'modes', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG117_mode-normal.webp' },
    'mode-normal-on': { group: 'modes', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG118_mode-normal-on.webp' },
    'mode-challenge': { group: 'modes', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG119_mode-challenge.webp' },
    'mode-challenge-on': { group: 'modes', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG120_mode-challenge-on.webp' },
    'mode-party': { group: 'party', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG121_mode-party.webp' },
    'mode-party-on': { group: 'party', fit: 'contain', box: [180, 42], file: 'assets/images/ui/meow_palm_IMG122_mode-party-on.webp' },
    'party-ticket': { group: 'party', fit: 'contain', box: [160, 86], file: 'assets/images/ui/meow_palm_IMG123_party-ticket.webp' },
    'party-ticket-own': { group: 'party', fit: 'contain', box: [160, 86], file: 'assets/images/ui/meow_palm_IMG124_party-ticket-own.webp' },
    'ladder-rail': { group: 'party', fit: 'contain', box: [390, 60], file: 'assets/images/ui/meow_palm_IMG125_ladder-rail.webp' },
    'ladder-fill': { group: 'party', fit: '100% 100%', box: [366, 12], file: 'assets/images/ui/meow_palm_IMG133_ladder-fill.webp' },
    'combo-guard': { group: 'party', fit: 'contain', box: [44, 44], file: 'assets/images/ui/meow_palm_IMG136_combo-guard.webp' }, 'ladder-locked': { group: 'party', fit: 'contain', box: [52, 52], file: 'assets/images/ui/meow_palm_IMG132_ladder-locked.webp' },
    'ladder-next': { group: 'party', fit: 'contain', box: [60, 60], file: 'assets/images/ui/meow_palm_IMG126_ladder-next.webp' },
    'ladder-done': { group: 'party', fit: 'contain', box: [52, 52], file: 'assets/images/ui/meow_palm_IMG127_ladder-done.webp' },
    'credit-ticket': { group: 'vault', fit: 'contain', box: [380, 196], file: 'assets/images/ui/meow_palm_IMG107_credit-ticket.webp' },
    'records-deck': { fit: '100% auto', at: 'top', box: [390, 78], file: 'assets/images/ui/meow_palm_IMG003_deck.webp' },
    // Coin shop: the banner keeps its title on the left; one picture for each pack id in wallet.packs.
    'shop-hero': { fit: 'cover', box: [390, 130], file: 'assets/images/ui/meow_palm_IMG010_shop-hero.webp' },
    'pack-p1': { fit: 'cover', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG011_pack-p1.webp' }, 'pack-p5': { fit: 'cover', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG012_pack-p5.webp' }, 'pack-p12': { fit: 'cover', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG013_pack-p12.webp' },
    // Loading and countdown share one frame with a title plate across its top edge.
    'gate-panel': { fit: 'slice', box: [336, 196], slice: [44, 30, 30, 30], file: 'assets/images/ui/meow_palm_IMG091_gate-panel.webp' }, 'gate-title': { fit: 'slice', box: [253, 55], slice: [12, 24, 12, 24], file: 'assets/images/ui/meow_palm_IMG092_gate-title.webp' },
    // Countdown digits, drawn with their glow and no frame. Without a file the page's own numerals show.
    'count-3': { fit: 'contain', box: [377, 187], replacesText: true, file: null }, 'count-2': { fit: 'contain', box: [377, 187], replacesText: true, file: null }, 'count-1': { fit: 'contain', box: [377, 187], replacesText: true, file: null },
    // Loaded on demand by group. Results: banner, backdrop, three counters. Draw: backdrop and the opening chest, 17 square frames of one camera.
    'tally-count': { group: 'result', fit: '100% 100%', box: [328, 74], file: 'assets/images/ui/meow_palm_IMG103_tally-count.webp' },
    'tally-draws': { group: 'result', fit: '100% 100%', box: [328, 44], file: 'assets/images/ui/meow_palm_IMG104_tally-draws.webp' },
    'tally-carry': { group: 'result', fit: '100% 100%', box: [328, 44], file: 'assets/images/ui/meow_palm_IMG105_tally-carry.webp' },
    'result-full': { group: 'result', fit: 'cover', at: 'center top', box: [390, 844], file: 'assets/images/ui/meow_palm_IMG106_result-full.webp' },
    'count-wood': { group: 'result', fit: 'contain', box: [70, 70], file: 'assets/images/ui/meow_palm_IMG006_count-wood.webp' }, 'count-gold': { group: 'result', fit: 'contain', box: [70, 70], file: 'assets/images/ui/meow_palm_IMG007_count-gold.webp' }, 'count-rat': { group: 'result', fit: '135%', box: [70, 70], file: 'assets/images/ui/meow_palm_IMG008_count-rat.webp' },
    'draw-stage': { group: 'result', fit: '100% 94%', at: 'top', box: [390, 844], file: 'assets/images/ui/meow_palm_IMG005_arena.webp' }, chest: { group: 'result', frames: 17, box: [240, 240], file: ['assets/images/chest/meow_palm_IMG047_chest-00.webp', 'assets/images/chest/meow_palm_IMG048_chest-01.webp', 'assets/images/chest/meow_palm_IMG049_chest-02.webp', 'assets/images/chest/meow_palm_IMG050_chest-03.webp', 'assets/images/chest/meow_palm_IMG051_chest-04.webp', 'assets/images/chest/meow_palm_IMG052_chest-05.webp', 'assets/images/chest/meow_palm_IMG053_chest-06.webp', 'assets/images/chest/meow_palm_IMG054_chest-07.webp', 'assets/images/chest/meow_palm_IMG055_chest-08.webp', 'assets/images/chest/meow_palm_IMG056_chest-09.webp', 'assets/images/chest/meow_palm_IMG057_chest-10.webp', 'assets/images/chest/meow_palm_IMG058_chest-11.webp', 'assets/images/chest/meow_palm_IMG059_chest-12.webp', 'assets/images/chest/meow_palm_IMG060_chest-13.webp', 'assets/images/chest/meow_palm_IMG061_chest-14.webp', 'assets/images/chest/meow_palm_IMG062_chest-15.webp', 'assets/images/chest/meow_palm_IMG063_chest-16.webp'] },
    tray: { fit: '100% 100%', box: [390, 245], file: 'assets/images/ui/meow_palm_IMG003_deck.webp' },
    // Badge vault: cabinet with three stands, backdrop for a trade, one picture for each reward id.
    'vault-shelf': { group: 'vault', fit: 'cover', box: [390, 195], file: 'assets/images/ui/meow_palm_IMG004_vault-shelf.webp' }, 'vault-stage': { group: 'vault', fit: '100% 100%', box: [390, 665], file: 'assets/images/ui/meow_palm_IMG005_arena.webp' },
    'reward-glove': { group: 'vault', fit: 'contain', box: [90, 90], file: null }, 'reward-belt': { group: 'vault', fit: 'contain', box: [90, 90], file: null },
    stick: { fit: 'contain', box: [82, 82], file: 'assets/images/ui/meow_palm_IMG093_stick.webp' }, 'stick-knob': { fit: 'contain', box: [38, 38], file: 'assets/images/ui/meow_palm_IMG094_stick-knob.webp' },
    'stage-frame': { fit: 'slice', box: [346, 249], slice: [28, 28, 28, 28], file: 'assets/images/ui/meow_palm_IMG017_stage-frame.webp' },
    nameplate: { fit: 'slice', box: [194, 40], slice: [12, 24, 12, 24], file: 'assets/images/ui/meow_palm_IMG035_nameplate.webp' },
    'arrow-l': { fit: 'contain', box: [44, 64], file: 'assets/images/ui/meow_palm_IMG018_arrow-l.webp' },
    'arrow-r': { fit: 'contain', box: [44, 64], file: 'assets/images/ui/meow_palm_IMG019_arrow-r.webp' },
    'hud-top': { fit: 'slice', box: [374, 58], slice: [16, 24, 16, 24], file: 'assets/images/ui/meow_palm_IMG036_hud-top.webp' },
    'hud-bottom': { fit: 'slice', box: [390, 156], slice: [28, 32, 16, 32], file: 'assets/images/ui/meow_palm_IMG037_hud-bottom.webp' },
    // In-play frames of each stage, used by hud.css: the bar's art at 941 x 168 and the deck's at 941 x 358. They carry sample
    // numbers under the live ones. Without them the plain frames above are used. `group` keeps them out of the shared rules.
    'rail-top-street': { group: 'rail', fit: 'cover', box: [390, 70], file: 'assets/images/ui/meow_palm_IMG069_rail-top-street.webp' }, 'rail-bottom-street': { group: 'rail', fit: 'cover', box: [390, 148], file: 'assets/images/ui/meow_palm_IMG070_rail-bottom-street.webp' },
    'rail-top-gym': { group: 'rail', fit: 'cover', box: [390, 70], file: 'assets/images/ui/meow_palm_IMG071_rail-top-gym.webp' }, 'rail-bottom-gym': { group: 'rail', fit: 'cover', box: [390, 148], file: 'assets/images/ui/meow_palm_IMG072_rail-bottom-gym.webp' },
    'rail-top-forest': { group: 'rail', fit: 'cover', box: [390, 70], file: 'assets/images/ui/meow_palm_IMG073_rail-top-forest.webp' }, 'rail-bottom-forest': { group: 'rail', fit: 'cover', box: [390, 148], file: 'assets/images/ui/meow_palm_IMG074_rail-bottom-forest.webp' },
    portrait: { fit: 'contain', box: [46, 46], file: 'assets/images/ui/meow_palm_IMG020_portrait.webp' },
    time: { fit: 'contain', box: [104, 44], file: 'assets/images/ui/meow_palm_IMG038_time.webp' },
    pause: { fit: 'contain', box: [44, 44], file: 'assets/images/ui/meow_palm_IMG039_pause.webp' },
    'rail-top-party': { group: 'rail', fit: 'cover', box: [390, 70], file: 'assets/images/ui/meow_palm_IMG130_rail-top-party.webp' }, 'rail-bottom-party': { group: 'rail', fit: 'cover', box: [390, 148], file: 'assets/images/ui/meow_palm_IMG131_rail-bottom-party.webp' },
    'rail-face-street': { group: 'rail', fit: 'cover', box: [71, 70], file: 'assets/images/ui/meow_palm_IMG098_rail-face-street.webp' }, 'rail-face-gym': { group: 'rail', fit: 'cover', box: [71, 70], file: 'assets/images/ui/meow_palm_IMG099_rail-face-gym.webp' }, 'rail-face-forest': { group: 'rail', fit: 'cover', box: [71, 70], file: 'assets/images/ui/meow_palm_IMG100_rail-face-forest.webp' },
    'skill-wave-pressed': { fit: 'contain', box: [76, 76], file: 'assets/images/ui/meow_palm_IMG095_skill-wave-pressed.webp' }, 'skill-beam-pressed': { fit: 'contain', box: [76, 76], file: 'assets/images/ui/meow_palm_IMG096_skill-beam-pressed.webp' }, 'skill-flurry-pressed': { fit: 'contain', box: [76, 76], file: 'assets/images/ui/meow_palm_IMG097_skill-flurry-pressed.webp' },
    'skill-wave': { fit: 'contain', box: [76, 76], replacesText: true, file: 'assets/images/ui/meow_palm_IMG021_skill-wave.webp' },
    'skill-beam': { fit: 'contain', box: [76, 76], replacesText: true, file: 'assets/images/ui/meow_palm_IMG022_skill-beam.webp' },
    'skill-flurry': { fit: 'contain', box: [76, 76], replacesText: true, file: 'assets/images/ui/meow_palm_IMG075_skill-flurry-gold.webp' },
    'badge-bronze': { fit: 'contain', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG024_badge-bronze.webp' },
    'badge-silver': { fit: 'contain', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG025_badge-silver.webp' },
    'badge-gold': { fit: 'contain', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG026_badge-gold.webp' },
    'prize-closed': { fit: 'contain', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG027_prize-closed.webp' },
    'prize-empty': { fit: 'contain', box: [116, 116], file: 'assets/images/ui/meow_palm_IMG028_prize-empty.webp' },
    panel: { fit: 'slice', box: [350, 420], slice: [28, 28, 28, 28], file: 'assets/images/ui/meow_palm_IMG040_panel.webp' },
    button: { fit: 'slice', box: [310, 52], slice: [16, 24, 16, 24], file: 'assets/images/ui/meow_palm_IMG041_button.webp' },
    'button-quiet': { fit: 'slice', box: [310, 52], slice: [16, 24, 16, 24], file: 'assets/images/ui/meow_palm_IMG042_button-quiet.webp' }
  },
  // Work under review, shown only with ?trial=<batch> on these hosts, so a published page never asks for it. A batch may
  // give `from` pictures (they fill empty slots), title and names (they replace the published ones) or rewards; `with` adds another batch.
  trial: {
    hosts: ['127.0.0.1', 'localhost'], latest: '13',
    // Painted countdown digits, still waiting for approval.
    '37': { from: [{ dir: 'source/images/meow_palm_SRC037_cabinet/webp/', type: 'webp', slots: ['count-1', 'count-2', 'count-3'] }] },
    // Korean and Thai names and their wordmarks still need a native check; the published ones stay in English.
    '09': { title: { ko: 'source/images/meow_palm_SRC012_logo/title.ko.webp', th: 'source/images/meow_palm_SRC012_logo/title.th.webp' }, names: { ko: '냥냥펀치 마스터', th: 'เหมียวฝ่ามือเทพ' } },
    // The rewards and their prices are samples for looking at the vault, not decided ones.
    '13': { from: [{ dir: 'source/effects/meow_palm_SRC016_vault/', type: 'webp', cut: 'reward-', slots: ['reward-glove', 'reward-belt'] }],
      rewards: { perTier: 1, sample: true, list: [{ id: 'glove', sets: 1, limit: 1 }, { id: 'belt', sets: 3, limit: 1 }] } }
  },
  // What the CMS shop shows for this game; event/shared/mall-products.js reads it. An order is left under `orders` and picked up by the ledger.
  mall: {
    mallProducts: { single: 'assets/images/mall/meow_palm_IMG064_mall-single.webp', ten: 'assets/images/mall/meow_palm_IMG065_mall-ten.webp', value: 'assets/images/mall/meow_palm_IMG066_mall-value.webp', vip: 'assets/images/mall/meow_palm_IMG067_mall-vip.webp' },
    cover: 'assets/images/share/meow_palm_IMG068_cover.webp',
    coinOrders: { orders: 'meow-palm:orders', balance: 'meow-palm:sim3', amounts: [1, 12, 30, 50] },
    defaultContent: { prizes: [
      { id: 'gold', rarity: 'legendary', name: { en: 'Gold badge · 3 CREDIT', zh: '金喵紋章・3 CREDIT', ko: '금 배지 · 3 CREDIT', th: 'เหรียญตราทอง · 3 CREDIT' }, icon: 'assets/images/ui/meow_palm_IMG026_badge-gold.webp' },
      { id: 'silver', rarity: 'epic', name: { en: 'Silver badge · 2 CREDIT', zh: '銀喵紋章・2 CREDIT', ko: '은 배지 · 2 CREDIT', th: 'เหรียญตราเงิน · 2 CREDIT' }, icon: 'assets/images/ui/meow_palm_IMG025_badge-silver.webp' },
      { id: 'bronze', rarity: 'rare', name: { en: 'Bronze badge · 1 CREDIT', zh: '銅喵紋章・1 CREDIT', ko: '동 배지 · 1 CREDIT', th: 'เหรียญตราทองแดง · 1 CREDIT' }, icon: 'assets/images/ui/meow_palm_IMG024_badge-bronze.webp' }
    ] }
  },
  // timeoutMs: how long a download may stay silent. minMs keeps the loading screen from flashing past when the stage is already in memory. framesMs: how long the round waits for the frames of its stage.
  load: { tries: 2, timeoutMs: 20000, minMs: 600, framesMs: 4000 },
  // Candidate sounds, sources in docs/SOUND_SOURCES.md. Several files under one name play in turn.
  volume: 0.8,
  // Looped between start and end, in seconds. menu plays everywhere outside a round.
  // A track plays from its beginning once, then round and round between `start` and `end`.
  music: {
    // Played once when a round is over; `then` takes over at its end.
    result: { src: 'assets/music/meow_palm_BGM006_result.mp3', start: 0, end: 7.488, level: 0.52, then: 'menu' },
    party: { src: 'assets/music/meow_palm_BGM005_party.mp3', start: 49.763, end: 106.635, level: 0.38 },
    menu: { src: 'assets/music/meow_palm_BGM001_menu.mp3', start: 0.4084, end: 47.32825, level: 0.52 },
    street: { src: 'assets/music/meow_palm_BGM002_street.mp3', start: 0.01115, end: 39.13664, level: 0.38 },
    gym: { src: 'assets/music/meow_palm_BGM003_gym.mp3', start: 0.21446, end: 63.31919, level: 0.38 },
    forest: { src: 'assets/music/meow_palm_BGM004_forest.mp3', start: 0.41923, end: 61.66158, level: 0.38 }
  },
  // Fetched with the page, so the first coin is heard.
  soundsFirst: ['coin', 'tap'],
  sounds: {
    tap: { files: ['assets/sounds/meow_palm_SFX001_ui-tap.mp3'], gain: 0.8 },
    // Porter's own footstep, from that event.
    step: { files: ['../20261222_porters_surprise/assets/sounds/porters_surprise_SFX021_aim.wav'], gain: 0.57 },
    // One per jelly wobble; its own name keeps it apart from the footsteps.
    jelly: { files: ['../20261222_porters_surprise/assets/sounds/porters_surprise_SFX021_aim.wav'], gain: 0.57 },
    coin: { files: ['assets/sounds/meow_palm_SFX002_coin-in.mp3'], gain: 1 },
    count: { files: ['assets/sounds/meow_palm_SFX025_count-tick.wav'], gain: .75 },
    start: { files: ['assets/sounds/meow_palm_SFX026_round-go.wav'], gain: .75 },
    whoosh: { files: ['assets/sounds/meow_palm_SFX004_palm-whoosh.mp3'], gain: 0.4 },
    wood: { files: ['assets/sounds/meow_palm_SFX005_crate-break-1.mp3', 'assets/sounds/meow_palm_SFX006_crate-break-2.mp3'], gain: 0.55 },
    gold: { files: ['assets/sounds/meow_palm_SFX008_gold-chime.mp3'], gain: 0.9 },
    rat: { files: ['assets/sounds/meow_palm_SFX009_mouse-squeak.mp3?v=1c40ede8e3'], gain: 0.7 },
    lady: { files: ['assets/sounds/meow_palm_SFX027_lady-scream.wav'], gain: 0.7 },
    waveVoice: { files: ['assets/sounds/meow_palm_SFX028_wave-voice.mp3'], gain: .75, voice: 1 },
    flurryVoice: { files: ['assets/sounds/meow_palm_SFX029_flurry-voice.mp3'], gain: .92, voice: 2 },
    wave: { files: ['assets/sounds/meow_palm_SFX010_palm-wave.mp3'], gain: 0.9 },
    impact: { files: ['assets/sounds/meow_palm_SFX017_impact-1.wav', 'assets/sounds/meow_palm_SFX018_impact-2.wav'], gain: 0.75 },
    crack: { files: ['assets/sounds/meow_palm_SFX019_wood-crack.wav'], gain: 0.51 },
    chisel: { files: ['assets/sounds/meow_palm_SFX020_gold-chisel-1.wav', 'assets/sounds/meow_palm_SFX021_gold-chisel-2.wav'], gain: 0.31 },
    beam: { files: ['assets/sounds/meow_palm_SFX011_meow-beam.mp3'], gain: 0.6 },
    // The dots of the party: each one cuts the one before, so quick hits stay a beat and never pile up.
    beat: { files: ['assets/sounds/meow_palm_SFX030_beat-hit.mp3'], gain: 0.85, solo: true }, beatSmall: { files: ['assets/sounds/meow_palm_SFX030_beat-hit.mp3'], gain: 0.36, solo: true },
    duelHit: { files: ['assets/sounds/meow_palm_SFX024_duel-green-orb.mp3'], gain: .55 },
    flurry: { files: ['assets/sounds/meow_palm_SFX012_flurry-open.mp3'], gain: 0.7 },
    last: { files: ['assets/sounds/meow_palm_SFX013_last-ten.mp3'], gain: 0.55 },
    end: { files: ['assets/sounds/meow_palm_SFX014_round-end.mp3'], gain: 0.7 },
    badge: { files: ['assets/sounds/meow_palm_SFX015_badge.mp3'], gain: 0.8 },
    empty: { files: ['assets/sounds/meow_palm_SFX016_empty-box.mp3'], gain: 0.7 }
  }
};
