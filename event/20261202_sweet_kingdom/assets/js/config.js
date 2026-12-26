/* Theme artwork, content slots and mock data. Backend contract is unchanged. */
window.EVENT_CONFIG = {
  "type": "card-pack",
  "storageKey": "event_20261202_sweet_kingdom",
  "openMs": 1700,
  "requireArtworkReady": true,
  "loadingTimeoutMs": 45000,
  "tearSpeed": {
    "fastMs": 900,
    "slowMs": 2600,
    "fastVelocity": 1,
    "slowVelocity": 0.12
  },
  "perOpenLimits": {
    "min": 1,
    "max": 1
  },
  "mockResetOpens": 20,
  "material": {
    "metalness": 0.2,
    "roughness": 0.35
  },
  "sceneScale": 1.5,
  "skin": "default",
  "skins": {},
  "retryEmpty": {
    "en": "Try Again",
    "ko": "다시 도전",
    "th": "ลองอีกครั้ง",
    "zh": "再玩一次"
  },
  "carouselCameraY": 3.05,
  "secretEvery": 100,
  "secretFixed": true,
  "tearSoundMs": 0,
  "mallProducts": {
    "single": "assets/images/mall/sweet_kingdom_IMG025_mall-single.webp?v=20261202-qa1",
    "ten": "assets/images/mall/sweet_kingdom_IMG025_mall-single.webp?v=20261202-qa1",
    "value": "assets/images/mall/sweet_kingdom_IMG025_mall-single.webp?v=20261202-qa1",
    "vip": "assets/images/mall/sweet_kingdom_IMG025_mall-single.webp?v=20261202-qa1"
  },
  "foil": "candy",
  /* GUI 元件（assets/js/ui.js 套用；網址 ?ui=old 看回舊版） */
  ui: {
    /* 補狀態（網址 ?ui=next 預覽） */
    next: {
      css: 'assets/css/ui-next.css?v=ar090c',
      images: {
        arrow_left_pressed: 'assets/images/ui/sweet_kingdom_IMG046_next-arrow-left-pressed.webp?v=ar090c',
        arrow_right_pressed: 'assets/images/ui/sweet_kingdom_IMG047_next-arrow-right-pressed.webp?v=ar090c',
        utility_pressed: 'assets/images/ui/sweet_kingdom_IMG048_next-utility-pressed.webp?v=ar090c'
      }
    },
    css: 'assets/css/ui-candy.css?v=ar090b',
    images: {
      rule_medallion: 'assets/images/ui/sweet_kingdom_IMG039_ui-rule-medallion.webp?v=ar090b',
      reveal_display: 'assets/images/ui/sweet_kingdom_IMG040_ui-reveal-display.webp?v=ar090b',
      frame_common: 'assets/images/ui/sweet_kingdom_IMG041_ui-frame-common.webp?v=ar090b',
      frame_rare: 'assets/images/ui/sweet_kingdom_IMG042_ui-frame-rare.webp?v=ar090b',
      frame_epic: 'assets/images/ui/sweet_kingdom_IMG043_ui-frame-epic.webp?v=ar090b',
      button_primary_pressed: 'assets/images/ui/sweet_kingdom_IMG044_ui-button-primary-pressed.webp?v=ar090b',
      button_primary_disabled: 'assets/images/ui/sweet_kingdom_IMG045_ui-button-primary-disabled.webp?v=ar090b'
    }
  },
  "images": {
    "secretPack": "assets/3d/textures/sweet_kingdom_3D008_secret-gold.webp?v=20261202-hug12-spacing",
    "secretSide": "assets/3d/textures/sweet_kingdom_3D009_secret-side.webp?v=20261202-hug12-spacing",
    "secretBack": "assets/images/reveal/sweet_kingdom_IMG005_secret-back.webp?v=crownback1",
    "secretFront": "assets/images/reveal/sweet_kingdom_IMG006_secret-front.webp",
    "magicCircle": "assets/effects/sweet_kingdom_VFX002_magic-circle.webp?v=20261202-hug12-spacing",
    "loadingEmblem": "assets/images/ui/sweet_kingdom_IMG035_hug-poster.webp?v=20261202-hug12-spacing",
    "panelFrame": "assets/images/ui/sweet_kingdom_IMG021_panel-frame.webp?v=20261202-hug12-spacing",
    "starSprite": "assets/effects/sweet_kingdom_VFX004_star-glint.webp?v=20261202-hug12-spacing",
    "packContents": "assets/3d/textures/sweet_kingdom_3D002_pack-contents.webp?v=20261202-hug12-spacing",
    "toolMedallion": "assets/images/ui/sweet_kingdom_IMG024_tool-medallion.webp?v=20261202-hug12-spacing",
    "atmosphereSprite": "assets/effects/sweet_kingdom_VFX001_atmosphere.webp?v=20261202-hug12-spacing",
    "folioHeader": "assets/images/ui/sweet_kingdom_IMG019_folio-header.webp?v=20261202-hug12-spacing",
    "stageBg": "assets/images/scene/sweet_kingdom_IMG009_stage-bg.webp?v=20261202-hug12-spacing",
    "infoBg": "assets/images/scene/sweet_kingdom_IMG008_info-bg.webp?v=20261202-hug12-spacing",
    "title": {
      "en": "assets/images/title/sweet_kingdom_IMG011_title-en.webp?v=20261202-hug12-spacing",
      "ko": "assets/images/title/sweet_kingdom_IMG012_title-ko.webp?v=20261202-hug12-spacing",
      "th": "assets/images/title/sweet_kingdom_IMG014_title-th.webp?v=20261202-hug12-spacing",
      "zh": "assets/images/title/sweet_kingdom_IMG011_title-en.webp?v=20261202-hug12-spacing"
    },
    "periodBadge": "assets/images/ui/sweet_kingdom_IMG022_period-badge.webp?v=20261202-hug12-spacing",
    "chancesBadge": "assets/images/ui/sweet_kingdom_IMG018_chances-badge.webp?v=20261202-hug12-spacing",
    "btnPrimary": "assets/images/ui/sweet_kingdom_IMG015_btn-primary.webp?v=20261202-hug12-spacing",
    "btnArrow": "../shared/assets/images/shared_IMG001_arrow-frame.webp",
    "tickerBar": "assets/images/ui/sweet_kingdom_IMG023_ticker-bar.webp?v=20261202-hug12-spacing",
    "cardFrame": "assets/images/ui/sweet_kingdom_IMG016_card-frame.webp?v=20261202-hug12-spacing",
    "cardTitle": "assets/images/ui/sweet_kingdom_IMG017_card-title.webp?v=20261202-hug12-spacing",
    "footerDeco": "assets/images/scene/sweet_kingdom_IMG007_footer-deco.webp?v=20261202-hug12-spacing",
    "soundOn": "../shared/assets/images/shared_IMG004_icon-sound-on.webp",
    "soundOff": "../shared/assets/images/shared_IMG003_icon-sound-off.webp",
    "share": "../shared/assets/images/shared_IMG002_icon-share.webp",
    "rotateHint": "../20261118_card_pack/assets/images/icons/card_pack_IMG001_icon-rotate.svg",
    "tapHint": "../20261118_card_pack/assets/images/icons/card_pack_IMG002_icon-tap.svg",
    "packFront": [
      "assets/3d/textures/sweet_kingdom_3D004_pack-front-1.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D005_pack-front-2.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D006_pack-front-3.webp?v=20261202-hug12-spacing"
    ],
    "packSide": [
      "assets/3d/textures/sweet_kingdom_3D007_pack-side.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D015_side-cyan.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D016_side-purple.webp?v=20261202-hug12-spacing"
    ],
    "packBack": [
      "assets/3d/textures/sweet_kingdom_3D001_pack-back.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D013_back-cyan.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D014_back-purple.webp?v=20261202-hug12-spacing"
    ],
    "packCrimp": [
      "assets/3d/textures/sweet_kingdom_3D003_crimp-pink.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D010_crimp-cyan.webp?v=20261202-hug12-spacing",
      "assets/3d/textures/sweet_kingdom_3D012_crimp-purple.webp?v=20261202-hug12-spacing"
    ],
    "revealRays": "assets/effects/sweet_kingdom_VFX003_reveal-aura.webp?v=20261202-hug12-spacing",
    "rewardBack": "assets/images/reveal/sweet_kingdom_IMG003_reward-back.webp?v=20261202-hug12-spacing",
    "rewardFrameCommon": "assets/images/reveal/sweet_kingdom_IMG004_reward-front.webp?v=20261202-hug12-spacing",
    "rewardFrameRare": "assets/images/reveal/sweet_kingdom_IMG004_reward-front.webp?v=20261202-hug12-spacing",
    "rewardFrameEpic": "assets/images/reveal/sweet_kingdom_IMG004_reward-front.webp?v=20261202-hug12-spacing",
    "rewardFrameLegendary": "assets/images/reveal/sweet_kingdom_IMG004_reward-front.webp?v=20261202-hug12-spacing",
    "rewardPrincess": "assets/images/reveal/sweet_kingdom_IMG029_princess.webp?v=reward-crop2",
    "rewardKnight": "assets/images/reveal/sweet_kingdom_IMG030_knight.webp?v=reward-crop2",
    "rewardDuo": "assets/images/reveal/sweet_kingdom_IMG031_duo.webp?v=reward-crop2",
    "arrowPrev": "assets/images/ui/sweet_kingdom_IMG032_arrowPrev.webp?v=20261202-hug12-spacing",
    "arrowNext": "assets/images/ui/sweet_kingdom_IMG033_arrowNext.webp?v=20261202-hug12-spacing",
    "secretPackBack": "assets/3d/textures/sweet_kingdom_3D017_back-gold.webp?v=20261202-hug12-spacing",
    "loadingAnimation": "assets/images/ui/sweet_kingdom_IMG034_hug-loop.webp?v=stable2",
    "secretCrimp": "assets/3d/textures/sweet_kingdom_3D011_crimp-gold.webp?v=20261202-hug12-spacing",
    "rulesWreath": "assets/images/ui/sweet_kingdom_IMG038_rules-wreath.webp",
    "rulesCandy": "assets/images/ui/sweet_kingdom_IMG036_rulesCandy.webp",
    "utilityCandy": "assets/images/ui/sweet_kingdom_IMG037_utilityCandy.webp"
  },
  "loadingImages": [
    "magicCircle",
    "loadingEmblem",
    "toolMedallion",
    "atmosphereSprite",
    "stageBg",
    "title",
    "periodBadge",
    "chancesBadge",
    "tapHint",
    "btnPrimary",
    "btnArrow",
    "tickerBar",
    "share",
    "soundOn",
    "arrowPrev",
    "arrowNext"
  ],
  "soundLevels": {
    "hover": 0.7,
    "bgm": 0.22,
    "bgmDuck": 0.06,
    "bgmOpening": 0,
    "empty": 0.85,
    "click": 0.6,
    "move": 0.45,
    "select": 0.8,
    "tear": 1,
    "flip": 0.9,
    "reveal": 1.2,
    "reveal-common": 0.8,
    "reveal-rare": 0.8,
    "reveal-epic": 0.8,
    "reveal-legendary": 0.8,
    "reward": 1,
    "collect": 1,
    "error": 0.8
  },
  "sounds": {
    "count": "assets/sounds/sweet_kingdom_SFX001_click.mp3",
    "empty": "",
    "hover": "assets/sounds/sweet_kingdom_SFX002_move.mp3",
    "secret": "assets/sounds/sweet_kingdom_SFX007_reveal-epic.mp3",
    "click": "assets/sounds/sweet_kingdom_SFX001_click.mp3",
    "move": "assets/sounds/sweet_kingdom_SFX002_move.mp3",
    "tear": "../20261118_card_pack/assets/sounds/card_pack_SFX012_tear.wav",
    "flip": "assets/sounds/sweet_kingdom_SFX005_flip.mp3",
    "reveal": "",
    "reward": "assets/sounds/sweet_kingdom_SFX008_reward.mp3",
    "bgm": "assets/music/sweet_kingdom_BGM001_bgm.mp3",
    "select": "assets/sounds/sweet_kingdom_SFX003_select.mp3",
    "reveal-common": "assets/sounds/sweet_kingdom_SFX006_reveal-common.mp3",
    "reveal-rare": "assets/sounds/sweet_kingdom_SFX006_reveal-common.mp3",
    "reveal-epic": "assets/sounds/sweet_kingdom_SFX007_reveal-epic.mp3",
    "reveal-legendary": "assets/sounds/sweet_kingdom_SFX007_reveal-epic.mp3",
    "collect": "assets/sounds/sweet_kingdom_SFX009_collect.mp3",
    "error": ""
  },
  "assetSpecs": {
    "secretPack": "secret-pack · 512×768",
    "secretSide": "secret-side · 128×512",
    "secretBack": "secret-back · 600×900",
    "secretFront": "secret-front · 600×900",
    "magicCircle": "magic-circle · 640×640",
    "packSide": "pack-side · 128×512",
    "loadingEmblem": "loading-emblem · 480×480",
    "panelFrame": "panel-frame · 768×768",
    "starSprite": "star-glint · 192×192",
    "packContents": "pack-contents · 256×384",
    "toolMedallion": "tool-medallion · 160×160",
    "atmosphereSprite": "atmosphere · 640×454",
    "folioHeader": "folio-header · 900×300",
    "stageBg": "stage-bg · 750×1000",
    "infoBg": "info-bg · 750×750 tile",
    "title": "title-{locale} · 690×240",
    "periodBadge": "period-badge · 900×150",
    "chancesBadge": "chances-badge · 630×210",
    "btnPrimary": "btn-primary · 900×270",
    "btnArrow": "../shared/assets/images/shared_IMG001_arrow-frame.webp",
    "tickerBar": "ticker-bar · 1000×180",
    "cardFrame": "card-frame · 120×120 (9-slice 40)",
    "cardTitle": "card-title · 400×72",
    "footerDeco": "footer-deco · 750×160",
    "sound": "icon-sound-on/off · 64×64",
    "share": "../shared/assets/images/shared_IMG002_icon-share.webp",
    "rotateHint": "icon-rotate · 160×160",
    "tapHint": "icon-tap · 160×160",
    "packFront": "pack-front-1~3 · 512×768",
    "packBack": "pack-back · 512×768",
    "packCrimp": "pack-crimp · 512×64",
    "revealRays": "assets/effects/sweet_kingdom_VFX003_reveal-aura.webp?v=20261202-qa1",
    "rewardBack": "reward-back · 600×900",
    "rewardFrame": "reward-frame-{common,rare,epic,legendary} · 600×900",
    "sharePreview": "share-preview.jpg · 1200×630 (og:image)"
  },
  "strings": {
    "edition.secret": {
      "en": "Secret Edition",
      "ko": "시크릿 에디션",
      "th": "รุ่นลับ",
      "zh": "隱藏珍藏版"
    },
    "edition.discovered": {
      "en": "A secret edition awaits",
      "ko": "시크릿 에디션이 나타났어요",
      "th": "รุ่นลับปรากฏแล้ว",
      "zh": "隱藏珍藏版現身"
    },
    "status.focusing": {
      "en": "Preparing your chosen pack…",
      "ko": "선택한 팩을 준비하는 중…",
      "th": "กำลังเตรียมซองที่เลือก…",
      "zh": "正在準備選定的卡包…"
    },
    "loading.failed": {
      "en": "Artwork could not load. Please retry.",
      "ko": "이미지를 불러오지 못했어요. 다시 시도해 주세요.",
      "th": "โหลดภาพไม่สำเร็จ โปรดลองอีกครั้ง",
      "zh": "素材載入失敗，請重試。"
    },
    "loading.retry": {
      "en": "Retry loading",
      "ko": "다시 불러오기",
      "th": "ลองโหลดอีกครั้ง",
      "zh": "重新載入"
    },
    "loading.scene": {
      "en": "Opening the candy kingdom",
      "ko": "달콤한 왕국을 여는 중",
      "th": "กำลังเปิดอาณาจักรลูกกวาด",
      "zh": "正在開啟糖果王國"
    },
    "title.alt": {
      "en": "Sweet Kingdom Drop — Rainbow Festival",
      "ko": "스위트 킹덤 드롭 — 레인보우 페스티벌",
      "th": "สวีตคิงดอมดรอป — เทศกาลสายรุ้ง",
      "zh": "糖果王國・彩虹慶典"
    },
    "scene.aria": {
      "en": "Card packs. Drag to rotate.",
      "ko": "카드팩. 드래그해서 돌려 보세요.",
      "th": "ซองการ์ด ลากเพื่อหมุน",
      "zh": "可拖曳旋轉的 3D 選擇區"
    },
    "pick.label": {
      "en": "Pack {n}",
      "ko": "팩 {n}",
      "th": "ซอง {n}",
      "zh": "卡包 {n}"
    },
    "chances.before": {
      "en": "Packs left",
      "ko": "남은 카드팩",
      "th": "ซองคงเหลือ",
      "zh": "剩餘卡包"
    },
    "chances.after": {
      "en": "",
      "ko": "개",
      "th": "ซอง",
      "zh": "包"
    },
    "action.choose": {
      "en": "Choose this pack",
      "ko": "이 카드팩 선택",
      "th": "เลือกซองนี้",
      "zh": "選擇這包卡片"
    },
    "action.open": {
      "en": "Tear it open",
      "ko": "카드팩 뜯기",
      "th": "ฉีกซอง",
      "zh": "撕開卡包"
    },
    "batch.openCount": {
      "en": "Open {n} packs",
      "ko": "카드팩 {n}개 열기",
      "th": "เปิด {n} ซอง",
      "zh": "一次開 {n} 包"
    },
    "batch.openAll": {
      "en": "Open all ({n})",
      "ko": "모두 열기 ({n})",
      "th": "เปิดทั้งหมด ({n})",
      "zh": "一次全抽（{n}）"
    },
    "hint.pick": {
      "en": "Tap any pack to choose it",
      "ko": "카드팩을 눌러 선택하세요",
      "th": "แตะซองไหนก็ได้เพื่อเลือก",
      "zh": "點選任意一包卡包"
    },
    "status.select": {
      "en": "Drag left or right to browse the other packs.",
      "ko": "좌우로 드래그해서 다른 카드팩도 둘러보세요.",
      "th": "ลากซ้ายขวาเพื่อดูซองอื่น",
      "zh": "左右拖曳可以瀏覽其他卡包"
    },
    "status.ready": {
      "en": "Drag the pack to rotate. Swipe across the top seal to tear it open.",
      "ko": "팩을 드래그하여 돌려 보세요. 위쪽 봉인을 좌우로 밀면 뜯을 수 있어요.",
      "th": "ลากซองเพื่อหมุนดู ปัดผ่านรอยปิดผนึกด้านบนเพื่อฉีกซอง",
      "zh": "拖曳卡包可旋轉查看，沿頂部封條左右滑動即可撕開。"
    },
    "status.opening": {
      "en": "Seal torn. Let's see what you got…",
      "ko": "봉인을 뜯었습니다. 무엇이 나왔을까요…",
      "th": "ฉีกซองแล้ว มาดูกันว่าได้อะไร…",
      "zh": "封條已撕開，看看你的收藏…"
    },
    "reveal.title": {
      "en": "Pack opened!",
      "ko": "카드팩 오픈!",
      "th": "เปิดซองแล้ว!",
      "zh": "卡包打開了！"
    },
    "toast.noChances": {
      "en": "No packs left",
      "ko": "남은 카드팩이 없습니다",
      "th": "ไม่มีซองเหลือแล้ว",
      "zh": "已無卡包"
    },
    "records.empty": {
      "en": "No packs opened yet. Give it a try!",
      "ko": "아직 기록이 없습니다. 카드팩을 열어 보세요!",
      "th": "ยังไม่มีประวัติ ลองเปิดซองดูสิ!",
      "zh": "還沒有紀錄，拆一包試試手氣。"
    },
    "share.text": {
      "en": "Join the Rainbow Festival in Sweet Kingdom Drop!",
      "ko": "스위트 킹덤 드롭의 레인보우 페스티벌에 참여하세요!",
      "th": "ร่วมเทศกาลสายรุ้งในสวีตคิงดอมดรอป!",
      "zh": "一起參加糖果王國彩虹慶典！"
    }
  },
  "defaultContent": {
    "updatedAt": "mock-2026-12-02",
    "period": "2026/12/02 – 2026/12/31",
    "freeOpens": 20,
    "perOpen": 1,
    "prizes": [
      {
        "name": {
          "en": "Sugar Star",
          "ko": "슈가 스타",
          "th": "ดาวน้ำตาล",
          "zh": "糖果星星"
        },
        "icon": "assets/effects/sweet_kingdom_VFX004_star-glint.webp?v=20261202-qa1",
        "rarity": "common",
        "weight": 40
      },
      {
        "name": {
          "en": "Candy Crown",
          "ko": "캔디 왕관",
          "th": "มงกุฎลูกกวาด",
          "zh": "糖果皇冠"
        },
        "icon": "assets/images/ui/sweet_kingdom_IMG020_loading-emblem.webp?v=20261202-qa1",
        "rarity": "common",
        "weight": 30
      },
      {
        "name": {
          "en": "Rainbow Knight",
          "ko": "레인보우 기사",
          "th": "อัศวินสายรุ้ง",
          "zh": "彩虹騎士"
        },
        "icon": "assets/images/reveal/sweet_kingdom_IMG030_knight.webp?v=reward-crop2",
        "rarity": "rare",
        "weight": 16
      },
      {
        "name": {
          "en": "Sweet Princess",
          "ko": "스위트 공주",
          "th": "เจ้าหญิงแสนหวาน",
          "zh": "甜心公主"
        },
        "icon": "assets/images/reveal/sweet_kingdom_IMG029_princess.webp?v=reward-crop2",
        "rarity": "rare",
        "weight": 8
      },
      {
        "name": {
          "en": "Royal Party",
          "ko": "로열 파티",
          "th": "ปาร์ตี้ราชวงศ์",
          "zh": "皇家派對"
        },
        "icon": "assets/images/reveal/sweet_kingdom_IMG031_duo.webp?v=reward-crop2",
        "rarity": "epic",
        "weight": 5
      },
      {
        "name": {
          "en": "Rainbow Crown",
          "ko": "레인보우 왕관",
          "th": "มงกุฎสายรุ้ง",
          "zh": "彩虹皇冠"
        },
        "icon": "assets/images/ui/sweet_kingdom_IMG020_loading-emblem.webp?v=20261202-qa1",
        "rarity": "legendary",
        "weight": 1
      },
      {
        "type": "empty",
        "name": {
          "en": "Better luck next time",
          "ko": "다음 기회에 도전하세요",
          "th": "ลองใหม่ครั้งหน้า",
          "zh": "再接再厲"
        },
        "icon": "",
        "weight": 15
      }
    ],
    "winners": [],
    "rulesTitle": {
      "en": "Event Rules",
      "ko": "이벤트 규칙",
      "th": "กติกากิจกรรม",
      "zh": "活動規則"
    },
    "rules": {
      "en": [
        "You can open card packs during the event period.",
        "Prizes are credited immediately. Physical prizes are shipped separately.",
        "If a prize is out of stock, a backup prize is given instead."
      ],
      "ko": [
        "이벤트 기간 동안 카드팩을 열 수 있습니다.",
        "상품은 즉시 지급됩니다. 실물 상품은 별도로 배송됩니다.",
        "상품 재고가 소진된 경우 대체 상품이 지급됩니다."
      ],
      "th": [
        "สามารถเปิดแพ็กการ์ดได้ในระหว่างช่วงกิจกรรม",
        "รางวัลจะถูกโอนเข้าบัญชีทันที ส่วนรางวัลที่เป็นสิ่งของจะจัดส่งแยกต่างหาก",
        "หากรางวัลหมด จะมอบรางวัลสำรองแทน"
      ],
      "zh": [
        "活動期間內可開啟卡包。",
        "獎品即時發放，實體獎品另行寄送。",
        "若獎品缺貨，將改發備用獎品。"
      ]
    }
  },
  "shopUrl": ""
};
