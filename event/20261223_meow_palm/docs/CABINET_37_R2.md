# 喵來神掌｜第37批精修 R2

**試接，未獲使用者視覺驗收，不發布。** 原始美術基線 `2f22fbb`、架構 `32bc02d`，記錄 2026-12-23。兩分支 SRC037/038/039/041 的 41/14/19/4 共 78 個 Git 檔案物件比對完全相同。保留 Claude 12a2e46 視角、貼圖壓縮和帳本。

中央/總監：接手原核定素材與實際入口 `?trial=37&dev=1&coins=5&shop=page&lang=zh-TW&lite=1`。④ 美術—機台倒數精修（承辦：Kevin）；⑥ QA—本機 Chromium 獨立重驗。採用 design-production-3d（材質與實際截圖判讀、保留原稿）、h5-game-production（原入口試接、四語、實際輸入、遊戲規則與聲音事件證據）。未使用 Tripo。

## 修改與不改

僅修改 `source/images/meow_palm_SRC037_cabinet/cabinet.css` 的 ready 倒數狀態：使用原有三張透明金色立體數字圖，從 377px 收斂到 316px、略上移、減少全場暗化、縮短彈出動態；縮小斜體提示文字，保持可讀，遵守減少動態設定。載入/失敗金屬框、紅色標題牌仍保留於該兩種狀態。倒數不恢復大型藍框、紅牌、圓盤。原圖、模型、BGM、規則、碰撞、消耗、相機、正式 assets 皆不變。

- [同尺寸原／新倒數](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/Countdown-compare.jpg)；[三場倒數](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/Countdown-courts.jpg)
- [三場實際後腳與技能 HUD](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/Kick-courts.jpg)
- [練武場有聲實戰](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/Gym37R2.mp4)：真實遊戲逐幀，390×844，15fps，7.6秒。開局3/2/1、開戰、普通掌波、後腿橫掃、喵亂打。測試 MP 注入只用來展示技能，正式機制無改。依實際事件離線混音（不是實體錄音）。影片含閃光。[事件時間軸](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/film-timeline.json)
- [商城四方案與封面原稿對照](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/Mall-source.jpg)：視覺同系列，保留，不重做。試接 install.js 寫入 cfg.mall；外部 CMS storefront 直接讀正式 config，不執行 trial37 的 install。其實際 CMS 四方案及封面接入仍待 Claude；本機 shop=page 是三項遊戲內測試購幣，不等同 CMS。

## 驗收與待件

| 工單 | 證據 / 狀態 |
|---|---|
| 倒數精修 | 三場均收到 count37 三次、start 一次；無載入404及頁面例外。R2 候選待使用者看圖。 |
| 機台與五分頁 | `cabinet37-menu.cjs`：繁中/英/韓/泰 × 390×844、360×640、1440×900 共 12/12，無 issues/errors。[稽核](../source/images/meow_palm_SRC037_cabinet/review/check37-r2/menu-audit.json)。 |
| 三場 HUD / MiaoKickFoot | `cabinet37.test.cjs` gym/street/forest lite 各通過；實際後腳名 MiaoKickFoot，原始五個 GLB header/JSON 可解析。原始高模與 lite 輪廓保留；未以幾何替代。真機效能不可用雲端軟體 GPU 推估。 |
| 遊戲規則 | `state.test.mjs` 29/29，喵掌波 0、喵光波 50、喵亂打 100 MP、帳本、撞擊、最後一秒等不變。 |
| 喵喵 V10 | **尚未試接最新架構。** `cfg.fighter.glb` 仍指向 3D009_miao-v7.glb（4 動畫，1,494,864 B）；SRC035 Miao_V10.glb 在兩分支，共11動作（含 Miao_Walk/Run/Sweep，10,167,632 B），trial37 install 僅呼叫 installMobile。需 Claude 在保留雙後方視角、壓縮、規則前提下接入 V10 motion.js/相容腳底補償，再看全身走跑橫掃，不直接覆蓋舊 trial36。 |
| SRC032 流星光刃 | 原稿 meteor.js / meteor.webp 已歸檔；目前 moves.js 有藍色半月刃及速度線，overlay.js 有深度遮罩，但沒有載入 SRC032 meteor.js/atlas。需 Claude 接入既有流星圖集，不將現有半月和完整流星視為同一項。 |
| 森林 | 實際畫面有瀑布與水面、植物；current world/living/flora/court 含風與水動畫。此次三場截圖及練武場影片，不表示森林逐幀動態已驗收。 |
| Android/iPhone | 無實體裝置接入，兩者皆待測。須正常時鐘、持續移動轉向與三招、前後景/溫升/記憶體與 GPU 測量。 |

中央驗收：已通過上述本機功能/素材載入，不宣稱使用者認可或物理裝置效能。不得推 main，不另耗 Tripo、不覆蓋 Claude 架構。

## 架構接入回覆（2026-12-23）

表中「喵喵 V10」與「SRC032 流星光刃」兩列寫的是 `32bc02d`；架構分支現況見 `HANDOFF.md`「第 37 批 R2」。V10（含 `Miao_Sweep`）、流星圖集、CMS 四方案與封面都已接入，實機效能仍未測。
