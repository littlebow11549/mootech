# v7 設計系統盤點（重設計前的現況證據）

> 只盤點、不改站：本文件與 `inventory/` 圖檔是唯一改動。量測日期 2026-12-15，對象為本 worktree 的 v7（commit `39473c84` 之上）。

## 工單

| 欄位 | 內容 |
|---|---|
| 工單與模組 | v7 重設計 · M0 設計系統盤點 |
| 總監指派／主責部門 | ① 設計系統（⑥ 品質驗收協作量測） |
| 工作分支／承辦 | `worktree-agent-ae83b22d79e5b886d`／① 部門子代理 |
| 可改範圍 | 只新增本文件與 `docs/modules/v7-redesign/inventory/*.webp`；不動 `v7/`、`src/` |
| 技能前查與選擇 | `ui-craft`：採用「既有優先」、層級／間距／對比、焦點與觸控、深色深度判讀當盤點檢查表。`ux-ui-audit`、`design-drift`、Figma 類技能不採用：前者偏線上稽核報告，後兩者為品牌鎖定與 Figma 流程，與「量現況」無關。量測一律用 Playwright（本機 Chrome）＋ node／python 腳本，不逐檔人工閱讀。 |
| 狀態 | 盤點完成，待總監審核、⑥ 獨立複核 |

## 0. 量測方法與範圍

- 伺服器：`python3 -m http.server 8790`（worktree 根目錄）；Chrome（`/usr/bin/google-chrome`）＋ Playwright 1.63；`reducedMotion: 'reduce'`；`v7.popupHide.<今日>=[1..6]`。
- 狀態：32 頁 × {1440×900, 390×844} × {未登入, `v7.auth=1`} = 128 次載入，全部 0 個 `pageerror`。語系為預設 zh。
- 另外觸發：首頁公告彈窗、登入／註冊、聯絡客服、客服對話、toast、390 抽屜、儲值確認單、優惠條款、商城獎項清單、搜尋空狀態、紀錄篩選空狀態、1920 右側欄、表單錯誤，以及 6 頁各 90 次 Tab 的焦點巡檢。
- 元件分類依 CSS class 與 DOM 結構，再以 computed style（圓角／框線／底色／內距／高度／字級字重／色）分出「實際變體」。顏色反查回 token 名稱。
- 不含 `v7/site/lab/`；活動頁（blind-box、card-pack、christmas-star、lucky-wheel、survival-spin、sweet-kingdom）本體是 `event/` 的 iframe，只盤點 v7 外殼。

## 1. Token

### 1.1 raw token（`v7/site/assets/css/tokens.css`）

「CSS 引用」為 `var()` 在 components.css 的次數；「utility」為 HTML／site.js／studio 內 Tailwind class（`bg-*`、`text-*`、`border-*`…）出現次數。

| 群組 | token | amber（預設） | jade | CSS 引用 | utility | 備註 |
|---|---|---|---|---|---|---|
| 底色階 | `--bg-0` | #0A0E16 | 同 | 4 | 39 | 32 頁各 1 次 inline `var()` |
| | `--bg-1` | #0F1520 | 同 | 13 | 141 | |
| | `--bg-2` | #151D2B | 同 | 12 | 51 | |
| | `--bg-3` | #1C2638 | 同 | 9 | 39 | |
| | `--bg-4` | #253149 | 同 | 3 | **0** | 只供 `.btn-dark`、`.tag` |
| 線 | `--line` | #222D42 | 同 | 21 | 223 | |
| | `--line-hi` | #33415D | 同 | 11 | 51 | |
| 文字 | `--text` | #EEF2F8 | 同 | 36 | 40 | |
| | `--text-mid` | #A3AEC2 | 同 | 12 | 138 | |
| | `--text-dim` | #8590A8 | 同 | 8 | 89 | |
| 品牌 | `--gold` | #F2B544 | **#4FC79A** | 33 | 100 | jade 時「gold」實為綠 |
| | `--gold-hi` | #FFD27A | #A9EBCF | 7 | 50 | |
| | `--gold-deep` | #7A5310 | #1E7A58 | 3 | 4 | |
| | `--gold-ink` | #1A1205 | #04170F | 7 | 33 | |
| | `--gold-glow` | #3A2A10 | #0F3325 | 2 | **0** | 未對應 Tailwind |
| 語意 | `--win` | #2FD08B | **#F2B544** | 6 | 13 | jade 時 win 與 gold 互換 |
| | `--win-bg` | #0F2E22 | #2E2410 | 1 | 2 | |
| | `--win-line` | #1E5A42 | #5A4416 | 1 | 3 | |
| | `--on-win` | #04170F | #1A1205 | 1 | 1 | |
| | `--loss` | #F0616D | 同 | 5 | 10 | |
| | `--loss-bg` | #34141A | 同 | 1 | **0** | 只供 `.st-no` |
| | `--live` | #FF4D5E | 同 | 3 | 5 | |
| | `--on-live` | #1A0507 | 同 | 1 | **0** | 只供 `.tag-live` |
| | `--info` | #5AA9FF | 同 | **0** | **0** | **定義了但沒有任何地方使用** |
| 陰影／高光 | `--shadow-pop` | `0 1px 0 #FFFFFF0A inset, 0 8px 24px -12px #00000099` | 同 | 1 | 3 | theme.css 寫成 `--shadow-pop: var(--shadow-pop)` 自我引用，靠 layer 順序才生效 |
| | `--hi-gold`／`--lo-gold`／`--hi-dark` | #FFFFFF59／#0000002E／#FFFFFF0F | 同 | 2／1／1 | 0 | 按鈕內高光 |
| 遮罩 | `--scrim`／`--img-fade`／`--img-dim` | #05080DCC／#06090FEB／#06090FBF | 同 | 1／3／3 | 0 | |
| 版面 | `--header-h` | 64px（≤860px 56px） | — | 4 | — | |
| | `--sidebar-w` | 248px（mini 72px） | — | 32 頁各 3 次 | — | `@property` 註冊以便動畫 |
| | `--rail-w` | 340px | — | 1 | — | 右欄只在 ≥1880px 出現 |
| | `--tabbar-h` | 64px | — | 3 | — | |

