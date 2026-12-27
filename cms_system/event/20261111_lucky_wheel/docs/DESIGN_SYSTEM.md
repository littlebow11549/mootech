# 幸運轉盤｜Lucky Wheel｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。正式現行轉盤；遊戲中心版已併入 2026-12-24 兩轉盤共用功能（CMS 入口不等同遊戲中心入口）。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

圓形金屬燈泡盤與厚實弧形 Logo 為簽名；百老匯暖舞台、木紋地板、布幕與立體金色底座；前上方偏左暖白聚光（需求單約 3200K），燈泡、地板光圈與轉盤反光同方向。兔比保留白毛、墨鏡、耳機、素面羽絨背心及既有表演。

## 2. 色彩、字體與尺寸 token

`assets/css/event.css :root`：背景 `--ev-color-bg #fff6ea`／背板 `#2b140a`；卡面 `#ffffff`／次面 `#fdebd6`；文字 `#4a2a1c`／次文字 `#8a6650`；主 `#e5484d`／副 `#ff8a3d`；金 `#f2b53a`／深金 `#9a5a14`；危險 `#c62f35`；LED 核心 `#fff7d6`／光暈 `#ff9b32`。扇區 1–6 `#bd3048,#f7c65c,#b92f73,#f6a15a,#157d77,#6941b5`；沿用各 `--ev-wheel-N-text`。

`body max-width:480px`，置中；`--ev-wheel-size:min(84vw,380px,max(calc((100svh - 340px)/1.32),240px))`；`.ev-title` 最大 `min(400px,92%,calc((100svh - 420px)*1.4))`，短嵌入版另有寬度下限。`--ev-space-1/2/3/4/5/6/8/10`＝4/8/12/16/20/24/32/40px；圓角 8/16/999px；`--ev-font`＝系統字、Segoe UI、韓泰繁中 fallback；`.ev-chances` 14px／strong 22px，短屏 12/18px；`.ev-modal-title` 18px、獎品 22px。`@media max-height:760px`、窄於360px、手機橫向旋轉提示和 reduced-motion。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

`#stage` → `#wheelArea/#wheelDisc/#wheelLabels/#wheelBulbs`；`#chances`、`#btnSpin/#btnAutoSpin/#btnQuick/#btnSkipSpin/#btnShop`；`#ticker`、規則、`#collectionList/#recordList`、`#resultModal/#autoResults`、分享 sheet、toast；音量 `#btnSound[aria-pressed]`。待機→按下鎖定→轉動→快速/Skip→揭曉→批次逐筆/結束，另有 loading、零次、停止自動、空紀錄。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

config `skin:'broadway'`，`spinDurationMs:5000`、`quickSpinMs:1800`、`minFullTurns:6`、`bulbCount:24`、`idleSwapMs:6000`、`resultHoldMs:600`。盤面由程式依獎項數畫，不把名稱/機率烘進圖。`images.title` 英韓泰正式 Logo，各語原稿 690×240 透明（`zh` 槽目前指向 en），`wheelFrame/wheelStand/pointer/spotlight/lightPool/stageVignette` 分槽。兔比動作以 config 的 loop/實際 atlas 為準，舊設定單需與 ASSETS 現行版本比對。音效按 config.sounds 既有 sound.js 路徑，不新增或混用。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

CMS 公開 en/ko/th、內部 zh；遊戲中心版另有 ja 文案（`shared/strings.js` 等），但當前 Games hub 日文啟動仍傳 en；不要宣稱日文 Logo 已接全。最新 50 抽、每日補充與分離存檔只按現行入口規則，不外推。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

