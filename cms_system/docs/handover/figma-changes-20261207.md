# Figma 修改單（2026-11-24 ～ 12-07）

> 給 Figma 設計師：請依本文件更新 Figma 設計檔。**一律以本文件描述的最新畫面為準**，期間被取代的中間版本不再列出。
> 範圍與基準：
> - **CMS 前台＋活動頁**（cms_system）：接續上一份 `figma-changes-20261123.md`，依 main `6b799d43`（2026-12-07）實際畫面整理。
> - **官網**（mootech_website）：接續上一份 `docs/FIGMA_SYNC_2026-11-25.md`，依 GitHub 網站版 `87fe148`（2026-12-03，已與正式站 www.mootech.asia 同步）整理。
> - **BO 後台**（bo_system）：接續 11/23 交接（抽獎系統／商城系統模組），依 `afd1c17`（2026-12-01）整理。
> - **INFA**：本期沒有提交，Figma 不用動。
>
> 截圖：前台桌機 1440 寬、手機 390×844，皆為 2 倍圖（JPEG 品質 88）；BO 1440 寬 2 倍圖。介面語系以英文截圖（前台公開預設語系）；中文另附官網。尺寸單位 px。
> 附件：`figma-handover-20261207.zip`（資料夾結構見第十節）。
> 線上互動版（最準）：
> - CMS 商城：`https://mootech-asia.github.io/cms_system/v3/site/mall.html`（版本改 v1.5／v2／v4／v5／v6；手機 `v2/site-mobile/mall.html`、`v3/site-mobile/mall.html`）
> - 商城紀錄：同路徑改 `mall-record.html`（加 `#draw` 直接開抽獎紀錄）
> - 活動頁：`https://mootech-asia.github.io/cms_system/event/20261204_christmas_star/`（資料夾換成其他活動）
> - 官網：`https://mootech-asia.github.io/mootech_website/#design-d`（英文 `/en/#design-d`）
> - BO：`https://mootech-asia.github.io/bo_system/`

---

## 一、修改總表

| # | 範圍 | 修改內容 | Figma 動作 |
|---|---|---|---|
| 1 | CMS 八個商城入口 | 商城頁改版：移除紅利餘額卡、新增「馬上抽」、「查看抽獎紀錄」卡、標題旁「獎項清單」、六活動切換列、各活動主題商品圖、文案去除活動名 | 八版商城 Frame 改版（第二節） |
| 2 | CMS 八個入口 | 新頁「商城紀錄」（購買紀錄／抽獎紀錄兩分頁） | 每版新建一張 Frame（第三節） |
| 3 | CMS 八個入口 | 側欄「我的帳戶」在儲值紀錄下新增「商城紀錄」；Event 選單新增「Sweet Kingdom Drop」「Christmas Star」（含新圖示） | 側欄 Component 更新（第四節） |
| 4 | 四款既有活動 | 規則改三條、隱藏分享鍵、新增「Shop Now」商城鍵、音效鍵靠最右 | 四款活動主畫面與資訊區更新（第五節） |
| 5 | **新活動 Sweet Kingdom Drop** | 以卡包玩法為基準的糖果主題活動 | 新建一組 Frame（第六節） |
| 6 | **新活動 Christmas Star** | 三層禮物聖誕樹＋主持人角色的抽獎活動 | 新建一組 Frame（第七節） |
| 7 | 官網 D 版（＝正式站） | 主標語、徽章、各區文案、願景／團隊版面、加入我們、聯絡表單驗證、依語系切換標題 | D 版各區更新（第八節） |
| 8 | BO 後台 | 商城系統新增「商城購買紀錄」分頁；用戶列表「操作」改為貼按鈕的下拉選單 | 新增一張 Frame、修改一個彈出元件（第九節） |

---

## 二、CMS 商城（八個入口）

入口：`v1.5/site`、`v2/site`、`v2/site-mobile`、`v3/site`、`v3/site-mobile`、`v4/site`、`v5/site`、`v6/site` 的 `mall.html`。
截圖：`01_CMS商城/<入口>_mall_cardpack.jpg`（整頁，選卡包）、`<入口>_mall_christmas.jpg`（首屏，選聖誕）、`v3_site_prizelist_*.jpg`／`v2_site-mobile_prizelist_*.jpg`（獎項清單彈窗）。

### 版面（由上而下）

