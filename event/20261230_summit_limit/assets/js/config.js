window.EVENT_CONFIG = {
  coins: 10000,
  stakes: [10, 20, 50, 100, 200, 500, 1000],
  rates: [
    [1.2, 1.5, 1.9, 2.4, 3, 3.8, 5],
    [1.5, 2.4, 4, 6.5, 11, 18, 30],
    [2, 5, 12, 30, 75, 190, 480]
  ],
  // Percent per committed step, indexed by the target ledge. One draw, at most one event.
  mountainEvents: {
    avalanche: [8, 10, 12, 14, 16, 18, 20],
    blizzard: [12, 14, 16, 18, 20, 22, 24]
  },
  sounds: {
    wind:'assets/sounds/summit_limit_SFX001_glacier.mp3',
    actions:'assets/sounds/summit_limit_SFX002_actions.mp3?v=sl04',
    guide:{
      zh:'assets/sounds/summit_limit_SFX003_guide-zh.mp3',
      en:'assets/sounds/summit_limit_SFX004_guide-en.mp3',
      ja:'assets/sounds/summit_limit_SFX005_guide-ja.mp3',
      ko:'assets/sounds/summit_limit_SFX006_guide-ko.mp3',
      th:'assets/sounds/summit_limit_SFX007_guide-th.mp3'
    }
  },
  logos: {
    zh: 'assets/images/summit_limit_IMG002_zh.webp',
    en: 'assets/images/summit_limit_IMG009_en.webp',
    ja: 'assets/images/summit_limit_IMG010_ja.webp',
    ko: 'assets/images/summit_limit_IMG011_ko.webp',
    th: 'assets/images/summit_limit_IMG012_th.webp'
  },
  shatter: 'assets/effects/summit_limit_VFX001_shatter.webp',
  cover: 'assets/images/summit_limit_IMG008_cover.webp',
  images: {
    mountain: 'assets/images/summit_limit_IMG001_summit.webp',
    slope: 'assets/images/summit_limit_IMG007_slope.webp',
    tumble: 'assets/images/summit_limit_IMG015_tumble.webp',
    climber: 'assets/images/summit_limit_IMG003_cub.webp',
    climb: 'assets/images/summit_limit_IMG016_climb.webp',
    jump: 'assets/images/summit_limit_IMG004_jump.webp',
    outcomes: 'assets/images/summit_limit_IMG006_outcomes.webp',
    ice: 'assets/images/summit_limit_IMG005_ice.svg'
  }
}
