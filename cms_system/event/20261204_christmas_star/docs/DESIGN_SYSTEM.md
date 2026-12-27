# 聖誕星願｜Christmas Star｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。正式現行主題；既有 `SPEC_LOCK.json`／DESIGN_TASKS 為鎖定依據，最新 12/24 角色反應以 HANDOFF 為準。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

翡翠綠聖誕舞台、樹燈、星飾、紅絲絨、白毛絨及金繡線；木質吊牌/雙長繩、禮物吊飾為簽名。成年韓系偶像約 1:3 Q 版擬真；臉、栗色長捲髮、星髮飾、服裝與接地照原定案，不換角色。

## 2. 色彩、字體與尺寸 token

`assets/css/theme.css :root` 覆寫 `event.css`：bg `#fff6ea`／backdrop `#08241e`／surface `#fff8eb`／surface-2 `#0e463c`；text `#47261e/#785746`，primary `#8c0d26/#b71d39`，gold `#e7be71/#906226`，on-accent `#fff5d8`；禮物 glow `#ffe39a`、燈 `#ff7164/#8df5cf/#ffcd68`、snow `#fffaf4`。

`event.css` 480px 置中、750px 設計基準、系統多語、間距4/8/12/16/20/24/32/40px、radius 8/16/999px。theme `.ev-console .ev-chances` 44px高、13px/24px；`.cs-actions` gap8px，主/Auto/Skip/Shop 高 clamp(44px,12vw,56px)，文字 clamp(12px,3.4vw,15px)。`.cs-gift-number` Georgia 800 9–13px，gift name 8–10px 為現行例外（待實尺寸可讀性重驗）；結果吊牌 max180px、字13/11px，窄版另調，不壓臉或手。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

樹上禮物 `cs-gifts/cs-tier`、追光、抽次數、`#btnSpin/#btnAutoSpin/#btnSkipSpin/#btnShop`、結果 `ev-modal`（舞台左側吊牌，非中央全屏罩）、`cs-result-pager`、批次逐筆/總領取、ticker、規則、記錄、loading/retry/零次/空資料。保持樹與角色可見、所有可變文字由程式疊字。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`config.js spinDurationMs:4000`，原始 24 幀/12fps/2秒的動作鎖定；最新 12/24 `HANDOFF.md` 更新 11 段 600×750/格，三呼吸待機48→24格；按下→160ms 內回共同站姿→期待循環到開獎→歡呼完整，舊排隊被最新取代；期待前置最多4秒，指定 DIS 全身光流，非局部肢體貼圖。

保留三語主標690×240 真透明（CMS），獨立樹/角色/禮物/結果框/雪花/燈特效與既有 `sounds`。遊戲中心橫式 zh Logo 與 CMS 舊素材分開。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

現行 CMS en/ko/th，zh 內部；遊戲中心只改共用獎品/日期/規則等部分，轉盤新批次仍未全套移植。長泰文與韓文、批次標籤不縮至難讀。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

單/批次追光落點、Skip、防重複扣次、領取、歸零/再一輪、背景暫停；原速連續拍期待接歡呼、樹光持續、角色不可漂／被吊牌遮臉。已報模擬延遲不等於實機；未測實體手機。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/SPEC_LOCK.json](../docs/SPEC_LOCK.json)
- [../docs/DESIGN_TASKS.md](../docs/DESIGN_TASKS.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../README.md](../README.md)
- [../assets/css/event.css](../assets/css/event.css)
- [../assets/css/theme.css](../assets/css/theme.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

### 貼到新對話

> 接手 聖誕星願｜Christmas Star，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。

## 9. AR-083 GUI 元件接入（正式版，2026-12-26）

元件原稿、尺寸與九切在 `art/gui-2026` 分支 `assets/source/gui_v2/`；2026-12-26 使用者確認後換成正式外觀，網址加 `?ui=old` 可看換裝前。

### 設計調用紀錄
查 skill-library `projects/cms_system.md`：event-workflow、ui-craft `game-ui-art`、`mobile-viewport`、`i18n-layout`。簽名形是絲絨吊牌與蝴蝶結，材質為紅絨、金線、奶油紙，左上暖光；顏色沿用本活動 token。

### 結構
- `config.ui`：樣式、41 張執行圖（IMG086–126）、獎品圖示對照。`skin.js` 以 `--ui-<name>` 提供圖片並標 `data-ui="new"`；任一張載不到就整組退回原外觀。
- `assets/css/ui-velvet.css`：全部只在 `[data-ui="new"]` 生效。樹、女孩、12 個掛點、字標、獎池、機率、扣次未動。
- 按鈕用 `border-image`，兩端寬度與高度用整數 px；圖下墊同色底，非整數螢幕倍率才不會從接縫透出舞台。
- 主鍵高 80／72／66／60px（依寬度），次鍵 48px，領獎鍵 42／36px 但觸控範圍 ≥46px，圓形圖示 36px、觸控 44px。
- 文字留在兩側葉紋之間；放不下就折兩行，≤379px 與韓文的商城鍵收掉圖示。
- 吊牌最寬 204px，只在舞台左側；標題從蝴蝶結下方開始。批次結果的左右鍵在獎品圖兩側、頁數在圖下。大獎吊牌：獎項 `tier` ≥3，沒有 tier 時看原本的開獎等級。
- 語系列、日期列、跑馬燈依 AR-091 不顯示；日期列保留高度，樹的位置不變。

### 沒用到的元件
`modal_parchment`、`icon_close_*`、`icon_sound_*_disabled`、`icon_up_disabled`：目前沒有對應的視窗或狀態。規則區的綠絨底沒有交付圖，先用同色系漸層。

### AR-066 opt-in host representative preview
- `assets/3d/models/christmas_star_3D001_host-preview-v1.glb`: SHA-256 `11b08cfefb0137f10ddc549bd6d5d59db7df24911004110073ae273767814b41`, 1693268 bytes, verified original candidate artifact; idle and joy_big only. 2D fallback retained. Original source: art/ar066-rabbit-christmas@d716c7869acfcd4a6b4f0767bb793413212e1755. Not a complete animation package.


## 2026-12-27｜聖誕妹 V6 全動作正式定案（AR-066）

聖誕妹以核准高畫質 2D 成年韓系 Q 版造型為定案，保留栗色髮型、星髮飾、既有服裝與角色尺寸；12 段全身動作，600×750/格（IMG127 海報、IMG128–157 24fps 分頁 atlas），保留 V4 素材。角色靴子下使用獨立柔和地面接觸陰影；不變更樹、禮物、結果吊牌及控制區。

- 使用者已核准推到正式。無 host 查詢參數為 V6；?host=2d-v6 同正式，?host=2d-v5 保留歷史預覽；?host=old 明確回到升級前原 2D，原有 3D 參數保留，不改抽獎、機率、扣次或獎勵。正式 CSS 沿用已核准的 V6 佈局；若修復需重新發布，不覆蓋舊素材。
- 原稿與製程：[版本素材](../source/images/christmas_star_SRC013_jiyoon-fullpose-2d-v4/)；[V6 驗收、全動作與源資料](../../shared/hosts/docs/ar066-preview-2d-v6/README.md)；[正式驗收](../../shared/hosts/docs/ar066-formal-2d-v6/README.md)。
- 320／390px Chrome 測試為隔離 mock，未進行真實支付、抽獎交易或實體手機驗證；正式發布狀態及 Git 提交另見根 HANDOFF。
