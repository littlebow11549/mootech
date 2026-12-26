# 彩虹慶典｜Sweet Kingdom Drop｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。CMS 現役獨立活動，與宇宙卡包及沙漠寶箱共用 unbox-3d；本文件不取代既有 SPEC_LOCK。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

圓潤短比例擬真 3D 糖果王國，糖果亮面、棉花糖柔軟材質，金色雕邊與粉紅／湖水藍／柔紫糖果色條為簽名；前上方偏左柔光，人物服裝、比例、頭盔照原設定。普通三包保持同色前後側與封邊；金色只屬既有隱藏卡包。

## 2. 色彩、字體與尺寸 token

`assets/css/theme.css :root` 背景/背板 `#f9d9e9`、面板 `#fff8ee/#ffe8f1`、文字 `#583047/#875570`、主 `#c12c78`、副/強調 `#ed6aa8`、金 `#FFD36B`、focus `#3FD8FF`；rare `#3FD8FF` epic `#B56AFF`；`--ev-ui-panel` 奶油/粉/藍漸層，`--ev-folio-accent:#bb643b`、`--ev-secret-ground:#f6d4e9`、`--ev-control-ink:#fff3df`（引用 jewel token）。

同 unbox 480px 置中、4/8/12/16/20/24/32/40px spacing、8/16/999px radius、系統多語字型。主題 `.ev-card` 20px radius、padding4 12 16px，`.ev-card-title` 後段23px；`.ev-card-stars`12px，小卡7px，`.ev-chances` 共用 14/20px 與後續 override 12/26px。scene-size `min(84vw,380px,calc((100svh - 400px)/1.32))`，按共用短屏規則，不縮成不可讀小圖。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

沿卡包原 carousel/拖轉/選包/撕包/取消/單包或批次/揭曉/領取。Loading、錯誤重試、次數、Shop、ticker、規則、獎品與歷史紀錄、分享維持舊資料邊界，正式 36px 箭頭/音量共用。Logo 槽僅放 Logo，不加標題框。

實作選擇器：`#stage/#scene/#btnPrev/#btnNext`、`#chances/#btnAction/#status/#btnBack/#btnSkip/#btnShop`、`#reveal/#revealCard/#revealGrid/#btnReveal/#btnRevealAll`、`#recordList/#recordEmpty/#loading`。卡包特有 `#packSealCue/#secretNotice/#secretFan`。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

**鎖定 `docs/SPEC_LOCK.md`／`SPEC_LOCK.json`**：前/背512×768 不透明 2:3，上下40px safety；側128×512、封邊512×64；獎卡正背600×900；Logo690×240 RGBA、按鈕900×270 RGBA、panelFrame768×768 RGBA 150px border-image slice、loading480×480／原生24幀／12fps／2秒抱抱循環+獨立愛心。模型寬1.62／高2.22／depth .18／環間距係數5.75；不改 UV、撕封和原版音效。外包裝背面沿用原版，非獎勵卡背。色彩、星芒與糖果環境動態按 config/ASSETS。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

CMS en/ko/th、zh 內部；無新增中心轉盤+50 功能，不誤套每日補充。維持長三語與獎品文字 DOM。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

鎖定每個素材槽的實測尺寸/alpha/UV/比例與安全邊，背面不重開已退回方案；正/背/側/封邊同色、正常包/secret 區隔；正常/慢撕/批次、loading 真正原生24姿勢與循環，沒有重複湊幀；原始六個入口美術槽缺件另開需求，不改鎖規。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/SPEC_LOCK.md](../docs/SPEC_LOCK.md)
- [../docs/SPEC_LOCK.json](../docs/SPEC_LOCK.json)
- [../docs/DESIGN_TASKS.md](../docs/DESIGN_TASKS.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../README.md](../README.md)
- [../assets/css/theme.css](../assets/css/theme.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

### 貼到新對話

> 接手 彩虹慶典｜Sweet Kingdom Drop，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。

## 8. AR-090 糖霜 GUI（正式，2026-12-26）

- 預設就是新外觀；`?ui=old` 看回舊版。`assets/js/ui.js` 讀 `config.js` 的 `ui`，把 IMG039–045 設成 `--ui-<name>`，樣式在 `assets/css/ui-candy.css`；任一張圖載不到就整組退回舊外觀。
- 新元件：規則編號糖霜圓章、多包結果糖果櫥窗、普通／稀有／史詩三種獎卡框（600×900 重繪版）、主鍵按下與停用；最高級沿用原本的金卡。主鍵、領取、商城三顆同一張圖、白字。
- 卡包、角色、字標、獎池、機率、次數、聲音都沒有改。實體手機未測。

### 小按鍵補狀態（AR-090，預覽 `?ui=next`，待使用者認可）

左右箭頭與聲音、回頂端鍵的按下圖（IMG046–048）；紀錄的 LEGENDARY 不再斷字。箭頭不能用時是隱藏，停用圖未接；次要鍵依素材說明維持文字連結。樣式在 `assets/css/ui-next.css`，任一張圖載不到就維持正式外觀。
