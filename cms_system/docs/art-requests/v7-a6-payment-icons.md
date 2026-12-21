# A6 儲值方式圖示 4 個（通用圖示）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（M5 儲值）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)
- 建議與 [A3 快捷圖示](v7-a3-quick-icons.md) 同一對話製作，線寬、受光、材質一致。

## 用途與出現頁面

`v7/site/deposit.html` 第一步「選擇儲值方式」的選項卡，以及確認步驟票根上的方式標記。4 種：銀行轉帳、電子錢包、加密貨幣、點數卡。方式名稱、手續費、到帳時間都是 DOM 文字。

這是金融頁，圖示要傳達「正式、可信」，但**不得用假安全標章製造信任感**；信任感由版面與文案負責，圖示只負責辨識。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 不加圓形底座、不畫金幣底（金幣只給「儲值」主行動按鈕本身）；外框由 DOM 的選項卡負責 |
| 材質＋光源 | 與 A3 相同：燙金浮雕主體＋深墨雕刻線，光源左上，右下短接地陰影 |
| 紋樣 | 主體表面可有極細 guilloché 線刻，縮小後看不見也不影響辨識 |
| 色票 | 金系＋墨色雕刻線 |

## 規格

| 方式 | 圖示主體（通用，不含任何品牌、符號或文字） | 原稿 `v7/source/images/payment/` | 正式 `v7/site/assets/images/payment/` |
|---|---|---|---|
| 銀行轉帳 bank | 古典銀行建築立面：三角山牆＋四根柱＋台階 | IMG1273 `cms_v7_IMG1273_pay-bank.png` | IMG1269 `cms_v7_IMG1269_pay-bank.webp` |
| 電子錢包 ewallet | 摺疊皮夾，夾內露出一張空白卡片邊緣 | IMG1274 `cms_v7_IMG1274_pay-ewallet.png` | IMG1270 `cms_v7_IMG1270_pay-ewallet.webp` |
| 加密貨幣 crypto | 六角形區塊以鏈節串成三角形，中央是空白刻紋圓（**不用 ₿、Ξ 或任何幣種符號**） | IMG1275 `cms_v7_IMG1275_pay-crypto.png` | IMG1271 `cms_v7_IMG1271_pay-crypto.webp` |
| 點數卡 card | 一張斜放的卡片，表面刮開區露出 guilloché 紋（沒有數字與條碼） | IMG1276 `cms_v7_IMG1276_pay-card.png` | IMG1272 `cms_v7_IMG1272_pay-card.webp` |

| 項目 | 值 |
|---|---|
| 原稿 | 1024×1024 PNG，透明 |
| 正式交付 | 128×128 WebP，透明（④ 縮放） |
| CSS 顯示尺寸 | 選項卡 40～56；確認票根 24～32（同一檔縮小） |
| 容量目標 | 每張 ≤ 10 KB |

## 構圖、安全區與錨點

- 主體置中，外接框佔畫布 76%～84%，四邊各留 ≥ 8% 透明邊；與 A3 同一套視覺重量。
- 畫布中心＝圖示中心。

## 色票

`--gold #E3AE4A`、`--gold-hi #F5D488`、`--gold-deep #9C6B1C`、`--ink-0 #0B0F19`／`--ink-2 #182036`（雕刻線）。DOM 選項卡底為 `--ink-2 #182036`，選中態邊框為 `--gold`；請在這兩種底上檢查。不用青綠（選中後的「成功」狀態由 DOM 處理）。

## 要替換的佔位檔

無既有佔位圖（儲值第一輪由 ② 以 DOM 文字或暫代圖示呈現）。交付後由 ② 改引用本組正式檔。

## 驗收條件

