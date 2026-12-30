# 20261223_meow_palm 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [meow_palm_IMG001_keyart.webp](../assets/images/ui/meow_palm_IMG001_keyart.webp) | 全畫面連續機台主選單主視覺 | 780×1560 | 不透明 · webp | `art.keyart.file` |
| IMG002 | [meow_palm_IMG002_marquee.webp](../assets/images/ui/meow_palm_IMG002_marquee.webp) | 拱形招牌 | 780×286 | 保留 alpha · webp | `art.marquee.file` |
| IMG003 | [meow_palm_IMG003_deck.webp](../assets/images/ui/meow_palm_IMG003_deck.webp) | 底部操作台（投幣、選場、紀錄、結算共用） | 780×476 | 保留 alpha · webp | `art.deck.file`、`art.records-deck.file`、`art.tray.file` |
| IMG004 | [meow_palm_IMG004_vault-shelf.webp](../assets/images/ui/meow_palm_IMG004_vault-shelf.webp) | 紋章收藏櫃 | 1200×600 | 不透明 · webp | `art.vault-shelf.file` |
| IMG005 | [meow_palm_IMG005_arena.webp](../assets/images/ui/meow_palm_IMG005_arena.webp) | 結算、抽寶、兌換背景 | 960×1357 | 不透明 · webp | `art.draw-stage.file`、`art.vault-stage.file` |
| IMG006 | [meow_palm_IMG006_count-wood.webp](../assets/images/ui/meow_palm_IMG006_count-wood.webp) | 結算木箱小圖 | 260×260 | 保留 alpha · webp | `art.count-wood.file` |
| IMG007 | [meow_palm_IMG007_count-gold.webp](../assets/images/ui/meow_palm_IMG007_count-gold.webp) | 結算金箱小圖 | 260×260 | 保留 alpha · webp | `art.count-gold.file` |
| IMG008 | [meow_palm_IMG008_count-rat.webp](../assets/images/ui/meow_palm_IMG008_count-rat.webp) | 結算用老鼠小圖（SRC047 R2） | 140×140 | 保留 alpha · webp | `art.count-rat.file` |
| IMG009 | [meow_palm_IMG009_banner.webp](../assets/images/ui/meow_palm_IMG009_banner.webp) | 結算與紀錄橫幅 | 1200×400 | 不透明 · webp | `art.records-hero.file` |
| IMG010 | [meow_palm_IMG010_shop-hero.webp](../assets/images/ui/meow_palm_IMG010_shop-hero.webp) | 商城橫幅 | 1200×400 | 不透明 · webp | `art.shop-hero.file` |
| IMG011 | [meow_palm_IMG011_pack-p1.webp](../assets/images/ui/meow_palm_IMG011_pack-p1.webp) | 1 枚方案圖 | 384×384 | 不透明 · webp | `art.pack-p1.file` |
| IMG012 | [meow_palm_IMG012_pack-p5.webp](../assets/images/ui/meow_palm_IMG012_pack-p5.webp) | 5 枚方案圖 | 384×384 | 不透明 · webp | `art.pack-p5.file` |
| IMG013 | [meow_palm_IMG013_pack-p12.webp](../assets/images/ui/meow_palm_IMG013_pack-p12.webp) | 12 枚方案圖 | 384×384 | 不透明 · webp | `art.pack-p12.file` |
| IMG014 | [meow_palm_IMG014_coin.webp](../assets/images/ui/meow_palm_IMG014_coin.webp) | 遊戲幣 | 152×152 | 保留 alpha · webp | `art.coin.file` |
| IMG015 | [meow_palm_IMG015_coin-slot.webp](../assets/images/ui/meow_palm_IMG015_coin-slot.webp) | 投幣口 | 600×224 | 保留 alpha · webp | `art.coin-slot.file` |
| IMG016 | [meow_palm_IMG016_start.webp](../assets/images/ui/meow_palm_IMG016_start.webp) | START 鈕底 | 344×344 | 保留 alpha · webp | `art.start.file` |
| IMG017 | [meow_palm_IMG017_stage-frame.webp](../assets/images/ui/meow_palm_IMG017_stage-frame.webp) | 選場大卡外框 | 692×498 | 保留 alpha · webp | `art.stage-frame.file` |
| IMG018 | [meow_palm_IMG018_arrow-l.webp](../assets/images/ui/meow_palm_IMG018_arrow-l.webp) | 左箭頭 | 88×128 | 保留 alpha · webp | `art.arrow-l.file` |
| IMG019 | [meow_palm_IMG019_arrow-r.webp](../assets/images/ui/meow_palm_IMG019_arrow-r.webp) | 右箭頭 | 88×128 | 保留 alpha · webp | `art.arrow-r.file` |
| IMG020 | [meow_palm_IMG020_portrait.webp](../assets/images/ui/meow_palm_IMG020_portrait.webp) | 喵喵頭像 | 92×92 | 保留 alpha · webp | `art.portrait.file` |
| IMG021 | [meow_palm_IMG021_skill-wave.webp](../assets/images/ui/meow_palm_IMG021_skill-wave.webp) | 喵掌波按鈕，一般（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-wave.file` |
| IMG022 | [meow_palm_IMG022_skill-beam.webp](../assets/images/ui/meow_palm_IMG022_skill-beam.webp) | 喵光波按鈕，一般（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-beam.file` |
| IMG024 | [meow_palm_IMG024_badge-bronze.webp](../assets/images/ui/meow_palm_IMG024_badge-bronze.webp) | 銅喵紋章（SRC063 R2） | 232×232 | 保留 alpha · webp | `art.badge-bronze.file`、`mall.defaultContent.prizes.2.icon` |
| IMG025 | [meow_palm_IMG025_badge-silver.webp](../assets/images/ui/meow_palm_IMG025_badge-silver.webp) | 銀喵紋章（SRC063 R2） | 232×232 | 保留 alpha · webp | `art.badge-silver.file`、`mall.defaultContent.prizes.1.icon` |
| IMG026 | [meow_palm_IMG026_badge-gold.webp](../assets/images/ui/meow_palm_IMG026_badge-gold.webp) | 金喵紋章（SRC063 R2） | 232×232 | 保留 alpha · webp | `art.badge-gold.file`、`mall.defaultContent.prizes.0.icon` |
| IMG027 | [meow_palm_IMG027_prize-closed.webp](../assets/images/ui/meow_palm_IMG027_prize-closed.webp) | 未開寶箱（靜態） | 232×232 | 保留 alpha · webp | `art.prize-closed.file` |
| IMG028 | [meow_palm_IMG028_prize-empty.webp](../assets/images/ui/meow_palm_IMG028_prize-empty.webp) | 空寶箱（靜態） | 232×232 | 保留 alpha · webp | `art.prize-empty.file` |
| IMG029 | [meow_palm_IMG029_card-street.webp](../assets/images/ui/meow_palm_IMG029_card-street.webp) | 美式街頭場景圖 | 680×440 | 不透明 · webp | `art.card-street.file` |
| IMG030 | [meow_palm_IMG030_card-gym.webp](../assets/images/ui/meow_palm_IMG030_card-gym.webp) | 練武場場景圖 | 680×440 | 不透明 · webp | `art.card-gym.file` |
| IMG031 | [meow_palm_IMG031_card-forest.webp](../assets/images/ui/meow_palm_IMG031_card-forest.webp) | 森林場景圖 | 680×440 | 不透明 · webp | `art.card-forest.file` |
| IMG032 | [meow_palm_IMG032_sound-on.webp](../assets/images/ui/meow_palm_IMG032_sound-on.webp) | 音效開 | 144×144 | 保留 alpha · webp | `art.sound-on.file` |
| IMG033 | [meow_palm_IMG033_sound-off.webp](../assets/images/ui/meow_palm_IMG033_sound-off.webp) | 音效關 | 144×144 | 保留 alpha · webp | `art.sound-off.file` |
| IMG034 | [meow_palm_IMG034_chip.webp](../assets/images/ui/meow_palm_IMG034_chip.webp) | 餘額底板 | 236×88 | 保留 alpha · webp | `art.chip.file` |
| IMG035 | [meow_palm_IMG035_nameplate.webp](../assets/images/ui/meow_palm_IMG035_nameplate.webp) | 場景名牌 | 388×80 | 保留 alpha · webp | `art.nameplate.file` |
| IMG036 | [meow_palm_IMG036_hud-top.webp](../assets/images/ui/meow_palm_IMG036_hud-top.webp) | 局內頂列 | 748×116 | 保留 alpha · webp | `art.hud-top.file` |
| IMG037 | [meow_palm_IMG037_hud-bottom.webp](../assets/images/ui/meow_palm_IMG037_hud-bottom.webp) | 局內底部面板 | 780×312 | 保留 alpha · webp | `art.hud-bottom.file` |
| IMG038 | [meow_palm_IMG038_time.webp](../assets/images/ui/meow_palm_IMG038_time.webp) | 時間底板 | 208×88 | 保留 alpha · webp | `art.time.file` |
| IMG039 | [meow_palm_IMG039_pause.webp](../assets/images/ui/meow_palm_IMG039_pause.webp) | 暫停鈕 | 88×88 | 保留 alpha · webp | `art.pause.file` |
| IMG040 | [meow_palm_IMG040_panel.webp](../assets/images/ui/meow_palm_IMG040_panel.webp) | 彈窗底 | 700×840 | 保留 alpha · webp | `art.panel.file` |
| IMG041 | [meow_palm_IMG041_button.webp](../assets/images/ui/meow_palm_IMG041_button.webp) | 主按鈕底 | 620×104 | 保留 alpha · webp | `art.button.file` |
| IMG042 | [meow_palm_IMG042_button-quiet.webp](../assets/images/ui/meow_palm_IMG042_button-quiet.webp) | 次按鈕底 | 620×104 | 保留 alpha · webp | `art.button-quiet.file` |
| IMG043 | [meow_palm_IMG043_title-en.webp](../assets/images/title/meow_palm_IMG043_title-en.webp) | en 遊戲字標（含肉球與底部刀光） | 834×360 | 保留 alpha · webp | `art.title.file.en` |
| IMG046 | [meow_palm_IMG046_title-zh.webp](../assets/images/title/meow_palm_IMG046_title-zh.webp) | zh 遊戲字標（含肉球與底部刀光） | 834×360 | 保留 alpha · webp | `art.title.file.zh` |
| IMG047 | [meow_palm_IMG047_chest-00.webp](../assets/images/chest/meow_palm_IMG047_chest-00.webp) | 開箱序列第 0 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.0` |
| IMG048 | [meow_palm_IMG048_chest-01.webp](../assets/images/chest/meow_palm_IMG048_chest-01.webp) | 開箱序列第 1 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.1` |
| IMG049 | [meow_palm_IMG049_chest-02.webp](../assets/images/chest/meow_palm_IMG049_chest-02.webp) | 開箱序列第 2 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.2` |
| IMG050 | [meow_palm_IMG050_chest-03.webp](../assets/images/chest/meow_palm_IMG050_chest-03.webp) | 開箱序列第 3 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.3` |
| IMG051 | [meow_palm_IMG051_chest-04.webp](../assets/images/chest/meow_palm_IMG051_chest-04.webp) | 開箱序列第 4 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.4` |
| IMG052 | [meow_palm_IMG052_chest-05.webp](../assets/images/chest/meow_palm_IMG052_chest-05.webp) | 開箱序列第 5 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.5` |
| IMG053 | [meow_palm_IMG053_chest-06.webp](../assets/images/chest/meow_palm_IMG053_chest-06.webp) | 開箱序列第 6 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.6` |
| IMG054 | [meow_palm_IMG054_chest-07.webp](../assets/images/chest/meow_palm_IMG054_chest-07.webp) | 開箱序列第 7 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.7` |
| IMG055 | [meow_palm_IMG055_chest-08.webp](../assets/images/chest/meow_palm_IMG055_chest-08.webp) | 開箱序列第 8 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.8` |
| IMG056 | [meow_palm_IMG056_chest-09.webp](../assets/images/chest/meow_palm_IMG056_chest-09.webp) | 開箱序列第 9 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.9` |
| IMG057 | [meow_palm_IMG057_chest-10.webp](../assets/images/chest/meow_palm_IMG057_chest-10.webp) | 開箱序列第 10 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.10` |
| IMG058 | [meow_palm_IMG058_chest-11.webp](../assets/images/chest/meow_palm_IMG058_chest-11.webp) | 開箱序列第 11 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.11` |
| IMG059 | [meow_palm_IMG059_chest-12.webp](../assets/images/chest/meow_palm_IMG059_chest-12.webp) | 開箱序列第 12 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.12` |
| IMG060 | [meow_palm_IMG060_chest-13.webp](../assets/images/chest/meow_palm_IMG060_chest-13.webp) | 開箱序列第 13 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.13` |
| IMG061 | [meow_palm_IMG061_chest-14.webp](../assets/images/chest/meow_palm_IMG061_chest-14.webp) | 開箱序列第 14 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.14` |
| IMG062 | [meow_palm_IMG062_chest-15.webp](../assets/images/chest/meow_palm_IMG062_chest-15.webp) | 開箱序列第 15 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.15` |
| IMG063 | [meow_palm_IMG063_chest-16.webp](../assets/images/chest/meow_palm_IMG063_chest-16.webp) | 開箱序列第 16 格（共 17 格，0 關、16 全開） | 480×480 | 保留 alpha · webp | `art.chest.file.16` |
| IMG064 | [meow_palm_IMG064_mall-single.webp](../assets/images/mall/meow_palm_IMG064_mall-single.webp) | CMS 商城方案 1 枚（SRC037） | 768×512 | 不透明 · webp | `mall.mallProducts.single` |
| IMG065 | [meow_palm_IMG065_mall-ten.webp](../assets/images/mall/meow_palm_IMG065_mall-ten.webp) | CMS 商城方案 12 枚（SRC037） | 768×512 | 不透明 · webp | `mall.mallProducts.ten` |
| IMG066 | [meow_palm_IMG066_mall-value.webp](../assets/images/mall/meow_palm_IMG066_mall-value.webp) | CMS 商城方案 30 枚（SRC037） | 768×512 | 不透明 · webp | `mall.mallProducts.value` |
| IMG067 | [meow_palm_IMG067_mall-vip.webp](../assets/images/mall/meow_palm_IMG067_mall-vip.webp) | CMS 商城方案 50 枚（SRC037） | 768×512 | 不透明 · webp | `mall.mallProducts.vip` |
| IMG068 | [meow_palm_IMG068_cover.webp](../assets/images/share/meow_palm_IMG068_cover.webp) | CMS 活動卡與活動頁主圖（SRC037） | 1280×832 | 不透明 · webp | `mall.cover` |
| IMG069 | [meow_palm_IMG069_rail-top-street.webp](../assets/images/ui/meow_palm_IMG069_rail-top-street.webp) | 美式街頭戰鬥上框，無字（SRC039） | 941×168 | 保留 alpha · webp | `art.rail-top-street.file` |
| IMG070 | [meow_palm_IMG070_rail-bottom-street.webp](../assets/images/ui/meow_palm_IMG070_rail-bottom-street.webp) | 美式街頭戰鬥下框，無字無招式鈕（SRC039） | 941×358 | 保留 alpha · webp | `art.rail-bottom-street.file` |
| IMG071 | [meow_palm_IMG071_rail-top-gym.webp](../assets/images/ui/meow_palm_IMG071_rail-top-gym.webp) | 練武場戰鬥上框，無字（SRC039） | 941×168 | 保留 alpha · webp | `art.rail-top-gym.file` |
| IMG072 | [meow_palm_IMG072_rail-bottom-gym.webp](../assets/images/ui/meow_palm_IMG072_rail-bottom-gym.webp) | 練武場戰鬥下框，無字無招式鈕（SRC039） | 941×358 | 保留 alpha · webp | `art.rail-bottom-gym.file` |
| IMG073 | [meow_palm_IMG073_rail-top-forest.webp](../assets/images/ui/meow_palm_IMG073_rail-top-forest.webp) | 森林戰鬥上框，無字（SRC039） | 941×168 | 保留 alpha · webp | `art.rail-top-forest.file` |
| IMG074 | [meow_palm_IMG074_rail-bottom-forest.webp](../assets/images/ui/meow_palm_IMG074_rail-bottom-forest.webp) | 森林戰鬥下框，無字無招式鈕（SRC039） | 941×358 | 保留 alpha · webp | `art.rail-bottom-forest.file` |
| IMG075 | [meow_palm_IMG075_skill-flurry-gold.webp](../assets/images/ui/meow_palm_IMG075_skill-flurry-gold.webp) | 喵亂打按鈕，一般（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-flurry.file` |
| IMG076 | [meow_palm_IMG076_load-gym.webp](../assets/images/ui/meow_palm_IMG076_load-gym.webp) | 練武場載入畫面（SRC033） | 780×1688 | 不透明 · webp | `world.posters.gym` |
| IMG077 | [meow_palm_IMG077_load-street.webp](../assets/images/ui/meow_palm_IMG077_load-street.webp) | 街頭載入畫面（SRC033） | 780×1688 | 不透明 · webp | `world.posters.street` |
| IMG078 | [meow_palm_IMG078_load-forest.webp](../assets/images/ui/meow_palm_IMG078_load-forest.webp) | 森林載入畫面（SRC033） | 780×1688 | 不透明 · webp | `world.posters.forest` |
| IMG098 | [meow_palm_IMG098_rail-face-street.webp](../assets/images/ui/meow_palm_IMG098_rail-face-street.webp) | 戰鬥上框頭像（street，SRC002 核定稿裁切） | 170×168 | 不透明 · webp | `art.rail-face-street.file` |
| IMG099 | [meow_palm_IMG099_rail-face-gym.webp](../assets/images/ui/meow_palm_IMG099_rail-face-gym.webp) | 戰鬥上框頭像（gym，SRC002 核定稿裁切） | 170×168 | 不透明 · webp | `art.rail-face-gym.file` |
| IMG100 | [meow_palm_IMG100_rail-face-forest.webp](../assets/images/ui/meow_palm_IMG100_rail-face-forest.webp) | 戰鬥上框頭像（forest，SRC002 核定稿裁切） | 170×168 | 不透明 · webp | `art.rail-face-forest.file` |
| IMG095 | [meow_palm_IMG095_skill-wave-pressed.webp](../assets/images/ui/meow_palm_IMG095_skill-wave-pressed.webp) | 喵掌波按鈕，按下（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-wave-pressed.file` |
| IMG096 | [meow_palm_IMG096_skill-beam-pressed.webp](../assets/images/ui/meow_palm_IMG096_skill-beam-pressed.webp) | 喵光波按鈕，按下（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-beam-pressed.file` |
| IMG097 | [meow_palm_IMG097_skill-flurry-pressed.webp](../assets/images/ui/meow_palm_IMG097_skill-flurry-pressed.webp) | 喵亂打按鈕，按下（SRC039） | 288×288 | 保留 alpha · webp | `art.skill-flurry-pressed.file` |
| IMG080 | [meow_palm_IMG080_nav.webp](../assets/images/ui/meow_palm_IMG080_nav.webp) | 底部五分頁金屬底板（SRC037） | 1170×216 | 不透明 · webp | `art.nav.file` |
| IMG081 | [meow_palm_IMG081_tab-home.webp](../assets/images/ui/meow_palm_IMG081_tab-home.webp) | 分頁圖示 home（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-home.file` |
| IMG082 | [meow_palm_IMG082_tab-home-on.webp](../assets/images/ui/meow_palm_IMG082_tab-home-on.webp) | 分頁圖示 home（選中）（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-home-on.file` |
| IMG083 | [meow_palm_IMG083_tab-history.webp](../assets/images/ui/meow_palm_IMG083_tab-history.webp) | 分頁圖示 history（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-history.file` |
| IMG084 | [meow_palm_IMG084_tab-history-on.webp](../assets/images/ui/meow_palm_IMG084_tab-history-on.webp) | 分頁圖示 history（選中）（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-history-on.file` |
| IMG085 | [meow_palm_IMG085_tab-collection.webp](../assets/images/ui/meow_palm_IMG085_tab-collection.webp) | 分頁圖示 collection（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-collection.file` |
| IMG086 | [meow_palm_IMG086_tab-collection-on.webp](../assets/images/ui/meow_palm_IMG086_tab-collection-on.webp) | 分頁圖示 collection（選中）（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-collection-on.file` |
| IMG087 | [meow_palm_IMG087_tab-rules.webp](../assets/images/ui/meow_palm_IMG087_tab-rules.webp) | 分頁圖示 rules（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-rules.file` |
| IMG088 | [meow_palm_IMG088_tab-rules-on.webp](../assets/images/ui/meow_palm_IMG088_tab-rules-on.webp) | 分頁圖示 rules（選中）（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-rules-on.file` |
| IMG089 | [meow_palm_IMG089_tab-settings.webp](../assets/images/ui/meow_palm_IMG089_tab-settings.webp) | 分頁圖示 settings（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-settings.file` |
| IMG090 | [meow_palm_IMG090_tab-settings-on.webp](../assets/images/ui/meow_palm_IMG090_tab-settings-on.webp) | 分頁圖示 settings（選中）（SRC037） | 128×128 | 保留 alpha · webp | `art.tab-settings-on.file` |
| IMG091 | [meow_palm_IMG091_gate-panel.webp](../assets/images/ui/meow_palm_IMG091_gate-panel.webp) | 載入與失敗框（SRC037） | 1008×588 | 保留 alpha · webp | `art.gate-panel.file` |
| IMG092 | [meow_palm_IMG092_gate-title.webp](../assets/images/ui/meow_palm_IMG092_gate-title.webp) | 載入與失敗的紅色標題牌（SRC037） | 759×165 | 保留 alpha · webp | `art.gate-title.file` |
| IMG093 | [meow_palm_IMG093_stick.webp](../assets/images/ui/meow_palm_IMG093_stick.webp) | 移動搖桿底座（SRC037） | 246×246 | 保留 alpha · webp | `art.stick.file` |
| IMG094 | [meow_palm_IMG094_stick-knob.webp](../assets/images/ui/meow_palm_IMG094_stick-knob.webp) | 移動搖桿球頭（SRC037） | 152×152 | 保留 alpha · webp | `art.stick-knob.file` |
| IMG101 | [meow_palm_IMG101_view-lens.svg](../assets/images/ui/meow_palm_IMG101_view-lens.svg) | 視角鈕：光學鏡頭，切到後方視角（SRC043） | 96×96 | 透明 · svg | `viewKey.lens` |
| IMG102 | [meow_palm_IMG102_view-aim.svg](../assets/images/ui/meow_palm_IMG102_view-aim.svg) | 視角鈕：準心，切回第一人稱（SRC043） | 96×96 | 透明 · svg | `viewKey.sight` |
| IMG103 | [meow_palm_IMG103_tally-count.webp](../assets/images/ui/meow_palm_IMG103_tally-count.webp) | 結算計數列深藍織紋金屬底板 | 656×148 | 保留 alpha · webp | `art.records-row.file`、`art.tally-count.file` |
| IMG104 | [meow_palm_IMG104_tally-draws.webp](../assets/images/ui/meow_palm_IMG104_tally-draws.webp) | 結算獲得抽數紅漆金邊底板 | 656×88 | 保留 alpha · webp | `art.tally-draws.file` |
| IMG105 | [meow_palm_IMG105_tally-carry.webp](../assets/images/ui/meow_palm_IMG105_tally-carry.webp) | 結算保留分數深藍金邊底板 | 656×88 | 保留 alpha · webp | `art.records-tab.file`、`art.tally-carry.file` |
| IMG106 | [meow_palm_IMG106_result-full.webp](../assets/images/ui/meow_palm_IMG106_result-full.webp) | 全畫面連續結算得分舞台主視覺 | 780×1482 | 不透明 · webp | `art.result-full.file` |
| IMG107 | [meow_palm_IMG107_credit-ticket.webp](../assets/images/ui/meow_palm_IMG107_credit-ticket.webp) | 短版金屬貓印 CREDIT 票根（SRC052 R2） | 760×391 | 保留 alpha · webp | `art.credit-ticket.file` |
| IMG108 | [meow_palm_IMG108_records-full.webp](../assets/images/ui/meow_palm_IMG108_records-full.webp) | 連續全畫面遊戲紀錄機台（SRC052 R2） | 780×1285 | 不透明 · webp | `art.records-full.file` |
| IMG109 | [meow_palm_IMG109_item-time.webp](../assets/images/ui/meow_palm_IMG109_item-time.webp) | 玩法說明圖示：加時間鬧鐘（SRC055，核定設計圖去背） | 192×192 | 保留 alpha · webp | `art.item-time.file` |
| IMG110 | [meow_palm_IMG110_item-mp.webp](../assets/images/ui/meow_palm_IMG110_item-mp.webp) | 玩法說明圖示：加 MP 能量罐（SRC055，核定設計圖去背） | 192×192 | 保留 alpha · webp | `art.item-mp.file` |
| IMG111 | [meow_palm_IMG111_item-score.webp](../assets/images/ui/meow_palm_IMG111_item-score.webp) | 玩法說明圖示：加分星星（SRC055，核定設計圖去背） | 192×192 | 保留 alpha · webp | `art.item-score.file` |
| IMG112 | [meow_palm_IMG112_item-lady.webp](../assets/images/ui/meow_palm_IMG112_item-lady.webp) | 玩法說明圖示：美女貓（扣分）（SRC055，核定設計圖去背） | 192×192 | 保留 alpha · webp | `art.item-lady.file` |
| IMG113 | [meow_palm_IMG113_item-rat.webp](../assets/images/ui/meow_palm_IMG113_item-rat.webp) | 玩法說明圖示：老鼠（扣分）（SRC055，核定設計圖去背） | 192×192 | 保留 alpha · webp | `art.item-rat.file` |
| IMG114 | [meow_palm_IMG114_party-dot.webp](../assets/images/ui/meow_palm_IMG114_party-dot.webp) | 派對節奏圓點：一般，也作解說圖示（SRC057 P4） | 256×256 | 保留 alpha · webp | `party.dots.art.dot`、`art.item-dot.file` |
| IMG115 | [meow_palm_IMG115_party-dot-hit.webp](../assets/images/ui/meow_palm_IMG115_party-dot-hit.webp) | 派對節奏圓點：被打中（SRC057 P4） | 256×256 | 保留 alpha · webp | `party.dots.art.hit` |
| IMG116 | [meow_palm_IMG116_mode-badge-challenge.webp](../assets/images/ui/meow_palm_IMG116_mode-badge-challenge.webp) | 挑戰模式標章，戰鬥中上方（SRC059 M1） | 480×180 | 保留 alpha · webp | `art.mode-badge-challenge.file` |
| IMG117 | [meow_palm_IMG117_mode-normal.webp](../assets/images/ui/meow_palm_IMG117_mode-normal.webp) | 選場模式鍵：一般，未選（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-normal.file` |
| IMG118 | [meow_palm_IMG118_mode-normal-on.webp](../assets/images/ui/meow_palm_IMG118_mode-normal-on.webp) | 選場模式鍵：一般，選中（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-normal-on.file` |
| IMG119 | [meow_palm_IMG119_mode-challenge.webp](../assets/images/ui/meow_palm_IMG119_mode-challenge.webp) | 選場模式鍵：挑戰，未選（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-challenge.file` |
| IMG120 | [meow_palm_IMG120_mode-challenge-on.webp](../assets/images/ui/meow_palm_IMG120_mode-challenge-on.webp) | 選場模式鍵：挑戰，選中（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-challenge-on.file` |
| IMG121 | [meow_palm_IMG121_mode-party.webp](../assets/images/ui/meow_palm_IMG121_mode-party.webp) | 選場模式鍵：派對，未選（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-party.file` |
| IMG122 | [meow_palm_IMG122_mode-party-on.webp](../assets/images/ui/meow_palm_IMG122_mode-party-on.webp) | 選場模式鍵：派對，選中（SRC059 M3） | 560×132 | 保留 alpha · webp | `art.mode-party-on.file` |
| IMG123 | [meow_palm_IMG123_party-ticket.webp](../assets/images/ui/meow_palm_IMG123_party-ticket.webp) | 派對門票（SRC059 M4） | 520×281 | 保留 alpha · webp | `art.party-ticket.file` |
| IMG124 | [meow_palm_IMG124_party-ticket-own.webp](../assets/images/ui/meow_palm_IMG124_party-ticket-own.webp) | 派對門票：已持有（SRC059 M4） | 520×281 | 保留 alpha · webp | `art.party-ticket-own.file` |
| IMG125 | [meow_palm_IMG125_ladder-rail.webp](../assets/images/ui/meow_palm_IMG125_ladder-rail.webp) | 派對連擊階段條（SRC063） | 1280×220 | 保留 alpha · webp | `art.ladder-rail.file` |
| IMG126 | [meow_palm_IMG126_ladder-next.webp](../assets/images/ui/meow_palm_IMG126_ladder-next.webp) | 階段獎座：下一階（SRC063） | 192×192 | 保留 alpha · webp | `art.ladder-next.file` |
| IMG127 | [meow_palm_IMG127_ladder-done.webp](../assets/images/ui/meow_palm_IMG127_ladder-done.webp) | 階段獎座：已達成（SRC063） | 192×192 | 保留 alpha · webp | `art.ladder-done.file` |
| IMG128 | [meow_palm_IMG128_card-party.webp](../assets/images/ui/meow_palm_IMG128_card-party.webp) | 選場第四場景：電音派對，已解鎖（SRC057 P2） | 680×440 | 不透明 · webp | `world.posters.party`、`art.card-party.file` |
| IMG129 | [meow_palm_IMG129_card-party-locked.webp](../assets/images/ui/meow_palm_IMG129_card-party-locked.webp) | 選場第四場景：電音派對，上鎖（SRC057 P2） | 680×440 | 不透明 · webp | `art.card-party-locked.file` |
| IMG130 | [meow_palm_IMG130_rail-top-party.webp](../assets/images/ui/meow_palm_IMG130_rail-top-party.webp) | 派對戰鬥上框（SRC062） | 941×168 | 透明 · webp | `art.rail-top-party.file` |
| IMG131 | [meow_palm_IMG131_rail-bottom-party.webp](../assets/images/ui/meow_palm_IMG131_rail-bottom-party.webp) | 派對戰鬥下框（SRC062） | 941×358 | 透明 · webp | `art.rail-bottom-party.file` |
| IMG132 | [meow_palm_IMG132_ladder-locked.webp](../assets/images/ui/meow_palm_IMG132_ladder-locked.webp) | 階段獎座：未達成（SRC063） | 192×192 | 透明 · webp | `art.ladder-locked.file` |
| IMG133 | [meow_palm_IMG133_ladder-fill.webp](../assets/images/ui/meow_palm_IMG133_ladder-fill.webp) | 階段條能量（SRC063） | 1200×40 | 透明 · webp | `art.ladder-fill.file` |
| IMG134 | [meow_palm_IMG134_item-auto.webp](../assets/images/ui/meow_palm_IMG134_item-auto.webp) | 解說圖示：自動連打（SRC068 正式圖） | 256×256 | 保留 alpha · webp | `art.item-auto.file` |
| IMG135 | [meow_palm_IMG135_party-dot-large.webp](../assets/images/ui/meow_palm_IMG135_party-dot-large.webp) | 派對節奏圓點：大圓點（SRC057 P4） | 320×320 | 保留 alpha · webp | `party.dots.art.big` |
| IMG136 | [meow_palm_IMG136_combo-guard.webp](../assets/images/ui/meow_palm_IMG136_combo-guard.webp) | 派對：連擊豁免剩餘數量圖示（SRC064） | 256×256 | 保留 alpha · webp | `art.combo-guard.file` |
| IMG137 | [meow_palm_IMG137_fold-arrow.webp](../assets/images/ui/meow_palm_IMG137_fold-arrow.webp) | 玩法說明：展開箭頭（SRC066） | 256×256 | 保留 alpha · webp | `art.fold-arrow.file` |
| IMG138 | [meow_palm_IMG138_ui-modal-panel.webp](../assets/images/ui/meow_palm_IMG138_ui-modal-panel.webp) | 暫停視窗框（AR-088 預覽） | 700×530 | 保留 alpha · webp | `ui.modal-panel` |
| IMG139 | [meow_palm_IMG139_ui-modal-title.webp](../assets/images/ui/meow_palm_IMG139_ui-modal-title.webp) | 暫停標題牌（AR-088 預覽） | 600×92 | 保留 alpha · webp | `ui.modal-title` |
| IMG140 | [meow_palm_IMG140_ui-setting-row.webp](../assets/images/ui/meow_palm_IMG140_ui-setting-row.webp) | 設定列（AR-088 預覽） | 600×100 | 保留 alpha · webp | `ui.setting-row` |
| IMG141 | [meow_palm_IMG141_ui-settings-panel.webp](../assets/images/ui/meow_palm_IMG141_ui-settings-panel.webp) | 設定面板框（AR-088 預覽） | 700×430 | 保留 alpha · webp | `ui.settings-panel` |
| IMG142 | [meow_palm_IMG142_ui-button-primary-normal.webp](../assets/images/ui/meow_palm_IMG142_ui-button-primary-normal.webp) | 主要鍵，一般（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-primary` |
| IMG143 | [meow_palm_IMG143_ui-button-primary-pressed.webp](../assets/images/ui/meow_palm_IMG143_ui-button-primary-pressed.webp) | 主要鍵，按下（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-primary-pressed` |
| IMG144 | [meow_palm_IMG144_ui-button-primary-disabled.webp](../assets/images/ui/meow_palm_IMG144_ui-button-primary-disabled.webp) | 主要鍵，停用（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-primary-disabled` |
| IMG145 | [meow_palm_IMG145_ui-button-secondary-normal.webp](../assets/images/ui/meow_palm_IMG145_ui-button-secondary-normal.webp) | 次要鍵，一般（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-secondary` |
| IMG146 | [meow_palm_IMG146_ui-button-secondary-pressed.webp](../assets/images/ui/meow_palm_IMG146_ui-button-secondary-pressed.webp) | 次要鍵，按下（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-secondary-pressed` |
| IMG147 | [meow_palm_IMG147_ui-button-secondary-disabled.webp](../assets/images/ui/meow_palm_IMG147_ui-button-secondary-disabled.webp) | 次要鍵，停用（AR-088 預覽） | 620×108 | 保留 alpha · webp | `ui.button-secondary-disabled` |
| IMG148 | [meow_palm_IMG148_ui-button-quiet-normal.webp](../assets/images/ui/meow_palm_IMG148_ui-button-quiet-normal.webp) | 安靜鍵，一般（AR-088 預覽） | 188×88 | 保留 alpha · webp | `ui.button-quiet` |
| IMG149 | [meow_palm_IMG149_ui-button-quiet-pressed.webp](../assets/images/ui/meow_palm_IMG149_ui-button-quiet-pressed.webp) | 安靜鍵，按下（AR-088 預覽） | 188×88 | 保留 alpha · webp | `ui.button-quiet-pressed` |
| IMG150 | [meow_palm_IMG150_ui-tab-selected.webp](../assets/images/ui/meow_palm_IMG150_ui-tab-selected.webp) | 紀錄分頁，選中（AR-088 預覽） | 212×91 | 保留 alpha · webp | `ui.tab-selected` |
| IMG151 | [meow_palm_IMG151_ui-tab-unselected.webp](../assets/images/ui/meow_palm_IMG151_ui-tab-unselected.webp) | 紀錄分頁，未選（AR-088 預覽） | 212×91 | 保留 alpha · webp | `ui.tab-unselected` |
| IMG152 | [meow_palm_IMG152_ui-field-normal.webp](../assets/images/ui/meow_palm_IMG152_ui-field-normal.webp) | 篩選欄，一般（AR-088 預覽） | 320×92 | 保留 alpha · webp | `ui.field` |
| IMG153 | [meow_palm_IMG153_ui-field-focus.webp](../assets/images/ui/meow_palm_IMG153_ui-field-focus.webp) | 篩選欄，焦點（AR-088 預覽） | 320×92 | 保留 alpha · webp | `ui.field-focus` |
| IMG154 | [meow_palm_IMG154_ui-record-score-row-normal.webp](../assets/images/ui/meow_palm_IMG154_ui-record-score-row-normal.webp) | 戰績列，一般（AR-088 預覽） | 680×160 | 保留 alpha · webp | `ui.record-score-row` |
| IMG155 | [meow_palm_IMG155_ui-record-score-row-pressed.webp](../assets/images/ui/meow_palm_IMG155_ui-record-score-row-pressed.webp) | 戰績列，按下（AR-088 預覽） | 680×160 | 保留 alpha · webp | `ui.record-score-row-pressed` |
| IMG156 | [meow_palm_IMG156_ui-history-no-records.webp](../assets/images/ui/meow_palm_IMG156_ui-history-no-records.webp) | 紀錄空狀態票根機（AR-088 預覽） | 420×300 | 保留 alpha · webp | `ui.history-no-records` |
| IMG157 | [meow_palm_IMG157_ui-glyph-chevron.webp](../assets/images/ui/meow_palm_IMG157_ui-glyph-chevron.webp) | 下拉箭頭（AR-088 預覽） | 72×46 | 保留 alpha · webp | `ui.glyph-chevron` |
| IMG158 | [meow_palm_IMG158_ui-glyph-calendar.webp](../assets/images/ui/meow_palm_IMG158_ui-glyph-calendar.webp) | 日期圖示（AR-088 預覽） | 72×70 | 保留 alpha · webp | `ui.glyph-calendar` |
| IMG159 | [meow_palm_IMG159_ui-switch-off.webp](../assets/images/ui/meow_palm_IMG159_ui-switch-off.webp) | 設定開關，關（AR-088 預覽） | 220×78 | 保留 alpha · webp | `ui.switch-off` |
| IMG160 | [meow_palm_IMG160_ui-switch-on.webp](../assets/images/ui/meow_palm_IMG160_ui-switch-on.webp) | 設定開關，開（AR-088 預覽） | 220×78 | 保留 alpha · webp | `ui.switch-on` |
| IMG161 | [meow_palm_IMG161_title-ko.webp](../assets/images/title/meow_palm_IMG161_title-ko.webp) | 韓文活動字標 | 834×360 | 保留 alpha · webp | `art.title.file.ko` |
| IMG162 | [meow_palm_IMG162_title-th.webp](../assets/images/title/meow_palm_IMG162_title-th.webp) | 泰文活動字標 | 834×360 | 保留 alpha · webp | `art.title.file.th` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| BGM001 | [meow_palm_BGM001_menu.mp3](../assets/music/meow_palm_BGM001_menu.mp3) | 選單配樂（SRC026，去封面並裁去循環後的尾段） | 47.832 秒 | 音訊依音量配置；不得削波 · mp3 | `music.menu.src` |
| BGM002 | [meow_palm_BGM002_street.mp3](../assets/music/meow_palm_BGM002_street.mp3) | 街頭配樂（SRC026，去封面並裁去循環後的尾段） | 39.624 秒 | 音訊依音量配置；不得削波 · mp3 | `music.street.src` |
| BGM003 | [meow_palm_BGM003_gym.mp3](../assets/music/meow_palm_BGM003_gym.mp3) | 練武場配樂（SRC026，去封面並裁去循環後的尾段） | 63.84 秒 | 音訊依音量配置；不得削波 · mp3 | `music.gym.src` |
| BGM004 | [meow_palm_BGM004_forest.mp3](../assets/music/meow_palm_BGM004_forest.mp3) | 森林配樂（SRC026，去封面並裁去循環後的尾段） | 62.232 秒 | 音訊依音量配置；不得削波 · mp3 | `music.forest.src` |
| BGM005 | [meow_palm_BGM005_party.mp3](../assets/music/meow_palm_BGM005_party.mp3) | 電音派對配樂（SRC064，第 24～84 小節，135.04 BPM） | 106.885 秒 | 音訊依音量配置；不得削波 · mp3 | `music.party.src` |
| BGM006 | [meow_palm_BGM006_result.mp3](../assets/music/meow_palm_BGM006_result.mp3) | 結算短曲，播一次（SRC067） | 7.488 秒 | 音訊依音量配置；不得削波 · mp3 | `music.result.src` |

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [meow_palm_SFX001_ui-tap.mp3](../assets/sounds/meow_palm_SFX001_ui-tap.mp3) | 按鈕（候選，待試聽） | 0.183 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.tap.files.0` |
| SFX002 | [meow_palm_SFX002_coin-in.mp3](../assets/sounds/meow_palm_SFX002_coin-in.mp3) | 投幣成功、買到遊戲幣、紋章換 CREDIT：硬幣落下（SRC045，CC0） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.coin.files.0` |
| SFX004 | [meow_palm_SFX004_palm-whoosh.mp3](../assets/sounds/meow_palm_SFX004_palm-whoosh.mp3) | 每次出掌（候選，待試聽） | 0.392 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.whoosh.files.0` |
| SFX005 | [meow_palm_SFX005_crate-break-1.mp3](../assets/sounds/meow_palm_SFX005_crate-break-1.mp3) | 木箱破（使用者提供，第 一 下） | 0.758 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wood.files.0` |
| SFX006 | [meow_palm_SFX006_crate-break-2.mp3](../assets/sounds/meow_palm_SFX006_crate-break-2.mp3) | 木箱破（使用者提供，第 二 下） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wood.files.1` |
| SFX008 | [meow_palm_SFX008_gold-chime.mp3](../assets/sounds/meow_palm_SFX008_gold-chime.mp3) | 金箱加成（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.gold.files.0` |
| SFX009 | [meow_palm_SFX009_mouse-squeak.mp3](../assets/sounds/meow_palm_SFX009_mouse-squeak.mp3) | 使用者提供老鼠尖叫，誤擊老鼠（SRC053） | 2.194 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.rat.files.0` |
| SFX010 | [meow_palm_SFX010_palm-wave.mp3](../assets/sounds/meow_palm_SFX010_palm-wave.mp3) | 喵掌波（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wave.files.0` |
| SFX011 | [meow_palm_SFX011_meow-beam.mp3](../assets/sounds/meow_palm_SFX011_meow-beam.mp3) | 喵光波（候選，待試聽） | 1.332 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.beam.files.0` |
| SFX012 | [meow_palm_SFX012_flurry-open.mp3](../assets/sounds/meow_palm_SFX012_flurry-open.mp3) | 喵亂打起手（候選，待試聽） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.flurry.files.0` |
| SFX013 | [meow_palm_SFX013_last-ten.mp3](../assets/sounds/meow_palm_SFX013_last-ten.mp3) | 最後 10 秒倒數（候選，待試聽） | 0.287 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.last.files.0` |
| SFX014 | [meow_palm_SFX014_round-end.mp3](../assets/sounds/meow_palm_SFX014_round-end.mp3) | 時間到（候選，待試聽） | 3.03 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.end.files.0` |
| SFX015 | [meow_palm_SFX015_badge.mp3](../assets/sounds/meow_palm_SFX015_badge.mp3) | 抽到紋章（候選，待試聽） | 1.541 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.badge.files.0` |
| SFX016 | [meow_palm_SFX016_empty-box.mp3](../assets/sounds/meow_palm_SFX016_empty-box.mp3) | 抽到空箱（候選，待試聽） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.empty.files.0` |
| SFX017 | [meow_palm_SFX017_impact-1.wav](../assets/sounds/meow_palm_SFX017_impact-1.wav) | 喵掌命中悶響 1（SRC025） | 0.5 秒 | 音訊依音量配置；不得削波 · wav | `sounds.impact.files.0` |
| SFX018 | [meow_palm_SFX018_impact-2.wav](../assets/sounds/meow_palm_SFX018_impact-2.wav) | 喵掌命中悶響 2（SRC025） | 0.5 秒 | 音訊依音量配置；不得削波 · wav | `sounds.impact.files.1` |
| SFX019 | [meow_palm_SFX019_wood-crack.wav](../assets/sounds/meow_palm_SFX019_wood-crack.wav) | 木箱斷裂（SRC025） | 0.3 秒 | 音訊依音量配置；不得削波 · wav | `sounds.crack.files.0` |
| SFX020 | [meow_palm_SFX020_gold-chisel-1.wav](../assets/sounds/meow_palm_SFX020_gold-chisel-1.wav) | 金箱敲擊 1（SRC025） | 1.2 秒 | 音訊依音量配置；不得削波 · wav | `sounds.chisel.files.0` |
| SFX021 | [meow_palm_SFX021_gold-chisel-2.wav](../assets/sounds/meow_palm_SFX021_gold-chisel-2.wav) | 金箱敲擊 2（SRC025） | 2 秒 | 音訊依音量配置；不得削波 · wav | `sounds.chisel.files.1` |
| SFX024 | [meow_palm_SFX024_duel-green-orb.mp3](../assets/sounds/meow_palm_SFX024_duel-green-orb.mp3) | 命中音・巨靈鬥氣綠寶玉命中原音（普攻、光波、亂打共用） | 0.34 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.duelHit.files.0` |
| SFX025 | [meow_palm_SFX025_count-tick.wav](../assets/sounds/meow_palm_SFX025_count-tick.wav) | 開局倒數 3、2、1（SRC041） | 0.31 秒 | 音訊依音量配置；不得削波 · wav | `sounds.count.files.0` |
| SFX026 | [meow_palm_SFX026_round-go.wav](../assets/sounds/meow_palm_SFX026_round-go.wav) | 戰鬥開始（SRC041） | 1.05 秒 | 音訊依音量配置；不得削波 · wav | `sounds.start.files.0` |
| SFX027 | [meow_palm_SFX027_lady-scream.wav](../assets/sounds/meow_palm_SFX027_lady-scream.wav) | 使用者提供女人尖叫，誤擊美女貓（SRC053） | 1.33 秒 | 音訊依音量配置；不得削波 · wav | `sounds.lady.files.0` |
| SFX028 | [meow_palm_SFX028_wave-voice.mp3](../assets/sounds/meow_palm_SFX028_wave-voice.mp3) | 使用者提供喵掌波配音（SRC054） | 0.96 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.waveVoice.files.0` |
| SFX029 | [meow_palm_SFX029_flurry-voice.mp3](../assets/sounds/meow_palm_SFX029_flurry-voice.mp3) | 使用者提供喵亂打配音（SRC054） | 7.236 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.flurryVoice.files.0` |
| SFX030 | [meow_palm_SFX030_beat-hit.mp3](../assets/sounds/meow_palm_SFX030_beat-hit.mp3) | 電音派對：打中節奏圓點的鼓點（SRC065，使用者提供） | 0.96 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.beat.files.0`、`sounds.beatSmall.files.0` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VFX001 | [meow_palm_VFX001_hit-star.webp](../assets/effects/meow_palm_VFX001_hit-star.webp) | 命中星爆，橫排 9 格 | 2448×272 | 保留 alpha · webp | `impact.star` |
| VFX002 | [meow_palm_VFX002_center-arc.webp](../assets/effects/meow_palm_VFX002_center-arc.webp) | 命中電弧，橫排 9 格 | 3456×290 | 保留 alpha · webp | `impact.arc` |
| VFX003 | [meow_palm_VFX003_cross.webp](../assets/effects/meow_palm_VFX003_cross.webp) | 喵亂打・黃色交叉撞擊轉藍白星芒，15 格 | 1500×900 | 保留 alpha · webp | `impact.cross` |
| VFX004 | [meow_palm_VFX004_angle.webp](../assets/effects/meow_palm_VFX004_angle.webp) | 喵亂打・金黃斜角星芒瞬爆，7 格 | 1240×600 | 保留 alpha · webp | `impact.angle` |
| VFX005 | [meow_palm_VFX005_flare.webp](../assets/effects/meow_palm_VFX005_flare.webp) | 喵亂打・金白多芒交叉爆閃，10 格 | 1210×460 | 保留 alpha · webp | `impact.flare` |
| VFX006 | [meow_palm_VFX006_orb.webp](../assets/effects/meow_palm_VFX006_orb.webp) | 喵亂打・寶玉命中黃球炸裂金碎光，15 格 | 1800×1080 | 保留 alpha · webp | `impact.orb` |
| VFX007 | [meow_palm_VFX007_clash.webp](../assets/effects/meow_palm_VFX007_clash.webp) | 喵亂打・橘紅三向交鋒放射爆光，23 格 | 2240×1896 | 保留 alpha · webp | `impact.clash` |
| VFX010 | [meow_palm_VFX010_meteor.webp](../assets/effects/meow_palm_VFX010_meteor.webp) | 喵光波命中時落下的藍色流星，14 格 4×4，每格 40 毫秒（SRC032 原檔） | 2048×2048 | 保留 alpha · webp | `impact.meteor` |

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [meow_palm_3D001_stage-street.glb](../assets/3d/models/meow_palm_3D001_stage-street.glb) | 街頭場景模型（SRC024，合併重複頂點） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `stages.0.glb` |
| 3D002 | [meow_palm_3D002_stage-gym.glb](../assets/3d/models/meow_palm_3D002_stage-gym.glb) | 練武場場景模型（SRC024，合併重複頂點） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `stages.1.glb` |
| 3D003 | [meow_palm_3D003_stage-forest.glb](../assets/3d/models/meow_palm_3D003_stage-forest.glb) | 森林場景模型（SRC024，合併重複頂點） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `stages.2.glb` |
| 3D004 | [meow_palm_3D004_wood.glb](../assets/3d/models/meow_palm_3D004_wood.glb) | 木箱與斷裂碎片（SRC025，合併重複頂點） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.wood` |
| 3D005 | [meow_palm_3D005_gold.glb](../assets/3d/models/meow_palm_3D005_gold.glb) | 金箱與斷裂碎片（SRC025，合併重複頂點） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.gold` |
| 3D006 | [meow_palm_3D006_rat.glb](../assets/3d/models/meow_palm_3D006_rat.glb) | 銀灰老鼠，眨眼與受驚形變（SRC047 R2） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.extraItems.1.glb`、`props.rat` |
| 3D007 | [meow_palm_3D007_paw-l.glb](../assets/3d/models/meow_palm_3D007_paw-l.glb) | 第一人稱左掌（SRC003 原檔） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.pawL` |
| 3D008 | [meow_palm_3D008_paw-r.glb](../assets/3d/models/meow_palm_3D008_paw-r.glb) | 第一人稱右掌（SRC003 原檔） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.pawR` |
| 3D009 | [meow_palm_3D009_miao-v10.glb](../assets/3d/models/meow_palm_3D009_miao-v10.glb) | 第三人稱喵喵（SRC035 V10 候選，走跑用原稿動作，飛踢由程式擺姿勢） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `fighter.glb` |
| 3D010 | [meow_palm_3D010_asphalt-02.webp](../assets/3d/textures/meow_palm_3D010_asphalt-02.webp) | 街頭球場瀝青近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.asphalt_02` |
| 3D011 | [meow_palm_3D011_bark-brown-01.webp](../assets/3d/textures/meow_palm_3D011_bark-brown-01.webp) | 森林樹皮近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.bark_brown_01` |
| 3D012 | [meow_palm_3D012_forest-leaves-03.webp](../assets/3d/textures/meow_palm_3D012_forest-leaves-03.webp) | 森林落葉近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.forest_leaves_03` |
| 3D013 | [meow_palm_3D013_leather-white.webp](../assets/3d/textures/meow_palm_3D013_leather-white.webp) | 練武場皮革近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.leather_white` |
| 3D014 | [meow_palm_3D014_red-brick-03.webp](../assets/3d/textures/meow_palm_3D014_red-brick-03.webp) | 練武場與街頭磚牆近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.red_brick_03` |
| 3D015 | [meow_palm_3D015_rubberized-track.webp](../assets/3d/textures/meow_palm_3D015_rubberized-track.webp) | 練武場地墊近看細節（RG 法線、B 明暗），Poly Haven CC0 | 1024×1024 | 不透明 · webp | `surfaces.rubberized_track` |
| 3D016 | [meow_palm_3D016_concrete-floor-02.webp](../assets/3d/textures/meow_palm_3D016_concrete-floor-02.webp) | 練武場地墊與街頭水泥近看細節（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.concrete_floor_02` |
| 3D017 | [meow_palm_3D017_fern-02.webp](../assets/3d/textures/meow_palm_3D017_fern-02.webp) | 森林蕨類植栽貼圖，SRC033，Poly Haven CC0 | 1024×1024 | 透明 · webp | `world.maps.fern_02` |
| 3D018 | [meow_palm_3D018_flower-gazania.webp](../assets/3d/textures/meow_palm_3D018_flower-gazania.webp) | 森林花朵植栽貼圖，SRC033，Poly Haven CC0 | 1024×1024 | 透明 · webp | `world.maps.flower_gazania` |
| 3D019 | [meow_palm_3D019_forest-ground-04.webp](../assets/3d/textures/meow_palm_3D019_forest-ground-04.webp) | 森林地表落葉細節（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.forest_ground_04` |
| 3D020 | [meow_palm_3D020_grass-medium-02.webp](../assets/3d/textures/meow_palm_3D020_grass-medium-02.webp) | 森林草叢植栽貼圖，SRC033，Poly Haven CC0 | 1024×1024 | 透明 · webp | `world.maps.grass_medium_02` |
| 3D021 | [meow_palm_3D021_mossy-rock.webp](../assets/3d/textures/meow_palm_3D021_mossy-rock.webp) | 森林苔岩與場印細節（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.mossy_rock` |
| 3D022 | [meow_palm_3D022_periwinkle-plant.webp](../assets/3d/textures/meow_palm_3D022_periwinkle-plant.webp) | 森林長春花植栽貼圖，SRC033，Poly Haven CC0 | 1024×1024 | 透明 · webp | `world.maps.periwinkle_plant` |
| 3D023 | [meow_palm_3D023_river-small-rocks-diff.webp](../assets/3d/textures/meow_palm_3D023_river-small-rocks-diff.webp) | 溪底河石顏色，SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.river_small_rocks_diff` |
| 3D024 | [meow_palm_3D024_river-small-rocks-nor-gl.webp](../assets/3d/textures/meow_palm_3D024_river-small-rocks-nor-gl.webp) | 溪水流紋法線，SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.river_small_rocks_nor_gl` |
| 3D025 | [meow_palm_3D025_rusty-metal-03.webp](../assets/3d/textures/meow_palm_3D025_rusty-metal-03.webp) | 街頭鏽蝕金屬細節（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.rusty_metal_03` |
| 3D026 | [meow_palm_3D026_weathered-planks.webp](../assets/3d/textures/meow_palm_3D026_weathered-planks.webp) | 練武場木板細節（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1024 | 不透明 · webp | `world.maps.weathered_planks` |
| 3D027 | [meow_palm_3D027_wool-boucle.webp](../assets/3d/textures/meow_palm_3D027_wool-boucle.webp) | 練武場旗布織紋（RG 法線、B 明暗），SRC033，Poly Haven CC0 | 1024×1269 | 不透明 · webp | `world.maps.wool_boucle` |
| 3D028 | [meow_palm_3D028_flora.bin](../assets/3d/models/meow_palm_3D028_flora.bin) | 森林四種植栽的網格資料（SRC033） | 依原交付規格 | 音訊依音量配置；不得削波 · bin | `world.flora` |
| 3D029 | [meow_palm_3D029_kick-foot.glb](../assets/3d/models/meow_palm_3D029_kick-foot.glb) | 第一人稱喵光波左後腳（SRC038） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.kickFoot` |
| 3D030 | [meow_palm_3D030_wood-far.glb](../assets/3d/models/meow_palm_3D030_wood-far.glb) | 遠處木箱，貼圖沿用近處木箱（SRC038） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.woodFar` |
| 3D031 | [meow_palm_3D031_gold-far.glb](../assets/3d/models/meow_palm_3D031_gold-far.glb) | 遠處金箱（SRC038） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `props.goldFar` |
| 3D032 | [meow_palm_3D032_paw-l-lite.glb](../assets/3d/models/meow_palm_3D032_paw-l-lite.glb) | 精簡左掌，畫面變慢時換上（SRC038） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `lite.pawL` |
| 3D033 | [meow_palm_3D033_paw-r-lite.glb](../assets/3d/models/meow_palm_3D033_paw-r-lite.glb) | 精簡右掌，畫面變慢時換上（SRC038） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `lite.pawR` |
| 3D034 | [meow_palm_3D034_item-time.glb](../assets/3d/models/meow_palm_3D034_item-time.glb) | 加時間道具：紅色鬧鐘，打到加 5 秒（SRC048） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `items.list.0.glb` |
| 3D035 | [meow_palm_3D035_item-mp.glb](../assets/3d/models/meow_palm_3D035_item-mp.glb) | 加 MP 道具：藍色能量晶體，打到加 30 MP（SRC048） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `items.list.1.glb` |
| 3D036 | [meow_palm_3D036_item-score.glb](../assets/3d/models/meow_palm_3D036_item-score.glb) | 加分數道具：星形向上箭頭，打到加 20 分（SRC048） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `items.list.2.glb` |
| 3D037 | [meow_palm_3D037_item-lady.glb](../assets/3d/models/meow_palm_3D037_item-lady.glb) | 白色美女貓，擺姿勢與受驚動畫，誤打扣 20 分（SRC046 R2） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `items.list.3.glb` |
| 3D038 | [meow_palm_3D038_prop-material-atlas.webp](../assets/3d/textures/meow_palm_3D038_prop-material-atlas.webp) | 三場景細節貼圖：皮革、拉絲金屬、消光金屬與帆布（SRC051 R2） | 1024×1024 | 不透明 · webp | `world.maps.prop_material_atlas` |
| 3D039 | [meow_palm_3D039_material-detail-r3.webp](../assets/3d/textures/meow_palm_3D039_material-detail-r3.webp) | R3 專用金屬反射、皮面褶皺、葉脈及菌菇材質（保留 SRC051 R2 木紋） | 1024×1024 | 不透明 · webp | `world.maps.material_detail_r3` |
| 3D040 | [meow_palm_3D040_stage-party.glb](../assets/3d/models/meow_palm_3D040_stage-party.glb) | 電音派對場景（SRC060 重建版，無損壓縮）：舞池、DJ 台、前後 LED 牆、22 個雷射發射點 | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.stage.glb` |
| 3D041 | [meow_palm_3D041_item-auto.glb](../assets/3d/models/meow_palm_3D041_item-auto.glb) | 派對道具：自動連打（SRC061，依材質合併網格） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.extraItems.0.glb` |
| 3D043 | [meow_palm_3D043_dancer-rat-baked.glb](../assets/3d/models/meow_palm_3D043_dancer-rat-baked.glb) | 派對舞群：老鼠近景版（1.4 萬面，由 SRC047 原始高模烘焙毛色與細節，18 關節） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.dancers.glb.rat` |
| 3D044 | [meow_palm_3D044_dancer-lady-baked.glb](../assets/3d/models/meow_palm_3D044_dancer-lady-baked.glb) | 派對舞群：美女貓近景版（1.6 萬面，由 SRC046 原始高模烘焙毛色與細節，18 關節） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.dancers.glb.lady` |
| 3D045 | [meow_palm_3D045_dancer-rat-far-baked.glb](../assets/3d/models/meow_palm_3D045_dancer-rat-far-baked.glb) | 派對舞群：老鼠遠景版（8 千面，貼圖共用 3D043） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.dancers.far.rat` |
| 3D046 | [meow_palm_3D046_dancer-lady-far-baked.glb](../assets/3d/models/meow_palm_3D046_dancer-lady-far-baked.glb) | 派對舞群：美女貓遠景版（7,500 面，貼圖共用 3D044） | 依原交付規格 | 音訊依音量配置；不得削波 · glb | `party.dancers.far.lady` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE001 | [assets/js/stages.js](../assets/js/stages.js) | 三張地圖的簡單幾何替代場景 |
| CODE002 | [assets/js/scene.js](../assets/js/scene.js) | 箱子、老鼠、雙掌的替代模型與三招特效 |
| CODE003 | [assets/js/overlay.js](../assets/js/overlay.js) | 第三人稱特效與喵喵的前後遮擋 |
| CODE004 | [assets/js/world/world.js](../assets/js/world/world.js) | 三場景的風、流水、植栽、浮塵與飛鳥（SRC033／036） |
| CODE005 | [assets/js/world/detail-textures.js](../assets/js/world/detail-textures.js) | 54 個場景材質表面真實位圖投影細節（SRC051） |
| CODE006 | [assets/js/world/refine-materials.js](../assets/js/world/refine-materials.js) | R3 原獎盃平滑法線與反射材質及椅墊、籃球、植被表面精修 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 音效 | [source/sounds/meow_palm_SRC001_effects](../source/sounds/meow_palm_SRC001_effects) | 自製合成音母檔 WAV（木箱破、老鼠、喵光波、空箱）；其餘來源見 docs/SOUND_SOURCES.md | 6 |
| 圖片 | [source/images/meow_palm_SRC007_miao](../source/images/meow_palm_SRC007_miao) | 喵喵核定造型、Tripo 四視圖、掌心、口型及綁骨規格 | 9 |
| 圖片 | [source/images/meow_palm_SRC002_arcade](../source/images/meow_palm_SRC002_arcade) | 主選單、投幣、選場、紀錄、結算及四語介面試作 | 48 |
| 視覺特效 | [source/effects/meow_palm_SRC003_waves](../source/effects/meow_palm_SRC003_waves) | 練武場招式整組試播工程，保留相依模型、音效、原始碼與影片 | 44 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC004_gym](../source/3d/meow_palm_SRC004_gym) | 練武場 v2 Blender 原稿、貼圖及輸出模型 | 9 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC005_targets](../source/3d/meow_palm_SRC005_targets) | 木箱、金箱、老鼠與碎裂原稿及模型 | 7 |
| 音效 | [source/sounds/meow_palm_SRC006_skills](../source/sounds/meow_palm_SRC006_skills) | 三招立體聲 WAV 母帶，與試播工程同版 | 3 |
| 圖片 | [source/images/meow_palm_SRC008_controls](../source/images/meow_palm_SRC008_controls) | 第 07 批機台元件、無字主圖、新版立體肉球字標與四語試套 | 43 |
| 圖片 | [source/images/meow_palm_SRC009_arcade](../source/images/meow_palm_SRC009_arcade) | 機台金屬件、音效開關、選關圖、招式、紋章、四語試套與介面對照 | 58 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC010_fit](../source/3d/meow_palm_SRC010_fit) | 練武場與老鼠座標試接副本、三視角及檢查結果 | 7 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC011_arenas](../source/3d/meow_palm_SRC011_arenas) | 美式街頭與森林 3D 場景、生成原稿與走位試接截圖 | 13 |
| 圖片 | [source/images/meow_palm_SRC012_logo](../source/images/meow_palm_SRC012_logo) | 底部半月刀光四語字標、設計原稿與機台試接截圖 | 10 |
| 圖片 | [source/images/meow_palm_SRC013_records](../source/images/meow_palm_SRC013_records) | 遊戲紀錄獎盃主圖、四語查詢與單局明細試接、畫面證據 | 13 |
| 圖片 | [source/images/meow_palm_SRC014_shop](../source/images/meow_palm_SRC014_shop) | 遊戲幣商城主圖、三種方案、四語隔離試接及測試畫面 | 28 |
| 視覺特效 | [source/effects/meow_palm_SRC015_reveal](../source/effects/meow_palm_SRC015_reveal) | 結算、鉸鏈寶箱與三階紋章揭曉原稿、隔離試接與動態驗證 | 42 |
| 視覺特效 | [source/effects/meow_palm_SRC016_vault](../source/effects/meow_palm_SRC016_vault) | 紋章收藏、累積換獎與 CREDIT 轉換原稿、隔離試接及有聲驗證 | 21 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC017_arenas](../source/3d/meow_palm_SRC017_arenas) | 三場精修 GLB、建模原稿、場景動效與巡場對照 | 12 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC018_impacts](../source/3d/meow_palm_SRC018_impacts) | 箱體與老鼠精修、形變、巨靈命中圖集、碎片動效及有聲驗證 | 11 |
| 視覺特效 | [source/effects/meow_palm_SRC019_skills](../source/effects/meow_palm_SRC019_skills) | 三招走位試接、半月刀光、切箱與速度線、有聲動態驗證 | 5 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC020_miao_mp01](../source/3d/meow_palm_SRC020_miao_mp01) | MP-01 V7 喵喵手機候選 GLB、可編輯 Blender、原始 H3.5 4K 高模無損六段、重匯驗證與交接（不直接載入） | 12 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC021_v7_trial](../source/3d/meow_palm_SRC021_v7_trial) | MP-01 V7 獨立候選、角色控制、測試語音與實戰錄影、近景檢查 | 11 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC023_environments](../source/3d/meow_palm_SRC023_environments) | MP-02 三場 SRC023 精修候選、核定圖與 V7 同站位比對、實戰錄影及八方向巡檢 | 13 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC024_courts](../source/3d/meow_palm_SRC024_courts) | MP-02 SRC024 三座場景、核定介面試接、練武場命中畫面與有聲錄影 | 19 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC025_strike](../source/3d/meow_palm_SRC025_strike) | SRC025 雙掌毛流、箱體斷面、練武場打擊音效、有聲實戰與試玩包 | 18 |
| 背景音樂 | [source/music/meow_palm_SRC026_suno](../source/music/meow_palm_SRC026_suno) | SRC026 選單與三場景配樂、共用原聲帶封面及來源 | 13 |
| 背景音樂 | [source/music/meow_palm_SRC067_result](../source/music/meow_palm_SRC067_result) | 結算短曲 B 原檔與交付檔 | 3 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC027_gym](../source/3d/meow_palm_SRC027_gym) | SRC027 練武場雙掌毛流、木箱與金箱材質、命中碎片、實戰錄影及試玩包 | 14 |
| 視覺特效 | [source/effects/meow_palm_SRC028_fps](../source/effects/meow_palm_SRC028_fps) | SRC028 金色喵亂打重畫稿、免 MP 單發與 50 MP 橫掃、實機截圖與有聲試玩包 | 6 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC029_light](../source/3d/meow_palm_SRC029_light) | SRC029 三場光影、風與流水、金箱、機台倒數與操作介面、有聲場景及試玩包 | 28 |
| 視覺特效 | [source/effects/meow_palm_SRC030_contact](../source/effects/meow_palm_SRC030_contact) | SRC030 五份喵亂打 GIF 原稿、轉檔工具、喵掌波深度與濾色測試、有聲實戰及試玩包、試接圖集與原音 | 20 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC031_courts](../source/3d/meow_palm_SRC031_courts) | SRC031 三場環境精修、六組材質、喵掌波擴散與命中分色、返回與加幣按鈕、試玩包 | 22 |
| 視覺特效 | [source/effects/meow_palm_SRC040_speed-lines](../source/effects/meow_palm_SRC040_speed-lines) | SRC040 首頁主視覺速度線原稿（使用者提供的 13 格 GIF）；使用者 2026-12-23 指示先拿掉，目前未使用 | 1 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC032_trial](../source/3d/meow_palm_SRC032_trial) | SRC032 三場載入圖、流星喵光波、前景遮擋、雙視角與有聲戰鬥試接 | 20 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC033_world](../source/3d/meow_palm_SRC033_world) | SRC033 三場貼圖與環境動態、風場植栽、流動河床及有聲遊戲畫面 | 31 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC034_miao](../source/3d/meow_palm_SRC034_miao) | SRC034 喵喵 MP-01 V9 連續掌面、眼皮眉毛、走跑橫掃及驗證錄影 | 15 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC035_stride](../source/3d/meow_palm_SRC035_stride) | SRC035 喵喵 MP-01 V10 髖踝、尾部、步態、橫掃與足底接觸驗證 | 16 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC036_field](../source/3d/meow_palm_SRC036_field) | SRC036 喵喵 V10 三場走跑轉向、移動出掌、遠景花床與觸控短測 | 16 |
| 圖片 | [source/images/meow_palm_SRC037_cabinet](../source/images/meow_palm_SRC037_cabinet) | 投幣遮罩、機台介面、五分頁雙態、商城四方案與活動封面 | 277 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC038_mobile](../source/3d/meow_palm_SRC038_mobile) | 喵光波第一人稱後腳、遠距木金箱及低面雙掌 | 14 |
| 圖片 | [source/images/meow_palm_SRC039_hud](../source/images/meow_palm_SRC039_hud) | 三場無字上下框、三招透明按鈕一般與按下態 | 19 |
| 音效 | [source/sounds/meow_palm_SRC041_bell](../source/sounds/meow_palm_SRC041_bell) | 開局倒數與開戰雙鐘 | 4 |
| 音效 | [source/sounds/meow_palm_SRC042_crate-smash](../source/sounds/meow_palm_SRC042_crate-smash) | 木箱破裂原音（使用者提供，ElevenLabs 製作），剪成 SFX005、SFX006 | 1 |
| 圖片 | [source/images/meow_palm_SRC043_viewkey](../source/images/meow_palm_SRC043_viewkey) | 視角切換雙態光學鏡頭及第一人稱準心、可編輯 SVG 與實測證據；已套用為 IMG101、IMG102 | 7 |
| 音效 | [source/sounds/meow_palm_SRC045_coin-drop](../source/sounds/meow_palm_SRC045_coin-drop) | 硬幣落下原音（SFX Kit by Wyzowl，CC0），輸出為 SFX002 | 2 |
| 圖片 | [source/images/meow_palm_SRC044_loading-view](../source/images/meow_palm_SRC044_loading-view) | 已核准無框載入與深藍視角鍵：共用 CSS 原稿、對照、三場四語及回選關／重試／切換證據 | 12 |
| 圖片 | [source/images/meow_palm_SRC048_items](../source/images/meow_palm_SRC048_items) | 三款好道具核准造型與各三視圖 | 5 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC048_items](../source/3d/meow_palm_SRC048_items) | 三個低面數獎勵 GLB、512px PBR 原圖、Blender 工程與三場試接證據 | 16 |
| 圖片 | [source/images/meow_palm_SRC046_lady](../source/images/meow_palm_SRC046_lady) | 白色美女貓核定造型、T-pose、動作及台座 | 4 |
| 圖片 | [source/images/meow_palm_SRC047_mouse](../source/images/meow_palm_SRC047_mouse) | 銀灰老鼠核定造型、T-pose、表情 | 3 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC046_lady](../source/3d/meow_palm_SRC046_lady) | R2 核定修復美女貓高品質 GLB、無台座真骨架肉球、原稿、實際試接、未減面蒙皮高模母版（分件） | 37 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC047_mouse](../source/3d/meow_palm_SRC047_mouse) | R2 核定修復銀灰鼠高品質 GLB、形變及骨架雙工程、透明結算圖、未減面蒙皮高模母版（分件） | 22 |
| 圖片 | [source/images/meow_palm_SRC049_menu_result](../source/images/meow_palm_SRC049_menu_result) | 主選單頂端延伸及結算五列深藍織紋／紅金底板、來源與三尺寸實際試接 | 11 |
| 圖片 | [source/images/meow_palm_SRC050_full_screen](../source/images/meow_palm_SRC050_full_screen) | 核准全畫面主選單及結算背景母稿、連續布局及實際繁中試接 | 7 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC051_surface_detail](../source/3d/meow_palm_SRC051_surface_detail) | 三場景表面盤點、R2 木紋與 R3 金屬法線／皮革／植被返工，母稿與同視角驗證 | 24 |
| 圖片 | [source/images/meow_palm_SRC052_records_credit](../source/images/meow_palm_SRC052_records_credit) | 核定連續紀錄、短票根、左右箭頭、四語各尺寸及三場實際測試 | 14 |
| 圖片 | [source/images/meow_palm_SRC055_item-icons](../source/images/meow_palm_SRC055_item-icons) | 玩法說明圖示：使用者指定設計圖與去背原稿 | 8 |
| 音效 | [source/sounds/meow_palm_SRC053_penalty_voice](../source/sounds/meow_palm_SRC053_penalty_voice) | 使用者兩支尖叫原音、裁切與誤擊實際測試 | 5 |
| 音效 | [source/sounds/meow_palm_SRC054_skill_voice](../source/sounds/meow_palm_SRC054_skill_voice) | 使用者喵掌波、喵亂打原始 WAV 與配音整合說明 | 3 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC056_party_stage](../source/3d/meow_palm_SRC056_party_stage) | 派對 R5 渲染/道具證據與雷射接入契約，GLB原檔待恢復 | 6 |
| 圖片 | [source/images/meow_palm_SRC057_party_ui](../source/images/meow_palm_SRC057_party_ui) | 派對場景概念、選場雙態、節奏圓點、道具三視圖、門票原稿 | 14 |
| 圖片 | [source/images/meow_palm_SRC059_modes](../source/images/meow_palm_SRC059_modes) | 挑戰與派對第一批概念待切件；不改 runtime | 5 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC060_party_stage_rebuild](../source/3d/meow_palm_SRC060_party_stage_rebuild) | 派對可載入場景 GLB、Blender 源檔、貼圖原稿及重建真實驗證 | 14 |
| 3D 物件與貼圖 | [source/3d/meow_palm_SRC061_auto_hit_rebuild](../source/3d/meow_palm_SRC061_auto_hit_rebuild) | P5 自動連打道具真實 GLB／Blender／貼圖與驗證 | 11 |
| 圖片 | [source/images/meow_palm_SRC062_party_hud_rebuild](../source/images/meow_palm_SRC062_party_hud_rebuild) | P3 派對戰鬥上下框 PNG/WebP 原稿及尺寸透明驗證 | 8 |
| 圖片 | [source/images/meow_palm_SRC063_ladder_medals_r2](../source/images/meow_palm_SRC063_ladder_medals_r2) | 階段連擊軌、三態座與金銀銅收藏紋章 R2 核定分件 | 24 |
| 圖片 | [source/images/meow_palm_SRC064_combo_guard](../source/images/meow_palm_SRC064_combo_guard) | 連擊豁免獨立護盾圖示、左起扣除顯示 helper 與驗證 | 12 |
| 圖片 | [source/images/meow_palm_SRC066_fold_arrow](../source/images/meow_palm_SRC066_fold_arrow) | 玩法說明展開箭頭 B 翼形核定稿 | 4 |
| 圖片 | [source/images/meow_palm_SRC068_auto-guide-icon](../source/images/meow_palm_SRC068_auto-guide-icon) | 自動連打正式解說圖示原稿 | 3 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
| `sounds.step.files.0` | `../20261222_porters_surprise/assets/sounds/porters_surprise_SFX021_aim.wav` |
| `sounds.jelly.files.0` | `../20261222_porters_surprise/assets/sounds/porters_surprise_SFX021_aim.wav` |