### 1.2 theme token（`src/v7/theme.css` `@theme static`）

| 群組 | token | 值 | 使用 |
|---|---|---|---|
| 斷點 | `--breakpoint-dt`／`--breakpoint-wide` | 53.8125rem（861px）／68.8125rem（1101px） | `dt:` 463 次、`wide:` 41 次 |
| 字體 | `--font-sans` | system-ui…Noto Sans TC/KR/Thai | body；**沒有任何字級／字重／行高 token** |
| 圓角 | `--radius-sm/md/lg` | 6／10／14px | `rounded-sm` 5、`rounded-md` 81、`rounded-lg` 102、`rounded-full` 33、`rounded-none` 1 |
| 陰影 | `--shadow-pop` | 見上 | `shadow-pop` 3 |
| 顏色 | `--color-*` 共 24 個 | 一對一指向 raw token | 未被 utility 用到：`bg-4`、`loss-bg`、`on-live`、`info`、`scrim` |
| 間距 | （無） | Tailwind 預設刻度 | 沒有語意間距 token（section／card／stack 間距全靠各處 utility） |

### 1.3 寫死的顏色與數值

| 位置 | 內容 | 問題 |
|---|---|---|
| `v7/site/assets/css/components.css:274` | `.rail-vip-art::after` 漸層 `#0a1421f5, #101827cc` | 不跟 skin，jade 也是藍黑 |
| `components.css:277` | `.rail-vip > p` 底 `#101824ed`、字 `#dae1e9`、圓角 3px | 同上；色值不在 token 內 |
| `components.css:251`、`:281`、`:367` | `rgb(0 0 0 / .45／.75／.5)` drop/text-shadow（`.jp-tubi`、`.hero-promo-cap`、`.club-badge`） | 陰影色未 token 化 |
| `v7/site/*.html:7`（32 頁）、`v7/studio/index.html:7` | `<meta name="theme-color" content="#0A0E16">` | meta 無法用 var，可接受；jade 不變 |
| `components.css` 圓角 | 8px（`.btn-sm`、`.odd`、`.rail-list img`、`.tubi-avatar`）、16px（`.tab-dep .c`、`.cs-fab`）、12／4px（`.cs-msg`）、6px（`.nav-link img.thumb`）、3px、99px、999px、50% | 6／10／14 以外的 7 種圓角 |
| `components.css` 字級 | 10、11、12、13、14、15、18px 與 `clamp(20px, .8vw+14px, 26px)` | 沒有字級 token |
| HTML／site.js 任意字級 | `text-[11px]`×23、`text-[15px]`×15、`text-[13px]`×13、`text-[10px]`×3、`text-[28px]`×2、3 個 `clamp()`、`text-[.45em]`／`[.5em]` | 與 Tailwind 刻度並存 |

HTML／JS／studio 內沒有其他 hex／rgb 寫死色；`color-mix()` 4 處皆以 token 為基底。

## 2. 實際渲染字級（zh，1440／390）

全站 1440 共 **62 種**（字級／字重／行高／字距）組合、**18 種字級**（10、11、11.2、12、13、14、15、16、18、20、22、24、25.5、28、28.8、30、44、64）、5 種字重（400–900）、28 種行高；390 為 56 種組合、16 種字級。

