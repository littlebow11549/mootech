# 練武場近身打擊｜第 20 次盤點

工作單 MP-02／03。中央收件後，總監指派④美術 Codex 製作、③互動動效接線、⑥品質驗收以獨立測試重驗。工作分支 claude/meow-palm-architecture，基準 8a1fc7c。

以 SRC002 練武場核定稿對照 SRC025 第 15 幀。限改 SRC027、離線試玩建置與驗證、目錄及交接。保留原作、正式入口、按鍵、移動、命中判定、配樂、獎勵與帳本。以 design-production-3d 檢查實際尺寸下的輪廓、材質與命中前後，以 h5-game-production 重驗同種子動作、分數與音訊。沿用專案活動流程，第一人稱以 3D 模型即時運算，無平面補幀。

**練武場近身打擊　■■■■■■■■□□　80%（4／5）**。同框比對、掌毛、箱體與破碎均已有可操作樣本，第五項錄影交付與美術驗收待確認。原美術清單 32 項，已交付 2 項，試作中 30 項。本輪調整既有項目，不重複計件。

## 試玩與比較

[有聲遊戲片段](../source/3d/meow_palm_SRC027_gym/review/Gym27.mp4) · [離線試玩包](../source/3d/meow_palm_SRC027_gym/review/Meow-Gym27.zip) · [逐幀資料](../source/3d/meow_palm_SRC027_gym/review/gym.json)

解壓縮後，在支援 WebGL 2 的瀏覽器開啟 Meow-Gym27.html。投幣、選練武場、按 START。用左下角搖桿或 WASD 走動，拖曳轉向，點按 3.2 公尺內的箱子。瀏覽器首次操作後才能播放聲音。試玩使用獨立的模擬金幣，保留 SRC025 的試玩參數。

| 核定稿 | 上一版 SRC025 | 本版 SRC027 |
|---|---|---|
| ![核定稿](../source/images/meow_palm_SRC002_arcade/Arcade/art/02-gym.png) | ![上版](../source/3d/meow_palm_SRC025_strike/review/Contact.jpg) | ![本版](../source/3d/meow_palm_SRC027_gym/review/gymF15.jpg) |

兩版使用相同的 450 × 800 CSS 視口、種子及出掌順序，表中實拍均為從零編號的第 15 幀。對照稿的 128 分與 8 連擊為構圖示意，實拍保留當下分數。HUD 沿用 SRC024 對核定稿邊框的裁切與動態數字。背景、箱體、拳頭和破碎均由遊戲即時繪製。

| [出掌前](../source/3d/meow_palm_SRC027_gym/review/gymPlay.jpg) | [木箱裂開](../source/3d/meow_palm_SRC027_gym/review/gymF19.jpg) | [金箱命中](../source/3d/meow_palm_SRC027_gym/review/gymF55.jpg) |
|---|---|---|
| 檢查雙手位置、木板和鉚釘 | 檢查薄片、斷面和揚起的外框 | 檢查金屬反光、弧光和 +10 |

## 製作與交接

- [coat.js](../source/3d/meow_palm_SRC027_gym/coat.js) 套用在活動現用的左右掌 GLB。每側沿用 26,700 片毛束，將色帶固定在根部，分開控制毛尖、毛流與拳背受光。揮空不亮，命中時才讓暖光落在拳面。接觸後停留 82 毫秒再收掌。第一人稱手部使用獨立的前景深度區間，避免移動時木板穿入手掌。可用[貼箱走位原幀](../source/3d/meow_palm_SRC027_gym/review/gymF68.jpg)核對。採即時三維動作，不使用二維插幀。全身骨架未變。
- [surface.js](../source/3d/meow_palm_SRC027_gym/surface.js) 讀取 SRC025 的板材座標，依木板分開生成纖維、樹節、磨邊及切口。鋼釘與金屬的高光隨視線移動。斷裂時裂紋和熱光固定在各自的表面。
- [burst.js](../source/3d/meow_palm_SRC027_gym/burst.js) 在判定命中時先拋出細片，木箱 26 片、金箱 17 片。停頓後，原箱的 12 組結構受重力翻落，最多保留五個斷裂箱和 76 片飛屑。減少動態效果時略過飛屑及震動。五檔《無盡之戰》音效和 SRC026 的〈拳台晨光〉沿用上版。沒有額外生成或下載。
- [接線工具](../../../tools/event-meow-palm/gym27.py) 僅修改建置時的暫存副本。已對應最新架構的素材位置、商城與第 16 批招式，保留原招式的橫掃踢腿切箱路徑。共用雙掌和箱體也會顯示在[街頭](../source/3d/meow_palm_SRC027_gym/review/streetPlay.jpg)、[森林](../source/3d/meow_palm_SRC027_gym/review/forestPlay.jpg)。本批未改這兩場的場景模型。

## 複驗

- 部門自檢以木箱出掌前、接觸、外框分離、貼箱走位和金箱命中檢查輪廓、遮擋、破口與材質。Khronos glTF Validator 核驗沿用的 SRC025 木箱、金箱，兩者均為零錯誤、零警告。
- ⑥獨立腳本以未開啟手動步進的 Chromium 觸控模擬投幣、選場、暫停、恢復、搖桿及鍵盤移動，用 Web Audio 分析器確認選單和練武場均有輸出。再以手動步進檢查 390 × 844、360 × 780、1280 × 900 的 HUD 邊界，開啟減少動態效果，零命中倒數結算後再投幣開局。狀態測試 22 項通過。
- 影片由本版遊戲投幣選場後以種子 5268 固定步進，在約 00:37 開始。透過遊戲的畫面射線選箱。以 24 fps 擷取 144 幀，輸出 540 × 960，約六秒。使用當局配樂、音效、觸發時間、速率及增益，離線混成雙聲道 AAC。攝影步進不代表真機幀率。
- 核對表以 0 為第一幀。接觸點使用實際計分幀與 body25 音效進行比對。木箱破裂聲與金屬敲擊第二層沿用 46 毫秒延遲。
- 重播結果共六木一金，6 → 22 分、75 → 100 MP。36 筆音效，打擊主音出現在第 14、26、54、67、80、94、126 幀，與七次加分同幀。對照 SRC025 的前 96 幀，位置、角度、分數、MP 及音效名稱與時間一致。練武場、街頭、森林均已載入對應配樂。

## 留待確認

核定稿亮部的細毛層次、左側箱體的遠近比例與隨機構圖仍有差異。金箱電弧峰值會短暫遮住拳背。手機真機效能及使用者視覺驗收未完成。沿用箱體與雙掌面數仍高於 STAGE_CONTRACT 建議。候選獨立交付，未取代正式入口，未發布。

## 重現方式

使用 Python 3、esbuild、Playwright、Chromium 與 FFmpeg。從倉庫根目錄以全新輸出路徑執行。review27.py 的最後一個參數為評測輸出目錄。

```sh
python3 -B tools/event-meow-palm/scene24.py ../Meow-Gym27.html --gym27
node tools/event-meow-palm/scene24.test.cjs ../Meow-Gym27.html ../frames27 1 --gym27 --movie --all
node tools/event-meow-palm/controls24.cjs ../Meow-Gym27.html --gym27
node --test tools/event-meow-palm/state.test.mjs
python3 -B tools/event-meow-palm/review27.py ../frames27 ../Meow-Gym27.html ../review27
```
