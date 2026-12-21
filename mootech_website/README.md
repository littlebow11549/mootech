# MOOTECH 官網

單一檔案 `index.html`，內含五個設計版型，右側浮動按鈕可即時切換比較（手機版在底部）。

| 版型 | 走向 | 適合 |
| --- | --- | --- |
| A 企業信賴 | 延續原站藍白、資料中心走廊主視覺、卡片式解決方案 | 重視穩定與信任感的企業客戶 |
| B 網路維運中心 | 深色主控台、等寬字、節點連線動態、Bento 版面 | 強調網路與資安技術實力 |
| C 瑞士網格 | 純白、巨型字體、12 欄網格、單一青綠色 | 品牌辨識度、國際感，不依賴照片 |
| D 未來光感 | 純黑、玻璃擬態、品牌漸層大標、粒子雙螺旋、旋轉光框 CTA | 旗艦級科技感，第一眼衝擊力 |
| E 縱深 | 黑曜石底＋亮青藍主色（#29B6E8）、首屏影片輪播（黑曜石盾＋熊北招聘）、捲動時封包穿越四層防線、吉祥物熊北點綴 | 強調資安與品牌親和力 |

- 切換方式：右側按鈕、鍵盤 `1`～`5`，或網址 `#design-a` ～ `#design-e`
- 右下角客服「MOO 小熊」：五個版型共用，選擇題式對話（求職者／需求方／其他），可語音回答，最後整理成郵件寄出
- 載入時語系：使用者按過 EN／中文按鈕，就沿用上次的選擇（瀏覽器 localStorage `mootech-lang`，同網域各頁共用），不再查詢地區；否則向 Cloudflare 的 `/cdn-cgi/trace` 查訪客所在地，`loc=TW` 顯示中文，其他地區、查詢失敗或 1.5 秒內沒回應都顯示英文；結果出來前頁面先隱藏（最多 1.5 秒）。`/cdn-cgi/trace` 只有網站經過 Cloudflare 代理時才存在，GitHub Pages 直連或本機預覽都會顯示英文。
- 中英切換：按鈕就地替換文字、不換頁（網址與捲動位置不變）；中文版 `/`、英文版 `/en/` 仍保留，供分享與搜尋引擎使用（部署時由 `tools/build-en.py` 自動產生）。翻譯來源是元素的 `data-en` 屬性與 `index.html` 的 `EN` 字典
- 響應式：桌機、平板、手機皆支援，手機版有漢堡選單
- A–E 皆有符合各版風格的回頂按鈕，滑至頁面下方顯示並避開客服；C 版服務場景固定於視窗，往下捲動依序橫向看完五張圖後接續頁面。
- A–E 皆有完整人才招募流程：選單 → 扁長全景 Banner → Let’s Go → 該版願景 → 團隊文化 → 員工福利；A–D願景改為左文右照片三主題輪播，ABC保留為什麼加入六卡，僅D移除六卡，E保留原熊北願景與六卡。A–D招募區共用白天高樓滿寬Banner與四個單行職缺卡片，配色與卡片各依版型風格；E保留原熊角色Banner與既有四職缺。Let’s Go仍導向各版願景。
- 各版全球據點均有明確主標題；方案諮詢、E 版網路防線／合作流程／MOOTECH 概況及招募各區均有可識別標題。
- 聯絡區不顯示 Facebook 或 104 圖示；各版保留「查看職缺」文字連結，統一連至 MOOTECH 104 公司頁（`RECRUIT_URL`）。
- 首頁動態視覺（走廊、節點網路、直播波形、地圖）為程式繪製
- 地圖上的資料中心位置（香港、新加坡、東京）是示意，請確認實際據點後修改 `index.html` 中的 `PINS`
- 各版聯絡表單統一為單欄：公司名稱（選填）、聯絡人、電子郵件、聯絡電話（選填）、簡單描述需求（選填）；聯絡人與電子郵件必填，按鈕為「送出需求」。
- 客服求職、服務諮詢及其他留言的最後聯絡表單，直接共用目前版型官網表單的欄位設定，包含中英文標籤、順序、必填／選填、輸入類型及送出按鈕；服務需求帶入官網時保留五欄資料。
- 各版聯絡表單在「送出需求」旁加上 Cloudflare Turnstile 驗證（桌機按鈕靠右、驗證在左；手機寬度 ≤560px 時驗證改在按鈕上方，區塊固定 70px 高）；目前使用 Cloudflare 測試 sitekey `1x00000000000000000000AA`（永遠通過，元件會顯示測試用紅字），上線前需換成正式 sitekey。前端取得 token 後才會送出，token 隨表單送到寄信 API；需由 API 以 secret key 呼叫 siteverify 驗證才有實際防護效果。
- 官網聯絡表單按「送出需求」時，以 JSON `POST` 到 `SEND_EMAIL_URL`（目前 `https://www.mootech.asia/api/v1/send_email`），欄位 `company`（≤200）、`name`（必填，≤100）、`email`（必填，email 格式）、`phone`（≤30）、`message`（≤5000）與 `cf-turnstile-response`；HTTP 2xx 視為成功並清空表單，其他狀態、網路錯誤或 15 秒逾時顯示失敗並保留內容，每次送出後重設 Turnstile。API 是內網 HTTP 位址：從 HTTPS 網站（例如 GitHub Pages）送出會被瀏覽器當成混合內容擋下，從公開網站連到內網位址也受瀏覽器的私有網路存取限制；API 需回應 CORS 預檢（允許 `Content-Type`）。
- 客服可整理內容後開啟郵件，寄到 contact@mootech.asia（人資信箱待提供）。

