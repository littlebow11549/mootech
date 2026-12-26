# 宇宙卡包（魔幻卡包）｜Cosmic Magic Card Pack｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。正式現行卡包，共用 unbox-3d；遊戲中心共用獎品/日期/規則部分已調整，轉盤批次功能未全數套入。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

宇宙幻象舞台：星盤、寶石圓弧、星座連線及銀紫金雕刻為簽名；深空星雲、金屬邊與晶石；前上方偏左光源，六卡包在光圈上方環列。角色是兔比宇宙主持／魔術師助手，星雲短披風或燕尾外套、星飾，沿最新正式素材；禁止其他品牌標誌及組合識別。

## 2. 色彩、字體與尺寸 token

`assets/css/theme.css :root` 背景/背板 `#0D0B2E`、面板 `#F4F1FF`/`#EAE4F5`、文字 `#24203D`/`#645470`、主 `#7132AE`、副/強調 `#D94FD8`、金 `#FFD36B`、focus `#3FD8FF`。稀有度 common `#BFCBDE` rare `#3FD8FF` epic `#B56AFF` legendary `#FFD36B`；jewel silver `#e9d9c4`、ink `#180c31`。`--ev-ui-panel`/`--ev-folio-*` 對應雕金冊頁與夜空底。

共用 `../shared/unbox-3d/css/unbox.css` 設 480px 置中、4/8/12/16/20/24/32/40px 間距、圓角8/16/999px、`--ev-font` 系統多語，`--ev-scene-size` theme override `min(84vw,380px,calc((100svh - 400px)/1.32))`；留意共用短視窗下限規則。`.ev-card` radius20、padding4px 12px 16px，後續邊22px、標題23px；`.ev-chances` 共用 14px/20px（後續樣式有 12/26px 與短屏 override），`.ev-card-stars` 12px，小卡7px。字級應依選擇器 cascade／實際視窗測量，非單一全域值。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

`index.html` 與 `shared/unbox-3d/js/app.js`：舞台/卡包 carousel、選擇、可拖轉、撕包、取消、主操作及批次、獎卡翻前/翻後、隱藏卡包提示、領取、次數、Shop、ticker、規則／紀錄、分享、loading/空/零次/失敗重試。只改美術不改開包、機率、資料與扣次。確保星星、標籤、名稱表達稀有度。

實作選擇器：`#stage/#scene/#btnPrev/#btnNext`、`#chances/#btnAction/#status/#btnBack/#btnSkip/#btnShop`、`#reveal/#revealCard/#revealGrid/#btnReveal/#btnRevealAll`、`#recordList/#recordEmpty/#loading`。卡包特有 `#packSealCue/#secretNotice/#secretFan`。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`config.js openMs:1700`、`tearSpeed.fastMs:900/slowMs:2600`（依滑速）；共用引擎以貼圖生成卡包。包面/背貼圖 512×768，獎品卡正背是獨立組，稀有度框 600×900 中間透明，原稿與實際 ASSETS 尺寸優先；Logo 三語各自透明，動態文案不得烘焙。原地動作、懸浮光、星芒、撕封音效在 config/共用 sound.js，舊需求單中的待製作不等於現行缺件。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

CMS en/ko/th；zh 僅內部、預設/缺譯 en。遊戲中心版的入口三語 Logo 獨立於 CMS，暫不得把 ja 遊戲中心字標當 CMS 語系。確認長韓／泰獎名與可讀性。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

正常/短屏拖轉、快慢撕、取消、單包/批次、隱藏包、翻卡/領取與無重複扣次；四稀有度材質/框形/標籤；短視窗保留舞台寬度下限，不能用甜點新尺寸回填所有槽位。共用引擎變動需回歸另兩活動。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/DESIGN_TASKS.md](../docs/DESIGN_TASKS.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../README.md](../README.md)
- [../assets/css/theme.css](../assets/css/theme.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

## 8. 星界 GUI 元件（正式外觀，2026-12-26；`?ui=old` 看回舊版）

AR-084 的 48 張元件接入其中 33 張，使用者 2026-12-26 核准，已是正式外觀。原稿在 `art/gui-2026`（`94835634`）。

- `config.ui` 列圖片與 `assets/css/ui-astral.css`；`assets/js/ui.js` 套用，圖片一併交給進站載入畫面，任一張載不到就整組退回原外觀。樣式都限定 `[data-ui="new"]`，不改 `shared/unbox-3d`。
- 主鍵 332px 寬、次鍵 272px 寬，都照原圖比例整張縮放，不切九宮格；規則冊框用九宮格 45px。文字、數字、星數由程式排。
- 多包結果：第一個最高稀有度的卡放大（124px），其餘 94px 三欄、保持開出順序；再試一次的卡排在普通獎之後。只加顯示用的 class，不動結果資料。
- 隱藏珍藏版卡沿用原卡面。語言切換、日期列、中獎跑馬燈依認可稿不顯示；高度 700px 以下日期列不佔位。
- 沒用到的 15 張：四階透明框、獨立牌面（已用合成正面）、左右合成飾邊、`modal_panel`、關閉鍵三態、音效／箭頭／回頂部的停用態。

## 設計調用紀錄（AR-084 接入）

參照 `AR084_COMPONENTS_README_v1.md`、`AR084_TEN_REVEAL_LAYOUT_v1.json`、三張認可稿、聖誕星願第 9 節的整組退回做法。

### 貼到新對話

> 接手 宇宙卡包（魔幻卡包）｜Cosmic Magic Card Pack，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。