| 區塊 | 內容 | 備註 |
|---|---|---|
| 標題列 | 「Mall／商城」＋右側小按鈕「🎁 Prize List／獎項清單」 | v1.5 桌機在白色標題列內；v1.5 手機另有一列「Mall＋按鈕」；v2 手機放在頂部工具列標題旁 |
| 副標 | 「Buy draws and start your lucky draw. The more you buy at once, the richer the extra rewards.」 | 不再出現「盲盒」 |
| 摘要卡（兩欄） | 左：「Remaining draws／剩餘抽獎次數 12」＋右側「Draw Now／馬上抽」按鈕；右：「View records／查看紀錄」＋「View draw records／查看抽獎紀錄」＋箭頭 | **紅利餘額卡已刪除**（原三欄改兩欄）。v2 手機卡片半欄寬，馬上抽放在數字下方 |
| 活動切換列 | 六個頁籤：Cosmic Magic Card Pack／Desert Genie’s Gift／Lucky Wheel／Survival Spin／Sweet Kingdom Drop／Christmas Star | 桌機一排六個（可換行），手機兩欄；v3 為可左右滑動的分頁列 |
| 方案區標題 | 「{活動名} · Draw Packages／抽獎方案」 | 隨選中活動變動 |
| 四張方案卡 | Single／10-Draw／Value Pack／VIP Only 徽章 → 主題商品圖（3:2）→ 方案名（Draw x1 (Single) 等）→ 每日上限 → 加碼標籤 → 價格＋Buy | 商品圖隨活動切換；Buy 與馬上抽都前往選中的活動頁 |

### 各版按鈕與頁籤樣式（沿用各版既有元件，不新增視覺語言）

| 入口 | 活動頁籤（選中） | 活動頁籤（未選） | 馬上抽 |
|---|---|---|---|
| v1.5 | 粉金漸層 `--g-action` 膠囊 | 白底細框 | 同卡片購買鍵（粉金） |
| v2 site／site-mobile | `--g-primary` 薄荷漸層 | 深色面板 | 同購買鍵 |
| v3 site／site-mobile | 既有 `cv-tab`（藍框） | 深色 `cv-tab` | `mall-buy`（藍） |
| v4 | 金色漸層 | 白底 | `btn-gold` |
| v5 | 橘色 accent 漸層 | 深色 | `btn-accent` |
| v6 | 綠色 accent 漸層 | 深綠 | `btn-accent` |

### 主題商品圖（四方案各一張，768×512 WebP，卡片內 3:2 完整顯示）

| 活動 | 檔案（`event/<活動>/assets/images/mall/`） |
|---|---|
| Cosmic Magic Card Pack | `card_pack_IMG025～028_mall-single／ten／value／vip` |
| Desert Genie’s Gift | `blind_box_IMG027～030_…` |
| Lucky Wheel | `lucky_wheel_IMG035～038_…` |
| Survival Spin | `survival_spin_IMG033～036_…` |
| Sweet Kingdom Drop | `sweet_kingdom_IMG025_mall-single`（**目前四方案共用這一張**，待補 ten／value／vip） |
| Christmas Star | `christmas_star_IMG035～038_…` |

### 獎項清單彈窗

- 標題「Prize List／獎項清單」；每列：左側獎項圖示（44×44 底塊）→ 獎項名稱 → 右側稀有度文字標籤（Common／Rare／Super Rare／Legendary，四級外觀不同，且以文字區分）。
- 內容隨選中活動；**轉盤類活動（Lucky Wheel、Survival Spin 等沒有稀有度的）不顯示標籤**，也不列出「Try Again／再轉一次」等未中獎項。
- 外框沿用各版既有彈窗（v3 `.modal sm`、v4～v6 儲值流程彈窗、v2 會員彈窗、v1.5 客服彈窗外框）。

### 商城文案（四語）

