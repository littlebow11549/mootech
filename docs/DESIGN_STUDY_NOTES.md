# 設計學習筆記（每次新設計先查這份）

適用：新頁面、新元件、新活動、換主題、改版、新動效、新美術需求。修文字、修錯字、改連結不用查。
維護：①設計系統。新學到的方法寫進本檔或對應的參考檔，不另開散落的筆記。

## 1. 開工四步

1. **看任務**：在 §2 找到這次要做的事，可以對到多列。
2. **讀技能**：打開該列的「先讀」，只讀需要的章節。活動、3D、特效、音效另查 games
   [共用技能庫](https://github.com/littlebow11549/games/tree/HEAD/game-library)。
3. **選用**：從 §3 挑 1～3 個做法。寫明用在哪裡、怎麼驗；看過但不用的也寫一句原因。
4. **寫進工單再動手**：填下面這張，貼在回報裡。沒填就不開始製作。

```text
設計調用紀錄
任務：
關鍵一刻與看得到的目標：
讀了哪些技能／筆記編號：
採用（用在哪、怎麼驗）：
看過不用（原因）：
缺少的能力與替代做法：
```

交件時，把「採用」逐項換成證據（截圖、連續圖、量測）。沒用到就刪掉，不要留著充數。
查不到做法，才到 §4 找原文，再不夠才上網找；找到後先核對授權，用完把重點補回本檔。

規則衝突時的順序：使用者最新指示 → `CLAUDE.md` → 該活動的鎖定規格 → 本 repo 技能 → 本筆記 → 外部原文。

## 2. 要做什麼，就調哪些技能

`ref/` 代表 `.claude/skills/ui-craft/references/`。N 編號見 §3。

| 要做的事 | 先讀 | 可用筆記 |
|---|---|---|
| 新活動頁、換主題 | `event-workflow`、`docs/EVENT_THEME_RESKIN.md`、`ref/game-ui-art.md` | N01 N02 N03 N04 |
| 開包、開箱、轉盤、開獎演出 | `event-workflow`、`ref/evidence-method.md` §3～§4、`ref/three-d.md` | N04 N05 N06 N07 |
| 3D 道具、材質、金屬框 | `ref/three-d.md`、`ref/texture-depth.md` | N08 N09 N10 |
| 環境動態（花瓣、星星、風沙） | `CLAUDE.md` 主題美術鐵則 7、`ref/modern-css-motion.md` | N11 N12 N13 |
| 吉祥物、人物動畫 | `character-motion-rabbit`（必讀） | N04 N14 |
| 給 GPT 的美術需求單 | `event-workflow`、`docs/ASSET_STANDARD.md`、`docs/GPT_TAKEOVER.md` | N01 N14 N15 |
| 音效、配樂 | `event-workflow` 音效來源、`ref/game-ui-art.md` 末段 | N07 |
| 活動裡的狀態列、道具列、浮動面板 | `ref/game-ui-art.md`、`ref/mobile-viewport.md` | N16 |
| 一般頁面版面、首頁區塊 | `ref/layout-composition.md`、`ref/responsive-fluid.md`、`ref/systems.md`、`ref/techniques.md`、`ref/repo-tokens-map.md` | N02 N17 |
| 卡片、按鈕、面板質感 | `ref/texture-depth.md`、`ref/micro-interactions.md` | N10 N18 N19 |
| 進場、轉場、捲動動效 | `ref/craft-polish-motion.md`、`ref/modern-css-motion.md` | N17 N20 |
| 跑馬燈 | `ref/inspiration-sources.md` §3 | N21 |
| 換膚、深色主題、狀態色 | `ref/dark-casino.md`、`ref/color-derivation.md`、`ref/repo-tokens-map.md` | N02 |
| 儲值、提款、註冊表單 | `ref/trust-fintech.md`、`ref/dark-patterns.md`、`ref/responsible-play.md`、`ref/aria-patterns.md` | N02 |
| 複製、分享按鈕 | `ref/clipboard-feedback.md` | — |
| 紀錄表格 | `ref/data-tables.md`、`ref/i18n-layout.md` | — |
| 彈窗、分頁、下拉 | `ref/native-components.md`、`ref/aria-patterns.md` | N17 |
| 錯誤、空狀態、通知文案 | `ref/ux-writing.md`、`ref/i18n-layout.md` | — |
| 載入與速度 | `ref/skeleton-loading.md`、`ref/perceived-performance.md`、`ref/asset-runtime-performance.md` | N22 |
| 「看起來普通、雜、廉價」 | `ref/diagnose.md`、`ref/evidence-method.md` §2 | N02 N03 |
| 新版本骨架 | `cms-scaffold`、`ref/repo-tokens-map.md` | — |
| 截圖、驗收、交件 | `ref/evidence-method.md`、`scripts/pre-report-check.sh` | N03 N23 |

## 3. 學習筆記

「實測」表示在本 repo 跑過。其餘是讀來的做法，**第一次用要先做代表樣**。數值是起始值，以既有 token 與鎖定規格為準。

| 編號 | 做法與數值 | 少了它會怎樣 | 狀態 |
|---|---|---|---|
| N01 需求寫法 | 用途 → 尺寸 → 構圖 → 材質光源 → 確切文字 → 限制 → 不要什麼。多方案一次只改一個變因 | 看不出哪個改動有效 | 讀過 |
| N02 拿掉測試 | 說出元素的工作，想像拿掉，更清楚就刪。成群出現的毛病只修同一個病因 | 逐項微調，整體還是套版感 | 讀過 |
| N03 證據迴圈 | 拍現況 → 挑最顯眼的一個缺點 → 只改一個原因 → 同尺寸重拍。改兩次還在就換方向 | 一直調同一個數值 | 部分實測 |
| N04 連續圖 | 凍結時鐘，每 50ms 一格 | 一般截圖約隔 180ms，拍不到快動作 | **實測**（卡包） |
| N05 事件表 | 按下、蓄力、接觸、揭曉、收尾各有一個時刻，結果只算一次 | 文字早於動作、重複扣次 | 讀過 |
| N06 主角先動 | 主體先，配角晚 40～90ms 跟上；結果第一眼只看得到一個重點 | 全部一起動，不知看哪裡 | 讀過 |
| N07 音效對點 | 對的是**接觸**那一格，不是按下。先剪掉音檔開頭空白；準備 2～3 個變化輪播；中斷就取消還沒播的 | 聲音比畫面早或晚、連點疊音 | 讀過 |
| N08 金屬 | 金屬本身沒有顏色，靠反射。暗環境裡放幾塊很亮、邊緣清楚的光板，並讓粗糙度有變化。`metalness: 1`，邊緣要倒角 | 灰灰的像塑膠；整片均勻像算圖 | 讀過 |
| N09 紙、封條、蠟印 | 撕邊用四條獨立的線畫，不用方框加抖動。蠟印要露出側壁厚度，壓紋與印色對齊 | 像白色平面、像貼紙 | 讀過 |
| N10 一件一種材質 | 每個元件只用一種材質，光都從同一方向來。上緣亮線＋下緣暗線＋分層陰影 | 又玻璃又金屬，看起來廉價 | 讀過 |
| N11 花瓣、樹葉、紙片 | 要繞長軸翻面：`scaleX(cos(spin))`；橫移用 `sin(spin)`，側面時滑最快。正反面兩張圖，背面較暗。每片速度都不同 | 只在平面轉，像彩帶或硬幣；約兩秒就看出規律 | 讀過 |
| N12 粒子數量 | 數量照**區塊面積**算再設上限。少於約 40 個用 DOM／SVG，更多用 canvas，上千才用 WebGL。文字後方留空 | 手機太擠、桌機太空、壓到字 | 讀過 |
| N13 拖尾 | 依**移動距離**生成，不依時間；每格設生成上限 | 快速滑過變成斷點，停住時堆成一團 | 讀過 |
| N14 角色設定圖 | 寫好每個視角的朝向；同尺度、同姿勢；身上不要有飄離本體的配件。人物規格以 `CLAUDE.md` 與兔比流程為準 | 左右側面朝同一邊，後續模型或動畫全錯 | 讀過 |
| N15 透明裝飾件 | 角花只畫一角再鏡射，約 70% 留空；徽章佔畫布約 85%。在黑、白、主題底上各看一次透明邊 | 拿到整框不能伸縮；邊緣有白邊 | 讀過 |
| N16 狀態列與面板 | 先在最亮和最暗兩張實際畫面上排版；關掉模糊也要讀得清楚。每區固定一個排版負責人，窄螢幕先收次要文字 | 模擬圖清楚，實際背景一變就看不見 | 讀過 |
| N17 動效時長 | 按壓 120～200ms、切換 180～260ms、小彈層 220～320ms。離場比進場快。**與 `craft-polish-motion.md`（一般 <300ms）衝突時以該檔為準** | 每處時長不同，沒有節奏 | 讀過 |
| N18 游標光邊 | 整組卡片共用一個光源，把**未截斷**的游標座標寫給鄰近卡片，兩側邊框一起亮。只做桌機 hover | 光在卡片縫隙斷掉 | 讀過 |
| N19 按壓回饋 | 壓下約 85ms，放開 150～220ms，位移 1px 加內陰影 | 像沒按到 | 讀過 |
| N20 轉場 | 舊畫面凍結成一張，新畫面在下方保持運作，用同一條邊界交接 | 淡入淡出時兩個畫面疊在一起，看起來髒 | 讀過 |
| N21 跑馬燈 | 內容複製一份，線性移動 0 → -50%，寬度固定。必讀的資訊不放跑馬燈 | 接縫會跳；重要訊息被滑過去 | 讀過 |
| N22 找效能瓶頸 | 關掉一層再量：畫面縮小就變快是 GPU，數量減少才變快是 CPU。先砍裝飾，不砍可讀性 | 盲目降畫質 | 讀過 |
| N23 整頁截圖 | 先慢慢捲到底一次再回頂端，分段等畫面穩定後拍。前後對照用同一尺寸與狀態 | 延遲載入的區塊拍成空白 | 讀過 |

## 4. 外部原文庫：MengTo/Skills

[倉庫](https://github.com/MengTo/Skills/tree/e822e1e038c94172ed35ecf986c81249795bb7a8/agent-skills)，提交 `e822e1e`，MIT，Copyright (c) 2026 Meng To。
310 份的標題與說明都掃過，其中 **48 份讀過內文（多數讀重點段落），其餘 262 份只看過說明**。

**用法**：讀完該份再改寫成本 repo 寫法。不執行附帶腳本，不搬示範圖片、模型與音檔（授權未逐件核對），
不引入 React／GSAP／Lenis 或寫死色碼，不使用需付費的生圖、生影片、生模型服務。

| 筆記 | 原文路徑 |
|---|---|
| N01 | `ui/design-first-ui-prompting` |
| N02 | `ui/no-ai-design-slop`、`ui/audit-ai-design-slop` |
| N03 | `game-development/aaa-realism-persistence`、`codex/iterate-until-verified` |
| N04 | `game-combat/game-dev-combat-skill-polish` |
| N05 | `game-development/game-vfx` |
| N06、N17 | `web-design/animation-systems` |
| N07 | `game-development/author-game-foley`、`game-development/build-game-audio-feedback` |
| N08 | `3d/3d-metal-material` |
| N09 | `3d/3d-paper-material`、`3d/sculpt-wax-seals` |
| N10 | `web-design/skeuomorphic-ui`、`web-design/beautiful-shadows`、`web-design/css-border-gradient` |
| N11 | `web-design/falling-leaves` |
| N12 | `web-design/ambient-section-particles` |
| N13 | `web-design/pointer-trail-emitter` |
| N14 | `game-development/character-turnaround-sheet` |
| N15 | `codex/codex-gpt-image-2-5-flare` |
| N16 | `game-development/design-glass-game-hud`、`game-development/build-wayfinder-hud` |
| N18 | `web-design/gradient-border-flashlight` |
| N19 | `ui/moss-glass-controls`、`ui/shade-glass-button-press` |
| N20 | `web-design/paper-cinder-transition` |
| N21 | `web-design/marquee-loop` |
| N22 | `game-development/optimize-threejs-games`、`codex/optimize-web-animations` |
| N23 | `codex/stitched-full-page-capture`、`workflow/workflow-progress-screenshots` |

**還沒讀內文，遇到這類需求再讀**：

| 需求 | 候選 |
|---|---|
| 火、冰、水、閃電特效 | `game-combat/fire-smoke-skill-vfx`、`game-combat/ice-frost-skill-vfx`、`game-combat/water-crystal-skill-vfx`、`game-development/create-game-vfx` |
| 下雪、下雨、天氣 | `web-design/render-depth-snow`、`web-design/threejs-weather`、`game-development/build-lens-raindrops` |
| 天空、光束、水面 | `3d/3d-sky-background`、`3d/3d-sky-rays`、`3d/3d-harbour-water` |
| 布料、木頭 | `3d/3d-cloth-material`、`3d/3d-wood-material` |
| 立體小圖示、商品檢視 | `3d/model-threejs-control-icons`、`3d/3d-orbit-inspect-demo`、`3d/3d-feature-objects` |
| 金屬字、動態標題 | `procedural-film/animate-chrome-wordmarks`、`web-design/ink-brush-heading`、`web-design/fold-origami-lettering` |
| 捲動說故事 | `web-design/scroll-scrubbed-visual-sequence`、`web-design/horizontal-scroll-scenes`、`web-design/scroll-progress-timeline` |
| 像素風 | `game-development/pixel-game`、`game-development/pixel-game-shaders` |
| 背包、道具、圖鑑 | `game-development/build-game-inventory` |
| 插畫風格參考 | `illustration/` 15 份。正式美術仍交 GPT |

**與本 repo 無關，不用查**：`mac-development`、`video-editing`、`media` 的影片與分身、X 發文、Codex 專用流程，以及需要付費服務的角色建模流程。

## 5. 填寫範例

下例只示範怎麼調用，**尚未動工**。

```text
設計調用紀錄
任務：卡包「連開 10 包」節奏
關鍵一刻與看得到的目標：撕開到看見獎品。結果頁出現前，每包都已打開、看得見卡片
讀了哪些技能／筆記編號：event-workflow、evidence-method §3～§4、three-d；N04 N05 N06 N07 N20
採用：N05 提示文字移到撕開那一格（連續圖核對）；N06 卡片依序升起；N20 結果頁用同一條邊界接上
看過不用：N08（卡包材質已定案）、N13（沒有拖曳軌跡）
缺少的能力與替代做法：實機流暢度無法在容器驗，請使用者用手機確認
```