## 獨立版型資料夾（design-a～design-e）

由 `python3 tools/split-designs.py --force` 從根目錄 `index.html` 拆出五個獨立網站，各自只含一個版型、不含版型切換器：

| 資料夾 | 內容 |
| --- | --- |
| `design-x/index.html` | 該版型 HTML、共用圖示、客服（D 依現行設定隱藏客服） |
| `design-x/style.css` | 只保留該版會命中的樣式；切換器樣式與未用動畫已移除 |
| `design-x/script.js` | 固定為該版型；其他版專屬互動段落已移除 |
| `design-x/assets/` | 該頁實際引用的圖檔／影片副本（登錄在 `design-x/ASSET_MANIFEST.json`） |
| `design-x/robots.txt`、`sitemap.xml` | 該版中英文網址 |
| `design-x/en/` | 英文頁，由 `tools/build-en.py` 產生（不提交） |

- 根目錄合併頁（含切換器）、`/en/`、`/d/` 保留不變。拆分後兩份內容需各自維護；以 `index.html` 重新拆分會覆蓋資料夾內的修改。
- 資料夾內的 `robots.txt` 只有在該資料夾單獨部署成網域根目錄時才會被爬蟲讀取。
- 素材副本由 `tools/check-design-assets.py` 檢查，經根目錄清單的 delegates 由 `python3 tools/assets.py check` 一併執行。

### 發佈到其他網址

```
python3 tools/publish-design.py d https://www.example.com/ --api-domain https://api.example.com --sitekey 0x4AAAAAAA...
```

- 產生 `dist/design-d-www.example.com/`（`dist/` 不提交），把裡面的內容上傳到該網址的根目錄即可；也可發佈到子路徑，例如 `https://www.example.com/site/`。
- 工具會先產生英文頁、檢查素材副本，再複製資料夾（排除 `ASSET_MANIFEST.json`），把 canonical、hreflang、og:url、og:image、twitter:image、JSON-LD、`robots.txt`、`sitemap.xml` 的網址換成新網址，最後確認沒有殘留舊網址、頁面引用的檔案都存在。
- 必填 `--api-domain`（寄信 API 網域，只填 `https://網域`，路徑 `/api/v1/send_email` 沿用）與 `--sitekey`（Cloudflare Turnstile site key）：輸出中 `script.js` 的 `SEND_EMAIL_URL` 與中英文頁的 `data-sitekey` 會換成傳入值。網站為 HTTPS 時 API 也必須是 HTTPS；API 與網站不同源時需回應 CORS，sitekey 需在 Cloudflare 允許發佈網域。
- 只改輸出資料夾，不改 `design-x`。輸出資料夾已存在時需加 `--force`；`--out` 可指定其他位置，在專案內時只能放在 `dist/` 底下。
- 依地區切換語系需要網站經過 Cloudflare 代理；沒有的話所有訪客都會先看到英文。

