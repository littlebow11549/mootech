# 20261111_lucky_wheel 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [lucky_wheel_IMG001_btn-go.webp](../assets/images/ui/lucky_wheel_IMG001_btn-go.webp) | 轉盤中央 SPIN 按鈕 | 200×200 | 保留 alpha · webp | `images.btnGo` |
| IMG002 | [lucky_wheel_IMG002_btn-primary.webp](../assets/images/ui/lucky_wheel_IMG002_btn-primary.webp) | 主要操作、領獎及商城導引按鈕底圖 | 400×110 | 保留 alpha · webp | `images.btnPrimary` |
| IMG003 | [lucky_wheel_IMG003_card-frame.webp](../assets/images/ui/lucky_wheel_IMG003_card-frame.webp) | 資訊卡外框 | 120×120 | 保留 alpha · webp | `images.cardFrame`、`20261204_christmas_star:images.cardFrame` |
| IMG004 | [lucky_wheel_IMG004_card-title.webp](../assets/images/ui/lucky_wheel_IMG004_card-title.webp) | 規則／紀錄標題底圖 | 400×72 | 保留 alpha · webp | `images.cardTitle`、`20261204_christmas_star:images.cardTitle` |
| IMG005 | [lucky_wheel_IMG005_chances-badge.webp](../assets/images/ui/lucky_wheel_IMG005_chances-badge.webp) | 剩餘次數銘牌 | 360×88 | 保留 alpha · webp | `images.chancesBadge`、`20261204_christmas_star:images.chancesBadge` |
| IMG006 | [lucky_wheel_IMG006_footer-deco.webp](../assets/images/scene/lucky_wheel_IMG006_footer-deco.webp) | 頁尾裝飾 | 750×160 | 保留 alpha · webp | `images.footerDeco`、`20261204_christmas_star:images.footerDeco` |
| IMG007 | [lucky_wheel_IMG007_icon-bonus.svg](../assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg) | 獎項／操作圖示：bonus | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.2.icon`、`20261118_blind_box:defaultContent.prizes.3.icon`、`20261118_card_pack:defaultContent.prizes.3.icon`、`20261204_christmas_star:defaultContent.prizes.2.icon`、`20261204_christmas_star:defaultContent.prizes.9.icon` |
| IMG008 | [lucky_wheel_IMG008_icon-cash.svg](../assets/images/icons/lucky_wheel_IMG008_icon-cash.svg) | 獎項／操作圖示：cash | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.0.icon`、`20261118_blind_box:defaultContent.prizes.5.icon`、`20261118_card_pack:defaultContent.prizes.5.icon`、`20261204_christmas_star:defaultContent.prizes.0.icon`、`20261204_christmas_star:defaultContent.prizes.7.icon` |
| IMG009 | [lucky_wheel_IMG009_icon-coin.svg](../assets/images/icons/lucky_wheel_IMG009_icon-coin.svg) | 獎項／操作圖示：coin | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.4.icon`、`20261118_blind_box:defaultContent.prizes.1.icon`、`20261118_card_pack:defaultContent.prizes.1.icon`、`20261204_christmas_star:defaultContent.prizes.4.icon`、`20261204_christmas_star:defaultContent.prizes.11.icon` |
| IMG010 | [lucky_wheel_IMG010_icon-gift.svg](../assets/images/icons/lucky_wheel_IMG010_icon-gift.svg) | 獎項／操作圖示：gift | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.5.icon`、`20261118_blind_box:defaultContent.prizes.4.icon`、`20261118_card_pack:defaultContent.prizes.4.icon`、`20261204_christmas_star:defaultContent.prizes.5.icon` |
| IMG011 | [lucky_wheel_IMG011_icon-points.svg](../assets/images/icons/lucky_wheel_IMG011_icon-points.svg) | 獎項／操作圖示：points | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.3.icon`、`20261118_blind_box:defaultContent.prizes.0.icon`、`20261118_card_pack:defaultContent.prizes.0.icon`、`20261204_christmas_star:defaultContent.prizes.3.icon`、`20261204_christmas_star:defaultContent.prizes.10.icon` |
| IMG012 | [lucky_wheel_IMG012_icon-rotate.webp](../assets/images/icons/lucky_wheel_IMG012_icon-rotate.webp) | 獎項／操作圖示：rotate | 160×160 | 保留 alpha · webp | `images.rotateHint`、`20261204_christmas_star:images.rotateHint` |
| IMG013 | [lucky_wheel_IMG013_icon-spin.svg](../assets/images/icons/lucky_wheel_IMG013_icon-spin.svg) | 獎項／操作圖示：spin | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.1.icon`、`20261118_blind_box:defaultContent.prizes.2.icon`、`20261118_card_pack:defaultContent.prizes.2.icon`、`20261204_christmas_star:defaultContent.prizes.1.icon`、`20261204_christmas_star:defaultContent.prizes.8.icon` |
| IMG014 | [lucky_wheel_IMG014_icon-thanks.svg](../assets/images/icons/lucky_wheel_IMG014_icon-thanks.svg) | 獎項／操作圖示：thanks | 160×160 | 保留 SVG 原透明區 · svg | `defaultContent.prizes.6.icon`、`20261204_christmas_star:defaultContent.prizes.6.icon` |
| IMG015 | [lucky_wheel_IMG015_info-bg.webp](../assets/images/scene/lucky_wheel_IMG015_info-bg.webp) | 規則與紀錄區底圖 | 750×750 | 不透明 · webp | `images.infoBg`、`20261204_christmas_star:images.infoBg` |
| IMG016 | [lucky_wheel_IMG016_loading-emblem.webp](../assets/images/ui/lucky_wheel_IMG016_loading-emblem.webp) | 進站 loading 主題徽章 | 480×480 | 保留 alpha · webp | `images.loadingEmblem` |
| IMG017 | [lucky_wheel_IMG017_idle-1.webp](../assets/images/mascot/lucky_wheel_IMG017_idle-1.webp) | 角色待機動畫 | 400×500；47 幀／2000ms 無縫循環 | 保留 alpha · webp | `mascot.idle.0` |
| IMG018 | [lucky_wheel_IMG018_lose.webp](../assets/images/mascot/lucky_wheel_IMG018_lose.webp) | 角色未中獎動畫 | 400×500；47 幀／2000ms 無縫循環 | 保留 alpha · webp | `mascot.lose` |
| IMG019 | [lucky_wheel_IMG019_poster.webp](../assets/images/mascot/lucky_wheel_IMG019_poster.webp) | 角色靜態首幀／減少動態備用 | 400×500 | 保留 alpha · webp | `mascot.poster` |
| IMG020 | [lucky_wheel_IMG020_result.webp](../assets/images/mascot/lucky_wheel_IMG020_result.webp) | 角色中獎動畫 | 400×500；47 幀／2000ms 無縫循環 | 保留 alpha · webp | `mascot.result` |
| IMG021 | [lucky_wheel_IMG021_spinning.webp](../assets/images/mascot/lucky_wheel_IMG021_spinning.webp) | 角色期待／轉動動畫 | 400×500；47 幀／2000ms 無縫循環 | 保留 alpha · webp | `mascot.spinning` |
| IMG022 | [lucky_wheel_IMG022_modal-bg.webp](../assets/images/ui/lucky_wheel_IMG022_modal-bg.webp) | 開獎彈窗完整底圖 | 600×760 | 保留 alpha · webp | `images.modalBg` |
| IMG023 | [lucky_wheel_IMG023_period-badge.webp](../assets/images/ui/lucky_wheel_IMG023_period-badge.webp) | 活動期間底牌 | 480×64 | 保留 alpha · webp | `images.periodBadge` |
| IMG024 | [lucky_wheel_IMG024_pointer.webp](../assets/images/ui/lucky_wheel_IMG024_pointer.webp) | 轉盤指針 | 120×160 | 保留 alpha · webp | `images.pointer` |
| IMG025 | [lucky_wheel_IMG025_share-preview.jpg](../assets/images/share/lucky_wheel_IMG025_share-preview.jpg) | 社群分享預覽圖 | 1200×630 | 不透明 · jpg | 共用 CSS／社群 metadata 引用 |
| IMG026 | [lucky_wheel_IMG026_stage-bg.webp](../assets/images/scene/lucky_wheel_IMG026_stage-bg.webp) | 主舞台背景 | 750×1000 | 不透明 · webp | `images.stageBg` |
| IMG027 | [lucky_wheel_IMG027_stage-floor.webp](../assets/images/scene/lucky_wheel_IMG027_stage-floor.webp) | 舞台地板 | 750×140 | 保留 alpha · webp | `images.stageFloor` |
| IMG028 | [lucky_wheel_IMG028_ticker-bar.webp](../assets/images/ui/lucky_wheel_IMG028_ticker-bar.webp) | 中獎跑馬燈底圖 | 690×64 | 保留 alpha · webp | `images.tickerBar` |
| IMG029 | [lucky_wheel_IMG029_title-en.webp](../assets/images/title/lucky_wheel_IMG029_title-en.webp) | 英文活動主標 | 690×240 | 保留 alpha · webp | `images.title.en`、`images.title.zh` |
| IMG030 | [lucky_wheel_IMG030_title-ko.webp](../assets/images/title/lucky_wheel_IMG030_title-ko.webp) | 韓文活動主標 | 690×240 | 保留 alpha · webp | `images.title.ko` |
| IMG031 | [lucky_wheel_IMG031_title-th.webp](../assets/images/title/lucky_wheel_IMG031_title-th.webp) | 泰文活動主標 | 690×240 | 保留 alpha · webp | `images.title.th` |
| IMG033 | [lucky_wheel_IMG033_wheel-frame.webp](../assets/images/ui/lucky_wheel_IMG033_wheel-frame.webp) | 轉盤外框 | 680×680 | 保留 alpha · webp | `images.wheelFrame` |
| IMG034 | [lucky_wheel_IMG034_wheel-stand.webp](../assets/images/ui/lucky_wheel_IMG034_wheel-stand.webp) | 轉盤立柱與底座 | 400×600 | 保留 alpha · webp | `images.wheelStand` |
| IMG035 | [lucky_wheel_IMG035_mall-single.webp](../assets/images/mall/lucky_wheel_IMG035_mall-single.webp) | 商城活動商品宣傳圖：single；所有 CMS 版本共用 | 768×512 | 不透明 · webp | `mallProducts.single` |
| IMG036 | [lucky_wheel_IMG036_mall-ten.webp](../assets/images/mall/lucky_wheel_IMG036_mall-ten.webp) | 商城活動商品宣傳圖：ten；所有 CMS 版本共用 | 768×512 | 不透明 · webp | `mallProducts.ten` |
| IMG037 | [lucky_wheel_IMG037_mall-value.webp](../assets/images/mall/lucky_wheel_IMG037_mall-value.webp) | 商城活動商品宣傳圖：value；所有 CMS 版本共用 | 768×512 | 不透明 · webp | `mallProducts.value` |
| IMG038 | [lucky_wheel_IMG038_mall-vip.webp](../assets/images/mall/lucky_wheel_IMG038_mall-vip.webp) | 商城活動商品宣傳圖：vip；所有 CMS 版本共用 | 768×512 | 不透明 · webp | `mallProducts.vip` |
| IMG039 | [lucky_wheel_IMG039_btn-quick.webp](../assets/images/ui/lucky_wheel_IMG039_btn-quick.webp) | 快速鍵（關）底圖，由同活動主按鈕衍生 | 160×110 | 保留 alpha · webp | `images.btnQuick` |
| IMG040 | [lucky_wheel_IMG040_btn-quick-on.webp](../assets/images/ui/lucky_wheel_IMG040_btn-quick-on.webp) | 快速鍵（開）底圖，由同活動主按鈕衍生 | 160×110 | 保留 alpha · webp | `images.btnQuickOn` |
| IMG041 | [lucky_wheel_IMG041_ui-auto-normal.webp](../assets/images/ui/lucky_wheel_IMG041_ui-auto-normal.webp) | 自動旋轉鍵，一般（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.auto_normal` |
| IMG042 | [lucky_wheel_IMG042_ui-auto-on.webp](../assets/images/ui/lucky_wheel_IMG042_ui-auto-on.webp) | 自動旋轉鍵，按下／開啟（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.auto_on` |
| IMG043 | [lucky_wheel_IMG043_ui-auto-disabled.webp](../assets/images/ui/lucky_wheel_IMG043_ui-auto-disabled.webp) | 自動旋轉鍵，停用（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.auto_disabled` |
| IMG044 | [lucky_wheel_IMG044_ui-fast-normal.webp](../assets/images/ui/lucky_wheel_IMG044_ui-fast-normal.webp) | 快速鍵，一般（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.fast_normal` |
| IMG045 | [lucky_wheel_IMG045_ui-fast-on.webp](../assets/images/ui/lucky_wheel_IMG045_ui-fast-on.webp) | 快速鍵，按下／開啟（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.fast_on` |
| IMG046 | [lucky_wheel_IMG046_ui-fast-disabled.webp](../assets/images/ui/lucky_wheel_IMG046_ui-fast-disabled.webp) | 快速鍵，停用（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.fast_disabled` |
| IMG047 | [lucky_wheel_IMG047_ui-skip-normal.webp](../assets/images/ui/lucky_wheel_IMG047_ui-skip-normal.webp) | 跳過鍵，一般（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.skip_normal` |
| IMG048 | [lucky_wheel_IMG048_ui-skip-on.webp](../assets/images/ui/lucky_wheel_IMG048_ui-skip-on.webp) | 跳過鍵，按下／開啟（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.skip_on` |
| IMG049 | [lucky_wheel_IMG049_ui-skip-disabled.webp](../assets/images/ui/lucky_wheel_IMG049_ui-skip-disabled.webp) | 跳過鍵，停用（AR-085） | 230×108 | 保留 alpha · webp | `ui.images.skip_disabled` |
| IMG050 | [lucky_wheel_IMG050_ui-shop.webp](../assets/images/ui/lucky_wheel_IMG050_ui-shop.webp) | 商城鍵（AR-085） | 718×108 | 保留 alpha · webp | `ui.images.shop` |
| IMG051 | [lucky_wheel_IMG051_ui-primary.webp](../assets/images/ui/lucky_wheel_IMG051_ui-primary.webp) | 結果主鍵（AR-085） | 560×150 | 保留 alpha · webp | `ui.images.primary` |
| IMG052 | [lucky_wheel_IMG052_ui-panel.webp](../assets/images/ui/lucky_wheel_IMG052_ui-panel.webp) | 規則與紀錄面板（AR-085） | 764×764 | 保留 alpha · webp | `ui.images.panel` |
| IMG053 | [lucky_wheel_IMG053_ui-heading.webp](../assets/images/ui/lucky_wheel_IMG053_ui-heading.webp) | 面板標題牌（AR-085） | 644×92 | 保留 alpha · webp | `ui.images.heading` |
| IMG054 | [lucky_wheel_IMG054_ui-result-win.webp](../assets/images/ui/lucky_wheel_IMG054_ui-result-win.webp) | 中獎結果框（AR-085） | 644×1010 | 保留 alpha · webp | `ui.images.result_win` |
| IMG055 | [lucky_wheel_IMG055_ui-result-grand.webp](../assets/images/ui/lucky_wheel_IMG055_ui-result-grand.webp) | 大獎結果框（AR-085） | 644×1010 | 保留 alpha · webp | `ui.images.result_grand` |
| IMG056 | [lucky_wheel_IMG056_ui-result-retry.webp](../assets/images/ui/lucky_wheel_IMG056_ui-result-retry.webp) | 再試一次結果框（AR-085） | 644×1010 | 保留 alpha · webp | `ui.images.result_retry` |
| IMG057 | [lucky_wheel_IMG057_ui-icon-cash.webp](../assets/images/ui/lucky_wheel_IMG057_ui-icon-cash.webp) | 獎項圖示，現金（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_cash` |
| IMG058 | [lucky_wheel_IMG058_ui-icon-spin.webp](../assets/images/ui/lucky_wheel_IMG058_ui-icon-spin.webp) | 獎項圖示，免費旋轉（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_spin` |
| IMG059 | [lucky_wheel_IMG059_ui-icon-bonus.webp](../assets/images/ui/lucky_wheel_IMG059_ui-icon-bonus.webp) | 獎項圖示，儲值加碼（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_bonus` |
| IMG060 | [lucky_wheel_IMG060_ui-icon-points.webp](../assets/images/ui/lucky_wheel_IMG060_ui-icon-points.webp) | 獎項圖示，積分（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_points` |
| IMG061 | [lucky_wheel_IMG061_ui-icon-coin.webp](../assets/images/ui/lucky_wheel_IMG061_ui-icon-coin.webp) | 獎項圖示，金幣（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_coin` |
| IMG062 | [lucky_wheel_IMG062_ui-icon-gift.webp](../assets/images/ui/lucky_wheel_IMG062_ui-icon-gift.webp) | 獎項圖示，神秘禮物（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_gift` |
| IMG063 | [lucky_wheel_IMG063_ui-icon-thanks.webp](../assets/images/ui/lucky_wheel_IMG063_ui-icon-thanks.webp) | 獎項圖示，再轉一次（AR-085） | 192×192 | 保留 alpha · webp | `ui.images.icon_thanks` |
| IMG064 | [lucky_wheel_IMG064_ui-primary-pressed.webp](../assets/images/ui/lucky_wheel_IMG064_ui-primary-pressed.webp) | 結果主鍵，按下（AR-085） | 560×150 | 保留 alpha · webp | `ui.images.primary_pressed` |
| IMG065 | [lucky_wheel_IMG065_ui-shop-pressed.webp](../assets/images/ui/lucky_wheel_IMG065_ui-shop-pressed.webp) | 商城鍵，按下（AR-085） | 718×108 | 保留 alpha · webp | `ui.images.shop_pressed` |
| IMG066 | [lucky_wheel_IMG066_next-close-normal.webp](../assets/images/ui/lucky_wheel_IMG066_next-close-normal.webp) | 關閉鍵，一般（AR-085 補狀態） | 88×88 | 保留 alpha · webp | `ui.next.images.close_normal` |
| IMG067 | [lucky_wheel_IMG067_next-close-pressed.webp](../assets/images/ui/lucky_wheel_IMG067_next-close-pressed.webp) | 關閉鍵，按下（AR-085 補狀態） | 88×88 | 保留 alpha · webp | `ui.next.images.close_pressed` |
| IMG068 | [lucky_wheel_IMG068_next-secondary-normal.webp](../assets/images/ui/lucky_wheel_IMG068_next-secondary-normal.webp) | 次要鍵，一般（AR-085 補狀態） | 560×150 | 保留 alpha · webp | `ui.next.images.secondary_normal` |
| IMG069 | [lucky_wheel_IMG069_next-secondary-pressed.webp](../assets/images/ui/lucky_wheel_IMG069_next-secondary-pressed.webp) | 次要鍵，按下（AR-085 補狀態） | 560×150 | 保留 alpha · webp | `ui.next.images.secondary_pressed` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [lucky_wheel_SFX001_reward.mp3](../assets/sounds/lucky_wheel_SFX001_reward.mp3) | 得獎音效 | 5.224 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.reward` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VFX001 | [lucky_wheel_VFX001_bulb-off.png](../assets/effects/lucky_wheel_VFX001_bulb-off.png) | 轉盤燈泡暗態 | 48×48 | 保留 alpha · png | `images.bulbOff` |
| VFX002 | [lucky_wheel_VFX002_bulb-on.png](../assets/effects/lucky_wheel_VFX002_bulb-on.png) | 轉盤燈泡亮態 | 48×48 | 保留 alpha · png | `images.bulbOn` |
| VFX003 | [lucky_wheel_VFX003_light-pool.webp](../assets/effects/lucky_wheel_VFX003_light-pool.webp) | 地面光池 | 600×220 | 保留 alpha · webp | `images.lightPool` |
| VFX004 | [lucky_wheel_VFX004_spotlight.webp](../assets/effects/lucky_wheel_VFX004_spotlight.webp) | 舞台體積聚光 | 260×900 | 保留 alpha · webp | `images.spotlight` |
| VFX005 | [lucky_wheel_VFX005_stage-vignette.webp](../assets/effects/lucky_wheel_VFX005_stage-vignette.webp) | 舞台暗角 | 750×1000 | 保留 alpha · webp | `images.stageVignette` |
| VFX006 | [lucky_wheel_VFX006_wheel-gloss.svg](../assets/effects/lucky_wheel_VFX006_wheel-gloss.svg) | 轉盤表面反光 | 600×600 | 保留 SVG 原透明區 · svg | `images.wheelGloss` |

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [lucky_wheel_3D001_host-preview-v1.glb](../assets/3d/models/lucky_wheel_3D001_host-preview-v1.glb) | AR-066 opt-in representative host GLB (idle / joy_big only) | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `host3d.model` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE001 | [assets/js/wheel.js](../assets/js/wheel.js) | 轉盤 Canvas 扇區、燈泡亮暗與旋轉 |
| CODE002 | [assets/css/event.css](../assets/css/event.css) | 轉盤舞台燈光與介面狀態 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 音效 | [source/sounds/lucky_wheel_SRC001_audio](../source/sounds/lucky_wheel_SRC001_audio) | 可編輯原稿／製作來源：audio | 1 |
| 視覺特效 | [source/effects/lucky_wheel_SRC001_lighting-v4](../source/effects/lucky_wheel_SRC001_lighting-v4) | 可編輯原稿／製作來源：lighting-v4 | 7 |
| 圖片 | [source/images/lucky_wheel_SRC001_loading](../source/images/lucky_wheel_SRC001_loading) | 可編輯原稿／製作來源：loading | 1 |
| 圖片 | [source/images/lucky_wheel_SRC002_main-visual](../source/images/lucky_wheel_SRC002_main-visual) | 可編輯原稿／製作來源：main-visual | 9 |
| 圖片 | [source/images/lucky_wheel_SRC003_mascot](../source/images/lucky_wheel_SRC003_mascot) | 可編輯原稿／製作來源：mascot | 4 |
| 圖片 | [source/images/lucky_wheel_SRC004_rabbit-fullpose-v4](../source/images/lucky_wheel_SRC004_rabbit-fullpose-v4) | 可編輯原稿／製作來源：rabbit-fullpose-v4 | 242 |
| 圖片 | [source/images/lucky_wheel_SRC005_reference](../source/images/lucky_wheel_SRC005_reference) | 可編輯原稿／製作來源：reference | 16 |
| 圖片 | [source/images/lucky_wheel_SRC006_title-v4](../source/images/lucky_wheel_SRC006_title-v4) | 可編輯原稿／製作來源：title-v4 | 4 |
| 圖片 | [source/images/lucky_wheel_SRC007_ui-components](../source/images/lucky_wheel_SRC007_ui-components) | 可編輯原稿／製作來源：ui-components | 14 |
| 圖片 | [source/images/lucky_wheel_SRC008_mall-products.png](../source/images/lucky_wheel_SRC008_mall-products.png) | 四方案商城宣傳圖母稿；2×2 等分，左上／右上／左下／右下為 single／ten／value／vip，影像生成，依現行活動美術製作 | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
| `images.soundOn` | `../shared/assets/images/shared_IMG004_icon-sound-on.webp` |
| `images.soundOff` | `../shared/assets/images/shared_IMG003_icon-sound-off.webp` |
| `images.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |
| `sounds.hover` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX002_hover.mp3` |
| `sounds.click` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX001_click.mp3` |
| `sounds.rewardLose` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX003_reward-lose.mp3` |
| `assetSpecs.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |


