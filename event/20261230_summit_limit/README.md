# 巔峰極限 · Summit Limit

純 HTML、CSS、JavaScript 的 2D 登山活動。從倉庫根目錄執行 `python3 -m http.server 3000`，開啟 [繁中試玩](http://localhost:3000/event/20261230_summit_limit/?lang=zh)。也可從 [v4 Events](../../v4/site/events.html)、[活動頁](../../v4/site/summit-limit.html) 或 [遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) 進入。無參數時沿用活動英文預設，支援 en、ko、th、zh、ja。Ctrl + Alt + L 切換繁中預覽。支援 `skin=sapphire`、`amber`、`amethyst`。

## 玩法

初始 10,000 枚試玩金幣。選投入額及難度，每局開始扣一次。每層從五塊發光冰面選一塊，一局最多用一次冰鎬標出當層一塊碎冰。第一步也可按「隨機選一塊」。落在安全冰面會獲得一顆寶石，之後隨時可按「收取」，按當層倍率結算。踩到碎冰本局派彩為零。集滿七顆自動結算。

| 難度 | 每層碎冰 | 無事件通過率 | 無事件且已探路 | 登頂倍率 |
|---|---:|---:|---:|---:|
| 簡單 | 1 | 80% | 100% | 5 |
| 普通 | 2 | 60% | 75% | 30 |
| 困難 | 3 | 40% | 50% | 480 |

自動模式只跑一局，隨機選路，到指定層收取。可隨時切回手動。說明、紀錄和分頁隱藏時暫停自動選路。重新整理保留落點，改由手動操作。

## 隨機事件

點右上方「？」開啟「遊戲說明」，在「隨機事件」下方展開「各層事件機率」。亮色列為下一次嘗試的目標層。每次確認選格只抽一次，最多發生一種事件。手動選格、隨機選格和自動攀登的判定相同。滑過冰面、取消按壓、探路、收取及平時的陣風都不抽事件。

| 目標層 | 雪崩 | 暴風雪向左 | 暴風雪向右 | 無事件 |
|---|---:|---:|---:|---:|
| 1 | 8% | 6% | 6% | 80% |
| 2 | 10% | 7% | 7% | 76% |
| 3 | 12% | 8% | 8% | 72% |
| 4 | 14% | 9% | 9% | 68% |
| 5 | 16% | 10% | 10% | 64% |
| 6 | 18% | 11% | 11% | 60% |
| 7 | 20% | 12% | 12% | 56% |

- **暴風雪**將雪豹從原選格吹到相鄰一格。選中間三格時，左、右各占暴風雪的一半。選最左格只會向右，最右格只會向左，兩邊機率合併。以實際落點判定，即使是冰鎬已標出的碎冰也可能踩中。風也可能將雪豹從原本會碎的冰吹到安全位置。
- **雪崩**讓雪豹從站穩的高度退回一層，減一顆寶石，倍率和可收取金額跟著下降。例如第三層挑戰第四層遇雪崩，回到第二層，100 枚的可收取金額從 190 降到 150。第一層退回營地，在營地則留在營地。該步不判定碎冰、不重扣金幣、不重抽冰牆，探路標記保留在原層。
- **無事件**直接判定原選格。下方的「無事件通過率」只計算這個情境的可選格安全比例。
- 每次接受輸入便先記下結果。重整不會重抽。從「攀登紀錄」可查看完成局的原選格、實際落點和退回高度。每局保留最近 128 次嘗試，舊版單純演出的天氣保留原紀錄與結果。

雪崩從山頂往下推進，雪豹伸手抓冰、被沖退再站穩。暴風雪有左右相反的冰晶、風帶、方向箭頭和聲像。營地附近的事件告示移到上方，讓出起攀和落地路線。關閉風雪或開啟減少動態只改變演出，不改動判定。機率與表格共用 `assets/js/config.js` 的 `mountainEvents` 和 `assets/js/climb.js` 的 `weatherChances`。

## 呈現與聲音

預設為直式，桌機兩側延展雪山。CMS 活動頁的「全部活動」返回原列表。低於 492 px 的視窗保留直式操作區，可捲動。遊戲中心沿用繁中、英、日選擇，CMS 採英韓泰及內部繁中預覽。遊戲右上角保留紀錄、說明及音量，已依玩家指示移除分享按鈕。

雪豹先轉身，兩手交替揮鎬，雙腳輪流蹬上冰面。每層會向上移動，遠距離跨欄會多做幾次換手。登頂後轉身歡呼，踩到碎冰則先出現裂紋，接著冰台爆開、雪豹翻落。完整姿勢與輸出方式見 [SRC021](source/images/summit_limit_SRC021_climbing/README.md) 和 [碎冰製作說明](source/effects/summit_limit_SRC013_shatter/)。

山上日照穿過雲層，光束和雪面反光緩慢移動。兩群飛鳥輪流拍翅、滑翔，營地有暖光與炊煙。間歇陣風會揚起積雪，同時帶動山旗、雪粒和風聲。提示以直式舞台為中心，替角色保留起攀空間。開啟彈窗、離屏、分頁隱藏、減少動態或暫停風雪時，背景停止重繪。

山腳有小雪。雪豹每多站穩一層，遠景吹雪、近景雪粒、側風、旗速和冰川風聲逐步增強。第七層攻頂時的風雪最強。重新整理沿用本局落點，重新開始回到小雪。每次嚮導說話時，山風會自動降低。說明頁可暫停或恢復風雪動畫，偏好記在 `summit-limit:pause-snow`。系統若要求減少動態，保留當層靜態雪景。

開局後，在可選的冰格上移動滑鼠或橫向滑動手指，指向的冰塊會沿冰稜發出金白光、亮起星芒並放大約 8.5%，同時響起冰晶聲。換格或移開後復原，點擊範圍不變。靜音時保留光效，減少動態時僅亮邊。每格有輕微音高差，短時間內不重複疊加。滑過不選格，再點擊才攀登。已知裂冰、其他層、自動攀登與靜音時不播放滑入聲。

按下冰面會下沉，確認後上彈再回穩。手勢離開或取消時解除按壓，滑過不會觸發攀爬。登上安全層時有踩穩和拿到寶石的聲音，逐層升高。登頂的慶祝音與中途收取聲各自獨立。失足有裂紋預警，接著聽到冰面破裂和碎片散落。聲音原稿及各段切點見 [SRC022](source/sounds/summit_limit_SRC022_mountain/README.md)。

首次操作才啟動聲音。右上角喇叭控制冰川環境聲、按鈕與登山動作、成年嚮導三層音訊，偏好記在 `summit-limit:sound`。只載入當前語言。換頁籤時暫停聲音和自動行動。支援減少動態偏好。圖集未就緒時可即時繪製碎冰。

修改圖像及字型後請執行以下檢查。使用 Node 22.13+、Python 3、Playwright 及 Chromium，先在倉庫根目錄啟動靜態站台，再從此活動目錄執行。

```sh
node qa/logic.cjs
base=http://localhost:3000/event/20261230_summit_limit/
python3 qa/play.py "$base" /tmp/summit-play
python3 qa/ascent.py "$base" /tmp/summit-ascent
python3 qa/sound.py "$base"
python3 qa/weather.py "$base" /tmp/summit-weather
python3 qa/alpine.py "$base" /tmp/summit-day
python3 qa/glide.py "$base" /tmp/summit-glide
python3 qa/fracture.py "$base" /tmp/summit-ice
python3 qa/incidents.py "$base" /tmp/summit-events
python3 qa/storm_routes.py "$base" /tmp/summit-routes
python3 qa/rebound.py "$base" /tmp/summit-press
# 安裝 Playwright WebKit 後，可再測原生畫面更新
python3 qa/rebound.py "$base" /tmp/summit-press webkit
```

## 試玩範圍

所有機率、倍率及金幣均為示範配置。前端在開局時抽出七層碎冰位置，使用 localStorage 儲存本局與最近 30 次結果。無儲存權限時僅保留本次頁面狀態。金幣不足可補滿。沒有帳戶、付款、正式發獎或伺服器驗證。不可將前端餘額或遊戲結果直接接入真實交易。

[外觀工單](docs/DESIGN_TASKS.md) · [交付核對](docs/DELIVERY_CHECKLIST.md) · [素材清單](docs/ASSETS.md)

## 複核

以 Node 24 執行 `node qa/logic.cjs`。安裝 Python Playwright、Chromium 與 Playwright ffmpeg 後執行 `python qa/play.py http://localhost:3000/event/20261230_summit_limit/ /workspace/scratch/qa-output`。測試透過本機紀錄選取指定結果，檢查結算與畫面。正式操作沒有指定結果的選項。
