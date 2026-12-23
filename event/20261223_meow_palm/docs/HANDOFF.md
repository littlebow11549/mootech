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
| `assets/js/audio.js` | 音效；第一次操作後才下載，暫停與切背景時一起停 |
| `tools/event-meow-palm/` | 測試工具；`make-sfx.py` 產生自製音效；`vendor-entry.js` 用 Vite 打包成 `vendor/three-gltf.min.js` |

執行：在 repo 根目錄 `python3 -m http.server 8931`，開 `/event/20261223_meow_palm/`。加 `?dev=1&coins=5` 有測試控制 `window.MeowPalm`。
測試：`node --test tools/event-meow-palm/state.test.mjs`；`OUT=/tmp/shots node tools/event-meow-palm/flow.cjs`；`OUT=/tmp/shots node tools/event-meow-palm/gestures.cjs`（後兩個要先開伺服器）。
裝置測試：`node tools/event-meow-palm/devices.cjs http://127.0.0.1:8931 <輸出> <layout 360x640|embed|life|models|motion|touch|speed>`。
對位素材：`node tools/event-meow-palm/capture.cjs http://127.0.0.1:8931 <輸出> [stills|street|gym|forest]`。

## 2026-12-23 第二輪：原「還沒做」第 1～3 項

**1. 對位素材**　三張地圖用同一相機拍（工具會比對相機與目標座標，不同就中止）。有介面、無介面、純場景、左右極限、雙掌與 HUD 遮罩在 `docs/reference/`，座標在 `camera.json`。三段 10 秒短片（30fps、含音效）不進 repo，執行 `capture.cjs` 可重產。

**2. 三招與音效**
- 喵掌波：原本 0.1 秒就穿過箱子、0.4 秒才碎。改為掌印飛到哪一排、那一排才碎（近 0.23、中 0.29、遠 0.40 秒）。分數、MP、扇形範圍不變。
- 喵光波：原本近端太粗，蓋住約半個畫面。改為掌前細、目標端粗的光束。
- 喵亂打：原本掌打在隨機空處。改為每一掌落在碎掉的箱子上，並留下紫色掌印。
- 16 個音效已接上，是**候選音，待使用者試聽**。來源與授權見 `source/sounds/README.md`。音量、檔名在 `config.js` 的 `sounds`。
- 音效開關放在暫停面板（用共用按鈕美術），會記住。沒有放到頂列，因為核定畫面的頂列沒有這顆。

**3. 測試**（本機 Chromium 軟體繪圖；`devices.cjs` 可重跑）

| 項目 | 結果 |
|---|---|
| 360×640、390×844、1440×900 × 英韓泰繁 × 7 個畫面 | 通過 |
| 390×420 短 iframe（泰文） | 通過；舞台維持 560 高、在活動內捲動，所以頂列與招式無法同時看到 |
| 切背景、WebGL 中斷與恢復、封鎖儲存、無 WebGL | 通過（背景用模擬事件） |
| GLB 成功、404、壞檔、逾時、重試 | 通過，失敗不扣 CREDIT（用程式產生的測試模型，不是正式美術） |
| 減少動態 | 通過 |
| 模擬觸控：滑動選圖、拖曳、輕微晃動仍算點按、第二指 | 通過 |
| CPU 降速 6 倍 | 每格程式中位 14.6 ms、95% 在 25.6 ms 內；不含手機 GPU 繪圖 |

測出並修正：道具或角色 GLB 載不到會讓整個遊戲開不了（改用簡單幾何並在 console 警告）；畫面中斷時「繼續」沒反應（改為鎖住並說明）；無法顯示 3D 的裝置仍會收幣（改為不收）；韓文斷字斷在字中間。

## 還沒做／還沒驗

1. 真實手機與手指操作、手機 GPU 幀率、手機喇叭的實際聽感。音效只量過波形與時間，沒有人耳聽過。
2. 核定圖這一輪沒有收到附件，畫面未與核定圖比對。
3. 韓文、泰文未經母語審校。
4. 尚未接 CMS：各版活動選單、活動頁 iframe、遊戲中心零幣返回，待使用者同意發布時再做。
5. 尚未登錄 `event/ASSET_MANIFEST.json` 與 `event/README.md`，缺活動 README。`scripts/event-assets.py check` 在此分支會中斷：它只讀 `window.EVENT_CONFIG` 格式，而本活動的 `config.js` 是 ES module（`export`）。合併 main 前必須先解決，做法是讓腳本支援 module，或加一份相容設定。
6. 招式按鈕目前是文字佔位，頭像、標題、紋章也是佔位，等 Codex 美術。

## 待使用者決定

- 16 個候選音效要不要用、哪幾個要換；音效開關是否也要放在投幣與選圖畫面。
- MP 回收偏快：滿場 7 箱時，喵亂打花 100 MP，打完回到 79；6 箱時喵掌波花 20，打完回滿。招式可能連續放，是否改成招式打碎不回 MP。
- 抽數偏多：模擬每 1 CREDIT 平均得 8～18 抽，而紋章可換回 CREDIT，正式機率要很低，否則送出多於收進。目前抽寶是固定順序的測試結果。
- 畫面滑滿一個寬度約轉 114°，是照搬波特的數值，需在手機上確認會不會太快。
