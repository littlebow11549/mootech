# 20261230_summit_limit 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [summit_limit_IMG001_summit.webp](../assets/images/summit_limit_IMG001_summit.webp) | 全景雪山、營地及山腳出發平台 | 1672×941 | 不透明 · webp | `images.mountain` |
| IMG002 | [summit_limit_IMG002_zh.webp](../assets/images/summit_limit_IMG002_zh.webp) | 巔峰極限繁中字標 | 720×360 | 保留 alpha · webp | `images.logo` |
| IMG003 | [summit_limit_IMG003_cub.webp](../assets/images/summit_limit_IMG003_cub.webp) | 雪豹登山站姿，腳底定位 | 360×535 | 保留 alpha · webp | `images.climber` |
| IMG004 | [summit_limit_IMG004_jump.webp](../assets/images/summit_limit_IMG004_jump.webp) | 跳躍 3×2 全身姿勢圖集，每格 256×256，560ms 單次 | 768×512 | 保留 alpha · webp | `images.jump` |
| IMG005 | [summit_limit_IMG005_ice.svg](../assets/images/summit_limit_IMG005_ice.svg) | 雪花冰階的可伸縮基底 | 120×80 | 向量透明 · svg | `images.ice` |
| IMG006 | [summit_limit_IMG006_outcomes.webp](../assets/images/summit_limit_IMG006_outcomes.webp) | 登頂、收取、失足三張結果插畫，上中下排列 | 820×1230 | 不透明 · webp | `images.outcomes` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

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

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| GEN001 | [assets/js/effects.js](../assets/js/effects.js) | 雪花、冰晶飛散、跳躍路徑與音效 |
| GEN002 | [index.html](../index.html) | 旗、寶石、金幣、冰鎬、雪花與警告圖案 |
| GEN003 | [assets/css/game.css](../assets/css/game.css) | 冰塊反光與旗幟動畫 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/summit_limit_SRC001_summit.png](../source/images/summit_limit_SRC001_summit.png) | 雪峰營地全景原畫 | 1 |
| 圖片 | [source/images/summit_limit_SRC002_leopard.png](../source/images/summit_limit_SRC002_leopard.png) | 雪豹登山裝備三視圖 | 1 |
| 圖片 | [source/images/summit_limit_SRC003_zh.png](../source/images/summit_limit_SRC003_zh.png) | 繁體標題及登頂旗幟 | 1 |
| 圖片 | [source/images/summit_limit_SRC004_jump.png](../source/images/summit_limit_SRC004_jump.png) | 跳躍六個原生姿勢 | 1 |
| 圖片 | [source/images/summit_limit_SRC005_outcomes.png](../source/images/summit_limit_SRC005_outcomes.png) | 登頂、收取、失足插畫原稿 | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
