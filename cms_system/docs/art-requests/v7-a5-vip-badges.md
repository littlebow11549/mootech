# A5 VIP 等級徽章 5 階

- 狀態：**已交付**
- 負責：GPT（2026-12-14，A2～A8）
- 依據：[v7 中央工單](../modules/v7-redesign/README.md)（M6 會員中心、版面記憶點「VIP 進度是一個 guilloché 錶盤」）；交付規則見 [GPT 接手指南](../GPT_TAKEOVER.md)

## 用途與出現頁面

`v7/site/account.html`：VIP guilloché 錶盤中央顯示目前等級徽章；等級說明列表每列左側顯示該階徽章。等級名稱（例如「第 3 階」或後台給的名稱）、所需條件、百分比都是 DOM 文字，圖上不寫字、不寫羅馬數字。

**必須以輪廓繁複度與材質區分等級，不能只換色。** 色盲使用者把 5 張轉成灰階後仍要能排出順序。

## 視覺語言四項的對應

| 項目 | 本組怎麼用 |
|---|---|
| 簽名形狀 | 徽章是「印章／勳章」，不用金幣圓片（金幣只給儲值）；外緣輪廓隨等級變複雜 |
| 材質＋光源 | 從壓印厚紙 → 暗金 → 亮金箔 → 金箔＋墨色琺瑯鑲嵌 → 金箔＋琺瑯＋透明寶石；光源左上 |
| 紋樣 | 第 3 階起中央有 guilloché 玫瑰花飾（同 [A2](v7-a2-guilloche-patterns.md) 線法），階數越高圈數越多 |
| 色票 | 金系＋墨系；第 5 階的寶石為無色透明、反射金光 |

## 規格

| 階 | 輪廓與材質（由簡到繁） | 原稿 `v7/source/images/vip/` | 正式 `v7/site/assets/images/vip/` |
|---|---|---|---|
| 1 | **圓形**壓印厚紙章：深墨紙面盲壓（無金），外圈一道細金箔線；輪廓最簡單 | IMG1264 `cms_v7_IMG1264_vip-tier-1.png` | IMG1259 `cms_v7_IMG1259_vip-tier-1.webp` |
| 2 | **八邊形**暗金章：以 `--gold-deep` 為主的霧面金屬，外圈一道波浪帶雕刻 | IMG1265 `cms_v7_IMG1265_vip-tier-2.png` | IMG1260 `cms_v7_IMG1260_vip-tier-2.webp` |
| 3 | **12 齒花邊圓章**：亮金箔、凸起邊框，中央 guilloché 玫瑰花飾 | IMG1266 `cms_v7_IMG1266_vip-tier-3.png` | IMG1261 `cms_v7_IMG1261_vip-tier-3.webp` |
| 4 | **16 芒星章**，雙層：金箔外層＋內層深墨琺瑯鑲嵌，下方一對月桂枝 | IMG1267 `cms_v7_IMG1267_vip-tier-4.png` | IMG1262 `cms_v7_IMG1262_vip-tier-4.webp` |
| 5 | **24 道放射光芒＋頂部冠飾＋完整月桂環**的多層勳章：金箔、墨色琺瑯、中央一顆無色透明切面寶石 | IMG1268 `cms_v7_IMG1268_vip-tier-5.png` | IMG1263 `cms_v7_IMG1263_vip-tier-5.webp` |

| 項目 | 值 |
|---|---|
| 原稿 | 1024×1024 PNG，透明 |
| 正式交付 | 256×256 WebP，透明（④ 縮放） |
| CSS 顯示尺寸 | 錶盤中央 72～96；等級列表 32～40（同一檔縮小） |
| 容量目標 | 每張 ≤ 24 KB |

## 構圖、安全區與錨點

- 徽章主體置中，**圓心＝畫布中心**，第 1 階外接框佔 70%，之後每階遞增約 4%，第 5 階佔 86%（冠飾與月桂可到 90%）。階數越高越大是刻意的層級感。
- 四邊至少留 5% 透明邊；接地陰影在畫布內、右下方向。
- 錶盤中央的徽章外圈之外是 DOM 的 conic 進度環，徽章不要畫外圈發光或光暈。

## 色票

`--gold #E3AE4A`、`--gold-hi #F5D488`、`--gold-deep #9C6B1C`（第 2 階主色）、`--ink-0 #0B0F19`／`--ink-2 #182036`／`--ink-3 #202A44`（紙面與琺瑯）、`--line #2B3757`（第 1 階盲壓線）。不用青綠、紅、紫；寶石無色。