- 套回 `v7/site/deposit.html`，在 **360、390、1440** 截圖：4 個選項在 40 px 下可分辨；選中與未選中兩種狀態都清楚。
- 與 A3 快捷圖示並排，線寬、受光、浮雕厚度一致。
- 沒有任何真實銀行、支付、錢包、交易所、卡組織的標誌或配色組合；沒有幣種符號、數字、條碼、QR code、盾牌、鎖頭、勾勾等安全標章。

## 英文提示詞草稿

```
[STYLE LOCK from GPT_TAKEOVER §2]
A single generic payment method icon on a fully transparent background: <SUBJECT>, sculpted
as a thick embossed amber gold foil relief with dark ink engraving lines for inner details,
subtle guilloche hairlines on the surface. Light from the upper left, a short soft contact
shadow to the lower right inside the canvas. Centered, about 80 percent of the canvas,
readable at 40 pixels. No base plate, no coin, no circle background.
```

`<SUBJECT>`：`a classical bank building facade with a pediment, four columns and steps`／`a folded leather wallet with the edge of a blank card showing`／`three hexagon blocks linked by chain links in a triangle around an empty engraved circle`／`a tilted blank prepaid card with a scratched-off panel revealing guilloche pattern`。

```
[common negative from GPT_TAKEOVER §2], bitcoin symbol, ethereum symbol, any currency sign,
Visa, Mastercard, PayPal, Alipay, WeChat Pay, Apple Pay, bank logo, card network circles,
barcode, QR code, card numbers, chip contacts with branding, shield, padlock, checkmark,
security badge, smartphone screen UI
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1273～IMG1276（4 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 儲值頁選取與確認狀態、四語版面 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監終審核可。24 px 細雕紋較弱，確認票根保留方式文字。

四種方式以輪廓區分，與 A3 共用暗金側面和左上高光。檢視 40 px 選項與 24 px 確認票根。

ImageGen 逐件生成透明主體，依有效 alpha 邊界留邊並縮放到原稿。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1273_pay-bank.png` | 1024×1024 | 1,169,177 | 128×128、5,512 |
| `cms_v7_IMG1274_pay-ewallet.png` | 1024×1024 | 1,531,364 | 128×128、5,112 |
| `cms_v7_IMG1275_pay-crypto.png` | 1024×1024 | 1,003,080 | 128×128、5,664 |
| `cms_v7_IMG1276_pay-card.png` | 1024×1024 | 1,118,779 | 128×128、4,084 |

- 原稿位置：`v7/source/images/payment/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGBA，透明邊界在畫布內。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：儲值頁選取與確認狀態、四語版面；未發布。

**ImageGen 採用提示詞**（將下表主體代入 SUBJECT，個別修稿另列）。

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with
hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C).
Intaglio engraving lines and guilloche security patterns like a premium banknote or
theatre ticket. Single key light from the upper left: highlights on top and left edges,
soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

One cast amber-gold payment icon with deep dark ink engraving channels. Broad simple planes, dark recessed linework, chunky premium relief, strong upper-left bevel, lower-right bronze edge. Must read at 24px. No base plate, no badge or frame.
Subject: <SUBJECT>. Square 1024×1024 RGBA single isolated subject, fully transparent background and transparent corners. Entire subject fits comfortably within the canvas with a small clear margin all around. No floor, no letters, no inscriptions, no decorative perimeter, no casting off the frame.
Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow
gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark,
signature, currency symbol, real person, celebrity, photo portrait, real bank or casino
emblem, payment brand, QR code, security seal, certification badge, flat clipart,
cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts
```

- IMG1273 — a classical generic bank facade with triangular pediment, four columns with clear gaps, and three steps
- IMG1274 — a folded dark leather wallet with gold rim, one blank card edge visible, simple short clasp
- IMG1275 — three independent hexagonal blocks connected with chain links into a triangle, a small blank engraved circular aperture in the center. No cryptocurrency logos or currency signs
- IMG1276 — a tilted blank prepaid card with a large scratched-away panel revealing engraved wave lines; uncluttered single silhouette, no writing, no chip or magstripe
