/*
 * 拆盲盒活動的「設計面」設定：圖片槽、音效、文案、動畫時間。換圖只改這裡（或同檔名覆蓋）。
 * 獎項、規則、次數等「內容」由後台提供（格式見 ../shared/unbox-3d/js/store.js），defaultContent 是 mock。
 * 程式本體在 ../shared/unbox-3d/（與拆卡包共用）；色票在 assets/css/theme.css。
 */
window.EVENT_CONFIG = {
  "coverScene": "assets/images/share/blind_box_IMG064_cover-scene.webp",
  mallProducts: {
    single: 'assets/images/mall/blind_box_IMG027_mall-single.webp',
    ten: 'assets/images/mall/blind_box_IMG028_mall-ten.webp',
    value: 'assets/images/mall/blind_box_IMG029_mall-value.webp',
    vip: 'assets/images/mall/blind_box_IMG030_mall-vip.webp'
  },
  type: 'blind-box',
  storageKey: 'event_20261118_blind_box',
  openMs: 1800,
  retryEmpty: { en: 'Try Again', ko: '다시 도전', th: 'ลองอีกครั้ง', zh: '再來一次' },
  perOpenLimits: { min: 1, max: 5 },
  mockResetOpens: 20,
  /* 3D 正面與盒蓋貼圖的材質：金屬感越高顏色越暗，交付正式圖後依實際效果微調 */
  material: { metalness: 0.2, roughness: 0.35 },
  /* 整個 3D 環形（包裝、間距、吉祥物）的縮放倍率 */
  sceneScale: 1,
  /* 3D 外型：'chest'＝圓拱蓋寶箱（蓋子沿後緣掀開）；不填＝方盒 */
  sceneArt: { height: 1125, horizonFromBottom: 660, horizonFraction: .5 },
  atmosphereMode: 'petals-and-sand',
  mascot: {
    poster: 'assets/images/mascot/blind_box_IMG003_poster.webp?v=20261119-muscle-genie',
    motion: 'assets/js/spirit-motion.js?v=20261119-muscle-genie',
    loopMs: 2000, layout: 'hero'
  },
  shape: 'chest',

  /* 換皮：skins.<名稱> = { css: '色票覆寫檔', images: { 只列跟預設不同的圖片槽 }, sounds: {}, strings: {} }，
     網址 ?skin=<名稱> 臨時切換，skin 決定預設皮。交付路徑以 skins/<名稱>/ 為基準。 */
  skin: 'default',
  skins: {},

  /* GUI 元件（正式，assets/js/ui.js 套用；網址 ?ui=old 看回舊版） */
  ui: {
    css: 'assets/css/ui-vault.css?v=ar089b',
    images: {
      plinth_common: 'assets/images/ui/blind_box_IMG031_ui-plinth-common.webp?v=ar089b',
      plinth_rare: 'assets/images/ui/blind_box_IMG032_ui-plinth-rare.webp?v=ar089b',
      plinth_epic: 'assets/images/ui/blind_box_IMG033_ui-plinth-epic.webp?v=ar089b',
      plinth_legendary: 'assets/images/ui/blind_box_IMG034_ui-plinth-legendary.webp?v=ar089b',
      plinth_empty: 'assets/images/ui/blind_box_IMG035_ui-plinth-empty.webp?v=ar089b',
      caption_common: 'assets/images/ui/blind_box_IMG036_ui-caption-common.webp?v=ar089b',
      caption_rare: 'assets/images/ui/blind_box_IMG037_ui-caption-rare.webp?v=ar089b',
      caption_epic: 'assets/images/ui/blind_box_IMG038_ui-caption-epic.webp?v=ar089b',
      caption_legendary: 'assets/images/ui/blind_box_IMG039_ui-caption-legendary.webp?v=ar089b',
      caption_empty: 'assets/images/ui/blind_box_IMG040_ui-caption-empty.webp?v=ar089b',
      light_common: 'assets/images/ui/blind_box_IMG041_ui-light-common.webp?v=ar089b',
      light_rare: 'assets/images/ui/blind_box_IMG042_ui-light-rare.webp?v=ar089b',
      light_epic: 'assets/images/ui/blind_box_IMG043_ui-light-epic.webp?v=ar089b',
      light_legendary: 'assets/images/ui/blind_box_IMG044_ui-light-legendary.webp?v=ar089b',
      vault_alcove: 'assets/images/ui/blind_box_IMG045_ui-vault-alcove.webp?v=ar089b',
      vault_alcove_closed: 'assets/images/ui/blind_box_IMG046_ui-vault-alcove-closed.webp?v=ar089b',
      vault_header: 'assets/images/ui/blind_box_IMG047_ui-vault-header.webp?v=ar089b',
      vault_floor: 'assets/images/ui/blind_box_IMG048_ui-vault-floor.webp?v=ar089b',
      hint_plaque: 'assets/images/ui/blind_box_IMG049_ui-hint-plaque.webp?v=ar089b',
      rules_panel: 'assets/images/ui/blind_box_IMG050_ui-rules-panel.webp?v=ar089b',
      history_panel: 'assets/images/ui/blind_box_IMG051_ui-history-panel.webp?v=ar089b',
      rule_number_chip: 'assets/images/ui/blind_box_IMG052_ui-rule-number-chip.webp?v=ar089b',
      button_primary_normal: 'assets/images/ui/blind_box_IMG053_ui-button-primary-normal.webp?v=ar089b',
      button_primary_pressed: 'assets/images/ui/blind_box_IMG054_ui-button-primary-pressed.webp?v=ar089b',
      button_primary_disabled: 'assets/images/ui/blind_box_IMG055_ui-button-primary-disabled.webp?v=ar089b',
      button_secondary_normal: 'assets/images/ui/blind_box_IMG056_ui-button-secondary-normal.webp?v=ar089b',
      button_secondary_pressed: 'assets/images/ui/blind_box_IMG057_ui-button-secondary-pressed.webp?v=ar089b',
      icon_left_normal: 'assets/images/ui/blind_box_IMG058_ui-icon-left-normal.webp?v=ar089b',
      icon_left_pressed: 'assets/images/ui/blind_box_IMG059_ui-icon-left-pressed.webp?v=ar089b',
      icon_right_normal: 'assets/images/ui/blind_box_IMG060_ui-icon-right-normal.webp?v=ar089b',
      icon_right_pressed: 'assets/images/ui/blind_box_IMG061_ui-icon-right-pressed.webp?v=ar089b',
      icon_up_normal: 'assets/images/ui/blind_box_IMG062_ui-icon-up-normal.webp?v=ar089b',
      icon_up_pressed: 'assets/images/ui/blind_box_IMG063_ui-icon-up-pressed.webp?v=ar089b'
    }
  },
  images: {
    statusBadges: '../shared/assets/images/shared_IMG006_status-badges.webp?v=perf1228',
    treasurePlinth: 'assets/images/ui/blind_box_IMG026_treasure-plinth.webp?v=20261119-plinth1',
    loadingEmblem: 'assets/images/ui/blind_box_IMG021_loading-emblem.webp?v=20261118-loading1',
    toolMedallion: 'assets/images/ui/blind_box_IMG025_tool-medallion.webp?v=20261118-refine2',
    atmosphereSprite: 'assets/effects/blind_box_VFX002_atmosphere.webp?v=20261118-refine2',
    folioHeader: 'assets/images/ui/blind_box_IMG022_panel-crown.webp?v=20261118-refine2',
    depthDesert: 'assets/images/scene/blind_box_IMG011_open-desert.webp?v=20261119-restore-spirit',
    depthFloor: 'assets/images/scene/blind_box_IMG011_open-desert.webp?v=20261119-restore-spirit',
    stageBg: 'assets/images/scene/blind_box_IMG011_open-desert.webp?v=20261119-restore-spirit',
    infoBg: 'assets/images/scene/blind_box_IMG010_info-bg.svg?v=20261118-refine2',
    title: {
      en: 'assets/images/title/blind_box_IMG013_title-en.webp?v=20261118-refine2',
      ko: 'assets/images/title/blind_box_IMG014_title-ko.webp?v=20261118-refine2',
      th: 'assets/images/title/blind_box_IMG016_title-th.webp?v=20261118-refine2',
      zh: 'assets/images/title/blind_box_IMG015_title-main.webp?v=20261118-refine2'
    },
    periodBadge: 'assets/images/ui/blind_box_IMG023_period-badge.webp?v=20261118-refine2',
    chancesBadge: 'assets/images/ui/blind_box_IMG020_chances-badge.webp?v=20261118-refine2',
    btnPrimary: 'assets/images/ui/blind_box_IMG017_btn-primary.webp?v=20261118-refine2',
    btnArrow: '../shared/assets/images/shared_IMG001_arrow-frame.webp',
    tickerBar: 'assets/images/ui/blind_box_IMG024_ticker-bar.webp?v=20261118-refine2',
    cardFrame: 'assets/images/ui/blind_box_IMG018_card-frame.svg?v=20261118-refine2',
    cardTitle: 'assets/images/ui/blind_box_IMG019_card-title.svg?v=20261118-refine2',
    footerDeco: 'assets/images/scene/blind_box_IMG009_footer-deco.svg?v=20261118-refine2',
    soundOn: '../shared/assets/images/shared_IMG004_icon-sound-on.webp',
    soundOff: '../shared/assets/images/shared_IMG003_icon-sound-off.webp',
    share: '../shared/assets/images/shared_IMG002_icon-share.webp',
    rotateHint: 'assets/images/icons/blind_box_IMG001_icon-rotate.svg?v=20261118-refine2',
    tapHint: 'assets/images/icons/blind_box_IMG002_icon-tap.svg?v=20261118-refine2',
    /* 3D 寶箱（shape: 'chest'）：正面可給 1～6 張（環上六箱依序輪流）；側面／背面保留原始黃金材質，
       拱蓋與兩端半圓保留原色。 */
    boxFront: ['assets/3d/textures/blind_box_3D001_chest-front.webp?v=20261118-refine2'],
    boxInterior: 'assets/3d/textures/blind_box_3D002_chest-interior.webp?v=20261118-refine2',
    boxSide: 'assets/3d/textures/blind_box_3D004_chest-side.webp?v=20261118-refine2',
    boxLid: 'assets/3d/textures/blind_box_3D003_chest-lid.webp?v=20261118-refine2',
    boxLidSide: 'assets/3d/textures/blind_box_3D003_chest-lid.webp?v=20261118-refine2',
    /* 揭曉 */
    revealRays: 'assets/effects/blind_box_VFX001_sand-vortex.webp?v=20261119-hd-motion',
    revealVortex: 'assets/effects/blind_box_VFX001_sand-vortex.webp?v=20261119-hd-motion',
    rewardBack: 'assets/images/reveal/blind_box_IMG004_reward-back.svg?v=20261118-refine2',
    rewardFrameCommon: 'assets/images/reveal/blind_box_IMG005_reward-frame-common.svg?v=20261118-refine2',
    rewardFrameRare: 'assets/images/reveal/blind_box_IMG008_reward-frame-rare.svg?v=20261118-refine2',
    rewardFrameEpic: 'assets/images/reveal/blind_box_IMG006_reward-frame-epic.svg?v=20261118-refine2',
    rewardFrameLegendary: 'assets/images/reveal/blind_box_IMG007_reward-frame-legendary.svg?v=20261118-refine2'
  },

  /* 進站 loading 等這些圖（第一屏）載完；3D 貼圖另外等 */
  loadingImages: ['depthDesert', 'depthFloor', 'loadingEmblem', 'toolMedallion', 'atmosphereSprite', 'stageBg', 'title', 'periodBadge', 'chancesBadge', 'tapHint', 'btnPrimary', 'btnArrow', 'tickerBar', 'share', 'soundOn'],

  /* 音效：名稱與規格見 docs/AUDIO_REQUEST.md；留空的用 Web Audio 合成（背景音樂沒有合成版，未交付就不播）。
     音量 0～1（bgmDuck＝開封與揭曉期間的背景音樂音量）。 */
  soundLevels: { hover: 0.7, select: 0.8, bgm: 0.35, bgmDuck: 0.1, empty: 0.85, move: 0.45, tear: 0.8, flip: 0.9, reveal: 1.2, 'reveal-common': 1, 'reveal-rare': 1, 'reveal-epic': 1, 'reveal-legendary': 1, error: 0.8 },
  sounds: { count: '../shared/assets/sounds/shared_SFX005_click01.wav', hover: '../20261111_survival_spin/assets/sounds/survival_spin_SFX002_hover.mp3', select: 'assets/sounds/blind_box_SFX008_select.mp3?v=20261119-select-cue', empty: 'assets/sounds/blind_box_SFX001_empty.mp3?v=20261119-seal1', move: 'assets/sounds/blind_box_SFX003_move.mp3?v=20261119-seal1', tear: 'assets/sounds/blind_box_SFX004_open.wav?v=20261119-rarity2', flip: '', reveal: '', bgm: 'assets/music/blind_box_BGM001_bgm.mp3?v=20261119-seal1', 'reveal-common': 'assets/sounds/blind_box_SFX005_reveal-basic.wav?v=20261119-rarity2', 'reveal-rare': 'assets/sounds/blind_box_SFX005_reveal-basic.wav?v=20261119-rarity2', 'reveal-epic': 'assets/sounds/blind_box_SFX006_reveal-epic.mp3?v=20261119-seal1', 'reveal-legendary': 'assets/sounds/blind_box_SFX007_reveal-legendary.mp3?v=20261119-seal1', error: 'assets/sounds/blind_box_SFX002_error.mp3?v=20261119-seal1' },

  /* 換圖標籤（mock）：檔名與交付尺寸 */
  assetSpecs: {
    statusBadges: 'status-badges · 1536×1024 / 2 themes',
    depthDesert: 'depth-desert · 750×1125',
    depthFloor: 'depth-floor · 750×1125',
    loadingEmblem: 'loading-emblem · 480×480',
    boxInterior: 'chest-interior · 512×352',
    toolMedallion: 'tool-medallion · 160×160',
    atmosphereSprite: 'atmosphere · 900×300',
    folioHeader: 'panel-crown · 900×300',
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
    boxFront: 'chest-front · 640×400',
    boxSide: 'chest-side · 512×320',
    boxLid: 'chest-lid · 512×512',
    boxLidSide: 'chest-lid · 512×512',
    revealVortex: 'sand-vortex · 1254×1254 / 12 fps',
    rewardBack: 'reward-back · 600×900',
    rewardFrame: 'reward-frame-{common,rare,epic,legendary} · 600×900',
    sharePreview: 'share-preview.jpg · 1200×630 (og:image)'
  },

  /* 活動文案（en/ko/th 必填；zh 只供內部預覽） */
  strings: {
    'loading.scene': {"en": "Unveiling the desert treasure", "ko": "사막의 보물을 준비하고 있어요", "th": "กำลังเผยขุมทรัพย์แห่งทะเลทราย", "zh": "沙漠寶藏即將揭曉"},
    'title.alt': { en: 'Desert Genie’s Gift', ko: '사막 정령의 선물', th: 'ของขวัญจากภูตทะเลทราย', zh: '沙漠精靈的贈禮' },
    'scene.aria': { en: 'Blind boxes. Drag to rotate.', ko: '랜덤박스. 드래그해서 돌려 보세요.', th: 'กล่องสุ่ม ลากเพื่อหมุน', zh: '可拖曳旋轉的 3D 選擇區' },
    'pick.label': { en: 'Box {n}', ko: '박스 {n}', th: 'กล่อง {n}', zh: '盲盒 {n}' },
    'chances.before': { en: 'Boxes left', ko: '남은 박스', th: 'กล่องคงเหลือ', zh: '剩餘盲盒' },
    'chances.after': { en: '', ko: '개', th: 'กล่อง', zh: '個' },
    'action.choose': { en: 'Choose this box', ko: '이 박스 선택', th: 'เลือกกล่องนี้', zh: '選擇這個盲盒' },
    'action.open': { en: 'Open the box', ko: '박스 열기', th: 'เปิดกล่อง', zh: '打開盲盒' },
    'hint.swipeUp': { en: 'Swipe up', ko: '위로 밀기', th: 'ปัดขึ้น', zh: '向上滑動' },
    'batch.openCount': { en: 'Open {n} boxes', ko: '상자 {n}개 열기', th: 'เปิด {n} กล่อง', zh: '一次開 {n} 盒' },
    'batch.openWave': { en: 'Open these {n} boxes', ko: '이번 상자 {n}개 열기', th: 'เปิด {n} กล่องชุดนี้', zh: '開完這批 {n} 盒' },
    'batch.openAll': { en: 'Open all ({n})', ko: '모두 열기 ({n})', th: 'เปิดทั้งหมด ({n})', zh: '一次全抽（{n}）' },
    'hint.pick': { en: 'Tap any box to choose it', ko: '박스를 눌러 선택하세요', th: 'แตะกล่องไหนก็ได้เพื่อเลือก', zh: '點選任意一個盲盒' },
    'status.select': { en: 'Drag left or right to browse the other boxes.', ko: '좌우로 드래그해서 다른 박스도 둘러보세요.', th: 'ลากซ้ายขวาเพื่อดูกล่องอื่น', zh: '左右拖曳可以瀏覽其他盲盒' },
    'status.ready': { en: 'Swipe up on the chest, or tap below to open it.', ko: '상자를 위로 밀거나 아래 버튼을 눌러 여세요.', th: 'ปัดหีบขึ้น หรือแตะปุ่มด้านล่างเพื่อเปิด', zh: '在寶箱上向上滑動，或點下方按鈕開啟。' },
    'status.opening': { en: 'Your surprise is coming…', ko: '곧 서프라이즈가 공개됩니다…', th: 'เซอร์ไพรส์กำลังจะเผยแล้ว…', zh: '驚喜即將揭曉…' },
    'reveal.next': { en: 'Next treasure', ko: '다음 보물', th: 'สมบัติชิ้นถัดไป', zh: '下一件寶物' },
    'reveal.title': { en: 'Box opened!', ko: '박스 오픈!', th: 'เปิดกล่องแล้ว!', zh: '盲盒打開了！' },
    'rarity.legendary': { en: 'Secret', ko: '시크릿', th: 'ซีเคร็ต', zh: '隱藏款' },
    'toast.noChances': { en: 'No boxes left', ko: '남은 박스가 없습니다', th: 'ไม่มีกล่องเหลือแล้ว', zh: '已無寶箱' },
    'records.empty': { en: 'No boxes opened yet. Give it a try!', ko: '아직 기록이 없습니다. 박스를 열어 보세요!', th: 'ยังไม่มีประวัติ ลองเปิดกล่องดูสิ!', zh: '還沒有紀錄，開一盒試試手氣。' },
    'share.text': { en: 'Pick a blind box and reveal your surprise!', ko: '랜덤박스를 골라 서프라이즈를 확인하세요!', th: 'เลือกกล่องสุ่มแล้วเปิดดูเซอร์ไพรส์กันเลย!', zh: '來拆盲盒揭開驚喜！' }
  },

  /* mock 假資料（後台沒提供 EVENT_CONTENT 時使用）。文字欄位皆為 { en, ko, th, zh }，ko/th 留空時前台顯示 en。 */
  defaultContent: {
    updatedAt: 'mock-2026-11-18',
    period: '2026/11/18 – 2026/12/31',
    freeOpens: 20,
    perOpen: 1,
    prizes: [
      { name: { en: '50 Points', ko: '50 포인트', th: '50 คะแนน', zh: '積分 ×50' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG011_icon-points.svg', rarity: 'common', weight: 40 },
      { name: { en: '20 Coins', ko: '코인 20개', th: '20 เหรียญ', zh: '金幣 ×20' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG009_icon-coin.svg', rarity: 'common', weight: 30 },
      { name: { en: '3 Free Spins', ko: '무료 스핀 3회', th: 'ฟรีสปิน 3 ครั้ง', zh: '免費旋轉 ×3' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG013_icon-spin.svg', rarity: 'rare', weight: 16 },
      { name: { en: '10% Deposit Bonus', ko: '충전 보너스 10%', th: 'โบนัสเติมเงิน 10%', zh: '儲值加碼 10%' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg', rarity: 'rare', weight: 8 },
      { name: { en: 'Mystery Gift', ko: '미스터리 선물', th: 'ของขวัญปริศนา', zh: '神秘禮物' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG010_icon-gift.svg', rarity: 'epic', weight: 5 },
      { name: { en: 'Cash 888', ko: '현금 888', th: 'เงินสด 888', zh: '現金 888 元' }, icon: '../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG008_icon-cash.svg', rarity: 'legendary', weight: 2 },
      { type: 'empty', name: { en: 'Try Again', ko: '다시 도전', th: 'ลองอีกครั้ง', zh: '再來一次' }, icon: '', weight: 15 }
    ],
    winners: [
      { name: 'pl***88', prize: 5 }, { name: 'ka***21', prize: 4 }, { name: 'so***07', prize: 3 },
      { name: 'ni***55', prize: 2 }, { name: 'ja***19', prize: 4 }, { name: 'ar***33', prize: 3 }
    ],
    rulesTitle: { en: 'Event Rules', ko: '이벤트 규칙', th: 'กติกากิจกรรม', zh: '活動規則' },
    rules: {
      en: [
        'You can open boxes during the event period.',
        'Prizes are credited immediately. Physical prizes are shipped separately.',
        'If a prize is out of stock, a backup prize is given instead.'
      ],
      ko: [
        '이벤트 기간 동안 박스를 열 수 있습니다.',
        '상품은 즉시 지급됩니다. 실물 상품은 별도로 배송됩니다.',
        '상품 재고가 소진된 경우 대체 상품이 지급됩니다.'
      ],
      th: [
        'สามารถเปิดกล่องได้ในระหว่างช่วงกิจกรรม',
        'รางวัลจะถูกโอนเข้าบัญชีทันที ส่วนรางวัลที่เป็นสิ่งของจะจัดส่งแยกต่างหาก',
        'หากรางวัลหมด จะมอบรางวัลสำรองแทน'
      ],
      zh: [
        '活動期間內可開啟盲盒。',
        '獎品即時發放，實體獎品另行寄送。',
        '若獎品缺貨，將改發備用獎品。'
      ]
    }
  }
};
