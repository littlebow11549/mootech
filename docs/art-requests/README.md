# 美術需求單索引

## GPT 的工作方式

先讀 [GPT 接手指南](../GPT_TAKEOVER.md)，再回到本頁認領需求單。簡述：

1. 只做 ④ 美術：產出 2D 圖與 3D 模型的**原稿**，放到需求單指定的 `source` 路徑；不改程式、不登錄清單。
2. 認領時把需求單與下表的狀態改成「製作中」並填負責人；先交代表樣給中央預覽，再量產。
3. 交付後依指南 §7 回報、§8 更新需求單、本頁與 `HANDOFF.md`；④ 收件後輸出正式壓縮檔、登錄 `ASSET_MANIFEST.json` 並套圖。
4. 狀態：待認領 → 製作中 → 已交付 → 已套用（不符時為「退回」，以 `_v2` 重做）。「已套用」不等於使用者驗收。

## v7 第一輪（午夜鈔紋）

依據：[v7 中央工單](../modules/v7-redesign/README.md)（M8 模組、最後一節「視覺語言四項」）。程式部門以佔位圖並行開發 `v7/site/`，不等交付。

| 單號 | 需求單 | 出現頁面 | 原稿張數 | 狀態 | 負責 | 正式交付路徑 |
|---|---|---|---|---|---|---|
| A1 | [首頁主視覺](v7-a1-home-hero.md) | 首頁 | 2（桌機、手機） | 已交付 | GPT（2026-12-14，A1） | `v7/site/assets/images/hero/` |
| A2 | [guilloché 紋樣組](v7-a2-guilloche-patterns.md) | 首頁、會員中心、票根邊緣 | 3 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/pattern/` |
| A3 | [首頁快捷圖示 8 個](v7-a3-quick-icons.md) | 首頁快捷列 | 8 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/icons/` |
| A4 | [遊戲卡封面 12 張](v7-a4-game-covers.md) | 首頁、熱門遊戲 | 12 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/games/` |
| A5 | [VIP 等級徽章 5 階](v7-a5-vip-badges.md) | 會員中心 | 5 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/vip/` |
| A6 | [儲值方式圖示 4 個](v7-a6-payment-icons.md) | 儲值 | 4 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/payment/` |
| A7 | [空狀態插圖 2 張](v7-a7-empty-states.md) | 熱門遊戲、會員中心 | 2 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/empty/` |
| A8 | [CTA 票根橫幅底圖 2 張](v7-a8-cta-ticket-banners.md) | 首頁 | 2 | 已交付 | GPT（2026-12-14） | `v7/site/assets/images/banner/` |

建議認領順序（依 MODULAR_WORKFLOW 先做決定第一眼的全局視覺）：A1、A2 → A8、A4 → A3、A6、A5 → A7。A3 與 A6 同為燙金雕刻圖示，建議同一對話一起做以保持線寬與受光一致。

### 拆分說明

8 張單與中央工單列的 A1～A8 一對一，沒有合併或拆分。A1 的桌機與手機構圖放在同一張單，因為兩者是同一個場景的不同裁切，需要同一次生成以保持主體一致。

### 前綴、編號與原稿位置

- 前綴 `cms_v7`；編號為根目錄 `ASSET_MANIFEST.json` 的 `IMG` 編號，`tools/assets.py check` 要求全 repo 唯一。v7 第一輪預留 **IMG1201～IMG1299**，本輪使用 IMG1201～IMG1284（清單現有最大號為 IMG1152）。每張需求單已逐檔列出編號，GPT 不自行編號。
- 正式交付：`v7/site/assets/images/<分組>/`（ASSET_STANDARD「圖片 → `assets/images/`」，以 `v7/site/` 為靜態資源根目錄）。
- 原稿：`v7/source/images/<分組>/`（ASSET_STANDARD「原稿放 `source/<相同分類>/`」）。放在 `v7/site/` 之外，避免被當成網頁檔案引用。

