# Sweet Kingdom Drop — 輸出指引

先讀 SPEC_LOCK.md／SPEC_LOCK.json，再製作。不要以新生圖尺寸回頭修改規格。

- 有人物的圖均附 `source/images/sweet_kingdom_SRC001_art/approved-characters.png`，保持面部、服裝、短比例與原頭盔造型。
- 主題基準為同目錄 approved-packs.png／approved-event.png；初版比例錯誤的 ui-atlas／pack-atlas 已移除，退回原因與 SHA256 記於 REJECTED_EXPORTS.json；正式只用 SRC003 鎖定尺寸的原稿。
- 包面各自生成 1024×1536、全幅 2:3 平面印刷圖，不是實體包裝攝影；等比縮小為 512×768。不要把三欄合輯的 1:2 panel 補色帶或擠壓成 2:3。
- Logo 原生寬向構圖，唯一文字為 Sweet Kingdom Drop；在寬向透明區內包含完整形體，輸出 690×240。無活動名稱副框。
- UI 控制元件原生畫布 1536×1024，先約束各素材的原生邊界，保留乾淨的 DOM 疊字區。900×270／900×150／1000×180 依比例縮小置入原槽位；剩餘次數以水平切片保留端部而調整空白中央，不把整張牌硬壓。
- 面板原生 1254×1254，輸出 768×768，沿原 150px 九宮格角區；原稿中心須為真透明。
- 揭曉正反面各自生成 1024×1536，等比縮小為 600×900。不可用雙欄 3:4 合輯拉長為 2:3。
- VFX／loading 小圖可等比縮小並保留 alpha 安全邊界，不放大母稿冒充新細節。
- 本次素材原稿分類於 source/images、source/3d、source/effects 各自的 sweet_kingdom_SRC003_locked-art；實際裁切與輸出索引見 LOCKED_EXPORTS.json。
- 四個商城方案先共用一張已核准風格的概念商品圖，不烘焙數量／價格；未製作專屬 SKU 圖，不複製四份假裝四件交付。

交付時先跑 scripts/check-sweet-specs.py。此腳本直接比對原活動現役槽位，不以新 manifest 的自訂尺寸當驗收基準。
