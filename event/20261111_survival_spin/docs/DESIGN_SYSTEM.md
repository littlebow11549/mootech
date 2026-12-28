# 生存轉盤｜Survival Spin｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。正式現行轉盤；遊戲中心版 2026-12-24 批次已發布，CMS 規則勿混用。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

原創刺激但明亮的遊戲秀；圓形轉盤、粗黑輪廓、桃紅與墨綠高對比，樓梯/遊戲場的幾何縱深及票根或淡粉圓點、米白票卡為紋樣。受光前上方偏左偏粉，轉動時四周壓暗。保留 repo 現役角色，新增美術禁止任何影集識別、照搬場景、黑全罩面罩或特定號碼衣造型。

## 2. 色彩、字體與尺寸 token

`assets/css/skin.css [data-skin="survival"]` 覆寫 base：背景 `#f3ece0`／背板 `#06231f`；面板 `#fffaf2`／次面 `#f8e3ec`；文字 `#1c2624`／次 `#5d6b68`；主 `#e8327c`、副 `#ff6fa8`、金槽 `#ff4f9a`、深 `#9c1550`；危險 `#d62a5e`；LED 核心 `#fff1f8`／halo `#ff2786`；盤色 `#e8327c,#f3e9d2,#0f6b5f,#ff6fa8,#1d1d1f,#36b39b`，搭配各 `--ev-wheel-N-text`。不要拿 event.css 暖棕底色當正式 survival 色。

`assets/css/event.css` 共用結構同 Lucky，480px H5 置中、4/8/12/16/20/24/32/40px spacing、8/16/999px radius，輪盤 `min(84vw,380px,max(calc((100svh - 340px)/1.32),240px))`。系統字 fallback：Segoe UI、Noto Sans KR/Thai/TC。`.ev-chances` 14/22px，短屏 12/18px，`.ev-modal-title` 18px；skin 特規 `.ev-modal-title{top:4.6%;height:14%}`。短屏捲動、手機橫屏提示、reduced-motion。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

`#floors` 樓層、`#wheelArea/#wheelDisc/#wheelBulbs`、`#chances`、`#btnSpin/#btnAutoSpin/#btnQuick/#btnSkipSpin`、Shop、ticker、收藏、紀錄、`#resultModal` 與批次、分享、loading/空/零次。用標籤與數字表達危險／安全，不單靠紅綠。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`assets/js/config.js` `skin:'survival'` 載 `skin.css`，`floorSize:10`，遊戲中心每十次樓層+1；轉動 5000ms、快速1800ms、至少6圈、24燈、hold600ms。既有 skin 角色 poster/idle/spinning/result 配圖、按鈕、輪框、指針、片段與聲音均按 ASSETS 與 config。新角色慶祝與音樂待交接決定，不擅自改。遊戲中心新橫排 zh Logo 已由 Games 側正式套用，不是本活動字標槽全面重製。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

CMS en/ko/th、zh 內部；survival skin strings 已含 ja，Games hub 目前日文仍送 en；字標資產按 config，不以文案存在當作字標已交。遊戲中心 `from=game-center` 存檔與每日補充獨立、商城規則不變。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

連續 9→10→11 次、樓層+1，普通/快速、自動停止、紀錄與收藏；盤面扇區與結果一致；確認原創視覺與禁止識別符號。大獎演出待使用者觀看，未實機。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/DESIGN_TASKS.md](../docs/DESIGN_TASKS.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../README.md](../README.md)
- [../assets/css/event.css](../assets/css/event.css)
- [../assets/css/skin.css](../assets/css/skin.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

### 貼到新對話

> 接手 生存轉盤｜Survival Spin，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。

## 票根 GUI 元件與 3D 守衛（正式外觀，2026-12-26；`?ui=old` 看回舊版）

AR-086 的 50 張元件加規則框拆段，共接入 38 張；AR-100 守衛近、遠兩個模型。使用者 2026-12-26 核准，已是正式外觀。原稿在 `art/gui-2026`（`74b93854`）與 `art/ar100-guard-model`（`23d7fb80`）。

- `config.ui` 列圖片、`assets/css/ui-ticket.css` 與模型；`assets/js/ui.js` 套用，圖片一併交給進站載入畫面，任一張載不到就整組退回原外觀。樣式都限定 `[data-ui="new"]`。`?host=2d` 只看新外觀配原角色圖。
- 控制列四顆鍵高 54px，自動／快速／略過等寬，商城同整排寬；九宮格左右 27px，鍵形底下墊同色避免細縫。快速鍵關用白字加深色描邊，開用深字。
- 結果票根依獎項等級選：再試一次 `retry`、一般 `win`、等級 3 以上 `grand`；十連取整批最高等級。收下鍵是票根槽位上的透明互動層。
- 規則／紀錄框拆成上段、缺口、下段與可平鋪直邊，內容多長缺口都不變形。
- 樓層票根只在遊戲中心顯示。語言切換、日期列、中獎跑馬燈依認可稿不顯示。
- 守衛由 `assets/js/guard.js` 掛上，載入器沿用喵來神掌的 `vendor/`。觸控裝置用遠版，滑鼠裝置用近版；載入完成才蓋過原角色圖，沒有 WebGL2、模型載不到或畫布遺失都留原圖。減少動態時停在站姿。
- 動作對應：進場揮手、待命（每 8 秒左右看一次，偶爾揮手）、按下指向轉盤後等待、再試一次失落、中獎小歡呼、大獎大歡呼後跳舞、過關行禮。

### 2026-12-28 守衛持握與站位（guard1）
- 沿用 AR-100 已上線近／遠版角色及十段動作，增加不可操作的舞台裝飾道具，造型參考既有 SRC001 原畫。右手始終持握，待機、左右看、期待與失落時左手支撐，其餘由自由手表演；不含發射、瞄準或戰鬥機制。
- 3D 主持人右側定位由 -36% 收進為 -12%（以操作台寬度為基準），角色尺寸、Y 位置、既有界面與轉盤不變，陰影中心跟隨；`?host=guard-old` 為原 3D 外觀回退，`?host=2d` 保留既有原圖回退。原始 GLB 不覆蓋。
- 技能調用：共用 `projects/cms_system.md`、`event-workflow`、`character-motion-rabbit`（確認 3D 既有路徑，不用 2D 補間）；本次由 ④美術／③動效修正，⑥以 Chrome 320、390、1000px 及動作畫面驗收；維持設計系統、機率、扣次、音訊與獎項。零點數。
### 2026-12-28 恢復原版 2D（host2d）
依熊隊長選擇，原本的 IMG019 待機、IMG017 期待／揭曉、IMG018 失落與 IMG020 poster 恢復為正式預設，使用原始 2D 動畫及站位，沒有重繪。票根介面保留。3D guard1 僅以 `?host=3d` 預覽，原 3D 仍可用 `?host=guard-old`；`?host=2d` 明確回退仍有效。原 GLB、素材、轉盤玩法、聲音及扣次均不動，0 點。