| 角色 | 組合（px：字級/字重/行高/字距）與次數 | 代表 selector／頁 | 近似重複 |
|---|---|---|---|
| h1 | 24/800/32 ×34（24 頁）；20/800/28 ×15（未登入閘門 15 頁）；18/800/28 ×12（6 個活動頁）；14/400 ×1（account `sr-only`） | `h1.text-2xl.font-extrabold`、`h1.text-xl`、`h1.text-lg.truncate` | 同為「頁標題」有 24／20／18 三級；首頁的 h1 是獎池上方 `.eyebrow`（12/800），視覺上沒有頁標題 |
| h2 | 25.5/900（`.sec-title`，390 為 20）×4；18/800/23.4（`.sec-title-sm`）×6；18/800/28（`text-lg`）×5；16/800 ×5；15/800（`text-[15px]`）×3；22/800 clamp ×2；28/900/-0.7 ×2；24/900/-0.6 ×2；12/800（`h2.sec-kicker`）×2 | 全在 index、mall、account、sport、check-in、referral | **9 種 h2**；18px 有 `sec-title-sm`（行高 1.3、字距 -.01em）與 `text-lg`（行高 28）兩種；15 vs 16 同為卡片內小標 |
| h3 | 13/700 ×176（遊戲卡名）；15/800 ×24；14/700/19.2 ×12；28/900 ×2 | `h3.text-[13px]`、`h3.text-[15px]`、`h3.text-sm.leading-snug` | 13／14／15 三種卡片標題 |
| eyebrow | `.eyebrow` 12/800/字距 .08em；`.sec-kicker` 12/800/.1em＋金色短線；`th` 11/800/.06em；`b.text-[11px].tracking-widest` 11/700；`.vd-tile` 12/800/.12em；`.nav-title` 11/700/.08em | hot-games、index | 6 種「小標大寫感」字距（.02–.12em） |
| 內文 | 14/400/21 ×66（32 頁，繼承 body）；14/400/20 ×73（`text-sm`）；13/400/19.5 ×104；15/400/24.3 ×20；14/700、14/800、13/700、15/800 等 | `p.text-sm.text-text-mid`、`span` | 14px 同時有行高 20 與 21；13／14／15 三種內文 |
| 小字／meta | 12/400/16 ×523；12/700 ×256；11/400/15.1 ×256；11/400/16.5 ×236；11/600 `kbd` ×64；10/800 ×14；11.2/600 ×32 | `small.text-[11px].leading-snug`、`b.text-xs` | 10／11／11.2／12 四階擠在 2px 內，行高 15.1／16／16.5 三種 |
| 數字 | 20/800（錢包）×32；13/400 `td` ×199；24/800、24/900、30/900、64/900 獎池；18/700、18/800、18/900；14/700、14/800、14/900；16/700、16/800 | `p.num.text-xl`、`span.num.font-black.text-gold`、`.jp-amt` | 同為「金額」有 14、16、18、20、24、30 及 700／800／900 三種字重；`.num` 未全面套用（多處 `td` 金額 13/400 未加粗） |
| 控制 | `.nav-link` 14/600；`.nav-title` 11/700；`.tag` 10/800；`.pill`／`.btn-sm` 13/700–800；`.btn` 14/800；`.btn-lg` 15/800；`.tab-item` 11/700 | | 按鈕 13／14／15 跟尺寸走，一致 |

## 3. 元件

每列 = 一種實際渲染的 computed 變體（四種狀態合計次數，含 390）。hover／active／focus 來自 components.css 與 utility；全域 `:focus-visible { outline: 2px solid var(--gold-hi); outline-offset: 2px }`。圖見 `inventory/`。

### 3.1 按鈕 ![](inventory/01-buttons.webp)

| 變體 | 圓角 | 框／底 | 內距 | 高 | 字 | 次數·頁 | 狀態 |
|---|---|---|---|---|---|---|---|
| `.btn-gold.btn-sm`（標頭註冊等） | 8 | 無／gold＋內高光 | 0 12 | 32（觸控 40） | 13/800 | 352·32 | hover gold-hi；active scale .97；disabled .45 |
| `.btn-dark.btn-sm`（標頭登入） | 8 | 無／bg-4 | 0 12 | 32／40 | 13/800 | 98·32 | hover line-hi |
| `.btn-ghost`（預設尺寸） | 10 | line-hi／透明 | 0 16 | 40 | 14/800 | 86·32 | hover 字 text、框 text-dim |
| `.btn-ghost.btn-sm` | 8 | line-hi／透明 | 0 12 | 32／40 | 13/800 | 82·12 | 同上 |
| `.btn-gold`（預設） | 10 | 無／gold | 0 16 | 40（一處 44） | 14/800 | 68·32 | |
| `.btn-gold.rounded-none`（登入後標頭「儲值」與錢包組成分段鈕） | **0** | 無／gold | 0 16（≤420 0 12） | 40 | 14/800 | 64·32 | 唯一直角按鈕 |
| `.btn-gold.btn-lg` | 10 | 無／gold | 0 22 | 48 | 15/800 | 50·17 | |
| `.btn-dark.btn-lg` | 10 | 無／bg-4 | 0 22 | 48 | 15/800 | 22·6 | |
| `.btn-ghost.btn-lg` | 10 | line-hi | 0 22 | 48 | 15/800 | 4·1 | |
| `.icon-btn`（預設） | 10 | line／bg-2 | 0 | 40 | — | 84·32 | hover 字 text、框 line-hi；`.sec-ctrl` 內另加 hover bg-3、active .94 |
| `.icon-btn.size-9 border-0 bg-transparent`（側欄收合／漢堡） | 10 | 無／透明 | 0 | 36（390：40） | — | 128·32 | |
| `.icon-btn.size-8`／`size-7 bg-bg-3`／`size-10 num`（分頁碼） | 10 | line 或 gold | 0 | 32／28／40 | 14/700 | 36·10 | 分頁「目前頁」用 gold 框＋bg-3＋gold-hi |
| ad-hoc 圓形頭像鈕 `rounded-full border-line-hi bg-bg-3` | full | line-hi／bg-3 | — | 40 | — | 32·32 | |

小結：按鈕有 **4 種高度（32／40／44／48）× 3 種圓角（8／10／0）**；`btn-sm` 圓角 8 不是 token。

### 3.2 Pill／分段／賠率 ![](inventory/02-pills-odds.webp)

| 變體 | 圓角 | 框／底 | 內距 | 高 | 字 | 次數·頁 | 選中狀態 |
|---|---|---|---|---|---|---|---|
| `.pill` | 999 | line／bg-2 | 0 14 | 36 | 13/700 text-mid | 346·18 | `aria-pressed/selected/current` → 底 text、字 bg-0（反白）；hover 只變字色 |
| `.odd`（體育賠率） | 8 | line／bg-2 | 0 | 44 | 13–14/400 | 288·2 | pressed → gold 底；hover 框 gold |
| studio `.pill.px-3.text-xs` | 999 | 同 | 0 12 | **32** | 12/700 | 15（studio） | 與站上 36 高不同 |
| `[role=tab]` | — | — | — | — | — | 0 | 全站沒有 tablist，分類都用 `aria-pressed` pill |

