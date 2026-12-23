# SRC044：載入畫面去框、視角鍵改深藍
2026-12-23 20:25（台灣時間），使用者兩次回覆「ok」，分別確認載入與鏡頭／準心對照。
基準：正式 ddab88f／build c73ad850d0。美術總監指定美術部門「載入與視角細修」，中央同對話承辦（未另派代理）；版面與互動僅協作測試。已查 design-production-3d、h5-game-production、event-workflow、AGENTS 與 MODULAR_WORKFLOW。改動限 main.css，原 SRC043 SVG、52 px 熱區、位置、控制、倒數、遊戲音效／規則及既有三套場景全保留；不消耗 Tripo，勿推 main。
- 載入及失敗：大型藍框、金屬邊、紅色標題牌不再渲染（包含 art.js 後插入的 !important border-image）。直接在原場景海報上疊現有動態多語文字、暖金百分比及細窄藍光進度條；失敗顯示原訊息、重試按鈕與返回。沒有新大框，也沒有把文字烘進圖中。
- 視角鍵：保留 IMG101/102 正式雙態光學 SVG、外金屬環；紅色內底換深海軍藍金屬漆，冷光與陰影保留。兩種狀態、三視角循環維持。
- 交付：將 loading-view.css 原樣附加到 assets/css/main.css；架構分支實際整合。發布由 Claude 規範產生新版本號及快取更新，勿以舊 build 直接發布。原本兩張門板圖僅保留歷史已登錄素材，不在 loading/failure 顯示。
- 畫面對照：review/loading-compare.jpg 是實際瀏覽器 UI 與海報在 37% 固定測試值（停住 GLB 請求並暫設進度 DOM；非真實載入耗時）。viewkey-compare.png 取自實際遊戲 52px 裁圖。new-game.jpg 是實際場內畫面。英文、韓文、泰文及繁中 staff preview 均已看圖。
- 自檢：同額定尺寸在 390×844、360×640，以舊 CSS/候選 CSS 對照，移除原 art.js 的框，原 aria 值與原 % 一致，無 JS pageerror。初次本地鏡像漏 version.json，404 明列 audit.json；已補原版 version.json 並以真正組合後 CSS 重驗。初次 zh-TW 參數實際 fallback 英文，後以 sessionStorage staff preview 測真繁中。
- 獨立重跑：final-audit.json 用實際 app + 已合併 CSS、原版 version.json、繁中練武場，載入回選關、模擬 GLB 503 失敗、重新載入進場、head→third→first 全通過；503 是測試注入，非正常錯誤。遊戲使用隔離 dev 模擬帳本，未修改正式帳務。截圖 failed-zh.jpg、real-zh.jpg 是實際測試。真實手機效能與正式站驗證未做；本批素材視覺已確認、候選分支交付，不代表發布。
