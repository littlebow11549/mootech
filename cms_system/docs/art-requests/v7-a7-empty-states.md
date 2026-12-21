# A7 空狀態插圖 2 張（搜尋無結果、尚無紀錄）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（M4「搜尋無結果有空狀態」、M6「近期紀錄」）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

| 插圖 | 出現位置 |
|---|---|
| 遊戲搜尋無結果 | `v7/site/hot-games.html` 搜尋或分類篩選後沒有遊戲時 |
| 尚無紀錄 | `v7/site/account.html` 近期紀錄為空時；之後的儲值／投注紀錄頁也可共用 |

說明文字（「找不到符合的遊戲」「目前沒有紀錄」等四語）、建議操作按鈕都是 DOM，圖上不寫字。空狀態要讓人覺得「正常、可以繼續」，不是錯誤；不用哭臉、紅色、警示符號。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 兩張都以**票根**為主角：搜尋無結果＝放大鏡下一張空白票根；尚無紀錄＝一本存根簿，撕下的位置只剩打孔線 |
| 材質＋光源 | 深墨厚紙＋燙金邊，與 A1 同一套受光；接地陰影右下 |
| 紋樣 | 票根邊緣有波浪帶（同 [A2](v7-a2-guilloche-patterns.md) 線法），票面空白處只有極淡紙紋 |
| 色票 | 比主視覺更收斂：金系只用在邊與放大鏡框，整體亮度偏低，不搶 DOM 文字 |

## 規格

| 插圖 | 構圖 | 原稿 `v7/source/images/empty/` | 正式 `v7/site/assets/images/empty/` |
|---|---|---|---|
| 搜尋無結果 | 一張空白票根斜放，前方一支燙金框放大鏡，鏡片內只看到空白紙紋 | IMG1279 `cms_v7_IMG1279_empty-search.png` | IMG1277 `cms_v7_IMG1277_empty-search.webp` |
| 尚無紀錄 | 一本打開的存根簿，所有票根都已撕下，只剩整齊的打孔邊與存根根部 | IMG1280 `cms_v7_IMG1280_empty-records.png` | IMG1278 `cms_v7_IMG1278_empty-records.webp` |

| 項目 | 值 |
|---|---|
| 原稿 | 1024×1024 PNG，透明 |
| 正式交付 | 400×400 WebP，透明（④ 縮放） |
| CSS 顯示尺寸 | 手機 120～160；桌機 160～200 |
| 容量目標 | 每張 ≤ 30 KB |

## 構圖、安全區與錨點

- 主體置中，外接框佔畫布約 80%，四邊各留 ≥ 8% 透明邊。
- 下緣有接地陰影，陰影最低點距畫布底邊 ≥ 6%，讓 DOM 文字可以緊接在圖下方。
- 兩張並排時大小、視角（略俯視 15～20 度）、受光一致。

## 色票

`--ink-2 #182036`／`--ink-3 #202A44`（票根紙面）、`--line #2B3757`（打孔與壓線）、`--gold #E3AE4A`、`--gold-deep #9C6B1C`（燙金邊、放大鏡框）、`--text-dim #737E98`（鏡片反光，少量）。不用 `--gold-hi` 大面積高光、不用青綠、紅、紫。頁面底色為 `--ink-1 #111727`，請在此底上檢查。

## 要替換的佔位檔

無既有佔位圖（② 第一輪以 DOM 文字呈現空狀態）。交付後由 ② 在空狀態區塊加入本組正式檔。

## 驗收條件

- 熱門遊戲：在 **360、390、1440** 搜尋不存在的關鍵字，截圖確認插圖＋四語說明＋操作按鈕排版正常、不擠出畫面。
- 會員中心：以空資料狀態在 **360、390、1440** 截圖確認。
- 插圖亮度低於 DOM 說明文字，不搶視覺；縮到 120 px 仍看得出票根與放大鏡／存根簿。
- 沒有文字、數字、哭臉、警示符號、紅色。