「選中」語言有 4 種：pill 反白、`.nav-link` bg-3＋左側金條、`.tab-item` 金字、`.odd`／分頁碼 金底或金框。

### 3.3 標籤／徽章／進度 ![](inventory/03-tags-status.webp)

| 變體 | 圓角 | 底／字 | 內距 | 高 | 字 | 次數·頁 |
|---|---|---|---|---|---|---|
| `.tag-live` | 999 | live／on-live | 1 6 | 17 | 10/800 | 160·32 |
| `.tag-new` | 999 | gold／gold-ink | 1 6 | 17 | 10/800 | 136·32 |
| `.tag`（中性） | 999 | bg-4／text-mid | 1 6 | 17 | 10/800 | 36·2 |
| `.tag-win`（卡片左上角） | 999 | win／on-win | 1 6 | 17 | 10/800 | 16·4 |
| `.st-ok／-wait／-no` | 999 | win-bg＋win-line／bg-2＋gold-deep／loss-bg＋loss | 2 8 2 6 | 24 | 12/800 | 24·5 |
| ad-hoc `rounded-full border px-2.5 py-0.5 text-[11px]`（商城稀有度） | full | 各稀有度 class | 2 10 | ~20 | 11/700 | 商城、獎項清單 |
| ad-hoc `bg-bg-3 rounded-full`（計數膠囊）、`span border-gold-deep rounded-full` | full | bg-3 | — | — | 11–12 | 36·15、12·1 |
| `.bar`（進度） | 99 | bg-3／gold→gold-hi 漸層；`.bar-win` 純 win | 0 | 8 | — | 16·3 |

徽章系統有 3 套（`.tag` 10px、`.st` 12px 帶框、ad-hoc 11px 稀有度）。

### 3.4 卡片 ![](inventory/04-cards.webp)

| 變體 | 圓角 | 框／底 | 內距 | 次數·頁 | hover／focus |
|---|---|---|---|---|---|
| `.game` 遊戲卡 | 10 | 無／bg-2，3:4 封面＋底部漸層 | 0 | 432·8 | hover 圖 scale 1.03、浮出開始鍵；`:focus-within` 顯示開始鍵；觸控常駐 |
| `.ev-card` 活動卡（含 Tubi 越界耳朵） | 14 | line／bg-2 | 0 | 48·2 | `.lift` hover 上移 2px、圖 -4px＋1.02 |
| `.ev-card.hero-promo` | 14 | **line-hi**／bg-2 | 0 | 4·1 | 同上 |
| `.jackpot`（金色暈染面板） | 14 | line-hi（check-in 為 line＋bg-1） | **16／18／20／24（dt:24）／4.5×4** | 24·7 | 部分加 `.lift` |
| `.vip-card` | 14 | line（CSS 寫 line-hi，被 utility `border-line` 蓋掉）／bg-1＋暈染 | 16 | 4·1 | — |
| `.quote-card` | 14 | line／bg-1 | 20 | 20·1 | — |
| `.feat-hero` | 14 | line-hi／bg-2＋滿版照片 | 28（390：20） | 4·1 | hover 圖 scale 1.03 |
| `.rail-card`（1920 右欄） | 14 | line／bg-2 | 14 | 2（僅 ≥1880px） | 清單列 hover bg-3、圖 1.06 |
| ad-hoc 面板（見 3.11） | 10 或 14 | line／bg-0、bg-1、bg-2 | 6–32 | 33 組 | 多無 hover |

`.jackpot` 實際被用在 7 種不是獎池的地方：about 客服說明、events 每日簽到條、mall 剩餘抽獎、account 錢包、check-in 連續天數、首頁近期贏家、首頁獎池本體。

### 3.5 區塊標題（eyebrow＋title＋action）![](inventory/05-section-headers.webp)

| 樣式 | 結構 | 字 | 使用處 |
|---|---|---|---|
| A `.sec-head` + `.sec-kicker`（金短線）+ `.sec-title` + `.sec-more`／`.sec-ctrl` | kicker 12/800/.1em；title 25.5/900（390：20）；more 13/700 h40 | | index 7 處 |
| A' `.sec-head` + `.sec-title-sm`（無 kicker） | 18/800 | | index 2 處（火力全開、玩家評價） |
| B `.eyebrow`（無短線，可帶 `.pulse`）+ h1／h2 | 12/800/.08em | | hot-games h1、首頁獎池 |
| C `.vd .sec-kicker`（灰色短線） | 12/800 text-dim | | 首頁合作廠商 |
| D `h2.text-lg.font-extrabold` + 圖示 + 右側連結 | 18/800/28 | | index「進行中活動」、account |
| E `h2.text-base`／`text-[15px]` 卡內標 | 16／15/800 | | sport 投注單、check-in、deposit、referral、首頁我的紀錄 |
| F 行銷大標 `text-xl/2xl font-black tracking-tight dt:text-2xl/[28px]` | 24–28/900 | | 首頁俱樂部、平台介紹 |
| G 內頁 h1 `text-2xl font-extrabold`（無 kicker、無 action） | 24/800 | | 24 個內頁 |
| H 活動頁 h1 `text-lg truncate` + 返回鈕 | 18/800 | | 6 個活動頁 |

共 **8 種**標題寫法；只有首頁用 `.sec-head`，內頁全用 G。

