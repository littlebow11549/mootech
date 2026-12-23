# 美術 08｜機台、選場與 HUD 試接

[投幣與靜音](Coin.png) · [提示文字](Insert.png) · [三張選關卡](Select.png) · [四語](Languages.png) · [對接清單](slots.json) · [純圖片驗收](intake.txt)

- 這批供隔離試接，保留 SRC008 原檔和標題。依 slots.json 查找相對於活動目錄的圖片。31 筆含同一標題槽的四語對照，共 28 個圖片槽。正式接入前依素材規則輸出至 assets 並另行登錄。
- 由 Hardware、Details、Sound 三份透明圖集和 SRC002 原稿輸出。用 Bash 和 ImageMagick 6 執行 bash export.sh。webp 為 17 個新增或替換的元件。音效開關與選關圖另放 sound、cards。
- hints.json 將操作與兌換分為兩行。點金幣或拖入投幣口。試套用 preview.css 限制文字寬度、避開金屬邊、將箭頭移至外框上層、調整短螢幕裁切。使用者指定本遊戲另做音效按鈕，沿用共用按鈕事件、ARIA 及 44 px 熱區，只在本活動改圖，依 aria-pressed 切換兩張 144 px 圖。
- review 保留四語 390 × 844 及英文 320 × 568、360 × 640、480 × 560 試套。三張選關圖是 2D 示意。此批未更改正式程式或遊戲規則。
