# 喵來神掌｜第 25 次盤點

■■■■■■■■□□ 80%（本批 4／5 項，保留使用者驗收）

架構基準 12fe393，美術基準 2906f29。④美術 Codex 依 design-production-3d 檢查深度、場景及視角。③互動沿用 Claude 第十輪的輸入事件。⑥品質依 h5-game-production 用規則測試與 Chromium 操作交叉檢查。

| 項目 | 驗證結果 |
|---|---|
| PC 視角 | [V 鍵前後畫面](../source/3d/meow_palm_SRC032_trial/review/PC.jpg)。1024 × 844，第一、第三、第一人稱往返通過，滑鼠模式不顯示切換鈕。 |
| 觸控視角 | [圓形圖示](../source/3d/meow_palm_SRC032_trial/review/Touch.jpg)。390 × 844 觸控模擬，保留四語無障礙名稱與 52 px 觸控區。 |
| 場景與費用 | [三場試玩](../source/3d/meow_palm_SRC032_trial/review/Stages.jpg)。練武場、美式街頭、森林均能走動、轉向及切視角。左紅掌 0、中藍波 50、右金掌 100 MP。49 MP 無法橫掃，50 MP 可施放。 |
| 光刃與前景 | [有聲短片](../source/3d/meow_palm_SRC032_trial/review/Meteor.mp4) · [放大過程](../source/3d/meow_palm_SRC032_trial/review/Sweep.jpg)。橫掃踢腿帶出藍色半月刃，流星以 Screen 疊加。0.36 秒同幀比較中，6,655 個高差異重疊像素有 6,433 個保持前景色差小於 4，背景無明顯變暗像素。喵掌波維持橘色。喵亂打每次觸發 14 個巨靈打擊音事件。 |
| 待驗收 | 手機真機效能、混合滑鼠和觸控裝置、使用者最終視覺驗收。角色骨架及分趾仍沿用既有候選。 |

短片由遊戲 WebGL 實際畫面固定步進錄製，25 fps、51 幀。預設 50 MP 與五個固定目標，橫掃命中中排木、金、木共 12 分。音訊按遊戲事件時間、增益、音高及場景音樂離線混合。影片無法代表手機即時幀率。

## 接入與重驗

[試接說明](../source/3d/meow_palm_SRC032_trial/README.md)。架構分支的視角控制和 MP 已更新。SRC032 的新場景與特效僅在 localhost 或 127.0.0.1 指定 trial=32 時啟用。美術分支歸檔原稿，遊戲入口以架構分支為準。先前暫停及 0／0／100 的紀錄已由本次取代。未修改商城、紀錄或發獎，未發布。

用倉庫根目錄的本機服務、Node、Playwright、Chromium、FFmpeg 與 Python NumPy 可重驗。CHROMIUM 環境變數可指定瀏覽器執行檔。

    t=tools/event-meow-palm
    url=http://127.0.0.1:3932
    node --test "$t/state.test.mjs"
    node "$t/courts32.test.cjs" "$url" /tmp/pc32 gym desktop
    node "$t/courts32.test.cjs" "$url" /tmp/depth32 gym depth
    node "$t/courts32.test.cjs" "$url" /tmp/play32 street inspect
    node "$t/courts32.test.cjs" "$url" /tmp/play32 forest inspect
    node "$t/courts32.test.cjs" "$url" /tmp/play32 gym film
    python3 "$t/film32.py" /tmp/play32 /tmp/Meteor.mp4
