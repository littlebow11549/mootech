# A1 首頁主視覺（桌機＋手機）

- 狀態：**製作中**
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
| — | — | — | — | — | — |
