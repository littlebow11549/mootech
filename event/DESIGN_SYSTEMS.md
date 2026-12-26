# CMS 活動設計系統總覽（8 款）

> DS-01｜2026-12-25｜現有版本盤點；基準 `a76c5fac22fbe320e93147f8d518b58a0df3e4e7`。此索引不要求重新製作或覆蓋現行程式、素材、既有 SPEC_LOCK/設計任務。
> 設計系統主責：①設計系統（中央維護/總監派工），⑥品質驗收獨立複核；本次文檔工單分支 work/design-system-cms-20261225，允許範圍僅八款 docs/DESIGN_SYSTEM.md、此索引與根 HANDOFF.md。輸入：現行 repo 的 event/README、HTML/CSS/config/鎖規及最新交接；交付：8 份個別設計系統＋查表。驗收：檔名/路徑、八款完整、token 值可回查、無程式/資產變動、文件回讀，不等於使用者美術驗收。

## 個別設計系統

| 活動 | 文件 | 入口／補充 |
|---|---|---|
| 幸運轉盤｜Lucky Wheel | [DS-01](20261111_lucky_wheel/docs/DESIGN_SYSTEM.md) | [活動](20261111_lucky_wheel/index.html) |
| 生存轉盤｜Survival Spin | [DS-01](20261111_survival_spin/docs/DESIGN_SYSTEM.md) | [活動](20261111_survival_spin/index.html) |
| 宇宙卡包（魔幻卡包）｜Cosmic Magic Card Pack | [DS-01](20261118_card_pack/docs/DESIGN_SYSTEM.md) | [活動](20261118_card_pack/index.html) |
| 沙漠寶箱｜Desert Treasure Blind Box | [DS-01](20261118_blind_box/docs/DESIGN_SYSTEM.md) | [活動](20261118_blind_box/index.html)・CMS 非遊戲中心入口 |
| 彩虹慶典｜Sweet Kingdom Drop | [DS-01](20261202_sweet_kingdom/docs/DESIGN_SYSTEM.md) | [活動](20261202_sweet_kingdom/index.html)・CMS 非遊戲中心入口・[SPEC_LOCK](20261202_sweet_kingdom/docs/SPEC_LOCK.md) |
| 聖誕星願｜Christmas Star | [DS-01](20261204_christmas_star/docs/DESIGN_SYSTEM.md) | [活動](20261204_christmas_star/index.html)・[SPEC_LOCK](20261204_christmas_star/docs/SPEC_LOCK.json) |
| 狗狗波特的驚喜｜Porter's Surprise | [DS-01](20261222_porters_surprise/docs/DESIGN_SYSTEM.md) | [活動](20261222_porters_surprise/index.html) |
| 喵來神掌｜Meow Fu Master | [DS-01](20261223_meow_palm/docs/DESIGN_SYSTEM.md) | [活動](20261223_meow_palm/index.html)・[場景接入鎖規](20261223_meow_palm/docs/STAGE_CONTRACT.md) |

八個活動以 [event/README.md](README.md) 的現行清單核對；shared、_template、歸檔與相容轉址不是獨立玩法。Sweet Kingdom、Christmas Star 既有 SPEC_LOCK 及 Meow Palm STAGE_CONTRACT 仍適用；新文件只聚合現行來源，不取代。

## 新 GUI 上線狀態（2026-12-26）

新外觀都由各活動的 `config.js` 的元件清單與開關程式套用；`?ui=old` 看回舊版，缺圖整組退回舊版。CMS 各版活動頁與遊戲中心用的是同一份活動，會一起更新。

| 活動 | 需求單 | 狀態 | 規格 |
|---|---|---|---|
| 幸運轉盤 | AR-085 | 正式 | [第 8 節](20261111_lucky_wheel/docs/DESIGN_SYSTEM.md) |
| 生存轉盤＋3D 守衛 | AR-086／AR-100 | 正式 | [最後一節](20261111_survival_spin/docs/DESIGN_SYSTEM.md) |
| 魔幻卡包 | AR-084 | 正式 | [第 8 節](20261118_card_pack/docs/DESIGN_SYSTEM.md) |
| 沙漠寶箱 | AR-089 | 預覽 `?ui=new`，等認可 | [第 8 節](20261118_blind_box/docs/DESIGN_SYSTEM.md) |
| 彩虹慶典（甜點王國） | AR-090 | 正式 | [第 8 節](20261202_sweet_kingdom/docs/DESIGN_SYSTEM.md) |
| 聖誕星願 | AR-083 | 正式 | [第 9 節](20261204_christmas_star/docs/DESIGN_SYSTEM.md) |
| 狗狗波特的驚喜 | AR-087 | 正式 | [第 8 節](20261222_porters_surprise/docs/DESIGN_SYSTEM.md) |
| 喵來神掌 | AR-088 | 正式 | [DESIGN_SYSTEM](20261223_meow_palm/docs/DESIGN_SYSTEM.md) |