| 位置 | zh | en | ko | th |
|---|---|---|---|---|
| 獎項清單鍵 | 獎項清單 | Prize List | 상품 목록 | รายการรางวัล |
| 副標 | 購買抽獎次數，開啟你的幸運抽獎。單次購買數量越多，額外獎勵越豐厚。 | Buy draws and start your lucky draw. The more you buy at once, the richer the extra rewards. | 뽑기 횟수를 구매하고 행운의 뽑기를 시작하세요. 한 번에 많이 구매할수록 추가 보상이 커집니다. | ซื้อสิทธิ์ลุ้นรางวัลแล้วเริ่มลุ้นรางวัล ยิ่งซื้อครั้งละมาก ยิ่งได้รางวัลพิเศษมากขึ้น |
| 馬上抽 | 馬上抽 | Draw Now | 지금 뽑기 | ลุ้นเลย |
| 紀錄卡小字／大字 | 查看紀錄／查看抽獎紀錄 | View Records／View draw records | 기록 보기／추첨 기록 보기 | ดูบันทึก／ดูบันทึกการจับรางวัล |
| 方案區標題 | 抽獎方案 | Draw Packages | 뽑기 패키지 | แพ็กเกจลุ้นรางวัล |
| 方案名 | 抽獎 x1（單抽）／x10（十連抽）／x30（超值包）／VIP 限定抽獎 x50 | Draw x1 (Single)／x10 (10-Draw)／x30 (Value Pack)／VIP Draw x50 | 뽑기 x1 (단일)… | ลุ้นรางวัล x1 (เดี่ยว)… |
| 活動頁籤 | 宇宙魔法卡包／沙漠精靈的贈禮／幸運轉盤／生存轉盤／甜點王國／聖誕星願 | 見上表 | 우주 마법 카드팩／사막 정령의 선물／행운의 룰렛／서바이벌 스핀／스위트 킹덤 드롭／크리스마스 스타 | ซองการ์ดเวทมนตร์จักรวาล／ของขวัญจากภูตทะเลทราย／วงล้อนำโชค／สปินเอาตัวรอด／สวีตคิงดอม ดรอป／คริสต์มาส สตาร์ |

---

## 三、CMS 新頁：商城紀錄（Mall Record）

- 檔案：每個入口新增 `mall-record.html`。截圖：`02_CMS商城紀錄/<入口>_purchase.jpg`、`<入口>_draw.jpg`。
- 版面沿用各版「提款紀錄」頁：返回鍵 → 頁標題「Mall Record／商城紀錄」→ **兩個分頁「Purchase Record／購買紀錄」「Draw Record／抽獎紀錄」** → 日期起訖＋Confirm → 表格。
- 移除了提款紀錄頁的狀態篩選、自動刷新與底部總額列（本頁沒有這些資料）。
- 表格欄位：
  - 購買紀錄：**Purchase Time 購買時間（年月日時分秒）／Order No. 訂單號碼／Amount 金額**
  - 抽獎紀錄：**Draw Time 抽獎時間（年月日時分）／Prize 獎項**
- v2 site-mobile 為卡片列表（每筆一張卡：左上訂單號或欄名、左下時間、右側金額或獎項），與該版其他紀錄頁一致。
- 從商城「查看抽獎紀錄」進入時直接停在抽獎紀錄分頁。
- 表格資料目前為佔位假資料。

## 四、CMS 側欄／選單

截圖：`03_CMS側欄/`。
- 「My Account／我的帳戶」：在「Deposit Record／儲值紀錄」正下方新增「Mall Record／商城紀錄」（購物袋圖示）。v2 site-mobile 在選單抽屜同位置新增。
- 「Event／活動」：新增「Christmas Star」「Sweet Kingdom Drop」，依活動日期新的在上（Christmas Star → Sweet Kingdom Drop → Magic Card Pack → Genie’s Gift → Survival Spin → Lucky Wheel → Daily Check-in）。Christmas Star 圖示為「星頂三層樹」線條圖示（12/07 定稿，取代原禮盒圖示）；八個入口輪廓相同，各版沿用自己的圖示渲染方式。
- 每版新增 `sweet-kingdom.html`、`christmas-star.html` 兩張活動頁（CMS 外框內嵌活動）：`04_活動頁/cms_v3_*_1440.jpg`。
- Studio（v3～v6）活動預覽清單與頁面清單同步加入新活動與商城紀錄（只影響後台清單，無新畫面）。

---

## 五、四款既有活動共用變更（Card Pack、Genie’s Gift、Lucky Wheel、Survival Spin）

截圖：`04_活動頁/<活動>_390_first.jpg`（首屏）、`<活動>_390_full.jpg`（整頁）。

| 項目 | 最新狀態 |
|---|---|
| 活動規則 | 改為三條（en 原文；ko／th／zh 已翻）：①「You can open card packs／open boxes／spin the wheel during the event period.」（依玩法）②「Prizes are credited immediately. Physical prizes are shipped separately.」③「If a prize is out of stock, a backup prize is given instead.」 |
| 分享鍵 | 隱藏（右上只剩音效鍵；元件保留，日後可恢復） |
| 音效鍵 | 一律靠最右，嵌入 CMS、隱藏語系列時也不移到左側；36×36 共用亮面圓角方形 |
| **Shop Now 商城鍵（新）** | 位於主要操作下方、跑馬燈上方，購物車圖示＋「Shop Now」，44px 點擊高；點擊前往目前 CMS 版本的商城並選中該活動。卡包／寶箱在主按鈕下方（首屏外），轉盤在 Auto／Skip 列下方 |
| 層級 | Shop 鍵在角色（兔子腳）之前，不被遮住 |

