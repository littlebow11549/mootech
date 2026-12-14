# bo_system — Codex／Claude 交接

**2026-12-14｜派工鐵則**　先讀[固定派工順序與工單](MODULAR_WORKFLOW.md)。總監依第 7 節分派，新增工作歸既有部門，逐項回報百分比與證據。僅更新流程文件，未改產品程式或素材。

## 2026-12-14｜跨 repo 模組分工開工規則

- 下一個接手對話先讀 [AGENTS.md 的跨 repo 鐵則](AGENTS.md#跨-repo-開發鐵則中央模組分工與交接2026-12-14)。中央拆單並認領路徑；代表樣先驗，新設計先在原對話預覽，再量產、獨立複核和交接。
- 規則提交：`32481f5401b6`。已從預設分支回讀確認同版規則；只更新開工與交接文件，不改程式、玩法、素材或發布設定。下一件工作先寫模組工單。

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

- 第三方支付設定後台的前端介面原型，入口 index.html；不能只因畫面能操作就宣稱實際付款服務已串接。
- `assets/` 保留字型分段、程式與 map.json；目前登錄的是 115 份字型，沒有獨立圖片、音樂、特效貼圖或 3D 檔案。
- 字型雜湊檔名與映射有依賴，屬明確登錄的 contract；不要為了命名把字型拆散或任意移到 fonts/ 造成缺字。
- 新增美術時才建立對應分類和製作清單，不建立空的圖片／音樂／3D 目錄。

## 本機與相關驗證

```bash
python3 -m http.server 8000
python3 tools/assets.py check
```

純素材規範修改只驗差異、連結和清單；若改字型／畫面則開實際頁面確認中文字、圖示、操作與響應式。素材 CI 不涵蓋支付業務流程或金流串接。

## 發布與待辦

- 預設分支 claude/web-deployment-url-yvya4o；deploy-pages.yml 接受 main 與此分支，仍須先核對遠端。
- README 中舊的 Third-party-payment 網址是歷史描述，不能據此假設 repo 已更名；實際 Pages 網址由 GitHub 設定確認。
- 下一步依實際功能需求驗證表單、設定保存與外部介面；新串接需另行確認 API 契約與權限，不把原型假資料當正式帳務。

## 工作紀錄／下一步

**2026-12-14｜部門技能前查**　先讀[共同工單與技能檢查](MODULAR_WORKFLOW.md#skill-check)，再按第 7 節選用本案指引。中央統籌、文件維護與品質複核依序處理。此次只整理開工入口和分工文件，依現有規格核對差異、連結、技能對應及工單欄位，未變更程式、素材或發布設定，未做產品實機驗收。下一張工單從技能前查開始。基準 `claude/web-deployment-url-yvya4o@a59f726c71`，本次文件提交見本檔 Git 紀錄。

- 2026-12-14／Claude：新增 `docs/DEPARTMENTS.md` 部門分工制度（中央核心＋①設計系統②版面頁面③互動動效④美術⑤內容多語⑥品質驗收），CLAUDE.md、AGENTS.md 加入必守說明；四個 repo 同步。純規則文件，未改 runtime。

- 2026-12-01／Claude：商城系統新增第二分頁「商城購買紀錄」（使用者截圖紅框位置，商城清單右側）。
  - 分支：`claude/quirky-lamport-fd7jel`（基準 `c6a39fe`，與預設分支 `claude/web-deployment-url-yvya4o` 相同）；僅改 `index.html`。
  - 內容：沿用「抽獎記錄查詢」版面。搜尋＝會員帳號／活動名稱／訂單號碼／日期（起訖）＋搜索＋匯出 Excel；表格＝會員帳號／活動名稱／日期／訂單號碼／購買項目／金額。使用者原話欄位列了兩次「日期」，目前只做一欄，待確認。8 筆佔位資料（訂單號 `MO` 開頭，購買項目取自商城清單商品）。匯出與抽獎記錄相同只跳提示、不產生檔案（佔位）。新增商品後自動切回商城清單分頁。新字串補 English（韓／泰沿用 English）。
  - 驗證：inline 腳本 `node --check` PASS；本機 Playwright 1440 寬：分頁切換、四種條件各自篩選（會員 1 筆、活動 4 筆、訂單 4 筆、日期 11-09～11-10 2 筆）、無符合時顯示「沒有數據」、匯出提示筆數正確、English 介面無殘留中文；console 錯誤改前後皆 18 筆（既有 `{{ }}` SVG 佔位）。未驗證：手機寬度、aurora／verdant 外觀、韓／泰語系畫面。
  - 發布：經使用者同意，`ad1dc1c` 推上 `claude/web-deployment-url-yvya4o`，[Deploy to GitHub Pages](https://github.com/mootech-asia/bo_system/actions/runs/46592523915) success；正式站 https://mootech-asia.github.io/bo_system/ 以 Playwright 打開商城購買紀錄，8 筆預設資料顯示正常。main 未同步（main 原本就落後預設分支）。
- 2026-11-23：促銷管理新增「抽獎系統」「商城系統」兩模組（BO 後台原型，依 beau shih 需求截圖）。
  - 分支：`claude/hopeful-galileo-kxt06l`；僅改 `index.html`（x-dc 原型），未動素材／部署設定。
  - 抽獎系統：側欄新增入口；兩分頁＝「抽獎內容」（活動清單：促銷名稱／促銷類型／活動時間起訖／累計獎勵金額／狀態／操作查看·編輯＋搜尋＋創建）與「抽獎記錄查詢」（會員帳號／活動名稱／查詢時間起迄篩選＋匯出 Excel；欄位：會員·活動·日期·訂單·抽獎結果·獎勵派發·禮券兌換）。
  - 抽獎創建＝三步精靈：基本設置（活動名稱／說明備註／開始·結束時間／活動購買狀態 啟用·停用，預設啟用）、條件設定（會員資格／活動總獎金上限）、獎項管理（獎項名稱／類型 紅利·free次數·積分；紅利另有有效期限·打水倍數；每項含機率·庫存；可新增/刪除；另有獨立「備用獎項」僅設紅利數值）。
  - 商城系統：側欄新增入口；商城清單（名稱／價位／每日上限購買次數／高數量額外獎勵／狀態／操作 上架·下架＋搜尋＋創建）。商品創建單一彈窗：商品名稱／價格／抽獎次數／每日限制上限／總庫存／高數量額外獎勵（紅利·免費抽獎次數）。
  - i18n：預設語系英文，新字串皆補 English（韓/泰沿用英文 fallback）；修正 7 個漏譯字與精靈種子資料，避免英文介面殘留中文。
  - 驗證：`node --check` x-dc 腳本語法 PASS；I18N JSON 可解析；`python3 tools/assets.py check` PASS（115 項）；Playwright 無頭瀏覽器逐項操作（兩分頁切換、三步精靈建立→列表 4→5、商城建立→4→5、匯出鈕、空狀態），截圖目視與既有設計系統一致，console 無新增錯誤（既有 `{{ }}` SVG 預渲染佔位錯誤與本次無關）。
  - 未驗證／下一步：前台「商城／盲盒抽獎」介面（beau shih 另提，含盲盒首頁·購買·單抽/多連抽動畫·我的獎勵）屬前台 repo，位置待使用者確認（Jackson Min 於對話詢問「要放在哪裡」）；本次僅完成 BO 後台原型，未串接真實帳務／抽獎引擎；正式 Pages 僅部署 main 與 `claude/web-deployment-url-yvya4o`，本分支不會自動上正式站。
- 2026-11-20：素材整理基準 [commit 7c59fd4](https://github.com/mootech-asia/bo_system/commit/7c59fd4f1f594a384b2435b2d4184e7dfebeebea)；分支 `claude/web-deployment-url-yvya4o`。這是程式／素材基準，不是本文件未來的最新版本號。
- 本 repo 層級登錄 115 項素材；[素材 CI](https://github.com/mootech-asia/bo_system/actions/runs/44700780578) 已通過。
- 已完成：跨 repo 標準、用途清單、缺檔／編號／指紋檢查與協作入口。現有 contract 路徑仍保留，沒有宣稱所有舊檔都已改名。
- 本次交接補齊：本文件、Claude 閱讀入口及每次完工更新交接的規則；本次僅修改文件，不改 runtime 或部署保護設定。
- 未驗證：正式支付服務／實際帳務流程；前一輪未改動 runtime，沒有因此宣稱金流已驗收。
