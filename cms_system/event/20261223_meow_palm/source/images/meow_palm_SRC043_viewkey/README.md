# 喵來神掌 SRC043 — 視角切換 ICON

使用者退回原本圓形按鈕內的黃色相機圖案。保留既有 52×52 px 金屬外圈、紅色烤漆、位置、按壓回饋、鍵盤/觸控規則。此次**僅**將內圖重製為可編輯 SVG：金屬取景四角與藍色光學鏡頭（切到後方視角），同材質四向準心（切回第一人稱）。不重畫已核定介面，不用 Tripo。

基線 Claude `96f46dd`（含最新 V10/流星/CMS 整合）；SRC042 已有木箱破裂原音，故分配 SRC043。沿用遊戲美術技能 design-production-3d（材質、實際尺寸、原稿）、h5-game-production（正常入口、三視角切換與錯誤監測）。中央→總監→④美術（承辦 Kevin）→⑥QA 檢查。適用本機 `?trial=43&dev=1&coins=5&shop=page&lang=zh-TW`。普通網址與正式站不改。

- [實際畫面放大對照](review/compare.png)：左舊、右新；上光學鏡頭、下準心。
- [第一人稱完整畫面](review/first.png)。
- [實際觸控模擬測試](review/audit.json)：390×844 原版及候選、360×640 候選。每一輪 first→head→third→first 全部通過，點擊區 52×52，aria-label 與目標視角不變，零頁面錯誤/404；普通入口無新 SVG。安全區與 52px 不改。真機及使用者美術核准仍待。
- [viewfinder.svg](viewfinder.svg)、[aim.svg](aim.svg) 原稿與 [viewkey.css](viewkey.css) 局部試接。正式套用時由 Claude 將核定圖輸出至正式 assets 並登錄，不讓正式入口讀取 source。
