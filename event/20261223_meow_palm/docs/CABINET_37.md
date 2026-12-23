# 喵來神掌第 37 批｜Kevin 接手

狀態為試接，未發布。保留 Claude 的 12a2e46 雙後方視角與模型貼圖壓縮。請以 `claude/meow-palm-architecture` 試玩，`art/meow-palm-archive-06` 同步存放四組原稿與驗證證據。請勿把整個美術分支覆蓋到架構分支。

## 試接

在架構分支倉庫根目錄執行 `python3 -m http.server 3932 --bind 127.0.0.1`，開啟[第 37 批試玩](http://127.0.0.1:3932/event/20261223_meow_palm/?trial=37&dev=1&coins=5&shop=page&lang=zh-TW)。加上 `&lite=1` 可換成精簡雙掌。只有本機試接讀取這批候選。

- [SRC037](../source/images/meow_palm_SRC037_cabinet/) 機台投幣前緣、五分頁及圖示雙態、搖桿、載入框、標題、倒數、四張商城方案與封面。外部 CMS 商城仍需單獨接入核對。
- [SRC038](../source/3d/meow_palm_SRC038_mobile/README.md) 第一人稱後腳、低面木箱、金箱與雙掌。遠箱依出生區分配，尚未依移動距離即時切換。
- [SRC039](../source/images/meow_palm_SRC039_hud/README.md) 三場乾淨上下框和三招透明按鈕一般、按下兩態。沿用舊框的頭像區，保留原檔。
- [SRC041](../source/sounds/meow_palm_SRC041_bell/) 倒數、開局鐘與試聽檔。SRC040 已由速度線使用。

## 優先驗收

使用者退回大型藍框、紅色標題牌及圓盤疊加的倒數。舊版 gymReady.jpg 與 game.jpg 僅供追溯。請先看[無框倒數最新實截](../source/images/meow_palm_SRC037_cabinet/review/check37/gymReady.jpg)，確認 3、2、1 動畫與聲音，保留載入、失敗畫面的框。新倒數未獲視覺核准。勿把這批當正式版。保留左紅掌 0、中藍波 50、右金掌 100 MP。V10 角色及 SRC032 流星光刃已另交付，需和 Claude 核對接入進度。

[原始 g37 測試紀錄](../source/images/meow_palm_SRC037_cabinet/review/g37/) 含基線、早期失敗、改善後重測、暫停時的片段與 catalog37.py。清單已登記，勿重跑這份一次性腳本。四語選單重測見 qa/trial37-audit.json。原始 sync31 與 g37 快照為 4b5b14f，基線 6ac7677。最新整合版已跑過 29 項規則與練武場 Chromium lite 模擬，收到三次 count37、一次 start，確認載入 MiaoKickFoot。實體手機效能、其他場景整合及視覺終審待驗。未扣 Tripo 點數。

    node --test tools/event-meow-palm/state.test.mjs
    node tools/event-meow-palm/cabinet37.test.cjs http://127.0.0.1:3932 ./review37 gym lite