## 共用鐵則與差異

1. **以每款現役簽名形狀、材質、光源、紋樣及 token 為基準**；不能用通用 CSS 框染色充數。UI 文字可伸縮，四角雕花保留；背景、裝飾不遮操作。不同活動 palette 不合併成一套，也不引入新顏色。
2. 轉盤/卡包/聖誕通用 H5 約 max-width480px、桌面置中；波特與喵來神掌依各自真 3D 及安全區設計。短 CMS iframe 要捲動而非壓縮舞台；例外與具體 selector 在個別 DS。
3. 共用按鈕 [buttons.css](shared/buttons/buttons.css) 美術 36px，可操作熱區與 focus 仍需按實際版面驗；音量靠右。一般控制 target ≥44px、重要主行動 ≥56px、文字≥4.5:1 為**未來 QA 門檻**，非斷言現行全部符合。Shop 在主操作下、跑馬燈上（有此元件者）；勿另加扣次或真交易功能。
4. 新入口美術包：無文字 icon、直式手機主視覺、獨立橫式桌機主視覺、繁中/英/日真透明 Logo 六槽；不把遊戲中心 i18n 與 CMS en/ko/th/內部 zh 混用。既有 event 有分支語系及入口特例（見各 DS）。動態文本、獎項數值不烘圖。共享素材單一來源，不改資產 ID；[規格](../docs/ASSET_STANDARD.md)、[換主題](../docs/EVENT_THEME_RESKIN.md)、[素材總覽](README.md) 與[manifest](ASSET_MANIFEST.json) 是實際契約。
5. 視覺、動態、玩法分開測：先對照已定案母圖/原始設定，360×640、390×844、1440×900 與短 iframe；必要時 320×568、手機橫屏、同一畫面所有合法語系、焦點/觸控、零次/空/錯誤/快速點擊/skip/批次；慢網路、reduced-motion、背景暫停。動態以連續畫面可辨為準，不以功能測試通過聲稱美術通過；不以模擬當真機。測試用隔離資料，不動玩家正式儲存、金額與發獎。
6. 已核准的 gameplay 模擬規則照現行：遊戲中心 `?from=game-center` 與 CMS 邊界、兩轉盤批准的存檔與收藏等只適用既有批次；其他活動勿套整批。234 項 QA 只盤點，待逐項裁示。
7. 設計變動先讀專案鐵則/共用技能庫，寫設計調用紀錄，交代表樣與必要的動態；使用者認可才批次。文檔無權改機率、規則、記錄、付款、語系或部署。

## 既有設計系統保留與稽核證據

- 以上 8 款未找到同名 DESIGN_SYSTEM.md，已存在的 DESIGN_TASKS/鎖規/接入規格/ASSETS 原檔保留。
- 已核對每款入口 HTML、config、實際 CSS 選擇器、event README／對應現行交接；波特 CSS 內嵌，喵來神掌分 theme/main/hud/cabinet，多款共用 CSS 的 override 已在個別文本說明。文件的數字屬原始碼讀值與需求契約，**尚未做瀏覽器算出樣式、實機及畫面量測／使用者視覺驗收**。
- 技能庫：已查 [README](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/README.md) 與 [CMS 查表](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/projects/cms_system.md)，採用 event-workflow、game-ui-art、mobile-viewport 作為既有 UI 規格比對和未來 QA 門檻。systems 新色票方法讀過未使用（既有色相鎖定）。無新增可重用技能或設計改版，本次只建 repo 專用設計系統，沒有新收件需推技能庫。
- [最新交接](../HANDOFF.md)；若 repo 後續改動令 DS 值不同，先逐條查核，再和原定案同步修訂；不應靠舊聊天回憶替代文件。唯讀盤點未修改任何程式/媒體，沒有另行部署，未花 Tripo 點數。

### 貼到新對話

> 接手 CMS 各活動設計系統，先取得 main 最新版，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、共用技能庫 CMS 查表，再讀 event/DESIGN_SYSTEMS.md 和目標活動 docs/DESIGN_SYSTEM.md。以源碼、已核准美術、SPEC_LOCK 與最新交接校對，不另造一套配色或共用模板。照事件入口、語言、畫面尺寸、元件狀態、動態和素材規格做實際對比；明列未測、未確認、候選和正式。修改須另依使用者授權，未批准不改 gameplay、不扣點、不發布。
