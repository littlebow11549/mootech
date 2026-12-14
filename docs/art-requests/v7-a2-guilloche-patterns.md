# A2 guilloché 紋樣組（玫瑰花飾、波浪帶、細微縮線）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)「視覺語言四項：紋樣」；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

| 紋樣 | 出現位置 |
|---|---|
| 玫瑰花飾 rosette | 首頁「累積彩金」票根背後；會員中心 VIP guilloché 錶盤（conic 進度環內圈） |
| 波浪帶 wave band | 票根卡片、CTA 橫幅、儲值確認單的邊緣飾帶（水平重複） |
| 細微縮線 microline | 票根存根區的極淡底紋（雙向平鋪） |

**本組會被 CSS 當成單色遮罩使用**（`mask-image`）：圖只提供形狀，顏色由 CSS 以 token（例如 `--gold`，換成 skin「翡翠」時自動變綠）填色、以透明度控制濃淡。所以必須是**單色線稿＋透明底**：不得有漸層、陰影、光暈、多色或填色塊。正文、表格、數字下方不鋪紋樣（中央工單規定），彩金數字背後由 CSS 降低透明度並留中心空洞。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 波浪帶沿著票根邊緣與打孔線走，強化票根輪廓 |
| 材質＋光源 | 紋樣本身是平面線稿；燙金的受光由 CSS 與其他美術負責，本組不畫明暗 |
| 紋樣 | 本組就是全站唯一的 guilloché 來源，其他需求單畫的紋樣要與本組同一種線法（連續、等寬、交織的擺線） |
| 色票 | 線稿一律純白 `#FFFFFF`＋alpha；實際顏色由 CSS 套 `--gold #E3AE4A`／`--gold-hi #F5D488`／`--line #2B3757` |

## 規格

| 檔案 | 編號 | 原稿 | 正式交付 | CSS 顯示尺寸 | 平鋪 |
|---|---|---|---|---|---|
| 原稿 `v7/source/images/pattern/cms_v7_IMG1208_guilloche-rosette.svg` | IMG1208 | SVG，viewBox `0 0 1024 1024` | — | — | 否 |
| 原稿 `v7/source/images/pattern/cms_v7_IMG1209_guilloche-wave-band.svg` | IMG1209 | SVG，viewBox `0 0 512 64` | — | — | 水平 |
| 原稿 `v7/source/images/pattern/cms_v7_IMG1210_guilloche-microline.svg` | IMG1210 | SVG，viewBox `0 0 256 256` | — | — | 水平＋垂直 |
| 正式 `v7/site/assets/images/pattern/cms_v7_IMG1205_guilloche-rosette.svg` | IMG1205 | — | 同上 viewBox，④ 清理後輸出 | 200～420 正方 | 否 |
| 正式 `v7/site/assets/images/pattern/cms_v7_IMG1206_guilloche-wave-band.svg` | IMG1206 | — | 同上 | 高 16～32，寬度重複 | 水平 |
| 正式 `v7/site/assets/images/pattern/cms_v7_IMG1207_guilloche-microline.svg` | IMG1207 | — | 同上 | 128～256 一格 | 水平＋垂直 |

- 格式首選 **SVG 向量**（只用 `<path>`／`<circle>`、`stroke="#FFFFFF"`、`fill="none"`，不嵌點陣圖、不用 `<text>`、`filter`、漸層）。
- 若只能產出點陣：交 1024×1024（rosette）／1024×128（wave band）／1024×1024（microline）**透明 PNG 白線**當原稿，副檔名改 `.png`、編號不變；④ 決定向量化或改用 PNG 正式檔，並在交付紀錄寫明。
- 正式檔容量目標：每個 SVG ≤ 40 KB（路徑過多就減少重複圈數，不降低線條平滑度）。

## 構圖、安全區與錨點

**玫瑰花飾（1024×1024）**
- 圓心 (512, 512)，最外圈半徑 ≤ 500。
- **中心空洞半徑 160**（約 31%）：此圓內不得有線，留給 DOM 的彩金數字與 VIP 等級文字。
- 由 24～48 條交織擺線構成，外緣可有一圈細波浪；線寬 3～4 單位（顯示 320 CSS px 時約 1 px）。

