# 巨鯊狂襲

[進入遊戲](play.html) · [開啟介面流程圖](flow.html) · [可編輯的流程關係](docs/flow.mmd) · [素材表](docs/ASSETS.md)

### 互動試玩

從 CMS 首頁或 V4 活動卡進入 play.html 時先選模式，預設直式。遊戲入口沿用 CMS 的語系字標。主選單從鯊魚背鰭、Logo 到模式按鈕、說明和紀錄整組置中。音量與轉向固定在上方兩角。兩個模式左上角是「主選單」。重新載入會回到模式選擇。

- 追逐模式使用 WebGL 2。按「開始追逐」，按方向鍵、點按或滑動閃躲。能量滿時可加速。進行中可從暫停選單離開，當日最佳存在本機。
- 獎金模式沿用倍率面板，上半部共用追逐模式的 WebGL 2 航道、快艇及胖鯊。按倍率和已觸發事件演出。3D 無法啟用時會提示改用插畫。點數字可改倍率和投入，追逐時可以提前兌現。手動或自動航程在回選單後暫停，同分頁選回獎金模式再繼續。沒有現金收付。
- 本機走查用隨機局停止門檻最高 3.95×，較高目標可在 play.html?review=1 進入獎金模式，從右上選單的「試看情境」選擇「順利達標」測試。深淵事件示例固定在 1.58×。玩法與機率未定。

兩個模式共用台灣華語虛構男船長及環境音。按喇叭可靜音，偏好留在目前瀏覽器。進入主選單時不下載 GLB 或音訊。語音和音效使用 `assets/js/config.js` 內的秒數，圖像分鏡仍可從流程圖檢視。

### 主選單待機

胖鯊先揮鰭眨眼，再歪頭追著泡泡，鼻尖的泡泡破掉後瞇眼回彈。背景海面與拍鰭水花一起渲染，按鈕後方的氣泡獨立上浮。動畫沿用核定的 V2 骨架，輸出為 8 秒無聲循環影片。切往其他分頁、開啟說明或紀錄、進入遊戲會暫停。開啟裝置的「減少動態效果」時只載入首幀。瀏覽器拒絕自動播放或影片讀取失敗也保留首幀。

可編輯的 [3D 待機與特效原稿](source/videos/shark_attack_SRC014_greeting/README.md) 在 Git 保存，發布時排除。字標、按鈕、語系、音效與遊戲流程獨立於影片。

### 本機驗收

從 cms_system 根目錄啟動 `python3 -m http.server 3215 --bind 127.0.0.1`。兩個模式都會從另一個活動共用 Three.js，需保留完整的 event 路徑。開啟 [本機選單](http://127.0.0.1:3215/event/20261229_shark_attack/play.html)。

使用 Playwright 和 Chromium，從根目錄執行以下指令。SHARK_URL 可指定其他試玩網址。預設會確認 WebGL 畫布可見，插畫降級另外跑。

```sh
python3 scripts/verify-shark-greeting.py
python3 scripts/verify-shark-rush.py
SHARK_RENDERER=stills python3 scripts/verify-shark-rush.py
node event/20261229_shark_attack/qa/bay-r2/route-check.mjs
node event/20261229_shark_attack/qa/circuit-r3/circuit-check.mjs
```

### 初版流程圖基準

**繁中 UI v1.0 已定稿**（2026-12-29）。以 `6c79ba3` 為畫面基準，含 20 幕手機直式、1 幕桌機橫式、流程圖與雙語字標。

點流程節點或畫面預覽開啟詳情，選擇分支可模擬轉場。按「上一步」可回溯，Esc 關閉。手機左右滑動查看總圖，或從「介面總覽」選擇一幕。

原圖 B20 分成桌機 PC、自動 A，兩個 B21 分成手動 M、確認異常 F。未補造截圖未列出的 B11 至 B13。B06 救援效果、B21-F 後續處理、B09 重連與提前兌現皆為提案。3D 鏡位以靜態分鏡呈現。積分與局號只是畫面示例，沒有投注、交易或上鏈。

流程資料在 `assets/js/data.js`，總圖在 `chart.js`，畫面與路徑在 `screens.js`。入口可用靜態 HTTP 服務直接檢視。字型為 Barlow 與 Barlow Condensed，授權見 `assets/fonts/LICENSES.txt`。