### AR-066 V2 quality preview
- `assets/3d/models/lucky_wheel_3D002_host-preview-v2.glb`: 6796560 bytes, SHA256 `06d815cb3627b0e3131bb73968d7eca41ff2d2afeaad1f8b060d42adaa686696`; 2048px textures, non-image buffer data unchanged vs archived source. V1 retained. Preview only, two clips.


### AR-066 V3 candidate (quality rework, opt-in only)
- `assets/3d/models/lucky_wheel_3D003_host-preview-v3.glb`: 6796680 bytes, SHA256 `7e87dc4d7d5cc925f9d9d838d96cecb668c6bb10825e18663b818ff97f6acae4`; Localized fur/vest mesh and welded-seam normal repair; reduced fur normal strength, independent PBR, relaxed idle shoulders. Existing 2D formal default and V1/V2 routes preserved. Existing idle and joy_big only; no acceptance claimed.


### AR-066 high quality 2D host remaster (opt-in preview only)

| ID | New file | Purpose | Dimensions | SHA256 |
|---|---|---|---|---|
| IMG070 | [lucky_wheel_IMG070_mascot-poster-2d-v5.webp](../assets/images/mascot/lucky_wheel_IMG070_mascot-poster-2d-v5.webp) | 共同中立高畫質 2D 海報（獨立候選 ?host=2d-v5） | 480×600 | `1483499ebd75ac0c8929e6467b081836bf4d160df70e65dacf5eac69a8d33755` |
| IMG071 | [lucky_wheel_IMG071_mascot-idle-2d-v5.webp](../assets/images/mascot/lucky_wheel_IMG071_mascot-idle-2d-v5.webp) | 待機 2D 高畫質動畫（獨立候選 ?host=2d-v5） | 480×600 | `66132d25635e7b992fc511b6247bfdb8e68fd70f214c96b0e00ed713a03cc7ab` |
| IMG072 | [lucky_wheel_IMG072_mascot-spinning-2d-v5.webp](../assets/images/mascot/lucky_wheel_IMG072_mascot-spinning-2d-v5.webp) | 期待 2D 高畫質動畫（獨立候選 ?host=2d-v5） | 480×600 | `33b40945493eeeb0246cd912a8a9f8e3c9496793aec86534589b48ae128418d8` |
| IMG073 | [lucky_wheel_IMG073_mascot-result-2d-v5.webp](../assets/images/mascot/lucky_wheel_IMG073_mascot-result-2d-v5.webp) | 中獎 2D 高畫質動畫（獨立候選 ?host=2d-v5） | 480×600 | `f7a41b16c5cc15ca509ab6edfd5bc948a83a491046ed30b7801f403fd6ac45eb` |
| IMG074 | [lucky_wheel_IMG074_mascot-lose-2d-v5.webp](../assets/images/mascot/lucky_wheel_IMG074_mascot-lose-2d-v5.webp) | 未中獎回復 2D 高畫質動畫（獨立候選 ?host=2d-v5） | 480×600 | `92b11281412f20b280224289c0c3368a8d6b7773d612d02442bf53052a3f554e` |

