VPN 連線頁｜簡約版（與 ../power-switch-ui 電源開關版並存，供對照）

- 畫面只有連線狀態、一顆主按鈕、底部橫幅；需要更新時頂端多一條黃色提示。更新與連線都是視覺模擬，沒有音效。
- 按 Update：跑完更新回到未連線。沒更新直接按 Connect：先更新，完成後自動接著連線。
- 接上實際連線：定義 window.connectVPN（回傳 Promise），false 或 reject 顯示 Connection failed；沒有定義時一律連線成功。與電源開關版相同。
- IP 顯示：未連線顯示 Your IP，連線後顯示 VPN IP，目前是示意數字。接真實 IP：定義 window.getIP(connected)（connected 為 true／false），回傳 IP 字串或 Promise；取不到時顯示 Unavailable。
- 橫幅圖與 banners.js 共用 ../power-switch-ui，搬移或打包時兩個資料夾要一起帶。正式圖規格 1080×360（3:1），換圖後刪掉該張的 figcaption。
- 黑底／白底：右上角開關切換，會記住上次的選擇，第一次開啟是黑底。網址加 ?theme=light 或 ?theme=dark 可直接指定。顏色都在 styles.css 開頭的兩組變數。
- 給工程師的獨立下載包是 ../downloads/vpn-page.zip；這裡改過後要重新打包。
