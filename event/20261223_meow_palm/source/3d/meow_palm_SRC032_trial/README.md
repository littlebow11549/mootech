# 喵來神掌 SRC032｜視角切換與流星光刃

原稿位於美術分支與架構分支的同一路徑。可操作版本在 claude/meow-palm-architecture，從倉庫根目錄執行下列命令。

    python3 -m http.server 3932 --bind 127.0.0.1

[開啟本機試接](http://127.0.0.1:3932/event/20261223_meow_palm/?trial=32&dev=1&coins=5&shop=page)。用測試幣進場，PC 按 V，觸控按右下角相機或準心。左鍵單發，集滿 50 MP 後用右鍵橫掃。切換鍵沿用既有輸入事件。這組場景與演出限本機明確指定 trial=32。

- raw/青藍流星弧形下墜.gif 為使用者提供的原檔。以 node 直接執行 pack.cjs 重新打包為 meteor.webp，需有 FFmpeg。保留 14 格、每格 40 ms，512 × 512，按原比例組成 4 × 4 圖集。
- meteor.js 控制沿半月刃的流星、落點與放大。depth.js 使光效和前景共用深度緩衝。flurry.js、palm-light.js 與 contact.js 分別控制連擊、單發與命中顏色。
- preview.js 載入 SRC029 金箱、SRC030 連擊圖集與音效、SRC031 場景。三張 780 × 1688 的 WebP 是從對應 3D 場景另行渲染的載入畫面。
- [試玩盤點與測試](../../../docs/TRIAL_32.md)記錄錄影條件與待驗收項目。review 供審查，遊戲執行時不讀取。
