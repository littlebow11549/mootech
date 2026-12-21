# A12｜v4 補齊：付款圖示、VIP 徽章、頁首插畫（14 張）

- 狀態：使用者已核可銀行卡、VIP 3 和每日簽到頁首。第二批 11 張通過總監與⑥複核，待使用者驗收。負責：GPT／④美術（2026-12-21）。
- 來源：使用者 2026-12-21「把該補的補上」；盤點見 HANDOFF 同日紀錄。
- 生圖一律交 GPT（④美術）。風格聖經、兔比鎖定、禁止清單照 [v7-prompt-pack.md](v7-prompt-pack.md) 第三～五節。
- 不含 A11 分類圖示與 A9 功能圖示（使用者暫緩）。
- 交付分支：`art/v4-a12-fill-gaps`，不推 main。

## 一、付款方式圖示（4 張，取代 IMG1269～1272 舊金色）

48 px 顯示（儲值頁通道卡）。1024×1024 透明 PNG＋96／192 WebP。不放兔比；單一物件、3/4 視角、琺瑯＋玻璃＋細金屬邊、左上暖光右後冷輪廓光；每張一個主色；不得出現真實品牌標誌或文字。

| 編號（原稿／96／192） | 物件 | 主色 |
|---|---|---|
| IMG1620／1630／1640 bank | 一張斜放的銀行卡，晶片清楚、卡面無字 | 藍 #4C8DFF |
| IMG1621／1631／1641 ewallet | 手機螢幕浮出一枚錢幣 | 青 #22C3D6 |
| IMG1622／1632／1642 crypto | 一枚刻有抽象電路紋的硬幣（不得是 BTC／USDT 標誌） | 橘 #FF9F43 |
| IMG1623／1633／1643 card | 兩張疊放的信用卡 | 紫 #8657F2 |

## 二、VIP 等級徽章（5 張，取代 IMG1259～1263 金色印章）

48 px（帳戶頁、右側欄）與 96 px（VIP 卡）。1024×1024 透明。同一造型系統逐級升級：寶石＋金屬框，階級越高框越華麗、寶石越大；兔比耳朵剪影作為徽章頂端的固定記號（形狀，不是角色）。不放文字、數字。

| 編號（原稿／96／192） | 等級 | 寶石色 |
|---|---|---|
| IMG1650／1660／1670 | VIP 1 | 銅框＋琥珀 |
| IMG1651／1661／1671 | VIP 2 | 銀框＋藍寶 |
| IMG1652／1662／1672 | VIP 3 | 金框＋紫晶 |
| IMG1653／1663／1673 | VIP 4 | 白金框＋祖母綠 |
| IMG1654／1664／1674 | VIP 5 | 星光框＋鑽石，帶光芒 |

## 三、頁首插畫（5 張，1600×640 不透明；左 55% 暗而安靜放標題）

| 編號（原稿／交付 1200 WebP） | 頁面 | 兔比演出 |
|---|---|---|
| IMG1680／1690 | 每日簽到 | 在太空艙日曆牆前按下今天的格子，格子亮起，一串小星星飛向第 7 天的寶箱 |
| IMG1681／1691 | 推薦中心 | 和另一位乘客（只露背影、手）擊掌，兩人之間飄出兩枚相同的金幣 |
| IMG1682／1692 | 安全中心 | 在控制台前鎖上一道發光的艙門，盾形全息投影浮在旁邊 |
| IMG1683／1693 | 關於我們 | 站在觀景舷窗前，背對鏡頭四分之三轉身，看向遠方的星港與船隊 |
| IMG1684／1694 | 體育 | 戴著頭戴式耳機在太空艙轉播台，腳下是一顆足球，螢幕牆播放比賽（螢幕無字） |

## 收件

- 總監在三外觀（紫晶／琥珀／藍寶）實頁、手機 390／桌機 1440 核對：48 px 可辨識、主色不重複、光源一致、頁首左側文字不壓圖。
- 收件後由 ② 換圖；版面已預留圖槽，先以現有兔比圖暫代。


## 接單紀錄

原單標示 17 張，三表有編號者合計 14 張（4＋5＋5）。使用者核可首批 3 張並指定續做其餘 11 張，依此結案範圍修正表頭。

基準 `4a31bb1a`。總監核派④在 `art/v4-a12-fill-gaps` 製作，design_scope 承辦銀行卡、中央承辦 VIP 3、event_art 承辦簽到頁首。依 3D 美術製作流程比對造型、材質和視覺大小，使用 GPT 生圖、PNG／WebP 輸出、Chromium 三套外觀試排。先交總監審圖，再由⑥ sample_qa 核對交付檔和使用尺寸。