### 3.6 表格 ![](inventory/06-tables.webp)

| 變體 | 結構 | 樣式 | 頁 |
|---|---|---|---|
| `.rec-wrap > table.rec` | 外框 14／line／bg-1，橫捲、首欄 sticky | th 12/800/.02em bg-3、td 13/400 內距 11 12、hover bg-2、`.r` 右對齊等寬；`tfoot` bg-2 | 11 頁（紀錄 6、account、check-in、referral、withdrawal-detail、sport） |
| `table.rec.rec-plain` | 無外框、首欄不 sticky | th 11/.06em text-mid 透明底 | 首頁最新大獎 |
| `.rec .sub` 展開列 | 巢狀表 bg-0 | 8 10 內距 | 投注紀錄展開 |
| `.rec-link`（紀錄入口條） | 無框／bg-1 | 14/700 h52（1440 h71） | 首頁會員區 |

金額欄並非都套 `.num`／粗體：`td` 13/400 ×199 為一般字重。

### 3.7 表單 ![](inventory/07-forms.webp)

| 變體 | 圓角 | 框／底 | 內距 | 高 | 字 | 頁 |
|---|---|---|---|---|---|---|
| `.field`（預設） | 10 | line-hi／**bg-0**（凹陷） | 0 12 | 44 | 16 | 登入、改密碼 |
| 標頭搜尋 `.field h-10 border-line bg-bg-2 pl-9 pr-10 text-sm` | 10 | **line／bg-2**（凸起） | 0 40 0 36 | **40** | 14 | 32 頁 |
| 紀錄篩選日期 `.field.num px-2.5 text-sm` | 10 | line-hi／bg-0 | 0 10 | 44 | **14** | 8 頁 |
| 篩選 select `.field text-sm`／`w-20 min-h-10` | 10 | line-hi／bg-0＋箭頭 | 0 36 0 12 | 44／40 | **14** | 8 頁 |
| 金額 `.field.num h-14 text-2xl` | 10 | line-hi／bg-0 | 0 12 0 36 | **56** | 24/800 | deposit、withdrawal |
| 遊戲搜尋 `.field.pl-9` | 10 | line-hi／bg-0 | 0 12 0 36 | 44 | 16 | 6 個大廳頁 |
| 原生 radio／checkbox `accent-(--gold)`、`peer sr-only` 卡片選項 | — | 選中框 gold | 12 | ≥48 | — | deposit、withdrawal |
| label | `mb-1.5 block text-sm font-bold`（14/700）與 `text-base font-extrabold`（16/800） | | | | | |
| 欄位錯誤 `p#*-err` | `text-xs`（12）與 `text-sm`（14）兩種，`text-loss` | | | | | `aria-invalid` 時框變 loss，已實測 |

焦點：`.field:focus` 去 outline，改 gold 框＋3px 25% gold 光暈（已實測含 date 欄）。字級 14 的欄位在 390 實測仍為 14px（`text-sm` 蓋過 base 的 16px），iOS 聚焦時會放大頁面。

### 3.8 彈窗／抽屜／toast ![](inventory/08-overlays.webp)

| 元件 | 圓角 | 框／底 | 寬 | 進退場 |
|---|---|---|---|---|
| `dialog.v7-dialog`（登入、註冊、客服、確認單、條款、獎項） | 14 | line-hi／bg-1，p-0 | 400／440／480 | `@starting-style` 上移 12px＋.98；backdrop `--scrim`；確認單送出中 `data-busy` 鎖住 |
| 首頁公告 `#v7-popup` | 0（無框透明，內含 4 張卡） | — | 1250 | 同上 |
| `dialog.v7-drawer`（390 側欄） | 0 | 右框 line／bg-1 | min(300, 86vw) | 左移 16px |
| `.cs-chat` 客服對話 | 14 | line-hi／bg-1＋`--shadow-pop` | 360 | 無；Esc 關閉 |
| `#v7-toast` | **10** | line-hi／**bg-3**＋shadow-pop，14/400，`role=status` | max-w-sm | 220ms 上移 |
| `.cs-fab` | 16 | gold | 52 | 可拖曳 |

彈窗圓角 14、toast 10、浮鈕 16：同為浮層三種圓角；陰影只有 chat／toast 用。

### 3.9 導覽 ![](inventory/09-nav.webp)

| 元件 | 樣式 | 範圍 |
|---|---|---|
| 標頭 `#v7-header` | sticky、`bg-bg-0/90 backdrop-blur-md`（唯一的半透明＋模糊表面）、h64／56 | 32 頁 |
| 側欄 `#v7-sidebar` | bg-1、右框 line、內距 16 12 24 12；可收成 72px 圖示欄 | 1440，32 頁 |
| `.nav-title` | 11/700/.08em text-dim h32，hover bg-2 | 5 組 |
| `.nav-link` | 14/600 text-mid h38 r10；hover／current bg-3，current 加 3px 金條 | 每頁 29 個 |
| `.tab-item`（≤860 底部列） | 11/700 text-dim；current gold-hi；儲值鍵凸起 52px r16 | 390 |
| 頁尾 `#v7-footer` | 無框；390 底部 64px 讓位 tabbar | 32 頁 |
| `.rail-list` 列 | h44、r10，hover bg-3 | 1920 右欄 |

### 3.10 Hero／橫捲／空狀態／載入 ![](inventory/10-heroes.webp) ![](inventory/11-carousels.webp) ![](inventory/12-empty-states.webp)

