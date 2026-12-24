# SRC062｜P3 派對 HUD 補交，獨立乾淨上下框
依使用者 12:56、12:58 指定的舊驗證截圖重建，保持深藍織紋、細金屬邊、青藍/翠綠交叉雷射。原創 ImageGen 以 SRC039 原有上下框與前一版證據參考，來源母稿 `party-hud-master.png`；`extract.py` 可重做尺寸與去底，按原有槽中心校對。不是裁切過去的遊戲截圖。
- `rail-top-party.png/webp` 941×168 RGBA alpha，紅色空倒數槽、原暫停符號、頭像/分數/連擊留空。
- `rail-bottom-party.png/webp` 941×358 RGBA alpha，三個空技能費用槽及 MP 槽；**沒有烘焙招式圖或動態文字**。沿用 SRC039 紅掌、藍波、金掌的 normal/pressed 288×288 按鈕，現有數值/觸控/狀態保持原樣。座標 x≈20、50、80%，MP y≈80–91%。
- 使用者 13:05 明確要求：**只交乾淨底版，其他全部照原三場遊戲的規格，禁止套用隔離預覽內的招式大小、數值或排版**。`hud-audit.json` 驗真透明、高寬及 WebP。Claude 沿用實際既有 HUD CSS 與按鈕，僅選擇 party 底版。需在真實入口測試手機、語系、頭像、暫停、技能按壓及 MP。
- 源稿交付，沒有改動 runtime/config/遊戲規則；不推 main。
