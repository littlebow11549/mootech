# 20261204_christmas_star 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG040 | [christmas_star_IMG040_gift.webp](../assets/images/icons/christmas_star_IMG040_gift.webp) | 樹上禮物獎項外觀 | 192×192 | 保留 alpha · webp | `images.gift` |
| IMG035 | [christmas_star_IMG035_mall-single.webp](../assets/images/mall/christmas_star_IMG035_mall-single.webp) | 商城單抽主題宣傳圖 | 768×512 | 不透明 · webp | `mallProducts.single` |
| IMG036 | [christmas_star_IMG036_mall-ten.webp](../assets/images/mall/christmas_star_IMG036_mall-ten.webp) | 商城多抽主題宣傳圖 | 768×512 | 不透明 · webp | `mallProducts.ten` |
| IMG037 | [christmas_star_IMG037_mall-value.webp](../assets/images/mall/christmas_star_IMG037_mall-value.webp) | 商城超值主題宣傳圖 | 768×512 | 不透明 · webp | `mallProducts.value` |
| IMG038 | [christmas_star_IMG038_mall-vip.webp](../assets/images/mall/christmas_star_IMG038_mall-vip.webp) | 商城 VIP 主題宣傳圖 | 768×512 | 不透明 · webp | `mallProducts.vip` |
| IMG019 | [christmas_star_IMG019_poster.webp](../assets/images/mascot/christmas_star_IMG019_poster.webp) | 全動作共用角色基準幀 | 600×750 | 保留 alpha · webp | `mascot.poster` |
| IMG045 | [christmas_star_IMG045_idle-1-atlas.webp](../assets/images/mascot/christmas_star_IMG045_idle-1-atlas.webp) | idle-1 第一版平滑微動圖集，第1/2段 | 2400×3000 | 保留 alpha · webp | `mascot.idle.0`、`mascot.clips.assets/images/mascot/christmas_star_IMG045_idle-1-atlas.webp?v=light1.images.0` |
| IMG046 | [christmas_star_IMG046_idle-2-atlas.webp](../assets/images/mascot/christmas_star_IMG046_idle-2-atlas.webp) | idle-2 第一版平滑微動圖集，第1/2段 | 2400×3000 | 保留 alpha · webp | `mascot.idle.1`、`mascot.clips.assets/images/mascot/christmas_star_IMG046_idle-2-atlas.webp?v=light1.images.0` |
| IMG047 | [christmas_star_IMG047_idle-3-atlas.webp](../assets/images/mascot/christmas_star_IMG047_idle-3-atlas.webp) | idle-3 第一版平滑微動圖集，第1/2段 | 2400×3000 | 保留 alpha · webp | `mascot.idle.3`、`mascot.clips.assets/images/mascot/christmas_star_IMG047_idle-3-atlas.webp?v=light1.images.0` |
| IMG048 | [christmas_star_IMG048_anticipation-atlas.webp](../assets/images/mascot/christmas_star_IMG048_anticipation-atlas.webp) | anticipation 第一版平滑微動圖集，第1/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG048_anticipation-atlas.webp?v=20261204-motion3-split.images.0` |
| IMG049 | [christmas_star_IMG049_win-1-atlas.webp](../assets/images/mascot/christmas_star_IMG049_win-1-atlas.webp) | win-1 第一版平滑微動圖集，第1/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG049_win-1-atlas.webp?v=20261204-motion3-split.images.0` |
| IMG050 | [christmas_star_IMG050_win-2-atlas.webp](../assets/images/mascot/christmas_star_IMG050_win-2-atlas.webp) | win-2 第一版平滑微動圖集，第1/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG050_win-2-atlas.webp?v=20261204-motion3-split.images.0` |
| IMG051 | [christmas_star_IMG051_win-3-atlas.webp](../assets/images/mascot/christmas_star_IMG051_win-3-atlas.webp) | win-3 第一版平滑微動圖集，第1/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG051_win-3-atlas.webp?v=20261204-motion3-split.images.0` |
| IMG026 | [christmas_star_IMG026_stage-bg.webp](../assets/images/scene/christmas_star_IMG026_stage-bg.webp) | 獨立聖誕音樂廳舞台背景 | 750×1000 | 不透明 · webp | `images.stageBg` |
| IMG039 | [christmas_star_IMG039_tree.webp](../assets/images/scene/christmas_star_IMG039_tree.webp) | 三層聖誕樹，禮物與 LED 由程式獨立配置 | 680×800 | 保留 alpha · webp | `images.tree` |
| IMG025 | [christmas_star_IMG025_share-preview.jpg](../assets/images/share/christmas_star_IMG025_share-preview.jpg) | 聖誕活動社群分享圖 | 1200×630 | 不透明 · jpg | 共用 CSS／社群 metadata 引用 |
| IMG029 | [christmas_star_IMG029_title-en.webp](../assets/images/title/christmas_star_IMG029_title-en.webp) | 英文立體主標 | 690×240 | 保留 alpha · webp | `images.title.en` |
| IMG030 | [christmas_star_IMG030_title-ko.webp](../assets/images/title/christmas_star_IMG030_title-ko.webp) | 韓文立體主標 | 690×240 | 保留 alpha · webp | `images.title.ko` |
| IMG031 | [christmas_star_IMG031_title-th.webp](../assets/images/title/christmas_star_IMG031_title-th.webp) | 泰文立體主標 | 690×240 | 保留 alpha · webp | `images.title.th` |
| IMG002 | [christmas_star_IMG002_btn-primary.webp](../assets/images/ui/christmas_star_IMG002_btn-primary.webp) | 紅絲絨金邊共用主按鈕 | 400×110 | 保留 alpha · webp | `images.btnGo`、`images.btnPrimary` |
| IMG016 | [christmas_star_IMG016_loading-emblem.webp](../assets/images/ui/christmas_star_IMG016_loading-emblem.webp) | 聖誕禮物載入圖 | 480×480 | 保留 alpha · webp | `images.loadingEmblem` |
| IMG022 | [christmas_star_IMG022_modal-bg.webp](../assets/images/ui/christmas_star_IMG022_modal-bg.webp) | 由頂端長繩懸掛的木質結果吊牌 | 600×760 | 保留 alpha · webp | `images.modalBg` |
| IMG023 | [christmas_star_IMG023_period-badge.webp](../assets/images/ui/christmas_star_IMG023_period-badge.webp) | 活動日期緞帶 | 480×64 | 保留 alpha · webp | `images.periodBadge` |
| IMG028 | [christmas_star_IMG028_ticker-bar.webp](../assets/images/ui/christmas_star_IMG028_ticker-bar.webp) | 中獎跑馬燈框 | 690×64 | 保留 alpha · webp | `images.tickerBar` |
| IMG052 | [christmas_star_IMG052_rope.webp](../assets/images/ui/christmas_star_IMG052_rope.webp) | 一體式完整長繩，單次貼圖、不重複拼接，末端接入木牌繩結 | 64×1536 | 保留 alpha · webp | `images.rewardRope` |
| IMG053 | [christmas_star_IMG053_sound-on.webp](../assets/images/ui/christmas_star_IMG053_sound-on.webp) | 紅絲絨金框音效開啟 | 128×128 | 保留 alpha · webp | `images.soundOn` |
| IMG054 | [christmas_star_IMG054_sound-off.webp](../assets/images/ui/christmas_star_IMG054_sound-off.webp) | 紅絲絨金框音效關閉 | 128×128 | 保留 alpha · webp | `images.soundOff` |
| IMG055 | [christmas_star_IMG055_arrow-frame.webp](../assets/images/ui/christmas_star_IMG055_arrow-frame.webp) | 紅絲絨金框左右切換底圖 | 128×128 | 保留 alpha · webp | `images.arrowFrame` |
| IMG056 | [christmas_star_IMG056_idle-1-atlas-2.webp](../assets/images/mascot/christmas_star_IMG056_idle-1-atlas-2.webp) | idle-1 第一版平滑微動圖集，第2/2段 | 2400×1500 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG045_idle-1-atlas.webp?v=light1.images.1` |
| IMG057 | [christmas_star_IMG057_idle-2-atlas-2.webp](../assets/images/mascot/christmas_star_IMG057_idle-2-atlas-2.webp) | idle-2 第一版平滑微動圖集，第2/2段 | 2400×1500 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG046_idle-2-atlas.webp?v=light1.images.1` |
| IMG058 | [christmas_star_IMG058_idle-3-atlas-2.webp](../assets/images/mascot/christmas_star_IMG058_idle-3-atlas-2.webp) | idle-3 第一版平滑微動圖集，第2/2段 | 2400×1500 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG047_idle-3-atlas.webp?v=light1.images.1` |
| IMG059 | [christmas_star_IMG059_anticipation-atlas-2.webp](../assets/images/mascot/christmas_star_IMG059_anticipation-atlas-2.webp) | anticipation 第一版平滑微動圖集，第2/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG048_anticipation-atlas.webp?v=20261204-motion3-split.images.1` |
| IMG066 | [christmas_star_IMG066_anticipation-atlas-3.webp](../assets/images/mascot/christmas_star_IMG066_anticipation-atlas-3.webp) | anticipation 第一版平滑微動圖集，第3/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG048_anticipation-atlas.webp?v=20261204-motion3-split.images.2` |
| IMG060 | [christmas_star_IMG060_win-1-atlas-2.webp](../assets/images/mascot/christmas_star_IMG060_win-1-atlas-2.webp) | win-1 第一版平滑微動圖集，第2/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG049_win-1-atlas.webp?v=20261204-motion3-split.images.1` |
| IMG067 | [christmas_star_IMG067_win-1-atlas-3.webp](../assets/images/mascot/christmas_star_IMG067_win-1-atlas-3.webp) | win-1 第一版平滑微動圖集，第3/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG049_win-1-atlas.webp?v=20261204-motion3-split.images.2` |
| IMG061 | [christmas_star_IMG061_win-2-atlas-2.webp](../assets/images/mascot/christmas_star_IMG061_win-2-atlas-2.webp) | win-2 第一版平滑微動圖集，第2/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG050_win-2-atlas.webp?v=20261204-motion3-split.images.1` |
| IMG068 | [christmas_star_IMG068_win-2-atlas-3.webp](../assets/images/mascot/christmas_star_IMG068_win-2-atlas-3.webp) | win-2 第一版平滑微動圖集，第3/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG050_win-2-atlas.webp?v=20261204-motion3-split.images.2` |
| IMG062 | [christmas_star_IMG062_win-3-atlas-2.webp](../assets/images/mascot/christmas_star_IMG062_win-3-atlas-2.webp) | win-3 第一版平滑微動圖集，第2/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG051_win-3-atlas.webp?v=20261204-motion3-split.images.1` |
| IMG069 | [christmas_star_IMG069_win-3-atlas-3.webp](../assets/images/mascot/christmas_star_IMG069_win-3-atlas-3.webp) | win-3 第一版平滑微動圖集，第3/3段 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG051_win-3-atlas.webp?v=20261204-motion3-split.images.2` |
| IMG070 | [christmas_star_IMG070_cheer-jump.webp](../assets/images/mascot/christmas_star_IMG070_cheer-jump.webp) | 中獎歡呼小跳，髮尾隨落地回擺 | 2400×3000 | 保留 alpha · webp | `mascot.result.1`、`mascot.clips.assets/images/mascot/christmas_star_IMG070_cheer-jump.webp?v=light1.images.0` |
| IMG071 | [christmas_star_IMG071_idle-wave.webp](../assets/images/mascot/christmas_star_IMG071_idle-wave.webp) | 待機朝觀眾揮手 | 2400×3000 | 保留 alpha · webp | `mascot.idle.2`、`mascot.clips.assets/images/mascot/christmas_star_IMG071_idle-wave.webp?v=light1.images.0` |
| IMG072 | [christmas_star_IMG072_idle-tree.webp](../assets/images/mascot/christmas_star_IMG072_idle-tree.webp) | 待機向樹攤掌介紹 | 2400×3000 | 保留 alpha · webp | `mascot.idle.4`、`mascot.clips.assets/images/mascot/christmas_star_IMG072_idle-tree.webp?v=light1.images.0` |
| IMG073 | [christmas_star_IMG073_idle-beat.webp](../assets/images/mascot/christmas_star_IMG073_idle-beat.webp) | 待機左右踏步帶拍 | 2400×3000 | 保留 alpha · webp | `mascot.idle.5`、`mascot.lose`、`mascot.clips.assets/images/mascot/christmas_star_IMG073_idle-beat.webp?v=light1.images.0` |
| IMG074 | [christmas_star_IMG074_anticipation.webp](../assets/images/mascot/christmas_star_IMG074_anticipation.webp) | 抽獎握拳緊張期待 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG074_anticipation.webp?v=host-native1.images.0` |
| IMG075 | [christmas_star_IMG075_win-clap.webp](../assets/images/mascot/christmas_star_IMG075_win-clap.webp) | 開獎笑著拍手 | 2400×3000 | 保留 alpha · webp | `mascot.result.2`、`mascot.clips.assets/images/mascot/christmas_star_IMG075_win-clap.webp?v=light1.images.0` |
| IMG076 | [christmas_star_IMG076_win-arms.webp](../assets/images/mascot/christmas_star_IMG076_win-arms.webp) | 開獎向樹高舉雙臂歡呼 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG076_win-arms.webp?v=host-native1.images.0` |
| IMG077 | [christmas_star_IMG077_raised-palms.webp](../assets/images/mascot/christmas_star_IMG077_raised-palms.webp) | 揭曉後張開五指高舉雙手，面向觀眾歡呼 | 2400×3000 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG077_raised-palms.webp?v=winter-palms1.images.0` |
| IMG079 | [christmas_star_IMG079_win-yes.webp](../assets/images/mascot/christmas_star_IMG079_win-yes.webp) | 揭曉時側踏握拳收肘，朝觀眾微笑歡呼 | 2400×3000 | 保留 alpha · webp | `mascot.result.0`、`mascot.clips.assets/images/mascot/christmas_star_IMG079_win-yes.webp?v=light1.images.0` |
| IMG080 | [christmas_star_IMG080_anticipation-stamp-1.webp](../assets/images/mascot/christmas_star_IMG080_anticipation-stamp-1.webp) | 原地交替跺腳，第 0–15 格 | 3072×3840 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG080_anticipation-stamp-1.webp?v=rabbit-poses1.images.0` |
| IMG081 | [christmas_star_IMG081_anticipation-stamp-2.webp](../assets/images/mascot/christmas_star_IMG081_anticipation-stamp-2.webp) | 原地交替跺腳，第 16–23 格 | 3072×1920 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG080_anticipation-stamp-1.webp?v=rabbit-poses1.images.1` |
| IMG082 | [christmas_star_IMG082_anticipation-wish-1.webp](../assets/images/mascot/christmas_star_IMG082_anticipation-wish-1.webp) | 正面合掌期待，第 0–15 格 | 2400×3000 | 保留 alpha · webp | `mascot.spinning.1`、`mascot.clips.assets/images/mascot/christmas_star_IMG082_anticipation-wish-1.webp?v=light1.images.0` |
| IMG083 | [christmas_star_IMG083_anticipation-wish-2.webp](../assets/images/mascot/christmas_star_IMG083_anticipation-wish-2.webp) | 正面合掌期待，第 16–21 格 | 2400×1500 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG082_anticipation-wish-1.webp?v=light1.images.1` |
| IMG084 | [christmas_star_IMG084_anticipation-eyes-1.webp](../assets/images/mascot/christmas_star_IMG084_anticipation-eyes-1.webp) | 抬眼、胸前握拳等待揭曉，第 0–15 格 | 2400×3000 | 保留 alpha · webp | `mascot.spinning.0`、`mascot.clips.assets/images/mascot/christmas_star_IMG084_anticipation-eyes-1.webp?v=light1.images.0` |
| IMG085 | [christmas_star_IMG085_anticipation-eyes-2.webp](../assets/images/mascot/christmas_star_IMG085_anticipation-eyes-2.webp) | 抬眼、胸前握拳等待揭曉，第 16–23 格 | 2400×1500 | 保留 alpha · webp | `mascot.clips.assets/images/mascot/christmas_star_IMG084_anticipation-eyes-1.webp?v=light1.images.1` |
| IMG086 | [christmas_star_IMG086_ui-button-draw-normal.webp](../assets/images/ui/christmas_star_IMG086_ui-button-draw-normal.webp) | 抽獎主鍵，一般（AR-083） | 700×140 | 保留 alpha · webp | `ui.images.button_draw_normal` |
| IMG087 | [christmas_star_IMG087_ui-button-draw-pressed.webp](../assets/images/ui/christmas_star_IMG087_ui-button-draw-pressed.webp) | 抽獎主鍵，按下（AR-083） | 700×140 | 保留 alpha · webp | `ui.images.button_draw_pressed` |
| IMG088 | [christmas_star_IMG088_ui-button-draw-disabled.webp](../assets/images/ui/christmas_star_IMG088_ui-button-draw-disabled.webp) | 抽獎主鍵，停用（AR-083） | 700×140 | 保留 alpha · webp | `ui.images.button_draw_disabled` |
| IMG089 | [christmas_star_IMG089_ui-button-secondary-normal.webp](../assets/images/ui/christmas_star_IMG089_ui-button-secondary-normal.webp) | 自動抽／商城次鍵，一般（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_secondary_normal` |
| IMG090 | [christmas_star_IMG090_ui-button-secondary-pressed.webp](../assets/images/ui/christmas_star_IMG090_ui-button-secondary-pressed.webp) | 自動抽／商城次鍵，按下（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_secondary_pressed` |
| IMG091 | [christmas_star_IMG091_ui-button-secondary-disabled.webp](../assets/images/ui/christmas_star_IMG091_ui-button-secondary-disabled.webp) | 自動抽／商城次鍵，停用（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_secondary_disabled` |
| IMG092 | [christmas_star_IMG092_ui-button-skip-normal.webp](../assets/images/ui/christmas_star_IMG092_ui-button-skip-normal.webp) | 略過次鍵，一般（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_skip_normal` |
| IMG093 | [christmas_star_IMG093_ui-button-skip-pressed.webp](../assets/images/ui/christmas_star_IMG093_ui-button-skip-pressed.webp) | 略過次鍵，按下（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_skip_pressed` |
| IMG094 | [christmas_star_IMG094_ui-button-skip-disabled.webp](../assets/images/ui/christmas_star_IMG094_ui-button-skip-disabled.webp) | 略過次鍵，停用（AR-083） | 300×92 | 保留 alpha · webp | `ui.images.button_skip_disabled` |
| IMG095 | [christmas_star_IMG095_ui-button-collect-normal.webp](../assets/images/ui/christmas_star_IMG095_ui-button-collect-normal.webp) | 領獎鍵，一般（AR-083） | 444×96 | 保留 alpha · webp | `ui.images.button_collect_normal` |
| IMG096 | [christmas_star_IMG096_ui-button-collect-pressed.webp](../assets/images/ui/christmas_star_IMG096_ui-button-collect-pressed.webp) | 領獎鍵，按下（AR-083） | 444×96 | 保留 alpha · webp | `ui.images.button_collect_pressed` |
| IMG097 | [christmas_star_IMG097_ui-button-collect-disabled.webp](../assets/images/ui/christmas_star_IMG097_ui-button-collect-disabled.webp) | 領獎鍵，停用（AR-083） | 444×96 | 保留 alpha · webp | `ui.images.button_collect_disabled` |
| IMG098 | [christmas_star_IMG098_ui-hanging-reward-ordinary.webp](../assets/images/ui/christmas_star_IMG098_ui-hanging-reward-ordinary.webp) | 普通獎垂降吊牌（AR-083） | 516×680 | 保留 alpha · webp | `ui.images.hanging_reward_ordinary` |
| IMG099 | [christmas_star_IMG099_ui-hanging-reward-grand.webp](../assets/images/ui/christmas_star_IMG099_ui-hanging-reward-grand.webp) | 大獎垂降吊牌（AR-083） | 516×680 | 保留 alpha · webp | `ui.images.hanging_reward_grand` |
| IMG100 | [christmas_star_IMG100_ui-hanging-rope.webp](../assets/images/ui/christmas_star_IMG100_ui-hanging-rope.webp) | 吊牌單條繩索，可直向平鋪（AR-083） | 25×345 | 保留 alpha · webp | `ui.images.hanging_rope` |
| IMG101 | [christmas_star_IMG101_ui-gift-number-medallion.webp](../assets/images/ui/christmas_star_IMG101_ui-gift-number-medallion.webp) | 樹上禮物號碼牌（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.gift_number_medallion` |
| IMG102 | [christmas_star_IMG102_ui-draws-left-plate.webp](../assets/images/ui/christmas_star_IMG102_ui-draws-left-plate.webp) | 剩餘次數牌（AR-083） | 680×124 | 保留 alpha · webp | `ui.images.draws_left_plate` |
| IMG103 | [christmas_star_IMG103_ui-section-heading-ribbon.webp](../assets/images/ui/christmas_star_IMG103_ui-section-heading-ribbon.webp) | 規則／紀錄標題緞帶（AR-083） | 500×92 | 保留 alpha · webp | `ui.images.section_heading_ribbon` |
| IMG104 | [christmas_star_IMG104_ui-rules-records-parchment.webp](../assets/images/ui/christmas_star_IMG104_ui-rules-records-parchment.webp) | 規則／紀錄紙卷框（AR-083） | 680×430 | 保留 alpha · webp | `ui.images.rules_records_parchment` |
| IMG105 | [christmas_star_IMG105_ui-tab-selected.webp](../assets/images/ui/christmas_star_IMG105_ui-tab-selected.webp) | 紀錄翻頁鍵，一般（AR-083） | 300×76 | 保留 alpha · webp | `ui.images.tab_selected` |
| IMG106 | [christmas_star_IMG106_ui-tab-unselected.webp](../assets/images/ui/christmas_star_IMG106_ui-tab-unselected.webp) | 紀錄翻頁鍵，按下（AR-083） | 300×76 | 保留 alpha · webp | `ui.images.tab_unselected` |
| IMG107 | [christmas_star_IMG107_ui-tab-disabled.webp](../assets/images/ui/christmas_star_IMG107_ui-tab-disabled.webp) | 紀錄翻頁鍵，停用（AR-083） | 300×76 | 保留 alpha · webp | `ui.images.tab_disabled` |
| IMG108 | [christmas_star_IMG108_ui-prize-cash.webp](../assets/images/ui/christmas_star_IMG108_ui-prize-cash.webp) | 獎品圖示：現金（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_cash` |
| IMG109 | [christmas_star_IMG109_ui-prize-free-spin.webp](../assets/images/ui/christmas_star_IMG109_ui-prize-free-spin.webp) | 獎品圖示：免費旋轉（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_free_spin` |
| IMG110 | [christmas_star_IMG110_ui-prize-deposit-bonus.webp](../assets/images/ui/christmas_star_IMG110_ui-prize-deposit-bonus.webp) | 獎品圖示：儲值加碼（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_deposit_bonus` |
| IMG111 | [christmas_star_IMG111_ui-prize-points.webp](../assets/images/ui/christmas_star_IMG111_ui-prize-points.webp) | 獎品圖示：積分（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_points` |
| IMG112 | [christmas_star_IMG112_ui-prize-coins.webp](../assets/images/ui/christmas_star_IMG112_ui-prize-coins.webp) | 獎品圖示：金幣（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_coins` |
| IMG113 | [christmas_star_IMG113_ui-prize-mystery-gift.webp](../assets/images/ui/christmas_star_IMG113_ui-prize-mystery-gift.webp) | 獎品圖示：神祕禮物（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_mystery_gift` |
| IMG114 | [christmas_star_IMG114_ui-prize-retry.webp](../assets/images/ui/christmas_star_IMG114_ui-prize-retry.webp) | 獎品圖示：再試一次（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.prize_retry` |
| IMG115 | [christmas_star_IMG115_ui-icon-sound-on-normal.webp](../assets/images/ui/christmas_star_IMG115_ui-icon-sound-on-normal.webp) | 音效開，一般（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_sound_on_normal` |
| IMG116 | [christmas_star_IMG116_ui-icon-sound-on-pressed.webp](../assets/images/ui/christmas_star_IMG116_ui-icon-sound-on-pressed.webp) | 音效開，按下（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_sound_on_pressed` |
| IMG117 | [christmas_star_IMG117_ui-icon-sound-off-normal.webp](../assets/images/ui/christmas_star_IMG117_ui-icon-sound-off-normal.webp) | 音效關，一般（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_sound_off_normal` |
| IMG118 | [christmas_star_IMG118_ui-icon-sound-off-pressed.webp](../assets/images/ui/christmas_star_IMG118_ui-icon-sound-off-pressed.webp) | 音效關，按下（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_sound_off_pressed` |
| IMG119 | [christmas_star_IMG119_ui-icon-up-normal.webp](../assets/images/ui/christmas_star_IMG119_ui-icon-up-normal.webp) | 回頂部，一般（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_up_normal` |
| IMG120 | [christmas_star_IMG120_ui-icon-up-pressed.webp](../assets/images/ui/christmas_star_IMG120_ui-icon-up-pressed.webp) | 回頂部，按下（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_up_pressed` |
| IMG121 | [christmas_star_IMG121_ui-icon-previous-normal.webp](../assets/images/ui/christmas_star_IMG121_ui-icon-previous-normal.webp) | 上一個結果，一般（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_previous_normal` |
| IMG122 | [christmas_star_IMG122_ui-icon-previous-pressed.webp](../assets/images/ui/christmas_star_IMG122_ui-icon-previous-pressed.webp) | 上一個結果，按下（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_previous_pressed` |
| IMG123 | [christmas_star_IMG123_ui-icon-previous-disabled.webp](../assets/images/ui/christmas_star_IMG123_ui-icon-previous-disabled.webp) | 上一個結果，停用（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_previous_disabled` |
| IMG124 | [christmas_star_IMG124_ui-icon-next-normal.webp](../assets/images/ui/christmas_star_IMG124_ui-icon-next-normal.webp) | 下一個結果，一般（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_next_normal` |
| IMG125 | [christmas_star_IMG125_ui-icon-next-pressed.webp](../assets/images/ui/christmas_star_IMG125_ui-icon-next-pressed.webp) | 下一個結果，按下（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_next_pressed` |
| IMG126 | [christmas_star_IMG126_ui-icon-next-disabled.webp](../assets/images/ui/christmas_star_IMG126_ui-icon-next-disabled.webp) | 下一個結果，停用（AR-083） | 172×172 | 保留 alpha · webp | `ui.images.icon_next_disabled` |
| IMG127 | [christmas_star_IMG127_2d-v4-neutral.webp](../assets/images/mascot/christmas_star_IMG127_2d-v4-neutral.webp) | AR-066 Christmas 2D remaster neutral, opt-in | 600×750 | 保留 alpha · webp | `mascot2dV5.poster`、`mascot2dV6.poster` |
| IMG128 | [christmas_star_IMG128_2d-v4-idle1-atlas-01.webp](../assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.0`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.0` |
| IMG129 | [christmas_star_IMG129_2d-v4-idle1-atlas-02.webp](../assets/images/mascot/christmas_star_IMG129_2d-v4-idle1-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG130 | [christmas_star_IMG130_2d-v4-idle1-atlas-03.webp](../assets/images/mascot/christmas_star_IMG130_2d-v4-idle1-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG128_2d-v4-idle1-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG131 | [christmas_star_IMG131_2d-v4-idle2-atlas-01.webp](../assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.1` |
| IMG132 | [christmas_star_IMG132_2d-v4-idle2-atlas-02.webp](../assets/images/mascot/christmas_star_IMG132_2d-v4-idle2-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG133 | [christmas_star_IMG133_2d-v4-idle2-atlas-03.webp](../assets/images/mascot/christmas_star_IMG133_2d-v4-idle2-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG131_2d-v4-idle2-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG134 | [christmas_star_IMG134_2d-v4-wave-atlas-01.webp](../assets/images/mascot/christmas_star_IMG134_2d-v4-wave-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG134_2d-v4-wave-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG134_2d-v4-wave-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.2` |
| IMG135 | [christmas_star_IMG135_2d-v4-wave-atlas-02.webp](../assets/images/mascot/christmas_star_IMG135_2d-v4-wave-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG134_2d-v4-wave-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG134_2d-v4-wave-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG136 | [christmas_star_IMG136_2d-v4-idle3-atlas-01.webp](../assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.3`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.3` |
| IMG137 | [christmas_star_IMG137_2d-v4-idle3-atlas-02.webp](../assets/images/mascot/christmas_star_IMG137_2d-v4-idle3-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG138 | [christmas_star_IMG138_2d-v4-idle3-atlas-03.webp](../assets/images/mascot/christmas_star_IMG138_2d-v4-idle3-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG136_2d-v4-idle3-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG139 | [christmas_star_IMG139_2d-v4-tree-atlas-01.webp](../assets/images/mascot/christmas_star_IMG139_2d-v4-tree-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG139_2d-v4-tree-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.4`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG139_2d-v4-tree-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.4` |
| IMG140 | [christmas_star_IMG140_2d-v4-tree-atlas-02.webp](../assets/images/mascot/christmas_star_IMG140_2d-v4-tree-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG139_2d-v4-tree-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG139_2d-v4-tree-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG141 | [christmas_star_IMG141_2d-v4-beat-atlas-01.webp](../assets/images/mascot/christmas_star_IMG141_2d-v4-beat-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG141_2d-v4-beat-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.idle.5`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG141_2d-v4-beat-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.idle.5` |
| IMG142 | [christmas_star_IMG142_2d-v4-beat-atlas-02.webp](../assets/images/mascot/christmas_star_IMG142_2d-v4-beat-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG141_2d-v4-beat-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG141_2d-v4-beat-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG143 | [christmas_star_IMG143_2d-v4-eyes-atlas-01.webp](../assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.spinning.0`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.spinning.0` |
| IMG144 | [christmas_star_IMG144_2d-v4-eyes-atlas-02.webp](../assets/images/mascot/christmas_star_IMG144_2d-v4-eyes-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG145 | [christmas_star_IMG145_2d-v4-eyes-atlas-03.webp](../assets/images/mascot/christmas_star_IMG145_2d-v4-eyes-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG143_2d-v4-eyes-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG146 | [christmas_star_IMG146_2d-v4-wish-atlas-01.webp](../assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.spinning.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.spinning.1` |
| IMG147 | [christmas_star_IMG147_2d-v4-wish-atlas-02.webp](../assets/images/mascot/christmas_star_IMG147_2d-v4-wish-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG148 | [christmas_star_IMG148_2d-v4-wish-atlas-03.webp](../assets/images/mascot/christmas_star_IMG148_2d-v4-wish-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG146_2d-v4-wish-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG149 | [christmas_star_IMG149_2d-v4-yes-atlas-01.webp](../assets/images/mascot/christmas_star_IMG149_2d-v4-yes-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG149_2d-v4-yes-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.result.0`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG149_2d-v4-yes-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.result.0` |
| IMG150 | [christmas_star_IMG150_2d-v4-yes-atlas-02.webp](../assets/images/mascot/christmas_star_IMG150_2d-v4-yes-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG149_2d-v4-yes-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG149_2d-v4-yes-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG151 | [christmas_star_IMG151_2d-v4-jump-atlas-01.webp](../assets/images/mascot/christmas_star_IMG151_2d-v4-jump-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG151_2d-v4-jump-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.result.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG151_2d-v4-jump-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.result.1` |
| IMG152 | [christmas_star_IMG152_2d-v4-jump-atlas-02.webp](../assets/images/mascot/christmas_star_IMG152_2d-v4-jump-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG151_2d-v4-jump-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG151_2d-v4-jump-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG153 | [christmas_star_IMG153_2d-v4-clap-atlas-01.webp](../assets/images/mascot/christmas_star_IMG153_2d-v4-clap-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG153_2d-v4-clap-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.result.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG153_2d-v4-clap-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.result.2` |
| IMG154 | [christmas_star_IMG154_2d-v4-clap-atlas-02.webp](../assets/images/mascot/christmas_star_IMG154_2d-v4-clap-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG153_2d-v4-clap-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG153_2d-v4-clap-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG155 | [christmas_star_IMG155_2d-v4-lose-atlas-01.webp](../assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV5.lose`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.0`、`mascot2dV6.lose` |
| IMG156 | [christmas_star_IMG156_2d-v4-lose-atlas-02.webp](../assets/images/mascot/christmas_star_IMG156_2d-v4-lose-atlas-02.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.1`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.1` |
| IMG157 | [christmas_star_IMG157_2d-v4-lose-atlas-03.webp](../assets/images/mascot/christmas_star_IMG157_2d-v4-lose-atlas-03.webp) | AR-066 Christmas 2D remaster atlas page, opt-in | 2400×3000 | 保留 alpha · webp | `mascot2dV5.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.2`、`mascot2dV6.clips.assets/images/mascot/christmas_star_IMG155_2d-v4-lose-atlas-01.webp?v=ar066-2dv4.images.2` |
| IMG158 | [christmas_star_IMG158_cover-scene.webp](../assets/images/share/christmas_star_IMG158_cover-scene.webp) | CMS 活動卡無字場景，左側疊加各語系標題 | 1024×504 | 不透明 · webp | `coverScene` |
| IMG159 | [christmas_star_IMG159_title-zh.webp](../assets/images/title/christmas_star_IMG159_title-zh.webp) | 繁體中文活動字標 | 1024×409 | 保留 alpha · webp | `images.title.zh` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| BGM001 | [christmas_star_BGM001_christmas-story.mp3](../assets/music/christmas_star_BGM001_christmas-story.mp3) | Seal Online 34.mp3 · Sound TeMP《Christmas Story》活動背景曲 | 126.041 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.bgm` |

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [christmas_star_3D001_host-preview-v1.glb](../assets/3d/models/christmas_star_3D001_host-preview-v1.glb) | AR-066 opt-in representative host GLB (idle / joy_big only) | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `host3d.model` |
| 3D002 | [christmas_star_3D002_host-preview-v2.glb](../assets/3d/models/christmas_star_3D002_host-preview-v2.glb) | AR066 V2 quality opt-in host model, 2K texture-only candidate | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `host3dV2.model` |
| 3D003 | [christmas_star_3D003_host-preview-v3.glb](../assets/3d/models/christmas_star_3D003_host-preview-v3.glb) | AR066 V3 handmade source model correction, opt-in quality candidate | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `host3dV3.model` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE001 | [assets/js/tree.js](../assets/js/tree.js) | 三層樹禮物動態配置、減速追光、批次抽獎與不遮角色的結果卡 |
| CODE002 | [assets/js/actor.js](../assets/js/actor.js) | 12fps高清姿勢圖集播放器、循環邊界切換、有限圖集快取與離屏暫停 |
| CODE003 | [assets/css/theme.css](../assets/css/theme.css) | 樹頂五角星 LED 追光與分相燈點、三層燈帶和微風細雪 |
| CODE004 | [assets/js/sound.js](../assets/js/sound.js) | 聖誕鈴聲背景樂、抽獎、揭曉與領取聲音合成 |
| CODE005 | [index.html](../index.html) | 補充樹底中央金屬掛鉤，配合3–12禮物與既有鉤子座標；掛環與鉤心對位 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/christmas_star_SRC001_locked_art](../source/images/christmas_star_SRC001_locked_art) | 選定設定圖、原生角色序列、共用基準幀、無損母帶、分層場景與 UI／三語主標／商城原稿及匯出程式 | 11 |
| 圖片 | [source/images/christmas_star_SRC002_motion_flow](../source/images/christmas_star_SRC002_motion_flow) | 1536px高清角色與512px六關鍵姿勢、600×750全身DIS序列／母帶／圖集、木牌長繩原稿及可重建配方 | 195 |
| 圖片 | [source/images/christmas_star_SRC003_continuous_motion](../source/images/christmas_star_SRC003_continuous_motion) | 第一版24fps平滑微動修正：單一高清紋理、七段48格PNG／母帶／配方；依使用者指示先發布，動作幅度與差異性另依兔比流程重做 | 355 |
| 圖片 | [source/images/christmas_star_SRC004_red_controls](../source/images/christmas_star_SRC004_red_controls) | 與主按鈕相同紅絲絨及金色立體邊框的音效開關與左右箭頭原稿／輸出配方 | 3 |
| 圖片 | [source/images/christmas_star_SRC005_cheer_jump](../source/images/christmas_star_SRC005_cheer_jump) | 中獎歡呼小跳與髮尾擺動繪稿、原生連續圖 | 35 |
| 背景音樂 | [source/music/christmas_star_SRC006_seal-audio](../source/music/christmas_star_SRC006_seal-audio) | Seal Online /bgm/34.mp3 原曲 | 1 |
| 圖片 | [source/images/christmas_star_SRC007_host_performance](../source/images/christmas_star_SRC007_host_performance) | 主持人九段全身逐格原畫、透明序列與匯出器 | 158 |
| 音效 | [source/sounds/christmas_star_SRC008_host-voice.wav](../source/sounds/christmas_star_SRC008_host-voice.wav) | 先前試用的主持人女聲原檔，已退出活動播放 | 1 |
| 圖片 | [source/images/christmas_star_SRC009_draw-anticipation](../source/images/christmas_star_SRC009_draw-anticipation) | 前版睜眼、跺腳與合掌原畫及編排紀錄 | 88 |
| 圖片 | [source/images/christmas_star_SRC010_native-anticipation](../source/images/christmas_star_SRC010_native-anticipation) | 三段期待動作的完整人物逐格原畫、共用站姿定位與無損圖集匯出器 | 66 |
| 圖片 | [source/images/christmas_star_SRC011_rabbit-anticipation](../source/images/christmas_star_SRC011_rabbit-anticipation) | 兔比式雙向光流開獎期待，六個完整關鍵姿勢、三段時間軸、遮擋定位與無損逐格指紋 | 6 |
| 圖片 | [source/images/christmas_star_SRC012_hq-atlases](../source/images/christmas_star_SRC012_hq-atlases) | 現役人物動作的高畫質圖集，網頁版由此縮至 600×750 一格再壓縮 | 19 |
| 圖片 | [source/images/christmas_star_SRC013_jiyoon-fullpose-2d-v4](../source/images/christmas_star_SRC013_jiyoon-fullpose-2d-v4) | AR-066 聖誕妹 2D 12段高畫質全身原生姿勢、PNG母帶、提示詞與驗證候選 | 170 |
| 圖片 | [source/images/christmas_star_SRC014_cover-scene.png](../source/images/christmas_star_SRC014_cover-scene.png) | CMS 活動卡無字場景，左側疊加各語系標題 原稿 | 1 |
| 圖片 | [source/images/christmas_star_SRC015_title-zh.png](../source/images/christmas_star_SRC015_title-zh.png) | 繁體中文活動字標 原稿 | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
| `images.infoBg` | `../20261111_lucky_wheel/assets/images/scene/lucky_wheel_IMG015_info-bg.webp` |
| `images.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |
| `images.chancesBadge` | `../20261111_lucky_wheel/assets/images/ui/lucky_wheel_IMG005_chances-badge.webp` |
| `images.cardFrame` | `../20261111_lucky_wheel/assets/images/ui/lucky_wheel_IMG003_card-frame.webp` |
| `images.cardTitle` | `../20261111_lucky_wheel/assets/images/ui/lucky_wheel_IMG004_card-title.webp` |
| `images.footerDeco` | `../20261111_lucky_wheel/assets/images/scene/lucky_wheel_IMG006_footer-deco.webp` |
| `images.rotateHint` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG012_icon-rotate.webp` |
| `sounds.hover` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX002_hover.mp3` |
| `sounds.click` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX001_click.mp3` |
| `sounds.rewardLose` | `../20261111_survival_spin/assets/sounds/survival_spin_SFX003_reward-lose.mp3` |
| `assetSpecs.share` | `../shared/assets/images/shared_IMG002_icon-share.webp` |
| `defaultContent.prizes.0.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG008_icon-cash.svg` |
| `defaultContent.prizes.1.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG013_icon-spin.svg` |
| `defaultContent.prizes.2.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg` |
| `defaultContent.prizes.3.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG011_icon-points.svg` |
| `defaultContent.prizes.4.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG009_icon-coin.svg` |
| `defaultContent.prizes.5.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG010_icon-gift.svg` |
| `defaultContent.prizes.6.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG014_icon-thanks.svg` |
| `defaultContent.prizes.7.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG008_icon-cash.svg` |
| `defaultContent.prizes.8.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG013_icon-spin.svg` |
| `defaultContent.prizes.9.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG007_icon-bonus.svg` |
| `defaultContent.prizes.10.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG011_icon-points.svg` |
| `defaultContent.prizes.11.icon` | `../20261111_lucky_wheel/assets/images/icons/lucky_wheel_IMG009_icon-coin.svg` |
