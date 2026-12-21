# A3 首頁快捷圖示 8 個（燙金雕刻）

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（v6 保留項「首屏下的圖示快捷列」、視覺語言四項）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)
- 建議與 [A6 儲值方式圖示](v7-a6-payment-icons.md) 同一對話製作，線寬、受光、材質一致。

## 用途與出現頁面

`v7/site/index.html` 主視覺下方的快捷列，8 個入口：熱門、電子、真人、體育、捕魚、小遊戲、優惠、活動。每個圖示下方是 DOM 文字標籤（四語），圖上不寫字。快捷列在首頁刻意做成「小」區塊，所以圖示要在小尺寸下一眼可辨。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 圖示本身**不加圓形底座**（圓形金幣只保留給「儲值」主行動）；外框由 DOM 的票根小卡負責 |
| 材質＋光源 | 主體是有厚度的**燙金浮雕**：亮金受光面、暗金側面、主體內部用深墨色雕刻線表現細節；光源左上，右下有 2～3 px（192 版）的短接地陰影，陰影保持在畫布內 |
| 紋樣 | 主體表面可有極細的 guilloché 線刻（同 [A2](v7-a2-guilloche-patterns.md) 線法），縮到 48 px 看不出來也不影響辨識 |
| 色票 | 只用金系＋墨色雕刻線；不用青綠、紅、紫 |

## 規格

**每個圖示 1 張原稿＋2 張正式檔。** 原稿 1024×1024 透明 PNG；④ 縮成 96×96 與 192×192 透明 WebP。

| 入口 | 圖示主體（建議，不含任何文字） | 原稿 | 正式 96×96 | 正式 192×192 |
|---|---|---|---|---|
| 熱門 hot | 雕刻火焰，三層火舌 | IMG1227 `cms_v7_IMG1227_icon-hot.png` | IMG1211 `cms_v7_IMG1211_icon-hot-96.webp` | IMG1212 `cms_v7_IMG1212_icon-hot-192.webp` |
| 電子 slots | 三個並排的轉輪滾筒（滾筒上是櫻桃、鈴鐺、星形，不用數字 7） | IMG1228 `cms_v7_IMG1228_icon-slots.png` | IMG1213 `…_icon-slots-96.webp` | IMG1214 `…_icon-slots-192.webp` |
| 真人 live | 兩張扇開的撲克牌，只有花色紋（黑桃、紅心形狀），**沒有 A／K 等字母** | IMG1229 `cms_v7_IMG1229_icon-live.png` | IMG1215 `…_icon-live-96.webp` | IMG1216 `…_icon-live-192.webp` |
| 體育 sports | 足球，五邊形面以雕刻線區分 | IMG1230 `cms_v7_IMG1230_icon-sports.png` | IMG1217 `…_icon-sports-96.webp` | IMG1218 `…_icon-sports-192.webp` |
| 捕魚 fishing | 一條游動的魚＋三叉戟 | IMG1231 `cms_v7_IMG1231_icon-fishing.png` | IMG1219 `…_icon-fishing-96.webp` | IMG1220 `…_icon-fishing-192.webp` |
| 小遊戲 mini | 兩顆骰子（點數用圓點，不是數字） | IMG1232 `cms_v7_IMG1232_icon-mini.png` | IMG1221 `…_icon-mini-96.webp` | IMG1222 `…_icon-mini-192.webp` |
| 優惠 promo | 繫緞帶的禮盒 | IMG1233 `cms_v7_IMG1233_icon-promo.png` | IMG1223 `…_icon-promo-96.webp` | IMG1224 `…_icon-promo-192.webp` |
| 活動 event | 帶兩條飄帶的星形勳章 | IMG1234 `cms_v7_IMG1234_icon-event.png` | IMG1225 `…_icon-event-96.webp` | IMG1226 `…_icon-event-192.webp` |

（表中 `…` 為 `cms_v7_<編號>`，完整檔名依同一規則。）

- 路徑：原稿 `v7/source/images/icons/`；正式 `v7/site/assets/images/icons/`。
- CSS 顯示尺寸：手機 40～48 px（用 96 版，2x）；桌機 56～64 px（用 192 版）。
- 透明：**是**，真 alpha，邊緣無白邊。
- 容量目標：96 版每張 ≤ 6 KB、192 版每張 ≤ 16 KB。

## 構圖、安全區與錨點

- 主體置中，外接框佔畫布 **76%～84%**（原稿約 780～860 px），四邊各留 ≥ 8% 透明邊，接地陰影也在此範圍內。
- 8 個圖示的視覺重量要一致：圓形主體（足球）約 78%，橫向主體（魚）寬約 84%。④ 會把 8 張並排檢查。
- 錨點：畫布中心＝圖示中心；DOM 以 `object-fit: contain` 置中顯示。

## 色票

`--gold #E3AE4A`（主體受光面）、`--gold-hi #F5D488`（左上高光）、`--gold-deep #9C6B1C`（側面與暗面）、`--ink-0 #0B0F19`／`--ink-2 #182036`（雕刻線與凹槽）。背景透明。DOM 小卡底色為 `--ink-2 #182036`，請在這個底色上檢查對比。

## 要替換的佔位檔

無既有佔位圖（快捷列第一輪由 ② 以 DOM 與暫代圖示呈現，實際檔名以 `v7/site/` 為準）。交付後由 ② 改引用本組正式檔。

## 驗收條件

- 套回 `v7/site/index.html` 快捷列，在 **360、390、1440** 截圖：
  - 48 px 下 8 個入口都能不看文字就分辨（尤其「真人」「小遊戲」「優惠」不互相混淆）。
  - 燙金有厚度與左上受光，不是平面黃色剪影；8 個受光方向一致。
  - 在 `--ink-2` 小卡上邊緣乾淨，無白邊、無方形底。
  - 四語標籤（泰文最長）在圖示下方不被擠壓。
