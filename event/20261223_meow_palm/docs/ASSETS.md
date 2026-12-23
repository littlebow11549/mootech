# 20261223_meow_palm 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [meow_palm_SFX001_ui-tap.mp3](../assets/sounds/meow_palm_SFX001_ui-tap.mp3) | 按鈕（候選，待試聽） | 0.183 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.tap.files.0` |
| SFX002 | [meow_palm_SFX002_coin-in.mp3](../assets/sounds/meow_palm_SFX002_coin-in.mp3) | 投幣成功、紋章換 CREDIT（候選，待試聽） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.coin.files.0` |
| SFX003 | [meow_palm_SFX003_round-start.mp3](../assets/sounds/meow_palm_SFX003_round-start.mp3) | START 開局（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.start.files.0` |
| SFX004 | [meow_palm_SFX004_palm-whoosh.mp3](../assets/sounds/meow_palm_SFX004_palm-whoosh.mp3) | 每次出掌（候選，待試聽） | 0.392 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.whoosh.files.0` |
| SFX005 | [meow_palm_SFX005_crate-break-1.mp3](../assets/sounds/meow_palm_SFX005_crate-break-1.mp3) | 木箱破 1（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wood.files.0`、`sounds.woodTail.files.0` |
| SFX006 | [meow_palm_SFX006_crate-break-2.mp3](../assets/sounds/meow_palm_SFX006_crate-break-2.mp3) | 木箱破 2（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wood.files.1`、`sounds.woodTail.files.1` |
| SFX007 | [meow_palm_SFX007_crate-break-3.mp3](../assets/sounds/meow_palm_SFX007_crate-break-3.mp3) | 木箱破 3（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wood.files.2`、`sounds.woodTail.files.2` |
| SFX008 | [meow_palm_SFX008_gold-chime.mp3](../assets/sounds/meow_palm_SFX008_gold-chime.mp3) | 金箱加成（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.gold.files.0`、`sounds.goldTail.files.0` |
| SFX009 | [meow_palm_SFX009_mouse-squeak.mp3](../assets/sounds/meow_palm_SFX009_mouse-squeak.mp3) | 誤打老鼠（候選，待試聽） | 0.392 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.rat.files.0` |
| SFX010 | [meow_palm_SFX010_palm-wave.mp3](../assets/sounds/meow_palm_SFX010_palm-wave.mp3) | 喵掌波（候選，待試聽） | 0.549 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wave.files.0` |
| SFX011 | [meow_palm_SFX011_meow-beam.mp3](../assets/sounds/meow_palm_SFX011_meow-beam.mp3) | 喵光波（候選，待試聽） | 1.332 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.beam.files.0` |
| SFX012 | [meow_palm_SFX012_flurry-open.mp3](../assets/sounds/meow_palm_SFX012_flurry-open.mp3) | 喵亂打起手（候選，待試聽） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.flurry.files.0` |
| SFX013 | [meow_palm_SFX013_last-ten.mp3](../assets/sounds/meow_palm_SFX013_last-ten.mp3) | 最後 10 秒倒數（候選，待試聽） | 0.287 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.last.files.0` |
| SFX014 | [meow_palm_SFX014_round-end.mp3](../assets/sounds/meow_palm_SFX014_round-end.mp3) | 時間到（候選，待試聽） | 3.03 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.end.files.0` |
| SFX015 | [meow_palm_SFX015_badge.mp3](../assets/sounds/meow_palm_SFX015_badge.mp3) | 抽到紋章（候選，待試聽） | 1.541 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.badge.files.0` |
| SFX016 | [meow_palm_SFX016_empty-box.mp3](../assets/sounds/meow_palm_SFX016_empty-box.mp3) | 抽到空箱（候選，待試聽） | 0.731 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.empty.files.0` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| CODE001 | [assets/js/stages.js](../assets/js/stages.js) | 三張地圖的簡單幾何替代場景 |
| CODE002 | [assets/js/scene.js](../assets/js/scene.js) | 箱子、老鼠、雙掌的替代模型與三招特效 |
| CODE003 | [assets/js/character.js](../assets/js/character.js) | 喵大師替代模型、口型與出掌動作 |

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

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
