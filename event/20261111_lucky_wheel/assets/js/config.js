/*
 * 活動「設計面」設定：圖片、音效、吉祥物、動畫時間。換圖只改這裡（或同檔名覆蓋）。
 * 獎項、規則、次數等「內容」由後台提供（格式見 store.js），defaultContent 是後台
 * 沒提供時的 mock 預設值。
 *
 * 盤面不是圖片：程式依獎項數量自動畫扇區，配色取自 event.css 的 --ev-wheel-N token，
 * 第 1 個獎項的扇區中心對準正上方指針，其餘順時針排列。
 */
window.EVENT_CONFIG = {
  "coverScene": "assets/images/share/lucky_wheel_IMG077_cover-scene.webp",
  "host3dV3": {"model": "assets/3d/models/lucky_wheel_3D003_host-preview-v3.glb?v=ar066v3"},
  "host3dV2": {"model": "assets/3d/models/lucky_wheel_3D002_host-preview-v2.glb?v=ar066v2"},
  "host3d": {"model": "assets/3d/models/lucky_wheel_3D001_host-preview-v1.glb?v=ar066preview1"},
  mallProducts: {
    single: 'assets/images/mall/lucky_wheel_IMG035_mall-single.webp',
    ten: 'assets/images/mall/lucky_wheel_IMG036_mall-ten.webp',
    value: 'assets/images/mall/lucky_wheel_IMG037_mall-value.webp',
    vip: 'assets/images/mall/lucky_wheel_IMG038_mall-vip.webp'
  },
  eventId: '20261111_lucky_wheel',
  dailyKey: 'lucky_wheel',
  spinDurationMs: 5000,
  quickSpinMs: 1800,
  minFullTurns: 6,
  bulbCount: 24,
  idleSwapMs: 6000,
  resultHoldMs: 600,
  prizeLimits: { min: 3, max: 12 },
  mockResetSpins: 50,

  /* 換皮：同一個活動程式，換一套圖＋色票就是另一個活動。skin 決定預設皮，網址 ?skin=<名稱> 可臨時切換。
     每套皮只需列出跟預設（broadway）不同的圖片槽；css 是該皮的色票覆寫檔。
     原版與生存輪盤分別在 event/ 的獨立活動資料夾維護，需求與交付清單位於各活動根目錄。 */
  skin: 'broadway',
  skins: {},

  /* GUI 元件（assets/js/ui.js 套用；網址 ?ui=old 看回舊版） */
  ui: {
    /* 小按鍵補狀態（正式） */
    next: {
      css: 'assets/css/ui-next.css?v=ar085d',
      images: {
        close_normal: 'assets/images/ui/lucky_wheel_IMG066_next-close-normal.webp?v=ar085d',
        close_pressed: 'assets/images/ui/lucky_wheel_IMG067_next-close-pressed.webp?v=ar085d',
        secondary_normal: 'assets/images/ui/lucky_wheel_IMG068_next-secondary-normal.webp?v=ar085d',
        secondary_pressed: 'assets/images/ui/lucky_wheel_IMG069_next-secondary-pressed.webp?v=ar085d'
      }
    },
    css: 'assets/css/ui-stage.css?v=ar085b',
    images: {
      auto_normal: 'assets/images/ui/lucky_wheel_IMG041_ui-auto-normal.webp?v=ar085b',
      auto_on: 'assets/images/ui/lucky_wheel_IMG042_ui-auto-on.webp?v=ar085b',
      auto_disabled: 'assets/images/ui/lucky_wheel_IMG043_ui-auto-disabled.webp?v=ar085b',
      fast_normal: 'assets/images/ui/lucky_wheel_IMG044_ui-fast-normal.webp?v=ar085b',
      fast_on: 'assets/images/ui/lucky_wheel_IMG045_ui-fast-on.webp?v=ar085b',
      fast_disabled: 'assets/images/ui/lucky_wheel_IMG046_ui-fast-disabled.webp?v=ar085b',
      skip_normal: 'assets/images/ui/lucky_wheel_IMG047_ui-skip-normal.webp?v=ar085b',
      skip_on: 'assets/images/ui/lucky_wheel_IMG048_ui-skip-on.webp?v=ar085b',
      skip_disabled: 'assets/images/ui/lucky_wheel_IMG049_ui-skip-disabled.webp?v=ar085b',
      shop: 'assets/images/ui/lucky_wheel_IMG050_ui-shop.webp?v=ar085b',
      primary: 'assets/images/ui/lucky_wheel_IMG051_ui-primary.webp?v=ar085b',
      panel: 'assets/images/ui/lucky_wheel_IMG052_ui-panel.webp?v=ar085b',
      heading: 'assets/images/ui/lucky_wheel_IMG053_ui-heading.webp?v=ar085b',
      result_win: 'assets/images/ui/lucky_wheel_IMG054_ui-result-win.webp?v=ar085b',
      result_grand: 'assets/images/ui/lucky_wheel_IMG055_ui-result-grand.webp?v=ar085b',
      result_retry: 'assets/images/ui/lucky_wheel_IMG056_ui-result-retry.webp?v=ar085b',
      icon_cash: 'assets/images/ui/lucky_wheel_IMG057_ui-icon-cash.webp?v=ar085b',
      icon_spin: 'assets/images/ui/lucky_wheel_IMG058_ui-icon-spin.webp?v=ar085b',
      icon_bonus: 'assets/images/ui/lucky_wheel_IMG059_ui-icon-bonus.webp?v=ar085b',
      icon_points: 'assets/images/ui/lucky_wheel_IMG060_ui-icon-points.webp?v=ar085b',
      icon_coin: 'assets/images/ui/lucky_wheel_IMG061_ui-icon-coin.webp?v=ar085b',
      icon_gift: 'assets/images/ui/lucky_wheel_IMG062_ui-icon-gift.webp?v=ar085b',
      icon_thanks: 'assets/images/ui/lucky_wheel_IMG063_ui-icon-thanks.webp?v=ar085b',
      primary_pressed: 'assets/images/ui/lucky_wheel_IMG064_ui-primary-pressed.webp?v=ar085b',
      shop_pressed: 'assets/images/ui/lucky_wheel_IMG065_ui-shop-pressed.webp?v=ar085b'
    }
  },
  images: {
    loadingEmblem: 'assets/images/ui/lucky_wheel_IMG016_loading-emblem.webp?v=20261118-loading1',
    stageBg: 'assets/images/scene/lucky_wheel_IMG026_stage-bg.webp?v=20261118-perf1',
    infoBg: 'assets/images/scene/lucky_wheel_IMG015_info-bg.webp?v=20261118-perf1',
    stageFloor: 'assets/images/scene/lucky_wheel_IMG027_stage-floor.webp',
    title: {
      en: 'assets/images/title/lucky_wheel_IMG029_title-en.webp',
      ko: 'assets/images/title/lucky_wheel_IMG030_title-ko.webp?v=20261118-perf1',
      th: 'assets/images/title/lucky_wheel_IMG031_title-th.webp?v=20261118-perf1',
      zh: 'assets/images/title/lucky_wheel_IMG078_title-zh.webp'
    },
    spotlight: 'assets/effects/lucky_wheel_VFX004_spotlight.webp',
    lightPool: 'assets/effects/lucky_wheel_VFX003_light-pool.webp?v=20261118-perf1',
    stageVignette: 'assets/effects/lucky_wheel_VFX005_stage-vignette.webp?v=20261118-perf1',
    bulbOn: 'assets/effects/lucky_wheel_VFX002_bulb-on.png',
    bulbOff: 'assets/effects/lucky_wheel_VFX001_bulb-off.png',
    wheelFrame: 'assets/images/ui/lucky_wheel_IMG033_wheel-frame.webp?v=20261118-perf1',
    wheelGloss: 'assets/effects/lucky_wheel_VFX006_wheel-gloss.svg',
    wheelStand: 'assets/images/ui/lucky_wheel_IMG034_wheel-stand.webp?v=20261118-perf1',
    pointer: 'assets/images/ui/lucky_wheel_IMG024_pointer.webp',
    btnGo: 'assets/images/ui/lucky_wheel_IMG001_btn-go.webp?v=20261118-perf1',
    btnPrimary: 'assets/images/ui/lucky_wheel_IMG002_btn-primary.webp?v=20261118-perf1',
    btnQuick: 'assets/images/ui/lucky_wheel_IMG039_btn-quick.webp',
    btnQuickOn: 'assets/images/ui/lucky_wheel_IMG040_btn-quick-on.webp',
    modalBg: 'assets/images/ui/lucky_wheel_IMG022_modal-bg.webp?v=20261118-perf1',
    soundOn: '../shared/assets/images/shared_IMG004_icon-sound-on.webp',
    soundOff: '../shared/assets/images/shared_IMG003_icon-sound-off.webp',
    share: '../shared/assets/images/shared_IMG002_icon-share.webp',
    periodBadge: 'assets/images/ui/lucky_wheel_IMG023_period-badge.webp?v=20261118-perf1',
    chancesBadge: 'assets/images/ui/lucky_wheel_IMG005_chances-badge.webp?v=20261118-perf1',
    cardFrame: 'assets/images/ui/lucky_wheel_IMG003_card-frame.webp',
    cardTitle: 'assets/images/ui/lucky_wheel_IMG004_card-title.webp?v=20261118-perf1',
    tickerBar: 'assets/images/ui/lucky_wheel_IMG028_ticker-bar.webp?v=20261118-perf1',
    footerDeco: 'assets/images/scene/lucky_wheel_IMG006_footer-deco.webp',
    rotateHint: 'assets/images/icons/lucky_wheel_IMG012_icon-rotate.webp?v=20261118-perf1',
  },

  /* 吉祥物：每個狀態一個循環 GIF，全部共用同一張基準幀（頭尾）且長度相同（loopMs），
     程式在一輪結束時才切換，動作可以隨時無縫替換。idle 會在多張之間輪播。 */
  /* 網頁載入的是 tools/gif_to_webp.py 由交付 GIF 轉出的動態 WebP（同內容、約 1/3 大小）；
     換新素材後重跑該腳本（有 PNG 序列幀時優先用序列幀，保留半透明影子）。loopMs 必須等於 GIF 每幀時長總和（目前 48 幀 = 2000ms）。 */
  mascot: {
    poster: 'assets/images/mascot/lucky_wheel_IMG019_poster.webp?v=vest-2042-r1',
    loopMs: 2000,
    idle: [
      'assets/images/mascot/lucky_wheel_IMG017_idle-1.webp?v=vest-2042-r1'
    ],
    spinning: 'assets/images/mascot/lucky_wheel_IMG021_spinning.webp?v=vest-2042-r1',
    result: 'assets/images/mascot/lucky_wheel_IMG020_result.webp?v=vest-2042-r1',
    lose: 'assets/images/mascot/lucky_wheel_IMG018_lose.webp?v=vest-2042-r1'
  },

  /* 音效與 BGM：留空時用 Web Audio 即時合成（sound.js 依皮選音色）；交付音檔後填路徑即改播音檔。
     bgm 為循環播放的背景音樂。每套皮可在 skins.<名稱>.sounds 覆寫同名欄位。 */
  feedbackLevels: { hover: 0.7, click: 0.9, reward: 1.6, rewardLose: 0.2 },

  sounds: {
    drumroll: '',
    win: '',
    lose: '',
    hover: '../20261111_survival_spin/assets/sounds/survival_spin_SFX002_hover.mp3',
    click: '../20261111_survival_spin/assets/sounds/survival_spin_SFX001_click.mp3?v=active-v2',
    reward: 'assets/sounds/lucky_wheel_SFX001_reward.mp3',
    rewardLose: '../20261111_survival_spin/assets/sounds/survival_spin_SFX003_reward-lose.mp3',
    bgm: ''
  },

  /* 換圖標籤（mock 用）：顯示在元素旁的檔名與交付尺寸，可由 mock 工具列關閉。 */
  assetSpecs: {
    loadingEmblem: 'loading-emblem · 480×480',
    stageBg: 'stage-bg · 750×1000',
    infoBg: 'info-bg · 750×750 tile',
    share: '../shared/assets/images/shared_IMG002_icon-share.webp',
    periodBadge: 'period-badge · 480×64',
    chancesBadge: 'chances-badge · 360×88',
    cardFrame: 'card-frame · 120×120 (9-slice 40)',
    cardTitle: 'card-title · 400×72',
    tickerBar: 'ticker-bar · 690×64',
    btnPrimary: 'btn-primary · 400×110',
    footerDeco: 'footer-deco · 750×160',
    stageFloor: 'stage-floor · 750×140',
    title: 'title-{locale} · 690×240',
    spotlight: 'spotlight · 260×900',
    lightPool: 'light-pool · 600×220',
    stageVignette: 'stage-vignette · 750×1000',
    bulbs: 'bulb-on / bulb-off · 48×48',
    wheelFrame: 'wheel-frame · 680×680',
    pointer: 'pointer · 120×160',
    btnGo: 'btn-go · 200×200',
    wheelGloss: 'wheel-gloss · 600×600',
    wheelStand: 'wheel-stand · 400×600',
    mascot: 'mascot-{state}\n400×500 GIF',
    modalBg: 'modal-bg · 600×760',
    sound: 'icon-sound-on/off · 64×64',
    sharePreview: 'share-preview.jpg · 1200×630 (og:image)',
    rotateHint: 'icon-rotate · 160×160',
  },

  /* mock 假資料（後台沒提供 EVENT_CONTENT 時使用）。文字欄位皆為 { en, ko, th, zh }，ko/th 留空時前台顯示 en。 */
  defaultContent: {
    updatedAt: 'mock-2026-11-13-round50',
    period: '2026/11/11 – 2026/11/30',
    freeSpins: 50,
    prizes: [
      { name: { en: 'Cash 888', ko: '현금 888', th: 'เงินสด 888', zh: '現金 888 元' }, icon: 'assets/images/icons/lucky_wheel_IMG008_icon-cash.svg', weight: 2, isLose: false },
      { name: { en: '10 Free Spins', ko: '무료 스핀 10회', th: 'ฟรีสปิน 10 ครั้ง', zh: '免費旋轉 ×10' }, icon: 'assets/images/icons/lucky_wheel_IMG013_icon-spin.svg', weight: 15, isLose: false },
      { name: { en: '20% Deposit Bonus', ko: '충전 보너스 20%', th: 'โบนัสเติมเงิน 20%', zh: '儲值加碼 20%' }, icon: 'assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg', weight: 18, isLose: false },
      { name: { en: '500 Points', ko: '500 포인트', th: '500 คะแนน', zh: '積分 ×500' }, icon: 'assets/images/icons/lucky_wheel_IMG011_icon-points.svg', weight: 20, isLose: false },
      { name: { en: '100 Coins', ko: '코인 100개', th: '100 เหรียญ', zh: '金幣 ×100' }, icon: 'assets/images/icons/lucky_wheel_IMG009_icon-coin.svg', weight: 15, isLose: false },
      { name: { en: 'Mystery Gift', ko: '미스터리 선물', th: 'ของขวัญปริศนา', zh: '神秘禮物' }, icon: 'assets/images/icons/lucky_wheel_IMG010_icon-gift.svg', weight: 5, isLose: false },
      { name: { en: 'Try Again', ko: '다시 도전', th: 'ลองใหม่อีกครั้ง', zh: '再轉一次' }, icon: 'assets/images/icons/lucky_wheel_IMG014_icon-thanks.svg', weight: 25, isLose: true }
    ],
    winners: [
      { name: 'pl***88', prize: 0 }, { name: 'ka***21', prize: 3 }, { name: 'so***07', prize: 1 },
      { name: 'ni***55', prize: 4 }, { name: 'ja***19', prize: 2 }, { name: 'ar***33', prize: 5 }
    ],
    rulesTitle: { en: 'Event Rules', ko: '이벤트 규칙', th: 'กติกากิจกรรม', zh: '活動規則' },
    rules: {
      en: [
        'You can spin the wheel during the event period.',
        'Prizes are credited immediately. Physical prizes are shipped separately.',
        'If a prize is out of stock, a backup prize is given instead.'
      ],
      ko: [
        '이벤트 기간 동안 룰렛을 돌릴 수 있습니다.',
        '상품은 즉시 지급됩니다. 실물 상품은 별도로 배송됩니다.',
        '상품 재고가 소진된 경우 대체 상품이 지급됩니다.'
      ],
      th: [
        'สามารถหมุนวงล้อได้ในระหว่างช่วงกิจกรรม',
        'รางวัลจะถูกโอนเข้าบัญชีทันที ส่วนรางวัลที่เป็นสิ่งของจะจัดส่งแยกต่างหาก',
        'หากรางวัลหมด จะมอบรางวัลสำรองแทน'
      ],
      zh: [
        '活動期間內可轉動轉盤。',
        '獎品即時發放，實體獎品另行寄送。',
        '若獎品缺貨，將改發備用獎品。'
      ]
    }
  }
};


