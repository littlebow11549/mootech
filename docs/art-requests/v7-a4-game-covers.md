# A4 遊戲卡封面 12 張（直式 3:4）

- 狀態：**部分退回**（01、03、07、08 題材不採用，以 `_v2` 重繪；其餘 8 張已收件）
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（熱門遊戲版面記憶點「直式票券卡」、鎖定事項「遊戲縮圖是從 v6 複製的佔位圖」）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

`v7/site/hot-games.html` 的直式票券卡（主要）與 `v7/site/index.html` 的熱門遊戲區。卡片是票根造型，hover 時打孔線一側「撕開」露出遊玩按鈕（只動 transform）。**遊戲名稱、廠商、標籤、收藏按鈕都是 DOM**，圖上不寫字。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 卡片外形（缺口、打孔線、圓角）由 CSS 遮罩切出，圖本身是完整長方形；缺口區不放細節 |
| 材質＋光源 | 每張是「鈔票凹版雕刻插畫」：主體以金箔浮雕與雕刻線呈現，底為深墨厚紙；光源左上 |
| 紋樣 | 主體背後可有局部 guilloché 花飾或波浪帶（同 [A2](v7-a2-guilloche-patterns.md) 線法），不鋪滿全圖 |
| 色票 | 墨藍底＋金系主體；12 張以**主體輪廓與構圖**區分，不靠換色區分 |

## 規格

| # | 主題（建議，原創，不含文字） | 原稿 `v7/source/images/games/` | 正式 `v7/site/assets/images/games/` | 替換佔位檔 |
|---|---|---|---|---|
| 01 | ~~已退回~~ **_v2：皇冠與權杖，冠上鑲切面寶石** | IMG1247 `cms_v7_IMG1247_game-cover-01.png` | IMG1235 `cms_v7_IMG1235_game-cover-01.webp` | `v7/site/assets/mock/game-01.webp` |
| 02 | 正面獅頭，鬃毛為放射雕刻線 | IMG1248 `…_game-cover-02.png` | IMG1236 `…_game-cover-02.webp` | `…/mock/game-02.webp` |
| 03 | ~~已退回~~ **_v2：切面鑽石懸浮在雕刻台座上** | IMG1249 `…_game-cover-03.png` | IMG1237 `…_game-cover-03.webp` | `…/mock/game-03.webp` |
| 04 | 滿帆的古帆船破浪 | IMG1250 `…_game-cover-04.png` | IMG1238 `…_game-cover-04.webp` | `…/mock/game-04.webp` |
| 05 | 聖甲蟲托著太陽圓盤，背景金字塔剪影 | IMG1251 `…_game-cover-05.png` | IMG1239 `…_game-cover-05.webp` | `…/mock/game-05.webp` |
| 06 | 半開的寶箱，金幣溢出 | IMG1252 `…_game-cover-06.png` | IMG1240 `…_game-cover-06.webp` | `…/mock/game-06.webp` |
| 07 | ~~已退回~~ **_v2：打開的古典機械懷錶，露出齒輪** | IMG1253 `…_game-cover-07.png` | IMG1241 `…_game-cover-07.webp` | `…/mock/game-07.webp` |
| 08 | ~~已退回~~ **_v2：水晶球置於雕花金色底座** | IMG1254 `…_game-cover-08.png` | IMG1242 `…_game-cover-08.webp` | `…/mock/game-08.webp` |
| 09 | 櫻桃、檸檬、葡萄的水果靜物 | IMG1255 `…_game-cover-09.png` | IMG1243 `…_game-cover-09.webp` | `…/mock/game-09.webp` |
| 10 | 輪盤俯視（格子只有雕紋，沒有數字） | IMG1256 `…_game-cover-10.png` | IMG1244 `…_game-cover-10.webp` | `…/mock/game-10.webp` |
| 11 | 扇開的撲克牌只露花色紋＋一疊籌碼（籌碼無數字） | IMG1257 `…_game-cover-11.png` | IMG1245 `…_game-cover-11.webp` | `…/mock/game-11.webp` |
| 12 | 魚群環繞海星與珊瑚 | IMG1258 `…_game-cover-12.png` | IMG1246 `…_game-cover-12.webp` | `…/mock/game-12.webp` |