| 元件 | 樣式 | 頁 |
|---|---|---|
| 首頁 hero 雙卡（`.ev-card.hero-promo` + `.jackpot.jp-hero`） | 14／line-hi；兔比越界 | index |
| `.club-band` 俱樂部橫幅 | 14／line-hi／bg-1＋場景圖＋漸層遮罩 | index |
| `.hscroll`（撲克、評價）＋ `.sec-ctrl` 箭頭 | gap 12、snap、桌機圓角 14、手機出血 | index |
| `.rail`（手機橫捲活動） | 42%／62% 欄寬 | index |
| `.vd` 廠商跑馬燈 | 90s、可暫停；tile r6 h36 12/800/.12em | index |
| 空狀態（搜尋、紀錄） | 圖 A7 金屬蝕刻 112px＋16/800 標＋14 說明＋深色小按鈕 | hot-games、紀錄 6 頁 |
| 載入 | **沒有 skeleton／spinner**；只有 `.spin-once`（提款重新整理圖示）與確認單 `data-busy` | — |

### 3.11 ad-hoc Tailwind「元件」 ![](inventory/13-adhoc-boxes.webp)

條件：class 含 `rounded*` 且有 `border`／`bg-`、又不屬於上列元件。四種狀態合計 **33 種 class 組合、32 種 computed 外觀**；可點的 ad-hoc 控制另有 **9 種組合／8 種外觀**。

| 組合（次數·頁） | 角色 |
|---|---|
| `bg-bg-3 rounded-md` ×266·32 | 側欄卡片內圖示底 |
| `bg-bg-1 border border-line overflow-hidden rounded-lg` ×88·5 | 表單外框、紀錄入口群 |
| `bg-bg-2 border border-line p-3 rounded-lg` ×66·32 | 側欄錢包卡 |
| `bg-bg-2 border border-line overflow-hidden rounded-md` ×64·32 | 標頭錢包＋儲值分段鈕 |
| `bg-bg-1 border border-line p-8 rounded-lg` ×30·15 | 未登入閘門 |
| `bg-bg-1 border border-line p-4 rounded-lg` ×26·4、`p-3` ×18·9、`p-4 dt:p-6` ×8·4、`p-3 dt:p-5` ×2 | 各頁內容面板（同角色 4 種內距） |
| `bg-bg-0 / bg-win-bg … p-1.5 rounded-md` ×60·1 | 簽到日曆格 |
| `li bg-bg-1 border p-2 pr-3 rounded-md`、`px-3.5 py-3` ×24 | 首頁探索列表、贏家卡 |
| 控制：`a/button bg-bg-2 border-line hover:border-line-hi p-2.5 rounded-md` ×256·32 | 側欄捷徑卡 |
| 控制：`bg-bg-2 border-line hover:border-line-hi pb-3 pt-3.5 px-1.5 rounded-lg` ×32 | 首頁遊戲分類 |
| 控制：`bg-transparent border-0 border-b … hover:bg-bg-2` ×8 | security 設定列 |

ad-hoc 面板 computed 圓角：10（498 次）、14（284）、6（64）、full（84）；內距：0、6、8、10、12、16、24、32 共 12 種。

### 3.12 v7/studio ![](inventory/15-studio.webp)

只 `<link>` 站上 `tailwind.css`。控制欄用 `.icon-btn` 36 高 ×30、`.pill.px-3.text-xs` 32 高 ×15、`select.field.py-0` 36 高 ×15、`.btn-sm`；與站上 pill 36、field 44 不同。0 個 console 錯誤。

## 4. 不一致清單（依視覺影響排序）

| # | 問題 | 證據 | 影響範圍 |
|---|---|---|---|
| 1 | **美術風格混用**：舊 A4 金屬蝕刻封面仍是遊戲格主體，新 3D 兔比 A9 只在 2 處；同一格線裡混 4 種畫風 | hot-games 一頁同時有 A9 兔比、A4 蝕刻、mock 真人照片；slot／mini-games／promotion 全是 A4；index 撲克列、特色區、探索、公告彈窗、優惠條款皆 A4；fish 是扁平 SVG 魚；live 是真人照片 | 8 頁＋公告／條款彈窗（`14-art-styles`） |
| 2 | **圖示風格混用** | 側欄 22px：A3 金屬蝕刻點陣（448 次）、線條 SVG（864 次）、活動分享預覽縮圖（384 次，卡通／霓虹 3 種畫風）三者並排；首頁分類 48px 用 A3（TUBI_SYSTEM 指定 A9 兔比）；商城獎項清單又是另一套彩色圖 | 32 頁 |
| 3 | **區塊標題 8 種寫法**，首頁內就有 6 種 h2 大小（12–28px） | 3.5；h2 9 種 computed | index 最嚴重；內頁與首頁不同語言 |
| 4 | **`.jackpot` 被當通用強調面板**，暈染與 line-hi 框出現在 7 種無關內容上，內距 16／18／20／24 | 3.4 | about、account、check-in、events、mall、index |
| 5 | **沒有共用面板／卡片元件**：33 組 ad-hoc 盒、同為內容面板有 p-3／p-4／p-4 dt:p-6／p-8，圓角 10 與 14 混用，底色 bg-0／1／2 都有 | 3.11 | 32 頁 |
| 6 | **表單欄位 9 種**：高 40／44／56；標頭搜尋凸起（bg-2＋line）其餘凹陷（bg-0＋line-hi）；14px 欄位在手機觸發 iOS 縮放；錯誤字 12 與 14 兩種；label 14／16 兩種 | 3.7 | 紀錄 8 頁、deposit、withdrawal |
| 7 | **按鈕 4 種高 × 3 種圓角**；`btn-sm` 桌機 32px 低於 40px 熱區；同為卡內主 CTA 有 32／40／48 三種 | 3.1 | 32 頁 |
| 8 | **字級沒有 token**：62 種組合、18 種字級含 11.2／25.5／28.8 小數；頁標題 24／20／18；小字 10／11／11.2／12；金額 6 種字級 3 種字重 | 第 2 節 | 全站 |
| 9 | **「選中」狀態 4 種語言**（pill 反白、nav 金條、tabbar 金字、odd 金底）；徽章 3 套（`.tag` 10px、`.st` 12px、稀有度 11px） | 3.2、3.3 | 全站 |
| 10 | **垂直節奏不一**：區塊間距活動頁 12、會員頁 16、大廳頁 20、首頁 32／48／60；main 上內距 16（活動頁）vs 24 | `#main` 子元素量測 | 32 頁 |
| 11 | **焦點不可見**：側欄語系 `<select>` 為 `opacity-0`，外層 `label.nav-link` 無 `:focus-within`，Tab 到時看不到焦點 | 6 頁 Tab 巡檢都測到 op=0 | 32 頁（側欄與抽屜） |
| 12 | 圓角：token 6／10／14 之外還有 3、4、8、12、16、99、999、50% | 1.3 | 按鈕、odd、浮鈕、tabbar、頭像 |
| 13 | 浮層：dialog 14、toast 10、浮鈕 16；陰影只有 chat／toast 有；標頭是唯一毛玻璃表面 | 3.8、3.9 | 全站 |
| 14 | 未跟 skin 的寫死色（`.rail-vip`）；jade 時 `--gold` 為綠、`--win` 為金，語意名稱與顏色相反 | 1.1、1.3 | 1920 右欄、jade skin |
| 15 | 無 loading／skeleton 元件 | 3.10 | 全站 |

