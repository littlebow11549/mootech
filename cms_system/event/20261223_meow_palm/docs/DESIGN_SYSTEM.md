# 喵來神掌｜Meow Fu Master｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。現行 3D 掌擊 FPS 風格試玩。局內 60 秒為一般模式，派對獨立規則；CMS 與遊戲中心入口存檔、幣／CREDIT 邊界不同，無真實扣款。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

復古機台：金屬/紅金字牌、六角進度、圓形按鈕、藍皮革紋與金紅描邊，保留現役 喵喵（毛髮/表情/服裝）和三場街頭/武場/森林及派對場。場景光色由 stage token 定義，3D 水、風、葉片和照明有活力，HUD 不遮準心/目標。不要把未審 V7/V10 或美術 trial 當正式角色。

## 2. 色彩、字體與尺寸 token

`assets/css/theme.css :root` backdrop `#0c1120`、ink `#0a0f1f`、text `#fff8df`、muted `#cfdefa`、label `#ffda67`、LED `#ffb52f`、navy `#16264f/#0d1732`、main `#b3201c/#7c1210`、gold `#f5bd33`、MP `#22b8e6`。wave `#d23a26`／beam `#1b78cf`／flurry `#6a35ad`；三場天空/日光/地面與 party 皆 `--ev-3d-<stage>-*`；fill leather、hexrim、panel、vault 保留既有漸層/紋理。

`--ev-font-display/text/led` 使用 MP 專屬 Latin/Thai/Hant/Hangul 字型 subset，授權 `docs/FONT_SOURCES.md`。`main.css .mp-top` 58px、gap6/padding0 6；分數/Combo 24px、時間26px、label13px；`.mp-pause` 44×44；`.mp-bottom` 156px + safe inset，pad10px 20px；`.mp-skill`80×100/內圖76×76，`.mp-mp`28px。`hud.css #hud[data-court]` 用 min(cqw,dvh) 覆寫；`STAGE_CONTRACT` 390×844 基準 top69、準心182,350,26,26、bottom y696 h148、搖桿20,590,82,82（舊遮罩與現行 CSS 實測需比對，非保證）。桌機480px置中／min-height560，viewport-fit=cover。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

`#coinScreen` 投幣、`#selectScreen` 選場/模式、`#stage/#view/#hudTop/#score/#time/#combo/#skills/#mpBar/#stick/#viewKey`，`#gate` loading/retry/倒數；暫停、結算、抽寶、收藏與兌換、記錄、商城、稀有度、導航。按鍵 disabled、MP不足程式調暗；盤面文字/數字不烘圖。幣、CREDIT、派對票、遊戲中心加幣不可混淆。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`STAGE_CONTRACT` 公尺/Y上/正前−Z；場景 GLB 保持原點、走位與 COLLIDER_ 網格契約，`stages[].ambience` 與節點/材質名不能任改。首人稱手掌指尖−Z；木/金箱1m中心，老鼠腳底原點+Z。建議（未實機量測）場景≤6萬 tris、≤60材質批次、≤6MB；未支援 Draco/Meshopt/KTX2（交付前再核現行載入器）。`config.js` 60秒、3秒倒數、pointsPerDraw100，舊 README 的10分為歷史快照。現行三招、命中 VFX/SFX、不同 stage 音樂路徑按 config 的 `art/props/ fighter/sounds/music`，不將候選貼圖、原檔或測試音源當現役。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

四語 en/ko/th/zh。投幣、數字、場名、技能、按鈕全部 DOM；各語 Logo 分槽。遊戲中心 ja 入口並非 CMS 全功能 ja，CSS 字型目前 no JA 專屬 token。派對−30無護盾扣 combo（保底0），guard 先消耗，Auto Hit 保護；這是最新規則非 DS 建議。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

四場選擇/鎖定、投幣成功/失敗、完整局、兩種視角/走位、三招/MP0/50/100、`#gate` 失敗重試不扣 CREDIT、結算/收藏/派對；模型接入與光影水風連續錄影，hit target 的 44px 熱區、底部手勢區、四語及短屏；派對 100→70（非上段階梯）；現役 source/deploy 與實機分開，空白占位、候選素材不冒充批准。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/STAGE_CONTRACT.md](../docs/STAGE_CONTRACT.md)
- [../docs/HANDOFF.md](../docs/HANDOFF.md)
- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../docs/FONT_SOURCES.md](../docs/FONT_SOURCES.md)
- [../docs/SOUND_SOURCES.md](../docs/SOUND_SOURCES.md)
- [../README.md](../README.md)
- [../assets/css/theme.css](../assets/css/theme.css)
- [../assets/css/main.css](../assets/css/main.css)
- [../assets/css/hud.css](../assets/css/hud.css)
- [../assets/css/cabinet29.css](../assets/css/cabinet29.css)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

## 8. 機台 GUI 元件（正式外觀，2026-12-26；`?ui=old` 看回舊版）

AR-088 的 40 張元件接入 23 張（約 280 KB），使用者 2026-12-26 核准，已是正式外觀。原稿在 `art/gui-2026`（`0b74c6b3`）。

- 入口：圖表在 `config.js` 的 `ui`，`assets/js/ui.js` 於背景載入圖與 `assets/css/ui-cabinet.css`，全部到齊才換上；任一檔載不到就維持原外觀，不影響進場。
- 換了：暫停視窗、標題、設定列；紀錄三分頁、重設、四個欄位、日期圖示、戰績列、空狀態；設定面板與開關；首頁紀錄入口改安靜鍵；共用紅鍵與次要鍵（結算、抽寶、收藏、商城、載入重試）一致換上。
- 空狀態票根機只在 `history.empty`（該分頁完全沒有資料）出現；篩選無結果、日期顛倒、載入中、載入失敗維持原訊息與重試。高度 640 以下改為圖左字右，避免說明被擠出畫面。
- 日期仍是原生 `type=date`，只換指示圖示；欄位標籤與內容 14px，按鍵文字 16px 以上，點擊高度 44px 以上。
- 沒換：機台、喵喵、場景、HUD、招式、準心、模式、投幣口、START、音效鍵與所有聲音。
- 沒用到：`record_score_track`（沒有對應的數值條）、`icon_close`（沒有既有關閉鍵）、`glyph_reset`、`sound_on/off`（沿用原 SVG）、停用態分頁／欄位／戰績列／安靜鍵（沒有對應狀態）。欄位三種圖內容相同，只交付一組。

### 貼到新對話

> 接手 喵來神掌｜Meow Fu Master，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。
