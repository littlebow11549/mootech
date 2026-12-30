# 20261229_shark_attack 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [shark_attack_IMG001_crest.webp](../assets/images/shark_attack_IMG001_crest.webp) | 巨鯊狂襲與 Shark Rush 雙語浪花字標、圓胖笑鯊 | 960×480 | 保留 alpha · webp | `logos.zh`、`images.logo` |
| IMG002 | [shark_attack_IMG002_pursuit.webp](../assets/images/shark_attack_IMG002_pursuit.webp) | 海面破浪追逐、開場與桌機橫幅 | 1859×846 | 不透明 · webp | `images.chase` |
| IMG003 | [shark_attack_IMG003_ambush.webp](../assets/images/shark_attack_IMG003_ambush.webp) | 深淵巨口水下近景 | 1254×1254 | 不透明 · webp | `images.reef` |
| IMG004 | [shark_attack_IMG004_storyboard.webp](../assets/images/shark_attack_IMG004_storyboard.webp) | 出航、俯視、躍出與爆炸分鏡 | 1254×1254 | 不透明 · webp | `images.stills` |
| IMG005 | [shark_attack_IMG005_rescue.webp](../assets/images/shark_attack_IMG005_rescue.webp) | 遊艇救援與橘色快艇 | 1254×1254 | 不透明 · webp | `images.rescue` |
| IMG006 | [shark_attack_IMG006_underwater.webp](../assets/images/shark_attack_IMG006_underwater.webp) | 直式倍率與進度條下方的水下光束、氣泡與礁石 | 1931×814 | 不透明 · webp | `images.underwater` |
| IMG007 | [shark_attack_IMG007_cover.webp](../assets/images/share/shark_attack_IMG007_cover.webp) | CMS 首頁捷徑、V4 活動圖卡與分享封面 | 1200×630 | 不透明 · webp | 共用 CSS／社群 metadata 引用 |
| IMG008 | [shark_attack_IMG008_crest-en.webp](../assets/images/title/shark_attack_IMG008_crest-en.webp) | 英文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.en` |
| IMG009 | [shark_attack_IMG009_crest-ko.webp](../assets/images/title/shark_attack_IMG009_crest-ko.webp) | 韓文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.ko` |
| IMG010 | [shark_attack_IMG010_crest-th.webp](../assets/images/title/shark_attack_IMG010_crest-th.webp) | 泰文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.th` |
| IMG011 | [shark_attack_IMG011_race-bay.webp](../assets/images/shark_attack_IMG011_race-bay.webp) | 陽光島構圖與色彩參考，追逐場景不載入 | 1942×809 | 不透明 · webp | `bay` |
| IMG012 | [shark_attack_IMG012_greeting.webp](../assets/images/shark_attack_IMG012_greeting.webp) | 主選單胖鯊與陽光島首幀，減少動態效果、載入中與無法播放時使用 | 1440×900 | 不透明 · webp | `images.greeting` |
| IMG013 | [shark_attack_IMG013_harbor.webp](../assets/images/shark_attack_IMG013_harbor.webp) | 主選單陽光島寬景，沿相同機位延伸桌機與橫式畫面兩側 | 3600×1120 | 不透明 · webp | `images.harbor` |
| IMG014 | [shark_attack_IMG014_chase-loading.jpg](../assets/images/shark_attack_IMG014_chase-loading.jpg) | 追逐模式讀取圖，胖鯊與快艇衝出陽光島，底部保留語系與進度條空間 | 1024×1536 | 不透明 · jpg | `images.chaseLoading` |
| IMG015 | [shark_attack_IMG015_bonus-loading.jpg](../assets/images/shark_attack_IMG015_bonus-loading.jpg) | 獎金模式讀取圖，夕陽寶藏洞與胖鯊，底部保留語系與進度條空間 | 1024×1536 | 不透明 · jpg | `images.bonusLoading` |
| IMG016 | [shark_attack_IMG016_crest-ja.png](../assets/images/title/shark_attack_IMG016_crest-ja.png) | 遊戲中心日文笑鯊字標 | 840×420 | 保留 alpha · png | `logos.ja` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [shark_attack_SFX001_wake.mp3](../assets/sounds/shark_attack_SFX001_wake.mp3) | 海浪與風聲循環，航行中作為環境音 | 13.88 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wake` |
| SFX002 | [shark_attack_SFX002_actions.mp3](../assets/sounds/shark_attack_SFX002_actions.mp3) | 動作音效 8 段，撲咬、閃躲、落水、爆炸、倒數、達標、下潛、加速 | 13.47 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.fx` |
| SFX003 | [shark_attack_SFX003_captain-zh.mp3](../assets/sounds/shark_attack_SFX003_captain-zh.mp3) | 台灣華語男船長 17 句，6 段海域導航與 11 段局內反應 | 35.32 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.captain` |
| SFX004 | [shark_attack_SFX004_engine.mp3](../assets/sounds/shark_attack_SFX004_engine.mp3) | 快艇引擎循環，模擬出航到停船 | 7.22 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.engine` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [shark_attack_3D001_shark_runtime.glb](../assets/3d/models/shark_attack_3D001_shark_runtime.glb) | 胖鯊 · 8.50m · 18 骨 · 三動作 · V2 games ea3072d | 依原交付規格 | 2K PBR · glb | `models.shark` |
| 3D002 | [shark_attack_3D002_boat_runtime.glb](../assets/3d/models/shark_attack_3D002_boat_runtime.glb) | 雙白條快艇 · 5.00m · 獨立引擎蓋 · V2 games ea3072d | 依原交付規格 | 2K PBR · glb | `models.boat` |
| 3D003 | [shark_attack_3D003_sunshine-bay.glb](../assets/3d/models/shark_attack_3D003_sunshine-bay.glb) | 陽光島立體環港、燈塔、棕櫚、碼頭、石拱及雙瀑布 · 11 組網格 · 344,882 三角面 | 依原交付規格 | 不透明，頂點色與烘焙光照，無 UV 或圖片 · glb | `models.coast` |
| 3D004 | [shark_attack_3D004_shark-visibility.bin](../assets/3d/models/shark_attack_3D004_shark-visibility.bin) | 胖鯊主選單環境遮蔽，依 V2 原始頂點順序從 SRC014 以 160 個方向計算 | 依原交付規格 | 每頂點一個正規化無號位元組 · bin | `sharkLight` |

### 影片 — `assets/videos/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VID001 | [shark_attack_VID001_greeting.mp4](../assets/videos/shark_attack_VID001_greeting.mp4) | 主選單胖鯊揮鰭眨眼、追泡、怒氣前撲與陽光島動態海面，30 fps | 1440×900；240 幀／8000ms 無縫循環 | 不透明 H.264，無音軌 · mp4 | `videos.greeting` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| GEN001 | [assets/js/free/world.js](../assets/js/free/world.js) | 雙模式共用的即時水面、航道浮標、尾流與三段骨架動畫 |
| GEN002 | [assets/js/free/circuit.js](../assets/js/free/circuit.js) | 五個海域的環狀航道、地標、天空與氣候過渡 |
| GEN003 | [assets/js/bonus-effects.js](../assets/js/bonus-effects.js) | 獎金事件的救援艇、警示燈、船側水花與爆炸粒子 |
| GEN004 | [assets/css/lobby.css](../assets/css/lobby.css) | 主選單珊瑚旁的上浮氣泡及暫停樣式，由 lobby.js 控制播放 |
| GEN005 | [assets/js/free/landmarks.js](../assets/js/free/landmarks.js) | 30 區航線的建築、船艦、山脈與自然地標，與 islands.js 共用網格製作方式 |
| GEN006 | [assets/js/free/pickups.js](../assets/js/free/pickups.js) | 八種追逐道具、六種航行事件、護盾與拾取碎光 |
| GEN007 | [assets/js/free/blast.js](../assets/js/free/blast.js) | 快艇中彈的水面衝擊波、火焰、煙團、水霧和餘燼 |
| GEN008 | [assets/js/free/climates.js](../assets/js/free/climates.js) | 30 組天色、海水反光和天候混合參數，與 weather.js 共用 |
| GEN009 | [assets/js/menu/live.js](../assets/js/menu/live.js) | 主選單以 3D001、3D003 和 3D004 即時呈現胖鯊、海浪、瀑布、移雲與輪換港灣 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/shark_attack_SRC001_crest.png](../source/images/shark_attack_SRC001_crest.png) | 巨鯊狂襲與 Shark Rush 雙語浪花字標、圓胖笑鯊 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC002_pursuit.png](../source/images/shark_attack_SRC002_pursuit.png) | 海面破浪追逐、開場與桌機橫幅 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC003_ambush.png](../source/images/shark_attack_SRC003_ambush.png) | 深淵巨口水下近景 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC004_storyboard.png](../source/images/shark_attack_SRC004_storyboard.png) | 出航、俯視、躍出與爆炸分鏡 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC005_rescue.png](../source/images/shark_attack_SRC005_rescue.png) | 遊艇救援與橘色快艇 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC006_underwater.png](../source/images/shark_attack_SRC006_underwater.png) | 直式倍率與進度條下方的水下光束、氣泡與礁石 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC007_cover.html](../source/images/shark_attack_SRC007_cover.html) | CMS 首頁捷徑、V4 活動圖卡與分享封面 版面原稿，使用 SRC001、SRC002 | 1 |
| 圖片 | [source/images/shark_attack_SRC008_crest-en.png](../source/images/shark_attack_SRC008_crest-en.png) | 英文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC009_crest-ko.png](../source/images/shark_attack_SRC009_crest-ko.png) | 韓文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC010_crest-th.png](../source/images/shark_attack_SRC010_crest-th.png) | 泰文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC011_race-bay.png](../source/images/shark_attack_SRC011_race-bay.png) | 海灣賽道遠景原稿 | 1 |
| 3D 物件與貼圖 | [source/3d/shark_attack_SRC012_bay](../source/3d/shark_attack_SRC012_bay) | 陽光島海灣場景可重建原稿 | 2 |
| 音效 | [source/sounds/shark_attack_SRC013_mix](../source/sounds/shark_attack_SRC013_mix) | 台灣男船長、動作音效與兩段環境循環的 PCM 母帶、剪輯時間和用途 | 6 |
| 影片 | [source/videos/shark_attack_SRC014_greeting](../source/videos/shark_attack_SRC014_greeting) | 以 3D001、3D003 製作主選單待機的骨架、表情、海島、光照、水花、泡泡、影片、首幀與寬景原稿 | 8 |
| 圖片 | [source/images/shark_attack_SRC015_chase-loading.png](../source/images/shark_attack_SRC015_chase-loading.png) | 追逐模式陽光島讀取圖原稿，1024×1536，無字 PNG | 1 |
| 圖片 | [source/images/shark_attack_SRC016_bonus-loading.png](../source/images/shark_attack_SRC016_bonus-loading.png) | 獎金模式夕陽寶藏洞讀取圖原稿，1024×1536，無字 PNG | 1 |
| 圖片 | [source/images/shark_attack_SRC017_crest-ja.png](../source/images/shark_attack_SRC017_crest-ja.png) | 遊戲中心日文笑鯊字標原稿，1774×887，透明 PNG | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