（`…` 為 `cms_v7_<編號>`；佔位檔路徑由使用者指定，④ 收件時以 `v7/site/` 實際檔案核對。v6 原佔位圖是 244×500，比例不是 3:4，② 的卡片比例以本單 3:4 為準。）

| 項目 | 值 |
|---|---|
| 原稿 | 1024×1536 PNG，不透明 |
| 正式交付 | 480×640（3:4）WebP，不透明；④ 從原稿取**中央** 1024×1365 再縮放 |
| CSS 顯示尺寸 | 手機兩欄約 156～175 寬；桌機約 180～240 寬（2x 最大 240×320） |
| 容量目標 | 每張 ≤ 45 KB |

原稿上下各約 85 px 會被裁掉，不要放主體。

## 構圖、安全區與錨點

座標以**正式交付 480×640** 表示。

- **主體安全區**：x 58～422、y 40～440（中央 76% 寬、上方 69% 高）。主體重心在 (240, 240) 附近。
- **下方 DOM 區**：y 448～640（下方 30%）會被遊戲名、存根與撕開動作蓋住；只放延伸的背景與紋樣，不放主體的頭、眼、手等重點。
- **缺口區**：CSS 在卡片左右兩側、約 y = 448（70%）處切半圓缺口，半徑約 24 px（正式像素）。以 (0, 448) 與 (480, 448) 為圓心、半徑 40 的範圍內不放細節。
- **邊緣**：四邊 16 px 內會被圓角與遮罩吃掉，不放細節。

## 色票

底：`--ink-0 #0B0F19`、`--ink-1 #111727`、`--ink-2 #182036`、`--ink-3 #202A44`；主體：`--gold #E3AE4A`、`--gold-hi #F5D488`、`--gold-deep #9C6B1C`；雕刻細線可用 `--text-mid #A6B0C6` 作為少量冷色高光。不用青綠（只表示進行中／成功）、紅、紫。

## 驗收條件

- 套回 `v7/site/hot-games.html` 與 `v7/site/index.html`，在 **360、390、1440** 截圖：
  - 12 張並排時能從輪廓區分，沒有兩張構圖或主體重心雷同。
  - 縮到 160 px 寬仍看得出主體與燙金材質，不是一團金色雜訊。
  - 遊戲名（四語，泰文最長）與撕開動作不蓋到主體重點；缺口處沒有被切斷的細節。
  - 收藏、hover 撕開、搜尋無結果等既有互動不受影響（⑥ 功能驗收）。
- 圖上沒有任何文字、數字、遊戲廠商標誌；不仿任何現有商業遊戲的角色或封面。

## 英文提示詞草稿

每張替換 `<SUBJECT>`：

```
[STYLE LOCK from GPT_TAKEOVER §2]
Vertical game cover illustration in the style of a banknote intaglio vignette: <SUBJECT>,
rendered as embossed amber gold foil relief with fine dark engraving lines, on deep ink-navy
cotton paper. A partial guilloche rosette or wave band behind the subject, not covering the
whole background. The subject sits in the upper two thirds and the center of the frame;
the lower third fades into simple dark paper texture with only faint pattern. Key light from
the upper left, contact shadow to the lower right. Keep the top and bottom 85 px and the
outer 30 px free of important details.
```

`<SUBJECT>` 依上表 01～12 的主題翻成英文（例：`a coiled eastern golden dragon with its head toward the upper left`）。