其他焦點量測結果：`.btn`、`.pill`、`.nav-link`、`.odd`、`.rec-wrap`、`.icon-btn`、`.cs-fab`、遊戲卡開始鍵（160ms 淡入後）皆有全域金色 outline；`.field` 用自訂光暈。

## 5. 頁面 × 元件矩陣

1440、取登入／未登入較大者。外殼每頁都有：標頭、側欄（29 個 `.nav-link`、5 個 `.nav-title`）、頁尾、`.cs-fab`、390 tabbar。下表數字含外殼基線：按鈕 5、icon-btn 2、tag 3、ad-hoc 盒 8、ad-hoc 控制 7。「表單欄」已扣掉標頭搜尋。● = 未登入時顯示登入閘門（16 頁）。

| 頁面 | 閘門 | 按鈕 | icon-btn | pill | odd | tag | st | 遊戲卡 | ev-card | .jackpot | vip/quote/feat | sec-head 系 | 表格 | 表單欄 | 欄位錯誤 | bar | hero | 橫捲 | rec-link | ad-hoc 盒 | ad-hoc 控制 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| about |  | ✓5 | ✓2 | ✓8 |  | ✓3 |  |  |  | ✓1 |  |  |  |  |  |  |  |  |  | 8 | 7 |
| account | ● | ✓6 | ✓2 |  |  | ✓3 |  |  |  | ✓1 |  |  | ✓1 |  |  | ✓1 |  |  |  | 11 | 17 |
| account-record | ● | ✓5 | ✓5 | ✓6 |  | ✓3 |  |  |  |  |  |  | ✓1 | ✓4 |  |  |  |  |  | 9 | 7 |
| betting-record | ● | ✓5 | ✓6 | ✓6 |  | ✓3 |  |  |  |  |  |  | ✓1 | ✓4 |  |  |  |  |  | 9 | 7 |
| blind-box |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| card-pack |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| change-password | ● | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  | ✓3 | ✓3 |  |  |  |  | 9 | 7 |
| check-in | ● | ✓5 | ✓4 |  |  | ✓3 |  |  |  | ✓1 |  |  | ✓1 |  |  |  |  |  |  | 42 | 7 |
| christmas-star |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| deposit | ● | ✓5 | ✓2 | ✓5 |  | ✓3 |  |  |  |  |  |  |  | ✓7 | ✓1 |  |  |  |  | 19 | 9 |
| deposit-record | ● | ✓5 | ✓5 | ✓6 |  | ✓3 | ✓3 |  |  |  |  |  | ✓1 | ✓4 |  |  |  |  |  | 9 | 7 |
| events |  | ✓5 | ✓2 |  |  | ✓5 |  |  | ✓6 | ✓1 |  |  |  |  |  |  |  |  |  | 9 | 7 |
| fish |  | ✓5 | ✓2 | ✓5 |  | ✓6 |  | ✓20 |  |  |  |  |  | ✓1 |  |  |  |  |  | 8 | 7 |
| hot-games |  | ✓5 | ✓2 | ✓4 |  | ✓3 |  | ✓20 |  |  |  | ✓1 |  | ✓1 |  |  |  |  |  | 8 | 7 |
| index |  | ✓18 | ✓6 | ✓5 | ✓12 | ✓11 |  | ✓8 | ✓7 | ✓2 | ✓7 | ✓27 | ✓1 |  |  | ✓1 | ✓4 | ✓5 | ✓6 | 50 | 15 |
| live |  | ✓5 | ✓2 | ✓5 |  | ✓7 |  | ✓20 |  |  |  |  |  | ✓1 |  |  |  |  |  | 8 | 7 |
| lucky-wheel |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| mall |  | ✓10 | ✓2 | ✓6 |  | ✓7 |  |  |  | ✓1 |  |  |  |  |  |  |  |  |  | 15 | 8 |
| mall-record | ● | ✓5 | ✓5 | ✓8 |  | ✓3 |  |  |  |  |  |  | ✓1 | ✓3 |  |  |  |  |  | 9 | 7 |
| mini-games |  | ✓5 | ✓2 | ✓5 |  | ✓6 |  | ✓20 |  |  |  |  |  | ✓1 |  |  |  |  |  | 8 | 7 |
| personal-info | ● | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 9 | 7 |
| profit-loss | ● | ✓5 | ✓5 | ✓6 |  | ✓3 |  |  |  |  |  |  | ✓1 | ✓4 |  |  |  |  |  | 9 | 7 |
| promotion |  | ✓28 | ✓2 | ✓4 |  | ✓15 |  |  |  |  |  |  |  |  |  |  |  |  |  | 20 | 7 |
| referral | ● | ✓7 | ✓6 |  |  | ✓3 | ✓5 |  |  |  |  |  | ✓1 | ✓6 | ✓1 |  |  |  |  | 10 | 7 |
| security | ● | ✓5 | ✓2 |  |  | ✓3 | ✓1 |  |  |  |  |  |  |  |  |  |  |  |  | 13 | 11 |
| slot |  | ✓5 | ✓2 | ✓5 |  | ✓6 |  | ✓20 |  |  |  |  |  | ✓1 |  |  |  |  |  | 8 | 7 |
| sport |  | ✓6 | ✓2 | ✓29 | ✓60 | ✓3 |  |  |  |  |  |  | ✓1 | ✓1 |  |  |  |  |  | 9 | 7 |
| survival-spin |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| sweet-kingdom |  | ✓5 | ✓2 |  |  | ✓3 |  |  |  |  |  |  |  |  |  |  |  |  |  | 8 | 7 |
| withdrawal | ● | ✓6 | ✓5 | ✓9 |  | ✓3 |  |  |  |  |  |  |  | ✓2 | ✓1 |  |  |  |  | 14 | 7 |
| withdrawal-detail | ● | ✓6 | ✓6 |  |  | ✓3 |  |  |  |  |  |  | ✓1 | ✓4 |  | ✓5 |  |  |  | 9 | 7 |
| withdrawal-record | ● | ✓6 | ✓5 | ✓6 |  | ✓3 | ✓3 |  |  |  |  |  | ✓1 | ✓4 |  |  |  |  |  | 9 | 7 |

