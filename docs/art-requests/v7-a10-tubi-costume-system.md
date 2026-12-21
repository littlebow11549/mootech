# v7 A10｜兔比角色體系：活動插畫、獎池、頭像、登入、VIP

- 狀態：**首批 2／2 經使用者核可。第二批已交付；使用者已核可八張大獎頭像、登入與 VIP 的第二版。**
- 開單：中央 2026-12-15；負責：④美術（交 GPT 生圖）；總監審方向；⑥品質驗收
- 依據：[兔比角色體系](../modules/v7-redesign/TUBI_SYSTEM.md)；v7 現行版面與 `v4/site/assets/css/tokens.css`（墨藍 `#0A0E16`～`#1C2638`、金 `#F2B544`／`#FFD27A`）
- 角色：[`brand/moo-rabbit/`](../../brand/moo-rabbit/README.md) 四視圖與 `personality.md`；背心依「去標誌」版
- 生圖提示詞：[v7-prompt-pack.md](v7-prompt-pack.md)（風格聖經＋兔比鎖定＋每張提示）
- 編號：**IMG1401～IMG1449**
- 與 A9：A9 = 封面、分類圖示、功能圖示、空狀態；A10 = 插畫型位置。同一套渲染。

## ④ 收單紀錄

總監依 `fafbbbf3` 的需求與提示詞派④美術接單，由中央代辦，工作分支 `art/v7-a10-intake`。首批使用[素面背心設定板](https://github.com/mootech-asia/cms_system/blob/1ac9b4d/brand/moo-rabbit/01_character/turnaround-sheet.png)及[四分之三視角](https://github.com/mootech-asia/cms_system/blob/1ac9b4d/brand/moo-rabbit/01_character/views/02-three-quarter.png)。角色位於漂流宇宙中，保留鏡片、耳機與背心絎縫；衣片上不加字、圖標或勳章。VIP 道具可手持或固定在披風扣。

| 首批 | 情境及交件自檢 |
|---|---|
| IMG1401 累積獎池 | 1200×1500 透明 PNG。撐牌的手有落點，指向獎池數字的手勢清楚。計數牌與數字由網頁提供。驗收時試壓至高 560 px、60 KB 以內。 |
| IMG1402 聖誕星願 | 1600×1040 PNG。兔比在漂流船的觀景窗前捧星，臉受星光照亮。下方 1600×900 為完整場景，左側 55% 供標題與按鈕。上方 140 px 除越界的頭耳外均透明。試壓 1280×832 WebP、120 KB 以內。 |

兩張都須在 390 px 手機與 1440 px 桌機的既有元件上檢查裁切、手勢落點及文字可讀性。首批經使用者認可後才排其餘 15 張。

## 禁止（上一版被退回的原因）

- 不得用 `brand/moo-rabbit/02_poses` 現成姿勢去背後貼上色塊。每張都是**新畫的完整構圖**：兔比、服裝、道具、場景、光源一起畫。
- 同一畫面相鄰位置不得重複同一姿勢。
- 中國神話與生肖動物；圖上任何文字、數字、標誌。

## 共同規格

- 3D 渲染與四視圖一致；左上主光；輪廓光用 v7 金色系，場景底色落在 v7 墨藍範圍，讓插畫與網站同一套色。
- 表演照個性：挑眉、歪嘴笑、眨眼、得意；比讚與張嘴大笑全單合計各最多 2 張。
- 原稿給 PNG；④輸出 WebP 正式檔並登錄。

## A10-1｜累積獎池兔比（1 張，IMG1401）

透明 PNG 1200×1500。兔比上半身從畫面下緣升起，右手撐在一塊金色計數牌上緣（牌子本身不畫，由網頁的 GRAND 牌接住），左手指向左側獎池數字，挑眉得意。底部 20% 為水平裁切線以下，交件時保留到畫布底。正式檔高 560 px（≤ 60 KB）。

## A10-2｜六個活動主插畫（6 張，IMG1402～1407）

規格：1600×1040 PNG。下方 1600×900 是完整場景；上方 140 px 透明，只有兔比的耳朵／頭部越界。左側 55% 為安靜區（暗、低細節），網頁在此放活動名與按鈕。正式檔 1280×832 WebP（≤ 120 KB）。

| 編號 | 活動 | 構圖 |
|---|---|---|
| IMG1402 | 聖誕星願 | 漂流太空船觀景窗前，戴聖誕帽，雙手捧一顆發光金星許願，窗外飄雪星雲 |
| IMG1403 | 宇宙魔幻卡包 | 失重艙內，撕開發光卡包，卡片在身邊環繞漂浮，挑眉 |
| IMG1404 | 沙漠精靈的贈禮 | 綠松石頭巾，跪坐掀開黃銅寶箱一角往裡偷看，金光從縫裡照亮臉 |
| IMG1405 | 幸運轉盤 | 單手撥動巨大金色轉盤邊緣，轉盤動態模糊，自信歪嘴笑 |
| IMG1406 | 生存轉盤 | 太空探險肩甲，握住指針站在轉盤平台上，背後警示燈 |
| IMG1407 | 甜點王國 | 糖果皇冠，坐在巨大蛋糕山頂，舉一支棒棒糖 |

## A10-3｜大獎頭像（8 張，IMG1411～1418）

1024×1024 透明 PNG，胸部以上，各不同表情／配件：墨鏡上推、比 V、吹口哨、捧金幣、驚喜挑眉、眨眼、得意叉腰、戴王冠。正式檔 192×192 WebP（≤ 14 KB），48 px 顯示仍認得是兔比。

## A10-4｜登入視窗（1 張，IMG1421）

透明 PNG 900×700：兔比胸像從下方探出、單手揮手、另一手扶著（網頁的）視窗上緣。正式檔寬 360 px。

## A10-5｜VIP 胸像（1 張，IMG1422）

透明 PNG 800×800：深藍絲絨披風、金色 VIP 徽章、優雅舉杯。正式檔 240×240。

## 先交代表樣，通過後才量產

先交 IMG1401（獎池）與 IMG1402（聖誕星願）。④收件後套進 v7 首頁現行元件，總監審過、截圖給使用者；使用者認可後再量產。

## 驗收條件

- 套進 v7 首頁桌機 1440 與手機 390：兔比越界部分不被裁、不壓文字與按鈕；插畫與網站金／墨藍色調一致。
- 六張活動插畫並排：同一隻兔比、同一渲染、六種不同場景與表演。
- 正式檔容量符合上表，透明邊緣乾淨。

## 首批交付與審圖

原稿提交 `414d41ff`。中央承辦獎池，④ event_art 承辦聖誕星願。角色依素面設定板及三分之四視角生成，原生像素置入交付畫布。

| 原稿 | 參考試壓 | 總監核對 |
|---|---|---|
| [IMG1401 獎池](../../v4/source/images/jackpot/cms_v7_IMG1401_jackpot.png) · 1200×1500 RGBA | 448×560 WebP，52,156 bytes | 右手接 GRAND 牌緣、左手導向金額；兩個斷點的按鈕均可見。 |
| [IMG1402 聖誕星願](../../v4/source/images/events/cms_v7_IMG1402_christmas-wish.png) · 1600×1040 RGBA | 1280×832 WebP，66,818 bytes | 透明頂帶僅雙耳越界，左側有文字空間，下方 900 px 完整不透明。 |

總監在本地 v7 首頁的 1440 px 及 390 px 套版上審過兩張，另以活動卡置中的 390 px 截圖複核標題、CTA、倒數及固定底列。⑥獨立核對通過。預覽以臨時 CSS 調整桌機獎項欄寬與手機按鈕排列；手機上指尖方向較靠近 CTA，正式接圖時須再對位。正式首頁尚未套用。使用者於本輪核可兩張代表樣，並委製其餘 15 張。


## 第二批交付

總監依首批核可的原稿分派④美術。event_art 承辦五張活動插畫，design_scope 承辦八張大獎頭像，中央代④承辦登入與 VIP，並整合活動按鈕和元件預覽。工作分支為 `art/v7-a10-intake`。十五張都沿用素面背心四視圖；VIP 裝飾獨立在披風上。

[開啟互動審圖頁](previews/a10/index.html)可切換五張活動、放大 PNG 原稿，並比較八種得主表情。卡包場景以漂浮卡片勾勒失重艙的縱深，沙漠寶箱用暖光從下方打亮兔比，兩種轉盤分別使用劇院金光與修船庫警示燈。甜點王國用糖霜山脈堆出遠近。活動按鈕用金色切面、深色文字與箭頭，支援滑入、按下、鍵盤焦點與減少動態，觸控高度至少 44 px。

| PNG 原稿 | 畫布 | WebP 交付檔及像素 | WebP 容量 |
|---|---|---|---:|
| [IMG1403 宇宙魔幻卡包](../../v4/source/images/events/cms_v7_IMG1403_cosmic-card-pack.png) | 1600×1040 | [IMG1431](../../v4/site/assets/images/tubi/cms_v7_IMG1431_cosmic-card-pack.webp) · 1280×832 | 86,134 B |
| [IMG1404 沙漠精靈的贈禮](../../v4/source/images/events/cms_v7_IMG1404_desert-genie-gift.png) | 1600×1040 | [IMG1432](../../v4/site/assets/images/tubi/cms_v7_IMG1432_desert-genie-gift.webp) · 1280×832 | 99,086 B |
| [IMG1405 幸運轉盤](../../v4/source/images/events/cms_v7_IMG1405_lucky-wheel.png) | 1600×1040 | [IMG1433](../../v4/site/assets/images/tubi/cms_v7_IMG1433_lucky-wheel.webp) · 1280×832 | 86,192 B |
| [IMG1406 生存轉盤](../../v4/source/images/events/cms_v7_IMG1406_survival-spin.png) | 1600×1040 | [IMG1434](../../v4/site/assets/images/tubi/cms_v7_IMG1434_survival-spin.webp) · 1280×832 | 82,176 B |
| [IMG1407 甜點王國](../../v4/source/images/events/cms_v7_IMG1407_sweet-kingdom.png) | 1600×1040 | [IMG1435](../../v4/site/assets/images/tubi/cms_v7_IMG1435_sweet-kingdom.webp) · 1280×832 | 105,620 B |
| [IMG1411 墨鏡上推](../../v4/source/images/avatars/cms_v7_IMG1411_avatar-glasses.png) | 1024×1024 | [IMG1436](../../v4/site/assets/images/tubi/cms_v7_IMG1436_avatar-glasses.webp) · 192×192 | 13,470 B |
| [IMG1412 比 V](../../v4/source/images/avatars/cms_v7_IMG1412_avatar-peace.png) | 1024×1024 | [IMG1437](../../v4/site/assets/images/tubi/cms_v7_IMG1437_avatar-peace.webp) · 192×192 | 13,764 B |
| [IMG1413 吹口哨](../../v4/source/images/avatars/cms_v7_IMG1413_avatar-whistle.png) | 1024×1024 | [IMG1438](../../v4/site/assets/images/tubi/cms_v7_IMG1438_avatar-whistle.webp) · 192×192 | 13,598 B |
| [IMG1414 捧金幣](../../v4/source/images/avatars/cms_v7_IMG1414_avatar-coins.png) | 1024×1024 | [IMG1439](../../v4/site/assets/images/tubi/cms_v7_IMG1439_avatar-coins.webp) · 192×192 | 13,300 B |
| [IMG1415 驚喜挑眉](../../v4/source/images/avatars/cms_v7_IMG1415_avatar-surprise.png) | 1024×1024 | [IMG1440](../../v4/site/assets/images/tubi/cms_v7_IMG1440_avatar-surprise.webp) · 192×192 | 13,468 B |
| [IMG1416 會意眨眼](../../v4/source/images/avatars/cms_v7_IMG1416_avatar-wink.png) | 1024×1024 | [IMG1441](../../v4/site/assets/images/tubi/cms_v7_IMG1441_avatar-wink.webp) · 192×192 | 13,920 B |
| [IMG1417 得意叉腰](../../v4/source/images/avatars/cms_v7_IMG1417_avatar-proud.png) | 1024×1024 | [IMG1442](../../v4/site/assets/images/tubi/cms_v7_IMG1442_avatar-proud.webp) · 192×192 | 13,390 B |
| [IMG1418 戴王冠](../../v4/source/images/avatars/cms_v7_IMG1418_avatar-crown.png) | 1024×1024 | [IMG1443](../../v4/site/assets/images/tubi/cms_v7_IMG1443_avatar-crown.webp) · 192×192 | 13,560 B |
| [IMG1421 登入・揮手迎接](../../v4/source/images/login/cms_v7_IMG1421_login-welcome.png) | 900×700 | [IMG1444](../../v4/site/assets/images/tubi/cms_v7_IMG1444_login-welcome.webp) · 360×280 | 27,958 B |
| [IMG1422 VIP・舉杯致意](../../v4/source/images/vip/cms_v7_IMG1422_vip-toast.png) | 800×800 | [IMG1445](../../v4/site/assets/images/tubi/cms_v7_IMG1445_vip-toast.webp) · 240×240 | 19,182 B |

審查比較六張活動並排、48 px 的八顆頭像、登入與 VIP 元件，另於本機 v7 套用 390／1440 px 活動卡與登入視窗，1920 px 檢查實際顯示的 VIP 右欄。五張活動的下方 900 px 均完整不透明。壓縮檔與原稿的正式編號各自列管，交付圖與互動審圖頁均在設計分支。正式介面與發布另案處理。

## 大獎頭像、登入與 VIP 第二版

使用者圈選初稿的八張大獎頭像、登入和 VIP，要求稍作改版。基準提交為 `477dbe66`。總監派④美術的 design_scope 承辦頭像、event_art 承辦兩張情境角色與獨立場景，中央承辦審圖頁與元件套版，⑥負責獨立驗收。沿用 `art/v7-a10-intake` 設計分支。

製作採用 design-production-3d 的剪影、光向與實際尺寸檢查。八張以耳向、頭部轉角、手勢和道具區分；審圖頁可切換至 48 px。登入取船艙口探身揮手，VIP 取觀星艙舉杯。角色保留透明原稿，兩張場景各自交付，可由版面獨立定位角色與標題。[檢視新版十項](previews/a10/index.html#portraits)

| 可重用場景 | PNG 原稿 | WebP |
|---|---|---|
| 登入氣閘艙 | [IMG1448 · 1838×856](../../v4/source/images/login/cms_v7_IMG1448_login-airlock.png) | [IMG1446 · 1000×466](../../v4/site/assets/images/tubi/cms_v7_IMG1446_login-airlock.webp) |
| VIP 觀星艙 | [IMG1449 · 1840×855](../../v4/source/images/vip/cms_v7_IMG1449_vip-observatory.png) | [IMG1447 · 1000×465](../../v4/site/assets/images/tubi/cms_v7_IMG1447_vip-observatory.webp) |


④已依本單交齊，總監核准十項。⑥在 390／1120 px 審圖頁實測鍵盤切換後的八張皆為 48×48，十份原稿連結有效。大獎表以兩組 48 px 顯示比對八款；吹口哨與眨眼縮小後主要靠頭部側轉和耳向辨識。登入以 390／1440 px 檢查揮手與搭窗框，VIP 以 1920 px 右欄檢查舉杯及等級資訊。獨立檢查交付包的十組角色 PNG／WebP 及兩組場景 PNG／WebP 與庫內一致。中央驗收後交使用者審圖，正式介面另案套用。

## 第二版接入 v7 實際元件

使用者核可十項後，總監派②版面工程由中央承辦。依 UI Craft 檢查資料欄位、斷點、短視窗與鍵盤操作。以 `c05650e4` 的現行網頁為基準，整合提交 `5bcb9f64`，沿用與 `538a6dd7` 逐位元一致的八張頭像、兩張角色與兩張場景 WebP。

- 首頁「最新大獎」以 48 px 顯示八種角色。沿用五筆既有示意紀錄，增加三筆以展示其餘三種。桌面分列遊戲、玩家、投注、倍率及派彩；窄螢幕把遊戲與玩家併在頭像旁。右側即時榜沿用相同玩家的頭像。
- 登入視窗把揮手兔比對齊艙口和表單上緣。登入、註冊共用同一對話框。寬螢幕 VIP 側欄把角色放在進度條右方，卡片依內容高度排列，較矮視窗可捲動整條側欄。

總監逐圖審核通過。⑥於 Pages 打包版本確認十二份 WebP、八筆頭像配對、手機／桌面登入操作及 460 px 高視窗的 VIP 欄位。已交整合分支預覽，尚未發布本次變更。

## 大獎榜玩家預設頭像改版

使用者指定將 v7「大獎榜 → 玩家」欄位改用經典即時通訊介面的圓頭小人。總監派④中央製作原創 3D 母版：橢圓頭、圓肩半身、素面無五官、左上柔光與塑料表面。十款以草綠、鈷藍、杏橙、紫羅蘭、水藍、玫瑰、金黃、石板灰、珍珠白與翡翠綠配合微小的頭部傾角變化。

[可編輯的 Blender 製作檔與 384 px 透明原稿](../../v4/source/images/players/) · [十款 96 px 透明 WebP](../../v4/site/assets/images/players/)。中央代②接入首頁大獎榜及共用側欄。榜上八位既有玩家綁定既有索引，第九、第十款可指派給後續玩家。省略索引時，以玩家識別字串穩定分配預設款。玩家名稱由相鄰文字提供；裝飾性頭像使用空的替代文字。登入與 VIP 等品牌角色仍依各自圖槽使用。

## A10-1 v2｜累積獎池重畫（IMG1452，退回 IMG1401／IMG1450）

使用者 2026-12-16 退回：「這張設計表現力不足」。總監診斷，對照首頁獎池實際畫面：
1. 只有「站著指一下」，沒有大獎瞬間的戲劇性；表情與動作力度不夠。
2. 去背半身貼在 CSS 漸層上，背後沒有場景，左側 60% 只是暗色漸層，獎池區沒有世界感。
3. 金幣只有細細一串，沒有前景／中景／背景層次，畫面平。
4. 身體被面板下緣直接切斷，像貼紙。

重做方向（改設計本身，不是調色）：
- 交付改為**完整場景**（不再去背），比照 A10-2 活動插畫的版式：1600×1000 PNG，左 55% 為暗而安靜的區域放網頁的獎池數字，兔比與主要動作在右 45%；上方不需透明帶。
- 瞬間：漂流宇宙的金庫艙門剛被炸開，金幣與光束從門內噴出；兔比一腳踩在溢出的金幣山上，單手高舉一枚巨大金幣（或 GRAND 獎盃造型的金幣），另一手往左指向數字位置，嘴巴大笑、墨鏡反射金光。
- 景深：前景有幾枚大而失焦的金幣衝向鏡頭；中景兔比與金幣山；背景金庫艙壁、星空舷窗與體積光。
- 光：維持風格聖經三點光（左上暖金主光、右後冷藍輪廓光、地面金幣反光往上打亮下巴）。
- 鏡頭：略低角度仰拍，兔比全身或至膝，不在畫面邊緣被切。
- 禁止：文字、數字、標誌、中國神話動物；左 55% 不放高亮與細節。
- 正式檔：1280×800 WebP ≤ 120 KB，網頁以 cover 放在獎池面板底層，數字疊在左側。

提示詞見 [v7-prompt-pack.md](v7-prompt-pack.md) 的「IMG1452」。交件後中央套進首頁獎池、截圖 1440／390 給使用者確認，認可前不取代現行圖。

## v4 公告專用圖與獎池候選交件

依 [設計系統第 3 節](../modules/v7-redesign/DESIGN_SYSTEM_V71.md) 的公告美術規則，沿用 A10 角色與完整場景。總監派④製作，design_scope 承辦首存、簽到，event_art 承辦返水、免費旋轉，中央另案承辦原有 A10-1 v2。驗收外觀與浮層按 Claude 更新的規格 `6563e240` 第 5–7 節。候選分支為 `art/v4-announcements-jackpot`。

| 公告 | 原稿／WebP | 活動動作 |
|---|---|---|
| 新會員首存獎金 | IMG1561／IMG1565 | 投入一枚代幣，另一側推出一疊獎幣 |
| 每日簽到贈點 | IMG1562／IMG1566 | 按下航行日誌的日期格，勾記與星點亮起 |
| 老虎機流水返水 | IMG1563／IMG1567 | 機台沿回流軌道把硬幣送回兔比手中 |
| 老虎機免費旋轉 | IMG1564／IMG1568 | 扳動啟動桿，三個滾輪旋轉 |

[公告 PNG 原稿](../../v4/source/images/announcements/) · [公告 WebP](../../v4/site/assets/images/announcements/)。四張合計一項，候選版只替換公告的圖片引用。讀取新版頁面後確認實際圖槽依 1280:832 等比顯示。數字、優惠條件與多語文字均由頁面提供。

獎池為 v4.1 既有 #7，採用 [IMG1452 原稿](../../v4/source/images/jackpot/cms_v7_IMG1452_jackpot-v2.png) 與 [IMG1453 WebP](../../v4/site/assets/images/tubi/cms_v7_IMG1453_jackpot-v2.webp)。390、1440 px 審圖在本機臨時將圖疊入既有獎池面板。使用者認可後再切換正式入口。

總監核對三套 1440 px 公告畫面與 390 px 手機逐卡，確認臉、手勢與道具完整入框。返水卡的回流動作由彎軌呈現，老虎機類別由標題補足。獎池審稿在 390、1440 px 保留可讀的金額與按鈕。本機 Chromium 另於 360、390、768、1440、1920 px 檢查三套外觀與四個圖片來源，並測試外部點擊、Esc、單卡關閉與「今天不再提醒」。

⑥獨立重驗 390 px 繁中、1440 px 英文及 360 px 泰文的公告內容與關閉行為，確認十個原稿／交付檔與清單及交付包指紋一致，首頁預設仍引用 IMG1450。兩組候選圖可呈件。
