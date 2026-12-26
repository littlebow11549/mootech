# 沙漠寶箱｜Desert Treasure Blind Box｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。CMS 現役獨立活動（非目前六款遊戲中心入口之一），不得套用中心轉盤的新版存檔規則。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

拱門頂、神燈鎖扣、刻紋金銅／木紋、綠松石鑲嵌、沙岩與羊皮卷頁構成視覺母題，前上方偏左暖光。黃金寶箱材質一致，不用任意色票重染；現役聳立神燈精靈、青金繡背心、金腕環及魔法煙霧按既有定案。

## 2. 色彩、字體與尺寸 token

`assets/css/theme.css` 背景/背板 `#1B1446`，面板 `#FFF5DF/#F0E5D2`，文本 `#30213F/#645470`，主 `#79531B`／副 `#C2334D`／accent+focus `#2BB5A7`，金 `#D4A537`；common `#C99A4F` rare `#2BB5A7` epic `#C2334D` legendary `#FFD36B`。vault base `#102c2d`、face `#183d3b`、ink `#f5e6c8`、metal `#b98538`、shine `#efd092`；folio paper `#fff2d5`。沙霧 `--ev-depth-sand:#e6c28a`。

共用 unbox H5 480px 置中，系統多語字型、4/8/12/16/20/24/32/40px scale、8/16/999px radius（主題卡 `border-radius:0`）。`--ev-scene-size:min(84vw,380px,calc((100svh - 400px)/1.32))`，舞台短屏下限另依共用樣式；`.ev-card` padding0 24px 26px、`.ev-card-title` 27px/1.3，韓泰23px；ready `.ev-status` min-height33px，en/ko/th16.5px。`@media min-width:386/404/430px` 與 max-width600px。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

六箱 carousel、旋轉選箱、開蓋/取消、獎卡翻開、領取、單/批次、普通/隱藏結果與零次、loading、空紀錄、Shop/ticker／規則、分享、sound。以原形狀與綠松石嵌飾維持跨面板連續，勿用星盤 card pack 皮替代；共用引擎保留原判定。

實作選擇器：`#stage/#scene/#btnPrev/#btnNext`、`#chances/#btnAction/#status/#btnBack/#btnSkip/#btnShop`、`#reveal/#revealCard/#revealGrid/#btnReveal/#btnRevealAll`、`#recordList/#recordEmpty/#loading`。開箱特有 `#spiritStage/#revealVortex`。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`config.js openMs:1800`、mascot loop 2000ms；四段待機、期待、中獎、再接再厲 12fps（DESIGN_TASKS 精修段），失敗載入、reduced-motion、離屏/結果覆蓋保留靜態版。需求單最新箱正面 640×400、側512×320、拱蓋512×512，內蓋/內壁/底板512×352 金線絨布，現役 ASSETS 優先。場景低空沙霧/沙粒與花瓣保留；神燈鎖扣正面，材質不烘地面陰影。config.sounds 既有 BGM、選擇/開箱/翻牌/稀有度聲音，不自行生成或代換。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

CMS en/ko/th，zh 內部，缺譯 en；本活動沒有遊戲中心每日補充新規，保留現有規則。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

實際開蓋檢查正側面 UV、箱內與軸承/地腳、神燈位置；動態粒子需正常亮度下可辨，精靈待機/期待/成功/失敗原速。長獎名、批次、空資料、零次及轉場，與另外兩款 unbox 回歸。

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

### 貼到新對話

> 接手 沙漠寶箱｜Desert Treasure Blind Box，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。

## 8. AR-089 寶庫 GUI（預覽，2026-12-26）

- 網址加 `?ui=new` 才開啟；不加就是現行正式版，畫面不變。`assets/js/ui.js` 讀 `config.js` 的 `ui`，把 IMG031–063 設成 `--ui-<name>`，樣式在 `assets/css/ui-vault.css`；任一張圖載不到就整組退回正式版外觀。共用引擎 `shared/unbox-3d` 沒有改，其他活動不受影響。
- **揭曉寶庫**：門楣、寶庫格、地面分開組，格數跟著實際結果（1 箱放大成一格、2–4 箱置中、5 箱以上三欄、多頁照原分頁）。最後一排空位與牆面的封閉拱門只是 CSS 裝飾，不在清單裡，也不進朗讀。
- **稀有度**：底座、名牌、燈光都讀該結果的稀有度標籤；`Try Again` 用灰色底座與名牌，沒有燈光、圖示與稀有度。每頁第一個最高稀有度的獎品燈光加亮。
- **提示牌**放在原本日期的位置，不蓋精靈與寶箱；新外觀不顯示活動日期、語言切換與中獎跑馬燈（依認可稿），語言仍跟著網站與網址。
- 開箱、領取、商城三顆同一張 IMG017 圖、同為 330×99；次要鍵 48px 高；音效鍵點擊範圍 48px。
- 規則與紀錄用暖紙面板，標題在金色牌上；編號、文字、日期都由程式排。
- Chrome 模擬已看：320×640、390×664、390×844、412×780、1440×900；EN／KO／TH／ZH；四種稀有度、全 Try Again、1／2／4／10 箱、兩頁、空紀錄與有紀錄、次數用完、往上滑開箱、缺圖退回。**實體手機未測；等使用者認可才換正式。**
- 沒有用到的元件：`vault_10_backplate`（固定十格，改用模組）、`generic_dialog_panel`、`panel_heading`、`chance_badge_ref`、`glyph_tap`、關閉鍵與箭頭停用態。
