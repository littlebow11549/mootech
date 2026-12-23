# 喵來神掌｜第 26 次盤點

■■■■■■■■■□ 90%（本批 9／10，最後一項為真機與使用者驗收）

架構基準 f4773f1，美術基準 b2711d4。④美術 Codex 使用 design-production-3d 對照核定練武場與《波特的驚喜》遊戲內的進場和散步畫面。③互動沿用 Claude 第十輪與 SRC032，⑥品質依 h5-game-production 使用規則測試和實際入口驗證。試接尚未發布。

## Claude 接入

在 claude/meow-palm-architecture 的倉庫根目錄執行 `python3 -m http.server 3932 --bind 127.0.0.1`，開啟[本機試玩](http://127.0.0.1:3932/event/20261223_meow_palm/?trial=33&dev=1&coins=5&shop=page)。只在 localhost 或 127.0.0.1 明確指定 trial=33 時載入這組資產，trial=32 可做回歸對照。兩個分支的 SRC033 檔案相同，架構分支包含入口與測試，不需再把美術分支整支合併。

保留 360 度視角、走動、PC 的 V、觸控圖示、攻擊距離、三招 0／50／100 MP。未修改商城、抽寶、紋章、紀錄或角色骨架。沿用 GLB 地面、行走邊界與碰撞。在地景外觀上加植栽、河床及水流，沒有改變水邊通行規則。未做正式素材晉級。

| 項目 | 實作與證據 |
|---|---|
| 1–2 練武場材質與動態 | 地墊磨耗和窗格投光、旗布織紋、木板、側光浮塵及成組擺動的沙袋與吊鏈。 |
| 3–4 美式街頭材質與動態 | 塗裝水泥、鏽蝕金屬、潮溼地面與圍網反光、移動的旗幟、落葉、飛鳥。 |
| 5–6 森林材質與動態 | 移除試作花片與舊水面。新增四種有獨立 UV 和法線的 3D 花草、根部固定的風場、苔岩、河石、折射、流紋與飛沫。[固定鏡頭](../source/3d/meow_palm_SRC033_world/review/Shore33.mp4)可看清楚草葉和水面。 |
| 7 視角與動態檢查 | [進場前後對照](../source/3d/meow_palm_SRC033_world/review/BeforeAfter.jpg)上排 SRC032，下排 SRC033。[戰鬥 HUD](../source/3d/meow_palm_SRC033_world/review/Stages.jpg)及[背面視角](../source/3d/meow_palm_SRC033_world/review/Rear.jpg)。 |
| 8 有聲錄影 | [三場遊戲畫面](../source/3d/meow_palm_SRC033_world/review/Game33.mp4)共 9.2 秒。練武場及街頭移動後各命中一箱。森林從岸前測試點往前走，最後抬頭。 |
| 9 歸檔 | [原稿、重建與素材授權](../source/3d/meow_palm_SRC033_world/README.md)。SHA256SUMS 可在 SRC033 目錄內驗證。 |
| 10 待確認 | 實體手機的幀率、溫升和記憶體尚未驗證。森林使用分區裁切，入場視角仍有約 38.7 萬三角形，應優先在低階裝置實測。由使用者決定美術是否達標。 |

## 驗證範圍

Chromium、SwiftShader。390 × 844 觸控模擬測三場，另以 360 × 740 檢查森林，1024 × 844 檢查練武場。三場切換第一及第三人稱並返回，檢查縮減動態及時間停止。29 項規則測試通過。另測森林實時推進、暫停、恢復、加速至無輸入結算，再投測試幣進入街頭。

兩段錄影皆用遊戲本身的 WebGL 畫面，每次推進 40 ms，輸出每秒 25 幀。戰鬥片採固定亂數種子 224，保留正常生成的目標。森林錄影後追加按方位裁切植物的效能調整，縮小視窗復測。岸邊片在同一引擎固定相機、隱藏手和介面，沒有箱體干擾。配樂和遊戲音效按音訊事件時序、增益與音高離線混音。錄影片速不代表裝置即時幀率。

重驗需要 Node、Playwright、Chromium、Python、NumPy、FFmpeg。可用 CHROMIUM 指定瀏覽器。以下命令在架構分支根目錄執行。

    t=tools/event-meow-palm
    base=http://127.0.0.1:3932
    out=../meow-review33
    node --test "$t/state.test.mjs"
    for s in gym street forest; do node "$t/world33.test.cjs" "$base" "$out" "$s" film; done
    node "$t/bank33.cjs" "$base" "$out"
    python3 "$t/film33.py" "$out" "$out"
    node "$t/world33.test.cjs" "$base" "$out/pc" gym desktop
    node "$t/world33.test.cjs" "$base" "$out/small" forest small
    node "$t/world33.test.cjs" "$base" "$out/replay" forest loop
    node "$t/posters33.cjs" "$base" "$out/posters"
    python3 scripts/event-assets.py check