### 代表樣套圖條件

| 用途 | 首批圖檔 | 現行頁面與審稿尺寸 |
|---|---|---|
| 銀行卡 | IMG1620／1630／1640 | 儲值通道 A 原為 36 px，另檢視工單指定的 48 px。 |
| VIP 3 | IMG1652／1662／1672 | 帳戶頁原為 72 px，另檢視 48／96 px；右側欄以 1920 px 視窗確認實際 48 px。 |
| 每日簽到 | IMG1680／1690 | 首批製作時 check-in.html 僅有標題及返回按鈕。校樣以 5:2 橫幅放入原頁首，文字留在左 55%。 |

校樣在本機 Chromium 套用候選圖，保留正式站原有入口。②收件後需依最終定稿確認通道圖示和帳戶徽章尺寸，並將頁首接進頁面。

### 首批檔案

| 素材 | 檔案 | 尺寸 | 容量（bytes） |
|---|---|---|---|
| A12 銀行卡 原稿 | [IMG1620](../../v4/source/images/payment/cms_v7_IMG1620_pay-bank.png) | 1024×1024 | 605,579 |
| A12 銀行卡 96 px 交付圖 | [IMG1630](../../v4/site/assets/images/payment/cms_v7_IMG1630_pay-bank-96.webp) | 96×96 | 3,722 |
| A12 銀行卡 192 px 交付圖 | [IMG1640](../../v4/site/assets/images/payment/cms_v7_IMG1640_pay-bank-192.webp) | 192×192 | 8,336 |
| A12 VIP 3 金框紫晶 原稿 | [IMG1652](../../v4/source/images/vip/cms_v7_IMG1652_vip-tier-3.png) | 1024×1024 | 687,861 |
| A12 VIP 3 金框紫晶 96 px 交付圖 | [IMG1662](../../v4/site/assets/images/vip/cms_v7_IMG1662_vip-tier-3-96.webp) | 96×96 | 5,292 |
| A12 VIP 3 金框紫晶 192 px 交付圖 | [IMG1672](../../v4/site/assets/images/vip/cms_v7_IMG1672_vip-tier-3-192.webp) | 192×192 | 12,626 |
| A12 每日簽到頁首 原稿 | [IMG1680](../../v4/source/images/headers/cms_v7_IMG1680_header-checkin.png) | 1600×640 | 1,085,261 |
| A12 每日簽到頁首 1200 px 交付圖 | [IMG1690](../../v4/site/assets/images/headers/cms_v7_IMG1690_header-checkin-1200.webp) | 1200×480 | 59,946 |


## 第二批 11 張

使用者確認依表列 14 項製作。分支 `art/v4-a12-fill-gaps` 同步 `94261764` 的頁面。總監核派④ design_scope 做三款付款圖示、中央做 VIP 1／2／4／5、event_art 做推薦、安全、關於、體育四頁首。依 3D 美術製作流程核對核可稿、輪廓及縮小實效，使用 GPT 生圖，付款和徽章輸出透明 WebP，頁首輸出不透明 WebP，三外觀以實際元件試排，交總監與⑥獨立複核。

### 第二批交付檔案

