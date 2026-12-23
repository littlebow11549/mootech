# 喵來神掌（Meow Fu Master）交接

更新：2026-12-23。分支 `claude/meow-palm-architecture`，repo `mootech-asia/cms_system`，資料夾 `event/20261223_meow_palm/`。
**不發布、不推 main、不接真實金流。** 使用者說 OK、製作完成後，才一次備份到 `littlebow11549/mootech`。

## 使用者需求

- 流程：商城購幣 → 投幣入帳 → 左右滑選美式街頭／練武場／森林 → START 扣 1 CREDIT → 60 秒打箱 → 結算 → 抽寶。
- 局內沿用波特的水平拖曳手感：拖曳只轉向，點按才出掌。MP 條固定在三招下方。
- 木箱 1 分、金箱 10 分、誤打老鼠 −3（最低 0）。每 10 分抽寶 1 次，餘分留到下一局。
- 金／銀／銅紋章換 3／2／1 CREDIT，或收藏；每枚只能用一次。不套用免費 50 抽。
- 支援繁中、英、韓、泰。角色預留雙掌骨架、掌心發射點、說話口型。
- 依核定畫面實作，不自行更改美術設計，也不可把預覽圖貼成背景。
- 第一階段用可替換的簡單幾何，優先回傳相機、視角極限、座標、目標尺寸、HUD 安全區、素材接入規格。

分工：Claude 做架構、CMS、商城、遊戲邏輯、鏡頭、動畫接線、多語。Codex 做全部美術和三個正式 3D 場景。使用者安排 Tripo 製作喵大師。

## 核定畫面（圖不在 repo，本 repo 為公開；請向使用者索取）

- **投幣**：上方標題，中間主視覺，左側遊戲幣數與紅色「+」（開商城），右側 CREDIT 兩位數，下方 INSERT COIN 與投幣口、大硬幣。
- **選圖**：SELECT STAGE，大卡片加金色左右箭頭與名牌，三張縮圖（選中有勾），大圓形紅色 START「1 CREDIT」。
- **局內**：頂列依序為貓頭像、SCORE、紅底時間、COMBO、暫停；準心；漂浮木箱與金箱、箱頂探頭的老鼠；左右下角橘虎斑白掌；底部三顆圓形招式（20／50／100）與 MP 條。

## 已完成並實際跑過（本機 Chromium，390×844）

- 買幣、投幣（點擊與拖曳；拖到別處餘額不變）、滑動選圖、連點 START 只扣 1 CREDIT、三張地圖開局到結算。
- 滑鼠拖曳只轉向、不得分，會停在 52.7° 極限；點金箱得 10 分。
- 42 分得 4 抽、留 2 分；空箱、銅章換 1 CREDIT、銀章收藏。
- 規則測試 10 項通過，含重送不重複扣款、紋章不可重用、技能停錶、最後一秒判定。

## 檔案

| 檔案 | 用途 |
|---|---|
| `assets/js/config.js` | 所有可調數值與素材路徑 |
| `assets/js/state.js` | 帳本與回合規則，不碰畫面 |
| `assets/js/wallet.js` | 模擬交易；接正式後端時換掉 `createSimWallet`，成員名稱不變 |
| `assets/js/input.js` | 波特拖曳手感 |
| `assets/js/stages.js`、`scene.js`、`character.js` | 簡單幾何場景與 GLB 載入、3D 引擎、角色與口型介面 |
| `assets/js/app.js`、`i18n.js` | 畫面流程、四語文字（繁中用 Ctrl+Alt+L 或遊戲中心帶 `?lang=zh`） |
| `docs/STAGE_CONTRACT.md` | 給 Codex／Tripo 的接入規格 |
| `tools/event-meow-palm/` | 測試工具；`vendor-entry.js` 用 Vite 打包成 `vendor/three-gltf.min.js` |

執行：在 repo 根目錄 `python3 -m http.server 8931`，開 `/event/20261223_meow_palm/`。加 `?dev=1&coins=5` 有測試控制 `window.MeowPalm`。
測試：`node --test tools/event-meow-palm/state.test.mjs`；`OUT=/tmp/shots node tools/event-meow-palm/flow.cjs`；`OUT=/tmp/shots node tools/event-meow-palm/gestures.cjs`（後兩個要先開伺服器）。

## 還沒做／還沒驗

1. 有無介面的同鏡位截圖、雙掌與 HUD 遮罩圖、原速短片。`capture.cjs` 是舊版雲頂道場用的，要改寫才能用；`scene.js` 已有 `pawMask`。
2. 三招的畫面效果還沒在新版逐一看過；沒有音效。
3. 未測：真實手機與手指操作、360 與 1440 寬、短 iframe、切到背景、黑屏恢復、GLB 載入成功與失敗、減少動態、降速效能、三語版面（只看過英文，以及韓文的結算與抽寶）。
4. 尚未接 CMS：各版活動選單、活動頁 iframe、遊戲中心零幣返回，待使用者同意發布時再做。
5. 尚未登錄 `event/ASSET_MANIFEST.json` 與 `event/README.md`，缺活動 README。`scripts/event-assets.py check` 在此分支會中斷：它只讀 `window.EVENT_CONFIG` 格式，而本活動的 `config.js` 是 ES module（`export`）。合併 main 前必須先解決，做法是讓腳本支援 module，或加一份相容設定。
6. 招式按鈕目前是文字佔位，頭像、標題、紋章也是佔位，等 Codex 美術。

## 待使用者決定

- 抽數偏多：模擬每 1 CREDIT 平均得 8～18 抽，而紋章可換回 CREDIT，正式機率要很低，否則送出多於收進。目前抽寶是固定順序的測試結果。
- 畫面滑滿一個寬度約轉 114°，是照搬波特的數值，需在手機上確認會不會太快。