## 要替換的佔位檔

無既有佔位圖（會員中心第一輪為佔位資料，徽章位置由 ② 以 DOM 暫代）。交付後由 ② 改引用本組正式檔，等級對應由程式資料決定。

## 驗收條件

- 套回 `v7/site/account.html`，在 **360、390、1440** 截圖：錶盤中央與等級列表兩種尺寸都清楚。
- **灰階測試**：④ 把 5 張轉灰階並排、打亂順序，依輪廓與材質可正確排回 1～5。
- 32 px 下仍分得出圓形、八邊形、花邊、星芒、放射勳章五種輪廓。
- 不出現盾牌＋勾勾、鎖頭、文字緞帶、數字、羅馬數字、真實勳章或真實國家徽記。
- skin「翡翠」時徽章仍為金色：本輪接受，見索引「待中央決定」。

## 英文提示詞草稿

```
[STYLE LOCK from GPT_TAKEOVER §2]
A single VIP rank insignia on a fully transparent background, centered, front view.
Tier <N> of 5: <DESCRIPTION>. Light from the upper left, bevel highlights on the top-left
edges, a soft contact shadow to the lower right inside the canvas. Leave at least 5 percent
transparent margin on every side.
```

`<DESCRIPTION>`：
1. `a simple round seal of thick dark ink paper with a blind-embossed rim and one thin gold foil ring, occupying 70 percent of the canvas`
2. `an octagonal matte dark-gold medal with one engraved guilloche wave band around the edge, 74 percent of the canvas`
3. `a round medal with a 12-scallop raised rim in bright gold foil and a guilloche rosette in the center, 78 percent of the canvas`
4. `a 16-point star medal with two layers, bright gold foil over dark ink enamel inlay, a pair of laurel branches below, 82 percent of the canvas`
5. `an ornate multi-layer order medal with 24 radiating rays, a crest on top, a full laurel wreath, gold foil and dark ink enamel, a clear faceted colorless gemstone in the center, 86 percent of the canvas`

```
[common negative from GPT_TAKEOVER §2], roman numerals, ribbon with text, shield with
checkmark, padlock, real military medal, national emblem, colored gemstones, ruby, sapphire,
emerald, purple, coin, outer glow, halo
```

## 交付紀錄

| 日期 | 交付檔 | 分支／commit | 自檢 | 未驗證 | 收件結果 |
|---|---|---|---|---|---|
| 2026-12-14 | IMG1264～IMG1268（5 份） | `art/v7-a2-a8-20261214` / `a88075d` | 尺寸、縮圖與交付檢查見下 | 會員中心錶盤與列表、進度環與四語版面 | ④ 2026-12-14 收件：正式檔已輸出、登錄 ASSET_MANIFEST；套頁見 v7 改版 |

### 2026-12-14 原稿交付與自檢

總監要求第五階冠飾高出放射齒，並分離月桂葉與外圈。修訂後以 32 px 灰階亂序盲看，總監正確辨識為 3、1、5、2、4 階。

原創參數化向量構形，以 Inkscape 匯出 1024×1024 RGBA。各階分別以圓、八角、12 齒、16 芒、24 射線構成；高階另繪雙側月桂、冠尖與透明感切面。免生圖提示詞。

| 原稿 | PNG 像素 | 原稿 bytes | WebP 試編碼（寬×高、bytes） |
|---|---|---:|---|
| `cms_v7_IMG1264_vip-tier-1.png` | 1024×1024 | 208,389 | 256×256、5,452 |
| `cms_v7_IMG1265_vip-tier-2.png` | 1024×1024 | 215,432 | 256×256、4,058 |
| `cms_v7_IMG1266_vip-tier-3.png` | 1024×1024 | 488,985 | 256×256、7,588 |
| `cms_v7_IMG1267_vip-tier-4.png` | 1024×1024 | 548,126 | 256×256、14,486 |
| `cms_v7_IMG1268_vip-tier-5.png` | 1024×1024 | 554,435 | 256×256、21,052 |

- 原稿位置：`v7/source/images/vip/`。已核對檔名、數量、尺寸與透明需求。 已讀回 RGBA，透明邊界在畫布內。
- 已檢視規格中的禁止項目。試檔供品質檢查，正式編碼、素材登錄及套頁由收件與整合部門處理。
- 未驗證：會員中心錶盤與列表、進度環與四語版面；未發布。
