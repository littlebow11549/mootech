# mootech_website — Codex／Claude 交接

**2026-12-14｜派工鐵則**　先讀[固定派工順序與工單](MODULAR_WORKFLOW.md)。總監依第 7 節分派，新增工作歸既有部門，逐項回報百分比與證據。僅更新流程文件，未改產品程式或素材。

## 2026-12-14｜跨 repo 模組分工開工規則

- 下一個接手對話先讀 [AGENTS.md 的跨 repo 鐵則](AGENTS.md#跨-repo-開發鐵則中央模組分工與交接2026-12-14)。中央拆單並認領路徑；代表樣先驗，新設計先在原對話預覽，再量產、獨立複核和交接。
- 規則提交：`1f3feb90ed10`。已從預設分支回讀確認同版規則；只更新開工與交接文件，不改程式、玩法、素材或發布設定。下一件工作先寫模組工單。

更新日期：2026-11-20（Asia/Taipei）。適用本 repo 與同組專案協作；專案規則以 CLAUDE.md、AGENTS.md 與使用者最新指示為準。

## 開始前必讀

1. 先讀根目錄 `AGENTS.md`、`CLAUDE.md`，再讀本文件；素材工作另讀 [統一素材標準](docs/ASSET_STANDARD.md)、[用途清單](docs/ASSETS.md) 與根目錄 `ASSET_MANIFEST.json`。
2. 執行 `git status --short`、`git branch --show-current`、`git log -5 --oneline` 並核對遠端。先檢視未提交差異，不能把其他人的修改當成廢檔。
3. 依任務閱讀實際程式和相關子目錄規則；此交接是狀態快照，不取代 Git、設定或使用者的新指示。

## 跨 repo 導覽

| Repo | 用途 | 目前預設工作分支（2026-11-20 快照） | 交接文件 |
|---|---|---|---|
| cms_system | 多版本 CMS 預覽與四款活動 | `main` | [接手說明](https://github.com/mootech-asia/cms_system/blob/main/HANDOFF.md) |
| mootech_website | MOOTECH 官網 A～E、中英文及品牌來源 | `claude/inspiring-hypatia-rpjq0j` | [接手說明](https://github.com/mootech-asia/mootech_website/blob/claude/inspiring-hypatia-rpjq0j/HANDOFF.md) |
| bo_system | 第三方支付後台介面原型 | `claude/web-deployment-url-yvya4o` | [接手說明](https://github.com/mootech-asia/bo_system/blob/claude/web-deployment-url-yvya4o/HANDOFF.md) |
| Informatica-Administrator | Node 監控入口與設計交付頁 | `main` | [接手說明](https://github.com/mootech-asia/Informatica-Administrator/blob/main/HANDOFF.md) |

接手時重新查 `gh repo view mootech-asia/<repo> --json defaultBranchRef`；不可假設四個 repo 都以 main 作為預設分支或有相同部署設定。

## Codex／Claude 協作規則

- 使用者的新指示優先；依 repo 的現有授權工作，不把另一個 repo 的發布授權或技術選型直接套過來。
- 同一 repo 同時作業時，各用獨立 worktree／工作分支並約定負責檔案；若共用 main，必須串行提交。不得同時改同一份 manifest、共用引擎或 lockfile。
- 開工先說明本次範圍；提交前重新查看遠端與本機差異，只提交本次工作。遠端前進時先整合並重驗相關項目，不強制推送、不改寫別人的已發布提交。
- 不使用 reset／clean 或刪檔清空他人的工作；遇到不明修改先保留，透過 Git 差異判斷來源。未經使用者明確要求，不另派 subagent。
- 不修改 GitHub 環境保護、部署允許分支或審核條件來繞過發布失敗；記錄阻塞與原始錯誤。
- 不提交密碼、token、實際使用者資料或產生的資料庫。技術註解只記必要限制，工作歷程寫交接紀錄或 commit。

## 共用素材維護

- 正式素材按 images／music／sounds／effects／3d 分類；有實檔時才加 videos、fonts。新檔採專案或活動前綴＋分類編號，原稿與正式檔分離。
- `pathPolicy: contract` 是已登錄的公開／動態／品牌相容路徑，並不表示那些檔案已改成新檔名；先追引用再決定是否搬移，不複製一份圖只為了湊命名。
- manifest 是登錄來源，`docs/ASSETS.md` 是產生的清單。改素材時先驗尺寸、透明、動畫、UV／音量，再更新指紋及規格；`catalog` 不會替你自動驗收新圖或補算交付指紋。
- 同玩法換圖必須維持畫布、錨點、比例、UV、動畫時間；色票另調 CSS。更改骨架、輪廓或玩法需要工程配合。
- 四個 repo 的 `docs/ASSET_STANDARD.md`、`tools/assets.py`、`.github/workflows/asset-standard.yml` 目前內容一致。若改共用標準或 checker，需同步四份並在各 repo 驗證；單一專案細節留在自己的交接文件。

```bash
python3 tools/assets.py check
# 只有登錄資料變更時才重新產生清單：
python3 tools/assets.py catalog
# 新功能需要製作清單時：
python3 tools/assets.py brief --name feature_name
```

## 每次工作結束的交接要求

每次工作結束都更新本 repo `HANDOFF.md` 的「工作紀錄／下一步」，並同步必要的 README／入口連結；跨 repo 修改則更新各受影響 repo。記錄能由 Git、CI 或實際操作證實的事，不以聊天記憶當證據。

- 寫明做了什麼、改動檔案／功能、程式基準提交、目前分支、測試指令與結果、部署 run／失敗原因。
- 區分已完成、進行中、阻塞、未驗證與下一個可執行步驟；CI 素材檢查通過不等於業務、視覺或實機已驗收。
- 文件不放容器專屬暫存路徑或秘密。只有文件／規則變更時檢查差異與連結，不因此跑全站建置或瀏覽器；runtime 素材改動才按影響範圍做畫面及功能回歸。

交接紀錄格式：

```text
日期／負責者：
任務與狀態：已完成／進行中／阻塞
工作分支／程式提交：
修改範圍：
驗證指令與結果／CI 證據：
發布狀態／阻塞原因：
未驗證與下一步：
```

## 本 repo 結構與修改範圍

- `index.html`：A～E 五種版型、中文內容、EN 翻譯字典、Canvas／CSS 動態及客服介面。網址 #design-a～#design-e 可切換版型。
- `tools/build-en.py`：由 index.html 產生忽略提交的 en/index.html；改文案／路徑後要重新產生英文頁，不能只改生成檔。
- `assets/images/`、`assets/videos/`：編號正式交付；`source/images/`、`source/videos/` 是現行來源。
- `brand/moo-bear/`、`brand/moo-rabbit/`：跨 repo 參考的品牌原稿包，保留內部檔名與設定。重複 ZIP 已移除，不再新增兩份相同品牌包。
- `tools/asset_paths.py` 依 manifest 的 previousPath 對應照片／影片製作槽位；新增輸出槽位需先登錄，不能繞過編號另產生舊路徑素材。

## 本機與相關驗證

```bash
python3 -m http.server 8000
python3 tools/assets.py check
# 改中文版內容／網址後：
python3 tools/build-en.py
```

圖片／影片改動才使用 optimize-images.py／make-loop.py；不要為了整理文件反覆壓縮正式素材。換圖後測 A～E × 中文／英文 × 手機／桌機，尤其 srcset、影片 poster、客服動態貼圖與相對路徑。CI 只做登錄檢查，不代替實際畫面。

## 發布與待辦

- 預設分支為 claude/inspiring-hypatia-rpjq0j；deploy-pages.yml 也接受 main。推送前查目前遠端與 workflow，不擅自改預設分支。
- 部署時先生成英文頁，再排除 source、brand、tools、docs 等原稿／製作資料，只發布實際網站檔案。
- 聯絡表單及客服的聯絡動作仍以 mailto 為主；不能視為寄信後端已串接。資料中心位置與信箱等正式內容仍須業務確認。
- 下一步修改網站時沿用當前版型／token，不因素材重新分類改動布局；新增品牌素材先查是否已有可用原稿與授權。

## 工作紀錄／下一步

**2026-12-14｜部門技能前查**　先讀[共同工單與技能檢查](MODULAR_WORKFLOW.md#skill-check)，再按第 7 節選用本案指引。中央統籌、文件維護與品質複核依序處理。此次只整理開工入口和分工文件，依現有規格核對差異、連結、技能對應及工單欄位，未變更程式、素材或發布設定，未做產品實機驗收。下一張工單從技能前查開始。基準 `claude/inspiring-hypatia-rpjq0j@5e3d9ebe4a`，本次文件提交見本檔 Git 紀錄。

- 2026-12-14／Claude：新增 `docs/DEPARTMENTS.md` 部門分工制度（中央核心＋①設計系統②版面頁面③互動動效④美術⑤內容多語⑥品質驗收），CLAUDE.md、AGENTS.md 加入必守說明；四個 repo 同步。純規則文件，未改 runtime。

- 2026-11-20：素材整理基準 [commit a02ac85](https://github.com/mootech-asia/mootech_website/commit/a02ac85c92277ff04ebe46997640c2297d4aff00)；分支 `claude/inspiring-hypatia-rpjq0j`。這是程式／素材基準，不是本文件未來的最新版本號。
- 本 repo 層級登錄 129 項素材；[素材 CI](https://github.com/mootech-asia/mootech_website/actions/runs/44700777426) 已通過。
- 已完成：跨 repo 標準、用途清單、缺檔／編號／指紋檢查與協作入口。現有 contract 路徑仍保留，沒有宣稱所有舊檔都已改名。
- 本次交接補齊：本文件、Claude 閱讀入口及每次完工更新交接的規則；本次僅修改文件，不改 runtime 或部署保護設定。
- 前一輪有相關手機／桌機與語系操作驗證；本次未重新跑 UI／實機或後端驗收。接手改 runtime 時依上述指令與影響範圍重測，不把舊結果當成新驗收。

### 2026-11-25／Codex：品牌小綠人與客服去吉祥物

- 狀態：已完成實作；工作分支 `codex/brand-green-motion`，基準 `1557ee6`。使用者明確要求無五官，最終稿所有頭部均為光滑無眼、鼻、嘴；主色參考 Logo 黃綠 `#B6D24B`。
- D 版願景與六張文化卡改為七組透明 GIF（各 237×237、4 幀、1.4 秒循環）；新增減少動態偏好的靜態 PNG 與暫停按鈕。原稿 SRCIMG006、正式 IMG119–132、製作說明 `docs/art-green-motion.md`、重製工具 `tools/build-green-gifs.py`，已登錄清單與指紋。原稿留白不等距，工具使用人工核對的列界避免裁入鄰列道具。
- 共用客服移除所有人物頭像、視訊人物、吉祥物貼圖與熊表情字元，改用中性耳機圖示與 MOOTECH 客服名稱；舊圖保留原有公開路徑，客服不再載入。
- 驗證：`python3 tools/assets.py check` 通過 144 項素材；`python3 tools/build-en.py` 通過；`git diff --check` 通過。所有 inline JS 經 Node 語法檢查。
- Playwright／Chromium：A–E × 中英文 × 1440 桌機／390 手機（20 組）確認客服開啟、縮小與重開；客服內圖片與 SVG use 引用為 0，無 pageerror。D 版七組圖載入成功；暫停切換靜態、英文減少動態偏好使用 PNG 均通過。已目視核對無五官原稿、透明黑底合成與 GIF 幀裁切。
- 發布狀態：本次交付工作分支／PR，尚未合併或部署正式 GitHub Pages。下一步由使用者檢視角色風格及四關鍵幀循環節奏後合併；未以素材檢查宣稱已正式上線。客服沿用 mailto，未新增寄信後端。

#### 發布追記（使用者已授權上線）

- PR #1 已合併，正式 runtime 提交 `393cd3eaf6c0656e2915c7433c17d901d6482e9c`；分支 `claude/inspiring-hypatia-rpjq0j`。
- GitHub Pages 首次部署因上傳後 artifact metadata 暫時回傳 0 件而失敗；重跑同一 run 的失敗工作，第 2 次成功：[部署紀錄](https://github.com/mootech-asia/mootech_website/actions/runs/45361403197)。未修改環境保護或發布允許分支。
- 正式站 HTML 已含新功能，七支 GIF 下載指紋逐一符合 manifest。正式站 Chromium 驗證七組圖片載入、暫停切換、客服開啟及 3 個初始選項、無吉祥物圖片／人物引用、英文 reduced-motion PNG；無 pageerror。
- 已上線：https://mootech-asia.github.io/mootech_website/#design-d 。下一步：使用者檢視正式動畫效果；無待解部署阻塞。

### 漸層角色與動畫流暢度修正

- 使用者要求至少 12 fps、每個角色獨立出圖，並選定新青藍→薄荷→黃綠漸層、無五官造型。已改用單一核准原稿 SRCIMG007 與連續網格骨架動畫；不再裁切四關鍵幀拼圖。
- 七組 GIF 各 320×320、40 幀、2 秒，全部幀間隔 50ms（20 fps）。驗證每對相鄰幀含循環接點均不同；週期往返會重訪相同姿勢，不宣稱所有循環姿勢唯一。各情境另輸出獨立 PNG，沿用正式 IMG119–132 路徑並更新指紋。
- 工具 `tools/build-green-gifs.py`、`tools/gradient-motion.html` 可獨立重製；原稿、正式圖及規格已登錄。素材 check 通過 145 項、英文生成與 diff check 通過；D 版載入與暫停／reduced-motion／客服回歸另以 Chromium 驗證。
- 本輪使用者已選定造型，沿用本聊天上線授權發布；部署結果以下方追記為準。
- 發布完成：runtime `0d46667`；[Pages run 45363074494](https://github.com/mootech-asia/mootech_website/actions/runs/45363074494) 首次成功。正式站七支 GIF 與七張獨立 PNG 均逐檔下載比對指紋。使用者可於 D 版查看新造型與 20 fps 動畫。

### 回到頂端避開客服

- 將 D 版回到頂端移至左下安全區，與預設右下客服分開；客服展開時隱藏，縮小客服拖到左下時，回頂按鈕自動改到右側。監聽客服狀態／位置／尺寸與視窗變化。
- Chromium 回歸：390／1440 × 中英文，驗證來電小窗、左側已拖曳縮小入口、開啟／縮小客服與回頂點擊，無重疊、無 pageerror。英文頁生成與 diff check 通過。沿用上線授權發布。

### 情境動作與角色一致性修正

- 前版使用同一張揮手圖變形、加不同圖示，未滿足不同情境的姿勢／角度要求。使用者再次指定必須保留 SRCIMG007 的無五官、一體平滑手腳與漸層，不可增加可見關節。
- 已以該角色分別編製六張獨立情境原稿 SRCIMG008–013：雙人相向擊掌、斜後側白板講解、側面坐姿打字、跨步回身帶位、斜側坐姿舉杯、正面屈膝雙手啞鈴；願景沿用原角色。各原稿另作相應局部連續網格動畫，不再共用揮手底圖。不宣稱為完整 3D 骨架／相機轉動動畫。過程中未採用的模型實驗未提交／發布。
- 正式 IMG119–132 現為 360×360，GIF 各 40 幀／2 秒、每幀 50ms（20 fps）。逐檔驗證相鄰及循環接點有變化，原稿與正式輸出均更新登錄及指紋；素材檢查通過 151 項、英文生成、JS 語法及 diff check 通過。
- 已目視核對六情境黑底對照，身體輪廓與道具接觸不同、無球形關節；D 版圖片載入、動畫暫停、英文減少動態靜態圖與無吉祥物客服以 Chromium 回歸。HTML 圖片加版本查詢，避免舊 GIF 快取。
- 回到頂端避開客服修正 `98e36f9` 已部署成功：[run 45363658238](https://github.com/mootech-asia/mootech_website/actions/runs/45363658238)，本輪保留。角色新版本發布結果以下方追記為準。
- 已發布：runtime `5794e96`；[Pages run 45365740012](https://github.com/mootech-asia/mootech_website/actions/runs/45365740012) 成功。正式 HTML 已使用 `?v=poses2` 新資源查詢，避免瀏覽器沿用先前揮手圖。正式素材逐檔比對指紋與前端回歸結果另由執行紀錄確認。

### 客服漸層與回到頂端持續顯示

- 依使用者截圖移除「暫停角色動畫」按鈕及其腳本／樣式；保留 OS reduced-motion 靜態圖。客服耳機改共用 SVG 漸層，接聽按鈕與縮小入口外圈、光暈、狀態點改青藍 #22B5D6 → 薄荷 #62C5AE → 黃綠 #ACD65E；未恢復吉祥物。
- 使用者反映回頂消失：取消客服展開時隱藏的規則。回頂仍位於左下，若與拖曳入口重疊會換邊；若客服全寬面板占用兩個角落，回頂移至面板上方，並限制在可視範圍。向下捲動超過 480px 時顯示。
- Chromium 390／1440 × 中英文：來電、左側縮小入口、客服展開／收起、回頂持續可見且無重疊、點擊可回頁首均通過，無 pageerror。截圖核對漸層耳機與圓形入口，computed style 確認 SVG gradient 與三色接聽按鈕。英文生成與 diff check 通過；本輪未修改素材檔案。
- 發布完成：runtime `171e167`；[Pages run 45367376978](https://github.com/mootech-asia/mootech_website/actions/runs/45367376978) 成功。先前 run 45366988546 首次讀取 artifact 為 0 件，重跑後同名 artifact 變成 2 件而失敗，故以原有 workflow_dispatch 新開一次完整發布，未更動環境保護或工作流設定。正式 HTML 已核對新漸層與移除暫停按鈕。
- 補驗 390×640、844×390 短視窗／橫向視窗：客服展開時回頂在可視區且不重疊。

### 靜態圖效果檢視

- 依使用者要求，D 版願景與六張文化卡共七處人物，均改為直接載入既有獨立靜態 PNG（IMG120／122／124／126／128／130／132），加 `?v=static1`。不再於這些槽位載入 GIF；不修改角色、姿勢或原稿。
- 中英文、390／1440 寬度以 Chromium 驗證七張 PNG 全部載入且無 pageerror；英文頁生成與 diff check 通過。未改動素材檔案，不需更新素材指紋。
- 發布阻塞修正：兩次新 run 45368776285、45368912912 均在上傳成功後立刻讀到 0 件 artifact。工作流增加唯讀 Actions 權限，並在發布前每 5 秒檢查同一 run 的 github-pages artifact 是否可讀（最多 18 次），遇重名或逾時明確失敗；不調整環境保護。YAML 已解析核對。
- 已發布靜態展示：`b4d6b09`；發布等待修正 `be61495`。[Pages run 45369169514](https://github.com/mootech-asia/mootech_website/actions/runs/45369169514) 已成功，正式中英文 HTML 七處人物全部為靜態 PNG。

### 願景圖與文化卡統一為情境系列

- 使用者要求願景右側圖須與六張文化卡同系列。已按核准角色與團隊圖作參考，製作「雙人互相扶持登階、朝共同星形目標前進」的靜態情境圖，保留無五官、平滑一體手腳、青藍／薄荷／黃綠漸層及相同柔和材質。
- 新增原稿 SRCIMG014、正式 IMG133（640×640 透明 PNG），網站僅替換願景一處引用並加版本查詢；下方六張文化卡保持原有獨立靜態圖。舊願景檔保留路徑，不再於此槽位載入。
- 素材清單／指紋與規格已更新，`python3 tools/assets.py check` 通過 153 項；英文生成與 diff check 通過。Chromium 中英文 × 390／1440 寬驗證新願景與六張卡均為 PNG 且成功載入、無 pageerror；已核對黑底透明與桌機願景區實際截圖比例。
- 已發布：runtime `0915858`；[Pages run 45369969979](https://github.com/mootech-asia/mootech_website/actions/runs/45369969979) 成功。正式中英文願景引用已核對 IMG133，線上 PNG 指紋與交付檔一致。

### 客服依版型配色，E 恢復北極熊

- 使用者要求客服跟各版型變換配色，且 E 恢復既有北極熊。A 為企業藍淺底、B 青藍科技深底、C 純青綠淺底與較直角卡片、D 黑底品牌漸層、E 黑曜石底青綠；耳機 SVG 色標、接聽按鈕、外圈、訊息、選項、輸入欄、光暈與標題同步換色。
- E 重用 IMG007／008 頭像與客服主視覺、IMG012 問候貼圖及 IMG010 完成貼圖；A–D 保持中性客服、不載入熊圖片。切版觀察 data-v 動態加入／移除圖片與貼圖，保留同一段對話；英文相對路徑由既有 build-en 工具生成。
- 淺色 A／C 的標題、訊息、狀態與語音／縮小控制使用深色文字與主題底；深色 B／D／E 保持亮色文字。標題截斷避免遮住縮小按鈕；客服面板尺寸變化也通知回頂避讓邏輯。
- 素材目的與 E 範圍登錄已更新，未改素材檔案指紋。素材 check 通過 153 項、英文生成、JS 語法與 diff check 通過。
- Chromium：A–E × 中英文 × 390／1440（20 組），驗證主題、E 圖片載入、問候貼圖、客服開啟／縮小重開，無 pageerror；驗證對話中 E→D→A→C→B→E 切換，熊圖片／貼圖僅留在 E。另目視各版來電卡片及 A／C／E 面板，回頂顯示／不重疊／點擊回頁首四組回歸通過。
- 發布追蹤：run 45372974948、45373394467 均在 CLI 初次讀到 artifact 後，部署 action 的下一次讀取仍得到 0。原有等待閘門改為連續 3 次（每次間隔 5 秒）可讀，再等待 5 秒才發布，以涵蓋不同 API 節點的同步；仍保留重名／逾時失敗，未變更環境保護。
- 已發布：客服 runtime `cf7e028`，發布穩定等待 `3f01a9c`；[Pages run 45373584158](https://github.com/mootech-asia/mootech_website/actions/runs/45373584158) 成功。正式站驗證 A–E 五套配色切換、E 專屬熊圖片與問候貼圖、切回 A–D 清除圖片，英文 E 圖片路徑亦通過，無 pageerror。

### 2026-11-25：角色稿調整與移除三個合作夥伴

- 使用者要求參考新圖重設角色，並明確不要女性造型。已產出修長、中性偏男性、較寬肩、平直腰胯、無五官、光滑漸層材質的獨立設計稿 SRCIMG015。此檔為設計交付，尚未替換目前七張情境圖；先前女性化生成稿未登錄或套用網站。
- 依使用者截圖移除中國移動／中國電信／中國聯通：A–E 合作夥伴跑馬燈的原圖與複本、無障礙名稱清單、翻譯字典及中英文客服合作夥伴介紹均已移除。中華電信與其餘 9 個品牌保留。三個舊素材保留既有資源路徑，清單標記停用展示。
- 兩排各保留 5 個不同品牌，補足四組循環以避免縮短後跑馬燈露空；減少動態模式各排只顯示首組 5 個、不重複。C 版無間距循環的偏移修正同步設為 0。
- 驗證：素材 check 通過 154 項；英文頁生成、inline JS 語法與 diff check 通過。Chromium A–E × 中英文 × 390／1440：三品牌不出現在 HTML／圖像引用，無障礙清單保留 10 個品牌，每排減少動態顯示 5 個唯一品牌、無 pageerror；正常動畫循環寬度覆蓋各版桌機視窗。
- 已發布合作夥伴移除：runtime `4a13026`；[Pages run 45532237545](https://github.com/mootech-asia/mootech_website/actions/runs/45532237545) 成功。正式中英文 HTML 已核對無三品牌名稱或圖像引用；角色 SRCIMG015 仍為原稿交付，不在網站情境槽位中載入。

### 2026-11-25：依新版人形完整重設網站七張情境圖

- 使用者明確要求以 SRCIMG015 角色重設網站人物圖。已用同一張中性偏男性、小頭身、寬肩直腰胯、修長四肢、無五官、光滑反光漸層形象，分別重畫願景與六張情境圖；不再僅交付角色稿。
- 新原稿 SRCIMG016–022、正式 IMG134–140，各情境有獨立姿勢／角度／道具互動：互助登階、雙人擊掌、白板講解、側坐打字、行走帶位、坐姿舉杯搭配點心、正面雙手啞鈴。均為 640×640 透明靜態 PNG，未新增可見機械或球形關節。製作清單 `docs/art/slender-character-series.md`；原稿包裝工具 `tools/prepare-slender-scenes.py`。
- 已實際替換 D 版七個人物圖片槽位，加入版本查詢。卡片圖片區調為 176×164、願景上限 360×280，配合修長人物辨識；其餘內容、E 版北極熊及各版客服配色保留。舊圖片維持既有相容路徑，未恢復已移除的三個合作夥伴。
- 驗證：素材 check 通過 168 項；英文生成、inline JS 語法、diff check 與三品牌移除回歸通過。Chromium 中英文 × 390／768／1440 六組：七張新 PNG 皆載入、七個不同新引用、卡片圖片不超界、無 pageerror；E 北極熊三張客服圖仍正常。目視核對七張原稿、黑底六情境合圖與桌機實際願景／卡片截圖。圖片 decode 完成後截圖，避免將非同步解碼的短暫空白當成圖片缺漏。
- 已發布完整七圖替換：runtime `b61bdf7`；[Pages run 45533997402](https://github.com/mootech-asia/mootech_website/actions/runs/45533997402) 成功。正式中英文均為七個新系列引用；七張線上 PNG 逐檔指紋符合 manifest。正式手機寬度頁面七張新圖已解碼並載入，無 pageerror。

### 2026-11-25：依參考格式統一聯絡表單

- A–E 的「聯絡我們」全部改為同一欄位順序與直排格式：公司名稱（選填）、聯絡人、電子郵件、聯絡電話（選填）、簡單描述需求（選填），按鈕「送出需求」。僅聯絡人／email 必填，電話使用 tel 類型，公司／電話／需求文字均可留空；E 原需求類型選單移除。保留各版本配色、字體、輸入框與按鈕設計。
- 中英文翻譯同步；聯絡人、公司與電話均使用正確 autocomplete。客服「改填網站聯絡表單」新增公司／電話帶入，改以精確 name 選擇器填入聯絡人，避免新增第一個公司文字欄後誤填；服務類型與地區併入需求文字，避免移除 E 選單後遺失客服已選內容。
- 表單仍沿用設計預覽送出提示，未宣稱寄信成功或新增後端；README 已區分官網預覽表單與客服 mailto 流程。
- 驗證：英文生成、inline JS 語法、diff check 通過；Chromium A–E × 中英文 × 390／1440（20 組）驗證五欄順序、必填／選填、無效 email 阻擋、只有必填欄即可通過、單欄排列、預覽送出提示、無 pageerror。中英文客服服務需求完整走到帶入官網，五欄對應及服務／地區／備註均通過；桌機 D 版表單已截圖核對。未改動媒體素材。
- 已發布：runtime `33a254e`；[Pages run 45534747775](https://github.com/mootech-asia/mootech_website/actions/runs/45534747775) 成功。正式中英文 HTML 的五份聯絡表單均已核對欄位順序 company／name／email／phone／message，以及僅 name／email 必填。

### 2026-11-25：客服最後聯絡欄位同步官網

- 求職、服務諮詢、其他留言三條流程皆直接讀取目前版型的官網聯絡表單，統一五欄的順序、標籤、必填／選填、輸入類型、autocomplete、長度設定及送出按鈕，中英文同步。僅聯絡人／email 必填；原求職經驗選單改為共用的選填需求文字。
- 三條流程產生的郵件均保留公司、聯絡人、email、電話、需求；職位／地點及服務／地區等先前選項仍保留。服務需求帶入官網的五欄映射同步更新。email 使用原生有效性檢查，與官網規則一致。未新增後端或實際寄信。
- 驗證：英文生成、inline JS 語法、diff check 通過；Chromium A–E × 中英文 × 390／1440 × 三條流程共 60 組，逐欄與官網設定比對、空白與無效 email 驗證、選填留空、郵件內容及服務轉填通過，無 pageerror；另測原生 email 規則一致。手機客服表單截圖核對五欄均完整可見。未改動媒體素材。
- 已發布：runtime `0c0fdf3`；[Pages run 45535808178](https://github.com/mootech-asia/mootech_website/actions/runs/45535808178) 與素材 CI 均成功。正式中英文手機客服表單已走到最後並逐欄對照官網，五欄順序、標籤、僅 name／email 必填及無 pageerror 均通過。

### 2026-11-25：D 版全球據點右欄等高排版

- 依使用者截圖調整 D 版地圖旁資訊欄：桌機由垂直置中改為上下撐滿，兩張卡與地圖頂底對齊；辦公室拆為新加坡／台灣兩列，對等互聯拆為 HKIX 香港、MYIX 吉隆坡、SGIX 新加坡、Equinix JPIX 東京四列，加上數量與分隔線整理資訊。只重排既有據點，未新增據點或服務宣稱。
- 中英文同步；窄螢幕改回自然高度、地圖下方直排。未修改其他版型、客服、聯絡欄位或媒體素材。
- 驗證：英文頁生成與 diff check 通過。Chromium 中英文 × 390／768／1024／1440／1920 共 10 組，桌機地圖／右欄頂底誤差 0px、六列內容完整、英文翻譯、無水平溢出及 pageerror 均通過；桌機實際截圖已目視核對。
- 已發布：runtime `13dfd2d`；[Pages run 45537768118](https://github.com/mootech-asia/mootech_website/actions/runs/45537768118) 及素材 CI 成功；正式中英文桌機已確認六列內容與地圖／右欄上下等高。

### 2026-11-25：D 版專屬分享宣傳圖與固定分享入口

- 依使用者提供的聊天連結預覽製作 D 版專屬宣傳圖：黑底、青藍／薄荷／黃綠漸層、SRCIMG015 核准的無五官中性偏男性角色，手托網路節點球；大標「透過創新推動企業發展」及既有四項服務列。中英文獨立原稿 SRCIMG023／024，正式 IMG141／142（1200×630 不透明 JPEG）。製作規格見 docs/art/design-d-social.md；未改網站情境人物圖或 E 版熊北。
- 根頁預設為 D，故中英文預設 og:image／twitter:image 改用各語系 D 宣傳圖；保留舊 assets/og.jpg 的公開相容路徑及圖檔。Hash 不會送給預覽爬蟲，新增真正的 /d/ 與 /en/d/ 專用分享入口；靜態 HTML 即含正確 metadata，不依賴 JS 改標籤。進站優先 D、可正常切版，中英切換留在專用入口。原根頁版型記憶行為保留。
- tools/build-en.py 及 Pages 建置同步生成三個衍生入口；相對資源、canonical／hreflang／og:url／語系切換連結皆依深度修正。生成頁面加入 ignore，未複製維護完整網站來源。README 已記錄專用分享網址及平台舊預覽快取限制。
- 驗證：素材 check 通過 172 項、英文與 D 入口生成、inline JS 語法及 diff check 通過。Chromium 根頁／英文根頁／D 中英文入口 × 390／1440 共八組：爬蟲停用 JS 仍讀到正確分享圖 metadata；D 入口覆蓋舊 E 版偏好、根頁保留舊偏好、切 D、人物與其他圖片載入、D 入口中英切換均通過，無本機資源 404 或 pageerror。已目視核對中英文宣傳圖字樣、角色與構圖；未向任何社群平台發送訊息。
- 已發布：runtime `7c1bfd2`；[Pages run 45539128893](https://github.com/mootech-asia/mootech_website/actions/runs/45539128893) 與素材 CI 成功。正式中英文 /d/ 入口、固定 D 初始版型與 og metadata 已核對；IMG141／142 線上 JPEG 指紋與清單一致。聊天平台的既有預覽快取未直接刷新，以新專用網址分享。

### 2026-11-25：B 版據點右欄與地圖等高

- 依使用者最新 B 版英文截圖，將 .vb-global 改為 stretch 對齊，.vb-nodes 六列平均分配高度，使第一張卡頂端與最後一張卡底端分別對齊地圖。窄螢幕單欄恢復自然列高，保留六項據點文字及版型設計。只調整 CSS，未改媒體或其他版型。
- 驗證：中英文與 D 分享入口生成、diff check 通過；Chromium 中英文 × 390／768／1024／1440／2048 共十組，桌機右欄與地圖頂底誤差不超過 0.016px、六卡等高、無水平溢出及 pageerror。英文桌機截圖已目視核對。
- 已發布：runtime `498de5f`；[Pages run 45555607485](https://github.com/mootech-asia/mootech_website/actions/runs/45555607485) 與素材 CI 成功；正式中英文 B 版桌機已確認右側六卡頂底與左側地圖一致。

### 2026-11-25：A／E 等高、C 橫向場景、全版回頂與招募連結

- 依最新五項要求完成：A 版地圖旁兩卡延展為左右等高；E 版左側地圖改緊湊等高，右側資訊決定高度並保留 320px 可讀下限，Canvas 地理繪製本來即等比縮放。E 小高度地圖只隱藏次要市場文字、保留節點與流量，避免標籤擠疊，手機維持原地圖比例。
- C 版服務場景改 sticky 固定區塊，原生縱向捲動映射橫向捲動距離，依序看完五圖才釋放接續頁面；可直接橫向瀏覽，會同步縱向進度，可逆向返回。卡寬保留水平瀏覽，短螢幕動態縮整插圖高度，標題、圖說、瀏覽提示完整顯示。使用 scroll／rAF，未攔截全頁 wheel 或鎖死捲動。
- 原 D 專屬回頂移出隱藏版型容器成共用按鈕，A 藍色圓角方、B 深底青色描邊、C 青綠直角黑框、D 品牌漸層圓形、E 黑底青綠圓形。依目前版型更新錨點與語系；保留客服開啟／縮小時的位置避讓及鍵盤焦點。
- 移除全部 Facebook 連結與 104 圖示／SVG symbols／徽章樣式，LinkedIn 保留。A–E 統一「查看職缺／View jobs」連到既有 D 版 MOOTECH 104 公司頁 https://www.104.com.tw/company/1a2x6bjqez?jobsource=index_s_ac ，共享 RECRUIT_URL；E 手機亦顯示職缺文字連結。未移除招募入口。
- 驗證：英文及 D 中英入口生成、inline JS 語法、diff check、素材 check 172 項通過；中英文 × 手機／桌機 × A–E 共 20 組，回頂顯示／正確錨點／客服開啟後不重疊／點擊回頁首、Facebook 與圖示移除、職缺文字及網址通過。A／E 桌機上下等高、截圖已核對。C 中英文 × 390×844／1440×1000／1440×720 六組，起點／中段／終點橫向進度、固定高度完整可見、最後釋放續捲均通過，另驗原生橫向操作正反向同步。五版手機職缺文字皆可見。未改動媒體檔案。
- 已發布：runtime `ccc0d75`；[Pages run 45556619026](https://github.com/mootech-asia/mootech_website/actions/runs/45556619026) 與素材 CI 成功。正式中英文 A／E 等高、A–E 回頂錨點與招募文字連結、Facebook／圖示移除及 C 場景橫向起終點已核對。

### 2026-11-25：D 全球據點標題、人才招募 Banner 與選單

- 全球據點補上明確 h2「全球據點／Global Presence」，原「立足新加坡與台灣，服務全球客戶」保留為副文案。
- 在 #vd-vision 願景前新增 #vd-careers 人才招募區，置中區塊標題「人才招募／Careers」。依使用者提供構圖製作團隊辦公室背景，四名核准無五官漸層形象人分置兩側、中央疊 HTML 文案「給自己一個機會」「解鎖自己，成就未來」與 Let's Go 按鈕；按鈕連既有 MOOTECH 104 公司頁。
- 使用者補充要求扁長型，故 Banner 桌機高 240–280px、手機高 240px；正式 IMG143 1600×450 WebP，SRCIMG025 原稿保留，製作規格 docs/art/careers-banner.md。人物球形頭無五官／耳鼻，漸層維持原角色；未更換既有願景與文化七圖。
- D 桌機／手機選單新增「人才招募／Careers」，使用頁內平滑捲動連到 Banner 區，並保留 104 外連於 Banner 按鈕。窄桌機縮整導覽間距與字體，手機點選後收合選單。
- 驗證：素材 check 通過174項、素材清單／指紋／英文與 D 中英入口生成、inline JS 語法及 diff check 通過。Chromium 根頁／英文／D 中英入口 × 390／1024／1440 共12組：全球標題、招募位於願景前、選單捲動落點避開頁首、手機選單收合、Banner 圖片載入、240–280px 高度、CTA／英文無障礙名稱、無水平溢出／pageerror 均通過；已目視核對人物無五官及實際 Banner 截圖。
- 已發布：runtime `c053977`；[Pages run 45565833339](https://github.com/mootech-asia/mootech_website/actions/runs/45565833339) 與素材 CI 成功。正式 D 中英入口 × 手機／桌機四組確認人才招募選單定位、扁長 Banner 高度與圖片載入、全球據點標題；IMG143 線上指紋相符。另已將本輪追加規格附入交付給使用者的 Word Figma 任務文件。

### 2026-11-25：人才招募 Banner 全景重設，完整顯示不裁切

- 使用者要求重新設計扁長 Banner，不能有裁切痕跡。已另製 SRCIMG026 原生全景構圖：四位形象人、頭部、手腳及桌椅完整入鏡，左右協作情境、中央文案留白。初版 SRCIMG025 保留歷史用途，不再使用為正式來源。
- IMG143 更新為1600×533 WebP，由2172×724原稿僅等比縮放，未裁切邊界；桌機容器仍240–280px，以 object-fit:contain 完整顯示，兩側留深色空間。手機完整全景圖在上、文字按鈕在下，避免為滿版而裁掉人物。圖片引用加 panorama2 查詢避免舊快取。
- 全球標題、人才招募選單定位及既有 Banner 文案／104 職缺連結保留。
- 驗證：素材 check175項、英文與D中英入口生成、diff check通過。Chromium 中英文 ×390／768／1024／1440八組確認圖片載入、contain／手機原始長寬比、桌機高度不超過280px、無溢出與pageerror；另固定實際截圖位置後目視核對手機與桌機全景，四位人物完整可見無截斷。
- 已發布：runtime `a4ca8d0`；[Pages run45566515062](https://github.com/mootech-asia/mootech_website/actions/runs/45566515062) 與素材CI成功。正式D中英入口×手機／桌機四組確認panorama2新圖與contain完整顯示；IMG143線上指紋吻合。Word交接文件已補上全景定稿覆蓋舊cover／裁切規格。

### 2026-11-25：Let's Go 引導至願景

- 依使用者最新指示，D 人才招募 Banner 的 Let's Go 改為 #vd-vision 頁內捲動，移除 data-recruit／外部104網址／新分頁屬性；中英無障礙名稱同步為認識願景。聯絡區「查看職缺」外連保留。Banner 全景圖片及排版保持。
- 驗證：英文與D中英入口生成、diff check通過；Chromium 根頁／英文／D中英入口×390／1440共八組，實際點擊導向願景、落點避開固定頁首、未開新分頁、聯絡區職缺外連保留、無pageerror。
- 已發布：runtime `b025f26`；[Pages run45567110850](https://github.com/mootech-asia/mootech_website/actions/runs/45567110850) 與素材CI成功；正式D中英入口手機點擊 Let's Go 確認捲至願景並避開頁首。Word交接文件已補本項覆蓋規格。

### 2026-11-25：正式 GitHub Pages 404 排查（外部設定阻塞）

- 使用者提供完整 GitHub Pages 404 截圖。已於未登入 HTTP 請求重現根目錄、帶版本查詢、/d/、/en/、/index.html 全部404，不屬於 Let's Go 前端點擊問題。原始碼仍在，最後成功發布 b025f26／run45567110850；未為此改動網站程式。
- gh repo view 現在回報 isPrivate=true（早期公開狀態不可假定持續不變）；不可擅自把原始碼庫改公開。此狀態與404關聯仍須由有權限者檢查Pages設定，不能單憑private宣稱方案不足。
- 已依既有設定重新執行 workflow_dispatch run45567661044：Checkout、Build localized pages and D share entries、Stage site files全部成功；Setup Pages失敗，Get Pages site: Not Found；Create Pages site: Resource not accessible by integration。人工GitHub連線讀Pages／deployments API亦403。未改部署環境保護或繞過權限。
- Browser技能已讀；目前無對應Browser js工具可用，CUA fallback回報Browser runtime unavailable，無法代使用者操作設定。需要有權限者至 https://github.com/mootech-asia/mootech_website/settings/pages 恢復Pages站台／GitHub Actions來源，確認組織的private repo Pages方案支援。恢復後可重新執行既有Deploy to GitHub Pages，再驗原網址與中英D入口HTTP200。
- 阻塞：GitHub Pages站台／建立權限。網站來源與建置仍完整；尚未恢復線上網站，不能回報已修復。

### 2026-11-25：Pages 404 再次確認（儲存庫已公開，站台仍未啟用）

- 本輪 GitHub repo API 已回報 private=false、visibility=public、has_pages=false；GET Pages為404。故不能把持續404簡化為repo仍private。確定當前阻塞為Pages站台未建立／未啟用。
- 已嘗試POST Pages build_type=workflow，GitHub回403 Resource not accessible by integration；未更動原始碼或環境保護。dispatch run45568788844因另一位管理者重跑run45567661044被併發取消，未干預對方操作。後者第2次（triggering_actor terrylin-tech）仍在Setup Pages失敗：Get site Not Found、Create site Resource not accessible by integration。
- CUA設定頁fallback亦受工具沙箱阻塞，不能操作GitHub設定。需要有權限者於 Settings→Pages 啟用站台並以GitHub Actions為Source，設定完成後重跑現有部署，再驗根目錄／D中英入口。未恢復，不可回報已修復。

### 2026-11-25：D 新增內容同步 A–E，完整人才招募、選單與明確標題

- 依使用者要求，將 D 新增的完整人才招募內容套用到 A／B／C／E：招募 Banner→Let's Go→該版願景→團隊文化→為什麼加入 MOOTECH 六卡→員工福利四卡；共用核准文案、IMG134–140 七張靜態圖及 IMG143 全景背景，不重複素材檔案。Banner 沿用桌機240–280px contain完整顯示、手機完整圖與文案上下排；聯絡區查看職缺仍外連104。
- 共用 hr-* 呈現分別套用 A企業藍白、B深底青藍與等寬標籤、C黑框青綠直角、E黑曜石青綠；D原視覺保留。E原熊北客服與首屏影片／防線不變，並新增獨立關於我們區供選單導引。
- A–E 選單統一主要項目：首頁、解決方案、全球據點、關於我們、人才招募、聯絡我們；E另保留網路防線。B保留斜線終端機風格，中英文皆有清楚標籤。調整901–1200px導覽間距並於窄桌機隱藏B輔助狀態文字，避免項目與Logo／語系按鈕重疊。
- 各版全球據點皆補明確主標題，原定位文案保留為副文案；團隊文化、員工福利、方案諮詢及E網路防線／合作流程／MOOTECH概況標題明確化。非首屏section均有可見h2，有id者以aria-labelledby關聯；新增標題與文案中英同步。
- 素材用途清單更新為跨版本共用；docs/art/careers-all-variants.md記錄區塊／主題規格，README同步。未新增或變動媒體檔案指紋。
- 驗證：素材check175項、英文與D中英入口生成、inline JS語法、diff check及重複id檢查通過。Chromium中英文×390／1024／1440×A–E共30組：選單到招募、手機收合、Let's Go到同版願景且落點避開頁首、七張圖解碼、福利四卡、明確全球標題、職缺連結、無橫向溢出與pageerror均通過。另驗901px中英五版導覽不重疊、英文D專用入口切E後新圖路徑與熊北客服保留；目視核對A／B／C／E手機與桌機Banner。
- 另已確認正式Pages站台恢復has_pages=true、根頁HTTP200，本輪可按既有流程發布；不再沿用前輪404阻塞結論。
- 已發布：runtime `c23476f`；[Pages run45571032856](https://github.com/mootech-asia/mootech_website/actions/runs/45571032856) 與素材CI成功。正式根頁／英文／D中英入口皆HTTP200且含全五版招募區；正式中英文手機逐版操作選單→Banner→願景、核對文化六卡／福利標題與無pageerror共10組通過。Word Figma交接文件已追加全版本規格。


### 2026-11-25：A極簡同藍人物、E熊北情境重設與C地圖黑暈移除

- 依使用者最新修正，只更換A／E人物系列。A所有頭身手腳均同鈷藍，以極簡平面向量／剪紙方式重設；E沿用核准熊北3D白熊、墨鏡耳機與深藍背心。B／C／D人物不變。
- A／E各七張獨立透明情境PNG及一張原生全景Banner。A拼橋、機櫃協作、白板、互動螢幕、帶位、咖啡點心、側弓步；E協助登階、碰拳、白板、筆電、開門、咖啡、啞鈴。姿勢、角度及場景各異，沒有統一套用揮手圖或新增球形關節。A早期白頭草稿未使用。
- 正式IMG144–159／原稿SRCIMG027–042皆登錄；新增包裝工具tools/prepare-variant-characters.py與規格docs/art/a-e-character-redesign.md。Banner完整contain不裁切，A採淺底藍字；E既有客服、首屏影片保留。
- C地圖僅取消黑色訪客路徑shadowBlur，保留青綠節點及流量。驗證黑色陰影stroke計數為0。
- 驗證：素材check207項、英文與D中英入口建置、JS語法與diff check通過；14PNG均640×640含透明且留邊。Chromium中英文×390／1440×五版20組，圖片解碼／ID順序、Banner、人才招募選單→Banner→願景、E客服與無pageerror通過，並目視核對A／E整套情境圖及Banner。
- 已發布：runtime `1f8e51f`；[Pages run45575329202](https://github.com/mootech-asia/mootech_website/actions/runs/45575329202)與素材CI成功。正式根頁／英文／D中英入口皆HTTP200且含新A／E素材與C路徑修正；16張素材線上指紋完全吻合；正式中英文手機A／E四組確認七圖、Banner與選單→願景導引。Word Figma交接文件已追加最新覆蓋規格。


### 2026-11-25：E主色改為圖2亮青藍

- 依最新參考，E主色統一為#29B6E8，新增--e-accent；原綠色重點／光效改青藍。關於我們數字、標籤、招募區、按鈕、方案連結、防線封包、地圖正常流量、客服及回頂按鈕同步；招募首屏原橘色CTA改同青藍掃光。
- 深色底、文字灰階、風險紅／警示黃與既有熊北媒體保留。未修改A–D樣式或圖片；媒體未重新製作或配色。
- 驗證：英文與D中英入口建置及diff check通過；Chromium中英文×390／1440px四組確認E主要重點顏色、按鈕、Banner、客服主色、地圖色票、熊北六卡、無水平溢出及pageerror，目視核對關於我們桌機與手機。
- 已發布runtime `1331609`，[Pages run45576360343](https://github.com/mootech-asia/mootech_website/actions/runs/45576360343)與素材CI成功；正式中英文手機E版檢查主色、關於我們數字、按鈕、客服／地圖色票、熊北卡與無pageerror通過。Word交接文件同步追加本項。


### 2026-11-25：E招募Banner左右滿版與剩餘綠色檢查

- 依使用者要求，E招募Banner重構4.5:1淺橫幅IMG160／原稿SRCIMG043，連續辦公室填到左右邊緣，四熊及桌椅完整，不拉伸人物；燈帶與螢幕裝備重點改亮青藍。桌機容器同4.5:1，手機完整圖與文案上下排列。A–D不改。
- 原3:1圖在固定淺容器contain造成兩側空間，不能直接cover裁人物。新原稿2172×724將人物置於中段安全區，取2172×483（0,120）僅去多餘天花板與地板，再等比縮放1800×400；目視確認四熊耳朵／腳掌與家具保留。IMG159保留歷史。
- 檢查E所有元素文字／背景／邊框／SVG fill與stroke，無舊綠色；後備Canvas盾牌火花發現殘留黃綠#c9e86e，已改#29b6e8。自然植物與品牌Logo原色保留。
- 驗證：素材check209項、英文與D中英入口建置與diff check通過；Chromium中英文×390／901／1024／1440／2048共10組，Banner滿寬且比例一致、文案未溢出、Let's Go到願景、無舊綠樣式／橫向溢出／pageerror；目視確認完整熊北與滿版效果。
- 已發布runtime `9d477e4`，[Pages run45577215087](https://github.com/mootech-asia/mootech_website/actions/runs/45577215087)與素材CI成功；四個正式入口HTTP200、新橫幅指紋一致。正式中英文×手機／桌機四組滿寬比例、CTA與無綠色樣式檢查通過；Word交接文件同步。


### 2026-11-25：D無人物科技圖示、全版本服務大綱與軟體開發暫定區

- 使用者要求D移除人物、強調科技光感並讓招募Banner左右滿寬。新增七張獨立科技圖示IMG161–167（願景球體／協作模組／知識分流／晶片學習／玻璃空間／光感咖啡／健康脈衝），Banner IMG168為1800×400，完整球體與雲端晶片、背景填滿。中英分享圖IMG169／170亦移除人物；A／B／C／E人物系列維持。原稿SRCIMG044–051、包裝與分享圖工具登錄，規格docs/art/d-technology-icons.md。
- 使用者追加要求字量減少、先呈現大綱再點擊展開，全版本同步。A–D的服務細項三個線路卡＋五個服務群組採原生details，完整內容預設收合。E服務區改六張大綱卡、點擊查看詳情，移除該區強制捲動／手機橫移機制；網路防線原互動保留。summary支援鍵盤、44px點擊區、清楚收合與焦點樣式。
- 新增軟體開發至A–E主要服務、服務細項、A捷徑與客服諮詢。使用者明確表示範圍尚未定案，故需求規劃／介面設計／功能開發均標示內容待確認／暫定；後續待使用者正式文案。相關5大／五個模組改6大／六個，中英同步。新增IMG171軟體示意圖與SRCIMG052原稿，青藍玻璃程式視窗／代碼／齒輪；工具與素材清單更新。
- 驗證：素材check229項，英文與D中英建置、JS語法與diff check通過。D四個入口×390／901／1024／1440共16組，圖示無人物、滿版Banner、CTA／meta與無pageerror通過。服務中英文×390／1024／1440×A–E共30組，六服務、預設收合、原生鍵盤開合、暫定內容與圖片、無水平溢出／pageerror通過。目視檢查D科技卡片／Banner／分享圖與全版服務大綱；修正軟體圖片百分比高度造成裁切，固定150px完整顯示。
- 已發布runtime `c280029`，[Pages run45580713958](https://github.com/mootech-asia/mootech_website/actions/runs/45580713958)與素材CI成功；四入口HTTP200，11張新正式素材指紋一致。正式中英文手機五版10組確認六服務／暫定軟體圖片／鍵盤開合；D中英專用入口桌機兩組確認七張科技圖示、無人物、滿版Banner、CTA／社群meta。Word Figma交接文件追加本輪全部覆蓋規格。下一步待使用者提供軟體開發正式內容，替換標示暫定的文案與中英字典、客服介紹。


### 2026-11-25：單一查看詳情與六卡整齊排列

- 依使用者修正，A–E整個服務區各只保留一個查看詳情按鈕，位於六卡下方。移除逐卡與巢狀summary，完整服務細項集中於單一原生details，開啟後一次呈現，亦可鍵盤收合；A–D原spec section id仍保留於內部。完整清單與軟體暫定內容未刪除。
- 六卡統一圖片180px、標題區、簡短大綱與底部諮詢連結。移除首卡wide／big跨欄跨列，桌機三欄兩列，平板701–1100px兩欄，手機單欄；各版原主色與邊框風格保留，軟體卡並排進第二列。B原首卡後備canvas改既有直播SVG示意，沒有新媒體。
- 驗證：英文與D中英入口生成、diff check通過。Chromium中英文×390／1024／1440×五版30組，六卡、單一summary、同行等高同寬、圖解碼、鍵盤開合完整內容、暫定文案、無溢出與pageerror通過；目視核對D整齊六卡與單一按鈕。規格docs/service-overviews.md覆蓋前輪逐卡展開設計。
- 已發布runtime `fad4328`，[Pages run45583572764](https://github.com/mootech-asia/mootech_website/actions/runs/45583572764)與素材CI成功；正式中英文桌機五版10組確認三欄六卡等高等寬、每版單一按鈕、鍵盤展開／收合全部內容及暫定文案。Word Figma交接文件已追加本次覆蓋規格。


### 2026-11-25：A–D移除六卡，願景改三主題圖文輪播（E不變）

- 使用者要求移除為什麼加入MOOTECH六卡，願景右側改照片輪播，左側文字同步；三主題為明亮辦公空間、努力工作之餘吃喝交流、知識分享共同成長。辦公照片先用提供的暫用圖，之後待使用者正式替換。使用者特別限定除E之外同步其他版本，故僅A／B／C／D套用，E願景、熊北與六卡完全保留。
- 三張照片與使用者附件一致，從MOOTECH原官網static/images/career/03.webp、04.webp、02.webp取回原檔，無重繪／調色。IMG172–174／SRCIMG053–055登錄，一份跨四版重用；尺寸900×506、900×500、900×506。規格docs/art/culture-photo-carousel.md。
- 同時切換左文與右圖，6秒自動播放、前後箭頭／三個指示點／播放暫停；懸停、鍵盤焦點、離開畫面、背景分頁自動暫停，減少動作預設不自動播。手機文字上、圖片下，桌機左右等高。原招募Banner→願景導引及團隊文化／福利保留。
- 驗證：素材235項、建置英文／D中英、JS語法、diff check通過。Chromium中英文×390／768／1440×四版24組確認移除六卡、三張照片與文案配對、控制／循環、響應式位置等高及無pageerror／橫向溢出；正常動態另驗6秒自動切換與暫停保持。E HTML區塊與修改前逐字一致，E六卡與原願景仍存在。目視核對D桌機與手機。

- 發布期間使用者修正：A／B／C六卡加回，保留新輪播；僅D移除六卡，E不變。已從前輪f55dca2精確恢復ABC原join section與各版對應圖片，未新增媒體。此項覆蓋本段開頭的A–D全移除記錄。
- 最新修正已發布runtime `957ec11`，[Pages run45584995703](https://github.com/mootech-asia/mootech_website/actions/runs/45584995703)與素材CI成功。正式四入口HTTP200，ABC六卡存在／D六卡移除／E保留；三張照片指紋相符。正式中英文×390／1440×A–D共16組確認同步圖文與控制、響應式、E不變；ABC恢復的join section與f55dca2原碼精確一致。Word交接文件補上最新修正。


### 2026-11-25：移除輪播右側操作列

- 依使用者截圖移除A–D輪播前後箭頭、頁數與暫停／播放按鈕，只保留三個主題選擇點及6秒自動播放；E不變。相關DOM、CSS與事件監聽同步移除，懸停／焦點／背景／離開畫面暫停與減少動作偏好維持。
- 驗證：中英文與D入口建置、diff check通過。Chromium中英文×390／1440，逐一檢查A–D移除操作列、三個主題選擇可同步切換圖文、無溢出與JS錯誤；正常動態確認6秒自動播放仍運作。
- 已發布runtime `a947421`，[Pages run45585555077](https://github.com/mootech-asia/mootech_website/actions/runs/45585555077)與素材CI成功；正式中英文手機／桌機A–D逐一確認操作列移除、主題切換正常、無JS錯誤，另驗自動輪播仍運作。


### 2026-11-25：淺色地圖去暈、輪播進度條、四職缺與D白天高樓Banner

- 使用者要求淺色地圖黑色光暈移除。A／C的Canvas地圖停止放射漸層sprite及線路shadowBlur，保留原色實心節點／流量光點、脈衝環、連線／阻擋動畫；B／D／E光效不變。目視A地圖確認灰黑雲狀光暈移除。
- A–D願景圖文輪播底邊新增滿寬3px主色進度條。以同一個6秒Web Animation控制進度與換頁，避免計時漂移；懸停／焦點／背景／不可見時保留進度暫停，恢復接續，手動／自動換頁歸零。減少動作預設暫停，原已移除箭頭／頁數／暫停操作列不恢復。E不變。
- A–D招募Banner下方新增四職缺：Infrastructure Engineer（修正使用者英文拼字）基礎架構工程師、NOC/DevOps維運工程師、Software Developer軟體開發工程師、Technical Project Manager技術專案經理。桌機4欄、平板2欄、手機1欄；以查看招募資訊連既有104公司頁，未捏造個別職缺ID。中英同步，E不新增。
- D Banner改高樓景觀，使用者再修正為白天，故定稿IMG175／SRCIMG056為日光藍天玻璃高樓合成示意，非實際辦公地址；保留1800×400滿版、原HTML文字及Let's Go。原稿2172×724取2172×483（0,120）去上下留白後等比縮放，主要高樓屋頂保留；夜景草稿未發布。其他版本Banner維持。
- 驗證：素材237項、英文與D中英入口生成、JS語法／diff check通過。中英文×390／1440檢查A–D進度條寬度、手動重置／減少動作暫停及A／C地圖sprite數0；真實計時驗進度前進／懸停暫停／恢復及自動換頁重置。四職缺中英文×390／1024／1440×A–D共24組驗名稱、連結、Banner圖、位於Banner下方、排版無溢出／pageerror；E HTML與修改前逐字一致。目視D日景／職缺桌機與手機、B進度條及A乾淨地圖。
- 已發布runtime `93070f1`，[Pages run45587356562](https://github.com/mootech-asia/mootech_website/actions/runs/45587356562)與素材CI成功。四正式入口HTTP200，D白天Banner指紋相符；正式中英文手機確認A–D四職缺／招募連結／Banner及E不變，中英文桌機確認進度條與A／C無sprite光暈，並驗實際計時進度暫停接續與換頁重置。Word Figma文件已同步本輪定稿。


### 2026-11-25：移除服務卡片諮詢連結

- 依使用者截圖移除A–D六張服務卡片上的諮詢此方案連結，共24處。C原整卡a改article並移除href／data-scroll，避免留下不可見導向。六卡與單一查看詳情及網站原聯絡區保留；E原始碼逐字一致。
- 驗證：中英文與D中英入口生成、diff check通過；Chromium中英文×390／1440逐一驗A–D六卡、無CTA／隱形服務卡連結、單一詳情可開合、無JS錯誤或水平溢出。沒有變更媒體。
- 檢查時發現初次片段解析將巢狀spec section截斷而補出多餘結尾標籤，造成輪播不在variant祖先內；已改從已驗證938a158原碼只移除24個CTA並精確轉換C六個外層a，不再重解析整個巢狀section。修正後再次驗證variant祖先、輪播切換／進度及詳情正常；前一錯誤部署run45588571713已被後續提交自動取消，未發布成功。
- 修正版runtime `08d978c`已發布，[Pages run45588705846](https://github.com/mootech-asia/mootech_website/actions/runs/45588705846)與素材CI成功；正式中英文×手機／桌機逐版確認CTA與隱形卡片連結移除、六卡／詳情／輪播／進度正常、無JS錯誤／橫向溢出，E不變。


### 2026-11-25：精簡輪播與職稱、最高品質JPG、六大方案（新辦公室TIF受阻）

- 使用者提供20180517-0043.tif要求替換辦公照，先轉JPG無損、其他照片亦JPG。已說明一般JPG為有損格式，使用quality100、4:4:4、不縮圖並保留原檔。現有三張照片轉IMG176–178 JPEG，沿用SRCIMG053–055，原尺寸900×506／900×500／900×506，量化表均1，無重繪。
- 新TIF sediment file_00000000ea648206aa792ac7f32c3317超過download_file明確32MiB限制，未成功下載，不得假稱已換新辦公照。現有辦公室暫留舊圖JPG；以Dropbox find-dropbox-content技能按同名20180517-0043查找無結果。需使用者提供可下載連結或32MiB以下LZW／ZIP無損壓縮TIF後才能完成此項。新照片未讀取、未轉檔、未發布；其餘UI可獨立完成。
- 移除A–D左文01/03頁碼及下方01／02／03主題選擇點與對應事件，只保留6秒自動輪播與底邊進度；減少動作／懸停／焦點等暫停邏輯保留。E不改。
- A–D職缺每卡只留一行職稱，移除雙語重複與查看招募資訊文字，職稱仍連104公司頁。英文長職稱字級調整至上限17px避免裁字。
- 使用者提醒六大方案：D首屏新增軟體開發code圖示，5大解決方案與關於我們5大改6大，中英同步；A–D其餘可見五大舊文已檢查。E原HTML逐字不變。
- 驗證：素材240項、英文／D入口生成、inline JS語法、diff check通過。中英文×390／1024／1440×A–D共24組驗JPEG載入、無頁碼或主題按鈕、職稱只有一個子標題且單行無裁字、連結、六方案與E一致、無溢出／pageerror；另驗6秒自動播放。此輪保留新辦公TIF替換為明確阻塞項。
- 上輪文件提交acd15b0本機commit成功但push時Git credential helper缺失失敗，已以現有gh登入執行gh auth setup-git修復憑證helper，沒有輸出token；本輪推送將一併帶上該交接提交。
- 已發布可完成部分runtime `7c3344e`，[Pages run45590023689](https://github.com/mootech-asia/mootech_website/actions/runs/45590023689)與素材CI成功。正式四入口HTTP200，3張JPG指紋吻合；中英文手機／桌機逐版確認單行職稱、無頁碼／切換按鈕、6大方案、E不變，另驗無控制項仍自動換頁。新辦公室TIF替換仍阻塞，尚未完成，不可回報已換上。

### 2026-11-25：六大方案用語精簡

- 依使用者最新文字，D首屏摘要由「6 大解決方案」精簡為「6 大方案」，六個圖示維持；英文仍6 core solutions。僅改文字，建置中英／D入口與diff check通過。新辦公室TIF仍待可讀原檔，狀態不變。
- 已發布runtime `72dd252`，[Pages run45590592051](https://github.com/mootech-asia/mootech_website/actions/runs/45590592051)及素材CI成功，正式根頁HTTP200並含新文字「6 大方案」。


### 2026-11-25：A–D招募區統一、E同步四職缺

- 依最新截圖，A–D人才招募整區統一D版黑底、置中標題、白天高樓IMG175滿寬Banner、白色Let's Go與四個單行職缺卡片。共用D版結構與樣式；各版id／menu錨點及Let's Go願景目標仍獨立。統一區塊字體／行高及卡片token，避免繼承各版本造成不同高度。
- 使用者再要求職缺同步E，因此只在E熊角色Banner下加入同一組四職缺卡片，原E Banner／願景／其他內容保留。所有職稱仍連既有104公司頁；中英文同步。
- 重用已登錄IMG175，更新用途為跨A–D共用，無新增或重製圖片。新辦公室截圖仍只有預覽，無可下載檔案；比對原官網About圖與其他career照片均不同角度，未擅自替換。新辦公室照片替換仍待可讀檔案。
- 驗證：英文與D入口建置、素材240項與diff check通過。Chromium中英×390／1024／1440×五版共30組確認A–D招募高度／Banner尺寸／標題字級／卡片樣式相同，五版四職缺均單行無裁字、104與願景錨點正確、圖片可解碼、無水平溢出或JS錯誤；E除新增職缺外招募區逐字不變。
- 發布前遠端新增b41f2b7（軟體開發圖改線稿），已正常rebase整合並保留，重新驗證通過。runtime `294969e`已發布，[Pages run45592145055](https://github.com/mootech-asia/mootech_website/actions/runs/45592145055)及素材CI成功；正式中英手機／平板／桌機逐版驗證A–D統一與E四職缺，圖片／連結／無溢出與JS錯誤通過。Word交接文件同步追加規格。


### 2026-11-25：正式辦公室無損PNG與各版招募風格

- 使用者ZIP（sediment file_0000000037688206980b1ca6c2f9b155）成功下載，排除__MACOSX資源分支後取出真正PNG；2282×1514 RGBA原檔存SRCIMG057。依最新「無損」要求，IMG179用無損PNG最佳化而非JPEG，解碼RGBA像素與原檔逐位元一致，不縮圖不調色不重繪。原檔5359348 bytes、正式4096409 bytes。A–D中英文第一張辦公照更新、尺寸與alt修正；其他兩張照片維持。先前辦公室等待可讀檔案的阻塞解除。
- 使用者修正招募內容可以共用，但每版採自己的風格。A白底／藍色標題與按鈕／淺灰藍圓角卡片；B海軍藍底／維運等寬字／青藍線框小圓角；C白底黑字／青綠標記／直角網格；D原光感版保留。白天高樓Banner、單行四職缺及各版menu／願景導引不變。使用者特別指示E不要動，E整個HTML區塊與9b784f8逐字一致，未加針對E的CSS。
- 驗證：素材242項、英文及D入口建置、diff check通過；Chromium中英×390／1024／1440×A–D共24組驗照片解碼／原尺寸、各版主色與卡片、單行四職缺、願景連結、底邊進度、無水平溢出或pageerror。目視ABC桌機確認風格分別還原。
- 已發布runtime `feb6393`，[Pages run45593563216](https://github.com/mootech-asia/mootech_website/actions/runs/45593563216)成功。正式中英文×390／1024／1440×A–D共24組確認原尺寸新辦公照解碼、各版招募風格／職缺／連結與進度正常、無溢出或JS錯誤；正式PNG SHA256與無損交付檔一致。另驗6秒自動換頁正常，E整版原碼保持一致。Word交接文件已同步覆蓋舊黑底統一及照片待辦說明。


### 2026-11-25：E願景同步圖文輪播，保留E設計

- 使用者最新指示授權E「MOOTECH願景」同步其他版本，覆蓋前輪E不動限制，但僅限該區。原熊北願景圖文替換為明亮辦公空間／聚餐交流／知識分享三主題，照片共用IMG179無損PNG、IMG177、IMG178。套用E黑曜石面板、青藍主色、18px圓角、原展示字體。
- 共用既有6秒同步圖文輪播與底邊進度、懸停／焦點／背景／離開畫面暫停、減少動作偏好。沒有重新加入頁碼、箭頭或主題切換點。E其他區與A–D body原碼逐字一致；E熊角色招募Banner、四職缺及為什麼加入六卡保留。素材無新增，更新三圖用途為A–E共用。
- 驗證：素材242項、英文與D入口生成、diff check通過。Chromium中英×390／768／1440六組確認三圖解碼、E圓角與青藍進度、左右／上下響應式、無溢出／pageerror，四職缺／六卡保留；另驗6秒自動換頁與懸停保留進度。目視E願景區確認深色左文與右照片完整並排。
- 已發布runtime `85a50c2`，[Pages run45594880272](https://github.com/mootech-asia/mootech_website/actions/runs/45594880272)與素材CI成功。正式中英×手機／平板／桌機確認E三圖與原尺寸辦公照、E主色／圓角、響應式、四職缺與六卡保留、無溢出／JS錯誤；另驗6秒自動輪播與懸停暫停通過。Word交接文件已追加此項最新授權。


### 2026-11-25：修正招募錨點回彈、願景改左右箭頭

- 重現E版點人才招募先捲至10504再回到9087；原data-scroll在content-visibility:auto的估算高度上量測，再以120ms迴圈最多四次scrollTo校正，造成使用者看到回彈。改在錨點導航前為目前版型加anchor-ready，先讓所有區塊使用實際高度，再量測並僅呼叫一次scrollTo；移除捲後校正迴圈。初次載入的延後排版仍保留，其他未啟用版型不受影響。涵蓋五版menu、Let's Go與其他data-scroll連結，不改hash。
- 使用者最新要求願景移除進度條改左右箭頭，五版同步。新增具中英無障礙標籤的上一個／下一個按鈕，保留各版既有色票／圓角；三主題循環、6秒自動播放、懸停／焦點／背景／離開畫面暫停、減少動作設定保留。獨立無視覺目標的Web Animation作時鐘，不再依賴進度DOM，不加頁碼。
- 複驗英文時再發現E首屏控制台逐行填入七行文字，但原min-height156px不足（七行實際163.8px），導致首屏增加7.7px。依實際七行行高改預留12.6em，消除該位移；測量前亦等待已觸發的字型就緒及下一幀，避免字型換入造成高度變動。導航序號可取消尚未執行的舊點擊，防止快速連點排隊捲動。
- 驗證：中英×390／1440×五版20組真實menu點擊（手機展開選單），逐幀記錄確認僅一次scrollTo、無反向回彈且停在header下±3px；逐版左右箭頭、反向循環、無進度條／頁碼、無溢出／JS錯誤。E控制台修正後重驗英文手機／桌機；正常人才招募→Let's Go流程另驗6秒自動輪播仍正常。英文及D入口、inline JS語法、diff check通過。沒有新增媒體。
- 已發布runtime `6a7095e`，[Pages run45596292644](https://github.com/mootech-asia/mootech_website/actions/runs/45596292644)成功。正式中文桌機五版及英文E手機逐幀檢查確認單次捲動、無反向回彈、停點正確，左右箭頭循環切換正常且無進度條；正式E人才招募→願景導引後自動輪播通過。Word交接文件已追加本次操作與定位定稿。


### 2026-11-25：願景箭頭改置左右側中央

- 依使用者最新截圖修正，A–E願景上一個／下一個箭頭由下方移至輪播內容左右兩側、垂直置中。輪播兩側保留28px空間，按鈕44×44px，沿用各版主色／圓角；不遮住左側正文，不增加頁碼或進度條。自動輪播與暫停行為不變。
- 驗證：中英×390／768／1440×五版共30組，確認箭頭中心與內容中心誤差小於1px、分別位於卡片左右緣、前後切換圖文與循環正常、無橫向溢出或JS錯誤。英文與D入口建置、diff check通過，E桌機最新截圖已存交接artifacts。使用者要求先上傳，先發布此修正，Figma今日定稿文件待完成。
- 已發布runtime `6bf1ad9`，[Pages run45597316847](https://github.com/mootech-asia/mootech_website/actions/runs/45597316847)成功，正式中英文×390／768／1440×五版30組確認左右側箭頭置中及切換正常，無溢出／JS錯誤。
- 完成今日最終定稿文件docs/FIGMA_SYNC_2026-11-25.md，並重建Word交付/workspace/artifacts/MOOTECH_Figma_Update_Tasks_2026-11-25.docx，取代舊版逐輪追加歷史。文件包含五版差異、六服務／單一詳情、招募與四職缺、願景三主題完整文案與側箭頭、地圖／角色／表單與頁尾、素材網址、驗收及唯一待定軟體內容；附最新E箭頭位置截圖。以6bf1ad9已發布網站為基準，未直接編輯Figma檔案。


### 2026-11-25：D首屏移除地區與年份小字

- 依截圖移除D首屏六大方案摘要下方SINGAPORE · TAIWAN · SINCE 2016一行small，保留6大方案與六個服務圖示。不改其他版本或關於我們成立年份。Figma任務文件同處同步更新。
- 英文及D分享入口建置、文字存在性與diff check確認通過；純文字節點移除，未新增測試或媒體。
- 已發布runtime `ee5a887`，[Pages run45598679865](https://github.com/mootech-asia/mootech_website/actions/runs/45598679865)成功。正式根頁HTTP200，地區年份small已移除且6大方案保留。Word Figma文件已重建並同步最新線上基準網址。


### 2026-11-25：D浮動客服暫時隱藏

- 依使用者截圖暫時隱藏D版整個mtc浮動客服，包含來電卡／縮小入口／展開面板；以data-v作用域CSS控制，保留元件與對話資料方便恢復。A／B／C／E不變，回頂按鈕保留。Figma任務文件同步標記D暫不顯示客服。
- D客服隱藏runtime `ea91907`已發布，[Pages run45598969205](https://github.com/mootech-asia/mootech_website/actions/runs/45598969205)成功；正式D客服display:none、E仍顯示，本機中英手機／桌機確認僅D隱藏。

### 2026-11-25：恢復願景全文並將輪播放下方

- 依最新截圖A–E願景標題下加回完整願景段落，五版共用中文與英文翻譯；三主題圖文輪播移至全文下方，保留既有主題說明、左右側中央箭頭及自動輪播。段落依各版既有文字色與字體，不加入舊人物圖。Figma定稿文件同步覆蓋前輪刪長文說明。
- 驗證：中英五版願景標題→完整段落→輪播的順序與內容通過；中英×390／768／1440×五版30組複驗側箭頭置中／切換、無進度條與水平溢出／JS錯誤。英文與D入口建置、diff check通過。最新E區塊截圖及Word文件已重建。
- 已發布runtime `d1e0f9a`，[Pages run45599327416](https://github.com/mootech-asia/mootech_website/actions/runs/45599327416)成功。正式中英文確認五版皆有願景全文與下方輪播。Word文件與最新截圖、線上基準網址已同步。


### 2026-11-25：招募移至員工福利下方並移除Let's Go

- 依最新指示，A–E整個人才招募section（標題／Banner／四職缺）從願景前移到員工福利section正下方，保留各版樣式、素材與既有id及menu錨點。移除五個Let's Go按鈕，不留空白或隱形導向；四個104職缺連結保留。Figma文件更新最終順序與移除按鈕規格。
- 驗證：中英×390／1440×五版20組確認員工福利後緊接人才招募、四職缺保留、無Let's Go／隱形data-scroll連結、圖片解碼、手機選單操作及新位置落點正確、無水平溢出或JS錯誤。英文及D分享入口建置、diff check通過；Word交接文件已重建。
- 已發布runtime `4e0a0af`，[Pages run45600607606](https://github.com/mootech-asia/mootech_website/actions/runs/45600607606)成功。正式中英文五版確認人才招募緊接福利、無Let's Go且四職缺保留。Word文件與基準網址已同步最新順序。


### 2026-11-26：A～E 拆成五個獨立資料夾（新分支）

- 任務與狀態：已完成，已在本機提交，尚未推送。工作分支 `claude/split-designs-v2`，由 `bb43e2c` 開出。使用者要求把 index.html 的 A～E 拆成獨立 HTML，各放不同資料夾，包含圖檔、CSS、robots.txt 與 sitemap.xml，並移除切換版型功能。
- 修改範圍：新增 `design-a/`～`design-e/`，每個資料夾包含：
  - `index.html`
  - `style.css`
  - `script.js`
  - `assets/` 素材副本（A 30、B 29、C 30、D 21、E 41 項，約 40 MB）
  - `ASSET_MANIFEST.json`
  - `robots.txt`、`sitemap.xml`
- 工具：
  - 新增 `tools/split-designs.py`、`tools/check-design-assets.py`，取自舊分支 `claude/split-designs`（477511d），並配合現行 index.html 修正：
    - head 前段新增的 `<style>`（招募 A～C 風格、E 願景、D 客服隱藏、anchor-ready）移入 style.css，並排在主樣式前，維持原層疊順序。
    - 尾端第五段的願景輪播腳本五版都保留。
    - 版型固定時保留 E 首屏與 data-query 的掛鉤，以及錨點導航序號。
    - CSS 篩選改為：其他版命名的 class（例如 A～C 共用的 `.vd-careers`）只要本頁實際用到就保留。
  - `tools/build-en.py` 增加產生 `design-x/en/`，D 分享圖常數與根目錄英文頁共用。
  - deploy-pages 改為排除各層的 `ASSET_MANIFEST.json`。
  - 根目錄清單加入五個 delegates。
- 未變更：根目錄合併頁（含切換器）、`/en/`、`/d/` 都保留不變。D 獨立頁沿用現行設定隱藏客服。
- 驗證：
  - 靜態檢查：`python3 tools/assets.py check` 通過（242 項，5 份子清單）；`python3 tools/build-en.py` 產生 8 頁；五份 script.js 用 `node --check` 檢查、sitemap XML 解析、`git diff --check` 都通過。
  - 樣式比對：Chromium 中英 × 390／1440 × 五版共 20 組，將獨立頁與合併頁 `#design-x` 的版型根節點下每個元素的 23 項 computed style 逐一比對，素材路徑正規化後 0 差異。另確認元素數相同、無切換器、無 pageerror 或 4xx、無破圖或水平溢出。
  - 互動檢查（同 20 組）：願景左右箭頭、回到頂端、客服開啟（D 為隱藏）、語言切換導向同資料夾的 `en/` 或上一層，都通過。
- 已知既有問題（非拆分造成）：A～C 選單點「人才招募」停在 header 下 20～38px，英文手機點「關於我們」偏差 -5～-18px；合併頁實測數值完全相同。
- 發布狀態：未推送、未部署。deploy-pages 只監聽 main 與預設分支，這個分支推送後不會部署。合併後資料夾網址為 `…/mootech_website/design-x/`，合併後需實際驗證。
- 下一步：使用者決定是否推送或開 PR、是否要讓資料夾單獨部署成根網域（資料夾內的 robots.txt 才會生效），以及是否保留根目錄合併頁。之後改文案時，要同步根目錄與對應資料夾，或修改 index.html 後重新拆分（加 `--force` 會覆蓋資料夾內的修改）。

### 2026-11-26：LinkedIn 連結換成公司頁

- 依使用者指示，把 A～D 聯絡區的 LinkedIn 連結從 `https://www.linkedin.com/` 首頁暫時連結換成 `https://sg.linkedin.com/company/MOOTECH-private-limited`。E 原本就沒有 LinkedIn，未新增。改的是根目錄 index.html；`design-a`～`design-d` 是重跑 `tools/split-designs.py --force` 同步的，只差這 4 行。英文頁沿用同一連結。
- 分支：`claude/split-designs-v2`，未推送。主線（正式站）還是舊連結。
- 驗證：素材檢查、英文頁產生、`git diff --check` 都通過，`git grep` 確認沒有殘留的舊連結。LinkedIn 擋自動化請求（HTTP 403），沒能用程式確認公司頁存在，要由使用者用瀏覽器確認。

### 2026-11-26：「內容待確認」移除外框

- 依使用者指示，五版中英文「軟體開發」下方的「內容待確認／Content to be confirmed」移除框線。共用規則 `.service-draft` 拿掉 border 與圓角，左右內距 7px 改為 0，讓文字和標題左緣對齊；字級和顏色不變。根目錄 index.html 修改後重新拆分，五個資料夾的 style.css 只差這一行。
- 驗證：Chromium 1440 檢查 20 頁（五版 × 中英文 × 合併頁／獨立頁），所有 `.service-draft` 的框線為 0、內距為 0，無 pageerror；A 中文與 E 英文截圖已目視確認。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：選單「人才招募」改連到「MOOTECH 願景」

- 依使用者指示，A～E 主選單「人才招募／Careers」（B 是 `/人才招募`）的錨點由 `#vX-careers` 改成 `#vX-vision`，選單文字不變。招募區（`#vX-careers`）的 section 和四個職缺都保留，目前沒有其他連結指向它。根目錄 index.html 修改後重新拆分，五個資料夾的 index.html 只差這一行。
- 驗證：Chromium 檢查 40 組（五版 × 中英文 × 合併頁／獨立頁 × 390／1440），點選單後都停在「MOOTECH 願景／MOOTECH HR Vision」標題，大多在 header 下 ±1px，無 pageerror。A 英文在頁面載入約 0.7 秒內點擊時，偶爾偏差 14～180px，合併頁和獨立頁都會出現，重跑多數都準確；判斷是載入初期圖片／字型改變版面造成的既有時序問題，不是這次修改引起的，未處理。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：「人才招募」標題靠左

- 依使用者指示，五版招募區的「CAREERS／人才招募」標題由置中改成靠左，和其他區塊標題（如員工福利）以及下方 Banner 的左緣對齊。修改 `.vd-careers > .wrap > .vd-head2`（A～D）與 `.hr-recruit > .wrap > .hr-head`（E），把 `text-align` 改成 left、`margin-inline` 改成 0。C 原本就靠左並有青綠左線，未變更。根目錄 index.html 修改後重新拆分，五個資料夾的 style.css 同步。
- 驗證：Chromium 量測合併頁與獨立頁 × 390／1440 × 五版，標題左緣都和員工福利標題相同（1440 時 A／B／D 為 146px、C 為 170px、E 為 96px；390 時 A／B／D／E 為 16px、C 為 40px）。D 中文與 E 英文桌機截圖已目視確認。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：「人才招募」標題移到「MOOTECH 願景」上方

- 依使用者指示，五版的「CAREERS／人才招募」標題從招募區移出，放進新的 `section#vX-careers-lead.careers-lead`，排在願景 section 正上方，作為人才招募整組（願景→團隊→為什麼加入→福利→招募 Banner／職缺）的開頭。新區塊沿用原招募區的 class（A～D `vd-sec vd-careers`，E `ve-sec hr-section hr-recruit`），所以各版原本的標題字型與配色不變。
- 原招募區 `#vX-careers` 保留 Banner 與四個職缺，仍在員工福利下方；拿掉了指向已移走標題的 `aria-labelledby`。
- 間距：`careers-lead` 的下內距和下一個區塊的上內距都設為 0，背景透明，讓標題和願景連成一組。C 版的 2px 區塊分隔線改畫在人才招募上方，不夾在人才招募與願景之間。
- 選單「人才招募」改連到 `#vX-careers-lead`，捲動後停在新標題位置（願景就在下方）。
- 驗證：Chromium 檢查 40 組（五版 × 中英文 × 合併頁／獨立頁 × 390／1440）：順序正確、招募區不再有標題但 Banner 與四職缺保留、新標題和願景標題左緣對齊、選單捲動落點正確、無 pageerror。第一輪有 1 組失敗，兩次完整重跑共 80 組都通過，判斷是先前記錄的載入初期落點偏差。五版桌機截圖已目視確認，C 的分隔線位置已修正。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：還原「人才招募」標題位置

- 使用者比較暫時預覽頁後，決定還原上一步：以 `git revert` 撤銷 `469d0b7`。標題回到招募區（員工福利下方、Banner 上方），維持 `a60191d` 的靠左對齊；`careers-lead` 區塊、相關 CSS 與 C 分隔線調整都已移除，選單「人才招募」再次連到 `#vX-vision`。上一節保留作為紀錄，但其中的修改已不在程式中。
- 驗證：除 HANDOFF.md 外，工作樹與 `a60191d` 完全相同（`git diff a60191d --stat -- . ':!HANDOFF.md'` 無差異）。重新產生英文頁，素材檢查通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。暫時預覽（scratchpad 的 8766 埠）已關閉並刪除。

### 2026-11-26：「人才招募」改為「加入我們」／英文 JOIN US

- 依使用者指示，網站上所有「人才招募」都改成「加入我們」，英文「Careers」改成「JOIN US」：
  - 選單（5 版；B 依路徑風格為 `/加入我們`、`/JOIN US`）
  - 招募區標題（5 版，中文和 `data-en`）
  - 聯絡區標籤：A 的 h3、D 的 kicker、E 的 dt（經 EN 字典翻譯，字典鍵改為 `"加入我們": "JOIN US"`），以及 B 的 `<small>`、C 的 `.vc-label`（這兩個原本中英文頁都顯示英文 CAREERS／Careers）
- 未變更：標題上方的大寫 kicker「CAREERS」、E 首屏「CAREERS · JOIN MOOTECH」、README／docs 裡描述用的「人才招募」，以及內部 id／class（`vX-careers` 等）。待使用者決定 kicker 是否也要改。字型子集已包含「加入我們」四個字，不需重新產生。
- 驗證：Chromium 檢查 40 組（五版 × 中英文 × 合併頁／獨立頁 × 390／1440），可見文字已無「人才招募」、「Careers」、「/careers」；選單與標題在中文頁是「加入我們」、英文頁是「JOIN US」；無水平溢出與 pageerror。B 英文選單截圖已確認 `/JOIN US` 是大寫，和其他小寫路徑風格不同，待使用者確認。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：移除「暫定」「內容待確認」等字樣（中英文）

- 依使用者指示，五版中英文的軟體開發相關文字已移除暫定／待確認字樣：
  - 卡片與詳情面板的「內容待確認／Content to be confirmed」標籤共 10 處，連同已不再使用的 `.service-draft` 樣式一起刪除。
  - 三個項目名稱拿掉「（暫定）／(draft)」：需求規劃／Requirements planning、介面設計／Interface design、功能開發／Development。
  - 兩段描述改寫：「規劃操作流程與畫面示意。／Explore user flows and interface concepts.」、「依需求範圍安排開發與測試。／Plan development and testing around the agreed scope.」
  - 客服服務選項改為「軟體開發／Software development」，說明改為「從需求規劃、介面設計到功能開發與測試，依您的使用情境打造合適的軟體。」（英文同義）。這是新寫的文案，需業務確認。
  - EN 字典刪除已不使用的「軟體開發服務規劃中…」條目。
  - README 同步更新說明。
- 驗證：Chromium 檢查 40 組（五版 × 中英文 × 合併頁／獨立頁 × 390／1440），展開「查看詳情」後頁面文字都沒有「暫定」「待確認」「規劃中」「pending」「to be confirmed」「(draft)」，三個項目名稱正確，無 pageerror。卡片標題到內文的間距五版都是 48px，和其他服務卡相同，刪除標籤後沒有留下空白。A 中文卡片與詳情截圖已目視確認。新文字的字元都在字型子集內。素材檢查、英文頁產生、`git diff --check` 都通過。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：中英切換改為不換頁

- 依使用者指示，EN／中文按鈕改為就地切換：不再跳到 `en/`、`../`，網址、`#錨點`與捲動位置都不變，可來回切換。所有頁面一致（根目錄合併頁、`/d/`、`design-a`～`design-e` 及其英文頁）。
- 為了就地切換時內容完整，一併補上：
  - 頁面標題跟著切換（EN 字典新增整句標題；英文頁載入時反查回中文標題）。
  - C 版場景提示（「往下捲動…」）改為監看語系即時更新；E 版終端機「示範資料／demo data」註記在切換時更新。
- 移除已無作用的 `<meta name="mootech-alt">` 及 `tools/build-en.py` 中三處對應改寫。`/en/`、`/en/d/`、`design-x/en/` 英文頁仍會產生，作為分享與搜尋引擎入口（hreflang、canonical 不變）。
- 驗證（Chromium）：
  - 28 組（各頁中英文 × 390／1440）切換後：未換頁、網址不變、語系／標題／按鈕文字正確；切換後的全部文字節點、alt 與 aria-label 和對應語言頁面完全一致；切回後與原頁完全相同；無 pageerror。B 桌機切換後 scrollY 改變約 200px，經確認是英文較長、瀏覽器捲動錨定讓畫面停在原內容，屬正常。
  - 互動回歸 20 組：願景箭頭、回頂、客服、語言切換通過。B／C 手機版選單錨點偏差 5～24px，上一個 commit 完全相同，是既有問題。
  - 樣式比對 20 組（合併頁 vs 獨立頁）0 差異（E 英文 390 首次出現次像素字型誤差，重跑通過）。素材檢查 242 項、五個資料夾子清單通過。
- 注意：重新整理或分享連結時仍依網址決定語言（`/` 中文、`/en/` 英文），切換結果不會被記住。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-26：依訪客所在地決定載入語系（Cloudflare trace，未 commit）

- 依使用者指示，頁面載入時向 `/cdn-cgi/trace` 查詢訪客所在地：`loc=TW` 顯示中文，其他地區、回應沒有 loc、HTTP 錯誤、連線失敗，或 1.5 秒內沒回應都顯示英文。`file://` 開啟時不查詢，直接用英文。
- 實作：
  - `<head>` 新增語系偵測腳本，盡早發出請求，結果放在 `window.MOOTECH_GEO`（Promise）。
  - 結果出來前 `html.lang-pending` 隱藏頁面（`visibility: hidden`），避免先看到中文再跳成英文。主腳本套用語系後移除；head 另設 2.5 秒保險計時，主腳本出錯也不會一直隱藏。
  - 主腳本在既有 `MOOTECH_LANG` 處理後套用偵測結果，之後按鈕仍可手動切換。
  - 所有頁面一致：根目錄、`/en/`、`/d/`、`/en/d/`、`design-a`～`design-e` 及英文頁（拆分與英文頁產生工具不需修改）。
- 驗證（Chromium，以 Playwright 模擬 trace 回應）：
  - 8 種情境 × 8 個頁面：TW、TW 延遲 0.7 秒顯示中文；US、JP、無 loc、404、連線中斷、無回應顯示英文，語系、標題、選單文字正確，網址不變，偵測後手動切換正常，無 pageerror。一般回應約 60ms 顯示頁面；無回應時 1.5 秒以英文顯示。延遲情境確認等待期間頁面隱藏。
  - 回歸（中文頁模擬 TW、英文頁模擬 US）：語系切換 28 組、互動 20 組通過（B 桌機 scrollY 變動同上一節，屬捲動錨定）；樣式比對 20 組 0 差異（D 手機曾出現一次整組寬度差，像是網路字型尚未載入，連續兩次重跑皆通過）。A／B／C 手機選單錨點偏差 5～25px，上一個 commit 相同，是既有問題。素材檢查 242 項、五個資料夾子清單、diff check 通過。
- 待確認／風險：
  - `/cdn-cgi/trace` 只有網站經 Cloudflare 代理時存在。目前 GitHub Pages 直連（mootech-asia.github.io）沒有這個路徑，上線後所有人（包括台灣）都會看到英文，要等網域接上 Cloudflare 才會依地區切換。
  - 會執行 JS 的搜尋引擎爬蟲（如 Googlebot，多從美國抓取）會把中文頁 `/` 也看成英文，可能影響中文搜尋結果。
  - 網址不再代表語言：`/` 和 `/en/` 都依地區決定，與 hreflang 宣告不一致。
- 狀態：依使用者要求先不 commit。分支 `claude/split-designs-v2`，正式站未變更。

### 2026-11-26：記住使用者手動切換的語言（未 commit）

- 依使用者指示：按 EN／中文按鈕後，把選擇存到 localStorage `mootech-lang`。之後載入（重新整理、其他頁面，同網域共用）優先使用這個選擇，不再查詢 `/cdn-cgi/trace`；沒有存過才依地區偵測。瀏覽器封鎖 localStorage 時不會出錯，改回每次依地區偵測。
- 只有手動按按鈕才會記住，地區偵測的結果不記，所以出國或改用 VPN 時仍會依當下地區決定。目前沒有「清除偏好」的介面，按回另一種語言即覆寫。
- 驗證（Chromium，模擬 trace）：
  - TW 訪客預設中文，切英文後重新整理、到 `design-d/en/`、`design-a/`、根目錄 `#design-c`、`d/` 都維持英文，且都沒有再查詢 trace。
  - US 訪客預設英文，切中文後重新整理、到 `/en/`、`design-b/` 維持中文；再切回英文後重新整理為英文。
  - 封鎖 localStorage：依地區顯示中文、按鈕可切換、無 pageerror，重新整理後依地區回到中文。
  - 回歸：語系切換 28 組通過（對照頁改用獨立瀏覽器環境開啟，避免讀到前一頁存的偏好；B 桌機 scrollY 變動同前，屬捲動錨定）。素材檢查 242 項、五個資料夾子清單通過。
- 狀態：依使用者要求先不 commit。分支 `claude/split-designs-v2`，正式站未變更。

### 2026-11-26：新增版型發佈工具 `tools/publish-design.py`（版型 D，不含自動部署）

- 依使用者指示，新增發佈工具：`python3 tools/publish-design.py d https://www.example.com/`，輸出到 `dist/design-d-www.example.com/`，內容直接上傳到目標網址即可。`dist/` 已加入 `.gitignore`（否則根目錄素材檢查會把副本當成未登錄素材）。
- 流程：執行 `build-en.py` 產生英文頁 → `check-design-assets.py` 檢查素材 → 複製資料夾（排除 `ASSET_MANIFEST.json`）→ 替換舊網址（D 版共 27 處：中英文頁各 9、sitemap 8、robots 1；先換 `design-d/` 網址，再換 JSON-LD 的網站根網址）→ 檢查。
- 檢查：無殘留 `mootech-asia.github.io`；中英文頁的 canonical／hreflang／og:url／og:image 指向新網址；HTML、CSS 引用的本機檔案都存在。`script.js` 內 E 版客服貼圖路徑在 D 輸出中不存在，只列為注意（D 不載入，split-designs.py 本來就只附帶該版用到的素材）。
- 安全限制：只改輸出資料夾，不改 `design-d`；輸出已存在需 `--force`；在專案內時輸出只能位於 `dist/` 底下（避免 `--force` 誤刪 `assets`、`tools` 等）。網址需 http(s)、不可帶 `?` 或 `#`，可為子路徑。
- 驗證：
  - 實際產生 D → `https://www.example.com/`：27 個檔案、5.8 MB；與 `design-d` 比對，`index.html` 除網址外完全相同。
  - 子路徑 `https://www.example.com/site/` 的 canonical 正確；錯誤網址、帶查詢字串、`--out` 指向根目錄／`design-d`／`assets`／`tools/x`／`dist` 本身／上層、版型代號錯誤都會被拒絕。
  - 輸出資料夾當成網站根目錄架設，Chromium 390／1440 × `/`、`/en/` × 模擬 TW／US／trace 404：語系正確（TW 中文，其餘英文）、手動切換後重新整理會記住、無破圖、無水平溢出、無 pageerror，除 Google 字型外沒有對外請求。
  - 素材檢查 242 項通過。
- 未做：自動部署（使用者不需要）、GitHub Pages 的 `CNAME` 檔（需要時再加參數）。
- 狀態：未 commit。分支 `claude/split-designs-v2`，正式站未變更。

### 2026-11-26：圖檔壓縮（願景插畫、辦公室與輪播照片）

- 依使用者核准的建議執行：
  - 辦公室 IMG179：2282×1514 無損 PNG（4,000 KB）→ WebP 1600×1062、品質 90、保留原檔 ICC（159 KB）。最大顯示寬約 678 CSS px（平板），高解析度約需 1356px，1600 已足夠。新增 `tools/export-culture-office.py` 從 SRCIMG057 重現輸出；原始無損檔仍在 SRCIMG057（使用者先前「無損」要求的原檔照樣保存，只是網頁不再直接載入）。
  - 願景插畫 21 張（IMG134–140、144–157，含未引用的三張 vision）：640×640 PNG → WebP 品質 92、alpha 無損，合計 4,974 KB → 1,155 KB。沿用相同編號，`path` 改 `.webp`，舊路徑記在 `previousPath`；舊 PNG 已刪除（git 可回溯，原稿在 source/）。`prepare-variant-characters.py`、`prepare-slender-scenes.py` 改為直接輸出 WebP（需 ImageMagick 7，本機沒有，本次以 Pillow 從原 PNG 轉檔，效果相同）。
  - 聚餐／知識分享：改回原始照片 IMG173／IMG174（與 SRCIMG054／055 位元相同，93 KB＋47 KB）。原本品質 100 的 JPG IMG177／178（512 KB＋355 KB）只是同一張原檔的重新編碼，保留為歷史交付、`references` 清空。
  - 轉檔用的 Pillow 裝在 scratchpad 虛擬環境，未改動系統 Python。
- 結果（Chromium 實測，捲完整頁、等輪播換頁）：A 5.40→0.76 MB、B 5.67→0.76、C 5.73→0.82、D 4.30→0.37、E 10.0→4.4 MB（圖片 6.8→1.1，影片 3.3 MB 未動）。首屏不變。
- 驗證：
  - 轉檔後 alpha 逐像素相同；疊在黑／白底的平均色差 0.2–1.3（滿分 255）。
  - 元素截圖前後比對 56 組（A／B／C／E × 桌機 2x／手機 3x）：尺寸全同，辦公室平均差 1.5、插畫最大 2.1；並排與放大差異圖目視確認無可見差異、顏色一致（ICC 保留）。
  - 素材檢查 242 項、五個資料夾子清單通過；`docs/ASSETS.md` 已重新產生。
  - 樣式比對 20 組：每輪 1–2 組出現 0.02–0.2px 的文字寬度差，且每次出現在不同組合，重跑即通過，屬既有字型算繪浮動。互動測試：A／B／C 手機選單錨點偏差同前（既有）；另有偶發一次 7px 落點偏差（C 桌機），重跑 4 次皆在 1px 內，屬既有的載入初期偏差。
- 未處理（評估後不需要）：E 首屏影片（720p、約 1 Mbps）、D 城市橫幅與熊圖（70–100 KB）、未引用的小綠人 GIF 約 7 MB（訪客不會下載）。
- 分支：`claude/split-designs-v2`，未推送，正式站未變更。

### 2026-11-27：願景照片輪播移到「團隊文化」段落下方

- 依使用者要求，把 A–E「MOOTECH 願景」宣言下方的三主題照片輪播（辦公空間／聚餐／知識分享），整塊移到「團隊文化」介紹段落（「我們是一群由 7 年級與 8 年級工程師組成的團隊…」）之下。輪播 HTML、圖片、文字與控制按鈕都沒改；「願景」區只剩標題與宣言。
- 根目錄 `index.html`（A–E 五處）與 `design-a`～`design-e/index.html` 都直接修改，沒有重新執行 split-designs（避免覆蓋資料夾內的既有改動）。
- 樣式（根目錄與五份 `style.css` 同步）：宣言是區塊最後一個元素時去掉下方留白；輪播接在其他元素後面時上方留出原本的間距 `clamp(28px,4vw,48px)`。輪播腳本用 `[data-vision-carousel]` 選取，換位置不影響。
- 驗證：10 處願景區都以宣言收尾、輪播都在團隊文化卡片之後；`git diff --check` 通過；`python3 tools/build-en.py` 產生英文頁；`python3 tools/assets.py check` 通過 242 項。D 版桌機 headless Chrome 截圖確認順序為願景宣言 → 團隊文化段落 → 輪播。未做 A–E × 中英文 × 手機的完整互動回歸（本次 Puppeteer 安裝被權限擋下）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：英文「JOIN US」改為「Join Us」

- 依使用者要求，所有英文「JOIN US」改為「Join Us」：A–E 選單（B 為 `/Join Us`）、招募區 h2 標題、B 聯絡區 `<small>`、C 聯絡區 `.vc-label`，以及 EN 字典 `"加入我們": "Join Us"`（A 的 h3、D 的 kicker、E 的 dt 經字典翻譯）。根目錄 `index.html` 與 `design-a`～`design-e` 的 `index.html`／`script.js` 同步。
- C 的 `.vc-label` 與 D 聯絡區 `.vd-kicker` 有 `text-transform: uppercase`，改字後畫面仍會顯示 JOIN US，因此這兩處加上 `keep-case` class，並新增 `.vc-label.keep-case, .vd-kicker.keep-case { text-transform: none; }`（根目錄、design-c、design-d 的 style.css）。同一排其他標籤（Email／Locations／Social、電子郵件／地點／社群的英文）仍維持全大寫；B 聯絡區旁邊的 LOCATIONS／SOCIAL 原文就是全大寫，未改。招募區上方的 kicker「CAREERS」未改。
- 驗證：英文頁重新產生後，網站檔案（含 en、d、design-x/en）已無「JOIN US」；`git diff --check` 通過；素材檢查 242 項通過。未做瀏覽器截圖確認。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：願景宣言加上與「團隊文化」相同的卡片底色與框線

- A–E「MOOTECH 願景」宣言外層加一層卡片，沿用團隊文化介紹的同一組 class：A／B／C／E 為 `hr-card hr-prose`（C 依原設計只有底線），D 為 `vd-glass vd-team-intro`，另加 `vision-card` 標記。底色、框線、圓角、內距與團隊文化卡片相同。
- 宣言原本的字級、行高與 76ch 寬度保留：新增 `.vision-card .vision-statement` 覆蓋卡片內 `p` 的 15.5／16px 字級。根目錄 `index.html` 與 `design-a`～`design-e` 的 `index.html`／`style.css` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過；素材檢查 242 項通過。headless Chrome 桌機 1440 截圖目視 A、C、D：宣言卡片與團隊文化卡片外觀一致。B、E、手機與英文頁未截圖。
- 另：先前 `graphify update` 產生的未追蹤 `graphify-out/` 已依使用者要求刪除。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：「成立年份」卡片 2016 → 2012

- 依使用者要求，只把「成立年份，深耕企業 IT 服務」卡片的數字改為 2012（A、D、E 有此卡；根目錄 `index.html` 與 `design-a`／`design-d`／`design-e`）。
- 使用者確認其他 2016 先不改：關於我們內文「成立於 2016 年」、首屏 SINCE 2016、B 版 FOUNDED／founded、C 版 Est. 與內文、E 版首屏「2016 成立」、客服公司介紹、meta description／og／JSON-LD，以及 `tools/build-d-tech-social.py`。目前同頁會同時出現 2012 與 2016，待業務確認正式成立年份後再統一。
- 驗證：英文頁重新產生；`git diff --check` 通過。純文字數字修改，未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：「關於我們」公司介紹段落改寫

- 依使用者提供文字，把 A／B／D／E「關於我們」的「MOOTECH 成立於 2016 年，據點位於新加坡與台灣…」改為「MOOTECH 於 2012 年在新加坡成立總部，2016 年設立台灣分公司，專注為企業打造低延遲、高可用的網路傳輸環境。我們的服務涵蓋企業級連線、國際專線、高併發直播串流，以及量身規劃的網路架構優化與系統整合。」C 版沒有這段。
- EN 字典同步改鍵與英文（使用者定稿）：「Headquartered in Singapore since 2012 with a branch office established in Taiwan in 2016, MOOTECH specializes in building low-latency, high-availability network transmission environments for enterprises. Our services encompass enterprise connectivity, international private leased circuits (IPLC), high-concurrency live streaming, as well as tailored network architecture optimization and system integration.」根目錄與 `design-*/index.html`、`design-*/script.js` 同步。
- 字典內另有一條舊的「…DDoS 防護…」版本（頁面未使用），未動。其他 2016 位置（SINCE 2016、B FOUNDED、C Est.、E 首屏、客服、SEO）依使用者前一輪決定仍未改。
- 驗證：英文頁重新產生；`git diff --check` 通過。未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：「關於我們」對等互聯段落改寫（中英文）

- A–E「關於我們」第二段依使用者定稿替換。中文：「我們建置亞洲區域優化線路，並在香港（HKIX）、馬來西亞（MYIX）、新加坡（SGIX）與日本（JPIX）等核心網路交換中心直接對等互聯（Peering）。流量不必繞經多層轉接，路由更短、延遲更低，讓您的關鍵業務隨時保持安全、流暢與穩定。」英文（EN 字典）：「We operate regionally optimized routes across Asia and maintain direct peering at major internet exchange points, including Hong Kong (HKIX), Malaysia (MYIX), Singapore (SGIX), and Japan (JPIX). By eliminating unnecessary multi-hop transit, we deliver shorter routing paths and lower latency—ensuring your mission-critical operations remain secure, seamless, and reliable at all times.」
- 根目錄 `index.html` 與 `design-*/index.html`、`design-*/script.js` 同步；字典內舊的「…DDoS 緩解機制…」版本頁面未使用，未動。
- 驗證：英文頁重新產生；`git diff --check` 通過；舊中英文已不在網站檔案。未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：主標語改為「Complete IT solutions, one move ahead.」（中英文同一句）

- 依使用者要求，中文「透過創新推動企業發展」與英文「Driving business through innovation」都改為英文「Complete IT solutions, one move ahead.」，中文頁也顯示英文。
- 首屏：A 副標 `<p>`；B h1 為「Complete IT solutions,<br>one move <em>ahead.</em>」（漸層強調移到 ahead.）；C claim 為「Complete IT solutions, <span>one move ahead</span>.」（青綠底強調）；D h1 兩行 l1「Complete IT solutions,」、l2「one move ahead.」（品牌漸層）。E 首屏原本沒有此標語。
- 中英文 `<title>`、og:title、A／B／C／E 的 og:image:alt（`MOOTECH｜…`／`MOOTECH | …`）同步；EN 字典改值並刪除已不再需要的「透過創新推動企業發展」條目；`tools/build-en.py` 英文標題與 `tools/split-designs.py` 的 og:image:alt 同步。
- 未改：D 版分享宣傳圖 IMG169／170 圖上仍印著舊標語，D 的 og:image:alt（中文、`build-en.py` 的 `D_SOCIAL_EN_ALT`）描述的是這張圖，所以保留；`tools/build-d-tech-social.py` 也未改。要換宣傳圖需重新產生素材並更新清單／指紋。
- 驗證：英文頁重新產生；`git diff --check`、兩支 Python 工具語法檢查通過。headless Chrome 1440 截圖目視 A、B、C、D 首屏換行與強調樣式正常；390 截圖因 headless 視窗最小寬度限制不準確，手機版未實測（D h1 無 nowrap，會自動換行）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：B／D 首屏副標改寫（中英文）

- 依使用者定稿，B `.lead` 與 D `.vd-sub` 首屏副標替換。中文：「面對快速變動的市場，IT 不只是後勤支援，更是企業領先的關鍵。我們以全局視角為您打造完整的科技基礎建設，協助企業預見趨勢、超前部署，在數位轉型浪潮中始終快人一步。」英文（EN 字典）：「In a rapidly evolving market, IT is more than support—it’s your competitive edge. With a holistic view of your technology ecosystem, we build complete, future-ready IT foundations that keep your business one move ahead of change.」
- 根目錄 `index.html` 與 `design-b`／`design-d/index.html`、五份 `design-*/script.js` 字典同步。A／C／E 首屏沒有這段。
- 驗證：英文頁重新產生；`git diff --check` 通過。headless Chrome 1440 截圖 B、D 英文首屏：副標 4 行／3 行，未擠壓按鈕或下方資訊列。中文首屏與手機未截圖（本機預覽語系偵測預設顯示英文）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：解決方案區說明句改寫（中文）

- B、D「解決方案」標題下說明由「六個服務模組，可獨立導入，也能組合成完整的企業 IT 基礎。」改為「提供六個服務模組，可獨立導入，也能組合成完整的 IT 基礎架構解決方案。」A／C／E 沒有這句。根目錄與 `design-b`／`design-d/index.html`、五份 `design-*/script.js` 字典鍵同步。
- 英文維持原譯「Six service modules, used independently or together as your enterprise IT foundation.」，待使用者決定是否改寫。
- 驗證：英文頁重新產生；`git diff --check` 通過。純文字替換，未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：「6 大」卡片移除「解決方案：」前綴（中英文）

- A／D／E「關於我們」的「6 大」卡片說明，由「解決方案：直播串流、網路連線、國際線路、架構優化、系統整合、軟體開發」改為「直播串流、網路連線、國際線路、架構優化、系統整合、軟體開發」。使用者訊息寫「播串流」，判斷為漏字，採「直播串流」。
- 英文改為「Live streaming, connectivity, international lines, optimisation, integration and software development」（去掉「Solutions:」，streaming 補為 live streaming 與中文對應）。根目錄與 `design-a`／`design-d`／`design-e/index.html`、五份 `design-*/script.js` 字典同步；字典內 DDoS 等舊版條目頁面未使用，未動。
- 驗證：英文頁重新產生；`git diff --check` 通過。純文字替換，未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：「6 大」改為「六大解決方案」（中英文）

- A／D／E「關於我們」卡片大字由「6 大」改為「六大解決方案」；EN 字典 `"6 大": "6 core"` 改為 `"六大解決方案": "Six core solutions"`。D 首屏統計列的「6 大方案／6 core solutions」不在本次範圍，未動。根目錄與 `design-a`／`design-d`／`design-e/index.html`、五份 `design-*/script.js` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過。headless Chrome 1440 英文頁截圖 A、D：「Six core solutions」單行、卡片未變形。E、中文頁與手機未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：願景區去掉「HR」字樣

- A–E 願景區 kicker「HR VISION · INNOVATION」改為「VISION · INNOVATION」，英文標題「MOOTECH HR Vision」改為「MOOTECH Vision」；同一字串也出現在 Let’s Go 按鈕英文「Explore MOOTECH HR Vision」，一併成為「Explore MOOTECH Vision」。根目錄與 `design-*/index.html`、`design-*/script.js` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過；網站檔案已無「HR Vision／HR VISION」。純文字替換，未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：D 首屏「6 大方案」改為「六大解決方案」

- D 首屏服務標籤列下方統計由「6 大方案」改為「六大解決方案」，英文 data-en 由「6 core solutions」改為「Six core solutions」，與「關於我們」卡片一致。根目錄 `index.html` 與 `design-d/index.html` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過。headless 截圖時此列仍在進場動畫中未顯示，未目視確認（16px 單行短字，影響低）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：願景宣言改寫（中英文）

- A–E 願景宣言依使用者定稿替換。中文：「MOOTECH 始終相信，卓越的網路服務源自於優秀的團隊。我們致力於為亞太企業打造低延遲、零中斷的數位連線體驗，並為渴望突破的你，提供一個橫跨新加坡與台灣的國際級舞台，讓每一次的技術創新與專案落地，都成為推動產業前進的關鍵力量。」英文（data-en）：「At MOOTECH, we firmly believe that exceptional network services stem from an extraordinary team. Dedicated to delivering low-latency, uninterrupted digital connectivity for enterprises across the Asia-Pacific region, we offer a cross-border stage spanning Singapore and Taiwan for ambitious talents—empowering you to turn every technological innovation and project delivery into a driving force for the industry.」根目錄與 `design-*/index.html` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過。headless Chrome 1440 截圖 D 英文：宣言卡片 5 行，排版正常。其他版、中文與手機未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：團隊文化介紹改寫（中英文）

- A–E「團隊文化」介紹段落依使用者定稿替換（原「我們是一群由 7 年級與 8 年級工程師組成的團隊…」）。中文：「我們擁有一支充滿活力且務實的專業團隊，擅長以創新思維解決並維護複雜的 IT 基礎設施。在創新、靈活且包容的氛圍下，每一天都充滿挑戰與腦力激盪，持續進化與技術精進更是深植於團隊 DNA 的核心精神。無論你是工程師、專案管理或維運人才，都能在這裡掌握最前沿的科技脈動、盡情發揮潛能，並透過跨領域協作參與亞太骨幹網路與大型串流專案，展現無可替代的影響力。」英文（data-en）為使用者提供的對應段落（We are a dynamic, pragmatic team of professionals…cross-functional teamwork.）。根目錄與 `design-*/index.html` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過；舊中英文已不在網站檔案。純文字替換，未截圖（段落位於滿版卡片內，無寬度限制）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：頁尾公司名稱改為「Mootech Pte. Ltd.」

- A–E 頁尾「Mootech 私人有限公司」改為「Mootech Pte. Ltd.」（中文頁也顯示英文公司名）。EN 字典兩條合併字串的鍵同步改名；`"Mootech 私人有限公司": "Mootech Pte. Ltd."` 改名後成為自我對應，已刪除。根目錄與 `design-*/index.html`、`design-*/script.js` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過；網站檔案已無「私人有限公司」。純文字替換，未截圖。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：聯絡區信箱改為 mailto 連結

- A–E 聯絡區「電子郵件／EMAIL／Email」下的 contact@mootech.asia 包成 `<a href="mailto:contact@mootech.asia">`，點擊開啟訪客的郵件程式。未加新樣式，沿用各版聯絡區既有連結樣式（與 LinkedIn／查看職缺相同：A 底線、B 青藍、C 青綠底線、D 青藍、E 依版型）。根目錄與 `design-*/index.html` 同步。
- 驗證：英文頁重新產生；`git diff --check` 通過。headless Chrome 1440 截圖 A、D 英文聯絡區，信箱已呈現連結樣式且與同欄其他連結一致。未實測點擊後開啟郵件程式（依訪客裝置設定）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-27 文案與版面調整一併提交），未推送，正式站未變更。

### 2026-11-27：願景宣言卡片文字填滿

- 依使用者要求，`.vision-card .vision-statement` 加 `max-width: none`，取消原 76ch 寬度上限，宣言文字填滿卡片內寬（與團隊文化段落一致）。根目錄與五份 `design-*/style.css` 同步；未改其他樣式。
- 驗證：`git diff --check` 通過、英文頁重新產生。headless Chrome 1440 截圖 D 英文：宣言由 5 行變為 4 行、左右貼齊卡片內距。其他版、中文與手機未截圖。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-27：聯絡表單加入 Cloudflare Turnstile

- A–E「聯絡我們」表單在「送出需求」按鈕前加入 Turnstile 容器（`.cf-turnstile`，sitekey 暫用 Cloudflare 測試鍵 `1x00000000000000000000AA`；A／C `data-theme="light"`，B／D／E `dark`）。桌機與按鈕同列、在按鈕左側；≤560px 改直排，驗證在按鈕上方（共用樣式 `form[data-form] .row`，根目錄與五份 `style.css`）。
- 腳本：動態載入 `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=mootechTurnstileLoad`，只渲染目前顯示版型的表單（根目錄切版時 `show()` 再渲染）；容器寬度不足 300px 用 compact。語言依 `<html lang>`（en／zh-tw），中英切換時移除並重新渲染（已完成的驗證會清掉）。送出時未載入、載入失敗或尚未取得 token 會在 form-note 提示，不顯示送出成功；成功提示後 reset。
- 客服「最後聯絡表單」讀取官網欄位時改為排除 hidden input，避免把 Turnstile 的 `cf-turnstile-response` 當成欄位（原本會因沒有 label 而出錯）。客服表單本身未加驗證。
- 限制：網站沒有後端，token 未經 siteverify（需 secret key）驗證，目前只是前端門檻、不具實際防護；測試 sitekey 會顯示「For testing only」紅字且永遠通過。上線需換正式 sitekey（並把網域加入 Turnstile 設定），寄信後端串接時再做 siteverify。README 已註明。
- 驗證：五份 `script.js` 與根目錄 inline JS `node --check` 通過；英文頁重新產生；`git diff --check`、素材檢查 242 項通過。本機 http.server + headless Chrome：D、A 英文、根目錄 B 皆只渲染目前版型的 widget 並產生 `cf-turnstile-response`；截圖確認 1100px 寬 D／A 驗證在按鈕左側、390px 寬 D 驗證在按鈕上方，英文頁元件顯示英文。未實測點擊送出（未通過／通過）流程與中英切換重新渲染（本機無 Puppeteer）。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-27：Turnstile 版面微調

- 桌機：「送出需求」按鈕 `margin-left: auto` 靠右，Turnstile 留在左側；form-note 改為獨佔一行（`flex-basis: 100%`、靠右，空白時 min-height 0）。
- 手機（≤560px）：Turnstile 容器固定 `height: 70px`，載入前也保留空間（不再 display:none）；取消原「容器 <300px 改 compact（140px 高）」邏輯，一律 normal（300×65）。按鈕恢復靠左、提示靠左。容器窄於 300px 的極窄螢幕，元件會略超出表單內距（未裁切，以免遮住 Cloudflare 標誌）。
- 根目錄與五份 `style.css`／`script.js` 同步。驗證：`node --check`、英文頁產生、`git diff --check` 通過；本機 http.server 截圖 1100px 寬 A／D 按鈕靠右、390px 寬 D 驗證在按鈕上方且高度 70px。未實測點擊送出流程。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-27：聯絡表單串接寄信 API（JSON POST）

- A–E 官網聯絡表單按「送出需求」改為 `fetch` POST 到 `SEND_EMAIL_URL = "http://192.168.200.45:8888/api/v1/send_email"`，`Content-Type: application/json`，內容 `{company, name, email, phone, message, "cf-turnstile-response"}`（D 為 `#d-company`／`#d-name`／`#d-email`／`#d-phone`／`#d-message`，其他版同名欄位 `a-`～`e-` 前綴）。值會 trim。
- 驗證：Turnstile 未載入／無 token 時不送；聯絡人必填；email 以 `type=email` 加正則（需含 @ 與網域點號）檢查；長度上限 company 200、name 100、phone 30、message 5000，HTML 同步加 `maxlength`（客服最後表單讀官網欄位，會一併套用），JS 再檢查一次（防程式帶入超長值）。中英文錯誤提示。
- 送出中顯示「送出中…」並停用按鈕；HTTP 2xx 顯示成功並清空表單；非 2xx、網路錯誤或 15 秒逾時顯示失敗並保留內容、console 記錄錯誤；每次結束 reset Turnstile（token 只能用一次）。原「此為設計預覽」提示已移除。
- 風險：API 為內網 HTTP。正式站是 HTTPS（GitHub Pages），瀏覽器會以混合內容擋下請求；公開網站連內網位址也受 Chrome 私有網路存取限制。只有在同網段、以 HTTP 開啟的網站才可能送達。API 需處理 CORS 預檢、以 secret key 呼叫 Turnstile siteverify，並自行驗證欄位長度。
- 驗證：`node --check`（五份 script.js、根目錄 inline）、英文頁產生、`git diff --check` 通過。本機測試頁（同源 iframe 載入 design-d 英文頁，替換 fetch 與 Turnstile token）：maxlength 200／100／30／5000；公司 201 字被擋且未送出；`a@b` 原生驗證通過但被正則擋下；正常資料送出時按鈕停用、POST 至上述網址、JSON 與指定格式一致（含換行）；回 200 後清空表單、按鈕恢復、Turnstile reset 1 次；回 500 顯示失敗、保留資料。未連到實際 API 測試（本機無法連 192.168.200.45）。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-27：送出按鈕停用樣式

- 送出中按鈕已有 `disabled`（與 `_sending` 防重送），但五版原本沒有停用外觀。新增共用樣式：`form[data-form] [type="submit"]:disabled` 半透明（opacity .5）與 `cursor: not-allowed`；停用時取消 hover 效果（D 的上浮／陰影／箭頭旋轉、B 的光暈，A／C／E 的 hover 底色改回原色）。根目錄與五份 `style.css` 同步。
- 驗證：英文頁產生、`git diff --check` 通過。本機測試頁將五版按鈕設為停用後截圖，A–E 皆呈現淡化。hover 取消效果未實測（headless 無法模擬滑鼠懸停）。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-30：規格區標題改為「國際線路」

- 依使用者要求，A–D 規格區（SPECIFICATIONS）標題「服務細項與線路類型」改為「國際線路」，並移除下方說明「完整服務內容與線路規格。」。英文對應「Service details and line types」改為「International Lines」、移除「Full service details and connectivity specifications.」。E 版沒有此區。
- 英文沿用 EN 字典既有的 `"國際線路": "International Lines"`；舊的兩筆字典項目已刪除。根目錄 `index.html`（A–D 四處＋字典）與 `design-a`～`design-d/index.html`、`design-a`～`design-e/script.js` 直接修改，未重跑 split-designs。樣式檔中的區塊註解仍寫舊名稱，未改。
- 驗證：網站檔案已無舊中英文字串；`python3 tools/build-en.py` 產生英文頁、`git diff --check` 通過。瀏覽器實測被權限擋下，未做截圖或執行時翻譯確認（翻譯機制為文字節點整段比對字典，靜態核對應顯示 International Lines）。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：IP Transit 移除中國電信合作與「中國與」

- 依使用者要求，A–D 規格區 IP Transit 項目移除「與中國頂尖電信供應商合作」，「中國與東南亞區域專有的優化線路」改為「東南亞區域專有的優化線路」。E 版「IP Transit 全球線路」說明同步改為「涵蓋全球、支援 IPv4 與 IPv6，並提供東南亞區域專有的優化線路。」
- 英文：刪除「Partnerships with leading Chinese carriers」字典項目；新增「Optimised routes for Southeast Asia」；E 說明改為「Global coverage with IPv4 and IPv6, and dedicated optimised routes for Southeast Asia.」。根目錄 `index.html` 與 `design-a`～`design-e` 的 `index.html`／`script.js` 同步直接修改。
- 其餘提到中國的地方已在下一則一併移除。
- 驗證：英文頁產生、`git diff --check` 通過；未做瀏覽器實測。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：全站移除其餘提到中國的文案

- 依使用者要求，網站其餘提到中國的地方全部移除，中英文同步（根目錄 `index.html` 與 `design-a`～`design-e` 的 `index.html`／`script.js` 直接修改）：
  - A–D「全球線路」卡、B 解決方案頁籤：刪除「（並）與中國頂尖電信供應商合作」／「leading Chinese carrier(s)」。
  - 對等互聯、CDN、網路連線說明、E 全球據點：「中國與／及／、東南亞」改為「東南亞」，英文「China and Southeast Asia／SE Asia」改為「Southeast Asia／SE Asia」。
  - E 概況「CN · SEA」改為「SEA」，說明改為「東南亞優化線路」。
  - 客服服務說明改為「並提供東南亞優化線路」；客服詢問地區的選項移除「中國／China」，剩台灣、新加坡・東南亞、跨國多地。
- `docs/FIGMA_SYNC_2026-11-25.md` 是過去的同步紀錄，保留原文。
- 驗證：網站檔案與生成的英文頁（en、d、design-x/en）已無「中國／China／Chinese／CN ·」；六份 EN 字典無衝突重複鍵；`node --check` 五份 script.js 與根目錄 inline script 通過；英文頁產生、`git diff --check` 通過。未做瀏覽器實測。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：直播串流加上執照與版權說明

- 依使用者要求，A–E「直播串流」細項「不間斷與容錯」下方新增 `<p class="service-note">`：「* MOOTECH 僅提供串流技術；客戶須自行取得所在地區的合法執照與轉播版權，並遵守當地法規。」英文經 EN 字典翻成「* Mootech provides only streaming technology. Customers are responsible for obtaining all licenses and broadcast rights required in their jurisdiction and for complying with local laws and regulations.」（使用者原文 `technology.Customers` 少一個空格，已補上；英文依原文寫 Mootech）。
- A–D 在規格區 `.sp-group`，E 在服務完整內容 `.service-full-group`。樣式：12px、行高 1.6、紅色 #e5484d（使用者要求縮小並改紅色），無外距。根目錄 `index.html` 與 `design-a`～`design-e` 的 `index.html`／`style.css`／`script.js` 同步。
- 驗證：英文頁產生、`git diff --check`、`node --check` 通過；headless Chrome 執行 design-a、design-e 英文頁，DOM 中說明已顯示英文。未截圖目視版面。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：招募福利英文文案調整

- 依使用者要求，A–E 招募福利卡的英文（`data-en` 屬性）：「Better-than-statutory leave」→「Annual Leave」、「Upgrading & Training」→「Learning and Development」、「Flexibility & team life」→「Flexibility & Culture」、「Flexible hours, regular meals and tea breaks, team events and local / overseas trips.」→「Enjoy flexible working hours, team meals and tea breaks, company events, and local or overseas retreats.」。中文未改。根目錄 `index.html` 與 `design-a`～`design-e/index.html` 同步。
- 驗證：舊字串已無殘留；英文頁產生、`git diff --check` 通過。未做瀏覽器實測。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：進修補助英文說明縮短

- 依使用者要求，A–E 招募「Learning and Development」卡英文說明改為「The company invests in you — learn and grow.」（刪除 with no financial burden）。中文未改。根目錄 `index.html` 與 `design-a`～`design-e/index.html` 同步。
- 驗證：英文頁產生、`git diff --check` 通過。未做瀏覽器實測。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：關於我們移除交換中心代號

- 依使用者要求，A–E 關於我們段落「香港（HKIX）、馬來西亞（MYIX）、新加坡（SGIX）與日本（JPIX）」改為「香港、馬來西亞、新加坡與日本」；英文「Hong Kong (HKIX), Malaysia (MYIX), Singapore (SGIX), and Japan (JPIX).」改為「Hong Kong, Malaysia, Singapore, and Japan.」，EN 字典鍵同步更新。其他區塊（對等互聯說明、E 據點等）的 HKIX／MYIX／SGIX／JPIX 未改。
- 驗證：英文頁產生、`git diff --check` 通過；headless Chrome 確認 design-a、design-e 英文頁顯示新英文句。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：關於我們英文移除「(IPLC)」

- 依使用者要求，A–E 關於我們英文「international private leased circuits (IPLC)」改為「international private leased circuits」（EN 字典值，中文未改）。根目錄 `index.html` 與 `design-a`～`design-e/script.js` 同步。
- 驗證：英文頁產生、`git diff --check` 通過。
- 分支：`claude/split-designs-v2`，已 commit（2026-11-30 文案調整一併提交），未推送，正式站未變更。

### 2026-11-30：寄信 API 改為 https://www.mootech.asia

- 依使用者要求，`SEND_EMAIL_URL` 先由 `http://192.168.200.45:8888` 改為 `http://192.168.200.52:8888`，再改為 `https://www.mootech.asia`；現值 `https://www.mootech.asia/api/v1/send_email`（路徑不變）。根目錄 `index.html` 與 `design-a`～`design-e/script.js` 同步，README 的目前設定說明一併更新；上方 2026-11-27 紀錄保留舊位址作為歷史。
- 改為公開 HTTPS 後，不再有混合內容與私有網路存取問題。但網站目前的 canonical 是 `mootech-asia.github.io`，與 API 不同源：API 需回應 CORS（含 `Content-Type: application/json` 的預檢 OPTIONS），允許實際部署網域。端點是否已上線未確認。
- 驗證：`node --check` 五份 script.js、英文頁產生、`git diff --check` 通過。未實際送信測試。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-11-30：publish-design.py 新增寄信 API 網域與 Turnstile sitekey 參數

- 依使用者要求，`tools/publish-design.py` 新增兩個必填參數：`--api-domain`（只填 `https://網域`，不含路徑）與 `--sitekey`。只改輸出資料夾：`script.js` 的 `SEND_EMAIL_URL` 網域換成 `--api-domain`（路徑 `/api/v1/send_email` 保留），中英文頁所有 `data-sitekey` 換成 `--sitekey`。`design-x` 本身仍是 `https://www.mootech.asia` 與測試金鑰 `1x00000000000000000000AA`。
- 防呆：網站 HTTPS 而 API 為 HTTP 時中止；API 含路徑、sitekey 格式不符、找不到 SEND_EMAIL_URL 或 data-sitekey 時中止；第 5 步確認兩者都已替換。完成時提醒 CORS（不同源時）、Turnstile 允許主機名稱，使用 Cloudflare 測試金鑰時另外警告。README 用法同步更新。
- 驗證：以 `d https://www.example.com/ --api-domain https://api.example.org --sitekey 0x4AAAAAAATestKey_123` 輸出到 scratchpad，script.js 與中英文頁替換正確、檢查通過；缺參數、HTTP API、API 含路徑、sitekey 含空白四種錯誤皆正確中止。`py_compile`、`git diff --check` 通過。
- 分支：`claude/split-designs-v2`，已 commit，未推送，正式站未變更。

### 2026-12-01／Claude：GitHub 網站同步正式環境（www.mootech.asia）
- 任務與狀態：已完成。查證正式站 HTML／style.css／script.js 即 `claude/split-designs-v2` 的 design-d 發布結果（僅差發布時的 Turnstile 正式金鑰與 Cloudflare email 混淆），使用者選擇把 GitHub 網站部署分支 `claude/inspiring-hypatia-rpjq0j` 整批前進到該分支（20 個 commit：文案／標語／願景版面／加入我們／LinkedIn／語言切換與地區偵測／A～E 獨立資料夾／表單寄信 API＋Turnstile）。
- github.io 相容修正（根目錄頁與 design-a～e 的 index.html、script.js 同步套用，未重拆資料夾，以免帶入根目錄較新的未發布樣式）：
  - 語言偵測：`/cdn-cgi/trace` 回 404（非 Cloudflare 主機）時沿用頁面本身語系，不再落回英文；正式站 trace 正常時行為不變。
  - 聯絡表單：寄信 API 只允許同源（CORS 預檢自 github.io 回 400、無 allow-origin），頁面與 API 不同源時改開 mailto 並帶入表單內容；同源（正式站）仍走 API＋Turnstile。
- 驗證：本機 Chromium 根目錄、en、#design-a、design-b、design-d（390）、design-d/en（390）語系正確、頁面顯示、表單走 mailto 且無 API 呼叫；唯一 404 為預期的 /cdn-cgi/trace。D 版中英各區塊與正式站逐段比對一致（僅聯絡區的上述兩項發布差異）。`tools/assets.py check` 通過。
- 未驗證：mailto 實際開啟郵件程式（無頭瀏覽器無法驗證）；A～C、E 版內容未與正式站比對（正式站只發布 D）；正式站本身未變更。

### 2026-12-01／Claude：D 版主視覺徽章年份 2016 → 2012
- 依使用者指示，D 版 hero 徽章「SINCE 2016 · SINGAPORE · TAIWAN」改為「SINCE 2012 …」：根目錄 index.html（#vd-top）、design-d/index.html；d/ 與英文頁由工具重新產生。A 版 eyebrow、E 版「SINCE 2016 · IPLC…」及 meta 描述「成立於 2016 年」未改（未被要求）。
- 正式站 www.mootech.asia 無法由此環境上傳：以 `tools/publish-design.py d https://www.mootech.asia/ --api-domain https://www.mootech.asia --sitekey <正式 sitekey>` 產生發布檔，交付使用者只含 index.html、en/index.html（語言偵測 404 相容段還原成正式站原樣，script.js 不上傳）；與線上檔逐行比對僅差徽章年份（另有 Cloudflare 邊緣插入的 email 混淆，屬線上自動處理）。
- 發布狀態：依使用者指示只更新 GitHub 網站（不動 www.mootech.asia）；dad7014 已推部署分支 claude/inspiring-hypatia-rpjq0j，Deploy to GitHub Pages run 46624379021 success。

### 2026-12-03／Claude：GitHub 網站 D 版同步正式站（標題依語系）
- 依使用者「標題依語系調整、照正式站／同步正式版本」：正式站 www.mootech.asia 已改中文大標「全方位 IT 解決方案，佈局先機」、中文 title／og:title、徽章「創立於2012 · 新加坡 · 台灣」，並清除 D 用不到的 A／B／C／E 樣式與程式。
- 根目錄 index.html（GitHub 網站 #design-d 實際頁）與 design-d/index.html：title／og:title、D 大標、徽章改同正式站；徽章加 data-en「SINCE 2012 · SINGAPORE · TAIWAN」（正式站缺此屬性，英文頁會顯示中文徽章，GitHub 版保留英文）；EN 對照表的中文標題 key 由舊英文字串改為新中文標題（英文頁切回中文時反查標題）。design-d/style.css、script.js 改用正式站檔案，再套 github.io 相容（表單 mailto、trace 404 沿用頁面語系）；design-d 字型子集同正式站。根目錄字型子集原本已過期，若全量重產會超過 7000 長度警告，故只在原子集加入新字「局」。
- 驗證：本機 Chromium 根目錄 #design-d（1440）、en/#design-d、design-d/（390）、design-d/en/（390）：title、大標、徽章正確，頁內中↔英切換三者皆跟著變，思源黑體含新字；表單在 github.io 走 mailto、無 API 呼叫；唯一 404 為預期 /cdn-cgi/trace。publish-design 產出與正式站逐行比對：僅差 github.io 相容段與徽章 data-en。assets check PASS。

### 2026-12-18｜回到頂端按鈕移到右側
- 根目錄 index.html 與 design-a～e 的 style.css／script.js：`.site-top-btn` 由左下改為右下（桌機 24px、手機 16px），與客服重疊時只往上抬高，不再換到另一側。
- 驗證：D 版 1440／390、A 版 1440／390、E 版 390；按鈕在右下，A 版桌機自動抬到客服上方；console 0 錯誤。
- 發布：推 GitHub Pages 部署分支；正式站 www.mootech.asia 需另以 tools/publish-design.py 上傳，未更新。