## 線上瀏覽

部署於 GitHub Pages：https://mootech-asia.github.io/mootech_website/


## 效能

- 動畫：畫布只在畫面上看得到時繪製，並限制幀率（走廊 24fps、節點與波形 30fps）；被照片蓋住或捲出畫面就停止。CPU 核心數或記憶體 ≤ 4、或開啟省流量模式時自動降載
- 圖片：WebP 多尺寸（一般 480/800/1280、全寬 960/1440/1920），全部延遲載入，沒在看的版型不下載；首頁輪播圖輪到前一張時才下載
- 字型：思源黑體只下載頁面用到的字（`index.html` 中 Noto Sans TC 連結的 `text` 參數）；改動中文內容後需重新產生
- 字型樣式表非同步載入，不阻擋首次繪製
- 動畫只動 transform / opacity；畫面外的區塊延後渲染（content-visibility）
- 支援 `prefers-reduced-motion`：系統開啟「減少動態」時停止所有動畫

### Lighthouse（本機實測）

| 版型 | 手機效能 | 桌機效能 | 無障礙 / 最佳實務 / SEO |
| --- | --- | --- | --- |
| A | 100 | 98 | 100 / 100 / 100 |
| B | 97 | 99 | 100 / 100 / 100 |
| C | 100 | 100 | 100 / 100 / 100 |
| E | 91～97 | 100 | 100 / 100 / 100 |

GitHub Pages 的快取時間固定為 10 分鐘，若要更長需另外接 CDN。

## SEO 與分享

- 預設 D 版社群分享縮圖：`assets/images/mootech_website_IMG141_design-d-social-zh.jpg`，英文版 IMG142（皆 1200×630）；舊 `assets/og.jpg` 保留相容網址。
- D 版專屬分享網址：`https://mootech-asia.github.io/mootech_website/d/`（英文 `/en/d/`），點開優先顯示 D 版，不受舊的版型偏好影響。分享平台無法依 `#design-d` 辨別版本，請使用專屬網址；平台已快取的舊連結預覽可能需重新分享或刷新。
- `python3 tools/build-en.py` 同時生成英文版與中英文 D 版專屬入口，三個生成頁面均不手動維護。
- 結構化資料（Organization）、canonical、hreflang、`sitemap.xml`、`robots.txt`
- 正式網域上線時，把 `index.html`、`tools/build-en.py`、`sitemap.xml`、`robots.txt` 中的 `https://mootech-asia.github.io/mootech_website/` 換成正式網址

## 維護工具

| 指令 | 用途 |
| --- | --- |
| `python3 tools/optimize-images.py` | 換照片後重新產生 WebP |
| `python3 tools/update-font-subset.py` | 改動中文內容後更新字型子集 |
| `python3 tools/build-en.py` | 本機產生英文版（部署時自動執行） |
| `python3 tools/publish-design.py d https://www.example.com/ --api-domain https://api.example.com --sitekey <key>` | 產生可發佈到其他網址的版型副本（輸出到 `dist/`） |
| `python3 tools/make-loop.py 影片.mp4 --name e-hero-2` | 把 E 版首屏影片做成無縫循環並產生對齊的靜態圖（說明見 `assets/video/README.md`） |
| `node tools/map-mask.mjs` | 重新產生地圖點陣（需先安裝檔案開頭註明的套件） |

## 素材管理