## 英文提示詞草稿

```
[STYLE LOCK from GPT_TAKEOVER §2]
A calm, low-key empty-state illustration on a fully transparent background, slight top-down
view of 15 degrees, centered, about 80 percent of the canvas, soft contact shadow to the
lower right. <SUBJECT>. Muted overall brightness, gold foil only on edges and frames,
plenty of quiet blank paper surface. No characters, no faces.
```

`<SUBJECT>`：
- 搜尋無結果：`A blank dark paper ticket stub with semicircular notches and a perforated line lies at an angle; in front of it a magnifying glass with an engraved gold foil rim shows only empty paper grain through the lens`
- 尚無紀錄：`An open ticket stub book where every ticket has been torn off, leaving only neat perforated edges and the stub roots, dark paper with gold foil binding edges`

```
[common negative from GPT_TAKEOVER §2], sad face, crying, cartoon mascot, warning sign,
exclamation mark, red color, question mark, error icon, cluttered objects, bright highlights
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1279～IMG1280（2 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 搜尋無結果與會員空紀錄的實際入口、四語說明及按鈕 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監終審核可。120 px 下可分辨兩種物件；撕口屬細節，仍需搭配 DOM 說明。

搜尋以放大鏡覆在空白票根上，紀錄以翻開的存根簿表示。二稿補上撕口與五層殘存票根，於 120 px 墨色底檢視。

ImageGen 逐件生成透明插圖，按可見輪廓置中，保留鏡框、紙邊與陰影。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1279_empty-search.png` | 1024×1024 | 712,919 | 400×400、16,442 |
| `cms_v7_IMG1280_empty-records.png` | 1024×1024 | 472,909 | 400×400、8,960 |

- 原稿位置：`v7/source/images/empty/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGBA，透明邊界在畫布內。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：搜尋無結果與會員空紀錄的實際入口、四語說明及按鈕；未發布。

**ImageGen 採用提示詞**（將下表主體代入 SUBJECT，個別修稿另列）。

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with
hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C).
Intaglio engraving lines and guilloche security patterns like a premium banknote or
theatre ticket. Single key light from the upper left: highlights on top and left edges,
soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

Quiet low-key small product still life in 18-degree slightly top-down view, ink-navy thick cotton paper and subtle gold ONLY along edges and frame. Short lower-right shadow. Soft patina, precise perforations, dark quiet broad shapes. Keep low visual weight, no additional props.
Subject: <SUBJECT>. Square 1024×1024 RGBA single isolated subject, fully transparent background and transparent corners. Entire subject fits comfortably within the canvas with a small clear margin all around. No floor, no letters, no inscriptions, no decorative perimeter, no casting off the frame.
Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow
gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark,
signature, currency symbol, real person, celebrity, photo portrait, real bank or casino
emblem, payment brand, QR code, security seal, certification badge, flat clipart,
cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts
```

- IMG1279 — a SINGLE blank ink-navy theatre ticket with semicircular notches and perforated stub line, tilted on the horizontal axis, a brass-rimmed magnifying glass resting diagonally across it, quiet matte blank fibre visible through the lens
- IMG1280 — an OPEN ticket-stub book with every ticket torn out. Only short orderly rows of perforated TORN STUB ROOTS remain under the binding, much empty backing paper, visibly different from a full notebook
  - 修訂：make the OPEN BOOK visibly side-bound like a ticket ledger. Seen from above at 18 degrees. An obvious spine runs VERTICALLY down its middle. On the left inner cover, show a FAN of 5 short residual narrow paper stubs in layered ink-blue shades. Each stub ends in an unmistakable sawtooth torn edge with a row of empty punched half-holes, as if the broad tickets had been torn away. Light ink-blue rims along the torn stubs so they stand apart from the dark backing at 120px. The right backing leaf is blank. Wide horizontal silhouette, not a case or a wallet. Keep gold very restricted.
