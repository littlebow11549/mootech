# 喵來神掌｜第 09 批美術交接

以 42344b7 為基準，試接只在暫存目錄執行。Claude 請保留現有工作，從美術分支取下列原稿，確認後再接到正式版本。未發布。

## 四語機台字標

[原稿與四語機台畫面截圖](../source/images/meow_palm_SRC012_logo) 使用透明 WebP，834 × 360，顯示框 278 × 120，等比置中。請保留上方肉球和底部藍色半月刀光，避免裁切。Logo.png 和 Other.png 為生成原稿。韓、泰兩版為暫譯，需母語校對字形與命名後再上線。其他歷史素材不覆寫。

| art.title.file | 檔名 | 字標 |
|---|---|---|
| zh | title.zh.webp | 喵來神掌 |
| en | title.en.webp | MEOW FU MASTER |
| ko | title.ko.webp | 냥냥펀치 마스터 |
| th | title.th.webp | เหมียวฝ่ามือเทพ |

## 兩座 3D 場景

[模型、材質與生成器](../source/3d/meow_palm_SRC011_arenas) · [檢查紀錄與遊戲截圖](../source/3d/meow_palm_SRC011_arenas/review)

| stages 的 id | glb | 大小 MiB | 可走範圍 X、Z |
|---|---|---:|---|
| street | street.glb | 2.81 | ±8.9 m |
| forest | forest.glb | 4.57 | ±9.4 m |

公尺、Y 朝上，視點 (0, 1.55, 0) 朝 −Z，場地四側各有 COLLIDER。中央可走，外圍建物、樹林及水池為佈景。遠景貼圖與場內立體幾何配合，採預繪光照，瀑布為靜態。用 Python 3、numpy、ImageMagick 6 執行 src/arenas.py 可從三張原稿重建兩個 GLB，會覆寫該目錄既有模型。

## 隔離試玩

在 repo 根目錄使用 PATH 內的 esbuild 與 Python 3，指定尚未存在的輸出檔。

```sh
python3 -B tools/event-meow-palm/art-trial.py 09 /tmp/MeowTrial09.html
```

投幣頁左上切語言。投測試幣後選街頭或森林，按自由走動不限時參觀，左上回選關保留 CREDIT。按開始進入 60 秒戰鬥。搖桿或 WASD 移動，拖動畫面轉身或俯仰，方向鍵微調。練武場沿用舊版定點轉向。

09 使用 arena09.py 套用 walk09.js 與 walk09.css，只作控制與場景試接示範。舞台採平面邊界，箱子依玩家站位與方向生成，生成後固定於世界座標。正式接線請複核靠牆出箱、技能掃角、移動中命中、雙指觸控與手機效能。保留 Claude 既有架構與交易邏輯。

Khronos 兩個 GLB 各 0 錯誤、0 警告。intake 各通過 8 項，原始 19 個出箱位置無場景遮擋。Chromium 390 × 844 已確認四語機台、兩關走動、拖曳俯仰、反向視野、搖桿、返回保留 CREDIT 和戰鬥出箱。舊版手掌和道具效能提醒仍見 ART_TRIAL.md。尚待真機、Tripo 回件及視覺驗收。