- [跨 repo 素材目錄與製作標準](docs/ASSET_STANDARD.md)
- [素材編號、用途與規格清單](docs/ASSETS.md)
- 檢查：`python3 tools/assets.py check`；更新清單：`python3 tools/assets.py catalog`。
- 新功能製作清單：`python3 tools/assets.py brief --name 功能英文名稱`，有既有玩法範本時優先沿用範本。
網站正式圖片位於 assets/images/，影片位於 assets/videos/；現行照片和首屏影片原稿位於 source/images/、source/videos/。品牌原稿包保留 brand/ 的跨 repo 引用路徑，重複 ZIP 已移除。網站發布包不含 source、brand 或製作工具。換照片／影片時工具依 ASSET_MANIFEST.json 查出對應編號檔名，交付後核對規格並更新指紋。

## 協作與交接

Codex／Claude 接手請先讀 [CLAUDE.md](CLAUDE.md)、[AGENTS.md](AGENTS.md) 與 [HANDOFF.md](HANDOFF.md)。每次工作完成後更新交接紀錄、驗證範圍、發布狀態及待辦，避免依賴個別對話記憶。

A 招募形象圖採全身同藍極簡平面插畫，E 採熊北立體情境圖，兩版各有七個獨立場景與專屬全景 Banner；B／C 保留既有核准人物圖，D 改用無人物的光感科技圖示。製作與素材規格見 docs/art/a-e-character-redesign.md。

- A–E服務項目皆含軟體開發示意區與圖片，文案為需求規劃、介面設計、功能開發三項，已移除「內容待確認／暫定」等字樣（中英文同步）。
- 六張服務卡片桌機三欄兩列、平板兩欄、手機單欄；每版只保留一個「查看詳情」按鈕，統一展開／收合完整服務內容，支援鍵盤操作。E服務區不再強制捲動切換。

A–D願景照片輪播使用辦公空間、聚餐、知識分享三張照片，文字與圖片同步，每6秒輪播並保留三個主題切換點；前後箭頭、頁數與播放／暫停按鈕已依要求移除；E不套用本次變更。辦公室已替換為使用者提供的正式照片；網頁用IMG179為WebP 1600寬（原始無損PNG 2282×1514保存於SRCIMG057）。

A–D招募Banner下方提供四個職缺連結（基礎架構、NOC/DevOps、軟體開發、技術專案經理）；D Banner為白天高樓景觀。願景輪播底邊顯示與6秒播放同步的滿寬進度條。A／C淺色地圖移除節點／流量貼圖光暈及線路底光，保留連線動畫。E不套用本輪變更。

A–D輪播已移除文字區頁碼與下方主題切換點，只留自動輪播與底邊進度條；現有照片輸出最高品質原尺寸JPG。職缺區只保留可點擊的單行職稱；D首屏方案摘要補足六圖示與六大方案。新辦公室已由ZIP取得並採無損PNG替換，詳見docs/art/culture-jpeg-export.md。

招募區內容共用，視覺依版本：A藍白、B深色維運控制台、C白底網格與青綠、D光感科技；E保留原樣。A–D共用白天高樓Banner與四職缺。

最新：E版願景也同步三主題圖文輪播與底邊進度，採E深色圓角／青藍樣式；辦公室共用IMG179無損PNG。僅替換E願景區，E其他熊角色、招募Banner與六卡保留。

最新輪播操作：A–E願景移除進度條，改為左右箭頭，保留6秒自動輪播與暫停行為。站內錨點點擊時先展開目前版型的延後排版，再一次平滑捲動到目標，避免捲後校正回彈；初次載入仍保留延後排版。

最新招募排序：五版整個人才招募標題／Banner／四職缺移至員工福利正下方，移除Let's Go按鈕；選單仍導向同版招募區，不再使用Banner→願景導引。

圖檔壓縮（2026-11-26）：願景插畫21張（IMG134–140、144–157）由PNG改為WebP（品質92、透明度無損），辦公室照片改為WebP 1600寬，聚餐／知識分享改用原始WebP。各版捲完整頁的圖片下載量：A–C約5.4–5.7 MB→0.8 MB、D 4.3→0.4 MB、E圖片6.8→1.1 MB（另有首屏影片3.3 MB）。產生工具 `prepare-variant-characters.py`、`prepare-slender-scenes.py` 已改輸出WebP。
