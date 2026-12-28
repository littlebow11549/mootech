# A11｜v4（原 v7）首頁分類圖示 v2（8 張）

- 狀態：2026-12-28 使用者指示恢復（「恢復A11分類圖示，開需求單給GPT」）。第二輪：先交 3 張代表樣（熱門、捕魚、電子），使用者認可後量產其餘 5 張。
- 第二輪起的變更（v4 大廳已改成 Tonybet 版面，見 HANDOFF 2026-12-28）：
  - 主要掛點改為首頁「分類按鈕列」：圓角按鈕內，圖示 **28×28 CSS px**（手機與桌機同尺寸），左邊圖示、右邊文字與數量。次要掛點：各分類頁標題旁 48 px。
  - 參考 Tonybet 分類按鈕的小型彩色立體圖示：**28 px 也要一眼認出類別**——輪廓粗、物件更大（佔畫布 80%）、細節少、主色飽和、深色描邊或厚輪廓光把物件從深底分離。
  - 外觀改為琥珀（預設）／紫晶／藍寶；翡翠已移除。三種外觀的按鈕底色都要看得清。
  - 第一輪樣稿處理：熱門 IMG1590 方向保留，但要在 28 px 重新驗收，看不清就照新規格重畫；捕魚 IMG1594 魚餌太細、48 px 份量不足，照新規格重畫，原地取代同編號；電子 IMG1591 為新樣。
- 退回原因（使用者 2026-12-21）：「這裡的圖都不合格。再做一套新的」——現行 A3 金色圖示（IMG1227～1234）。
- 生圖：一律交 GPT（④美術）。未經使用者明確要求，不用 Figma AI 等付費生圖工具。
- 編號：原稿 IMG1590～1597（原預編與公告圖重疊，改用此段），96 px 交付 IMG1570～1577，192 px 交付 IMG1580～1587。

## 總監診斷（為什麼不合格）

1. 8 個全是同一種暗金鑄件，並排分不出類別，只能靠下方文字。
2. 光源平、沒有輪廓光，48 px 時像一團黃色。
3. 和紫晶預設外觀不搭：金色在紫底上發濁。
4. A9 兔比樣稿（IMG1325 熱門、IMG1327 真人）在 48 px 時兔比糊成一團，分類圖示不放兔比全身。

## 新方向

- **每類一個主色**，8 色不重複；同一套光源（左上暖白主光、右後冷色輪廓光）、同一個 3/4 視角、同一種材質語言：拋光琺瑯＋玻璃＋少量金屬邊，不是整件金屬。
- **只畫一個主物件**，佔畫布 80%，28 px 時一眼認得出輪廓。兔比只以「漂流宇宙」小元素出現（例如物件旁一圈軌道光、一顆小星），不畫角色。
- 透明背景，物件不帶底框；網頁的按鈕負責底色，三個外觀（琥珀／紫晶／藍寶）都要看得清。
- 禁止：文字、數字、標誌、中國神話與生肖動物（龍虎鳳麒麟錦鯉貔貅舞獅）、整件金色、平光、塑膠玩具感。

| 類別 | 主物件 | 主色 |
|---|---|---|
| 熱門 Hot | 一團被玻璃球包住的火焰，火舌從頂端竄出 | 橘紅 #FF6A2B |
| 電子 Slots | 三軸迷你老虎機，正面三個 7，側面拉桿 | 洋紅 #E94BB5 |
| 真人 Live Casino | 兩張扇開的撲克牌壓在一疊籌碼上 | 正紅 #E5484D |
| 體育 Sports | 足球，帶一道速度光軌 | 草綠 #3CCB6B |
| 捕魚 Fishing | 發光的未來感魚餌（流線金屬魚形假餌，非真魚），掛在一小段釣線上 | 青藍 #22C3D6 |
| 小遊戲 Mini Games | 兩顆半透明骰子，一顆在空中翻轉 | 天藍 #4C8DFF |
| 優惠 Promotions | 打開一半的禮物盒，蓋子彈起、光從盒內透出 | 粉紅 #FF7AA8 |
| 活動 Events | 帶尾焰的小火箭繞著一顆星 | 紫 #8657F2 |

## 提示詞（每張：共用前句＋該類物件句）

共用前句：
`Premium 3D game UI category icon, single hero object, three-quarter view, polished enamel and glass with thin metal trim, soft top-left warm key light, cool rim light from back right, subtle drifting-space accent (a thin orbit ring or one tiny star), dominant color {主色}, object fills 70 percent of the canvas inside an 8 percent safe margin, transparent background, no text, no numbers, no logos, no animals, readable at 48 pixels.`