| 單號 | 正式檔編號 | 原稿編號 |
|---|---|---|
| A1 | IMG1201–IMG1202 | IMG1203–IMG1204 |
| A2 | IMG1205–IMG1207 | IMG1208–IMG1210 |
| A3 | IMG1211–IMG1226（8 個 × 96／192 兩種尺寸） | IMG1227–IMG1234 |
| A4 | IMG1235–IMG1246 | IMG1247–IMG1258 |
| A5 | IMG1259–IMG1263 | IMG1264–IMG1268 |
| A6 | IMG1269–IMG1272 | IMG1273–IMG1276 |
| A7 | IMG1277–IMG1278 | IMG1279–IMG1280 |
| A8 | IMG1281–IMG1282 | IMG1283–IMG1284 |

### 收件注意（④ 美術部）

- `tools/assets.py check` 會把**未登錄的媒體檔**與**狀態不是 delivered 的登錄**都判失敗，所以不能先登錄待製作槽位；收件時原稿與正式檔一起登錄（原稿 `usage: source`、正式檔 `usage: runtime`）。
- 原稿在 GPT 的交付分支上尚未登錄時，該分支的 `tools/assets.py check` 會失敗；這是預期狀態，收件登錄後才合併。
- 收件流程：核對尺寸／透明／命名 → 依需求單裁切與壓縮輸出正式檔（記錄壓縮前後容量）→ 登錄清單、`python3 tools/assets.py check` → 交 ② 換掉佔位圖 → 中央總監審 → ⑥ 在 360／390／1440 重驗。

## 待中央決定

以下事項 ④ 無法自行決定，需求單先依「暫定」執行，中央改決定時同步修改需求單：

1. **原稿位置 `v7/source/` 會被部署**：`scripts/stage-pages.py` 目前只排除 `event/**/source/`；`v7/source/` 合併到 `main` 後會進入 GitHub Pages 發布包，違反「原稿不能加入發布包」。需要中央請負責部署腳本的部門加入排除規則，或改定原稿位置。暫定：原稿仍放 `v7/source/images/`，在排除規則完成前不合併含原稿的分支到 `main`。
2. **skin「翡翠」與燙金點陣圖**：A2 紋樣是單色遮罩，會跟著 skin 變色；A1、A3～A8 的金色是烘焙在圖上的，切到「翡翠」時仍是金色。選項：(a) 第一輪接受，翡翠版圖下一輪另開單（暫定）；(b) 現在就為每張開翡翠版本，數量加倍；(c) 圖示類改為單色遮罩，放棄浮雕材質。
3. **編號預留**：v7 第一輪預留 IMG1201～IMG1299。若同時有其他工作要登錄根目錄清單，需由中央確認不會撞號。
4. **前綴 `cms_v7`**：根目錄清單現有前綴為 `cms_system` 與 `cms_workspace`；本輪暫定新前綴 `cms_v7` 以區分版本，`tools/assets.py` 允許逐筆指定前綴。中央若要統一用 `cms_system`，需求單檔名需一併修改。
5. **v7 的佔位圖登錄**：② 從 v6 複製到 `v7/site/assets/mock/` 的佔位圖是新媒體檔，未登錄時 `python3 tools/assets.py check` 會判「未登錄素材」。需中央決定由誰登錄（可用 `pathPolicy: contract` 標註為暫時佔位），或在 GPT 交付後直接刪除佔位圖。
6. **A8 缺口幾何與 ① token**：本單定缺口半徑為寬度 2%、打孔線在 72.5%。若 ① 已在 v7 token 定義票根缺口尺寸，需中央比對後擇一，並同步本單。
7. **A4 封面的單色風險**：視覺語言規定琥珀金為唯一強調色，12 張封面只能以輪廓與構圖區分。若總監審代表樣時認為辨識度不足，是否允許每張加一種低彩度輔色，需中央決定。