window.EVENT_CONFIG.mascot2dV5 = {
  "poster": "assets/images/mascot/lucky_wheel_IMG070_mascot-poster-2d-v5.webp?v=ar066-2dv5",
  "idle": [
    "assets/images/mascot/lucky_wheel_IMG071_mascot-idle-2d-v5.webp?v=ar066-2dv5"
  ],
  "spinning": "assets/images/mascot/lucky_wheel_IMG072_mascot-spinning-2d-v5.webp?v=ar066-2dv5",
  "result": "assets/images/mascot/lucky_wheel_IMG073_mascot-result-2d-v5.webp?v=ar066-2dv5",
  "lose": "assets/images/mascot/lucky_wheel_IMG074_mascot-lose-2d-v5.webp?v=ar066-2dv5",
  "loopMs": 2000
};
if (typeof location !== 'undefined' && typeof URLSearchParams !== 'undefined' && new URLSearchParams(location.search).get('host') === '2d-v5') {
  window.EVENT_CONFIG.mascot = window.EVENT_CONFIG.mascot2dV5;
  document.documentElement.classList.add('host-2d-v5');
}


window.EVENT_CONFIG.mascot2dV6 = Object.assign({}, window.EVENT_CONFIG.mascot2dV5, {
  spinning: 'assets/images/mascot/lucky_wheel_IMG075_mascot-spinning-2d-v6.webp?v=ar066-2dv6',
  lose: 'assets/images/mascot/lucky_wheel_IMG076_mascot-lose-2d-v6.webp?v=ar066-2dv6'
});
if (typeof location !== 'undefined' && typeof URLSearchParams !== 'undefined' && [null, '', '2d-v6'].includes(new URLSearchParams(location.search).get('host'))) {
  window.EVENT_CONFIG.mascot = window.EVENT_CONFIG.mascot2dV6;
  document.documentElement.classList.add('host-2d-v6');
}
