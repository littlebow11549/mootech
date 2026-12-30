# 巔峰極限 · Summit Limit

純 HTML、CSS、JavaScript 的 2D 登山活動。從倉庫根目錄執行 `python3 -m http.server 3000`，開啟 [繁中試玩](http://localhost:3000/event/20261230_summit_limit/?lang=zh)。總覽有直接入口。也可從 [v4 Events](../../v4/site/events.html)、[活動頁](../../v4/site/summit-limit.html) 或 [遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) 進入。無參數時沿用活動英文預設，支援 en、ko、th、zh、ja。Ctrl + Alt + L 切換繁中預覽。支援 `skin=sapphire`、`amber`、`amethyst`。

## 玩法

初始 10,000 枚試玩金幣。選投入額及難度，每局開始扣一次。每層從五塊發光冰面選一塊，一局最多用一次冰鎬標出當層一塊碎冰。第一步也可按「隨機選一塊」。落在安全冰面會獲得一顆寶石，之後隨時可按「收取」，按當層倍率結算。踩到碎冰本局派彩為零。集滿七顆自動結算。

| 難度 | 每層碎冰 | 通過率 | 探路後通過率 | 登頂倍率 |
|---|---:|---:|---:|---:|
| 簡單 | 1 | 80% | 100% | 5 |
| 普通 | 2 | 60% | 75% | 30 |
| 困難 | 3 | 40% | 50% | 480 |

自動模式只跑一局，隨機選路，到指定層收取。可隨時切回手動。說明、紀錄和分頁隱藏時暫停自動選路。重新整理保留落點，改由手動操作。

## 呈現與聲音

預設為直式，桌機兩側延展雪山。CMS 活動頁的「全部活動」返回原列表。低於 492 px 的視窗保留直式操作區，可捲動。遊戲中心沿用繁中、英、日選擇，CMS 採英韓泰及內部繁中預覽。遊戲右上角保留紀錄、說明及音量，已依玩家指示移除分享按鈕。

雪豹先轉身，兩手交替揮鎬，雙腳輪流蹬上冰面。每層會向上移動，遠距離跨欄會多做幾次換手。登頂後轉身歡呼，踩到碎冰則先出現裂紋，接著冰台爆開、雪豹翻落。完整姿勢與輸出方式見 [SRC021](source/images/summit_limit_SRC021_climbing/README.md) 和 [碎冰製作說明](source/effects/summit_limit_SRC013_shatter/)。

首次操作才啟動聲音。右上角喇叭控制冰川環境聲、按鈕與登山動作、成年嚮導三層音訊，偏好記在 `summit-limit:sound`。只載入當前語言。換頁籤時暫停聲音和自動行動。支援減少動態偏好。圖集未就緒時可即時繪製碎冰。

修改圖像及字型後請執行以下檢查。使用 Node 22.13+、Python 3、Playwright 及 Chromium，先在倉庫根目錄啟動靜態站台，再從此活動目錄執行。

```sh
node qa/logic.cjs
base=http://localhost:3000/event/20261230_summit_limit/
python3 qa/play.py "$base" /tmp/summit-play
python3 qa/ascent.py "$base" /tmp/summit-ascent
python3 qa/sound.py "$base"
python3 qa/fracture.py "$base" /tmp/summit-ice
```

## 試玩範圍

所有機率、倍率及金幣均為示範配置。前端在開局時抽出七層碎冰位置，使用 localStorage 儲存本局與最近 30 次結果。無儲存權限時僅保留本次頁面狀態。金幣不足可補滿。沒有帳戶、付款、正式發獎或伺服器驗證。不可將前端餘額或遊戲結果直接接入真實交易。

[外觀工單](docs/DESIGN_TASKS.md) · [交付核對](docs/DELIVERY_CHECKLIST.md) · [素材清單](docs/ASSETS.md)

## 複核

以 Node 24 執行 `node qa/logic.cjs`。安裝 Python Playwright、Chromium 與 Playwright ffmpeg 後執行 `python qa/play.py http://localhost:3000/event/20261230_summit_limit/ /workspace/scratch/qa-output`。測試透過本機紀錄選取指定結果，檢查結算與畫面。正式操作沒有指定結果的選項。
