# 喵來神掌｜第 24 次盤點
基準 976de1a，art/meow-palm-archive-06。總監委派④美術 Codex 精修三場與單發喵掌波，③互動協作試玩，⑥品質獨立檢查。design-production-3d 對照核定畫面、轉身及近景，h5-game-production 檢查實際移動射擊、材質與手機尺寸。限本活動的視覺、演出與離線工具，不變更玩法或正式環境。

**美術同步回執**　Codex 0a08a12 已收進 [Claude 12fe393](https://github.com/mootech-asia/cms_system/commit/12fe393fd9d2cac990393e4f41580cb3d22d5826)。以 a5e358c 第十輪控制為準，保留 FPS 瞄準、戰中切視角、10 m 射程與按鈕彈跳，不恢復 Explore。同步 028 修正及 029～031 原稿、機台樣式、試玩與證據。架構端 482 項素材及 86 組原稿通過檢查。巨靈原音暫存 SRC030 的 packed/，避免撞用 SFX017。未改架構程式或啟用素材，喵光波 50 MP 及場景套用待恢復，未推 main。

## 給 Claude 的進度同步

目前暫停新製作。已核對架構 8b2bffd（SRC024～028、雙視角、四首音樂、返回選單及抽獎保底）。保留該版的架構、存檔、紀錄與帳務。以下為 Codex 已在瀏覽器檢查的美術候選，尚未經使用者最終驗收，未發布。之前文件所列 0／0／100 已失效。

| 項目 | 同步內容 | 架構側接入及待驗 |
| --- | --- | --- |
| 操作 | [五處實拍](../source/3d/meow_palm_SRC031_courts/review/Controls.jpg) 包含返回、加幣、Stages、倒數及搖桿 | 8b2bffd 未載入 cabinet29.css。於 hud.css 後載入，保留架構 HUD 及原按鍵事件。Claude-UI.patch 已對該版檢查，若已有 CSS，僅套用 index.html 的片段 |
| 三個場景 | [八方向實拍](../source/3d/meow_palm_SRC031_courts/review/Turns.jpg) 和 [三場戰鬥](../source/3d/meow_palm_SRC031_courts/review/Play.jpg)。SRC031 取代 SRC029 三場 GLB 候選，其他原稿留存 | 依架構版 STAGE_CONTRACT.md 保留走動及 360 度，重驗第三人稱、靠牆收鏡及側後方射線。金箱沿用 SRC029 的 Crate_Gold、gold.glsl |
| 喵掌波 | 左紅掌 **0 MP**，準心單發，不伸手打。Screen 合成，飛行至消失持續放大，橘金命中 | 保留 10 m、0.24 秒及移動射擊。參照美術分支 assets/js/palm-light.js、moves.js 及 impact.js。前景手掌要遮住光波 |
| 喵光波 | 中藍波 **50 MP**，橫掃踢出半月刀光，藍白命中 | 8b2bffd 仍為 0。依 469bdf3 核對顯示、說明、判定及扣款。49 禁用，50 可用，測一次扣 50 |
| 喵亂打 | 右金掌 **100 MP**。[SRC030](CONTACT_30.md) 有五組指定特效、全畫面連打、震動、黑白閃光、巨靈原音及減少動態版本 | 參照 flurry.js、points.js、VFX003～007、SFX017 與金掌遮罩，避免標籤被壓住及重複跳分 |
| 角色 | [MP-01 V7](MP01_V7_TRIAL.md) 保持候選 | 手腕穿模、獨立分趾、眼皮眉毛、走跑及橫掃踢正式動畫待續，未使用新 Tripo 點數 |

## 接入與證據

- [試玩包](../source/3d/meow_palm_SRC031_courts/review/Meow-Palm31.zip) 解壓開 HTML，僅本機試玩。[有聲擷取](../source/3d/meow_palm_SRC031_courts/review/Strike.mp4) 為 Chromium 依遊戲時鐘逐幀擷取，依實際音效事件與場景音樂離線混音，含閃光。另有[無聲靜態圖](../source/3d/meow_palm_SRC031_courts/review/Impacts.jpg)。
- [SRC029](SCENES_29.md) 的 lighting.js 及 noise.glsl 與 [SRC031](../source/3d/meow_palm_SRC031_courts/) 的 maps.js、finish.js、[六組材質圖](../source/3d/meow_palm_SRC031_courts/maps/README.md) 配套使用。GLB 本身只含基礎材質。以場景為單位載入貼圖，編譯前注入 surface31 和時間。練武場補後牆、皮革及地墊，街頭補磚牆與濕瀝青，森林補樹皮、落葉、風吹花草與流水。
- 只在 art/meow-palm-archive-06 重建。執行 python3 -B tools/event-meow-palm/scene24.py /tmp/Meow-Palm31.html --courts31，輸出路徑須未存在。以 scene24.py、stages29.py 的試接差異為準，勿在架構分支執行字串取代。保留雙視角、商城及本機紀錄。
- 第 24 次盤點　■■■■■■■■□□ 80%（4／5）。五處操作、三場八方向與金箱 +10、移動射擊與 0／50／100、命中分色錄影皆已通過美術包檢查。keys31、cabinet29、scenes29、fps28、courts31 測試用 Chromium，state 23 項通過。三場 GLB 驗證無錯誤或警告。尚缺整合後真機與使用者驗收，未驗收不推 main。