Full native poses, exact source prompts, shared approved 2D, original PNG frame ZIPs, rebuild scripts, review video, QA: [source/images/lucky_wheel_SRC009_rabbit-fullpose-2d-v5](../source/images/lucky_wheel_SRC009_rabbit-fullpose-2d-v5). 86 source files; original runtime/formal unchanged. Candidate `?host=2d-v5`.


### AR-066 2D v6 candidate: host feedback

| ID | File | Size | Duration | SHA256 |
|---|---|---|---|---|
| IMG075 | [lucky_wheel_IMG075_mascot-spinning-2d-v6.webp](../assets/images/mascot/lucky_wheel_IMG075_mascot-spinning-2d-v6.webp) | 480×600 | 2000ms | 97f61677d62ae173c09964570a47b580fe5d0657bd84ddbf81b0fe732e5e1845 |
| IMG076 | [lucky_wheel_IMG076_mascot-lose-2d-v6.webp](../assets/images/mascot/lucky_wheel_IMG076_mascot-lose-2d-v6.webp) | 480×600 | 2000ms | a98a5b899a3c06a65a058a85b73930977403a5cf070ae529d3cbb0112cd41c8f |

Full native poses, 96 PNG frame records and reproduction: [source/images/lucky_wheel_SRC010_rabbit-fullpose-2d-v6](../source/images/lucky_wheel_SRC010_rabbit-fullpose-2d-v6). Poster/idle/celebration reuse approved v5 assets. New host sizes and floor-contact shadows are scoped to ?host=2d-v6. Historical v5 and no-query original remain unchanged.


### AR-066 V6 正式採用（2026-12-27）

原先 V6 預覽於使用者核准後升為正式預設，既有歷史素材不刪除、不覆蓋。兔比以核准高畫質 2D 白毛、彩色墨鏡、耳機及海軍藍背心為定案；角色框寬 60%（原 V5 52%，放大約 15.38%），right:-11.2%，bottom:calc(100% + 72px)。四段待機／旋轉期待／慶祝／失落皆已保留全身；IMG075 與 IMG076 的期待及失落已去除眉毛，另三個 IMG070/071/073（海報、待機及慶祝）沿用核准 V5。兩段 48 PNG 記錄，皆為 2 秒／24 fps 目標，等同幀合併後分別 41、46 個 WebP 幀；使用獨立柔和地面接觸陰影，而非輪廓陰影。
正式與歷史入口：無 host＝V6；?host=2d-v6＝同正式；?host=2d-v5＝歷史 V5；?host=old＝原 2D。原稿 ../source/images/lucky_wheel_SRC010_rabbit-fullpose-2d-v6/，正式 QA 見 ../../shared/hosts/docs/ar066-formal-2d-v6/README.md。