```
[common negative from GPT_TAKEOVER §2], game title, logo lettering, numbers on chips or
roulette, card letters, existing game characters, anime, chibi, photorealistic, colorful
saturated background, full-frame pattern, frame border, ticket notches drawn in the image
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1247～IMG1258（12 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 遊戲列表、首頁、收藏按鈕、卡面撕開與四語長標題 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監終審核可 12 種主題，焦點位於卡片上方。

總監以龍與帆船核可琥珀金與墨藍；12 張按主體輪廓分辨。已從中央裁 1024×1365，檢查 160 px 縮圖。下方三成保留紙面。

ImageGen 分別繪製 12 個透明凹版主體，再在 1024×1536 原稿各自配置裁切安全區、局部交織曲線與墨紙底。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1247_game-cover-01.png` | 1024×1536 | 2,639,581 | 480×640、38,332 |
| `cms_v7_IMG1248_game-cover-02.png` | 1024×1536 | 2,729,931 | 480×640、38,304 |
| `cms_v7_IMG1249_game-cover-03.png` | 1024×1536 | 2,655,366 | 480×640、34,958 |
| `cms_v7_IMG1250_game-cover-04.png` | 1024×1536 | 2,627,715 | 480×640、33,472 |
| `cms_v7_IMG1251_game-cover-05.png` | 1024×1536 | 2,596,983 | 480×640、29,820 |
| `cms_v7_IMG1252_game-cover-06.png` | 1024×1536 | 2,688,696 | 480×640、37,020 |
| `cms_v7_IMG1253_game-cover-07.png` | 1024×1536 | 2,622,440 | 480×640、32,982 |
| `cms_v7_IMG1254_game-cover-08.png` | 1024×1536 | 2,459,544 | 480×640、22,182 |
| `cms_v7_IMG1255_game-cover-09.png` | 1024×1536 | 2,663,135 | 480×640、32,878 |
| `cms_v7_IMG1256_game-cover-10.png` | 1024×1536 | 2,699,626 | 480×640、34,968 |
| `cms_v7_IMG1257_game-cover-11.png` | 1024×1536 | 2,724,557 | 480×640、34,238 |
| `cms_v7_IMG1258_game-cover-12.png` | 1024×1536 | 2,637,838 | 480×640、37,506 |

- 原稿位置：`v7/source/images/games/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGB、不透明，裁切後的主體與文字位置已檢視。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：遊戲列表、首頁、收藏按鈕、卡面撕開與四語長標題；未發布。

**ImageGen 採用提示詞**（將下表主體代入 SUBJECT，個別修稿另列）。

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with
hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C).
Intaglio engraving lines and guilloche security patterns like a premium banknote or
theatre ticket. Single key light from the upper left: highlights on top and left edges,
soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

An ORIGINAL fine-art engraved illustration for a collectible game ticket. Heroic single vignette, strong distinct silhouette, selective antique amber gold areas rising out of ink-blue shadows and etched chiaroscuro. Engraving with visible hatchwork in broad shadow masses. Restrained guilloche detail integrated with the figure, NOT a coin, plaque, circular frame, rectangular tile, or separate jewelry object. A distinctive edition of intaglio illustrations. No background scene, backdrop, border, or frame; composition isolated for printing on dark paper.
Subject: <SUBJECT>. Square 1024×1024 RGBA single isolated subject, fully transparent background and transparent corners. Entire subject fits comfortably within the canvas with a small clear margin all around. No floor, no letters, no inscriptions, no decorative perimeter, no casting off the frame.
Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow
gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark,
signature, currency symbol, real person, celebrity, photo portrait, real bank or casino
emblem, payment brand, QR code, security seal, certification badge, flat clipart,
cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts
```

- IMG1247 — a coiled long East Asian dragon, head turning to UPPER LEFT, sweeping S-shaped body in negative space with long whiskers and antlers
- IMG1248 — a frontal proud lion head, radiating layered engraved mane, a calm face and dark cutouts in the mane
- IMG1249 — a phoenix opening long pointed wings, flame-shaped tail feathers form one sweeping wave band
- IMG1250 — a three-masted old sailing ship with full sails heeling above a cresting engraved ocean wave, asymmetrical broad silhouette
- IMG1251 — a winged scarab beetle lifting a plain sun disk, tiny low contrast silhouettes of pyramids behind it
- IMG1252 — a half-open engraved treasure chest, overflowing with round tokens, dramatic diagonal lid
- IMG1253 — two koi carp circling in opposing directions around a round unfilled opening, distinct heads and tails
- IMG1254 — a single leaping tiger, side profile, airborne stretched long from lower-left to upper-right; conspicuous deep ink stripes
- IMG1255 — a harvest still life of a pair of stemmed cherries, a cut lemon and a bunch of grapes, engraving distinguishes textures
- IMG1256 — top view of an ornate roulette wheel with three-dimensional spindle, pockets with simple etched decoration only. NO digits, no letters around ring, no numerals ever. Silhouette one substantial circular wheel
- IMG1257 — a fan of three playing cards decorated ONLY with large suit pips, no indices or letters, next to a short stack of unnumbered game chips
- IMG1258 — an underwater vignette of a school of small fish swirling around a prominent starfish and sculptural branching coral, asymmetrical rising reef
