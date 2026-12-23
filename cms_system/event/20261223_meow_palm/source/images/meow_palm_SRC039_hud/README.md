# 第 39 批　乾淨戰鬥框與技能鍵

由第 37 批試接入口在現有 HUD 和機台 CSS 之後載入 hud39.css。對應 Claude 架構 6ac7677。保留原有計分、倒數、連擊、成本、MP、觸控範圍及桌機滑鼠和數字提示。舊版上框仍提供頭像局部裁切，不要先刪除 IMG069、071、073。三招的費用均來自遊戲設定。

- webp/top-* 941 × 168，bottom-* 941 × 358。三場上、下框共六張。上下框保留暫停符號及電力槽，不含計數、字樣或招式按鈕。
- webp/skill-* 288 × 288 透明 WebP，wave 紅掌、beam 藍波、flurry 金掌。各有一般與 -pressed 按下態。金色三掌採 IMG075，其餘圖案、織紋、木紋及金屬外框由製作腳本繪製。
- 用 Node、Playwright、Chromium 執行 node build.cjs 可重建。從倉庫根目錄開本機伺服器後執行 node inspect.cjs http://127.0.0.1:3932 最外層截圖目錄，檢查遊戲原 HTML 和樣式。可用 CHROMIUM 指定執行檔。
- review/courts.jpg 依序是桌機 1440 × 900 韓文、360 × 640 泰文、390 × 844 繁中。review/states.jpg 是 390 × 844 英文，依序為舊版、新版、長數字加金掌按壓。固定值檢閱 HUD 元件，未模擬結算。詳見 inspect.jsonl。屬候選，待真機驗收。