登入狀態造成的 markup 差異：16 頁閘門頁未登入只有 `p-8` 閘門面板＋`.btn-gold.btn-lg`；登入後才出現表格、篩選欄、分頁、狀態徽章等。標頭未登入為「登入（dark sm）＋註冊（gold sm）」，登入後為錢包分段鈕（`rounded-none` gold）＋鈴鐺＋頭像。彈窗（3.8）在 32 頁皆可由標頭／客服叫出。

## 6. 視覺證據（`inventory/`，合計約 0.8 MB）

| 檔案 | 內容 |
|---|---|
| `01-buttons.webp` | `.btn` 全變體、`.icon-btn` |
| `02-pills-odds.webp` | pill、odd |
| `03-tags-status.webp` | tag、st、bar |
| `04-cards.webp` | game、ev-card、7 種 `.jackpot`、vip、quote、feat-hero |
| `05-section-headers.webp` | sec-head／kicker／eyebrow／title／more |
| `06-tables.webp` | rec-wrap、rec、rec-plain、rec-link |
| `07-forms.webp` | field 變體、label、錯誤（登入空送出、儲值空送出） |
| `08-overlays.webp` | 公告、登入、註冊、客服、確認單、條款、獎項、chat、toast、390 抽屜 |
| `09-nav.webp` | 標頭、側欄、nav-link／title、頁尾、浮鈕、390 標頭／tabbar |
| `10-heroes.webp`、`11-carousels.webp` | hero、俱樂部、橫捲、跑馬燈、1920 右欄 |
| `12-empty-states.webp` | 搜尋空、紀錄篩選空 |
| `13-adhoc-boxes.webp` | 前 23 組 ad-hoc 盒／控制 |
| `14-art-styles.webp` | 同站畫風並排：A3／A4／A5／A6／A7／A1／A8 金屬蝕刻、A9／A10 3D 兔比、玩家頭像、mock 真人照、活動分享圖、商城霓虹圖 |
| `15-studio.webp` | v7/studio 1440 |

## 7. 未量測／限制

- 只量 zh；en／ko／th 長字串、泰文行高未量。只量 amber 畫面，jade 只比對 token 值。
- hover 只能自動量到元素本身的屬性變化；作用在子元素（圖片縮放、開始鍵）的 hover 依 CSS 判讀，且 `reducedMotion: reduce` 下 transform 被關閉。
- 焦點巡檢只做 6 頁（index、deposit、betting-record、hot-games、sport、withdrawal）× 1440 各 90 次 Tab；390 觸控熱區、抽屜焦點循環未測。
- ad-hoc 偵測只抓 class 含 `rounded*` 的盒子與帶 `bg-`／`border` 的可點元素，未含無圓角的分隔列。
- 活動頁 iframe 內部、`v7/site/lab/` 不在範圍。字型為容器內系統字（Noto Sans CJK），實機字型寬度可能不同。
