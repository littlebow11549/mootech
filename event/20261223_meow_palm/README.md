# 喵來神掌（Meow Fu Master）

60 秒打箱遊戲：投幣、選場、出掌得分、每 10 分抽寶一次。製作中，未發布；付款、餘額與抽寶結果都是模擬。

- 試玩：在 repo 根目錄 `python3 -m http.server 8931`，開 `/event/20261223_meow_palm/`。加 `?dev=1&coins=5` 有測試幣，再加 `&trial=15` 套上待確認的美術（只限本機）。
- 目前進度、測試方法、待決事項：[docs/HANDOFF.md](docs/HANDOFF.md)
- 給美術的規格（場景、道具、角色、介面圖）：[docs/STAGE_CONTRACT.md](docs/STAGE_CONTRACT.md)
- 素材編號與用途：[docs/ASSETS.md](docs/ASSETS.md)；音效來源：[docs/SOUND_SOURCES.md](docs/SOUND_SOURCES.md)；字型來源：[docs/FONT_SOURCES.md](docs/FONT_SOURCES.md)

換素材只改 `assets/js/config.js`：`stages`、`props`、`character` 放模型，`art` 放介面圖，`sounds` 放音效。沒填或載不到時會顯示替代品。

- [第 06 批美術歸檔與試播](docs/ART_HANDOFF.md)
- [美術 07 試套與交接](docs/ART_NEXT.md)
- [第 07、08 批隔離試接及未交槽位](docs/ART_TRIAL.md)
- [第 09 批：四語字標與兩座可走動場景](docs/ART_09.md)
- [第 10 批：遊戲紀錄介面](docs/ART_10.md)
- [第 11 批：商城購幣](docs/ART_11.md)
- [第 12 批：結算與抽寶](docs/ART_12.md)
- [第 13 批：紋章收藏與兌換](docs/ART_13.md)
- [第 14 批：三場精修](docs/ART_14.md)
- [第 15 批：打擊目標與破碎](docs/ART_15.md)
- [第 16 批：三招與速度線（尚未接入）](docs/ART_16.md)
- [MP-01 V7 角色候選（尚未接入）](docs/MP01_V7_TRIAL.md)
