/*
 * 拆卡包活動的「設計面」設定：圖片槽、音效、文案、動畫時間。換圖只改這裡（或同檔名覆蓋）。
 * 獎項、規則、次數等「內容」由後台提供（格式見 ../shared/unbox-3d/js/store.js），defaultContent 是 mock。
 * 程式本體在 ../shared/unbox-3d/（與拆盲盒共用）；色票在 assets/css/theme.css。
 */
window.EVENT_CONFIG = {
  "coverScene": "assets/images/share/card_pack_IMG062_cover-scene.webp",
  type: 'card-pack',
  storageKey: 'event_20261118_card_pack',
  openMs: 1700,
  tearSpeed: { fastMs: 900, slowMs: 2600, fastVelocity: 1, slowVelocity: .12 },
  /* 每包開出幾張卡：一次只拆一包、每包 1 張 */
  perOpenLimits: { min: 1, max: 1 },
  mockResetOpens: 50,
  /* 一輪的總包數；3D 場景同時最多展示 20 包，其餘自動補上，用完可再玩一輪 */
  restartOpens: 50,
  /* 3D 正面貼圖的材質：金屬感越高顏色越暗，交付正式圖後依實際效果微調 */
  material: { metalness: 0.2, roughness: 0.35 },
  /* 整個 3D 環形（包裝、間距、吉祥物）的縮放倍率 */
  sceneScale: 1.5,

  /* 換皮：skins.<名稱> = { css: '色票覆寫檔', images: { 只列跟預設不同的圖片槽 }, sounds: {}, strings: {} }，
     網址 ?skin=<名稱> 臨時切換，skin 決定預設皮。交付路徑以 skins/<名稱>/ 為基準。 */
  skin: 'default',
  skins: {},

  retryEmpty: { en: 'Try Again', ko: '다시 도전', th: 'ลองอีกครั้ง', zh: '再玩一次' },
  carouselCameraY: 3.05,
  secretEvery: 100,
  secretFixed: true,
  tearSoundMs: 0,
  mallProducts: {
    single: 'assets/images/mall/card_pack_IMG025_mall-single.webp',
    ten: 'assets/images/mall/card_pack_IMG026_mall-ten.webp',
    value: 'assets/images/mall/card_pack_IMG027_mall-value.webp',
    vip: 'assets/images/mall/card_pack_IMG028_mall-vip.webp'
  },
  // 閃卡演出：撕口漏光、卡面箔光與星座。
  foil: 'cosmic',
  /* 星界 GUI 元件（assets/js/ui.js 套用；網址 ?ui=old 關閉） */
  ui: {
    css: 'assets/css/ui-astral.css?v=ar084a',
    images: {
      reward_front_common: 'assets/images/ui/card_pack_IMG029_ui-reward-front-common.webp?v=ar084a',
      reward_front_rare: 'assets/images/ui/card_pack_IMG030_ui-reward-front-rare.webp?v=ar084a',
      reward_front_epic: 'assets/images/ui/card_pack_IMG031_ui-reward-front-epic.webp?v=ar084a',
      reward_front_legendary: 'assets/images/ui/card_pack_IMG032_ui-reward-front-legendary.webp?v=ar084a',
      reward_back: 'assets/images/ui/card_pack_IMG033_ui-reward-back.webp?v=ar084a',
      reveal_stage_side_left: 'assets/images/ui/card_pack_IMG034_ui-reveal-stage-side-left.webp?v=ar084a',
      reveal_stage_side_right: 'assets/images/ui/card_pack_IMG035_ui-reveal-stage-side-right.webp?v=ar084a',
      reveal_halo: 'assets/images/ui/card_pack_IMG036_ui-reveal-halo.webp?v=ar084a',
      folio_panel: 'assets/images/ui/card_pack_IMG037_ui-folio-panel.webp?v=ar084a',
      folio_heading: 'assets/images/ui/card_pack_IMG038_ui-folio-heading.webp?v=ar084a',
      button_primary_normal: 'assets/images/ui/card_pack_IMG039_ui-button-primary-normal.webp?v=ar084a',
      button_primary_pressed: 'assets/images/ui/card_pack_IMG040_ui-button-primary-pressed.webp?v=ar084a',
      button_primary_disabled: 'assets/images/ui/card_pack_IMG041_ui-button-primary-disabled.webp?v=ar084a',
      button_secondary_normal: 'assets/images/ui/card_pack_IMG042_ui-button-secondary-normal.webp?v=ar084a',
      button_secondary_pressed: 'assets/images/ui/card_pack_IMG043_ui-button-secondary-pressed.webp?v=ar084a',
      button_secondary_disabled: 'assets/images/ui/card_pack_IMG044_ui-button-secondary-disabled.webp?v=ar084a',
      pick_hint_plate: 'assets/images/ui/card_pack_IMG045_ui-pick-hint-plate.webp?v=ar084a',
      packs_left_plate: 'assets/images/ui/card_pack_IMG046_ui-packs-left-plate.webp?v=ar084a',
      tab_selected: 'assets/images/ui/card_pack_IMG047_ui-tab-selected.webp?v=ar084a',
      tab_unselected: 'assets/images/ui/card_pack_IMG048_ui-tab-unselected.webp?v=ar084a',
      tab_disabled: 'assets/images/ui/card_pack_IMG049_ui-tab-disabled.webp?v=ar084a',
      icon_previous_normal: 'assets/images/ui/card_pack_IMG050_ui-icon-previous-normal.webp?v=ar084a',
      icon_previous_pressed: 'assets/images/ui/card_pack_IMG051_ui-icon-previous-pressed.webp?v=ar084a',
      icon_next_normal: 'assets/images/ui/card_pack_IMG052_ui-icon-next-normal.webp?v=ar084a',
      icon_next_pressed: 'assets/images/ui/card_pack_IMG053_ui-icon-next-pressed.webp?v=ar084a',
      icon_up_normal: 'assets/images/ui/card_pack_IMG054_ui-icon-up-normal.webp?v=ar084a',
      icon_up_pressed: 'assets/images/ui/card_pack_IMG055_ui-icon-up-pressed.webp?v=ar084a',
      icon_sound_on_normal: 'assets/images/ui/card_pack_IMG056_ui-icon-sound-on-normal.webp?v=ar084a',
      icon_sound_on_pressed: 'assets/images/ui/card_pack_IMG057_ui-icon-sound-on-pressed.webp?v=ar084a',
      icon_sound_off_normal: 'assets/images/ui/card_pack_IMG058_ui-icon-sound-off-normal.webp?v=ar084a',
      icon_sound_off_pressed: 'assets/images/ui/card_pack_IMG059_ui-icon-sound-off-pressed.webp?v=ar084a',
      icon_tap: 'assets/images/ui/card_pack_IMG060_ui-icon-tap.webp?v=ar084a',
      icon_step_medallion: 'assets/images/ui/card_pack_IMG061_ui-icon-step-medallion.webp?v=ar084a'
    }
  },
  images: {
    secretPack: 'assets/3d/textures/card_pack_3D008_secret-pack.webp?v=20261214-seal2',
    secretSide: 'assets/3d/textures/card_pack_3D009_secret-side.webp?v=20261118-vortex1',
    secretBack: 'assets/images/reveal/card_pack_IMG005_secret-back.webp?v=20261118-vortex1',
    secretFront: 'assets/images/reveal/card_pack_IMG006_secret-front.webp?v=20261118-vortex1',
    magicCircle: 'assets/effects/card_pack_VFX002_magic-circle.webp?v=20261118-vortex1',
    loadingEmblem: 'assets/images/ui/card_pack_IMG020_loading-emblem.webp?v=20261118-loading1',
    panelFrame: 'assets/images/ui/card_pack_IMG021_panel-frame.webp?v=20261118-refine2',
    starSprite: 'assets/effects/card_pack_VFX004_star-glint.webp?v=20261118-refine2',
    packContents: 'assets/3d/textures/card_pack_3D002_pack-contents.webp?v=20261118-loading1',
    toolMedallion: 'assets/images/ui/card_pack_IMG024_tool-medallion.webp?v=20261118-refine2',
    atmosphereSprite: 'assets/effects/card_pack_VFX001_atmosphere.webp?v=20261118-refine2',
    folioHeader: 'assets/images/ui/card_pack_IMG019_folio-header.webp?v=20261118-refine2',
    stageBg: 'assets/images/scene/card_pack_IMG009_stage-bg.webp?v=20261118-refine2',
    infoBg: 'assets/images/scene/card_pack_IMG008_info-bg.svg?v=20261118-refine2',
    title: {
      en: 'assets/images/title/card_pack_IMG011_title-en.webp?v=20261118-refine2',
      ko: 'assets/images/title/card_pack_IMG012_title-ko.webp?v=20261118-refine2',
      th: 'assets/images/title/card_pack_IMG014_title-th.webp?v=20261118-refine2',
      zh: 'assets/images/title/card_pack_IMG013_title-main.webp?v=20261118-refine2'
    },
    periodBadge: 'assets/images/ui/card_pack_IMG022_period-badge.webp?v=20261118-refine2',
    chancesBadge: 'assets/images/ui/card_pack_IMG018_chances-badge.webp?v=20261118-refine2',
    btnPrimary: 'assets/images/ui/card_pack_IMG015_btn-primary.webp?v=20261118-refine2',
    btnArrow: '../shared/assets/images/shared_IMG001_arrow-frame.webp',
    tickerBar: 'assets/images/ui/card_pack_IMG023_ticker-bar.webp?v=20261118-refine2',
    cardFrame: 'assets/images/ui/card_pack_IMG016_card-frame.svg?v=20261118-refine2',
    cardTitle: 'assets/images/ui/card_pack_IMG017_card-title.svg?v=20261118-refine2',
    footerDeco: 'assets/images/scene/card_pack_IMG007_footer-deco.svg?v=20261118-refine2',
    soundOn: '../shared/assets/images/shared_IMG004_icon-sound-on.webp',
    soundOff: '../shared/assets/images/shared_IMG003_icon-sound-off.webp',
    share: '../shared/assets/images/shared_IMG002_icon-share.webp',
    rotateHint: 'assets/images/icons/card_pack_IMG001_icon-rotate.svg?v=20261118-refine2',
    tapHint: 'assets/images/icons/card_pack_IMG002_icon-tap.svg?v=20261118-refine2',
    /* 20 個完整卡包共用環形軌道，正面設計依序重複；側封邊保留原材質色。 */
    packFront: ['assets/3d/textures/card_pack_3D004_pack-front-1.webp?v=20261214-seal2', 'assets/3d/textures/card_pack_3D005_pack-front-2.webp?v=20261118-refine2', 'assets/3d/textures/card_pack_3D006_pack-front-3.webp?v=perf1228'],
    packSide: 'assets/3d/textures/card_pack_3D007_pack-side.webp?v=20261118-vortex1',
    packBack: 'assets/3d/textures/card_pack_3D001_pack-back.webp?v=20261118-refine2',
    packCrimp: 'assets/3d/textures/card_pack_3D003_pack-crimp.webp?v=20261118-refine2',
    /* 揭曉 */
    revealRays: 'assets/effects/card_pack_VFX003_reveal-aura.webp?v=20261119-aura1',
    rewardBack: 'assets/images/reveal/card_pack_IMG003_reward-back.webp?v=20261118-loading1',
    rewardFrameCommon: 'assets/images/reveal/card_pack_IMG004_reward-front.webp?v=20261118-refine2',
    rewardFrameRare: 'assets/images/reveal/card_pack_IMG004_reward-front.webp?v=20261118-refine2',
    rewardFrameEpic: 'assets/images/reveal/card_pack_IMG004_reward-front.webp?v=20261118-refine2',
    rewardFrameLegendary: 'assets/images/reveal/card_pack_IMG004_reward-front.webp?v=20261118-refine2'
  },

  /* 進站 loading 等這些圖（第一屏）載完；3D 貼圖另外等 */
  loadingImages: ['magicCircle', 'loadingEmblem', 'toolMedallion', 'atmosphereSprite', 'stageBg', 'title', 'periodBadge', 'chancesBadge', 'tapHint', 'btnPrimary', 'btnArrow', 'tickerBar', 'share', 'soundOn'],

  /* 音效：名稱與規格見 docs/AUDIO_REQUEST.md；留空的用 Web Audio 合成（背景音樂沒有合成版，未交付就不播）。
     音量 0～1（bgmDuck＝開封與揭曉期間的背景音樂音量）。 */
  soundLevels: { hover: 0.7, bgm: 0.35, bgmDuck: 0.1, bgmOpening: 0, empty: 0.85, click: 0.6, move: 0.45, select: 0.8, tear: 1, flip: 0.9, reveal: 1.2, 'reveal-common': 1, 'reveal-rare': 1, 'reveal-epic': 1, 'reveal-legendary': 1, reward: 1, collect: 1, error: 0.8 },
  sounds: { count: '../shared/assets/sounds/shared_SFX005_click01.wav', empty: 'assets/sounds/card_pack_SFX003_empty.mp3?v=20261119-seal1',
    hover: '../20261111_survival_spin/assets/sounds/survival_spin_SFX002_hover.mp3',
    secret: 'assets/sounds/card_pack_SFX010_secret.mp3?v=20261119-seal1', click: 'assets/sounds/card_pack_SFX001_click.mp3?v=20261119-seal1', move: 'assets/sounds/card_pack_SFX006_move.mp3?v=20261119-seal1', tear: 'assets/sounds/card_pack_SFX012_tear.wav?v=20261119-music-separated', flip: 'assets/sounds/card_pack_SFX005_flip.mp3?v=20261119-seal1', reveal: '', reward: 'assets/sounds/card_pack_SFX009_reward.mp3?v=20261119-seal1', bgm: 'assets/music/card_pack_BGM001_bgm.wav?v=20261119-upload13671650', select: 'assets/sounds/card_pack_SFX011_select.mp3?v=20261119-seal1', 'reveal-common': 'assets/sounds/card_pack_SFX008_reveal-basic.wav?v=20261119-rarity2', 'reveal-rare': 'assets/sounds/card_pack_SFX008_reveal-basic.wav?v=20261119-rarity2', 'reveal-epic': 'assets/sounds/card_pack_SFX007_reveal-3026.wav?v=20261119-user1', 'reveal-legendary': 'assets/sounds/card_pack_SFX007_reveal-3026.wav?v=20261119-user1', collect: 'assets/sounds/card_pack_SFX002_collect.mp3?v=20261119-seal1', error: 'assets/sounds/card_pack_SFX004_error.mp3?v=20261119-seal1' },

  /* 換圖標籤（mock）：檔名與交付尺寸 */
  assetSpecs: {
    secretPack: 'secret-pack · 512×768',
    secretSide: 'secret-side · 128×512',
    secretBack: 'secret-back · 600×900',
    secretFront: 'secret-front · 600×900',
    magicCircle: 'magic-circle · 640×640',
    packSide: 'pack-side · 128×512',
    loadingEmblem: 'loading-emblem · 480×480',
    panelFrame: 'panel-frame · 768×768',
    starSprite: 'star-glint · 192×192',
    packContents: 'pack-contents · 256×384',
    toolMedallion: 'tool-medallion · 160×160',
    atmosphereSprite: 'atmosphere · 640×454',
    folioHeader: 'folio-header · 900×300',
    stageBg: 'stage-bg · 750×1000',
    infoBg: 'info-bg · 750×750 tile',
    title: 'title-{locale} · 690×240',
    periodBadge: 'period-badge · 900×150',
    chancesBadge: 'chances-badge · 630×210',
    btnPrimary: 'btn-primary · 900×270',
    btnArrow: '../shared/assets/images/shared_IMG001_arrow-frame.webp',
    tickerBar: 'ticker-bar · 1000×180',
    cardFrame: 'card-frame · 120×120 (9-slice 40)',
    cardTitle: 'card-title · 400×72',
    footerDeco: 'footer-deco · 750×160',
    sound: 'icon-sound-on/off · 64×64',
    share: '../shared/assets/images/shared_IMG002_icon-share.webp',
    rotateHint: 'icon-rotate · 160×160',
    tapHint: 'icon-tap · 160×160',
    packFront: 'pack-front-1~3 · 512×768',
    packBack: 'pack-back · 512×768',
    packCrimp: 'pack-crimp · 512×64',
    revealRays: 'assets/effects/card_pack_VFX003_reveal-aura.webp?v=20261119-aura1',
    rewardBack: 'reward-back · 600×900',
    rewardFrame: 'reward-frame-{common,rare,epic,legendary} · 600×900',
    sharePreview: 'share-preview.jpg · 1200×630 (og:image)'
  },

  /* 活動文案（en/ko/th 必填；zh 只供內部預覽） */
  strings: {
    'edition.secret': { en:'Secret Edition', ko:'시크릿 에디션', th:'รุ่นลับ', zh:'隱藏珍藏版' },
    'edition.discovered': { en:'A secret edition awaits', ko:'시크릿 에디션이 나타났어요', th:'รุ่นลับปรากฏแล้ว', zh:'隱藏珍藏版現身' },
    'status.focusing': { en: 'Preparing your chosen pack…', ko: '선택한 팩을 준비하는 중…', th: 'กำลังเตรียมซองที่เลือก…', zh: '正在準備選定的卡包…' },
    'loading.scene': {"en": "Awakening the cosmic relic", "ko": "우주의 유물을 깨우는 중", "th": "กำลังปลุกวัตถุแห่งจักรวาล", "zh": "正在喚醒宇宙聖物"},
    'title.alt': { en: 'Cosmic Magic Card Pack', ko: '신비한 우주 마법 카드팩', th: 'ซองการ์ดเวทมนตร์มหัศจรรย์จักรวาล', zh: '宇宙神奇魔幻卡包' },
    'scene.aria': { en: 'Card packs. Drag to rotate.', ko: '카드팩. 드래그해서 돌려 보세요.', th: 'ซองการ์ด ลากเพื่อหมุน', zh: '可拖曳旋轉的 3D 選擇區' },
    'pick.label': { en: 'Pack {n}', ko: '팩 {n}', th: 'ซอง {n}', zh: '卡包 {n}' },
    'chances.before': { en: 'Packs left', ko: '남은 카드팩', th: 'ซองคงเหลือ', zh: '剩餘卡包' },
    'chances.after': { en: '', ko: '개', th: 'ซอง', zh: '包' },
    'action.choose': { en: 'Choose this pack', ko: '이 카드팩 선택', th: 'เลือกซองนี้', zh: '選擇這包卡片' },
    'action.open': { en: 'Tear it open', ko: '카드팩 뜯기', th: 'ฉีกซอง', zh: '撕開卡包' },
    'batch.openCount': { en: 'Open {n} packs', ko: '카드팩 {n}개 열기', th: 'เปิด {n} ซอง', zh: '一次開 {n} 包' },
    'batch.openAll': { en: 'Open all ({n})', ko: '모두 열기 ({n})', th: 'เปิดทั้งหมด ({n})', zh: '一次全抽（{n}）' },
    'hint.pick': { en: 'Tap any pack to choose it', ko: '카드팩을 눌러 선택하세요', th: 'แตะซองไหนก็ได้เพื่อเลือก', zh: '點選任意一包卡包' },
    'status.select': { en: 'Drag left or right to browse the other packs.', ko: '좌우로 드래그해서 다른 카드팩도 둘러보세요.', th: 'ลากซ้ายขวาเพื่อดูซองอื่น', zh: '左右拖曳可以瀏覽其他卡包' },
    'status.ready': { en: 'Drag the pack to rotate. Swipe across the top seal to tear it open.', ko: '팩을 드래그하여 돌려 보세요. 위쪽 봉인을 좌우로 밀면 뜯을 수 있어요.', th: 'ลากซองเพื่อหมุนดู ปัดผ่านรอยปิดผนึกด้านบนเพื่อฉีกซอง', zh: '拖曳卡包可旋轉查看，沿頂部封條左右滑動即可撕開。' },
    'status.opening': { en: 'Seal torn. Let\'s see what you got…', ko: '봉인을 뜯었습니다. 무엇이 나왔을까요…', th: 'ฉีกซองแล้ว มาดูกันว่าได้อะไร…', zh: '封條已撕開，看看你的收藏…' },
    'reveal.title': { en: 'Pack opened!', ko: '카드팩 오픈!', th: 'เปิดซองแล้ว!', zh: '卡包打開了！' },
    'toast.noChances': { en: 'No packs left', ko: '남은 카드팩이 없습니다', th: 'ไม่มีซองเหลือแล้ว', zh: '已無卡包' },
    'records.empty': { en: 'No packs opened yet. Give it a try!', ko: '아직 기록이 없습니다. 카드팩을 열어 보세요!', th: 'ยังไม่มีประวัติ ลองเปิดซองดูสิ!', zh: '還沒有紀錄，拆一包試試手氣。' },
    'share.text': { en: 'Open a card pack and collect rare cards!', ko: '카드팩을 열고 레어 카드를 모아 보세요!', th: 'เปิดซองการ์ดแล้วสะสมการ์ดหายากกันเลย!', zh: '來拆卡包收集稀有卡！' }
  },

  /* mock 假資料（後台沒提供 EVENT_CONTENT 時使用）。文字欄位皆為 { en, ko, th, zh }，ko/th 留空時前台顯示 en。 */
  defaultContent: {
    updatedAt: 'mock-2026-11-18-round50',
    period: '2026/11/18 – 2026/12/31',
    freeOpens: 50,
    perOpen: 1,
    prizes: [
      { name: { en: '50 Points', ko: '50 포인트', th: '50 คะแนน', zh: '積分 ×50' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG011_icon-points.svg', rarity: 'common', weight: 40 },
      { name: { en: '20 Coins', ko: '코인 20개', th: '20 เหรียญ', zh: '金幣 ×20' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG009_icon-coin.svg', rarity: 'common', weight: 30 },
      { name: { en: '3 Free Spins', ko: '무료 스핀 3회', th: 'ฟรีสปิน 3 ครั้ง', zh: '免費旋轉 ×3' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG013_icon-spin.svg', rarity: 'rare', weight: 16 },
      { name: { en: '10% Deposit Bonus', ko: '충전 보너스 10%', th: 'โบนัสเติมเงิน 10%', zh: '儲值加碼 10%' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg', rarity: 'rare', weight: 8 },
      { name: { en: 'Mystery Gift', ko: '미스터리 선물', th: 'ของขวัญปริศนา', zh: '神秘禮物' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG010_icon-gift.svg', rarity: 'epic', weight: 5 },
      { name: { en: 'Cash 888', ko: '현금 888', th: 'เงินสด 888', zh: '現金 888 元' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG008_icon-cash.svg', rarity: 'legendary', weight: 1 },
      { type: 'empty', name: { en: 'Better luck next time', ko: '다음 기회에 도전하세요', th: 'ลองใหม่ครั้งหน้า', zh: '再接再厲' }, icon: '', weight: 15 }
    ],
    winners: [
      { name: 'pl***88', prize: 5 }, { name: 'ka***21', prize: 4 }, { name: 'so***07', prize: 3 },
      { name: 'ni***55', prize: 2 }, { name: 'ja***19', prize: 4 }, { name: 'ar***33', prize: 3 }
    ],
    rulesTitle: { en: 'Event Rules', ko: '이벤트 규칙', th: 'กติกากิจกรรม', zh: '活動規則' },
    rules: {
      en: [
        'You can open card packs during the event period.',
        'Prizes are credited immediately. Physical prizes are shipped separately.',
        'If a prize is out of stock, a backup prize is given instead.'
      ],
      ko: [
        '이벤트 기간 동안 카드팩을 열 수 있습니다.',
        '상품은 즉시 지급됩니다. 실물 상품은 별도로 배송됩니다.',
        '상품 재고가 소진된 경우 대체 상품이 지급됩니다.'
      ],
      th: [
        'สามารถเปิดแพ็กการ์ดได้ในระหว่างช่วงกิจกรรม',
        'รางวัลจะถูกโอนเข้าบัญชีทันที ส่วนรางวัลที่เป็นสิ่งของจะจัดส่งแยกต่างหาก',
        'หากรางวัลหมด จะมอบรางวัลสำรองแทน'
      ],
      zh: [
        '活動期間內可開啟卡包。',
        '獎品即時發放，實體獎品另行寄送。',
        '若獎品缺貨，將改發備用獎品。'
      ]
    }
  }
};