---

## 六、新活動：Sweet Kingdom Drop（彩虹慶典）

- 入口：`event/20261202_sweet_kingdom/index.html`；CMS 各版 `sweet-kingdom.html`。玩法、版面、元件位置**與宇宙卡包相同**（換主題不換配置），只換美術與色票。
- 截圖：`04_活動頁/20261202_sweet_kingdom_390_first.jpg`／`_full.jpg`、`cms_v3_sweet-kingdom_1440.jpg`。
- 主題元件：
  - 主標：en／ko／th 各一張 690×240 透明品牌 Logo（無額外名稱框；zh 預覽沿用 en）。
  - 卡包：一般包為粉紅／湖水藍／純紫三色（正面、背面、側面、封邊同色；封邊 512×64 亮面金屬箔）；**金色只用於隱藏包**。
  - 隱藏版：金色絎縫皇冠卡背、專屬金色皇冠＋糖果絞紋卡面（600×900）。
  - 左右箭頭：糖果造型 128×128 原圖、36px 顯示。音效／靜音／回到頂端：粉色糖果奶油金邊（128×128、36px 顯示）。
  - 規則標題與「My Prizes」標題：立體草莓奶油棒棒糖（36px）；規則編號 01／02／03 用透明立體玫瑰花圈（160×160、25px 顯示），深莓色 10px 數字。
  - 主按鈕與 Shop 鍵文字為白色。
  - 選包舞台有兩陣暖金色光粒緩慢飄過（動態，減少動態設定時停止）。
- 規則第一條：「You can open card packs during the event period.」
- 待補：商城四方案商品圖目前共用一張。

## 七、新活動：Christmas Star（聖誕星願）

- 入口：`event/20261204_christmas_star/index.html`；CMS 各版 `christmas-star.html`。最大 480px 置中 H5，公開 EN／KO／TH。
- 截圖：`04_活動頁/20261204_christmas_star_390_first.jpg`／`_full.jpg`、`cms_v3_christmas-star_1440.jpg`。
- 首屏由上而下：語系列＋音效鍵 → 主標 → 舞台（置中放大的三層禮物聖誕樹，樹頂星點亮；**預設掛滿 12 個編號禮物：上 3、中 4、下 5**，可調整為 3～12 個；主持人角色在右側，禮物與編號在人物前方）→「Draws left 10」次數牌 → 2×2 按鈕：**DRAW／Auto ×10／Skip／Shop Now** → Winners 跑馬燈（目前為 Demo 遮罩資料）。
- 開獎：木質結果吊牌由上方落下、兩條長繩延伸到舞台頂端，停在舞台左側（避開右側主持人）；多抽時分頁查看。
- 主持人動態（最終版）：待機以慢呼吸為主，穿插輕擺、招手、歪頭眨眼、介紹樹或踏步；開獎期待輪替「胸前握拳」與「正面合掌」，揭曉後歡呼／小跳／拍手。12fps。Figma 只需放靜態關鍵姿勢，動態以線上版為準。
- 輔助按鈕：回到頂端、左右箭頭、分享底座改用紅金絨布款（IMG055），其他活動不變。
- 背景音樂《Christmas Story》，歡呼女聲在歡呼動作指定格播放。
- 規則第一條：「You can open gifts during the event period.」

---

## 八、官網（D 版＝正式站 www.mootech.asia）

- 截圖：`05_官網/D_zh_1440/`、`D_en_1440/`、`D_zh_390/`（每個區塊一張，檔名依頁面順序），另附 A／B／C／E 首屏 `*_zh_1440_first.jpg` 供對照。
- 正式站只發布 D 版；下表文案 A～E 共用（A／B／C／E 已同步文案，版面未另改）。

