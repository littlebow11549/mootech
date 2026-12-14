# A7 空狀態插圖 2 張（搜尋無結果、尚無紀錄）

- 狀態：**製作中**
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
| — | — | — | — | — | — |
