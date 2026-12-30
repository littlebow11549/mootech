# 20261230_summit_limit 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [summit_limit_IMG001_summit.webp](../assets/images/summit_limit_IMG001_summit.webp) | 桌機場外的雪山與營地全景 | 1672×941 | 不透明 · webp | `images.mountain` |
| IMG002 | [summit_limit_IMG002_zh.webp](../assets/images/summit_limit_IMG002_zh.webp) | 繁體中文巔峰極限透明字標 | 860×484 | 保留 alpha · webp | `logos.zh` |
| IMG003 | [summit_limit_IMG003_cub.webp](../assets/images/summit_limit_IMG003_cub.webp) | 雪豹站姿，以腳底定位 | 360×535 | 保留 alpha · webp | `images.climber` |
| IMG004 | [summit_limit_IMG004_jump.webp](../assets/images/summit_limit_IMG004_jump.webp) | 登頂慶祝 3×2 全身姿勢，每格 256×256，520ms 單次 | 768×512 | 保留 alpha · webp | `images.jump` |
| IMG005 | [summit_limit_IMG005_ice.svg](../assets/images/summit_limit_IMG005_ice.svg) | 雪花冰階基底，依螢幕高度延展 | 120×80 | 向量透明 · svg | `images.ice` |
| IMG006 | [summit_limit_IMG006_outcomes.webp](../assets/images/summit_limit_IMG006_outcomes.webp) | 登頂、收取、失足結果插畫，三張直排 | 820×1230 | 不透明 · webp | `images.outcomes` |
| IMG007 | [summit_limit_IMG007_slope.webp](../assets/images/summit_limit_IMG007_slope.webp) | 直式山峰、營地與起點平台，旗幟另繪 | 941×1672 | 不透明 · webp | `images.slope` |
| IMG008 | [summit_limit_IMG008_cover.webp](../assets/images/summit_limit_IMG008_cover.webp) | CMS 活動卡無字背景，左側疊語系字標 | 1260×630 | 不透明 · webp | `cover` |
| IMG009 | [summit_limit_IMG009_en.webp](../assets/images/summit_limit_IMG009_en.webp) | 英文透明字標 | 860×406 | 保留 alpha · webp | `logos.en` |
| IMG010 | [summit_limit_IMG010_ja.webp](../assets/images/summit_limit_IMG010_ja.webp) | 日文透明字標 | 860×526 | 保留 alpha · webp | `logos.ja` |
| IMG011 | [summit_limit_IMG011_ko.webp](../assets/images/summit_limit_IMG011_ko.webp) | 韓文透明字標 | 860×569 | 保留 alpha · webp | `logos.ko` |
| IMG012 | [summit_limit_IMG012_th.webp](../assets/images/summit_limit_IMG012_th.webp) | 泰文透明字標 | 860×556 | 保留 alpha · webp | `logos.th` |
| IMG013 | [summit_limit_IMG013_icon.webp](../assets/images/summit_limit_IMG013_icon.webp) | 網頁小圖示，無字版雪豹 | 420×420 | 不透明 · webp | 共用 CSS／社群 metadata 引用 |
| IMG014 | [summit_limit_IMG014_share.jpg](../assets/images/summit_limit_IMG014_share.jpg) | 社群預覽圖，英文標題 | 1200×630 | 不透明 · jpg | 共用 CSS／社群 metadata 引用 |
| IMG015 | [summit_limit_IMG015_tumble.webp](../assets/images/summit_limit_IMG015_tumble.webp) | 雪豹失衡與翻落，3×2 六個完整姿勢 | 768×512 | 保留 alpha · webp | `images.tumble` |
| IMG016 | [summit_limit_IMG016_climb.webp](../assets/images/summit_limit_IMG016_climb.webp) | 雪豹持鎬攀登 24 格和轉身 6 格，6×5 圖集，每格 192×192，時序見 SRC021 | 1152×960 | 保留 alpha · webp | `images.climb` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [summit_limit_SFX001_glacier.mp3](../assets/sounds/summit_limit_SFX001_glacier.mp3) | 冰川、遠方冰鳴與山風，無縫循環 | 18.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wind` |
| SFX002 | [summit_limit_SFX002_actions.mp3](../assets/sounds/summit_limit_SFX002_actions.mp3) | 按鈕、冰鎬、移動、踏雪、寶石、收取、裂紋、碎冰、按壓、攀升、登頂、雪崩與暴風雪共 14 段音效 | 15 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.actions` |
| SFX003 | [summit_limit_SFX003_guide-zh.mp3](../assets/sounds/summit_limit_SFX003_guide-zh.mp3) | 台灣華語成年嚮導，出發、探路、鼓勵、近頂、碎冰、收取、登頂七個提示點 | 14.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.guide.zh` |
| SFX004 | [summit_limit_SFX004_guide-en.mp3](../assets/sounds/summit_limit_SFX004_guide-en.mp3) | 英語成年嚮導，出發、探路、鼓勵、近頂、碎冰、收取、登頂七個提示點 | 14.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.guide.en` |
| SFX005 | [summit_limit_SFX005_guide-ja.mp3](../assets/sounds/summit_limit_SFX005_guide-ja.mp3) | 日語成年嚮導，出發、探路、鼓勵、近頂、碎冰、收取、登頂七個提示點 | 14.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.guide.ja` |
| SFX006 | [summit_limit_SFX006_guide-ko.mp3](../assets/sounds/summit_limit_SFX006_guide-ko.mp3) | 韓語成年嚮導，出發、探路、鼓勵、近頂、碎冰、收取、登頂七個提示點 | 14.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.guide.ko` |
| SFX007 | [summit_limit_SFX007_guide-th.mp3](../assets/sounds/summit_limit_SFX007_guide-th.mp3) | 泰語成年嚮導，出發、探路、鼓勵、近頂、碎冰、收取、登頂七個提示點 | 14.0 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.guide.th` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VFX001 | [summit_limit_VFX001_shatter.webp](../assets/effects/summit_limit_VFX001_shatter.webp) | 碎冰 6×6 圖集，每格 432×384，錨點 216,156，24 fps，第 8 格炸裂 | 2592×2304 · 36 格／1500ms 單次 | 保留 alpha · webp | `shatter` |

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 字型 — `assets/fonts/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| FNT001 | [summit_limit_FNT001_round.woff2](../assets/fonts/summit_limit_FNT001_round.woff2) | 源泉圓體 GenSenRounded2 TW Medium 繁中、日文及拉丁子集，見 LICENSES.txt | 121,716 bytes | OFL 1.1 · woff2 | 共用 CSS／社群 metadata 引用 |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| GEN001 | [assets/js/effects.js](../assets/js/effects.js) | 寶石光點、冰面下壓與回彈、腳底定位 |
| GEN002 | [index.html](../index.html) | 旗、寶石、金幣、冰鎬、雪花、警告、冰稜光邊、星芒、雪崩、暴風雪及偏移箭頭 |
| GEN003 | [assets/css/game.css](../assets/css/game.css) | 冰面反光、滑入光暈、按下形變、置中提示、天氣通知、風向標記與旗幟 |
| GEN004 | [assets/js/ice-art.js](../assets/js/ice-art.js) | 碎冰原生時間軸，素材未就緒時直接繪製 |
| GEN005 | [assets/js/shatter.js](../assets/js/shatter.js) | 逐幀播放，對齊雪豹翻落及碎裂音效 |
| GEN006 | [assets/js/sound.js](../assets/js/sound.js) | 嚮導避讓山風、冰面滑入、按壓、結算、陣風與暴風雪左右聲像 |
| GEN007 | [assets/js/ascent.js](../assets/js/ascent.js) | 揮鎬、蹬腿、向上攀登、轉身、吹偏、退層及入冰時的冰晶與音效 |
| GEN008 | [assets/js/weather.js](../assets/js/weather.js) | 逐層增強的風雪、隨風向移動的遠近景雪粒、旗幟風速及背景更新排程 |
| GEN009 | [assets/js/incidents.js](../assets/js/incidents.js) | 天氣通知及風向箭頭定位、演出計時、背景繪製、暫停與 2D 備援 |
| GEN010 | [assets/js/incident-painter.js](../assets/js/incident-painter.js) | 從山頂崩落的雪團、翻滾冰石、雪粉及橫掃的暴風雪、冰晶與風帶 |
| GEN011 | [assets/js/alpine.js](../assets/js/alpine.js) | 雙層日光、移雲、兩群拍翅與滑翔的飛鳥、雪脊揚雪、陣風、營火與炊煙 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/summit_limit_SRC001_summit.png](../source/images/summit_limit_SRC001_summit.png) | 雪峰營地全景原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC002_leopard.png](../source/images/summit_limit_SRC002_leopard.png) | 雪豹登山裝備三視圖 | 1 |
| 圖片 | [source/images/summit_limit_SRC003_zh.png](../source/images/summit_limit_SRC003_zh.png) | 首版標題與登頂旗幟構圖參考，成品採 SRC017 | 1 |
| 圖片 | [source/images/summit_limit_SRC004_jump.png](../source/images/summit_limit_SRC004_jump.png) | 跳躍六個原生姿勢 | 1 |
| 圖片 | [source/images/summit_limit_SRC005_outcomes.png](../source/images/summit_limit_SRC005_outcomes.png) | 登頂、收取、失足插畫原稿 | 1 |
| 圖片 | [source/images/summit_limit_SRC006_crest.png](../source/images/summit_limit_SRC006_crest.png) | 覆雪山脊與旗幟透明素材 | 1 |
| 圖片 | [source/images/summit_limit_SRC007_slope.png](../source/images/summit_limit_SRC007_slope.png) | 直式雪峰原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC008_cover.png](../source/images/summit_limit_SRC008_cover.png) | 側邊留空的活動卡橫幅原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC009_en.png](../source/images/summit_limit_SRC009_en.png) | 英文標題原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC010_ja.png](../source/images/summit_limit_SRC010_ja.png) | 日文標題原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC011_ko.png](../source/images/summit_limit_SRC011_ko.png) | 韓文標題原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC012_th.png](../source/images/summit_limit_SRC012_th.png) | 泰文標題原畫 | 1 |
| 視覺特效 | [source/effects/summit_limit_SRC013_shatter](../source/effects/summit_limit_SRC013_shatter) | 碎冰 25 關鍵格與 11 格雙向光流補間，含匯出程式及時序表 | 27 |
| 圖片 | [source/images/summit_limit_SRC014_icon.png](../source/images/summit_limit_SRC014_icon.png) | 無字方形雪豹圖示原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC015_title.html](../source/images/summit_limit_SRC015_title.html) | 可編輯繁中字標分層繪製稿 | 1 |
| 圖片 | [source/images/summit_limit_SRC016_share.html](../source/images/summit_limit_SRC016_share.html) | 可編輯分享卡組版 | 1 |
| 圖片 | [source/images/summit_limit_SRC017_zh-final.png](../source/images/summit_limit_SRC017_zh-final.png) | 覆雪山脊與巔峰極限繁中字標定稿 | 1 |
| 圖片 | [source/images/summit_limit_SRC018_tumble.png](../source/images/summit_limit_SRC018_tumble.png) | 雪豹失衡到翻落完整姿勢原畫 | 1 |
| 音效 | [source/sounds/summit_limit_SRC019_radio](../source/sounds/summit_limit_SRC019_radio) | 山風、動作及五語成年嚮導混音母帶與切段規格 | 8 |
| 字型 | [source/fonts/summit_limit_SRC020_font.py](../source/fonts/summit_limit_SRC020_font.py) | 從 OFL 授權原始字型重建 WOFF2 子集的腳本 | 1 |
| 圖片 | [source/images/summit_limit_SRC021_climbing](../source/images/summit_limit_SRC021_climbing) | 雪豹攀登 12 個完整原畫及 12 格雙向 DIS 補間，轉身另 6 個完整原畫，含匯出腳本與時序 | 6 |
| 音效 | [source/sounds/summit_limit_SRC022_mountain](../source/sounds/summit_limit_SRC022_mountain) | 冰層破裂、按壓、攀升、登頂、雪崩與暴風雪的原始音效、混音母帶、重建腳本與切段規格 | 6 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
