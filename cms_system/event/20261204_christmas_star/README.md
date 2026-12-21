# Christmas Star｜聖誕星願

新聖誕禮物樹模組，以 Lucky Wheel 的現役 H5 版型、資料與操作契約為基準。原活動保留。視覺方向已由使用者選定；本活動實際畫面與動作仍待使用者終審，功能與素材檢查不代表美術終審。

- 入口：`index.html`；各版 CMS：`christmas-star.html`。最大480px置中H5，公開EN／KO／TH，ZH僅內部預覽。
- 預設在三層樹掛滿 12 個禮物（上層 3、中層 4、下層 5），可調整為 3–12 個。主持人靠右演出，禮物與編號顯示在人物前方。新增時隨機選空鉤，移除時保留其他禮物的掛位；同分頁重整、換語言及外觀沿用掛位。獎項權重由後台設定。樹頂五角星的輪廓追光、五個尖端分別閃亮。三層燈帶流動、燈珠錯開明滅，舞台後景有隨風偏移的細雪。
- 待機以原版慢呼吸為主，六個兩秒循環後，依序穿插一段輕擺、招手、歪頭眨眼、介紹樹或踏步，再接回呼吸。同一場活動中，一般抽獎交替播放抬眼握拳與正面合掌兩個期待動作，各順播一次。揭曉後側踏握拳歡呼、小跳和拍手按抽獎輪替。每次結算排入一次完整歡呼，結束後自然呼吸。
- 抬眼握拳 IMG084–085 先對齊原畫上的胸針與兩排鈕扣，再處理握拳遮擋，共 24 格，合掌 IMG082–083 為 22 格。每段以六張完整人物關鍵姿勢製作，睜眼握拳、合掌按手腕與胸飾的遮擋關係對位。沿用兔比雙向光流，RGB 與透明度共用位移場，輸出 768×960 RGBA，每秒 12 格。側踏歡呼為 16 格、每秒 12 格，原有慢呼吸為每秒 24 格。播放器固定畫布，所有段落在共同站姿切換。
- 原速預覽：[胸前握拳](docs/previews/eyes-rabbit.webp)（[胸口特寫](docs/previews/eyes-bodice-detail.mp4)）、[胸前合掌](docs/previews/wish-rabbit.webp)。[側踏握拳歡呼](docs/previews/host-079-clean.webp)、[歡呼腰側修正前後特寫](docs/previews/host-079-waist.mp4)。[握拳在 390px 舞台上的抽獎與歡呼銜接](docs/previews/eyes-rabbit-stage.mp4)。
- 木質結果吊牌由上方落下，兩條長繩延伸至舞台頂端；停在舞台左側，避開右前方放大角色。樹體置中並放大；批次分頁查看、收下，不使用全屏暗幕遮住角色。
- Shop位於主操作下方、跑馬燈上方，沿目前CMS版本前往商城並選中christmas_star。沒有增加購買與抽數連動。
- 25個新正式素材、沿用的共用／通用素材、圖示與音效依[素材清單](docs/ASSETS.md)列管。樹體保留多視圖原稿，沒有假GLB、靜音檔或佔位圖片。

規格與證據：[鎖規](docs/SPEC_LOCK.json)、[原版／新版對照](docs/BASELINE_COMPARISON.md)、[動作輸出](docs/MOTION_EXPORTS.json)、[功能與版型驗證](docs/VALIDATION.json)、[CMS／商城驗證](docs/CMS_VALIDATION.json)、[效能](docs/PERFORMANCE.json)、[聲音](docs/AUDIO_VALIDATION.json)、[正式站驗證](docs/LIVE_VALIDATION.json)。

在repo根目錄啟動靜態服務後驗證（Python腳本需Playwright；Chromium路徑沿現有環境）：

```sh
python3 -m http.server 3000
python3 scripts/verify-christmas-star.py
python3 scripts/verify-christmas-star-cms.py
python3 scripts/qa-christmas-star-performance.py
python3 tools/assets.py check
python3 scripts/event-assets.py check
node scripts/check-event-structure.cjs
```

獎項、10次與紀錄仍沿現有展示資料；正式後端資格、扣次、發獎與付款未串接。瀏覽器模擬不代表實體手機驗證。原稿不進入Pages部署包。
