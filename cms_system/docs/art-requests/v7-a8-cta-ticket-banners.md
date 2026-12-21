# A8 CTA 票根橫幅底圖 2 張（最新優惠、立即儲值）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（v6 保留項「雙 CTA 橫幅（最新優惠／立即儲值）」、簽名形狀「票根」）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

`v7/site/index.html` 的雙 CTA 橫幅：桌機兩張並排，手機上下堆疊。每張是一張橫向票根：左側「主券」放 DOM 標題與副標，右側「存根」放 DOM 按鈕（「查看優惠」「立即儲值」，四語）。圖只負責票面與主題物件，不寫字。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 整張就是票根：上下緣各一個半圓缺口，兩缺口之間是一排打孔，把主券與存根分開；「立即儲值」的主題物件是**金幣**（金幣是儲值專屬形狀） |
| 材質＋光源 | 深墨厚紙＋燙金邊框；主題物件為燙金浮雕；光源左上，接地陰影右下 |
| 紋樣 | 存根區中央一個低對比 guilloché 玫瑰花飾；主券邊緣一道波浪帶（同 [A2](v7-a2-guilloche-patterns.md) 線法）；文字區不鋪紋樣 |
| 色票 | 墨藍＋金；兩張以主題物件區分，不以換色區分 |

## 規格

| 橫幅 | 主題物件（在插圖區） | 原稿 `v7/source/images/banner/` | 正式 `v7/site/assets/images/banner/` |
|---|---|---|---|
| 最新優惠 | 繫金緞帶的禮盒＋三張扇開的小優惠券（券面空白） | IMG1283 `cms_v7_IMG1283_cta-promo.png` | IMG1281 `cms_v7_IMG1281_cta-promo.webp` |
| 立即儲值 | 一疊斜放的厚金幣（5～7 枚）＋一枚立起的金幣，幣面只有雕刻玫瑰紋 | IMG1284 `cms_v7_IMG1284_cta-deposit.png` | IMG1282 `cms_v7_IMG1282_cta-deposit.webp` |

| 項目 | 值 |
|---|---|
| 原稿 | 1536×1024 PNG，不透明，**畫完整長方形票面，不要畫缺口與打孔** |
| 裁切 | ④ 從原稿中央取 1536×576（8:3），縮到 1200×450；原稿上下各 224 px 會被裁掉 |
| 正式交付 | 1200×450 WebP，**透明**：④ 依下方幾何切出缺口與打孔孔洞 |
| CSS 顯示尺寸 | 桌機每張約 480～600 寬（2x 最大 600×225）；手機全寬 328～390，等比（高約 123～146） |
| 容量目標 | 每張 ≤ 70 KB |

## 缺口與打孔幾何（與 CSS 對齊的契約）

以**正式交付 1200×450** 的像素表示，並附比例；② 的 CSS 一律用比例（例如容器查詢單位 `cqw` 或以寬度計算），不要寫死 px，才能在 328～600 寬度下都對齊。

| 元素 | 正式像素 | 比例 | CSS 600 寬時 |
|---|---|---|---|
| 打孔線（主券／存根分界） | x = 870 | 72.5% 寬 | x = 435 px |
| 上缺口圓心 | (870, 0) | (72.5%, 0%) | (435, 0) |
| 下缺口圓心 | (870, 450) | (72.5%, 100%) | (435, 225) |
| 缺口半徑 | r = 24 | 2% 寬 | 12 px |
| 打孔孔洞 | 圓心 x = 870，y = 45 + 18k（k = 0～20，共 21 個），半徑 4 | 孔距 1.5% 寬、半徑 0.33% 寬 | 孔距 9 px、半徑 2 px |
| 外框圓角 | 由 CSS `border-radius` 處理，圖檔四角保持直角 | — | 依 ① token |

- 缺口與孔洞在正式檔是**透明**的；② 若另用 CSS mask 做 hover／撕開效果，必須用同一組數值。
- 缺口邊緣的燙金描邊由 ④ 依此幾何補畫（與 GPT 的金框同色、同線寬），確保金框沿缺口彎曲，不是被切斷。

## 構圖、安全區與錨點（正式像素）

| 區域 | 範圍 | 規則 |
|---|---|---|
| 主券文字安全區 | x 40～540、y 48～402 | DOM 標題與副標。只有紙紋，不放物件、不鋪紋樣、不放亮金 |
| 插圖區 | x 560～840、y 30～420 | 主題物件；重心約 (700, 240) |
| 打孔禁區 | x 840～900（整個高度） | 不放細節；缺口圓心半徑 48 內完全淨空 |
| 存根按鈕區 | x 900～1170、y 150～300 | DOM 按鈕，中心 (1035, 225)。只有低對比玫瑰花飾（圓心同按鈕中心、半徑 ≤ 140），不放物件 |
| 燙金外框 | 內縮 16 px 的細金框線 | 在 x 820～920 的上下兩段**留空**，由 ④ 依缺口補畫 |

原稿座標換算：原稿 x ＝ 正式 x × 1.28；原稿 y ＝ 正式 y × 1.28 ＋ 224。

## 色票