- 圖上沒有字母、數字、品牌、真實運動聯盟或遊戲廠商標誌。
- skin「翡翠」時圖示仍為金色：本輪接受，見索引「待中央決定」。

## 英文提示詞草稿

每個圖示一張，替換 `<SUBJECT>`：

```
[STYLE LOCK from GPT_TAKEOVER §2]
A single game category icon on a fully transparent background: <SUBJECT>, sculpted as a thick
embossed amber gold foil relief with dark ink engraving lines carving the inner details,
subtle guilloche hairlines on the surface. Bevelled edges catch light from the upper left,
darker gold on the lower right sides, a short soft contact shadow to the lower right inside the
canvas. Centered, occupying about 80 percent of the canvas, readable at 48 pixels.
No base plate, no coin, no circle background.
```

`<SUBJECT>` 依序：`a three-tongue flame`／`three side-by-side slot reel drums showing a cherry, a bell and a star`／`two fanned playing cards showing only a spade and a heart pip, no letters`／`a classic soccer ball`／`a swimming fish with a trident`／`a pair of dice with round pips`／`a gift box tied with a ribbon bow`／`a star medal with two ribbon tails`。

```
[common negative from GPT_TAKEOVER §2], coin base, round badge background, square tile,
number seven, letters A K Q J, sports league logo, flat icon, outline-only icon, emoji style,
multiple objects, cropped edges, white halo
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1227～IMG1234（8 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 首頁 360／390／1440 四語標籤與按鈕 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監終審核可 8 種入口剪影。

火焰與銀行立面定調金屬浮雕厚度。以深墨底並排檢視 8 種輪廓，48 px 可辨識。

ImageGen 逐件生成透明主體，依可見輪廓留邊，ImageMagick 以原始比例縮放、定位到 1024×1024。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1227_icon-hot.png` | 1024×1024 | 871,919 | 96×96、3,010 ／ 192×192、7,632 |
| `cms_v7_IMG1228_icon-slots.png` | 1024×1024 | 1,064,665 | 96×96、2,586 ／ 192×192、6,956 |
| `cms_v7_IMG1229_icon-live.png` | 1024×1024 | 1,383,644 | 96×96、3,368 ／ 192×192、9,348 |
| `cms_v7_IMG1230_icon-sports.png` | 1024×1024 | 1,426,238 | 96×96、3,210 ／ 192×192、9,240 |
| `cms_v7_IMG1231_icon-fishing.png` | 1024×1024 | 843,961 | 96×96、3,826 ／ 192×192、10,100 |
| `cms_v7_IMG1232_icon-mini.png` | 1024×1024 | 1,280,186 | 96×96、3,090 ／ 192×192、8,582 |
| `cms_v7_IMG1233_icon-promo.png` | 1024×1024 | 1,396,265 | 96×96、3,416 ／ 192×192、9,506 |
| `cms_v7_IMG1234_icon-event.png` | 1024×1024 | 784,236 | 96×96、2,716 ／ 192×192、6,424 |

- 原稿位置：`v7/source/images/icons/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGBA，透明邊界在畫布內。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：首頁 360／390／1440 四語標籤與按鈕；未發布。

**ImageGen 採用提示詞**（將下表主體代入 SUBJECT，個別修稿另列）。

```text
Midnight banknote style. Deep ink-navy heavy cotton paper (#0B0F19 to #202A44) with
hot-stamped amber gold foil (#E3AE4A, highlights #F5D488, shadows #9C6B1C).
Intaglio engraving lines and guilloche security patterns like a premium banknote or
theatre ticket. Single key light from the upper left: highlights on top and left edges,
soft contact shadow to the lower right. Matte paper grain, crisp foil edges, print craftsmanship.

A single thick hot-stamped pictorial relief cut out in amber gold with deep ink engraving channels. Chunky primary shape and clean negative spaces read like a premium cast miniature at 40px. Restrained fine foil hairlines, strong upper-left bevel, lower right dark bronze bevel. No base plate, frame or square tile.
Subject: <SUBJECT>. Square 1024×1024 RGBA single isolated subject, fully transparent background and transparent corners. Entire subject fits comfortably within the canvas with a small clear margin all around. No floor, no letters, no inscriptions, no decorative perimeter, no casting off the frame.
Negative: neon, glow, bloom, lens flare, glassmorphism, frosted glass, purple gradient, rainbow
gradient, cyberpunk HUD, text, letters, numbers, typography, logo, brand mark, watermark,
signature, currency symbol, real person, celebrity, photo portrait, real bank or casino
emblem, payment brand, QR code, security seal, certification badge, flat clipart,
cartoon sticker, chrome plastic, lowres, blurry, jpeg artifacts
```

- IMG1227 — a carved three-tongued flame. Three boldly tapering lobes above a single broad base, one open navy cutout
- IMG1228 — three slot reel drums side by side, wide ivory-gold strips with exactly one carved cherry, bell, and star respectively. No 7, no UI, no cabinet
- IMG1229 — two fanned playing cards, one bears one oversized spade pip and the other one heart pip, no ranks or corner indices
- IMG1230 — a classic soccer ball with deeply engraved dark pentagonal inlays
- IMG1231 — a single swimming fish with a curved tail in front of one ornamental three-tined fishing fork, both fit in a cohesive diagonal silhouette
- IMG1232 — a pair of chunky dice viewed at an angle, with only simple circular pips on three visible faces
- IMG1233 — a single cubic gift box tied with a large folded ribbon bow
- IMG1234 — a bold five-point award star with exactly two broad ribbon tails hanging below it