| 區塊 | 最新內容（zh／en） |
|---|---|
| 瀏覽器標題／分享標題 | 中文頁「MOOTECH｜全方位 IT 解決方案，佈局先機」；英文頁「MOOTECH \| Complete IT solutions, one move ahead.」 |
| 首屏徽章 | 「創立於2012 · 新加坡 · 台灣」／「SINCE 2012 · SINGAPORE · TAIWAN」 |
| 首屏主標 | 「全方位 IT 解決方案，／佈局先機」（兩行，第二行漸層）／「Complete IT solutions, / one move ahead.」 |
| 首屏內文 | 「面對快速變動的市場，IT 不只是後勤支援，更是企業領先的關鍵。我們以全局視角為您打造完整的科技基礎建設，協助企業預見趨勢、超前部署，在數位轉型浪潮中始終快人一步。」 |
| 首屏方案摘要 | 「6 大方案」→「六大解決方案」／「Six core solutions」 |
| 解決方案 | 副標「提供六個服務模組，可獨立導入，也能組合成完整的 IT 基礎架構解決方案。」；移除所有「內容待確認」標籤與「（暫定）」；「服務細項與線路類型」改名「國際線路」；直播串流新增註記「* MOOTECH 僅提供串流技術；客戶須自行取得所在地區的合法執照與轉播版權，並遵守當地法規。」；全站移除「中國」相關線路描述（改為「東南亞區域優化線路」） |
| 為什麼選擇 MOOTECH | 同上，移除「中國頂尖電信供應商」描述 |
| 關於我們 | 年份牌 2016 → **2012**；兩段內文改為「MOOTECH 於 2012 年在新加坡成立總部，2016 年設立台灣分公司…」與「我們建置亞洲區域優化線路，並在香港、馬來西亞、新加坡與日本等核心網路交換中心直接對等互聯（Peering）…」；「6 大」改「六大解決方案」 |
| 願景 | 標籤「VISION · INNOVATION」、標題「MOOTECH 願景／MOOTECH Vision」；**只保留一段願景全文，文字撐滿卡片寬**；原本的三主題圖文輪播移到「團隊文化」 |
| 團隊文化 | 新介紹文（擅長以創新思維解決並維護複雜 IT 基礎設施…）；下方接三主題輪播（明亮的辦公空間／大家工作努力辛苦之餘，也是要吃吃喝喝／知識分享與共同成長，含左右切換鍵） |
| 員工福利 | 中文不變；英文標題改「Annual Leave」「Learning and Development」「Flexibility & Culture」與對應說明 |
| 加入我們 | 原「人才招募／Careers」全站改名「加入我們／Join Us」（導覽列、區塊標題、聯絡區小標）；標題靠左；導覽列「加入我們」錨點指向願景區 |
| 聯絡我們 | 表單送出鍵旁加 Cloudflare Turnstile 驗證框（桌機在送出鍵旁、手機在送出鍵上方，高 70px）；欄位加長度上限；送出中按鈕停用態；LinkedIn 改連 MOOTECH 公司頁 |
| 語系 | 依訪客地區自動選語系（台灣→中文，其他→英文），手動切換會記住；切換在頁內即時完成、不重新載入 |

---

## 九、BO 後台

截圖：`06_BO後台/`。沿用既有「賽博霓虹」元件庫，無新視覺語言。

1. **促銷管理 › 商城系統 › 新分頁「Mall purchase records／商城購買紀錄」**（在「商城清單」右側）
   - 搜尋列：會員帳號／活動名稱／訂單號碼／日期（起訖）＋搜索＋匯出 Excel。
   - 表格：Member account 會員帳號／Campaign name 活動名稱／Date 日期／Order number 訂單號碼／Purchase item 購買項目／Amount 金額；無資料顯示「沒有數據」；底部「共 N 筆」。
   - 匯出目前只跳提示（佔位）。
2. **平台管理 › 用戶設置 › 用戶列表「Actions／操作」**：由畫面中央的彈窗改為**貼著按鈕下方展開的下拉選單**，項目：Edit profile／Edit active status／Reset password／Kick out（紅字）／Login info。

---

## 十、附件結構（figma-handover-20261207.zip）

```
01_CMS商城/      八個入口商城頁（卡包整頁、聖誕首屏）＋獎項清單彈窗（卡包／幸運轉盤）
02_CMS商城紀錄/  八個入口的購買紀錄、抽獎紀錄
03_CMS側欄/      v3 桌機側欄（Event 區、我的帳戶區）、v2 手機選單抽屜
04_活動頁/       六款活動 390 首屏＋整頁、v3 內嵌兩款新活動 1440
05_官網/         D 版中文 1440／英文 1440／中文 390 逐區塊截圖、A／B／C／E 首屏
06_BO後台/       商城購買紀錄、用戶列表操作下拉
```

## 注意與未涵蓋

- 角色動畫（Christmas Star 主持人、各活動吉祥物）以線上版為準；Figma 只需靜態關鍵畫面。
- 商城、商城紀錄、獎項資料、Winners 跑馬燈皆為前端佔位／Demo 資料，未串接後端。
- 截圖以英文為主；韓文、泰文長字串請以線上版切換語系檢查（泰文標籤最長）。
- 各版其他外觀主題（skin）未逐一截圖，請以預設外觀為準。
