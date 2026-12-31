# 巨鯊狂襲 · Shark Rush

## UI-16　鯊 B 遠航

[CMS v4](../../v4/site/shark-rush.html) · [獨立遊戲](play.html?standalone=1&lang=zh) · [遊戲中心](https://littlebow11549.github.io/games/?game=shark-rush&lang=zh-Hant)

- 玩家先選追逐。躲過一次攻擊就拿到 10 枚金幣，回主選單即可開獎金模式。寶箱另加 20 枚。預演、護盾和無敵衝刺本身不給閃躲金幣。分數用於今日最佳，和餘額分開。
- 獎金模式每次至少投入 10 枚，餘額不足就回追逐賺幣。離開後可從同一分頁接回未結算的航程。只存遊戲金幣，沒有現金交易。正式站與遊戲中心採兩個網域，各自儲存進度，瀏覽器清除網站資料也會清除遊戲存檔。
- 進追逐後按「環島預覽」可巡航、挑選海域或直接跨區。每區 750 m，共 20 區，一圈 15 km。按「動作預覽」看 3 段骨架動作、翻船與逐招展示。玩家可用滑動、按鍵或左右方向鍵轉向，滿格按加速或空白鍵衝刺。
- 第 18 至 20 區依序為赤岩峽谷、仙人掌鐵橋和彩虹帆船節。最後一區通過雙塔拱門，回到第 1 區陽光島。[追逐回放](replay.html?lang=zh) 和 [獎金回放](replay.html?mode=bonus&lang=zh) 可切換原速或三倍航速，亦可跳到[終點前](replay.html?lang=zh&at=regatta)。素材清冊保留原本 30 區的設計，IMG036 到 IMG045 不加入本版航線或預載。
- 主選單固定直式笑臉鯊 B。兩模式讀取時保留直式插圖和進度條。進入追逐或獎金畫面後手機才跟隨系統方向，返回主選單立即恢復直式。桌機和平板全程直式。圖示和舊的手動轉向設定已撤下。
- 遊戲內文和字標支援 zh、en、ko、th、ja。v4 使用既有四語，遊戲中心支援 zh-Hant、en、ja。繁中保留台灣男船長，其他語系僅播放環境和效果音。配樂由使用者提供。
- [交付與驗收](docs/DELIVERY_CHECKLIST.md) · [素材](docs/ASSETS.md) · [設計工單](docs/DESIGN_TASKS.md)

## 測試

從倉庫根目錄執行。Node 程式不寫入使用者資料。瀏覽器測試用本機 HTTP 服務 3215 和 Playwright Chromium，測試用的 review 情境不發放金幣。

```sh
node event/20261229_shark_attack/qa/archipelago/game-check.mjs
node event/20261229_shark_attack/qa/archipelago/orientation.mjs http://127.0.0.1:3215/event/20261229_shark_attack/
node event/20261229_shark_attack/qa/bay-r2/route-check.mjs
node event/20261229_shark_attack/qa/circuit-r3/circuit-check.mjs
python3 scripts/verify-shark-hub.py
python3 scripts/verify-event-covers.py
python3 scripts/verify-shark-greeting.py
python3 scripts/verify-shark-rush.py
SHARK_RENDERER=stills python3 scripts/verify-shark-rush.py
```

### 初版流程圖基準

**繁中 UI v1.0 已定稿**（2026-12-29）。以 `6c79ba3` 為畫面基準，含 20 幕手機直式、1 幕桌機橫式、流程圖與雙語字標。

點流程節點或畫面預覽開啟詳情，選擇分支可模擬轉場。按「上一步」可回溯，Esc 關閉。手機左右滑動查看總圖，或從「介面總覽」選擇一幕。

原圖 B20 分成桌機 PC、自動 A，兩個 B21 分成手動 M、確認異常 F。未補造截圖未列出的 B11 至 B13。B06 救援效果、B21-F 後續處理、B09 重連與提前兌現皆為提案。3D 鏡位以靜態分鏡呈現。積分與局號只是畫面示例，沒有投注、交易或上鏈。

流程資料在 `assets/js/data.js`，總圖在 `chart.js`，畫面與路徑在 `screens.js`。入口可用靜態 HTTP 服務直接檢視。字型為 Barlow 與 Barlow Condensed，授權見 `assets/fonts/LICENSES.txt`。


自動航行選項：20、50、100、1,000，預設 20 局。
