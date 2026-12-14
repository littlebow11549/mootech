# A3 首頁快捷圖示 8 個（燙金雕刻）

- 狀態：**製作中**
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
| — | — | — | — | — | — |
