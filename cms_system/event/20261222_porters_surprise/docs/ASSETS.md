# 20261222_porters_surprise 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG031 | [porters_surprise_IMG031_title.webp](../assets/3d/porter/porters_surprise_IMG031_title.webp) | 紅橘英文遊戲標題 | 1774×887 | 保留 alpha · webp | `title` |
| IMG032 | [porters_surprise_IMG032_porter-garden.webp](../assets/images/share/porters_surprise_IMG032_porter-garden.webp) | 波特庭院活動卡及桌面活動主視覺 | 1280×832 | 不透明 · webp | `cover` |
| IMG033 | [porters_surprise_IMG033_peek.webp](../assets/images/ui/porters_surprise_IMG033_peek.webp) | 玩法視窗小波特 | 360×270 | 保留 alpha · webp | `peek` |
| IMG035 | [porters_surprise_IMG035_collectibles.webp](../assets/images/ui/porters_surprise_IMG035_collectibles.webp) | 九格透明獎品圖集 | 756×756 | 保留 alpha · webp | `collectibles` |
| IMG036 | [porters_surprise_IMG036_title-zh.webp](../assets/images/ui/porters_surprise_IMG036_title-zh.webp) | 繁體中文標題 | 1100×550 | 保留 alpha · webp | `title-zh` |
| IMG037 | [porters_surprise_IMG037_title-ko.webp](../assets/images/ui/porters_surprise_IMG037_title-ko.webp) | 韓文標題 | 1100×550 | 保留 alpha · webp | `title-ko` |
| IMG038 | [porters_surprise_IMG038_title-th.webp](../assets/images/ui/porters_surprise_IMG038_title-th.webp) | 泰文標題 | 1100×550 | 保留 alpha · webp | `title-th` |
| IMG039 | [porters_surprise_IMG039_loader.webp](../assets/images/ui/porters_surprise_IMG039_loader.webp) | 讀取頁星星泡泡，遊戲原材質 12 格 | 2112×176 | 保留 alpha · webp | `loader` |
| IMG040 | [porters_surprise_IMG040_mall-single.webp](../assets/images/mall/porters_surprise_IMG040_mall-single.webp) | 商城方案 1 抽 | 768×512 | 不透明 · webp | `mallProducts.single` |
| IMG041 | [porters_surprise_IMG041_mall-ten.webp](../assets/images/mall/porters_surprise_IMG041_mall-ten.webp) | 商城方案 10 抽 | 768×512 | 不透明 · webp | `mallProducts.ten` |
| IMG042 | [porters_surprise_IMG042_mall-value.webp](../assets/images/mall/porters_surprise_IMG042_mall-value.webp) | 商城方案 30 抽 | 768×512 | 不透明 · webp | `mallProducts.value` |
| IMG043 | [porters_surprise_IMG043_mall-vip.webp](../assets/images/mall/porters_surprise_IMG043_mall-vip.webp) | 商城方案 50 抽 | 768×512 | 不透明 · webp | `mallProducts.vip` |
| IMG044 | [porters_surprise_IMG044_stamp.webp](../assets/images/icons/porters_surprise_IMG044_stamp.webp) | 爪印章・挖寶 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.0.icon` |
| IMG045 | [porters_surprise_IMG045_diamond.webp](../assets/images/icons/porters_surprise_IMG045_diamond.webp) | 紫鑽・二獎 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.1.icon` |
| IMG046 | [porters_surprise_IMG046_gold-gift.webp](../assets/images/icons/porters_surprise_IMG046_gold-gift.webp) | 黃禮物・普獎 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.2.icon` |
| IMG047 | [porters_surprise_IMG047_ticket.webp](../assets/images/icons/porters_surprise_IMG047_ticket.webp) | 票券・大獎 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.3.icon` |
| IMG048 | [porters_surprise_IMG048_heart.webp](../assets/images/icons/porters_surprise_IMG048_heart.webp) | 愛心・再抽一次 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.4.icon` |
| IMG049 | [porters_surprise_IMG049_coins.webp](../assets/images/icons/porters_surprise_IMG049_coins.webp) | 金幣・遊戲幣 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.5.icon` |
| IMG050 | [porters_surprise_IMG050_green-gift.webp](../assets/images/icons/porters_surprise_IMG050_green-gift.webp) | 綠禮物・普獎 | 192×192 | 保留 alpha · webp | `defaultContent.prizes.6.icon` |
| IMG051 | [porters_surprise_IMG051_ui-book-top.webp](../assets/images/ui/porters_surprise_IMG051_ui-book-top.webp) | 收藏簿內頁上段（AR-087 預覽） | 720×480 | 保留 alpha · webp | `ui.images.book_top` |
| IMG052 | [porters_surprise_IMG052_ui-book-strip.webp](../assets/images/ui/porters_surprise_IMG052_ui-book-strip.webp) | 收藏簿內頁中段直邊，可直向拉長（AR-087 預覽） | 720×20 | 保留 alpha · webp | `ui.images.book_strip` |
| IMG053 | [porters_surprise_IMG053_ui-book-bottom.webp](../assets/images/ui/porters_surprise_IMG053_ui-book-bottom.webp) | 收藏簿內頁下段（AR-087 預覽） | 720×420 | 保留 alpha · webp | `ui.images.book_bottom` |
| IMG054 | [porters_surprise_IMG054_ui-book-heading-plaque.webp](../assets/images/ui/porters_surprise_IMG054_ui-book-heading-plaque.webp) | 收藏簿標題牌（AR-087 預覽） | 520×116 | 保留 alpha · webp | `ui.images.book_heading_plaque` |
| IMG055 | [porters_surprise_IMG055_ui-book-empty-wreath.webp](../assets/images/ui/porters_surprise_IMG055_ui-book-empty-wreath.webp) | 收藏簿空頁花環（AR-087 預覽） | 340×340 | 保留 alpha · webp | `ui.images.book_empty_wreath` |
| IMG056 | [porters_surprise_IMG056_ui-walk-instruction-sign.webp](../assets/images/ui/porters_surprise_IMG056_ui-walk-instruction-sign.webp) | 散步告示牌（AR-087 預覽） | 710×256 | 保留 alpha · webp | `ui.images.walk_instruction_sign` |
| IMG057 | [porters_surprise_IMG057_ui-walk-return-plaque.webp](../assets/images/ui/porters_surprise_IMG057_ui-walk-return-plaque.webp) | 散步回程牌（AR-087 預覽） | 670×104 | 保留 alpha · webp | `ui.images.walk_return_plaque` |
| IMG058 | [porters_surprise_IMG058_ui-walk-paw-icon.webp](../assets/images/ui/porters_surprise_IMG058_ui-walk-paw-icon.webp) | 回程牌腳印（AR-087 預覽） | 170×172 | 保留 alpha · webp | `ui.images.walk_paw_icon` |
| IMG059 | [porters_surprise_IMG059_ui-treasure-direction-arrow.webp](../assets/images/ui/porters_surprise_IMG059_ui-treasure-direction-arrow.webp) | 寶物方向箭頭（AR-087 預覽） | 154×172 | 保留 alpha · webp | `ui.images.treasure_direction_arrow` |
| IMG060 | [porters_surprise_IMG060_ui-reward-reveal-ordinary.webp](../assets/images/ui/porters_surprise_IMG060_ui-reward-reveal-ordinary.webp) | 揭曉獎牌，一般（AR-087 預覽） | 700×164 | 保留 alpha · webp | `ui.images.reward_reveal_ordinary` |
| IMG061 | [porters_surprise_IMG061_ui-reward-reveal-grand.webp](../assets/images/ui/porters_surprise_IMG061_ui-reward-reveal-grand.webp) | 揭曉獎牌，大獎（AR-087 預覽） | 700×164 | 保留 alpha · webp | `ui.images.reward_reveal_grand` |
| IMG062 | [porters_surprise_IMG062_ui-footer-rules-normal.webp](../assets/images/ui/porters_surprise_IMG062_ui-footer-rules-normal.webp) | 玩法項圈吊牌，一般（AR-087 預覽） | 232×92 | 保留 alpha · webp | `ui.images.footer_rules_normal` |
| IMG063 | [porters_surprise_IMG063_ui-footer-rules-pressed.webp](../assets/images/ui/porters_surprise_IMG063_ui-footer-rules-pressed.webp) | 玩法項圈吊牌，按下（AR-087 預覽） | 232×92 | 保留 alpha · webp | `ui.images.footer_rules_pressed` |
| IMG064 | [porters_surprise_IMG064_ui-footer-tickets-normal.webp](../assets/images/ui/porters_surprise_IMG064_ui-footer-tickets-normal.webp) | 次數項圈吊牌，一般（AR-087 預覽） | 232×92 | 保留 alpha · webp | `ui.images.footer_tickets_normal` |
| IMG065 | [porters_surprise_IMG065_ui-footer-history-normal.webp](../assets/images/ui/porters_surprise_IMG065_ui-footer-history-normal.webp) | 紀錄項圈吊牌，一般（AR-087 預覽） | 232×92 | 保留 alpha · webp | `ui.images.footer_history_normal` |
| IMG066 | [porters_surprise_IMG066_ui-footer-history-pressed.webp](../assets/images/ui/porters_surprise_IMG066_ui-footer-history-pressed.webp) | 紀錄項圈吊牌，按下（AR-087 預覽） | 232×92 | 保留 alpha · webp | `ui.images.footer_history_pressed` |
| IMG067 | [porters_surprise_IMG067_ui-icon-close-normal.webp](../assets/images/ui/porters_surprise_IMG067_ui-icon-close-normal.webp) | 收藏簿關閉鍵，一般（AR-087 預覽） | 172×172 | 保留 alpha · webp | `ui.images.icon_close_normal` |
| IMG068 | [porters_surprise_IMG068_ui-icon-close-pressed.webp](../assets/images/ui/porters_surprise_IMG068_ui-icon-close-pressed.webp) | 收藏簿關閉鍵，按下（AR-087 預覽） | 172×172 | 保留 alpha · webp | `ui.images.icon_close_pressed` |
| IMG069 | [porters_surprise_IMG069_ui-garden-chest-open.webp](../assets/images/ui/porters_surprise_IMG069_ui-garden-chest-open.webp) | 庭園寶箱開蓋 16 格（4×4）（預覽） | 1792×1792 | 保留 alpha · webp | `ui.chest.frames` |
| IMG070 | [porters_surprise_IMG070_ui-garden-chest-items.webp](../assets/images/ui/porters_surprise_IMG070_ui-garden-chest-items.webp) | 庭園寶箱噴出的掌印金幣與四色寶石（5 格）（預覽） | 800×160 | 保留 alpha · webp | `ui.chest.items` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| BGM001 | [porters_surprise_BGM001_pawprints.mp3](../assets/music/porters_surprise_BGM001_pawprints.mp3) | 庭園背景配樂 Pawprints in Starlight（Suno B 版） | 95.232 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.bgm` |

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [porters_surprise_SFX001_bark.wav](../assets/sounds/porters_surprise_SFX001_bark.wav) | 摸波特後的雙聲回應（使用者提供 xm4081.wav） | 1.704 秒 | 音訊依音量配置；不得削波 · wav | `sounds.bark` |
| SFX010 | [porters_surprise_SFX010_tap.wav](../assets/sounds/porters_surprise_SFX010_tap.wav) | 按鍵與滑入（內嵌原音試聽） | 0.151 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_tap` |
| SFX011 | [porters_surprise_SFX011_pick.wav](../assets/sounds/porters_surprise_SFX011_pick.wav) | 選中泡泡（內嵌原音試聽） | 0.272 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_pick` |
| SFX012 | [porters_surprise_SFX012_begin.wav](../assets/sounds/porters_surprise_SFX012_begin.wav) | 開獎起拍（內嵌原音試聽） | 0.48 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_begin` |
| SFX013 | [porters_surprise_SFX013_lift.wav](../assets/sounds/porters_surprise_SFX013_lift.wav) | 泡泡上升（內嵌原音試聽） | 1.364 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_lift` |
| SFX014 | [porters_surprise_SFX014_orbit.wav](../assets/sounds/porters_surprise_SFX014_orbit.wav) | 七顆環繞（內嵌原音試聽） | 1.874 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_orbit` |
| SFX015 | [porters_surprise_SFX015_settle.wav](../assets/sounds/porters_surprise_SFX015_settle.wav) | 排列定位（內嵌原音試聽） | 1.373 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_settle` |
| SFX016 | [porters_surprise_SFX016_wind.wav](../assets/sounds/porters_surprise_SFX016_wind.wav) | 爆開前蓄力（內嵌原音試聽） | 0.313 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_wind` |
| SFX017 | [porters_surprise_SFX017_pop.wav](../assets/sounds/porters_surprise_SFX017_pop.wav) | 泡泡爆開（內嵌原音試聽） | 0.357 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_pop` |
| SFX018 | [porters_surprise_SFX018_win.wav](../assets/sounds/porters_surprise_SFX018_win.wav) | 全開獲獎（內嵌原音試聽） | 3.132 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_win` |
| SFX019 | [porters_surprise_SFX019_solo.wav](../assets/sounds/porters_surprise_SFX019_solo.wav) | 單開與挖寶獲獎（內嵌原音試聽） | 1.44 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_solo` |
| SFX020 | [porters_surprise_SFX020_back.wav](../assets/sounds/porters_surprise_SFX020_back.wav) | 返回庭院（內嵌原音試聽） | 0.332 秒 | 音訊依音量配置；不得削波 · wav | `sounds.cue_back` |
| SFX021 | [porters_surprise_SFX021_aim.wav](../assets/sounds/porters_surprise_SFX021_aim.wav) | 庭園點地與行走腳步（使用者提供 滑鼠點擊位置.wav） | 0.267 秒 | 音訊依音量配置；不得削波 · wav | `sounds.aim`、`sounds.step`、`20261223_meow_palm:sounds.step.files.0`、`20261223_meow_palm:sounds.jelly.files.0` |
| SFX022 | [porters_surprise_SFX022_found.wav](../assets/sounds/porters_surprise_SFX022_found.wav) | 作弊面板試開與測試挖寶（找到寶.wav） | 3.003 秒 | 音訊依音量配置；不得削波 · wav | `sounds.testFound` |
| SFX023 | [porters_surprise_SFX023_button3026.wav](../assets/sounds/porters_surprise_SFX023_button3026.wav) | 一般庭園挖寶（button3026） | 2.194 秒 | 音訊依音量配置；不得削波 · wav | `sounds.found` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D005 | [porters_surprise_3D005_tile.jpg](../assets/3d/porter/porters_surprise_3D005_tile.jpg) | 庭院碎瓷地坪 | 2048×2048 | 不透明 · jpg | `tile` |
| 3D006 | [porters_surprise_3D006_garden-0cbb0db96c598fbc.bin](../assets/3d/porter/porters_surprise_3D006_garden-0cbb0db96c598fbc.bin) | 即時 3D 庭院 分片 1 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.0` |
| 3D007 | [porters_surprise_3D007_garden-7eefe4af993813ac.bin](../assets/3d/porter/porters_surprise_3D007_garden-7eefe4af993813ac.bin) | 即時 3D 庭院 分片 2 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.1` |
| 3D008 | [porters_surprise_3D008_garden-6839f02decc73dff.bin](../assets/3d/porter/porters_surprise_3D008_garden-6839f02decc73dff.bin) | 即時 3D 庭院 分片 3 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.2` |
| 3D009 | [porters_surprise_3D009_garden-30a4d17e736f1736.bin](../assets/3d/porter/porters_surprise_3D009_garden-30a4d17e736f1736.bin) | 即時 3D 庭院 分片 4 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.3` |
| 3D010 | [porters_surprise_3D010_garden-f9aeb4720d1eb0cb.bin](../assets/3d/porter/porters_surprise_3D010_garden-f9aeb4720d1eb0cb.bin) | 即時 3D 庭院 分片 5 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.4` |
| 3D011 | [porters_surprise_3D011_garden-d7766b8394e74225.bin](../assets/3d/porter/porters_surprise_3D011_garden-d7766b8394e74225.bin) | 即時 3D 庭院 分片 6 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.5` |
| 3D012 | [porters_surprise_3D012_garden-8521b0fb9205f7b7.bin](../assets/3d/porter/porters_surprise_3D012_garden-8521b0fb9205f7b7.bin) | 即時 3D 庭院 分片 7 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.6` |
| 3D013 | [porters_surprise_3D013_garden-d5d75a278abd299c.bin](../assets/3d/porter/porters_surprise_3D013_garden-d5d75a278abd299c.bin) | 即時 3D 庭院 分片 8 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.7` |
| 3D014 | [porters_surprise_3D014_garden-19265e14ef35dc5f.bin](../assets/3d/porter/porters_surprise_3D014_garden-19265e14ef35dc5f.bin) | 即時 3D 庭院 分片 9 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.8` |
| 3D015 | [porters_surprise_3D015_garden-1a15cd19b96a5072.bin](../assets/3d/porter/porters_surprise_3D015_garden-1a15cd19b96a5072.bin) | 即時 3D 庭院 分片 10 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.9` |
| 3D016 | [porters_surprise_3D016_garden-b64c304a4e0d4de9.bin](../assets/3d/porter/porters_surprise_3D016_garden-b64c304a4e0d4de9.bin) | 即時 3D 庭院 分片 11 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.10` |
| 3D017 | [porters_surprise_3D017_garden-fda8dfe0de0fcb05.bin](../assets/3d/porter/porters_surprise_3D017_garden-fda8dfe0de0fcb05.bin) | 即時 3D 庭院 分片 12 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.11` |
| 3D018 | [porters_surprise_3D018_garden-af9b4e67b1041936.bin](../assets/3d/porter/porters_surprise_3D018_garden-af9b4e67b1041936.bin) | 即時 3D 庭院 分片 13 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `garden.12` |
| 3D019 | [porters_surprise_3D019_dog-40f22167bb77e3a2.bin](../assets/3d/porter/porters_surprise_3D019_dog-40f22167bb77e3a2.bin) | 核准 T 字 GLB 分片 1 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.0` |
| 3D020 | [porters_surprise_3D020_dog-51fddb0d354a546f.bin](../assets/3d/porter/porters_surprise_3D020_dog-51fddb0d354a546f.bin) | 核准 T 字 GLB 分片 2 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.1` |
| 3D021 | [porters_surprise_3D021_dog-5301ec1e26511c81.bin](../assets/3d/porter/porters_surprise_3D021_dog-5301ec1e26511c81.bin) | 核准 T 字 GLB 分片 3 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.2` |
| 3D022 | [porters_surprise_3D022_dog-25d8cd622951161e.bin](../assets/3d/porter/porters_surprise_3D022_dog-25d8cd622951161e.bin) | 核准 T 字 GLB 分片 4 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.3` |
| 3D023 | [porters_surprise_3D023_dog-f5f82de10f81195a.bin](../assets/3d/porter/porters_surprise_3D023_dog-f5f82de10f81195a.bin) | 核准 T 字 GLB 分片 5 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.4` |
| 3D024 | [porters_surprise_3D024_dog-acba4b48f3319146.bin](../assets/3d/porter/porters_surprise_3D024_dog-acba4b48f3319146.bin) | 核准 T 字 GLB 分片 6 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.5` |
| 3D025 | [porters_surprise_3D025_dog-8c458d306bb56fce.bin](../assets/3d/porter/porters_surprise_3D025_dog-8c458d306bb56fce.bin) | 核准 T 字 GLB 分片 7 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.6` |
| 3D026 | [porters_surprise_3D026_dog-548fb93075df41d2.bin](../assets/3d/porter/porters_surprise_3D026_dog-548fb93075df41d2.bin) | 核准 T 字 GLB 分片 8 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.7` |
| 3D027 | [porters_surprise_3D027_dog-cb5da876fbfedac0.bin](../assets/3d/porter/porters_surprise_3D027_dog-cb5da876fbfedac0.bin) | 核准 T 字 GLB 分片 9 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.8` |
| 3D028 | [porters_surprise_3D028_dog-de27e4b1340c1737.bin](../assets/3d/porter/porters_surprise_3D028_dog-de27e4b1340c1737.bin) | 核准 T 字 GLB 分片 10 | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `dog.9` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE006 | [index.html](../index.html) | 即時庭院、七泡泡、風場、步行與尋寶試玩 |
| CODE007 | [assets/js/porter-details.js](../assets/js/porter-details.js) | 現有皮膚四掌肉球幾何及原叫聲音量包絡 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 3D 物件與貼圖 | [source/3d/porters_surprise_SRC001_paw_bark](../source/3d/porters_surprise_SRC001_paw_bark) | 原骨架加四掌肉球、原叫聲嘴部形變、實際點擊與音訊同步驗證 | 10 |
| 3D 物件與貼圖 | [source/3d/porters_surprise_SRC002_garden_chest](../source/3d/porters_surprise_SRC002_garden_chest) | 庭園寶箱建模與出圖程式 | 2 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
