/*
 * 活動「設計面」設定：圖片、音效、吉祥物、動畫時間。換圖只改這裡（或同檔名覆蓋）。
 * 獎項、規則、次數等「內容」由後台提供（格式見 store.js），defaultContent 是後台
 * 沒提供時的 mock 預設值。
 *
 * 盤面不是圖片：程式依獎項數量自動畫扇區，配色取自 event.css 的 --ev-wheel-N token，
 * 第 1 個獎項的扇區中心對準正上方指針，其餘順時針排列。
 */
window.EVENT_CONFIG = {
  "coverScene": "assets/images/share/survival_spin_IMG077_cover-scene.webp",
  mallProducts: {
    single: 'assets/images/mall/survival_spin_IMG033_mall-single.webp',
    ten: 'assets/images/mall/survival_spin_IMG034_mall-ten.webp',
    value: 'assets/images/mall/survival_spin_IMG035_mall-value.webp',
    vip: 'assets/images/mall/survival_spin_IMG036_mall-vip.webp'
  },
  eventId: '20261111_survival_spin',
  dailyKey: 'survival_spin',
  floorSize: 10,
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
     原版與生存轉盤分別在 event/ 的獨立活動資料夾維護，需求與交付清單位於各活動根目錄。 */
  skin: 'survival',
  skins: {
    survival: {
      css: 'assets/css/skin.css?v=qa1',
      strings: {
        'title.alt': { en: 'Survival Spin', ko: '서바이벌 스핀', th: 'สปินเอาตัวรอด', zh: '生存轉盤', ja: 'サバイバルスピン' },
        'share.text': { en: 'Take your turn at Survival Spin. How many floors can you clear?', ko: '서바이벌 스핀에 도전하세요. 몇 층까지 갈 수 있을까요?', th: 'มาลุ้นกับสปินเอาตัวรอด คุณจะผ่านได้กี่ชั้น?', zh: '來挑戰生存轉盤，看你能通過幾層！', ja: 'サバイバルスピンに挑戦！何階まで行ける？' }
      },
      sounds: {},
      mascot: {
        poster: 'assets/images/mascot/survival_spin_IMG020_poster.webp',
        idle: [
          'assets/images/mascot/survival_spin_IMG019_idle.webp'
        ],
        spinning: 'assets/images/mascot/survival_spin_IMG017_anticipation.webp',
        result: 'assets/images/mascot/survival_spin_IMG017_anticipation.webp',
        lose: 'assets/images/mascot/survival_spin_IMG018_disappointment.webp'
      },
      images: {
        wheelGloss: 'assets/effects/survival_spin_VFX006_wheel-gloss.svg',
        soundOn: '../shared/assets/images/shared_IMG004_icon-sound-on.webp',
        soundOff: '../shared/assets/images/shared_IMG003_icon-sound-off.webp',
        share: '../shared/assets/images/shared_IMG002_icon-share.webp',
        rotateHint: 'assets/images/icons/survival_spin_IMG012_icon-rotate.webp?v=20261118-perf1',
        title: {
          en: 'assets/images/title/survival_spin_IMG028_title-en.webp',
          ko: 'assets/images/title/survival_spin_IMG029_title-ko.webp?v=20261118-perf1',
          th: 'assets/images/title/survival_spin_IMG030_title-th.webp?v=20261118-perf1',
          zh: 'assets/images/title/survival_spin_IMG078_title-zh.webp'
        },
        stageBg: 'assets/images/scene/survival_spin_IMG025_stage-bg.webp',
        infoBg: 'assets/images/scene/survival_spin_IMG015_info-bg.webp',
        stageFloor: 'assets/images/scene/survival_spin_IMG026_stage-floor.webp',
        spotlight: 'assets/effects/survival_spin_VFX004_spotlight.webp',
        lightPool: 'assets/effects/survival_spin_VFX003_light-pool.webp?v=20261118-perf1',
        stageVignette: 'assets/effects/survival_spin_VFX005_stage-vignette.webp?v=20261118-perf1',
        bulbOn: 'assets/effects/survival_spin_VFX002_bulb-on.webp',
        bulbOff: 'assets/effects/survival_spin_VFX001_bulb-off.webp',
        wheelFrame: 'assets/images/ui/survival_spin_IMG031_wheel-frame.webp?v=20261118-perf1',
        wheelStand: 'assets/images/ui/survival_spin_IMG032_wheel-stand.webp?v=20261118-perf1',
        pointer: 'assets/images/ui/survival_spin_IMG023_pointer.webp',
        btnGo: 'assets/images/ui/survival_spin_IMG001_btn-go.webp',
        btnPrimary: 'assets/images/ui/survival_spin_IMG002_btn-primary.webp',
        btnQuick: 'assets/images/ui/survival_spin_IMG037_btn-quick.webp',
        btnQuickOn: 'assets/images/ui/survival_spin_IMG038_btn-quick-on.webp',
        modalBg: 'assets/images/ui/survival_spin_IMG021_modal-bg.webp?v=qa1',
        periodBadge: 'assets/images/ui/survival_spin_IMG022_period-badge.webp?v=20261118-perf1',
        chancesBadge: 'assets/images/ui/survival_spin_IMG005_chances-badge.webp?v=20261118-perf1',
        cardFrame: 'assets/images/ui/survival_spin_IMG003_card-frame.webp',
        cardTitle: 'assets/images/ui/survival_spin_IMG004_card-title.webp?v=20261118-perf1',
        tickerBar: 'assets/images/ui/survival_spin_IMG027_ticker-bar.webp?v=20261118-perf1',
        footerDeco: 'assets/images/scene/survival_spin_IMG006_footer-deco.webp?v=20261118-perf1'
      }
    }
  },

  /* 票根 GUI 元件與 3D 守衛（assets/js/ui.js 套用；網址 ?ui=old 關閉） */
  ui: {
    css: 'assets/css/ui-ticket.css?v=20261228-guard1',
    guard: { script: 'assets/js/guard.js?v=20261228-guard1', near: 'assets/3d/models/survival_spin_3D001_guard-near.glb?v=ar086b', far: 'assets/3d/models/survival_spin_3D002_guard-far.glb?v=ar086b' },
    images: {
      ticket_win: 'assets/images/ui/survival_spin_IMG039_ui-ticket-win.webp?v=ar086b',
      ticket_retry: 'assets/images/ui/survival_spin_IMG040_ui-ticket-retry.webp?v=ar086b',
      ticket_grand: 'assets/images/ui/survival_spin_IMG041_ui-ticket-grand.webp?v=ar086b',
      button_spin_normal: 'assets/images/ui/survival_spin_IMG042_ui-button-spin-normal.webp?v=ar086b',
      button_spin_pressed: 'assets/images/ui/survival_spin_IMG043_ui-button-spin-pressed.webp?v=ar086b',
      button_spin_disabled: 'assets/images/ui/survival_spin_IMG044_ui-button-spin-disabled.webp?v=ar086b',
      button_auto_normal: 'assets/images/ui/survival_spin_IMG045_ui-button-auto-normal.webp?v=ar086b',
      button_auto_pressed: 'assets/images/ui/survival_spin_IMG046_ui-button-auto-pressed.webp?v=ar086b',
      button_auto_disabled: 'assets/images/ui/survival_spin_IMG047_ui-button-auto-disabled.webp?v=ar086b',
      fast_off_normal: 'assets/images/ui/survival_spin_IMG048_ui-fast-off-normal.webp?v=ar086b',
      fast_off_pressed: 'assets/images/ui/survival_spin_IMG049_ui-fast-off-pressed.webp?v=ar086b',
      fast_off_disabled: 'assets/images/ui/survival_spin_IMG050_ui-fast-off-disabled.webp?v=ar086b',
      fast_on_normal: 'assets/images/ui/survival_spin_IMG051_ui-fast-on-normal.webp?v=ar086b',
      fast_on_pressed: 'assets/images/ui/survival_spin_IMG052_ui-fast-on-pressed.webp?v=ar086b',
      fast_on_disabled: 'assets/images/ui/survival_spin_IMG053_ui-fast-on-disabled.webp?v=ar086b',
      button_skip_normal: 'assets/images/ui/survival_spin_IMG054_ui-button-skip-normal.webp?v=ar086b',
      button_skip_pressed: 'assets/images/ui/survival_spin_IMG055_ui-button-skip-pressed.webp?v=ar086b',
      button_skip_disabled: 'assets/images/ui/survival_spin_IMG056_ui-button-skip-disabled.webp?v=ar086b',
      button_shop_normal: 'assets/images/ui/survival_spin_IMG057_ui-button-shop-normal.webp?v=ar086b',
      button_shop_pressed: 'assets/images/ui/survival_spin_IMG058_ui-button-shop-pressed.webp?v=ar086b',
      button_shop_disabled: 'assets/images/ui/survival_spin_IMG059_ui-button-shop-disabled.webp?v=ar086b',
      button_secondary_normal: 'assets/images/ui/survival_spin_IMG060_ui-button-secondary-normal.webp?v=ar086b',
      button_secondary_pressed: 'assets/images/ui/survival_spin_IMG061_ui-button-secondary-pressed.webp?v=ar086b',
      button_secondary_disabled: 'assets/images/ui/survival_spin_IMG062_ui-button-secondary-disabled.webp?v=ar086b',
      floor_ticket: 'assets/images/ui/survival_spin_IMG063_ui-floor-ticket.webp?v=ar086b',
      floor_stairs_icon: 'assets/images/ui/survival_spin_IMG064_ui-floor-stairs-icon.webp?v=ar086b',
      spins_left_ticket: 'assets/images/ui/survival_spin_IMG065_ui-spins-left-ticket.webp?v=ar086b',
      section_heading: 'assets/images/ui/survival_spin_IMG066_ui-section-heading.webp?v=ar086b',
      rules_cap_top: 'assets/images/ui/survival_spin_IMG067_ui-rules-cap-top.webp?v=ar086b',
      rules_strip: 'assets/images/ui/survival_spin_IMG068_ui-rules-strip.webp?v=ar086b',
      rules_notch: 'assets/images/ui/survival_spin_IMG069_ui-rules-notch.webp?v=ar086b',
      rules_cap_bottom: 'assets/images/ui/survival_spin_IMG070_ui-rules-cap-bottom.webp?v=ar086b',
      icon_up_normal: 'assets/images/ui/survival_spin_IMG071_ui-icon-up-normal.webp?v=ar086b',
      icon_up_pressed: 'assets/images/ui/survival_spin_IMG072_ui-icon-up-pressed.webp?v=ar086b',
      icon_sound_on_normal: 'assets/images/ui/survival_spin_IMG073_ui-icon-sound-on-normal.webp?v=ar086b',
      icon_sound_on_pressed: 'assets/images/ui/survival_spin_IMG074_ui-icon-sound-on-pressed.webp?v=ar086b',
      icon_sound_off_normal: 'assets/images/ui/survival_spin_IMG075_ui-icon-sound-off-normal.webp?v=ar086b',
      icon_sound_off_pressed: 'assets/images/ui/survival_spin_IMG076_ui-icon-sound-off-pressed.webp?v=ar086b'
    }
  },
  images: { loadingEmblem: 'assets/images/ui/survival_spin_IMG016_loading-emblem.webp?v=20261118-loading1', },

  /* 吉祥物：每個狀態一個循環 GIF，全部共用同一張基準幀（頭尾）且長度相同（loopMs），
     程式在一輪結束時才切換，動作可以隨時無縫替換。idle 會在多張之間輪播。 */
  /* 網頁載入的是 tools/gif_to_webp.py 由交付 GIF 轉出的動態 WebP（同內容、約 1/3 大小）；
     換新素材後重跑該腳本（有 PNG 序列幀時優先用序列幀，保留半透明影子）。loopMs 必須等於 GIF 每幀時長總和（目前 48 幀 = 2000ms）。 */
  mascot: {
    poster: 'assets/images/mascot/survival_spin_IMG020_poster.webp',
    loopMs: 2000,
    idle: [
      'assets/images/mascot/survival_spin_IMG019_idle.webp'
    ],
    spinning: 'assets/images/mascot/survival_spin_IMG017_anticipation.webp',
    result: 'assets/images/mascot/survival_spin_IMG017_anticipation.webp',
    // 未中獎的「失望」動作：交付後填 mascot 資料夾裡的 lose 動態檔；留空時用 result
    lose: 'assets/images/mascot/survival_spin_IMG018_disappointment.webp'
  },

  /* 音效與 BGM：留空時用 Web Audio 即時合成（sound.js 依皮選音色）；交付音檔後填路徑即改播音檔。
     bgm 為循環播放的背景音樂。每套皮可在 skins.<名稱>.sounds 覆寫同名欄位。 */
  feedbackLevels: { hover: 0.7, click: 0.9, reward: 4.0, rewardLose: 0.2 },

  sounds: {
    drumroll: '',
    win: '',
    lose: '',
    hover: 'assets/sounds/survival_spin_SFX002_hover.mp3',
    click: 'assets/sounds/survival_spin_SFX001_click.mp3?v=active-v2',
    reward: 'assets/sounds/survival_spin_SFX004_reward.mp3?v=success-v2',
    rewardLose: 'assets/sounds/survival_spin_SFX003_reward-lose.mp3',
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
      { name: { en: 'Cash 888', ko: '현금 888', th: 'เงินสด 888', zh: '現金 888 元' }, icon: 'assets/images/icons/survival_spin_IMG008_icon-cash.svg', weight: 2, isLose: false },
      { name: { en: '10 Free Spins', ko: '무료 스핀 10회', th: 'ฟรีสปิน 10 ครั้ง', zh: '免費旋轉 ×10' }, icon: 'assets/images/icons/survival_spin_IMG013_icon-spin.svg', weight: 15, isLose: false },
      { name: { en: '20% Deposit Bonus', ko: '충전 보너스 20%', th: 'โบนัสเติมเงิน 20%', zh: '儲值加碼 20%' }, icon: 'assets/images/icons/survival_spin_IMG007_icon-bonus.svg', weight: 18, isLose: false },
      { name: { en: '500 Points', ko: '500 포인트', th: '500 คะแนน', zh: '積分 ×500' }, icon: 'assets/images/icons/survival_spin_IMG011_icon-points.svg', weight: 20, isLose: false },
      { name: { en: '100 Coins', ko: '코인 100개', th: '100 เหรียญ', zh: '金幣 ×100' }, icon: 'assets/images/icons/survival_spin_IMG009_icon-coin.svg', weight: 15, isLose: false },
      { name: { en: 'Mystery Gift', ko: '미스터리 선물', th: 'ของขวัญปริศนา', zh: '神秘禮物' }, icon: 'assets/images/icons/survival_spin_IMG010_icon-gift.svg', weight: 5, isLose: false },
      { name: { en: 'Try Again', ko: '다시 도전', th: 'ลองใหม่อีกครั้ง', zh: '再轉一次' }, icon: 'assets/images/icons/survival_spin_IMG014_icon-thanks.svg', weight: 25, isLose: true }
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
