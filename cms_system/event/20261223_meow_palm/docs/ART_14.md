# 喵來神掌第 14 批｜三場精修

[三場 GLB、生成原稿與材質](../source/3d/meow_palm_SRC017_arenas) · [12 秒巡場](../source/3d/meow_palm_SRC017_arenas/review/Stages14.mp4) · [同鏡對照](../source/3d/meow_palm_SRC017_arenas/review/Compare14.jpg) · [18 個視角](../source/3d/meow_palm_SRC017_arenas/review/All14.jpg)

對照上排為第 13 批，下排為第 14 批。依序看練武場背面、街頭背面、森林正面。影片為遊戲 Three.js 相機定步取景，隱藏雙掌與 HUD，每場 4 秒，360×780、24 fps、無聲。播放速率不代表裝置實測效能。

|檔案|新增與修整|GLB 三角面|位元組|原點偏左 36° 繪製呼叫|
|---|---|---:|---:|---:|
|gym.glb|補後場地墊、投影、兩排獎盃、置物櫃、長凳、肉球章、環形刻度|61,240|5,473,960|55|
|street.glb|屋頂燈串、掛旗、球場長影、球架護墊、水塔金屬細節、籃球和後場標誌|33,296|3,737,296|19|
|forest.glb|林下植物與菌菇、石圈刻紋、樹影、瀑布水流、水霧及漂浮光點|50,946|6,226,948|23|

## 交給 Claude

- 保留目前正式架構。這批在臨時副本套用，第 13 批及正式設定均保留。請一併接入 ambience.js 的 ambience14(root,id)，在 GLTFLoader 載入後每場執行一次。回傳的時間 uniform 僅在當前場景可見、未暫停且允許動態時按秒遞增。保留節點與材質名稱、UV 圖集和 KHR_materials_unlit。單獨檢視 GLB 只會看到靜態場景。
- 工具 tools/event-meow-palm/arena14.py 依賴第 09 批的巡場控制。試接使用 Y 朝上、前方 −Z、眼高 1.55 m，拖曳可連續轉身並俯仰。練武場可走範圍 X ±7.65、Z −8.85 至 4.72，另避開沙袋與器材。街頭 X/Z ±8.9，森林 ±9.4。此為美術預覽的限位及目標避讓，正式碰撞與出箱規則由架構端驗證。
- 試玩先投一枚測試幣，到選關按「自由走動」。桌機 WASD 或搖桿移動，拖曳轉身，回選關可換場。巡場不耗 CREDIT。保留既有繁中、英、韓、泰入口。正式環境按關載入，影片、原稿及測試用內嵌 HTML 不進正式包。

## 重建和驗證

於倉庫根目錄執行。建模需 Python 3、NumPy 與 SRC010、SRC011 基準模型。HTML 打包需 PATH 有 esbuild，外部輸出檔須尚未存在。

```sh
python3 -B event/20261223_meow_palm/source/3d/meow_palm_SRC017_arenas/build.py
python3 -B tools/event-meow-palm/art-trial.py 14 ../MeowTrial14.html
```

- Khronos glTF Validator 三份模型均零錯誤、零警告。保留基準非二次方貼圖的資訊提示。
- Chromium WebGL 在 390×844 取每場 0°、90°、180°、−90°、30°、−36°。另於 [360×640](../source/3d/meow_palm_SRC017_arenas/review/Tour360.jpg) 與 [1100×780 桌機](../source/3d/meow_palm_SRC017_arenas/review/Desktop.jpg) 檢查三場遊戲入口、搖桿及返回鍵的邊界。
- 實際操作投幣、進出三場、按 W 前進和拖曳約 78°，各次保留 1 CREDIT。練武場另測[開局橫移](../source/3d/meow_palm_SRC017_arenas/review/GymPlay.jpg)、出箱、暫停和恢復。最後微調森林樹幹菌菇後重取六角度與版面。
- 未測實體手機 GPU、長時間熱降頻、正式 CMS 網路載入或全場戰鬥平衡。待視覺、獨立 QA 及中央驗收。