物件句：照上表主物件翻成英文，例如熱門 `a sphere of glass containing a roaring flame, flame tongues escaping from the top`；捕魚 `a glowing futuristic streamlined metal fishing lure on a short fishing line, not a real fish`。

## 交件

- 原稿：`v4/source/images/icons/cms_v7_IMG159X_icon-{slug}.png`，1024×1024 透明。
- 交付：`v4/site/assets/images/icons/` 的 96 px、192 px WebP（保留透明）。
- 收件時總監在 48 px、三個外觀的首頁分類列逐張核對：一眼認得類別、8 色不重複、光源一致。


## 本輪代表樣

| 首頁類別 | PNG 原稿 | 透明 WebP 96／192 px |
|---|---|---|
| 熱門 | [IMG1590](../../v4/source/images/icons/cms_v7_IMG1590_icon-hot.png) | [IMG1570](../../v4/site/assets/images/icons/cms_v7_IMG1570_icon-hot-96.webp)／[IMG1580](../../v4/site/assets/images/icons/cms_v7_IMG1580_icon-hot-192.webp) |
| 捕魚 | [IMG1594](../../v4/source/images/icons/cms_v7_IMG1594_icon-fishing.png) | [IMG1574](../../v4/site/assets/images/icons/cms_v7_IMG1574_icon-fishing-96.webp)／[IMG1584](../../v4/site/assets/images/icons/cms_v7_IMG1584_icon-fishing-192.webp) |

實際掛點是 v4 首頁的分類列，現行熱門與捕魚分別載入 IMG1212／1220。審圖時在同一列暫時載入候選圖，比對紫晶、琥珀、翡翠三外觀，顯示尺寸 48×48 px。待使用者認可後，再製作電子、真人、體育、小遊戲、優惠、活動六款並成套替換。


## 第二輪交件規格（2026-12-28）

- 本輪 3 張：熱門 Hot（IMG1590，28 px 不過關才重畫）、捕魚 Fishing（IMG1594，重畫）、電子 Slots（IMG1591，新）。
- 原稿 1024×1024 真透明 PNG 放 `v4/source/images/icons/`；交付 96 px、192 px 透明 WebP 放 `v4/site/assets/images/icons/`（96：IMG1570～1577；192：IMG1580～1587，同類別對應同序號）。
- 推到新分支 `art/v4-a11-category-icons-r2`，不要推 main。
- 收件驗收（總監）：首頁分類按鈕列實際尺寸 28 px × 三外觀截圖、手機 390 與桌機 1440；並排 8 個時顏色不重複、光源一致、輪廓一眼可辨；48 px 分類頁標題再核一次。

### 給 GPT 的提示詞

共用前句（每張都貼，`{color}` 換成該類主色）：

`Premium 3D casino game category icon for a tiny 28-pixel button, single bold hero object filling 80 percent of a 1024x1024 transparent canvas, three-quarter view, chunky simplified silhouette with few large shapes, glossy enamel and glass with a thin bright metal rim, strong top-left warm key light, thick cool rim light from back right that separates it from a dark background, dominant color {color}, one tiny star sparkle as the only accent, true transparent background, no frame, no text, no numbers, no logos, no animals, no characters, must stay instantly recognizable at 28 pixels.`

物件句：

| 類別 | 編號（原稿／96／192） | 主色 | 物件句 |
|---|---|---|---|
| 熱門 Hot | IMG1590／1570／1580 | #FF6A2B | a glass orb with a big roaring flame bursting out of the top |
| 捕魚 Fishing | IMG1594／1574／1584 | #22C3D6 | a big chunky glowing futuristic fishing lure shaped like a sleek metal fish, with a short curved hook, not a real fish |
| 電子 Slots | IMG1591／1571／1581 | #E94BB5 | a chunky mini slot machine with one big 7 on its single reel window and a lever on the side |
| 真人 Live Casino | IMG1592／1572／1582 | #E5484D | two large fanned playing cards standing on a short stack of casino chips |
| 體育 Sports | IMG1593／1573／1583 | #3CCB6B | a soccer ball with one bold streak of speed light behind it |
| 小遊戲 Mini Games | IMG1595／1575／1585 | #4C8DFF | two large translucent dice, one tilted in mid-air |
| 優惠 Promotions | IMG1596／1576／1586 | #FF7AA8 | a gift box with the lid popping up and light spilling out |
| 活動 Events | IMG1597／1577／1587 | #8657F2 | a small chunky rocket with a flame trail circling a star |