`--ink-1 #111727`／`--ink-2 #182036`／`--ink-3 #202A44`（票面）、`--line #2B3757`（存根區壓線）、`--gold #E3AE4A`、`--gold-hi #F5D488`、`--gold-deep #9C6B1C`（燙金框與物件）。DOM 文字為 `--text #EEF1F7`，按鈕為金底 `--on-gold #1B1204` 字；文字安全區的底亮度不得高於 `--ink-3`，確保對比。不用青綠、紅、紫。

## 要替換的佔位檔

無既有佔位圖（v6 的雙 CTA 為 CSS 繪製；v7 第一輪由 ② 以 CSS 暫代）。交付後由 ② 把橫幅底圖換成本組正式檔。

## 驗收條件

- 套回 `v7/site/index.html`，在 **360、390、1440** 截圖：
  - 缺口與打孔孔洞與 CSS 遮罩／按鈕位置對齊（④ 疊上幾何參考線截圖比對，誤差 ≤ 1 CSS px）。
  - 金框沿缺口彎曲，沒有被硬切斷的線段。
  - 四語標題（泰文最長）留在主券文字安全區內；按鈕在存根區置中，不壓到打孔線。
  - 手機 328 寬時主題物件仍看得出是禮盒／金幣，不是一團金色。
- 沒有文字、數字、% 符號、貨幣符號；優惠券券面空白。

## 英文提示詞草稿

```
[STYLE LOCK from GPT_TAKEOVER §2]
A wide horizontal ticket face (draw a full rectangle, no notches, no perforation) made of
deep ink-navy heavy cotton paper with a thin gold foil border inset from the edges, the
border left open near the 72 percent mark on the top and bottom edges. Left 45 percent:
calm empty paper with faint grain for overlay text, plus one thin guilloche wave band along
the left edge only. Center-right area around 58 percent of the width: <SUBJECT> in embossed
gold foil. Right 27 percent (the stub): plain paper with one faint low-contrast guilloche
rosette centered vertically. Everything important stays inside the middle horizontal band;
the top and bottom 224 px will be cropped. Light from the upper left, contact shadow to the
lower right.
```

`<SUBJECT>`：
- 最新優惠：`a gift box tied with a gold ribbon bow and three small blank coupon tickets fanned beside it`
- 立即儲值：`a tilted stack of six thick gold coins and one coin standing on its edge, coin faces engraved with a rosette pattern, no symbols`

```
[common negative from GPT_TAKEOVER §2], notches, holes, perforation, torn edge, percent sign,
price tag numbers, sale text, currency symbols on coins, confetti, fireworks, busy text area,
objects in the stub area
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1283～IMG1284（2 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 正式缺口補金邊、CSS 與孔位對齊、四語標題與按鈕 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監終審核可。328 px 可區分禮盒與硬幣，④ 正式輸出仍須補缺口金邊。

禮盒與儲值幣採同一張票面的座標。中央裁出 1536×576 後按 1200×450 幾何試切上下缺口及 21 個打孔；在 328 px 檢視物件與按鈕空間。

ImageGen 各繪禮盒與金幣；原稿以精確座標合成墨紙、靠左波帶、存根玫瑰與有預留斷口的金框。原稿不透明，孔洞留給正式輸出。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1283_cta-promo.png` | 1536×1024 | 2,327,869 | 1200×450、25,858 |
| `cms_v7_IMG1284_cta-deposit.png` | 1536×1024 | 2,324,893 | 1200×450、24,128 |

- 原稿位置：`v7/source/images/banner/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGB、不透明，裁切後的主體與文字位置已檢視。 文字區 sRGB 加權亮度最大值為 39.97／39.97（ink-3 約 41.8）。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：正式缺口補金邊、CSS 與孔位對齊、四語標題與按鈕；未發布。

**ImageGen 採用提示詞**（將下表主體代入 SUBJECT，個別修稿另列）。

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with
hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C).
Intaglio engraving lines and guilloche security patterns like a premium banknote or
theatre ticket. Single key light from the upper left: highlights on top and left edges,
soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

One tight sculptural still life designed for the small illustration zone of a banknote-style theatre ticket. Three quarter camera, editorial product photography. Restrained amber foil, finely etched material, dark shadows and carefully modelled relief. Transparent surrounding area, short lower right shadow, no ticket banner or background.
Subject: <SUBJECT>. Square 1024×1024 RGBA single isolated subject, fully transparent background and transparent corners. Entire subject fits comfortably within the canvas with a small clear margin all around. No floor, no letters, no inscriptions, no decorative perimeter, no casting off the frame.
Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow
gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark,
signature, currency symbol, real person, celebrity, photo portrait, real bank or casino
emblem, payment brand, QR code, security seal, certification badge, flat clipart,
cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts
```

- IMG1283 — one ink-navy gift box wrapped in amber-gold ribbon with a satin bow, and three small fanned blank coupon tickets beside the gift. Compact, nearly square silhouette. No writing or signs
- IMG1284 — a leaning stack of six thick gold coins with finely milled edges and one upright coin engraved with a simple geometric guilloche rosette, no denomination or other marks