同尺寸驗盤面指針中心與揭曉一致、普通/快速/停止/連點/最後一抽/跨頁重整、紀錄和收藏。grand-prize 大獎演出仍需使用者看效果。保持原先受光、兔比不遮按鈕；角色原生姿勢與補間幀數分開記錄。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/DESIGN_TASKS.md](../docs/DESIGN_TASKS.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../README.md](../README.md)
- [../assets/css/event.css](../assets/css/event.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

### 貼到新對話

> 接手 幸運轉盤｜Lucky Wheel，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。

## 8. AR-085 舞台 GUI（正式，2026-12-26）

- 預設就是新外觀；`?ui=old` 看回舊版。`assets/js/ui.js` 讀 `config.js` 的 `ui`，把 IMG041–065 設成 `--ui-<name>`，樣式在 `assets/css/ui-stage.css`；任一張圖載不到就整組退回舊外觀。
- 三顆控制鍵同為 54px 高：自動（紅）、快速（橘棕，開啟轉亮橘並顯示 ON／OFF）、跳過（黑）；商城鍵同寬。
- 結果框分三種：`data-grade` 為 `win`、`grand`（稀有度高的獎，與光效共用同一個分級）、`retry`（再轉一次）。十連結果依當次最高的一項決定。
- 七個獎項圖示採 V5 簡潔版，只換活動自己的圖；後台或遊戲中心給的獎項圖不動。
- 獎池、機率、次數、存檔、動作順序與聲音都沒有改。實體手機未測。

### 小按鍵補狀態（AR-085，正式）

分享面板的關閉鍵（IMG066–067）與次要鍵（IMG068–069），一般與按下。關閉鍵原稿中央有直接縫，轉檔時取左半鏡射補平，原稿不改。這兩種按鍵沒有停用情境，停用圖未接。樣式在 `assets/css/ui-next.css`，任一張圖載不到就維持正式外觀。

### AR-066 opt-in host representative preview
- `assets/3d/models/lucky_wheel_3D001_host-preview-v1.glb`: SHA-256 `4fc20efe220e7898ac5e226a3cf39dbebc23acfbc25bdb7551c522a0f4ff0331`, 3328216 bytes, 1024px texture-only reduction of candidate (original 18386356 bytes, SHA-256 `7d368bea6be03f1fb4d68c481b298a5b28965b3f7bd527775f285c20f92d4147`; non-image data byte-identical); idle and joy_big only. 2D fallback retained. Original source: art/ar066-rabbit-christmas@d716c7869acfcd4a6b4f0767bb793413212e1755. Not a complete animation package.


## 2026-12-27｜兔比 V6 全動作正式定案（AR-066）

兔比以核准高畫質 2D 白毛、彩色墨鏡、耳機及海軍藍背心為定案；角色框寬 60%（原 V5 52%，放大約 15.38%），right:-11.2%，bottom:calc(100% + 72px)。四段待機／旋轉期待／慶祝／失落皆已保留全身；IMG075 與 IMG076 的期待及失落已去除眉毛，另三個 IMG070/071/073（海報、待機及慶祝）沿用核准 V5。兩段 48 PNG 記錄，皆為 2 秒／24 fps 目標，等同幀合併後分別 41、46 個 WebP 幀；使用獨立柔和地面接觸陰影，而非輪廓陰影。

- 使用者已核准推到正式。無 host 查詢參數為 V6；?host=2d-v6 同正式，?host=2d-v5 保留歷史預覽；?host=old 明確回到升級前原 2D，原有 3D 參數保留，不改抽獎、機率、扣次或獎勵。正式 CSS 沿用已核准的 V6 佈局；若修復需重新發布，不覆蓋舊素材。
- 原稿與製程：[版本素材](../source/images/lucky_wheel_SRC010_rabbit-fullpose-2d-v6/)；[V6 驗收、全動作與源資料](../../shared/hosts/docs/ar066-preview-2d-v6/README.md)；[正式驗收](../../shared/hosts/docs/ar066-formal-2d-v6/README.md)。
- 320／390px Chrome 測試為隔離 mock，未進行真實支付、抽獎交易或實體手機驗證；正式發布狀態及 Git 提交另見根 HANDOFF。
