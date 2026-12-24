# v7 接手指南（給後續對話）

最後更新：2026-12-14。main 已含 v7 第一輪（`9dbbfb28`，Deploy GitHub Pages success）。
正式站：https://mootech-asia.github.io/cms_system/v7/site/index.html

## 1. 開工前依序讀

1. 根目錄 `CLAUDE.md`、`AGENTS.md`、`MODULAR_WORKFLOW.md`（含 `#skill-check`）、`docs/DEPARTMENTS.md`：中央＋六部門流程、鐵則、回報誠實規則。
2. 本資料夾 `README.md`：使用者原話、v2／v3／v6 統整結論、M1–M9 工單、鎖定事項、視覺語言四項。
3. `HANDOFF.md` 最上方的 v7 紀錄。
4. 美術相關：`docs/GPT_TAKEOVER.md`、`docs/art-requests/README.md`（A1–A8）。
5. 視覺製作：[ui-craft](https://github.com/littlebow11549/skill-library/blob/main/skills/ui-craft/SKILL.md)（v7 用到第 1–23 層）。

## 2. 現況

| 範圍 | 狀態 |
|---|---|
| 首頁、熱門遊戲、儲值、會員中心＋共用側欄／頁首／頁尾／手機 dock | 已上線，⑥ 獨立驗收三輪 PASS（`e84f5b7a`、`81542718`） |
| 語系 zh／en／ko／th、換膚琥珀（預設）／翡翠 | 已做 |
| 美術 A1–A8 | 需求單在 main，**待 GPT 交圖**；頁面暫用 v6 佔位圖（`v7/site/assets/mock/`） |
| 其他頁（提款、體育、真人、捕魚、優惠、活動、紀錄類…） | 未做，選單標「即將開放」 |
| v7 studio | 已做：`v7/studio/`（見 README 鎖定事項） |

**佔位功能**（回報時必須標「佔位」）：登入／註冊只寫 localStorage、儲值送出是 900ms 模擬、收藏只存本機、開始遊戲只出 toast。

## 3. 檔案地圖

| 檔案 | 用途 |
|---|---|
| `src/v7/theme.css` | Tailwind v4 入口：`@theme` 對應 token、base 層（泰文行高、韓文 keep-all、scroll-padding） |
| `v7/site/assets/css/tokens.css` | 原始 token 與翡翠 skin（`:root[data-skin="jade"]`）；新顏色只能在這裡加，每套 skin 各一份 |
| `v7/site/assets/css/components.css` | 共用元件：`.tkt` 票根、`.perf` 打孔線、`.foil-*` 燙金、`.guilloche`／`.wave-*` 鈔紋、`.odo` 里程錶、`.dial` 錶盤、`.coin`、`.gtk` 遊戲票、`.marquee`、`.rail`、`dialog.v7-dialog` |
| `v7/site/assets/css/tailwind.css` | **建置輸出，不要手改**，跑 `npm run build` 產生 |
| `v7/site/assets/js/site.js` | 資料（GAMES、WINS、PROVIDERS、USER）、共用外框 `renderShell`、dialog／drawer／login／toast、各頁 `init*`、`gate()` 登入閘門 |
| `v7/site/assets/js/i18n.js` | `STRINGS` 四語字典、`t()`、`apply()`；`data-i18n`／`-placeholder`／`-aria`／`title[data-i18n-title]` |
| `v7/site/*.html` | 四頁；外框由 JS 注入 `#v7-sidebar`、`#v7-header`、`#v7-footer`、`#v7-dock` |
| `v7/site/assets/images/<分組>/` | GPT 正式交付位置（目前只有 `.gitkeep` 與兩個程式產生的鈔紋 SVG） |
| `v7/source/images/<分組>/` | GPT 原稿；`scripts/stage-pages.py` 已排除，不會發布 |

localStorage 鍵：`v7.locale`、`v7.auth`（'1'＝已登入）、`v7.skin`、`v7.favs`（JSON 陣列，遊戲 id 如 `g01`）。

## 4. 建置與閘門

```bash
npm ci            # node_modules 不存在時
npm run build     # 改了 v7 的 HTML／JS／CSS 都要跑，輸出 v7/site/assets/css/tailwind.css
python3 tools/assets.py check
python3 scripts/event-assets.py check
bash scripts/pre-report-check.sh   # 推 main 後跑，全 PASS 才能說已上線
```

本機預覽：在 repo 根目錄 `python3 -m http.server 8765`，開 `http://localhost:8765/v7/site/`。Playwright 用 `require('/home/user/cms_system/node_modules/playwright')`（路徑依容器）。

已知坑：
- CSS 內 `url()` 指向 SVG 要靠 `vite.config.js` 的 `assetsInlineLimit` 內嵌，否則輸出雜湊檔 404。
- `components.css` 在 `@layer components`，會被 utility class 蓋過；要隱藏帶 `grid`／`flex` class 的元素，用 Tailwind 變體（如 `motion-reduce:hidden`），不要只寫 components 規則。
- `scroll-snap` 會讓輪播起點偏移，`.rail` 用 `scroll-px-*` 對齊，箭頭停用判斷依賴它。
- Chrome close watcher：dialog 連按兩次 Esc 第二次無法 `preventDefault`；忙碌中的 dialog 用 `data-busy` ＋ `onclose` 重開（見 `site.js` 儲值確認單）。
- 新增的新媒體檔要登錄 `ASSET_MANIFEST.json`（IMG1201–IMG1299 保留給 A1–A8），否則 `tools/assets.py check` 失敗。

## 5. 待辦工單（依優先序，每張都走中央拆單 → 部門 → ⑥ 獨立重驗）

### T1　收 GPT 美術、替換佔位（④＋②，⑥ 驗）
- 輸入：GPT 依 A1–A8 交到 `v7/site/assets/images/<分組>/`，原稿在 `v7/source/images/<分組>/`。
- 做法：逐張核對需求單規格（尺寸、透明、安全區、A8 缺口座標對 `--notch` 11px）；改 HTML／`site.js` 引用；刪掉不再引用的 `assets/mock/` 檔並同步 `ASSET_MANIFEST.json`；記錄壓縮前後容量。
- 驗收：360／390／1440 實際尺寸截圖、四語、兩套 skin；遊戲名與封面內容相符；首屏圖不 lazy、`<img>` 有寬高；主對話親自看截圖（美術驗收和功能驗收分開）。
- 待定：A4 封面要不要加低彩度輔色，等總監看代表樣；翡翠 skin 的點陣圖第一輪維持金色，要不要另開翡翠版需求單由使用者決定。

### T2　第二輪頁面（②③⑤，⑥ 驗）
- 先用選擇題問使用者範圍。候選：提款、儲值／提款／投注紀錄、真人、體育、捕魚、優惠、活動、個人資料、站內信。
- 沿用 v7 共用元件與 token，不得另疊等價樣式；表格頁照 ui-craft 第六層；金額頁照第十一層（送出前確認、原樣回顯、送出鍵 disable）。
- 示意資料從 v6 對應頁沿用，不自己編金額或紀錄。

### T3　小修（中央直接做，⑥ 驗）
- 儲值送出後約 900ms 期間，焦點掉在 body、讀屏聽不到「送出中」：在確認單內加 `role="status"` 的狀態文字，或把焦點移到確認單標題。
- 會員中心近期紀錄、VIP 等資料目前寫死在 `site.js`，接後端時要改。

## 6. 待使用者決定（不要自己猜）

1. 品牌名 `Bet100` 是暫定。
2. ~~是否做 v7 studio~~：使用者要求 v7 要有 CMS 所有內容，已做 `v7/studio/`。
3. 翡翠 skin 要不要另做翡翠色點陣美術。
4. 手機頁首的「註冊」在泰文、寬度 <640px 時隱藏（抽屜選單仍有），這是沒被要求的改動，使用者尚未表態。

## 7. 驗收範圍紀錄（避免後續誤報）

⑥ 已驗：四頁 × 390／1440 × 已登入／未登入（zh）無橫向溢出、console 0、4xx 0；四語 390 首頁殘留 0；泰文 360 四頁頁首；翡翠 390 四頁；鍵盤 Tab 不被 dock 蓋住（只驗儲值頁）；reduced-motion。
**未驗**：Safari／Firefox／實機、讀屏工具、慢網路與 CPU 降速、翡翠 1440、en／ko／th 除首頁與頁首以外的逐頁排版、虛擬鍵盤。
⑥ 的測試腳本放在當時 session 的 scratchpad，**沒有進 repo**；接手時需重寫。
