# Sweet Kingdom Drop — Rainbow Festival

糖果王國彩虹慶典。沿用 `20261118_card_pack` 的環形選包、撕封、單包／批次開啟、翻卡、紀錄、音效與共用控制鍵；建立獨立活動，CMS 入口不替換；使用者另授權共用卡包模組加寬／增厚、增加少量間距與改善撕封手勢。

- 入口：`index.html`；獨立存檔鍵 `event_20261202_sweet_kingdom`。
- 規格基準：[SPEC_LOCK.md](docs/SPEC_LOCK.md)／[SPEC_LOCK.json](docs/SPEC_LOCK.json)。尺寸、透明與原活動位置不可隨生圖改動。
- 素材登錄：[ASSETS.md](docs/ASSETS.md)；輸出來源：[LOCKED_EXPORTS.json](docs/LOCKED_EXPORTS.json)。
- 人物／品牌概念已在對話認可；本次實際套圖仍待使用者視覺驗收，不把路徑或功能檢查當成終審。
- Logo en／ko／th 使用各自 690×240 透明品牌圖，沒有額外活動名稱框；zh 預覽沿用 EN。
- 原版撕包音效直接引用原活動；一般包正面／背面／側面／封邊為粉紅、湖水藍、純紫；金色只供原隱藏包機制。封邊 512×64，左右箭頭為本主題 128×128 圖稿／36px 顯示。其他音效來自使用者提供的 Drive WAV，見 [AUDIO_MAP.json](docs/AUDIO_MAP.json)。
- `EVENT_CONTENT`／`EVENT_RESOLVE` 後端契約不變。目前獎項、日期、20 次開包與紀錄為本機 mock；不顯示假得獎跑馬燈。正式資格、扣次數、發獎及商城 SKU 尚未串接。
- Shop 目前前往既有卡包商城方案，不宣稱新增 SKU 或購買／活動次數連動。

## 驗證

```sh
python3 scripts/check-sweet-specs.py
python3 scripts/event-assets.py check
python3 tools/assets.py check
node scripts/check-event-structure.cjs
CHECK_BASE=http://127.0.0.1:3000 node scripts/verify-sweet-kingdom.cjs
```

原稿不加入首屏；既有 `scripts/stage-pages.py` 排除 `source/`。驗證截圖與臨時報告保留在工作區，沒有另建預覽頁或測試圖片目錄。

Loading 使用 480×480 透明原生 24 姿勢 WebP，83／83／84ms ×8＝2000ms，12fps。PNG 序列在 source 為權威，見 docs/MOTION_EXPORTS.json；第一與最後為同基準姿勢。愛心另行播放，隱藏 loading／背景分頁／減少動態時停止；減少動態用靜態 poster。必要美術解碼完才開放操作，失敗可重試。

追加 QA：scripts/qa-pack-gestures.cjs、qa-sweet-states.cjs、qa-sweet-loading.cjs、qa-sweet-performance.cjs。整合驗證見 docs/QA_20261202.json。

CMS Event 選單已加入 Sweet Kingdom Drop，各版本活動入口為 `sweet-kingdom.html`。商城支援 `mall.html?event=sweet_kingdom`，Shop 會回到所在 CMS 版本的甜點王國頁籤。
