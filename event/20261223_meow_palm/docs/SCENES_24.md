# MP-02｜SRC024 練武場與三場 HUD

[實戰命中原幀](../source/3d/meow_palm_SRC024_courts/review/Contact.jpg) · [練武場有聲影片](../source/3d/meow_palm_SRC024_courts/review/Gym24.mp4) · [離線試玩包](../source/3d/meow_palm_SRC024_courts/review/Meow-Courts24.zip) · [核定圖](../source/images/meow_palm_SRC002_arcade/Arcade/art/02-gym.png)

解壓縮後在支援 WebGL 2 的瀏覽器開啟 Meow-Courts24.html。投幣後預選練武場。START 進場，按住左下角移動，拖曳轉向，點近處的箱子。桌面可用 WASD。使用隔離的模擬金幣與紀錄。

## 核對方式

採用專案既有 Three.js 架構 4f03b41 中的試接 15，沿用其擴充的行走區域、碰撞、打擊、抽寶與收藏。沿用 V7 試玩調整的 3.2 m 普攻距離、生成密度和 MP。角色驗收台與第 16 批獨立招式不含在這份場景候選。正式入口和線上資料未更動。

- 介面使用 SRC002 的 01-street、02-gym、03-forest 原稿。CSS 僅顯示頂部與底部輪廓。沒有把原稿當成 3D 空間、手掌或箱子。分數、計時、連擊、MP 值及填充量由遊戲狀態驅動。保留核定圖英文 SCORE、COMBO 與圖中 20、50、100 的消耗標示。其他語系沿用遊戲及無障礙標籤。改費用時須同步更換這三個圖示的標示。
- 雙掌沿用 SRC003。第一人稱握拳時將掌墊收起，依相機空間的命中位置分配左、右掌，避免交叉。命中瞬間保留不到 0.1 秒箱殼，金色放射亮線與原有碎片分層。實際命中只計一次。
- 主圖為 Chromium 的 450×800 CSS 像素、2 倍解析度第 15 幀。影片為 390×844、24 fps 固定步進、4 秒。兩者以 5268 為亂數種子，經投幣及選場，用實際射線選箱。先推進至 23 秒，再走動並攻擊。未寫入指定分數、MP 或生成指定箱子。音軌由遊戲事件、音量及延遲離線混音。測試資料見 [gym.json](../source/3d/meow_palm_SRC024_courts/review/gym.json)。
- 場景巡檢的正面在原點，另外七個角度在右移 2 m、前進 1 m 的位置。每個方向相隔 45°，空景檢查時隱藏目標與雙掌。
- 尚待確認的差距包括拳頭毛流與指節、近遠箱錯位、窗光強度、不同螢幕左右裁切和連續技能時的遮擋。保留待驗收。波特品質對照及實體手機幀率尚未完成。

|鏡頭與巡檢|場景改動|三角面|位元組|
|---|---|---:|---:|
|[練武場](../source/3d/meow_palm_SRC024_courts/review/gymPlay.jpg) · [八方向](../source/3d/meow_palm_SRC024_courts/review/gymTour.jpg)|兩座擂台、看台、沙袋、護墊及吊旗重新配置。長窗格、左側走廊、斜射光與地墊反光|65,824|5,725,876|
|[美式街頭](../source/3d/meow_palm_SRC024_courts/review/streetPlay.jpg) · [八方向](../source/3d/meow_palm_SRC024_courts/review/streetTour.jpg)|水塔輪廓、梯架、遠處建築、圍網高度與籃架位置|41,984|4,234,392|
|[森林](../source/3d/meow_palm_SRC024_courts/review/forestPlay.jpg) · [八方向](../source/3d/meow_palm_SRC024_courts/review/forestTour.jpg)|瀑布、岩壁與垂藤開口、周圍花叢、散落葉片|62,118|6,938,844|

依 STAGE_CONTRACT，練武場及森林高於建議的 6 萬面，森林也高於 6 MB。不得當成真機效能通過。

## 測試記錄

手動步進以相同種子再現 00:37 的實際戰鬥。命中前 6 分、75 MP，右掌擊中後 7 分、90 MP，錄影結束時 21 分、100 MP。音效 19 筆。另以英文介面在非手動模式觸控投幣及開始，暫停期間遊戲秒數未變，恢復後以搖桿前進。21 項狀態測試通過。

## 重建

需 Node、Playwright、Chromium、Python、NumPy、esbuild、FFmpeg 及 ImageMagick。從儲存庫根目錄執行，測試版本由暫存副本產出。scene24.py 內的替換點在架構變更時會拒絕不符合的原碼，請檢查後再移植。打包前先確認其他人未修改素材。

```bash
T=tools/event-meow-palm
D=event/20261223_meow_palm/source/3d/meow_palm_SRC024_courts
W=$(mktemp -d)
python3 -B "$D/build.py"
python3 -B "$T/scene24.py" "$W/Meow-Courts24.html"
node "$T/controls24.cjs" "$W/Meow-Courts24.html"
node "$T/scene24.test.cjs" "$W/Meow-Courts24.html" "$W/main" 8 --movie --all
node "$T/scene24.test.cjs" "$W/Meow-Courts24.html" "$W/hero" 1 --movie --reference
python3 -B "$T/package24.py" "$W/Meow-Courts24.html" "$W/main" "$W/hero"
(cd "$D" && sha256sum -c review/SHA256SUMS)
```