**波浪帶（512×64）**
- 6～10 條平行交織的正弦／擺線，垂直方向置中，上下各留 6 單位空白。
- **左右無縫**：每條線在 x=0 與 x=512 的 y 值與斜率相同，連續平鋪不得出現接縫。
- 線寬 1.5～2.5 單位（顯示高 24 CSS px 時約 1 px）。

**細微縮線（256×256）**
- 極細的波狀平行線與交叉擺線網，類似鈔票底紋；**四邊無縫**。
- 不含任何文字或字母（真鈔的「微縮文字」在本案改為純線條）。
- 線寬 1～1.5 單位；整體看起來要比波浪帶淡、密。

## 色票

原檔只用 `#FFFFFF`＋透明。CSS 套色預期：`--gold #E3AE4A`（主要）、`--gold-hi #F5D488`（錶盤進度段）、`--line #2B3757`（存根底紋）。

## 要替換的佔位檔

無既有佔位圖。② 在交付前可用 CSS `repeating-radial-gradient` 之類的暫代紋理；交付後改為 `mask-image` 引用本組正式檔。

## 驗收條件

- 套回 `v7/site/index.html`（彩金票根、CTA 邊緣）與 `v7/site/account.html`（VIP 錶盤），在 **360、390、1440** 截圖：
  - 線條在顯示尺寸下清晰，沒有糊成色塊或出現摩爾紋閃爍。
  - 波浪帶平鋪無接縫；微縮線四向平鋪無接縫（④ 以 3×3 拼貼檢查）。
  - 彩金數字與 VIP 等級文字落在玫瑰花飾中心空洞內，沒有線條穿過數字。
  - 切換 skin「翡翠」時，紋樣顏色跟著變（證明是單色遮罩而非烘焙金色）。
- SVG 內沒有 `<text>`、`<image>`、`filter`、漸層、非白色線條。

## 英文提示詞草稿

點陣生成時使用（向量工具可只參考描述）：

```
Monochrome white line art on a fully transparent background, no shading, no fill, no
gradient. Banknote guilloche security engraving drawn with continuous, even-width
interlaced spirograph curves.
(1) Rosette: a circular guilloche rosette medallion, 24 to 48 interlaced epitrochoid loops,
    perfectly centered, with an empty clean circle in the middle (31 percent of the diameter).
(2) Wave band: a horizontal band of 8 interlaced sine waves, seamless left-to-right tile,
    centered vertically with small empty margins top and bottom.
(3) Microline: a fine seamless square tile of thin wavy parallel hairlines crossed by
    delicate cycloid lattice, like the underprint of a banknote, seamless on all four sides.
```

```
[common negative from GPT_TAKEOVER §2], color, gold color, shading, 3D, emboss, shadow,
glow, thick strokes, broken lines, uneven line width, micro text, tiny letters, numbers,
portrait, frame corners, background fill, checkerboard
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1208～IMG1210（3 份） | `art/v7-a2-a8-20261214` / `fc886d2` | 尺寸、縮圖與交付檢查見下 | 實際 CSS 換膚、彩金與 VIP 文字落點 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監核可白線玫瑰、波浪帶及微縮線。已核對中心半徑 160 的空洞、外半徑上限 500、波浪帶三連續單元與微縮線 3×3 拼接。

使用參數化 Bézier 曲線繪製。36 條旋轉路徑形成玫瑰，8 條週期曲線形成波浪帶，兩族週期曲線形成微縮線。僅白色 path 描邊，均為透明底；免生圖提示詞。

| 原稿 | viewBox | 容量（bytes） |
|---|---|---:|
| `cms_v7_IMG1208_guilloche-rosette.svg` | 0 0 1024 1024 | 7,610 |
| `cms_v7_IMG1209_guilloche-wave-band.svg` | 0 0 512 64 | 10,449 |
| `cms_v7_IMG1210_guilloche-microline.svg` | 0 0 256 256 | 34,607 |

- 原稿位置：`v7/source/images/pattern/`。已核對檔名、數量、尺寸與透明需求。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：實際 CSS 換膚、彩金與 VIP 文字落點；未發布。
