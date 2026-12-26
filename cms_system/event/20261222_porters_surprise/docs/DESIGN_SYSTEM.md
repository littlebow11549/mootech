# 狗狗波特的驚喜｜Porter's Surprise｜設計系統 DS-01

> V1.0｜2026-12-25｜現行基準盤點（非改版、非使用者新美術驗收）
> CMS 基準提交 [`a76c5fac`](https://github.com/mootech-asia/cms_system/commit/a76c5fac22fbe320e93147f8d518b58a0df3e4e7)。現行真 3D 庭園活動／試玩，CMS 九入口，遊戲中心另有日補充，無真實扣款／發獎。不是原盲盒試作。
> 已鎖定規格、最新使用者決議、實際 CSS／config 的運作狀態，以各自來源為準。有差異先列待確認，不擅改；本文件不覆蓋既有設計需求和素材清單。

## 1. 視覺身份與一致性

可愛擬真黑白邊境牧羊犬波特、暖日庭園、金星虹彩泡泡是主要輪廓，獎品簿以奶油紙頁、金邊與紅橘按鈕呼應。保留原模型黑白毛、雙耳、尾巴與活潑表演；庭園保持走動、光圈地面與箭頭的真實深度，不能在平面貼畫遮擋角色。

## 2. 色彩、字體與尺寸 token

`index.html` 內嵌實際 CSS（非 config token）：`body` radial gradient `#26335e→#030615`、text `#fff`；`#hint` `#fffbe7`、`#bar #e8f2ff`、`#tickets #ffdf83`；`#book` 文字 `#222e4b`、紙 `#fffefa→#fff9ee`、底邊影 `#e1d6c7`；`#one` 使用內嵌金/紅漸層素材，不把已棄大緞帶金框恢復。共用控制 `--ev-control-ink:#fff4cd`。

獨立 `index.html` 內嵌 style 以 container `cqw/cqh`，`body font:700 16px/1.3 system-ui,Noto Sans TC,Noto Sans Thai,sans-serif`；`#stage` width100%、2:3、top `calc(47% - 69cqw)`；最終 title CSS width76%、top3.7cqh；`#hint` 4cqw gap2cqw，`#actions` 後段22cqw gap1.7cqw，`#one`48%×91%。`#book` width `min(89vw,388px)`、radius26、font500 14px/1.39；`#bar` font3.6cqw、gap1cqw。meta viewport-fit=cover，短高 <=615/440/390px、reduced-motion 分支，驗實際安全區。

數字為原始碼/規格快照，不是瀏覽器 computed style 或 WCAG 量測；後續改版驗實際 cascade。色票與字級保留原命名，不重建全活動共用色板。

## 3. 頁面流程、元件與狀態

`#loading/#percent/#retry` 金星泡泡；`#stage/#canvas/#slots` 真 3D 七泡；`#one/#all/#again/#restart`、`#stroll/#stick`、`#tickets/#history/#book/#close`、`#btnSound`、Shop、Skip、尋寶提示、`#mockPanel` 內部測試。歸零對話框 BB-30 奶油金邊＋汗滴，待機且零餘額才顯示；散步/點波特/領獎/補次隱藏。選取、單抽/全開、快照結果、走動/挖寶、零次/重開/載入失敗分清。

狀態共同契約見[活動設計系統總覽](../../DESIGN_SYSTEMS.md)；hover（可用滑鼠）、pressed、focus-visible、disabled、loading、錯誤/重試、空資料等依本活動已實作狀態驗證。未實作的共用功能先列需求，不直接添加。

## 4. 美術、動效、聲音與換圖

`config.js` 是素材檢查用，真正試玩由既有 web-preview.py 生成內嵌載入表，故不要只改 config 宣稱已接上。`docs/ASSETS.md` IMG031 英文1774×887 alpha、IMG032分享/主圖1280×832、IMG036–038繁中/韓/泰 1100×550 alpha、IMG039 loader 2112×176 12格、IMG035九格獎品756×756。garden/dog 分片和貼圖原名保留，原骨架/走跑沿用；地面箭頭 depth test，角色接地。既有 14 項音效與純音樂 B 版，BB-24 已移除人聲（包含裝置朗讀/備援），`sounds` 只引用既有；BB-29 流程以 SFX023 實際到達提示，直接試開 SFX022 屬測試。

- 素材以 [ASSETS.md](ASSETS.md)／[event manifest](../../ASSET_MANIFEST.json) 的正式 ID、原始尺寸、透明、用途、錨點、實際引用為權威；`source/` 原稿與 `assets/` 交付檔分離。不因新文件移動、重製或公開任何素材。
- 新製作如因未滿足已定案規格需要換圖，先做代表樣，在實際畫面審核，通過才批次製作；圖上不塞額外可變文字，獎名、數值與機率仍由程式。音效使用既有授權素材，確認事件同步、音量與真正靜音；不以本文件授權新增媒體。

## 5. 多語、響應式與無障礙

四語 en/ko/th/zh 隨 CMS／入口，不增加獨立語言選單；保留 BB-30 四語泡泡用完文案，英文 No bubbles left!。日文遊戲中心 logo 獨立，不視作 CMS 新語系。

- 建議 QA 門檻：正文對比≥4.5:1；一般觸控≥44px，重要主動作以56px為目標；共用圖示可見尺寸36px不任意放大。現行 CSS 若有小字、窄熱區或未驗對比，先記差距，取得新需求才改。
- 語系長文、keyboard/focus、aria-pressed/disabled/hidden、非僅色彩辨識；背景/角色動效尊重 reduced-motion，離屏不做無用繪製，實際掛起音訊。CMS iframe 安全區及手機地址列/橫屏另驗，不把模擬器當實機。

## 6. 驗收、缺口與變更界線

點擊泡泡/拖移、單/全開快照、歸零後 50 次重開與每輪已挖數歸零、資格/保底保留、十個尋寶落點、點波特→狗叫、滑動和安全區；同局切語系不重置，靜音、reduced-motion、慢網路/分片失敗；實體手機/翻譯尚待驗。勿用私人舊素材或覆原 GLB。

本次已讀來源與建立文件；**未執行遊戲、未測真機、未重做美術與程式、未實測色差/抗鋸齒/熱區/效能、無新的驗收或發布。** 後續視覺改版的基準截圖與同狀態差異、連續動效和功能測試須另交；不因本文件已存在視為 QA 通過。QA 盤點234項需使用者逐項裁示，不屬本工單。

## 7. 原始規格與實作來源

- [../docs/ASSETS.md](../docs/ASSETS.md)
- [../assets/js/config.js](../assets/js/config.js)
- [../index.html](../index.html)
- [../../README.md](../../README.md)
- [../../../HANDOFF.md](../../../HANDOFF.md)
- [專案美術與品質鐵則](../../../CLAUDE.md) · [換主題規格](../../../docs/EVENT_THEME_RESKIN.md) · [素材規格](../../../docs/ASSET_STANDARD.md) · [最新根交接](../../../HANDOFF.md)
- 技能庫：已查 [event-workflow](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/event-workflow/SKILL.md)、[game-ui-art](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/game-ui-art.md)、[mobile-viewport](https://github.com/littlebow11549/skill-library/blob/2d29dd217622dbe9498f24c2c34e7d8aa095e77f/skills/ui-craft/references/mobile-viewport.md)；本輪用於盤點與未來驗收規格，不做新設計/新色票。

## 8. 庭園收藏簿 GUI 元件（正式外觀，2026-12-26；`?ui=old` 看回舊版）

AR-087 的 49 張元件接入 16 張（收藏簿內頁拆三段，共 18 個檔），使用者 2026-12-26 核准，已是正式外觀。原稿在 `art/gui-2026`（`7ee248f3`）。

- 入口：圖表內嵌在 `index.html` 的 `#uiTable`，`assets/js/ui.js` 套用 `assets/css/ui-garden.css`；`config.js` 的 `ui` 是同一份資料，供素材檢查。進站載入會等圖到齊；任一張圖或樣式載不到、或超過 12 秒，就整組退回原外觀。文件提到的 `web-preview.py` 不在任何倉庫，掛接點直接改在 `index.html`。
- 收藏簿：上段、下段固定比例，只拉長中間書背直邊，花飾與金角不變形；內容照原本捲動、展開。空頁花環疊原 IMG035 黃禮物。
- 底列三個項圈吊牌等寬，圖示已在圖上；次數牌只是資訊，沒有按下態。
- 散步告示牌放原有提示，加上原 `roamCopy` 的操作句；挖寶與領獎時收起。回程牌沿用原點擊。
- 寶物方向箭頭只跟著目前真正發光的那一點，走近、挖到、沒有寶物時都不顯示；原 3D 箭頭、金爪與閃光不變。
- 揭曉獎牌在泡泡爆開、獎品長出來之後才出現。單開顯示該獎品；全開只有真的抽到票券時才顯示大獎牌，其餘維持原提示句。
- 沒換：波特、七泡、庭園、Logo、藍單開／橘全開、Skip、散步鍵、零次泡泡框、音效開關與所有聲音。
- 沒用到：封面、`footer_tag`、`glyph`、輔助鍵、`generic_panel`、`nav_divider_plaque`、其他控制圖示（畫面上沒有對應的現有控制）。

### 庭園寶箱（正式）

- 藍漆木箱、金框、狗掌徽章、紫藤，與收藏簿同一套配色。Blender 建模，程式在 `source/3d/porters_surprise_SRC002_garden_chest/`。
- `assets/js/chest.js`：16 格開蓋圖＋寶石、掌印金幣與光芒。演出仍在原本的 2.73 秒內，音效、保底、次數不變。
- 箱底固定在波特頭上；上方或左右空間不夠時等比縮小、往內移，不會切到。
- 減少動態時直接顯示開好的箱子，不噴寶石。圖還沒載到或載不到，演原本的寶箱。

### 貼到新對話

> 接手 狗狗波特的驚喜｜Porter's Surprise，先更新 CMS 最新分支，讀 AGENTS.md、CLAUDE.md、HANDOFF.md、event/DESIGN_SYSTEMS.md、此文件及其來源（若新版本有變先核對差異）。依共用技能庫選技能。保留已定案造型與資料/玩法邊界；先按任務做實際代表狀態的前後對比，分開記錄功能模擬、真機視覺驗收、使用者認可與發布。不自行扣點、不把候選改正式版。
