# 20261202_sweet_kingdom 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG003 | [sweet_kingdom_IMG003_reward-back.webp](../assets/images/reveal/sweet_kingdom_IMG003_reward-back.webp) | 揭曉卡片／稀有度圖：reward-back | 600×900 | 不透明 · webp | `images.rewardBack` |
| IMG004 | [sweet_kingdom_IMG004_reward-front.webp](../assets/images/reveal/sweet_kingdom_IMG004_reward-front.webp) | 揭曉卡片／稀有度圖：reward-front | 600×900 | 不透明 · webp | `images.rewardFrameCommon`、`images.rewardFrameRare`、`images.rewardFrameEpic`、`images.rewardFrameLegendary` |
| IMG007 | [sweet_kingdom_IMG007_footer-deco.webp](../assets/images/scene/sweet_kingdom_IMG007_footer-deco.webp) | 頁尾裝飾 | 750×160 | 保留 alpha · webp | `images.footerDeco` |
| IMG008 | [sweet_kingdom_IMG008_info-bg.webp](../assets/images/scene/sweet_kingdom_IMG008_info-bg.webp) | 規則與紀錄區底圖 | 750×750 | 保留 alpha · webp | `images.infoBg` |
| IMG009 | [sweet_kingdom_IMG009_stage-bg.webp](../assets/images/scene/sweet_kingdom_IMG009_stage-bg.webp) | 主舞台背景 | 750×1000 | 不透明 · webp | `images.stageBg` |
| IMG010 | [sweet_kingdom_IMG010_share-preview.jpg](../assets/images/share/sweet_kingdom_IMG010_share-preview.jpg) | 社群分享預覽圖 | 1200×630 | 不透明 · jpg | 共用 CSS／社群 metadata 引用 |
| IMG011 | [sweet_kingdom_IMG011_title-en.webp](../assets/images/title/sweet_kingdom_IMG011_title-en.webp) | 英文活動主標 | 690×240 | 保留 alpha · webp | `images.title.en` |
| IMG015 | [sweet_kingdom_IMG015_btn-primary.webp](../assets/images/ui/sweet_kingdom_IMG015_btn-primary.webp) | 主要操作、領獎及商城導引按鈕底圖 | 900×270 | 保留 alpha · webp | `images.btnPrimary` |
| IMG016 | [sweet_kingdom_IMG016_card-frame.webp](../assets/images/ui/sweet_kingdom_IMG016_card-frame.webp) | 資訊卡外框 | 120×120 | 保留 alpha · webp | `images.cardFrame` |
| IMG017 | [sweet_kingdom_IMG017_card-title.webp](../assets/images/ui/sweet_kingdom_IMG017_card-title.webp) | 規則／紀錄標題底圖 | 400×72 | 保留 alpha · webp | `images.cardTitle` |
| IMG018 | [sweet_kingdom_IMG018_chances-badge.webp](../assets/images/ui/sweet_kingdom_IMG018_chances-badge.webp) | 剩餘次數銘牌 | 630×210 | 保留 alpha · webp | `images.chancesBadge` |
| IMG019 | [sweet_kingdom_IMG019_folio-header.webp](../assets/images/ui/sweet_kingdom_IMG019_folio-header.webp) | 規則與紀錄冊頁標頭 | 900×300 | 不透明 · webp | `images.folioHeader` |
| IMG020 | [sweet_kingdom_IMG020_loading-emblem.webp](../assets/images/ui/sweet_kingdom_IMG020_loading-emblem.webp) | 獎品皇冠徽章 | 480×480 | 保留 alpha · webp | `defaultContent.prizes.1.icon`、`defaultContent.prizes.5.icon` |
| IMG021 | [sweet_kingdom_IMG021_panel-frame.webp](../assets/images/ui/sweet_kingdom_IMG021_panel-frame.webp) | 規則與紀錄面板外框 | 768×768 | 保留 alpha · webp | `images.panelFrame` |
| IMG022 | [sweet_kingdom_IMG022_period-badge.webp](../assets/images/ui/sweet_kingdom_IMG022_period-badge.webp) | 活動期間底牌 | 900×150 | 保留 alpha · webp | `images.periodBadge` |
| IMG023 | [sweet_kingdom_IMG023_ticker-bar.webp](../assets/images/ui/sweet_kingdom_IMG023_ticker-bar.webp) | 中獎跑馬燈底圖 | 1000×180 | 保留 alpha · webp | `images.tickerBar` |
| IMG024 | [sweet_kingdom_IMG024_tool-medallion.webp](../assets/images/ui/sweet_kingdom_IMG024_tool-medallion.webp) | 工具列金屬底框 | 160×160 | 保留 alpha · webp | `images.toolMedallion` |
| IMG025 | [sweet_kingdom_IMG025_mall-single.webp](../assets/images/mall/sweet_kingdom_IMG025_mall-single.webp) | 商城卡包商品宣傳圖：single；所有版本共用 | 768×512 | 不透明 · webp | `mallProducts.single`、`mallProducts.ten`、`mallProducts.value`、`mallProducts.vip` |
| IMG029 | [sweet_kingdom_IMG029_princess.webp](../assets/images/reveal/sweet_kingdom_IMG029_princess.webp) | Candy collection princess reward illustration; matches approved character sheet | 384×548 | 保留 alpha · webp | `images.rewardPrincess`、`defaultContent.prizes.3.icon` |
| IMG030 | [sweet_kingdom_IMG030_knight.webp](../assets/images/reveal/sweet_kingdom_IMG030_knight.webp) | Candy collection knight reward illustration; matches approved character sheet | 384×548 | 保留 alpha · webp | `images.rewardKnight`、`defaultContent.prizes.2.icon` |
| IMG031 | [sweet_kingdom_IMG031_duo.webp](../assets/images/reveal/sweet_kingdom_IMG031_duo.webp) | Candy collection duo reward illustration; matches approved character sheet | 384×548 | 保留 alpha · webp | `images.rewardDuo`、`defaultContent.prizes.4.icon` |
| IMG012 | [sweet_kingdom_IMG012_title-ko.webp](../assets/images/title/sweet_kingdom_IMG012_title-ko.webp) | ko 本地化活動主標 | 690×240 | 保留 alpha · webp | `images.title.ko` |
| IMG014 | [sweet_kingdom_IMG014_title-th.webp](../assets/images/title/sweet_kingdom_IMG014_title-th.webp) | th 本地化活動主標 | 690×240 | 保留 alpha · webp | `images.title.th` |
| IMG032 | [sweet_kingdom_IMG032_arrowPrev.webp](../assets/images/ui/sweet_kingdom_IMG032_arrowPrev.webp) | 左糖果導航箭頭 | 128×128 | 保留 alpha · webp | `images.arrowPrev` |
| IMG033 | [sweet_kingdom_IMG033_arrowNext.webp](../assets/images/ui/sweet_kingdom_IMG033_arrowNext.webp) | 右糖果導航箭頭 | 128×128 | 保留 alpha · webp | `images.arrowNext` |
| IMG005 | [sweet_kingdom_IMG005_secret-back.webp](../assets/images/reveal/sweet_kingdom_IMG005_secret-back.webp) | 隱藏金色卡背 | 600×900 | 不透明 · webp | `images.secretBack` |
| IMG035 | [sweet_kingdom_IMG035_hug-poster.webp](../assets/images/ui/sweet_kingdom_IMG035_hug-poster.webp) | 抱抱 loading 靜態與減少動態替代 | 480×480 | 保留 alpha · webp | `images.loadingEmblem` |
| IMG034 | [sweet_kingdom_IMG034_hug-loop.webp](../assets/images/ui/sweet_kingdom_IMG034_hug-loop.webp) | 公主抱騎士原生24姿勢循環 12fps/2秒 | 480×480；24 幀／?ms 無縫循環 | 保留 alpha · webp | `images.loadingAnimation` |
| IMG036 | [sweet_kingdom_IMG036_rulesCandy.webp](../assets/images/ui/sweet_kingdom_IMG036_rulesCandy.webp) | 立體草莓棒棒糖 | 128×128 | 保留 alpha · webp | `images.rulesCandy` |
| IMG037 | [sweet_kingdom_IMG037_utilityCandy.webp](../assets/images/ui/sweet_kingdom_IMG037_utilityCandy.webp) | 粉色糖果控制鍵底圖 | 128×128 | 保留 alpha · webp | `images.utilityCandy` |
| IMG038 | [sweet_kingdom_IMG038_rules-wreath.webp](../assets/images/ui/sweet_kingdom_IMG038_rules-wreath.webp) | 規則項目編號立體花圈 | 160×160 | 保留 alpha · webp | `images.rulesWreath` |
| IMG006 | [sweet_kingdom_IMG006_secret-front.webp](../assets/images/reveal/sweet_kingdom_IMG006_secret-front.webp) | 隱藏版獎卡金色皇冠正面 | 600×900 | 不透明 · webp | `images.secretFront` |
| IMG039 | [sweet_kingdom_IMG039_ui-rule-medallion.webp](../assets/images/ui/sweet_kingdom_IMG039_ui-rule-medallion.webp) | 規則編號徽章（AR-090） | 192×192 | 保留 alpha · webp | `ui.images.rule_medallion` |
| IMG040 | [sweet_kingdom_IMG040_ui-reveal-display.webp](../assets/images/ui/sweet_kingdom_IMG040_ui-reveal-display.webp) | 多包結果糖果櫥窗（AR-090） | 900×1350 | 不透明 · webp | `ui.images.reveal_display` |
| IMG041 | [sweet_kingdom_IMG041_ui-frame-common.webp](../assets/images/ui/sweet_kingdom_IMG041_ui-frame-common.webp) | 獎卡框，普通（AR-090） | 581×839 | 保留 alpha · webp | `ui.images.frame_common` |
| IMG042 | [sweet_kingdom_IMG042_ui-frame-rare.webp](../assets/images/ui/sweet_kingdom_IMG042_ui-frame-rare.webp) | 獎卡框，稀有（AR-090） | 564×881 | 保留 alpha · webp | `ui.images.frame_rare` |
| IMG043 | [sweet_kingdom_IMG043_ui-frame-epic.webp](../assets/images/ui/sweet_kingdom_IMG043_ui-frame-epic.webp) | 獎卡框，史詩（AR-090） | 556×882 | 保留 alpha · webp | `ui.images.frame_epic` |
| IMG044 | [sweet_kingdom_IMG044_ui-button-primary-pressed.webp](../assets/images/ui/sweet_kingdom_IMG044_ui-button-primary-pressed.webp) | 主鍵，按下（AR-090） | 675×203 | 保留 alpha · webp | `ui.images.button_primary_pressed` |
| IMG045 | [sweet_kingdom_IMG045_ui-button-primary-disabled.webp](../assets/images/ui/sweet_kingdom_IMG045_ui-button-primary-disabled.webp) | 主鍵，停用（AR-090） | 675×203 | 保留 alpha · webp | `ui.images.button_primary_disabled` |
| IMG046 | [sweet_kingdom_IMG046_next-arrow-left-pressed.webp](../assets/images/ui/sweet_kingdom_IMG046_next-arrow-left-pressed.webp) | 左箭頭，按下（AR-090 補狀態） | 112×112 | 保留 alpha · webp | `ui.next.images.arrow_left_pressed` |
| IMG047 | [sweet_kingdom_IMG047_next-arrow-right-pressed.webp](../assets/images/ui/sweet_kingdom_IMG047_next-arrow-right-pressed.webp) | 右箭頭，按下（AR-090 補狀態） | 112×112 | 保留 alpha · webp | `ui.next.images.arrow_right_pressed` |
| IMG048 | [sweet_kingdom_IMG048_next-utility-pressed.webp](../assets/images/ui/sweet_kingdom_IMG048_next-utility-pressed.webp) | 工具鍵，按下（AR-090 補狀態） | 112×112 | 保留 alpha · webp | `ui.next.images.utility_pressed` |
| IMG049 | [sweet_kingdom_IMG049_cover-scene.webp](../assets/images/share/sweet_kingdom_IMG049_cover-scene.webp) | CMS 活動卡無字場景，左側疊加各語系標題 | 1024×504 | 不透明 · webp | `coverScene` |
| IMG050 | [sweet_kingdom_IMG050_title-zh.webp](../assets/images/title/sweet_kingdom_IMG050_title-zh.webp) | 繁體中文活動字標 | 1024×364 | 保留 alpha · webp | `images.title.zh` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| BGM001 | [sweet_kingdom_BGM001_bgm.mp3](../assets/music/sweet_kingdom_BGM001_bgm.mp3) | User audio: bgm | 33.488 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.bgm` |

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [sweet_kingdom_SFX001_click.mp3](../assets/sounds/sweet_kingdom_SFX001_click.mp3) | User audio: click, count | 0.5 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.count`、`sounds.click` |
| SFX002 | [sweet_kingdom_SFX002_move.mp3](../assets/sounds/sweet_kingdom_SFX002_move.mp3) | User audio: move, hover | 0.813 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.hover`、`sounds.move` |
| SFX003 | [sweet_kingdom_SFX003_select.mp3](../assets/sounds/sweet_kingdom_SFX003_select.mp3) | User audio: select | 1.562 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.select` |
| SFX005 | [sweet_kingdom_SFX005_flip.mp3](../assets/sounds/sweet_kingdom_SFX005_flip.mp3) | User audio: flip | 0.977 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.flip` |
| SFX006 | [sweet_kingdom_SFX006_reveal-common.mp3](../assets/sounds/sweet_kingdom_SFX006_reveal-common.mp3) | User audio: reveal-common, reveal-rare | 0.977 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.reveal-common`、`sounds.reveal-rare` |
| SFX007 | [sweet_kingdom_SFX007_reveal-epic.mp3](../assets/sounds/sweet_kingdom_SFX007_reveal-epic.mp3) | User audio: reveal-epic, reveal-legendary, secret | 2.042 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.secret`、`sounds.reveal-epic`、`sounds.reveal-legendary` |
| SFX008 | [sweet_kingdom_SFX008_reward.mp3](../assets/sounds/sweet_kingdom_SFX008_reward.mp3) | User audio: reward | 8 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.reward` |
| SFX009 | [sweet_kingdom_SFX009_collect.mp3](../assets/sounds/sweet_kingdom_SFX009_collect.mp3) | User audio: collect | 0.813 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.collect` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VFX001 | [sweet_kingdom_VFX001_atmosphere.webp](../assets/effects/sweet_kingdom_VFX001_atmosphere.webp) | 環境粒子／沙霧貼圖 | 640×454 | 保留 alpha · webp | `images.atmosphereSprite` |
| VFX002 | [sweet_kingdom_VFX002_magic-circle.webp](../assets/effects/sweet_kingdom_VFX002_magic-circle.webp) | 宇宙魔法陣 | 640×640 | 保留 alpha · webp | `images.magicCircle` |
| VFX003 | [sweet_kingdom_VFX003_reveal-aura.webp](../assets/effects/sweet_kingdom_VFX003_reveal-aura.webp) | 揭曉光暈 | 900×900 | 保留 alpha · webp | `images.revealRays`、`assetSpecs.revealRays` |
| VFX004 | [sweet_kingdom_VFX004_star-glint.webp](../assets/effects/sweet_kingdom_VFX004_star-glint.webp) | 星光閃耀粒子 | 192×192 | 保留 alpha · webp | `images.starSprite`、`defaultContent.prizes.0.icon` |

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [sweet_kingdom_3D001_pack-back.webp](../assets/3d/textures/sweet_kingdom_3D001_pack-back.webp) | 同色pink卡包背面 | 512×768 | 不透明 · webp | `images.packBack.0` |
| 3D002 | [sweet_kingdom_3D002_pack-contents.webp](../assets/3d/textures/sweet_kingdom_3D002_pack-contents.webp) | 3D 卡包貼圖：pack-contents | 256×384 | 不透明 · webp | `images.packContents` |
| 3D004 | [sweet_kingdom_3D004_pack-front-1.webp](../assets/3d/textures/sweet_kingdom_3D004_pack-front-1.webp) | 3D 卡包貼圖：pack-front-1 | 512×768 | 不透明 · webp | `images.packFront.0` |
| 3D005 | [sweet_kingdom_3D005_pack-front-2.webp](../assets/3d/textures/sweet_kingdom_3D005_pack-front-2.webp) | 3D 卡包貼圖：pack-front-2 | 512×768 | 不透明 · webp | `images.packFront.1` |
| 3D006 | [sweet_kingdom_3D006_pack-front-3.webp](../assets/3d/textures/sweet_kingdom_3D006_pack-front-3.webp) | 純紫色雙人卡包正面 | 512×768 | 不透明 · webp | `images.packFront.2` |
| 3D007 | [sweet_kingdom_3D007_pack-side.webp](../assets/3d/textures/sweet_kingdom_3D007_pack-side.webp) | 同色pink卡包側面 | 128×512 | 不透明 · webp | `images.packSide.0` |
| 3D009 | [sweet_kingdom_3D009_secret-side.webp](../assets/3d/textures/sweet_kingdom_3D009_secret-side.webp) | 同色gold卡包側面 | 128×512 | 不透明 · webp | `images.secretSide` |
| 3D003 | [sweet_kingdom_3D003_crimp-pink.webp](../assets/3d/textures/sweet_kingdom_3D003_crimp-pink.webp) | pink foil upper and lower heat-sealed crimp; matched to same pack-front index | 512×64 | 不透明 · webp | `images.packCrimp.0` |
| 3D010 | [sweet_kingdom_3D010_crimp-cyan.webp](../assets/3d/textures/sweet_kingdom_3D010_crimp-cyan.webp) | cyan foil upper and lower heat-sealed crimp; matched to same pack-front index | 512×64 | 不透明 · webp | `images.packCrimp.1` |
| 3D011 | [sweet_kingdom_3D011_crimp-gold.webp](../assets/3d/textures/sweet_kingdom_3D011_crimp-gold.webp) | 隱藏金色卡包專用上下封邊 | 512×64 | 不透明 · webp | `images.secretCrimp` |
| 3D013 | [sweet_kingdom_3D013_back-cyan.webp](../assets/3d/textures/sweet_kingdom_3D013_back-cyan.webp) | 同色cyan卡包背面 | 512×768 | 不透明 · webp | `images.packBack.1` |
| 3D015 | [sweet_kingdom_3D015_side-cyan.webp](../assets/3d/textures/sweet_kingdom_3D015_side-cyan.webp) | 同色cyan卡包側面 | 128×512 | 不透明 · webp | `images.packSide.1` |
| 3D014 | [sweet_kingdom_3D014_back-purple.webp](../assets/3d/textures/sweet_kingdom_3D014_back-purple.webp) | 同色purple卡包背面 | 512×768 | 不透明 · webp | `images.packBack.2` |
| 3D016 | [sweet_kingdom_3D016_side-purple.webp](../assets/3d/textures/sweet_kingdom_3D016_side-purple.webp) | 同色purple卡包側面 | 128×512 | 不透明 · webp | `images.packSide.2` |
| 3D017 | [sweet_kingdom_3D017_back-gold.webp](../assets/3d/textures/sweet_kingdom_3D017_back-gold.webp) | 同色gold卡包背面 | 512×768 | 不透明 · webp | `images.secretPackBack` |
| 3D008 | [sweet_kingdom_3D008_secret-gold.webp](../assets/3d/textures/sweet_kingdom_3D008_secret-gold.webp) | 隱藏金色卡包正面 | 512×768 | 不透明 · webp | `images.secretPack` |
| 3D012 | [sweet_kingdom_3D012_crimp-purple.webp](../assets/3d/textures/sweet_kingdom_3D012_crimp-purple.webp) | 純紫色卡包封邊 | 512×64 | 不透明 · webp | `images.packCrimp.2` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE001 | [../shared/unbox-3d/js/scene.js](../../shared/unbox-3d/js/scene.js) | 3D 卡包／寶箱即時幾何、UV、開啟與拖曳動態 |
| CODE002 | [../shared/unbox-3d/js/atmosphere.js](../../shared/unbox-3d/js/atmosphere.js) | Canvas 星光／風沙／花瓣環境特效 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/sweet_kingdom_SRC001_art](../source/images/sweet_kingdom_SRC001_art) | Approved references and native image-generation masters; alpha and resolution retained. | 5 |
| 背景音樂 | [source/music/sweet_kingdom_SRC002_user-audio](../source/music/sweet_kingdom_SRC002_user-audio) | User-supplied Google Drive SFX folder, original WAV files preserved | 3 |
| 音效 | [source/sounds/sweet_kingdom_SRC002_user-audio](../source/sounds/sweet_kingdom_SRC002_user-audio) | User-supplied Google Drive SFX folder, original WAV files preserved | 21 |
| 圖片 | [source/images/sweet_kingdom_SRC003_locked-art](../source/images/sweet_kingdom_SRC003_locked-art) | Native masters exported against SPEC_LOCK.json; no native detail enlargement. | 7 |
| 3D 物件與貼圖 | [source/3d/sweet_kingdom_SRC003_locked-art](../source/3d/sweet_kingdom_SRC003_locked-art) | Native masters exported against SPEC_LOCK.json; no native detail enlargement. | 4 |
| 視覺特效 | [source/effects/sweet_kingdom_SRC003_locked-art](../source/effects/sweet_kingdom_SRC003_locked-art) | Native masters exported against SPEC_LOCK.json; no native detail enlargement. | 1 |
| 圖片 | [source/images/sweet_kingdom_SRC004_localized-motion](../source/images/sweet_kingdom_SRC004_localized-motion) | Native localized logos, arrows, same-color foil and 24 direct hug poses; PNG frames timing authority. | 42 |
| 圖片 | [source/images/sweet_kingdom_SRC005_cover-scene.png](../source/images/sweet_kingdom_SRC005_cover-scene.png) | CMS 活動卡無字場景，左側疊加各語系標題 原稿 | 1 |
| 圖片 | [source/images/sweet_kingdom_SRC006_title-zh.png](../source/images/sweet_kingdom_SRC006_title-zh.png) | 繁體中文活動字標 原稿 | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
| `images.btnArrow` | `../shared/assets/images/shared_IMG001_arrow-frame.webp` |
| `images.soundOn` | `../shared/assets/images/shared_IMG004_icon-sound-on.webp` |
| `images.soundOff` | `../shared/assets/images/shared_IMG003_icon-sound-off.webp` |
| `images.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |
| `images.rotateHint` | `../20261118_card_pack/assets/images/icons/card_pack_IMG001_icon-rotate.svg` |
| `images.tapHint` | `../20261118_card_pack/assets/images/icons/card_pack_IMG002_icon-tap.svg` |
| `sounds.tear` | `../20261118_card_pack/assets/sounds/card_pack_SFX012_tear.wav` |
| `assetSpecs.btnArrow` | `../shared/assets/images/shared_IMG001_arrow-frame.webp` |
| `assetSpecs.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |
