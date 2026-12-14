# A1 首頁主視覺（桌機＋手機）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A1）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)「視覺語言四項」、首頁版面記憶點；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

`v7/site/index.html` 首屏。首頁唯一的大區塊是「主視覺＋獎勵進度」：桌機左側是 DOM 做的「累積彩金」票根，右側是本圖；手機是本圖在上、彩金票根在下。圖上的標題、副標、CTA 全部是 DOM 文字，圖只負責場景。

## 視覺語言四項的對應

| 項目 | 本圖怎麼用 |
|---|---|
| 簽名形狀 | 主體是一疊扇形展開的**票根**（每張都有兩個半圓缺口與打孔線），旁邊數枚**金幣**；票根與金幣是場景裡的實物，不是平面圖示 |
| 材質＋光源 | 票根為深墨色厚紙、邊緣燙金；金幣為有厚度的金箔壓印；光從左上來，上緣與左緣有亮金高光，右下有柔和接地陰影 |
| 紋樣 | 背景深處一個大型 guilloché 玫瑰花飾（低對比金線），票根面上有細微縮線與波浪帶；文字安全區內只留極淡的紙紋 |
| 色票 | 墨藍系為底、琥珀金為唯一強調色；不出現青綠、紅、紫 |

## 規格

| 檔案 | 編號 | 用途 | 原稿像素 | 正式交付像素 | CSS 顯示尺寸 | 格式 | 透明 |
|---|---|---|---|---|---|---|---|
| 原稿 `v7/source/images/hero/cms_v7_IMG1203_hero-desktop.png` | IMG1203 | 桌機構圖原稿 | 1536×1024 | — | — | PNG | 不透明 |
| 原稿 `v7/source/images/hero/cms_v7_IMG1204_hero-mobile.png` | IMG1204 | 手機構圖原稿 | 1024×1536 | — | — | PNG | 不透明 |
| 正式 `v7/site/assets/images/hero/cms_v7_IMG1201_hero-desktop.webp` | IMG1201 | 桌機首屏 | — | 1440×810（16:9，2x） | 最大 720×405 | WebP | 不透明 |
| 正式 `v7/site/assets/images/hero/cms_v7_IMG1202_hero-mobile.webp` | IMG1202 | 手機首屏 | — | 780×975（4:5，2x） | 寬 328～390，等比 | WebP | 不透明 |

- 正式檔由 ④ 從原稿裁切：桌機從 1536×1024 中央裁 1536×864（16:9）再縮到 1440×810；手機從 1024×1536 由上往下取 1024×1280（4:5）再縮到 780×975。**原稿上下各 80px（桌機）／底部 256px（手機）會被裁掉，不要放主體。**
- 載入預算（④ 輸出時目標，不得以糊化換取）：桌機 ≤ 180 KB、手機 ≤ 120 KB。這是首屏圖，② 會設為優先載入。

## 構圖、安全區與錨點

座標以**正式交付像素**表示（左上為原點）。

**桌機 1440×810**
- DOM 文字安全區：**右側 x 864～1440（右 40%）、y 0～810**。此區只能有深墨底與極淡紙紋／guilloché 細線（亮度不超過底色上一階 `--ink-2`），不得有票根、金幣或亮金高光。
- 主體區：x 0～820，主體重心約在 (430, 420)。
- 邊緣 24px 內不放主體細節（圓角與響應式裁切）。

**手機 780×975**
- DOM 文字安全區：**上方 y 0～390（上 40%）、x 0～780**。規則同上。
- 主體區：y 430～935，主體重心約在 (390, 680)。
- 左右各 32px 內不放主體細節。

兩張是同一場景的不同構圖：同一組票根、金幣、花飾，同一光源；手機版不是桌機版的直接裁切。

## 色票

`--ink-0 #0B0F19`（最深處）、`--ink-1 #111727`（底）、`--ink-2 #182036`、`--ink-3 #202A44`（票根紙面）、`--line #2B3757`（紙面壓線）、`--gold #E3AE4A`（燙金主色）、`--gold-hi #F5D488`（左上受光高光）、`--gold-deep #9C6B1C`（金的暗面）。不使用 `--verdigris`、`--alert`。

## 要替換的佔位檔

中央工單鎖定事項：「第一輪的遊戲縮圖與主視覺是從 v6 複製的佔位圖」。v6 對應檔為 `v6/site/assets/mock/hero-1.webp`（1532×335）；v7 內的佔位檔名以 `v7/site/` 實際檔案為準，④ 收件時核對後由 ② 換成 IMG1201／IMG1202。

## 驗收條件

- 套回 `v7/site/index.html`，在 **360、390（手機構圖）與 1440（桌機構圖）** 截圖檢查：
  - DOM 標題、副標、CTA 落在安全區內，四語（zh／en／ko／th，泰文最長）都不壓到票根或金幣。
  - 縮到顯示尺寸仍看得出票根的缺口、打孔線與燙金邊，金幣有厚度，不是平面黃圓。
  - 光源左上、陰影右下，與 DOM 彩金票根的 CSS 陰影方向一致。
  - 沒有任何文字、數字、貨幣符號、logo。
- 與 DOM 彩金票根並排時，主視覺不搶過彩金數字（彩金是首頁唯一放大的資訊）。
- 正式檔容量符合上方預算，記錄壓縮前後容量。

## 英文提示詞草稿

**桌機（1536×1024）**

```
[STYLE LOCK from GPT_TAKEOVER §2]
Wide still-life composition on a deep ink-navy background. In the left half, a fan of five
ornate ticket stubs made of heavy dark cotton paper, each with two semicircular notches and a
perforated tear line, edges hot-stamped in amber gold foil, faces engraved with fine guilloche
wave bands and micro hairlines. Six thick gold coins with engraved rosette faces (no symbols,
no numbers) lie in front of the tickets, two of them standing on edge. Behind them, very large
and very low-contrast, a guilloche rosette medallion in thin gold lines fades into the dark.
Key light from the upper left, warm highlights on top and left edges, soft contact shadows
falling to the lower right. The right 40 percent of the frame is calm empty dark paper with
only faint grain for overlay text. Keep the top and bottom 80 px free of important details.
```

**手機（1024×1536）**

```
[STYLE LOCK from GPT_TAKEOVER §2]
Tall composition, same objects and lighting as the desktop scene: a fan of ornate dark paper
ticket stubs with gold-foil edges, semicircular notches and perforated lines, plus gold coins
with engraved rosette faces, placed in the lower-middle area of the frame. A large low-contrast
guilloche rosette sits behind them. The top 40 percent is calm empty dark ink-navy paper for
overlay text. Keep the bottom 256 px free of important details. Key light from the upper left,
contact shadow to the lower right.
```

**負向（兩張共用）**

```
[common negative from GPT_TAKEOVER §2], casino chips with numbers, playing card letters,
slot machine, dollar sign, euro sign, yen sign, bitcoin symbol, banknote portrait, face,
hands, busy background in the text area, centered symmetrical poster layout
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1203 桌機代表樣，1536×1024 不透明 PNG | `art/v7-a1-hero-20261214` / `e95fd74` | 16:9 中央裁切、720×405 實看、文字區亮度通過 | 手機構圖、四語套頁、獨立 QA | 總監已准延伸手機版 |
| 2026-12-14 | IMG1203 桌機＋IMG1204 手機兩份原稿 | `art/v7-a1-hero-20261214` / `ed2c343` | 兩組裁切、文字安全區、縮圖、試壓預算通過；總監成套審查通過 | 四語實際套頁、正式輸出與⑥獨立驗收 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |


### 2026-12-14 桌機代表樣自檢（指南 §6）

- PASS（像素、透明、命名與路徑）：`v7/source/images/hero/cms_v7_IMG1203_hero-desktop.png`，1536×1024、RGB、不透明，2,229,219 bytes。
- PASS（文字與標誌、人物與認證）：目視原稿與縮圖，只有票根、金幣與花飾。
- PASS（受光、色系）：票根左上緣與金幣上緣受光，接觸陰影落在右下。墨藍紙面與琥珀金箔，背景盲壓花飾低對比。
- PASS（安全區）：上下各裁去 80 px 後，主體仍完整。試輸出的右側 40% 無物件或高光，RGB 加權亮度最大 9.23/255（ink-2 為 31.89/255）。
- PASS（桌機縮圖）：在 720×405 看得出前票兩端缺口、直列打孔、重疊紙邊與金幣厚度。1440×810 WebP 試編碼（quality 82）為 117,258 bytes；試檔只供檢查，正式輸出待收件。
- PASS（變更範圍）：此單只交桌機原稿並更新交接文件。原稿尚待 ④ 登錄，`tools/assets.py check` 已列出未登錄 IMG1203；稀疏 checkout 另列出未取出的既有媒體，未做整庫完整性驗收。
- 待驗（組圖一致、手機縮圖與套頁）：手機構圖待中央確認桌機方向。現行首頁的主視覺 figure 只在桌機顯示，標題與 CTA 在另一區；② 接圖時需核對手機入口與四語安全區。尚待 ⑥ 獨立重驗。
- 需要中央決定：是否採此代表樣延伸 A1 手機構圖。

**ImageGen 採用提示詞**（相對需求單草稿，明訂長票比例與打孔位置，最後依第二稿將票幣群收回主體區）：

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C). Intaglio engraving lines and guilloche security patterns like a premium banknote or theatre ticket. Single key light from the upper left: highlights on top and left edges, soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

Produce one landscape 1536×1024 opaque 3:2 photographic still life, an art-directed macro product photograph of a bespoke paper edition. Camera in elevated three-quarter view. The entire still life is composed INSIDE the LEFT 54% of the canvas, with its visual center at 30% horizontally and 52% vertically. The right 40% must be absolutely calm nearly black midnight-navy matte paper, only barely perceptible grain, no props, no ornaments, no highlights. Keep upper and lower 80px free of important details. Keep generous clearance around the ENTIRE group: all props inside x=80..830 and y=180..845 on the 1536×1024 canvas. Leave dark open paper below the coins. On the left, a fan of FIVE classic WIDE LANDSCAPE admission ticket stubs, each approximately 2.6 times wider than tall, with a narrow detachable coupon at the RIGHT END. They are clearly oblong paper tickets, lightly fanned across the table, not upright tall cards. Each ticket has two obvious opposed semicircular die-cut notches in its long edges, one on top and one on bottom, both aligned at 76% of ticket width, connected by a vertical line of actual punched holes. Five distinct overlapping silhouettes. Fine linked engine-turned wave bands follow the silhouettes and visibly dip into the notches. Frontmost face has an abstract engine-turned oval mandorla composed of pure interwoven guilloche loops, not a botanical flower; leave a quiet clear area separating the mandorla from the stub. The pale champagne gilded deckle edge catches raking light. SIX thick amber-gold tokens with milled sides and engraved rosette faces in the foreground, including two leaning upright, quiet rich gold and realistic contact shadows. Behind, an oversized ghost impression of a guilloche rosette blind-stamped into the background, very low contrast, restricted to the left side. Absolutely no extraneous props. Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark, signature, currency symbol, real person, celebrity, photo portrait, real bank or casino emblem, payment brand, QR code, security seal, certification badge, flat clipart, cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts, casino chips with numbers, playing card letters, slot machine, dollar sign, euro sign, yen sign, bitcoin symbol, banknote portrait, face, hands, busy background in the text area, centered symmetrical poster layout.
Composition correction to the attached sample: pull the camera BACK noticeably, reduce the physical footprint of this entire ticket-and-coin group by about one fifth, maintaining its center at x=450px, y=520px. The right edge of the nearest ticket must land at x=800px, just beyond the midpoint of the 1536px canvas, so there is a broad strip of quiet paper even BEFORE the right-side type area. Leave the right 45% uninterrupted dark paper, below #182036 brightness. Retain the aligned perforation, the crisp indented foil edge, and the same set of six rosette tokens. Native 1536×1024 landscape output.
```