| 用途 | PNG 原稿 | WebP 96 或 1200 px | WebP 192 px |
|---|---|---|---|
| 電子錢包 | [IMG1621](../../v4/source/images/payment/cms_v7_IMG1621_pay-ewallet.png) | [IMG1631](../../v4/site/assets/images/payment/cms_v7_IMG1631_pay-ewallet-96.webp) | [IMG1641](../../v4/site/assets/images/payment/cms_v7_IMG1641_pay-ewallet-192.webp) |
| 加密支付 | [IMG1622](../../v4/source/images/payment/cms_v7_IMG1622_pay-crypto.png) | [IMG1632](../../v4/site/assets/images/payment/cms_v7_IMG1632_pay-crypto-96.webp) | [IMG1642](../../v4/site/assets/images/payment/cms_v7_IMG1642_pay-crypto-192.webp) |
| 信用卡 | [IMG1623](../../v4/source/images/payment/cms_v7_IMG1623_pay-card.png) | [IMG1633](../../v4/site/assets/images/payment/cms_v7_IMG1633_pay-card-96.webp) | [IMG1643](../../v4/site/assets/images/payment/cms_v7_IMG1643_pay-card-192.webp) |
| VIP 1 銅框琥珀 | [IMG1650](../../v4/source/images/vip/cms_v7_IMG1650_vip-tier-1.png) | [IMG1660](../../v4/site/assets/images/vip/cms_v7_IMG1660_vip-tier-1-96.webp) | [IMG1670](../../v4/site/assets/images/vip/cms_v7_IMG1670_vip-tier-1-192.webp) |
| VIP 2 銀框藍寶 | [IMG1651](../../v4/source/images/vip/cms_v7_IMG1651_vip-tier-2.png) | [IMG1661](../../v4/site/assets/images/vip/cms_v7_IMG1661_vip-tier-2-96.webp) | [IMG1671](../../v4/site/assets/images/vip/cms_v7_IMG1671_vip-tier-2-192.webp) |
| VIP 4 白金框祖母綠 | [IMG1653](../../v4/source/images/vip/cms_v7_IMG1653_vip-tier-4.png) | [IMG1663](../../v4/site/assets/images/vip/cms_v7_IMG1663_vip-tier-4-96.webp) | [IMG1673](../../v4/site/assets/images/vip/cms_v7_IMG1673_vip-tier-4-192.webp) |
| VIP 5 星光框鑽石 | [IMG1654](../../v4/source/images/vip/cms_v7_IMG1654_vip-tier-5.png) | [IMG1664](../../v4/site/assets/images/vip/cms_v7_IMG1664_vip-tier-5-96.webp) | [IMG1674](../../v4/site/assets/images/vip/cms_v7_IMG1674_vip-tier-5-192.webp) |
| 推薦中心頁首 | [IMG1681](../../v4/source/images/headers/cms_v7_IMG1681_header-referral.png) | [IMG1691](../../v4/site/assets/images/headers/cms_v7_IMG1691_header-referral-1200.webp) | — |
| 安全中心頁首 | [IMG1682](../../v4/source/images/headers/cms_v7_IMG1682_header-security.png) | [IMG1692](../../v4/site/assets/images/headers/cms_v7_IMG1692_header-security-1200.webp) | — |
| 關於我們頁首 | [IMG1683](../../v4/source/images/headers/cms_v7_IMG1683_header-about.png) | [IMG1693](../../v4/site/assets/images/headers/cms_v7_IMG1693_header-about-1200.webp) | — |
| 體育頁首 | [IMG1684](../../v4/source/images/headers/cms_v7_IMG1684_header-sport.png) | [IMG1694](../../v4/site/assets/images/headers/cms_v7_IMG1694_header-sport-1200.webp) | — |

### ② 接圖注意

- 儲值頁目前是銀行卡、LinePay、USDT-TRC20、USDT-ERC20。最後兩個共用電路幣。信用卡雙卡只放在標為「樣稿」的校樣中，保留實際支付通道和順序。對照 36 與 48 px。
- 帳戶徽章現為 72 px，另試 96 px。右側欄以 1920 px 視窗檢視 48 px，階級沿用現行資料。
- 五頁已有 `PAGE_ART` 圖槽。本機校樣清除佔位圖的 `data-fit` 和行內定位，桌機圖層等高、寬度自動（上限 100%）、靠右置中，圖層左緣至 48% 由透明漸顯，文案不超過 55%。手機首圖高 176 px、等比填滿靠右，底部 22 px 淡出，圖下接標題。換圖時一併檢查耳尖、足球和標題，避免沿用佔位圖裁切。
- 本批只交付素材與本機 Chromium 校樣，未修改正式頁面、支付配置或發布佇列。A9／A11 暫緩項維持原狀。

### 交付紀錄

2026-12-21 · 分支 `art/v4-a12-fill-gaps` · 首批 `c50e58a4` 已核可，第二批 `8c15de81` 已交付。④收件後輸出 11 份 PNG 對應的 18 份 WebP，連同首批共 37 檔。美術總監通過 11 項，⑥獨立複核通過。等待使用者驗收，尚未在正式站或實機測試。

- 規格、命名與透明檢查通過。付款和徽章採真透明底，頁首不透明。全庫 1,474 項素材通過 `python3 tools/assets.py check`。
- 主色、受光、材質、輪廓與安全區通過。無嵌字、品牌、貨幣符號或仿認證圖章。背心素面。信用卡加大扇角，讓兩張疊卡縮小仍能與單卡區分。體育退回初稿，移除控制台上多出的手臂後重新審核。
- 三外觀用 Chromium 在 360／390／1440 px 驗證頁面元件，另檢視 1920 px 側欄。頁首以本機樣式修正裁切，未提交程式。交付包 `a12-all-14.zip` 含原稿、交付圖、校樣、清單與 GPT Image 製作紀錄（VIP 為提示詞摘要）。