### 2026-12-14 A1 成套交付

- 用途：首頁首屏「近期最高派彩」旁的場景。總監核可桌機代表樣，依同組物件重構手機版；終審實看 328／390 px 與桌機 720×405，同意交 ④。
- PASS（規格、路徑與透明）：手機原稿 `v7/source/images/hero/cms_v7_IMG1204_hero-mobile.png` 為 1024×1536、RGB 不透明，1,834,547 bytes。桌機原稿見上列 IMG1203。兩份均為原生 ImageGen PNG。
- PASS（內容與系列）：票面無字、數字或商標；無人物、認證或貨幣符號。相同五張票與六枚金幣、墨紙、琥珀金色系、左上受光及右下陰影。
- PASS（裁切、安全區與縮圖）：手機從原稿頂部取 1024×1280，票幣與陰影完整。780×975 WebP 試檔上方 40% 的最大 RGB 加權亮度為 10.80/255，低於 ink-2 的 31.89/255。328／360／390 px 均可辨認票根、金幣側壁；328 px 的最細打孔偏弱，④ 正式壓縮後再查。
- PASS（容量與工作範圍）：桌機 1440×810 試檔 117,258 bytes，手機 780×975 試檔 62,446 bytes（均 quality 82）。此次提交原稿與交接文件。
- 未驗證：目前首頁 figure 在手機隱藏，桌機圖採 object-cover 與 70% 水平錨點，標題與 CTA 在相鄰派彩卡。待②套入兩種構圖，⑥再於 360／390／1440 重驗四語；未發布。
- 需要中央決定：無。④ 可收件、編碼及登錄。

**手機 ImageGen 最終修訂提示詞**（以桌機為參考轉為直式，先調整底部裁切，再將背景花飾移出票面上方文字區）：

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C). Intaglio engraving lines and guilloche security patterns like a premium banknote or theatre ticket. Single key light from the upper left: highlights on top and left edges, soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

Keep this composition, the tickets and coins EXACTLY here. One correction: fully eliminate the large embossed background rosette from the background above the ticket stack. Move that faint decorative paper embossing to the LOWER LEFT side of the pile, behind the upright coins at y=900..1000, peeking out beside the stack. The entire upper 38% of the 1024×1536 canvas must be perfectly calm nearly black matte ink paper #090d18 with very low amplitude paper grain and ZERO raised grooves or pattern. Nothing in this zone can be lighter than #182036. Maintain the portrait format, original bottom clearance, rich guilloche on ticket faces, five long tickets, two upright and four flat coins and the upper-left lighting on the objects. Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark, signature, currency symbol, real person, celebrity, photo portrait, real bank or casino emblem, payment brand, QR code, security seal, certification badge, flat clipart, cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts, casino chips with numbers, playing card letters, slot machine, dollar sign, euro sign, yen sign, bitcoin symbol, banknote portrait, face, hands, busy background in the text area, centered symmetrical poster layout.
```
