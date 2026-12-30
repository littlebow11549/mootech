## SL10 · 巔峰極限局中接手與倍速

[活動](event/20261230_summit_limit/index.html?lang=zh) · [工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) · [速度測試](event/20261230_summit_limit/qa/speed.py)。舊版重整後會回到手動局，原入口被「冰鎬探路」取代。手動局現在可在探路鍵上方選「自動攀登」。沿用當局進度與投入，計為第 1 局。預設 20 局、1×，可選 2× 或 3×，途中按停止鍵正上方可切速。重整後仍需手動選擇是否連玩。

CMS main 與遊戲中心使用的 littlebow11549/mootech 同步同一活動。已檢查直式觸控模擬、五種語言、重整與接手、探路、停止、風雪和結算。實機與玩家驗收待確認。

## ENV-36-QA　巨鯊狂襲｜20 區環島航線與彩虹帆船節終點

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。依本次範圍收在 20 區。第 18 區赤岩峽谷、第 19 區仙人掌鐵橋，再接原第 30 區彩虹帆船節為最後一站，一圈 15 公里。[追逐終點](event/20261229_shark_attack/replay.html?lang=zh&at=regatta) · [獎金終點](event/20261229_shark_attack/replay.html?lang=zh&mode=bonus&at=regatta)。已驗本機遊戲、場景幾何、航道、雙模式 21 個回放節點、五語、載入與建置。基準為 CMS c867a23、遊戲中心鏡像 053af7c。依既有雙站流程發布，保留同時進行的其他活動修改。實機與玩家確認待驗。

## SL09 · 巔峰極限自動連玩 20 局

[活動](event/20261230_summit_limit/index.html?lang=zh) · [工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md#sl09--自動模式連玩-20-局) · [20 局測試](event/20261230_summit_limit/qa/auto.py)。開局前選「自動」，預設 20 局，第 3 層收取。每局沿用原有選格和事件判定。停止後交回手動，局間不再續開。只保留原本存檔，重整不再開新局。

本機 Chromium 觸控模擬以第 1 層收取，完整連玩 20 局，收取 1,680、餘額 9,680，無第 21 局。已驗證五語、三配色、單局、餘額不足、局間停止、暴風雪期間手動接手和雪崩。發布從 CMS main 同步至遊戲中心使用的 11549 主線。實體手機和玩家驗收待確認。

## ENV-35-QA　巨鯊狂襲｜第 15 至 17 區的運河、山城與沙漠河岸

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。上一版 sr34 已在 CMS f7c7547 及遊戲中心 ab657a4 驗證，這版 sr35 補上風車海岸、藍頂山城及金字塔沙海，17 區主景已作本機鏡頭與航線檢查。選單維持直式，手機進入遊玩才隨裝置旋轉。後續第 18 至 20 區接赤岩、鐵橋和海神遺跡，實體手機與玩家視覺驗收待辦。

## SL08 · 巔峰極限工具列

[活動](event/20261230_summit_limit/index.html?lang=zh) · [工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md#sl08--頂部按鈕一致性) · [遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant)。依玩家截圖，紀錄、說明、音量採共用亮藍方框與同套白色圖示，靜音只換聲波與叉號。三鍵同尺寸、間距、滑入、按壓及焦點。調整僅限本活動，保留 SL07 的 11549 入口和 SL06 備份。

Chromium 模擬 320、390 與 1440，WebKit 模擬手機，確認開關與重整、歷史及規則視窗。五語音效及 CMS 各入口驗證通過。發布依 main → 11549 同步，待實體手機及玩家確認。

## ENV-34-QA　巨鯊狂襲｜第 12 至 14 區的水岸、帆船與石窟

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。延續 ENV-33（CMS 2df6ed4、遊戲中心 7d89f81），新增燈籠水巷、竹帆漁港與雙龍石窟。主景建模至 14／30，雙模式沿用定版角色。遊玩與圖鑑共用資源。後續處理第 15～17 區及接段，實機幀率與使用者驗收待確認。

## ENV-33-QA　巨鯊狂襲｜千瀑谷、潮汐鳥居、櫻花浮塔及兩模式撞擊

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。沿用已發布的直式選單。依既定分批發布授權追加 09 至 11 實體模型及兩模式火光、煙和衝擊波。首區按需載入、11 區航道、兩種 Worker 路徑、遊戲流程和 30 區計時通過。接續 12 至 14，實機及玩家美術確認待驗。

## MENU-32-QA　巨鯊狂襲｜舊版直式主選單與手機遊玩轉向

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。主選單固定直式，選定遊戲並載入完畢後，僅手機能隨方向轉橫式。返回立即恢復直式。4cbb804 原封面、原主視覺與玩法不變，6b02908 草圖已撤回。兩模式返回、延後載入、五語與建置已測。3D 精修 09 至 30 和撞擊另批處理。

## ENV-30　巨鯊狂襲｜固定主視覺、清晰地名、極光鯨灣與松林峽灣

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。選單固定一張 IMG012、語系字標保留。修正地區深藍字與尺寸，移動情緒顯示。追逐、獎金和圖鑑精修至第 08 區。地名 600 組、主場景 8 區、五語開場與建置已測。09 至 30、過渡岸線、快艇爆炸、實機及玩家確認待續。

## ENV-29　巨鯊狂襲｜暴風海峽、星夜群島與冰川之門

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。第二批 sr29 對應設計圖 IMG020 至 022。前 6 區可實景試玩，保留 art=0 回退。上批 44454f3、備份 e1c9891 已在兩個正式入口以瀏覽器實測。後續精修 07 至 30、沿途銜接與行動端效能。

## ENV-28　巨鯊狂襲｜第一批實景精修，陽光島、珊瑚灣與火山區

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [即時取景](event/20261229_shark_attack/lookbook.html?view=3d&lang=zh#sun)。依玩家「目前做好的能上先上」分批正式發布。④③⑥ 在 event/shark-ports-loading 首批替換前三區的 3D 地標，保留鯊 B、橘艇和玩法。主選單、追逐、獎金、重播和圖鑑共用。其餘 27 區延續可玩版本，持續精修。建置與瀏覽器模擬已測，待實機、整圈和玩家驗收。

## 2026-12-30｜v3 移除三個 skin；v2 移除 Fashion Blue、分類與換主題動態

- 需求：「v3這3個skin移除」（Obsidian Copper、Jade Jackpot、Sage Atelier）、「v2移除這個」（Fashion Blue）、「v2你切換的時候要有動態。不要直接切換。很沒sense」。
- 設計調用紀錄：採用 skill-library `ui-craft` 動效原則（位移／縮放、單一緩動、尊重減少動態）；不用 character-motion（非角色）。①設計系統＋③互動動效，中央代辦，未另派代理。
- v3 剩 7 套：Pearl Signature、Emerald Nocturne、Arctic Cyan、Midnight Gold、Crimson Noir、Sapphire Royale、Cosmic Amethyst。存過已移除 skin 的人：淺色回 `white`，深色回 `blue`（head 腳本與 `restoreSkin` 都處理）。`jade-jackpot.css` 刪除。
- v2 剩 5 套：Emerald、Aurora、Noir Gold、Rose Graphite、Cosmic Pink；存過 Fashion Blue 或後台只公開它的人回 Emerald／完整清單。
- v2 首頁分類切換：卡片依序離場、新卡接著進場，位移用 `translate`（用 `transform` 會被 `scale` 一起縮，兩頁會重疊）；分類標籤底框滑到新分類。減少動態時改為淡入淡出。取代 `dd64148` 的整塊滑動。
- v2 換主題（桌機＋手機版）：`shared/skin-switch/skin-switch.js`，新配色由點擊處圓形展開；不支援 View Transitions 的瀏覽器直接切換。
- 驗證（桌面 Chromium 模擬）：v3 7 套＋3 個舊 id、換頁、手機版、後台；v2 1440／390 自動輪播、往前往後、快速連點、捲動後切換、減少動態、舊設定；無 404、console 無錯。
- 未驗證：實體手機、Safari／Firefox。v2 手機版首頁沒有這個分類輪播，未加。
- 前一版 `abff4e6`：Deploy 1236 success。

## SL05、SL06　巔峰極限｜左右吹偏、雪崩退層、隨機說明、日照飛鳥

- 程式 f0583ffe。[單一活動](event/20261230_summit_limit/index.html?lang=zh) 由 [v4 Events](v4/site/events.html) 等九個活動頁與 [遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) 載入。保留 54675a3e 移除總控台試玩卡的決定。本次沒有異動商城外觀或原上架圖。
- 中央交總監指派③處理攀登判定與山景，②④⑤協作，⑥分開複驗，Codex 依序承辦。[工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) · [驗收](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md) · [機率與重現方式](event/20261230_summit_limit/README.md)。
- 有效選格單抽。中間三格左、右各占一半，兩端往內，碎冰以最後落點為準。雪崩從已站穩高度退一層，寶石和倍率同退，營地不再降。保留冰牆和探路。說明五語標註，紀錄列出實際移動。新增日光、移雲、振翅、陣風和營地炊煙，提示改置中。
- 本機 3,500 個抽取組合、420 組移動結算，另以瀏覽器原生亂數抽樣 210,000 次及模擬三難度共 15,000 局。觸控、鍵盤、自動、重整、舊檔、靜音、減少動態、Chromium 與 WebKit 26.5 按壓回彈、雙站入口、154 份選單、素材檢查與 npm run build 通過。正式站待推送後複驗。未驗實機及母語人工聽審，使用試玩幣。新活動等玩家明確 OK 再整包備份。

## 2026-12-30｜v4 新增外觀「極光青」

- 需求：「新增一種skin」（未指定版本與顏色；中央代定為 v4、青色系）。
- 設計調用紀錄：技能庫查 cms_system 查表；採用 ui-craft（既有 token、對比）；不用生圖。①，中央代辦。選青色的原因：黃、珊瑚橘先前被退，紅會和 LIVE／輸混淆，且要和藍、紫、綠、玫瑰紅分得開。
- `aurora`：主色 #0A7F8C 配白字 4.74，亮青 #2CE5E8 用在圖示、線條、強調字；「贏」改萊姆 #A6DD55。選單排第 5，預設仍是深海藍。同步 tokens、site.js、i18n.js、studio、各頁 head 名單、設計系統第 5 節、總控台文案。
- 驗證（桌面 Chromium 模擬）：7 頁 × 390／1440 主色上白字皆 4.74；另看過損益、熱門；下拉切換、重整保留、設計後台、舊外觀不受影響。未驗證：實體手機。

## 2026-12-30｜總控台移除巔峰極限、巨鯊狂襲試玩卡

- 需求：使用者附總控台 v4 卡片內兩張試玩卡截圖「移除」。技能庫：小修，無新設計。②，中央代辦。
- `index.html` 移除兩張 `.hub-trial` 卡與只供它們使用的語系腳本，`assets/style.css` 移除對應樣式。活動本身、v4 活動頁與側欄入口都保留。
- `scripts/verify-summit-entry.py`、`verify-shark-hub.py` 原本從總控台卡片進入，改由 v4 活動頁進入。本環境沒有 Python Playwright，兩支只做語法檢查，未實跑。
- 驗證（桌面 Chromium 模擬）：總控台 1440／390 無錯誤、無橫向溢出；v4 活動頁 en／ko 點進兩個遊戲都能開啟。未驗證：實體手機。

## HUD-26　巨鯊狂襲｜獎金模式倍率區的魚群與氣泡

[遊戲](v4/site/shark-rush.html) · [工單與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。承接 LOAD-25，③④⑥ 依使用者截圖在 event/shark-ports-loading 新增兩側小魚群、尾鰭動作及上升泡泡，沿用遊戲時鐘。出航、航行及停留結算都顯示。橫式與減少動態保留原畫面。未改遊戲規則和 3D 角色。WebGL 瀏覽器截圖、五例介面備援測試通過。尚待實機和玩家確認，三十區場景另外製作。

## 2026-12-30｜v2 首頁分類輪播整頁切換；v3 側欄新活動 NEW 標籤

- 需求：「v2 進度條到了的時候要有整頁切換的動態」；「v3 新活動要有跟v4一樣的new」。
- 設計調用紀錄：技能庫查 cms_system 查表；採用 ui-craft 的 craft-polish-motion（轉場、減少動態）；不用生圖。③①，中央代辦。
- v2 `initMiniGamesGrid`：進度條跑滿時舊頁整頁左移、新頁由右推入（720ms）；點分頁依前後方向滑動；快速連點直接換到最後一頁；下一頁封面提前 3 秒載入；減少動態時直接切換。
- v3 `markNewEvents`：側欄活動加 NEW（Summit Limit、喵來神掌、狗狗波特、聖誕星願；巨鯊狂襲列在名單但 v3 尚無該頁）。名單與 v4 `badge: 'new'` 對應，兩邊要一起改。桌機收合側欄時縮成圓點。底色取各外觀主色壓深，白字。
- 驗證（桌面 Chromium 模擬）：v2 1440／390 自動切換、前後點擊、連點、箭頭、減少動態；v3 十套外觀白字對比 ≥4.64，英韓泰 × 1440／320，收合側欄、手機抽屜。未驗證：實體手機、Safari。
- 前一版 `38fe8a2` 已部署（Deploy 1233），3 個檔案一致。

## 2026-12-30｜v4 分類列移除放大／果凍效果

- 需求：「v4不要果凍效果好了」。技能庫：小修，無新設計。③，中央代辦。
- v4 首頁分類列移除 `CmsDock`、腳本引用與預留內距，滑入只剩邊框變化；2.5 顆、均寬、撐滿、箭頭不變。`shared/dock` 由 v1.5 廠商卡繼續使用。
- 驗證（桌面 Chromium 模擬）：1920／1440／1280 滑入不變形，390／360 點按，五種寬度點擊都會進頁，橫幅與分類列間距正常。未驗證：實體手機。

## 2026-12-30｜Dock 效果收斂彈性；v1.5 首頁優惠輪播改 10 張

- 需求：「現在的又太過了」「放大可以保留 但不需要那麼彈」；v1.5 首頁優惠輪播截圖「調整成１０個左又」。技能庫：小修，無新設計。③①，中央代辦。
- `shared/dock/dock.js`：放大幅度不變（v4 1.28、v1.5 1.14），只剩一次約 4% 的過頭，壓扁拉長、按下與圖示晃動都減弱。
- v1.5 `PROMO_HOME_CARDS` 20 → 10；圓點改依捲動比例對應，寬螢幕點最後一顆也會亮到。卡片內容仍是示意「PROMOTION」。
- 驗證（桌面 Chromium 模擬）：Dock v4 1920／1280／390／360、v1.5 首頁 1980；優惠輪播 2000／1440／390 逐顆圓點。未驗證：實體手機、v1.5 手機觸控的 Dock。

## 2026-12-30｜Dock 效果加強彈性與放大縮小

- 需求：「果凍效果不夠彈還要有放大縮小的感覺」。技能庫：沿用同一元件，調動效參數，無新設計。③互動動效，中央代辦。
- `shared/dock/dock.js`：彈簧放鬆，進入時衝過頭再縮回、彈一兩下定住；速度帶動壓扁／拉長；按下縮小、放開彈起；圖示與 logo 慢半拍晃動。v4 分類列與 v1.5 首頁、分類頁廠商卡一起生效。v1.5 首頁兩排標題與卡片間距加 12px，留給彈高的空間。
- 驗證（桌面 Chromium 模擬）：v4 1920／1440／1280／390／360，v1.5 首頁 1980；間距不變、不裁切、離開後復原、減少動態不播、62fps。未驗證：實體手機、Safari。
- 前一版 `7615cf9` 已部署（Deploy 1203），13 個檔案一致。

## SL04.3 · 巔峰極限｜低幀率點擊回彈

基準 b315dfe，保留上游 be19b05，實作 b78d336。中央依原要求交③動效、②介面及⑥重驗，Codex 分階段承辦。[工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) · [核對](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md) · [活動](event/20261230_summit_limit/index.html?lang=zh)。

- 前版 [Pages](https://github.com/mootech-asia/cms_system/actions/runs/52688639390) 及素材驗證成功。線上 39 份遊戲檔案相符。v4 及其他八個入口可領 120 枚。遊戲中心以空白狀態開首頁，390、1440 寬均首張並可玩。實機與玩家終審待驗。
- 同一套 WebKit 26.5 模擬視窗曾跳過 420 毫秒動畫。GEN001 依實際更新逐次呈現下壓和彈高，再追上時間，GEN003 僅預備當排。正常時長、事件機率、混音、碎冰和結算未改。[qa/rebound.py](event/20261230_summit_limit/qa/rebound.py) 在 Chromium 加 500 毫秒延遲、WebKit 原生時序、三層試玩及兩種天氣均通過。版本 sl043 只改動所需模組與樣式，原圖、音檔和字型沿用。
- 以本次 main 的 Pages 及兩站公開路徑重驗為準。這是開發中的新活動，待玩家回覆 OK 再按規定備份。未做實體手機與母語口音驗證。

## LOAD-25　巨鯊狂襲｜首次載入白色底板

[CMS](v4/site/shark-rush.html) · [工單及重現](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。b315dfe 基準。共用文件樣式套到進度外層。②③⑥ 依既有分工，在 event/shark-ports-loading 將開場與獎金載入層獨立，沿用圖片解碼及重試策略。五語 Chromium 載入失敗重試、直橫版及桌面通過。待實體手機複驗。場景另單追蹤。

## SL04 · 巔峰極限｜冰塊回彈、機率天氣展演與登山音效

延續 SL03.2（2948f6f），實作 3e19a52，合併上游至 989ba60。中央交總監指派③互動與動畫、②版面、④美術、⑤多語與音效、⑥回歸。Codex 依 [工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) 分段承辦。[遊玩](event/20261230_summit_limit/index.html?lang=zh) · [v4 Events](v4/site/events.html) · [遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) · [驗證範圍](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md)

- 每次有效攀登抽一次。雪崩 8–20%，暴風雪 12–24%，各逐層增加 2 個百分點，不重疊，不改碎冰位置、通過率、金幣及倍率。說明可查七層機率，攀登紀錄可查事件。設定集中在 mountainEvents。共用 H5 已升至 sl04，兩站入口及卡圖不用重複替換。
- 冰面下壓、回彈、復位。GEN009／010 以獨立 2D 繪製處理翻滾冰石、粉雪及橫向風帶，有主執行緒備援。SFX002 採 SRC022 的 15 秒母帶，選格、成功落腳、登頂、破裂及兩種天氣各自對時。重建 SRC019 後需再執行 SRC022/mix.py。沿用既有五語嚮導。
- 本機 Chromium 模擬通過手勢、七層氣候、觸發範圍、靜音與背景、備援、三難度、七次連續事件、攻頂、失敗、兩站入口與離線版。未用實體手機，未作母語口音覆核或玩家終審。發布以 main 的 Pages 及雙站公開路徑實測為準。新活動依 CLAUDE.md 第 6 條，待玩家明說 OK 再整包備份。

## REPLAY-24　巨鯊狂襲｜環島回放及本機錄影

[完整追逐](event/20261229_shark_attack/replay.html?pace=full) · [快速巡覽](event/20261229_shark_attack/replay.html) · [獎金回放](event/20261229_shark_attack/replay.html?mode=bonus) · [工單](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。接 1968e64。輸入和階段切點在 V2 遊戲場景重放。跳至任何區域前 1.4 秒，含第 30 區回到起點。本機可用錄影的瀏覽器能匯出無聲影片。未交付預先編碼影片，真機測速與錄影驗收仍待執行。

## PERF-23　巨鯊狂襲｜共用海面貼圖及 ACT-21 預覽

延續 166a75b。海面和材質提前運算並重用，程序貼圖與既有輸出一致。[CMS 入口](v4/site/shark-rush.html) 使用原定版。另在 [預覽](event/20261229_shark_attack/play.html?art=1&standalone=1) 及 [動作圖鑑](event/20261229_shark_attack/lookbook.html?view=3d#move-side) 以既有 V2 模型呈現 12 招、8 補給、6 事件。見 [測試範圍](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。待測實機首屏時序、著色與裝置效能。

## PERF-22　巨鯊狂襲｜開場解碼與海島傳輸

[正式入口](v4/site/shark-rush.html) · [30 區入口](event/20261229_shark_attack/play.html?art=1&standalone=1) · [工單及驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。現有玩法和 3D 預覽共用首屏圖片進度。按目前語系載入 10 張，art=1 增加 30 張地區章，缺圖可重試。同頁共用 GLB 位元組，解碼後逐一建場，3D005 無損還原 3D003。取消切換模式最低停留和正常 3D 同時播放備援影片。保留原檔與獨立圖鑑。真機耗時待驗收。

## SL03.2 · 巔峰極限｜滑入時冰稜發光與微放大

接 SL03.1，實作 a5ee5d0，基準 0f3a390，已保留上游 ENV-20。中央交總監指派③冰格互動、②固定命中區、⑥獨立回歸，Codex 分段承辦。[工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) · [驗證與範圍](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md) · [滑入測試](event/20261230_summit_limit/qa/glide.py)。

- 使用同一個可操作冰塊的滑入事件。只放大內層圖面及雪花，金白邊沿冰稜亮起，星芒單次閃動。靜音可見，減少動態保留靜態亮邊。滑過不會選格。未改遊戲中心、聲音、倍率或結算。
- [v4 Events](v4/site/events.html)、[遊戲中心](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) 共用 [H5](event/20261230_summit_limit/index.html?lang=zh)。入口只更新 CSS 與遊戲模組版本 sl032。小心不要將音訊模組拆成兩個版本，否則重複掛載手勢。已在本機 Chromium 以桌機、觸控模擬及減少動態驗證，五語、三套配色與離線玩法通過。實際公開狀態以本次 main 的 Pages 結論及兩站重驗為準。實機、玩家美術終審及首次完整備份待確認，沿用新活動的 OK 條件。

## ENV-20　巨鯊狂襲｜三十區地景與水面

[全程巡覽](event/20261229_shark_attack/lookbook.html?view=lap) · [設計圖對照](event/20261229_shark_attack/lookbook.html?view=3d#sun) · [雙模式](event/20261229_shark_attack/play.html?art=1&standalone=1) · [設計與收件](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。依 SR-19、ART-18 和既有 3D003。各區主地標、對岸、遠山、局部動態與 16 類材質。高畫質使用岸景的低解析度反射，負載上升時可降級。雙視角 6,002 次幾何取樣及鏡面狀態檢查見 qa/archipelago/coasts.mjs。預設入口仍保留原版。未宣稱手機幀率、美術定版或遊戲實錄。

## SL03・巔峰極限｜七層風雪和冰格滑入聲

玩家新增「爬得越高。風雪要越大」「滑入冰塊時要有音效」。接 SL02.2，上游 9ab68de。實作與測試 753f763。中央交總監指定③海拔風雪及滑入手勢分支，④雪絲與飛粉、②直式和桌機兩側、⑤風聲避讓、⑥獨立跨尺寸操作，由 Codex 分段承辦。詳見 [工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md)、[驗收](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md) 和 [執行方式](event/20261230_summit_limit/README.md)。

- [遊戲中心直達](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant) 在 games 的 e7975945 及合併 c9712906 [部署成功](https://github.com/littlebow11549/games/actions/runs/52676248351)。玩家回報看不到時首頁仍為舊版。正式首頁 04:11 UTC 已能以首張遊戲卡進入繁中，手機和電腦各驗收到 120 枚。CMS 與遊戲中心共用同一遊戲，風雪更新僅由 CMS main 發布。
- [GEN008](event/20261230_summit_limit/assets/js/weather.js) 依已站穩層數連續增加雪量與側風。錄得遠景 71→353 粒，旗速 1→5.9 倍，山風音量遇嚮導自動降低。說明可暫停，背景、彈窗、離屏、減少動態均停止重畫。滑入聲取 SFX002，手指橫滑經過 5 格不落子。 [天氣](event/20261230_summit_limit/qa/weather.py)、[手勢](event/20261230_summit_limit/qa/glide.py)、攀登、碎冰、五語配音與一般流程由 Chromium 模擬。遊戲設定和圖集未改。
- 公開版本以此提交的 Pages 結論與正式站操作為準。未接金流，未驗實體手機、母語口音及玩家最終美術。新活動待玩家明說 OK 才依規則備份，勿備份私人聲線或金鑰。

## SR-19　巨鯊狂襲｜圖鑑對照與環島巡覽

[圖鑑對照](event/20261229_shark_attack/lookbook.html?view=3d#sun) · [一圈](event/20261229_shark_attack/lookbook.html?view=lap) · [雙模式預覽](event/20261229_shark_attack/play.html?art=1&standalone=1) · [工單](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。沿用 ART-18 和 Kevin V2 模型。選單加入連續追逐、換景與表情，進區時顯示五語羅盤地名，衝刺配放射網點速度線，開獎金局前僅露背鰭。圖鑑的動態對照使用遊戲模型與程式，不連帳戶。預設正式入口保留既有 UI。30 區、道具與動作的進一步精修、WebGL 瀏覽器與實機錄影待收。

## ART-18　巨鯊狂襲｜環島美術預覽

[圖鑑](event/20261229_shark_attack/lookbook.html) · [工作單](event/20261229_shark_attack/docs/DESIGN_TASKS.md) · [來源與動作取樣](event/20261229_shark_attack/source/images/lookbook/plates.json)。接 UI-17.1。30 區、8 種補給、12 招、6 種事件和 6 組演出。可用網址片段直接選圖，包含 #sun、#move-tail、#boost、#menu-run、#landfall、#fin-only。離線程式取樣保留 V2 鯊 B 與快艇比例，角色圖不納入先前造型不符的版本。只新增預覽路徑，不將原畫當場景。五語切換、開啟原尺寸、循環翻頁與圖檔對應以 V8 模擬驗證。遊戲內重製、瀏覽器錄影、手機與使用者驗收另追。

## SL02 · 巔峰極限｜直式 2D 攀冰、嚮導配音、CMS 與遊戲中心

使用者指定直接更新。接 SL01，入口及直式遊戲 5ad9124，完整攀冰、圓體與配音、移除分享鍵及退修 db28e6e。合併 UI-16、UI-17.1，保留巨鯊導覽及兩個試玩鍵。中央交總監指派③持鎬動畫與碎冰、④全身原畫和雙站主圖、②手機與 CMS、①字型、⑤五語與單一成年嚮導、⑥獨立實玩驗收，Codex 分段承辦。詳細見 [SL02 工單](event/20261230_summit_limit/docs/DESIGN_TASKS.md) 和 [逐項驗收](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md)。

- [v4 Events](v4/site/events.html) 第一張及[總覽](index.html)可開啟[直式巔峰極限](v4/site/summit-limit.html)。遊戲中心使用 [AR-SL02](https://littlebow11549.github.io/games/?game=summit-limit&lang=zh-Hant)，由 games 預設分支獨立發版，指向這裡的 [共用遊戲](event/20261230_summit_limit/index.html?lang=zh)。更動維持雙站共用一套玩法。只用試玩金幣。
- 轉身試稿 R1 第六格頭身方向有誤，整張已排除。替代的 [SRC021](event/20261230_summit_limit/source/images/summit_limit_SRC021_climbing/README.md) 使用 6 格轉身、12 個原生攀登姿勢加 12 格對位補間。揮鎬、承重和向上位移依序配合。依玩家「傳錯了」撤回速度線，無遊戲內分享鍵。碎冰 25 個原生格加 11 格補間，裂痕、碎片、翻落和音效同步。
- CMS 版面與預設可點入口為使用者指定範圍。v4 繁中、英文、韓文、泰文，v1.5、v2/v3 桌機及手機、封存 01–03 共九個站點都已在本機 Chromium 模擬驗過進入、選冰與領取。六個 Studio 頁清單、154 個選單、素材、建置和遊戲流程獨立驗證。重測用 [CMS 腳本](scripts/verify-summit-entry.py) 及 [遊戲測試](event/20261230_summit_limit/README.md)。預設英文，Ctrl+Alt+L 繁中預覽。遊戲另有日文，遊戲中心繁英日的語系和標題一一對應。
- 發布走 origin/main 的 Pages，先核對 CMS 正式入口再發布遊戲中心。部署狀態以對應的 Actions 及線上操作結果為準。待實體手機、語音母語覆核及玩家最終美術認可。依 CLAUDE.md 第 6 條，這是新活動，玩家明說 OK 後再備份到 littlebow11549/mootech。禁止同步個人聲線資源或任何帳密。

## SL01　巔峰極限｜全 2D 獨立活動試玩

基準 44e3848，程式與素材 7aac870。中央交總監指派③攀登互動主責，①②④⑤協作，⑥另行複核，由 Codex 在同一對話分階段承辦。[試玩](event/20261230_summit_limit/index.html?lang=zh) 可由[預覽總覽](index.html?review=1)進入，未切換正式預設。五選一、逐層選路、一次探路、三難度、手動或自動收取。前端試玩金幣，不可用於交易。

見[設計調用紀錄](event/20261230_summit_limit/docs/DESIGN_TASKS.md)、[驗收與未驗項](event/20261230_summit_limit/docs/DELIVERY_CHECKLIST.md)。已測手機觸控模擬與桌機，未測真機。僅本機提交與私人預覽。待使用者檢視玩法和美術後再安排正式上架素材、產品介接及備份。

## UI-17.1　巨鯊讀取圖

接 UI-16 326c391，分支 event/shark-rush-archipelago。先建立追逐遊戲畫框並使用 [追逐圖](event/20261229_shark_attack/assets/images/shark_attack_IMG014_chase-loading.jpg)，兩種模式待圖片解碼與繪製後計算顯示時間。最短顯示 1.2 秒，缺圖或逾時不阻塞遊戲。V8 模擬 30 組讀圖時間、33 個跨模式斷言和五語畫面。測試見 [loading-check](event/20261229_shark_attack/qa/archipelago/loading-check.mjs)。Pages 部署與備份依本次提交的 Actions 記錄，仍待瀏覽器與真機。後續 30 張場景圖與立體重製另見 [工作單](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。

## UI-16　巨鯊狂襲｜遠航與遊戲中心同步

2026-12-30　基準 44e3848。遵循原有發布及備份流程，工作分支 `event/shark-rush-archipelago`。bd86334 工單、8714a28 雙讀取圖、13ead8e 遊玩機制及多語、c8f0892 3D 港景、3d3e46a 遊戲中心及日語、cd28529 讀取重試與測試。交付以本次提交及其 GitHub Actions 為準。

[從 CMS 玩](v4/site/shark-rush.html) · [遊戲中心](https://littlebow11549.github.io/games/?game=shark-rush&lang=zh-Hant) · [本體](event/20261229_shark_attack/README.md) · [六項工單、測試證據和待驗](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)

首次只開追逐，首次成功閃躲可解鎖獎金。遊戲中心 AR-SH16 由 games 的既有首頁進入 mootech 備份的同一路徑，需在 CMS 部署、備份及 Deploy games 成功後同步首頁。兩網域分開儲存遊戲金幣。工作機未就緒，已用 V8 模擬，瀏覽器、手機、聲畫和玩家驗收待補。保留 17 段船長原音，新增候選錄音尚未接入。

## UI-15.1　巨鯊狂襲｜CMS 總覽的「試玩」入口

基準 dd79877，UI-15 追加。中央交②版面與③互動由 Codex 修正 CMS 總覽與舊連結，⑥品質用手機視窗從總覽實點重驗。查共用 event-workflow、mobile-viewport 及 evidence-method。依使用者提供的 Meow Fu Master 截圖，沿用 v4 的返回列，無新增美術。

[總覽](index.html) v4「試玩 →」與 [舊目錄](event/20261229_shark_attack/index.html) 改走 [v4 巨鯊狂襲](v4/site/shark-rush.html)，舊 play.html 在最上層開啟時也導向此頁。iframe、review=1、standalone=1 仍可獨立使用。總覽圖示依 v4 語系從活動資產目錄載入。修正前點總覽會直接載入 play.html?lang=en，漏掉整列頁首。

[Chromium 行動觸控驗收](scripts/verify-shark-hub.py) 在 430 × 932 對照喵來神掌按鈕位置與大小，從總覽進入四語版、核對字標、實點返回，再檢查三條舊路徑。實體手機未驗。發布後以同一流程核對公開站及私有備份。

## UI-15　巨鯊狂襲｜v4 回到全部活動

基準 d7831a8，中央指派②版面頁面與③語系互動由 Codex 代辦，⑥品質由中央另行重驗。限 v4 活動導覽、Studio 頁面清單、驗收腳本與交接。依 event-workflow、ui-craft 的 mobile-viewport N16、evidence-method 沿用活動頁返回設計，無新增美術。

[巨鯊狂襲](v4/site/shark-rush.html) 依喵來神掌的頁首與語系顯示「‹ 全部活動」，連回 [活動列表](v4/site/events.html)。v4 首頁、列表、側欄與行動導覽統一進入此頁，Studio 加入活動選項。寬版保留活動封面，窄版直接顯示遊戲。共用腳本及 Studio 入口更新為 shark15。保留獨立遊戲、兩種模式與主選單行為。

驗收以 Chromium 檢查手機直向、橫向及桌機，見 [活動回歸測試](scripts/verify-event-covers.py)。涵蓋中英韓泰活動封面與返回操作、獎金模式轉向及其餘八個活動的封面和畫框。實體手機未驗。隨 main 發布，確認正式站入口及備份。

## UI-14　巨鯊狂襲｜陽光島主選單、怒氣動作與嘴部留白

基準 fd5745f，event/shark-free-chase。依三項主選單回饋修改 [play.html](event/20261229_shark_attack/play.html)。首幀優先顯示陽光島，燈塔、海浪與瀑布隨待機動作播放。寬螢幕以相同機位延伸港灣。約第 6 秒轉入金眼怒氣，前撲後恢復笑臉。維持 1.6 倍取景，字標上緣改從畫面高度 45.2% 開始，連同兩個模式按鈕下移。兩個模式的玩法、積分、音效和賽道皆沿用前版。

選單樣式、設定、控制、首幀與影片使用 sr14，新增 IMG013。可從 [SRC014](event/20261229_shark_attack/source/videos/shark_attack_SRC014_greeting/README.md) 重建。見 [UI-14 驗收紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。隨 main 發布後核對正式站及備份。實體手機效能與使用者觀感待確認。

## UI-13　巨鯊狂襲｜主選單 1.6 倍近景

基準 a8969f2，event/shark-free-chase。[主選單](event/20261229_shark_attack/play.html) 依「主視覺圖放大2x」展示近景，再依「再縮小20%」將寬高各調至原版的 1.6 倍。保留四語字標、操作區、V2 模型及動作。使用原稿提高待機影片與首幀至 1440 × 900。選單樣式、設定與這兩個媒體引用使用 sr13。見 [UI-13 驗收紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。隨 main 發布後同步備份，實體手機與使用者觀感待確認。

## UI-12　巨鯊狂襲｜主選單胖鯊待機

基準 eaf032c，event/shark-free-chase。依「主選單的鯊魚也讓牠動起來。做個可愛一點的待機動畫。水花跟泡泡也要有動態」，[主選單](event/20261229_shark_attack/play.html) 加入 V2 骨架製作的 8 秒無聲循環、首幀和兩側上浮氣泡。維持前一版構圖，無玩法或音訊變更。選單樣式、腳本及設定使用 sr12。原稿見 SRC014，影片加入可選素材分類。瀏覽器直橫畫面、跨模式、背景暫停、減少動態、慢載與失敗情境見 [UI-12 驗收紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。隨 main 發布並同步備份，實體裝置與使用者觀感尚待確認。

## UI-11　巨鯊狂襲｜鯊魚與選單一同下移

基準 3931c5f，event/shark-free-chase。依使用者回饋修正 [play.html](event/20261229_shark_attack/play.html) 首屏。從鯊魚圖層起點到功能列分配上下空間，兩顆角落按鈕不移動。390 × 844 直式下移約 100 px，1280 × 720 橫式約 94 px。僅更新 lobby.css 至 sr11，其餘遊戲模組與素材沿用 UI-10。驗收腳本改以整組為基準。見 [UI-11 量測與驗收](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。接續正式發布，Pages 與備份依本次提交核對。手機實機與使用者觀感待確認。

## UI-10　巨鯊狂襲｜置中主選單、兩種 3D 航行、台灣華語船長

基準 0da3214，event/shark-free-chase，接續「上去正式」。[遊戲入口](event/20261229_shark_attack/play.html) 先選模式，Logo 與入口群組置中。共用 V2 模型和五區環線，獎金使用已公開的倍率和事件狀態驅動 3D，未更改兩套玩法及積分。17 句男船長配音、環境及動作音效共用喇叭鍵。四組 PCM 母帶保留在 source/sounds，私人聲線資料不入庫。錄影獨立交付。見 [UI-10 驗收](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md) 和[本機驗證](event/20261229_shark_attack/README.md)。發布進度以 main 的 Pages 與資產工作為準。瀏覽器驗證與實體手機效能、使用者美術確認分開，後兩項待補。

## UI-09　巨鯊狂襲｜環島全程

接續已發布的 7de8dae。「追逐模式」下方新增「環島預覽」，點「下一區」可逐區比對。相同場景用於實戰。94 處岸景共用幾何，天色、海水和雨幕沿一圈變化。維持獎金和本機計分。見 [UI-09 驗收紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md) 及 [取景表](event/20261229_shark_attack/qa/circuit-r3/shots.csv)。待確認四區設計、手機效能及長測。

## UI-08　正式發布交接

依「上去正式」，中央與⑥驗收由 Codex 執行。技能庫 7b644cb 已查，沿用 event-workflow 與 game-3d-scene-qa。以 457d5c8 合入 27cc078，保留既有 VPN 交接。部署使用 Deploy GitHub Pages，入口為 event/20261229_shark_attack/play.html，維持本機試玩積分。後續四區場景另行記錄。

## UI-08　巨鯊狂襲｜先選模式、陽光島 3D 樣板

event/shark-free-chase，以 64aad8f 為基準，僅本機。CMS 進入 [play.html](event/20261229_shark_attack/play.html) 必先選追逐或獎金。遊玩頁首「主選單」取代 Logo。獎金沿用本機模擬，確認後才續局。追逐使用無原畫投影的陽光島 GLB，保留兩款 V2 主角。見[測試與重建紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。已測 CMS 入口、重新整理、暫停返回、三段動畫、20 個倍率畫面與環線接合。尚待實機效能、獨立驗收及使用者看圖，未推正式。

## UI-07　巨鯊狂襲｜環島與表情審圖

event/shark-free-chase，基準 a576153，僅本機未發布。依「給我照設計圖做」「你可以做一個圈圈循環」在[自由追逐](event/20261229_shark_attack/free.html)接出發港及環線樣板。五段合計 3.75 km，第三次閃躲進兇狠模式。場景採指定追逐鏡位的分層投影，其他海域仍是路線草稿。依使用者上傳的 game-3d-scene-qa 查驗，[驗收報告](event/20261229_shark_attack/qa/bay-r2/report.md)待補。先查 K02 岸邊與 K08 塔頂，再測手機和長時間運行。參考[交付紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。

## UI-06　巨鯊狂襲自由追逐 · 畫面審核

event/shark-free-chase 基準 8071e32，未發布。依「你原來的ＵＩ介面很ok。我要的是你把3D做精緻一點」「至於新加的功能。先做畫面預覽圖」，預覽沿用藍色玻璃介面。從 [經典模式](event/20261229_shark_attack/play.html) 進 [自由追逐](event/20261229_shark_attack/free.html)，模型採 games ea3072d 的原比例胖鯊、快艇及原骨架，未重新生成。首輪僅提交畫面供審核。請見 [測試與限制](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。尚待實體手機檢查與美術確認。

## VPN 簡約版｜W 頁籤圖示

總監指派②版面頁面／VPN 簡約版，中央代辦。技能庫已查，依 ui-craft 的實際尺寸驗收方式，沿用指定的黑底青綠 W。以 32×32 PNG 內嵌於 `prototypes/power-switch-simple/index.html` 與 `prototypes/downloads/vpn-page.zip` 的 HTML，深淺色共用，離線不依賴外部圖檔。

已檢視 16、32 像素，解析兩份 HTML 比對圖檔一致，移除新增的 link 後與原版逐位元相同。ZIP 其餘檔案比對和 CRC 通過。隨 main 發布，部署以本次 Pages 工作結果為準，實體裝置未驗。

## UI-05　活動封面語系和巨鯊橫直切換

V4 [活動總覽](v4/site/events.html)、首頁及活動詳情採底圖和獨立 Logo，英、韓、泰隨選單切換，繁中沿用 Ctrl+Alt+L 預覽。CMS 首頁試玩捷徑沿用本機語系。九款活動預設直式。[巨鯊試玩](event/20261229_shark_attack/play.html) 右上角積分和教學之間的旋轉鍵只切換遊玩版面，直握手機切橫式會旋轉遊戲和彈窗，橫握時自動對齊。重載恢復直式，局內存檔沿用原規則。遊戲內文仍為繁中，僅模擬積分。分支 event/localized-covers，隨 main 發布，部署與實機確認分開記錄。

Chromium 模擬測試。scripts/verify-event-covers.py 驗證 9 款 × 4 語系各自載入不同 Logo、首頁進入韓文巨鯊、8 個詳情頁直式容器與韓泰切換。scripts/verify-shark-rush.py 覆蓋 20 幕、8 組尺寸，在 390×844 和 1440×900 追逐中切換並比對積分、即時和目標倍率，重載後回到直式。另測 390×844 轉 844×390 及 CMS 首頁入口。npm run build、活動和全站素材檢查通過。尚未在實體裝置驗收。

## 巨鯊狂襲 ｜ UI-04 CMS 可點擊試玩入口

依「我要在cms_system裡可以點開來」，CMS 首頁 V4 區塊、V4 首頁活動列、活動總覽第一張與活動導覽接到 [巨鯊狂襲試玩](event/20261229_shark_attack/play.html)。IMG007 沿用 SRC001、SRC002。活動根目錄自動進入試玩，原稿移至 [flow.html](event/20261229_shark_attack/flow.html)。試玩以繁中提供，獨立模擬積分，不收費、不動 CMS 帳戶。

Chromium 模擬 320、390、1440 寬，從首頁及 V4 活動卡實際點入並確認開始按鈕。390 首頁、1440 活動總覽以實際計時出航並兌現，檢查活動清單共 9 項、圖卡載入、活動根路徑和流程圖 20 幕。npm run build、兩份素材檢查通過。未測實體裝置。 以 Deploy GitHub Pages 與實際網站重測記錄為準。3D 模型及正式服務不在本期。

## 巨鯊狂襲 ｜ UI-03 水下倍率區

依「這裡做成水下」「你直接做在cms_system的event裡」「我從那邊試玩」，在 [活動試玩頁](event/20261229_shark_attack/play.html) 與直式流程圖加入 IMG006。桌機橫式、操作列與遊戲規則維持原樣。補登本活動兩張建模交接預覽，未更動其圖檔。

從活動目錄的 play.html 測試 20 幕，Chromium 390×844、1440×900 完整走查，另 6 種尺寸檢查基本操作。比對 320、390、430 寬度的倍率可讀性、390 巨口及結算與 B02 流程稿。npm run build、活動和全站素材檢查通過。未測實體機。 工作分支 event/20261229_shark_attack，未部署正式站。待使用者試玩。

## 巨鯊狂襲 ｜ UI-02 互動介面

[試玩](event/20261229_shark_attack/play.html) · 分支 event/20261229_shark_attack，基準 f649c13。依「驗證機制先移除」移除 B16、種子、重算與相關入口，B17 航程紀錄與 B19 結果詳情保留。同步更新流程圖。手動、自動、深淵三分支、逾時、試玩、斷線、重載與積分不足皆可操作。測試用本機積分與定版靜態圖，未接正式服務、音效與 Kevin 模型。玩法待討論，隨機局目前最高 3.95×，更高目標僅供指定情境測試。

互動版與單檔 HTTP 預覽版各通過 scripts/verify-shark-rush.py 的 20 幕測試。Chromium 模擬 390×844、1440×900 完整路徑，320×640、360×800、768×1024、844×390、600×400、1024×768 基本操作。逐一檢查流程圖 20 個節點與連結。未測實體裝置。npm run build 與活動素材檢查通過。全站 tools/assets.py check 仍報既有兩張三視圖文件未登錄，位於 docs/art-requests/previews/shark-rush-*.png，本次未修改。 只在工作分支。待使用者確認玩法與模型交接。

## 巨鯊狂襲 ｜ SR-01 + SR-02 合併交接

- 使用者確認兩項合做。[Kevin 合併製作單](docs/art-requests/shark-rush-3d.md) 取代原單一胖鯊需求。第一輪各模型一張三視合圖，附側拍與船頭追逐。第二輪回交兩個獨立 GLB、工程和同框預演。尺寸和面數為建議值。
- 已核對兩張三視圖、三張定版參考與交接文本，尚未外發或收件。既有場景測試模型保留供定位，遊戲端接手水面、飛沫、航跡、鏡頭與接入。

## 巨鯊狂襲 ｜ SR-01 胖鯊三視圖

- 使用者安排 Kevin 製作角色，先出三視圖。[交接單與正側背參考](docs/art-requests/shark-rush-3d.md) 已備妥，尚未外發或收件。圖為概念參考，尾鰭縱向尺寸依側面。
- 基準 `shark-rush-ui-v1.0`。第一輪核對同一模型三個投影的比例和笑臉，後續由遊戲端處理快艇、海面、鏡頭及角色位移。CH01 測試中的程序鯊魚為暫用，不進正式素材清單。

## 2026-12-29｜巨鯊狂襲 · 笑鯊版 UI v1.0 定稿

- 使用者確認「訂版吧」。本機標籤 `shark-rush-ui-v1.0` 對應 [定稿紀錄](event/20261229_shark_attack/docs/DELIVERY_CHECKLIST.md)。已核對 20 張手機稿、1 張桌機稿、字標及離線版與交付檔一致。畫面維持 `6c79ba3`。

- 分支 `event/20261229_shark_attack`，基準 `916c58b`。[互動稿](event/20261229_shark_attack/flow.html) · [素材規格](event/20261229_shark_attack/docs/GPT_ASSET_BRIEF.md)。
- 使用者確認新版字標。21 幕採藍色玻璃按鈕、白字倍率、立體胖鯊，B06 新增專屬救援遊艇。舊盾徽與舊標語停用。
- Chromium 三種寬度、離線版三分支、862 項活動素材及 135 組原稿、1760 項根素材與建置通過。靜態分鏡已定稿，尚未實作即時 3D 或接入正式服務。

## 2026-12-29｜巨鯊狂襲介面流程稿

- 分支 `event/20261229_shark_attack`，基準 `7615cf9`。[21 幕互動流程](event/20261229_shark_attack/flow.html) · [設計調用與驗收](event/20261229_shark_attack/docs/DESIGN_TASKS.md)。
- 依提供的 Figma 截圖重畫。繁中盾徽下緣採浪刃與三道抓痕，B00 標語「衝出巨口，甩開狂鯊！」。未改原 Figma。B06、B09、B21-F、提前兌現為提案。
- 獨立走查三種寬度，各開啟 21 幕和 19 次連續跳轉。活動素材 861、原稿 134 組，根素材 1760，npm run build 均通過。未測實機及 Safari。
- 只有流程設計，尚待審閱。未接正式選單、服務或部署。下一期依確認規則製作即時 3D 追逐，非本期靜態分鏡。

## 2026-12-29｜v4 分類列與 v1.5 廠商卡改 Mac Dock 效果；v4 外觀改四套三字名

- 需求：「我要的是mac dock的那種」（v1.5 首頁真人、體育廠商卡）、「v4按鈕請也換成mac dock的效果」；「白金黑skin移除。玫瑰紅。改成兩個字」→「等等。都換成三個字好了」→「綠色改成電競綠」。
- 設計調用紀錄：技能庫查 cms_system 查表；採用 ui-craft（動效、減少動態、對比）；不用生圖。①③，中央代辦；⑥ 瀏覽器重驗。
- `shared/dock/dock.js`（`CmsDock`）取代 `shared/jelly`：滑鼠所在項目由底邊放大、鄰近依距離放大並讓位、彈簧回復；手機在手指按住或拖動時放大。v1.5 分類頁 Vendor 分頁用同一張卡，也一起套用。
- v4 外觀：深海藍（預設）、紫水晶、電競綠、玫瑰紅。移除白金黑，存過白金黑的訪客顯示深海藍。電競綠沿用代號 `teal`，底色、線條、主色全換；按鈕用深綠配白字，螢光綠用在圖示、線條、強調字；「贏」改水藍。英文名 Esports Green。
- 總控台 v4 縮圖因預設外觀改變而重拍，說明改為 four skins。
- 驗證（桌面 Chromium 模擬）：v4 分類列 1920／1440／1280／390／360，v1.5 首頁 1980／1440／1280／390、分類頁 1980／1100：間距不變、無裁切、離開後復原、點擊與箭頭正常、減少動態不播；外觀 7 種儲存值、下拉選單、重整、換頁、studio；四外觀 × 7 頁 × 390／1440 登入狀態主色上的字對比 ≥4.5（深海藍主按鈕漸層最亮處 4.07）。未驗證：實體手機、Safari。
- 前一版 `fc11a00` 已部署（Deploy 1202），3 個檔案一致。

## 2026-12-29｜v1.5 Dream Gaming logo 換成透明背景

- 需求：「Dream Game 的 logo 你自己上網找」。技能庫：小修，不生圖。④美術，中央代辦。
- 改用同版圖庫既有的 `DG.png`（399×240，透明），並與 lcb.org 軟體商頁的標誌核對為同一個；網路上找到的只有 115px，較小。官網從本環境連不上。
- 驗證（桌面 Chromium 模擬）：首頁與真人分類頁 1980／390。未驗證：實體手機、使用授權。
- 前一版 `62b79b3` 已部署（Deploy 1201），14 個檔案一致，並直接開正式站看過小遊戲、真人、體育的廠商分頁。

## 2026-12-29｜v4 主按鈕白字、手機分類列 2.5 顆；v1.5 廠商卡；總控台縮圖；設計系統同步

- 需求：手機分類列「改成2.5」「這樣就很好」（中文單行截圖）；「都改成白色字」（客服鍵、底部與頂部儲值鍵）；「這些調整都要同步到設計系統裡」「我說的是今天所有改動」；v1.5 首頁廠商卡「這些也要有滑入的果凍效果」；v1.5 分類頁 Vendor「參考首頁無底圖按鈕設計」；「總控台也要按照最新風格來更新縮圖」。
- 設計調用紀錄：技能庫查 cms_system 查表；採用 ui-craft（對比、動效、減少動態）；不用生圖（沿用既有 logo 與截圖）。①②③，中央代辦；⑥ 瀏覽器重驗。
- v4 白字：湛藍、青綠、玫瑰紅的 `--gold-ink` 改白，`--gold` 加深一階，亮色改放 `--gold-fg`（細線、圖示、聚焦框）。紫晶原本就是白字；白金黑是淺色按鈕，維持深字。
- v4 手機分類列：一次露出 2.5 顆；中文單行，英韓泰名稱較長，數量排第二行。取代同日未發布的 3.5 顆。
- 果凍效果抽成 `shared/jelly/jelly.js`，v4 分類列與 v1.5 廠商卡共用。
- v1.5 廠商卡抽成 `vendorCardHtml`，首頁與分類頁共用；logo 欄位固定高度讓按鈕對齊；Playtech、VIVO、Yggdrasil、BG、CQ9 的深色字改白（IMG1967～1971）。順手修正 `game-type.html`、`game-list.html` 手機寬度搜尋鍵被切掉（改之前就有）。
- 總控台：七張縮圖以現在的首頁重拍（1440×900），v4 說明文字更新。
- 設計系統：`DESIGN_SYSTEM_V71.md` 補五套外觀數值、元件、橫幅、跨版本素材、動效與今日改動對照；`v2/site/ui-kit.html` 兩個橫幅示範換成現行動態橫幅。
- 驗證（桌面 Chromium 模擬）：v4 五主題 × 7 頁 × 390／1440、登入與未登入，主色上的字對比 ≥4.5（湛藍主按鈕漸層最亮處 4.07）；分類列 320～430；v1.5 首頁 1980／1440／1024／390 滑入、觸控捲動、減少動態；分類頁五類 1980／390；總控台 1440／390。素材檢查 PASS。
- 未驗證：實體手機；v1.5 廠商卡點按時的回彈。

## 2026-12-29｜v4 遊戲封面 Play 鍵跟隨主色

- 需求：「play鍵 要跟隨主色」（湛藍）。技能庫：小修，無新設計。①設計系統，中央代辦。
- 原因：湛藍的 `--gold-hover` 是單一淺藍，滑鼠移上主按鈕時漸層會消失。改為較亮的同色漸層；`.game-play` 的 Play 固定用 `--gold-fill`。
- 驗證（桌面 Chromium 模擬 1920）：5 個外觀 × 首頁、熱門頁，Play 與「Sign up」底色相同。未驗證：實體手機（手機不顯示 Play）。

## 2026-12-29｜v4 首頁分類列：果凍效果

- 需求：附分類列截圖，「這個按鈕滑動要有果凍效果」。③互動動效，中央代辦。
- 設計調用紀錄：查技能庫 `notes/cms/event-vortex-secret.md`（卡包 hover 果凍：壓扁→伸展→回復），沿用同一節奏；`ui-craft` 原則禁一般 UI 回彈，這次依明確需求例外，只用在這一列。
- `bindJelly`（site.js）：滑鼠滑過或點按時，按鈕依滑入方向壓扁、拉長、回彈 760ms，圖示晚一拍；手機左右滑動時，每顆按鈕各自用彈簧跟著晃。按下時微縮。減少動態時全部關閉。
- `.chip-row` 內距 10／12px 供形變使用，外距抵銷，位置不變。
- 驗證（桌面 Chromium 模擬）：1920／1440／1280 左右對齊、無溢出、動畫後歸位；390 觸控滑動與點按；減少動態；點擊進頁。未驗證：實體手機。

## 2026-12-29｜v4 實色標籤（LIVE／32／HOT／NEW／今天）改白字

- 需求：附側欄「32」「NEW」截圖，「這轉扭的文字都改成白色」。技能庫：小修，無新設計。①設計系統，中央代辦。
- 新增 `--on-tag`（白）、`--tag-live`、`--tag-new`（各外觀一個較深的底色；白金黑原為白底，改灰底）。`.badge-live`、`.badge-new` 全站共用，頂部選單、活動卡、簽到、商城一起改。
- 驗證（桌面 Chromium 模擬 1440）：5 個外觀 × 首頁、活動、簽到、商城、熱門，白字對比 4.51～6.32。未驗證：實體手機。

## 2026-12-29｜v4 入口卡：所有外觀都用分類按鈕配色

- 需求：「這邊的按鈕色都跟隨skin的按鈕色」（側欄三張卡）。中央解讀：每個外觀都和該外觀的分類按鈕同色。技能庫：小修，無新設計。①設計系統，中央代辦。
- `.promo-tile` 固定用 `--bg-2`＋`--line`，移除 `--tile-fill`／`--tile-edge` 與卡片的 `data-tone`；右欄四張大卡同一元件，一起改。
- 驗證（桌面 Chromium 模擬）：湛藍、紫晶、青綠、白金黑、玫瑰紅 1920，白金黑 390 側選單；卡片與分類按鈕底色、邊框相同。未驗證：實體手機。

## 2026-12-29｜「평생 주소」橫幅連到優惠頁

- 需求：「평생 주소 點下去也連到優惠頁」。技能庫：小修，無新設計。③互動動效，中央代辦。
- `shared/live-banner`：第二張連到該版本的優惠列表（v1.5 為 `promotion-list.html`）；已在優惠頁時不連結。第一張連結不變。
- 驗證（桌面 Chromium 模擬 1440／390）：各版首頁、熱門、優惠頁與 v3 最愛共 43 個畫面實際點擊。未驗證：實體手機。
- 前一版 `b0cffe3` 已部署成功（Deploy 1195），抽查 33 個檔案一致。

## 2026-12-29｜v1.5、v2、v4、封存版：熱門與優惠頁換正式站動態橫幅

- 需求：「v1.5、v2、v4 和封存版的熱門和優惠頁也一起換」。沿用 shared/live-banner 的 `home` 組（신규 첫입금、평생 주소）；無新美術。②版面頁面＋③，中央代辦。
- v1.5 `game-type.html?type=hotgames`、`promotion-list.html`；v2 與 v2 手機、v4、封存 01～03 的 `hot-games.html`、`promotion.html`。v2 手機與 v4 這兩頁原本沒有橫幅，這次新增。
- 熱門頁第一張點到優惠頁；v2 優惠頁點到首儲詳情，進詳情時橫幅收起、返回後出現；其餘優惠頁不連結。
- 驗證（桌面 Chromium 模擬 1440／390）：24 個畫面兩支影片播放、比例、無溢出、無 404。未驗證：實體手機。熱門沒有專屬影片，先頂用。

## 2026-12-29｜v4 湛藍：側欄入口卡改成分類按鈕配色

- 需求：「這個藍色改成圖2按鈕配色」（每日簽到、獎勵商城、VIP 俱樂部）。技能庫：小修，無新設計。①設計系統，中央代辦。
- `azure` 新增 `--tile-fill`（bg-2）與 `--tile-edge`（line），`.promo-tile` 取用；右欄同款大卡（Top Slots）一起改。其他外觀維持原漸層。
- 驗證（桌面 Chromium 模擬）：湛藍 1920／390 側欄，白金黑、玫瑰紅 1440 未變。未驗證：實體手機。

## 2026-12-29｜v3 橫幅補齊、首頁移除捕魚橫幅；v4 廠商跑馬燈、分類列均寬、移除藍寶

- 需求：「合作廠商要做自動跑馬燈」（注音未切換，中央解讀）；分類列「撐滿左右寬度。按鈕均寬」；「v3的banner。每一個都要換」；「v4 把藍寶 skin移除」；「大廳的fish banner移除」。承辦：②版面頁面＋③互動動效，中央代辦；⑥ 瀏覽器重驗。
- 設計調用紀錄：沿用 shared/live-banner、v4 既有 `.hs-vendors`／`.pill.chip`，採用 ui-craft 的動效與減少動態準則；無新美術。
- 各版首頁（v1.5、v2、v2 手機、v3、v3 手機、v4、封存 01～03）：輪播拿掉捕魚，剩「신규 첫입금」「평생 주소」；捕魚頁橫幅不動。
- v3 熱門、優惠活動、我的最愛，v3 手機版熱門、優惠活動：兔比輪播換成同一組首頁影片（熱門沒有專屬影片，先頂用）。v3 與手機版 72 頁逐頁截圖盤點，其餘頁面沒有橫幅或已是正式站版。
- v4 合作廠商：`bindVendorMarquee`（Web Animations），45px/s 循環；滑鼠停留、鍵盤選取、離屏暫停；箭頭與拖曳可用；減少動態時維持手動捲動。
- v4 分類列：`.chip-grid` 等寬；內容寬 1100～1499 改兩行（名稱／數量），不足 1100 的桌機排成 4×2，手機維持左右滑。
- v4 移除 `sapphire`；曾選過的人回到白金黑。剩湛藍、紫晶、青綠、白金黑、玫瑰紅。
- 驗證（桌面 Chromium 模擬）：橫幅 16 個畫面播放、切換、連結、無 404；分類列 5 種桌機寬 × en／ko／th 無溢出；跑馬燈 390／1440／2560。
- 未驗證：實體手機。未做：v1.5、v2、v4、封存版的熱門與優惠頁頂圖仍是原圖。

## 2026-12-29｜各版供應商 logo、v2 優惠區換正式站圖、v4 新增「湛藍」外觀

- 需求：v3 供應商列「你這邊沒換logo啊」；v2 優惠區「換成正確的圖」；「把v3的配色也帶一個skin到v4」。承辦：①設計系統＋②版面頁面，中央代辦；⑥ 以瀏覽器重驗。
- 設計調用紀錄：沿用 v4 供應商 logo（IMG1925～1941）、v3 優惠圖（IMG1943～1946）、v3 `blue` 外觀 token；採用 ui-craft 的 token／對比檢查，不用生圖技能（無新美術）。
- v3 首頁供應商列與封存 01～03 每頁頁尾合作廠商：文字換成 17 家 logo（與 v4 同一組）。深色底墊片：01 新增 `--logo-plate`，02／03 用 `--header-bg`。原清單（含 PlayAce）由這 17 家取代。
- v2 廠商入口卡：`data.js` 的 `VENDOR_LOGOS` 對照 logo，沒有對照的顯示名稱（Push Gaming、ELK Studios、Playson、Kalamba、Fantasma、eBET、VIVO Gaming、Green Dragon、N2 Live、Royal Gaming、Lucky Streak、Betradar Live、Atmosfera）。新增 IMG1953～1966（由 v1.5 圖庫裁邊壓縮）。
- v2 首頁、優惠頁、ui-kit、詳情頁與手機版優惠頁：四張活動換成正式站優惠圖與名稱，`PROMOS` 欄位改為 title／sub，網址參數改為 first-deposit 等。
- v4 外觀 `azure`（湛藍）：取自 v3 預設配色；新增 `--gold-fill` 供主按鈕漸層，其他外觀維持純色。預設仍是白金黑。
- 驗證（桌面 Chromium 模擬 1440／390）：logo 與圖無缺檔、無橫向溢出、無腳本錯誤；v2 四張優惠在首頁／優惠頁／手機版都開到對應活動，en／ko／th 有譯文；封存版各抽 3 種外觀；湛藍切換、重整保留、登入／未登入頁面，抽查頁文字對比達 4.5。
- 未驗證：實體手機；v4 與封存版的優惠卡未換（圖只有 430×107）；優惠條件細節為示意；logo 使用授權。

## 2026-12-29｜所有版本分類頁：正式站原版動態橫幅

- 需求：「你沒有套用每一個動態啊。每一個項目都要抓下來並且套用」，使用者提供 Mini Games、Slots、Sports、Live、Fish 五支網址，並註明 Fish 是首頁桌機第一支。
- **設計調用紀錄**：ui-craft（圖文合一橫幅依原比例、不裁字；動態離屏暫停、尊重減少動態）。沿用 `shared/live-banner/`，不生圖。②版面頁面＋③互動動效，中央代辦並以瀏覽器重驗。
- 素材：VID030～VID034 只移除聲音，畫面未重新壓縮；IMG1949～IMG1952 為影片第一格，IMG1947 由截圖裁切改為影片第一格。
- 套用：v1.5（`game-type.html` 依 type 對照）、v2、v2 手機版、v3、v3 手機版、v4、封存 01～03 的老虎機、體育、真人、捕魚、小遊戲。首頁輪播改為 捕魚 → 신규 첫입금 → 평생 주소。
- 取代：v2／封存的分類頂圖與標語、v3 分類頁的兔比四張輪播；v2 手機版與 v4 分類頁原本沒有橫幅，為新增。
- v3 studio 編輯的橫幅只套用到首頁，分類頁維持各自的影片。
- **待辦**：熱門（Hot Games）影片網址，使用者截圖上緣被切掉，頁面維持原樣；v1.5 的撲克、電競、彩票仍是占位圖；首頁手機版在正式站是否用另一組影片未知。
- 驗證（桌面 Chromium 模擬，實體手機未測）：9 個版本 × 5 類，寬 390 與 1440（手機版只測 390）共 80 個畫面都在播放、靜音、循環、無跑版、無 404、無腳本錯誤；首頁 11 個畫面三支輪播一圈，點「신규 첫입금」到優惠頁。

## 2026-12-29｜v4 首頁「進行中活動」：移除下方捲軸

- 需求：「移除下方的scroll bar」。技能庫：小修，無新設計。②版面頁面，中央代辦。
- 移除捲軸與其樣式、程式；卡片仍可用手指滑動、滑鼠按住拖曳，並可用鍵盤操作。
- 驗證（桌面 Chromium 模擬，實體手機未測）：寬 390／820／1440，青綠、白金黑、玫瑰紅；拖曳後不會誤開活動，點卡片正常進入活動頁。

## 2026-12-29｜所有版本首頁：正式站原版動態橫幅

- 需求：使用者提供兩支正式站影片網址（Main5Mb、Invite）「直接抓不行嗎」，影片網域 static.vskylab.net 可正常下載。
- **設計調用紀錄**：ui-craft（圖文合一橫幅依原比例、不裁字；動態離屏暫停、尊重減少動態）。不生圖。②版面頁面＋③互動動效，中央代辦並以瀏覽器重驗。
- 共用元件 `shared/live-banner/`：頁面放 `data-live-banner="home"` 與靜態圖，JS 疊上影片輪播。播完一支換下一支、圓點、手指滑動、離開畫面暫停；影片失敗、不准自動播放、減少動態或省流量時顯示靜態圖。加分類頁影片＝在 `SETS` 加一組，頁面掛同名屬性與這兩個檔。
- 素材：VID026／VID027 為無聲交付檔（2.1MB／2.4MB），VID028／VID029 為原檔（`v1.5/source/videos/`）。IMG1942 改用原影片畫面（原為截圖裁切），新增 IMG1948。第一支在整頁載完後才下載，第二支等第一支播過 2 秒才下載。
- 套用：v1.5、v2、v2 手機版、v3、v3 手機版、v4、封存 01～03 的首頁。v3 studio 編輯過橫幅時，改用編輯的內容。
- 修正：v1.5 首頁橫幅原本連到不存在的 promotion.html（`733549d` 造成），改為 promotion-list.html。
- 「평생 주소」這張圖上寫的是網址，正式站點下去到哪裡未知，目前點了沒有反應。
- **待辦**：首頁第 3 張與熱門、小遊戲、老虎機、體育、真人、捕魚的影片網址；使用者給的 Teams 訊息連結需登入，讀不到。
- 驗證（桌面 Chromium 模擬，實體手機未測）：9 個首頁寬 390、其中 7 個加測 1440，兩支都播完並循環、無跑版、無 404、無腳本錯誤，點「신규 첫입금」都到優惠頁；另測影片載入失敗、減少動態、滑動切換、離屏暫停、v3 studio。

## 2026-12-29｜v2、v4、封存 01～03：首頁與體育頁橫幅換正式站同款；動態影片待取得

- 需求：「v2、v4 和封存版也一起換」「這張是影片動態啊」「其他的也是 請直接抓動態下下來更換」「所有類別都有動態」。
- **設計調用紀錄**：沿用上一節的 ui-craft 決定（圖文合一橫幅依原比例、不裁字）；不生圖、不自製仿動態，因使用者要原版影片。②版面頁面主責，中央代辦並以瀏覽器重驗。
- 首頁兔比橫幅（v4 為 4 張橫幅卡，含總獎池與聖誕倒數）改成單張 IMG1942，連到 promotion.html；體育頁換 IMG1947，v4 體育頁原本的「進行中場數」橫幅文字一併移除。v2/site-mobile 體育頁原本沒有橫幅，這次加上。封存 02 的註冊表單保留，橫幅放在左側、底下是同圖模糊。
- 橫幅元素都帶 `data-live-banner="home|sport"`，拿到影片後在這個元素內換成 video 即可。
- **待辦（卡在取檔）**：正式站首頁與 sport／slot／live／fish／mini-game／hot-game 六個分類網址，對本環境都回 403（Cloudflare），影片無法下載；兩次首頁橫幅截圖逐點比對是同一畫面，無法推回動態。取得影片後：全部版本首頁＋各分類頁一起換，靜態圖留作載入前畫面。v1.5 Nuxt 的 Banner.vue 已支援 .mp4。
- 未動：這些版本的優惠卡（圖只有 430×107、比例 4:1，現有卡片是 16:9），等原檔。
- 驗證（桌面 Chromium 模擬，實體手機未測）：6 個 site 的首頁與體育頁，寬 390／820／1440（v2 手機版只有 390）；點橫幅進優惠頁正常、無 404、無腳本錯誤；v4 抽查白金黑、紫晶、玫瑰紅、藍寶與寬 320；v2、v4 studio 預覽正常。只看過英文畫面。封存 01 在寬 820 橫向多出 15px，改動前就有。

## 2026-12-29｜v1.5、v3 橫幅與 v3 優惠卡換成正式站同款

- 需求：「要使用正式站的同款」「這些也要換到正式站」「這些都要換上去」，附正式站首頁橫幅、優惠卡、體育頁橫幅截圖。
- **設計調用紀錄**：技能庫 cms_system 查表 → 採用 ui-craft（圖文合一橫幅依原比例顯示、不裁字）。不生圖、不重畫，圖直接取自使用者截圖。②版面頁面主責、④美術裁圖、⑤內容多語，中央代辦並以瀏覽器重驗。
- v1.5：首頁 4 張兔比輪播改成單張「신규 첫입금」（連到優惠頁）；體育分類頁換 SPORTS。其他分類頁仍是太空人佔位圖。
- v3 site／site-mobile：首頁與體育頁橫幅；優惠卡 4 張（新註冊首儲、無限次儲值紅利、返現 10%、每日首儲），四語系標題、說明與活動內頁同步，圖上原本的 test0812… 測試名稱沒有照抄。優惠 id 改為 first-deposit／unlimited-deposit／cashback-10／daily-first-deposit。其他分類頁仍是 v4 的 4 張橫幅。
- v3 studio：橫幅組未編輯前，各頁保留自己的橫幅；存過「原封不動的 v4 四張」也不會蓋掉。
- 素材 IMG1942～IMG1947 是從截圖裁出：圓角、輪播圓點與箭頭已補背景；優惠卡圖只有 430×107，活動內頁放大會糊，且截圖本身上緣就被切到。拿到原檔後同檔名替換即可。
- 限制：正式站對本環境回 403，另外 2 張首頁橫幅與其他分類頁橫幅沒有取得。優惠條件除圖上文字外屬示意。
- 驗證（桌面 Chromium 模擬，實體手機未測）：v3 首頁／體育／優惠／內頁與 v1.5 首頁／體育，寬 320～1920，抽查英韓泰與 blue、white、sage-atelier、crimson-noir、midnight-gold；四張卡點進內頁再到儲值／帳戶頁正常；無 404、無腳本錯誤。v1.5 體育頁在寬 320 橫向多出 22px，換遊戲前的舊版同類頁面就有，未處理。中文畫面未驗證。

## 2026-12-29｜各版 CMS 套用 v4 的真實遊戲與首頁橫幅

- 需求：「把遊戲套入每一個cms版本裡」「banner也是」「v4沒有。就不用套了」。以 v4 為準，v4 沒有的維持各版原樣。
- **設計調用紀錄**：技能庫 cms_system 查表 → 採用 ui-craft（視覺層級、手機安全區）與 cms-scaffold（各版沿用自己的版型與 token）。未採用 event-workflow（非活動）、character-motion（無動畫）、生圖（沿用 v4 既有橫幅圖，無新美術）。②版面頁面主責、⑤內容多語協作，中央代辦；⑥以瀏覽器重驗。
- 共用來源（改一處各版同步）：`shared/games/catalog.js`（`CMS_GAMES`、`CMS_BANNERS`）、`shared/games/banners.css`（`.cms-bn`）。圖檔沿用 `v4/site/assets/images`，不複製。改內容時各頁 `?v=` 要換。
- 逐版：
  - v4 site／studio：改讀共用清單，畫面不變。
  - v3 site／site-mobile／studio：各分類遊戲、首頁與分類頁橫幅、廠商頁籤依實際遊戲產生；卡片改 3:4；沒有官方 RTP 的不顯示。
  - v2 site／site-mobile：首頁熱門與分頁排、分類頁、收藏（真實遊戲用 `game|<id>`）、首頁橫幅；桌機廠商格把有真實遊戲的排最前，其餘廠商沿用佔位。
  - v1.5 site：首頁熱門／老虎機、分類頁、廠商頁、投注紀錄名稱；首頁單張橫幅改成 4 張輪播。`v1.5/Nuxt` 未動。
  - archived-design-01～03：分類頁、首頁遊戲區、贏家清單名稱、首頁 4 張橫幅；02 保留右側註冊表單。順修 01 分類頁頂圖路徑（原本 404）。
- 維持原樣（v4 沒有對應內容）：撲克、桌牌、體育、廠商清單、v1.5／v2／封存版的分類頁頂圖。
- 驗證（桌面 Chromium 模擬，實體手機未測）：9 個站共 62 頁手機寬 390 無溢出、無本機 404、無腳本錯誤；首頁橫幅逐張看過 390 與 1440（v1.5、v2、封存 02／03 另看 820），韓、泰文看過手機與 v2 桌機；v2 三個 skin、v3 三個 skin；搜尋、收藏、廠商篩選在 v1.5／v2／v2 手機版實際操作。未驗證：v3 與封存版的搜尋／收藏操作、中文橫幅畫面、v2 外連 pexels 圖（容器連不到外網）。
- 限制：遊戲清單取自供應商官網，不是正式站實際清單（Cloudflare 403）；封面屬第三方，正式對外前需確認授權。舊橫幅與佔位圖檔保留待清理。

## 2026-12-29｜v4 換上真實遊戲與 17 家廠商

- 需求：「所有的遊戲。參考正式站 換上去」「這個部分也換上去」（Providers 17）「沒有。所以請你想辦法」。正式站 cmsplayerv3.qle88.net 被 Cloudflare 擋下（403），沒有繞過；清單改取自供應商官網公開資料，**不是正式站的實際清單**。
- 設計調用紀錄：技能庫查 cms_system 查表；採用 ui-craft（層級、裁切），不用生圖。遊戲名稱由圖上改到圖下，因為真實封面自帶標題字。
- `site.js` 的 `CATALOG` 為唯一遊戲清單：老虎機 50（PG Soft、Yellow Bat、Askmeslot、Hacksaw）、真人 47（Evolution）、捕魚 26（JILI、JDB）、小遊戲 45（Turbo Games、JILI）。封面 IMG1757～1924，480×640 以內 webp。封面檔名＝起始編號＋清單順序＋名稱 slug，改順序時編號要一起改。
- RTP 只顯示有官方數字的 PG Soft；其他不再顯示假 RTP。贏家列、最新大獎、提款明細的遊戲名稱同步改為真實遊戲。
- 合作廠商改為一排 17 個 logo（IMG1925～1941，來源 v1.5 頁尾圖，100×60），與正式站截圖同款。舊 32 家 logo、舊捕魚封面與 IMG1315／1371 已不再引用，檔案先保留，待清理。
- 未改：特色、探索、優惠活動用的兔比插圖（不是遊戲封面）。
- 驗證（桌面 Chromium 模擬）：首頁 1440／393、熱門 1440、老虎機 393、真人 820、捕魚 1440、小遊戲 320，五主題、四語；168 張封面全部 200；搜尋、收藏、顯示更多正常；console 0。實體裝置未驗。封面屬第三方，正式對外前需確認授權。

## 2026-12-29｜v4 進行中活動改拖拉條、頁尾清理、主題順序

- 需求：「用左右x bar」「拉bar」（進行中活動）、「移除」（頁尾示意說明與「回到 CMS 統一預覽」）、「先兩個字的。再三個字的」（主題選單）。技能庫：沿用既有 `.hscroll`，新增共用 `.xbar` 拖拉條。②③，中央代辦。
- v4 首頁活動 8 張排成一排，下方拖拉條可拖、可點軌道；滑鼠也能直接拖卡片，拖動後不會誤開活動。標題旁的「全部 7 檔」更正為 8。
- 頁尾：v4 與封存 01～03 只留版權文字；封存 02／03 的回首頁連結一併移除（01 本來沒有）。v1.5～v3 頁尾沒有這兩項。儲值頁 QR 的示意說明保留。
- 主題順序：藍寶、紫晶、青綠、白金黑、玫瑰紅；預設仍是白金黑（`SKIN_DEFAULT`），設計後台同步。
- 驗證（桌面 Chromium 模擬）：1440 中／1920 英／393 韓／820 泰，拖條、拖卡片、點軌道、點卡片開活動；封存三版首頁與儲值頁頁尾；無橫向溢出、console 0。實體裝置未驗。

## 2026-12-29｜VPN 頁簡約版：增加 IP 顯示，重新打包下載檔

- 需求：「增加一個ip顯示」「好了之後給我下載連結」。技能庫：小修，沿用該頁既有字級與色彩變數，無新設計。②版面頁面，中央代辦。
- 狀態文字下方一行：未連線／更新中／連線中／失敗顯示 Your IP，連線後換成 VPN IP。數字是示意（RFC 5737 文件保留位址）；接真實 IP 用 `window.getIP(connected)`，取不到顯示 Unavailable。
- `prototypes/downloads/vpn-page.zip` 已用同一版內容重新打包，說明檔補上 getIP 用法。電源開關版未改。
- 驗證（桌面 Chromium 模擬）：390×664、390×844、320×568、1440×900、844×390，黑白底；更新→連線→斷線、連線失敗、IP 取得失敗、較慢回應的長 IPv6；下載包解壓後以 http 與 file 開啟、接上 getIP 均正常。實體裝置未驗。

## 2026-12-29｜v4 移除獎池規則連結；v3 AG 改名 PlayAce

- 需求：「獎池規則連結先拿掉，v3 的 AG 也改成 PlayAce」。技能庫：小修，無新設計。②⑤，中央代辦。
- v4 首頁獎池卡只剩「立即遊戲」；`.promo-card-link` 與 `home.jpRules` 一併移除，有規則內容時再加回。
- v3 說明中心「Exclusion turnover list」兩筆廠商改為 PlayAce（site 與 site-mobile 共用 site.js）。v1.5 只剩 Nuxt 原始語系檔仍寫 AG，不影響網站。
- 驗證（桌面 Chromium 模擬）：v4 首頁 320～1920 共 8 種寬度；v3 support.html site 1440／393、site-mobile 393／320 點開分頁確認；無橫向溢出、無程式錯誤。實體裝置未驗。

## 2026-12-29｜v4 首頁獎池卡：移除四級獎池，只留總獎池

- 需求：「把這四行移除，只留總獎池」（GRAND／MAJOR／MINOR／MINI）。技能庫：小修，無新設計。②版面頁面，中央代辦。
- 移除 `.jp-tiers` 標記與樣式。卡片因此變矮，820 寬平板的兔比耳朵會被切到，四張橫幅圖改為一律由頂端對齊。
- 總獎池金額仍是示意資料（前端隨機遞增），「獎池規則」仍連到 promotion.html，該頁沒有獎池說明。實驗頁 `v4/site/lab/app` 仍有四級獎池，未改。
- 驗證（桌面 Chromium 模擬）：320、393、768、820、1024、1330、1440、1920，英韓泰中、紫晶／白金黑／藍寶，無橫向溢出、console 0。實體裝置未驗。

## 2026-12-29｜v4 合作廠商卡片：有 logo 就不再顯示文字名稱

- 需求：「有logo右邊就不需要再打一次」。技能庫：小修，沿用 `.vd-head`，無新設計。②版面頁面，中央代辦。
- 32 張卡片右側只留遊戲數量；名稱改放 logo 的替代文字供螢幕閱讀器使用。日後新增沒有 logo 的廠商仍會顯示文字名稱。
- 驗證（桌面 Chromium 模擬）：1440 中文白金黑、393 韓文藍寶、320 泰文玫瑰紅，32 張無文字名稱、無橫向溢出、console 0。實體裝置未驗。

## 2026-12-29｜v4 預設主題改白金黑

- 需求：「預設用白金嘿」（白金黑）。技能庫：小修，無新設計。①設計系統，中央代辦。
- 5 個主題不變，順序為白金黑（預設，不設 `data-skin`）、藍寶、紫晶、玫瑰紅、青綠。未選過、或存過 `amber`／`lime`／`jade` 的訪客顯示白金黑；已選藍寶等現有主題者保留。取代下一節的「藍寶（預設）」。
- 驗證（桌面 Chromium 模擬）：9 種儲存值、下拉選單 1440 與 393、重新整理、studio 套用到預覽；首頁／儲值 1440 與 393、損益 1440、帳戶 393 截圖，無橫向溢出、console 0。實體裝置未驗。

## 2026-12-29｜v4 移除萊姆綠、鈷藍；v2 與封存區 AG 改名 PlayAce

- 需求：「v2 和封存版本的 AG 也改成 PlayAce」；「藍姆綠。估藍。移除」（萊姆綠、鈷藍）；先前「藍寶保留」。技能庫：小修，無新設計、不生圖。①⑤，中央代辦。
- v4 主題剩 5 個：藍寶（預設）、紫晶、白金黑、玫瑰紅、青綠。預設主題不設 `data-skin`，數值在 `:root:not([data-skin])`；site.js／studio.js 以 `SKINS` 第一項為預設，存過 `amber`、`lime`、`jade` 的訪客會顯示藍寶。取代本日稍早「預設鈷藍、共 7 個」的紀錄。
- PlayAce：v2 `data.js`、`live.html`（桌機與 site-mobile 共用）；archived-design-01～03 全部頁尾，與 01 首頁真人館廠商按鈕。皆為文字，未加 logo。
- 未改：v3 `site.js` 與 v1.5 `Nuxt/locales` 的優惠排除遊戲範例仍寫 vendor「AG」，不在本次指定範圍。
- 驗證（桌面 Chromium 模擬）：v4 9 種儲存值、下拉選單 1440 與 393、重新整理、studio 套用到預覽；v2、v2 site-mobile、封存 01～03 首頁在 1440／393／320 無橫向溢出，01 廠商按鈕可選取；console 無程式錯誤。封存版其他頁只以字串檢查。實體裝置未驗。

## 2026-12-29｜v4：AG 廠商 logo 換成 PlayAce

- 需求：「AG 換成 PlayAce 的新 logo」。技能庫：小修，沿用 `.vd-logo`，無新設計、不生圖。④美術，中央代辦。
- Asia Gaming 已改名 PlayAce。官網 playace.com 在本環境連不上，標誌取自 plusroulette.com 的改名報導圖，並與 lcb.org 的小圖核對為同一標誌；依 lcb.org 的橫式排列，黑字反白供深色底使用。取得官方檔後可直接替換。
- 交付 IMG1755、原檔 IMG1756；舊 AG 標誌 IMG1746、IMG1752 已移除。卡片名稱依後續指示「代號 AG 也改成 PlayAce」改為 PlayAce；程式內的代號 AG 保留作為 logo 與示意遊戲數的鍵值（`VENDOR_NAME`）。
- 注意：v1.5 圖庫的 `PlayAce.png`、`PlayAceSlot.png` 內容其實是 Choice Gaming，未使用也未修改。
- 驗證（桌面 Chromium 模擬）：1440 中文鈷藍、393 韓文白金黑、320 泰文玫瑰紅，32/32 logo 載入、無橫向溢出、console 0；素材檢查 PASS。實體裝置未驗。

## 2026-12-29｜v4：補齊最後 6 家廠商 logo

- 需求：「你自己上網找啊」（WE、BBIN、AG、VR、GD、KM）；「藍寶保留」。技能庫：小修，沿用 `.vd-logo`，無新設計、不生圖。④美術，中央代辦。
- 來源：WE＝World Entertainment（gamingsoft.vip 供應商頁）；BBIN、Gold Deluxe（lcb.org 軟體商目錄）；Asia Gaming（softgamings.com，裁去深色底上看不見的黑字）；VR＝Venus Casino 金星娛樂城（venuscasino.online，與該站賭場大門照片的招牌一致）；KM＝Kingmaker，已改名 KingMidas（v1.5 圖庫既有檔）。皆非廠商直接提供。
- 原檔 IMG1750～1754、交付檔 IMG1744～1749 已登錄。BBIN、Gold Deluxe 原檔僅 115px，高解析螢幕略軟，取得大圖可直接替換。
- 藍寶主題保留，主題維持 7 個。
- 驗證（桌面 Chromium 模擬）：1440 中文鈷藍、393 韓文白金黑、320 泰文玫瑰紅，32/32 logo 載入、無橫向溢出、console 0；素材檢查 PASS。實體裝置未驗。

## 2026-12-29｜v4：預設主題改鈷藍（參考 MetaWin），新增四個主題

- 需求：珊瑚橘「還是不適合」；「https://metawin.com/。參考這個網站的用色」；看過 A～D 四色對照圖後「這4個都行」。①設計系統，中央代辦。
- 設計調用紀錄：技能庫已查，採用 evidence-method（實際頁面對照）；不生圖。MetaWin 顏色讀自該站首頁的計算樣式：底 #0F1115、卡片 #1A1D26、控制 #252831、主色 #1475E1、亮藍 #3996FF、次要字 #B1BAD3、贏 #00EA69、輸 #FF4545（本站調亮為 #FF5A5A 以符合對比）。該站對本環境顯示地區限制視窗，未操作、未繞過。
- 主題共 7 個：鈷藍（預設，儲存值仍為 `amber`）、紫晶、藍寶、白金黑 `platinum`、玫瑰紅 `rose`、青綠 `teal`、萊姆綠 `lime`。每組都改底色、線條、次要字與主色；玫瑰紅的「輸」改橘、青綠的「贏」改黃綠，避免與主色混淆。
- 結構：`tokens.css` 的 `:root` 只留共用值，預設主題移到 `:root:not([data-skin])`；新增 `--gold-fg`（主色當文字或圖示用）。新增主題時要同步 site.js 與 studio.js 的 SKINS、i18n、36 頁 head 腳本的名單。
- 側欄換膚由「點一下換一個」改為與語言相同的下拉選單；設計後台同步 7 個選項。
- 驗證（桌面 Chromium 模擬）：7 主題 × 首頁／儲值／損益／帳戶／商城 1440；下拉選單在 1440 與 393、重新整理後保留、換語言後保留；後台套用到預覽；主色按鈕文字對比皆 ≥4.5；console 0。實體裝置與 Safari 未驗。

## 2026-12-29｜v4：合作廠商真實 logo、預設主題改珊瑚橘、儲值通道移除圖示

- 需求：使用者「換上真實logo」（首頁合作廠商）、「琥珀的黃色配色幫我換掉。換成更合適的」、「左邊icon移除」（儲值通道卡）。總監指派①設計系統（主題色）②版面④素材整理，中央代辦。
- 設計調用紀錄：技能庫已查，採用 evidence-method（同視窗前後對照）；不生圖。主題色先以珊瑚橘、玫瑰、白金、青綠四色套在首頁與儲值頁比對，選珊瑚橘：與兔比耳機同色系，不與紫晶、藍寶、輸贏色混淆；翡翠先前已被換掉，不重用。
- Logo：25 家取自 v1.5 圖庫（IMG1717～1741），Funky Games 取自官網 funkygames.co（IMG1742，原檔 IMG1743）。BG、SA、CQ9、YGG 的深色副標在深底看不見，裁取主圖形，未改色。
- 缺件：WE、BBIN、AG、VR、GD、KM 沒有可靠的真實 logo，維持文字代號，待使用者提供；補檔後加進 site.js 的 VENDOR_LOGO 即可。
- 主題：只改 tokens.css 預設組與名稱（珊瑚／Coral／코랄／คอรัล），儲存值仍為 `amber`，已選過的訪客自動套新色。`--warn` 在預設組改為黃，紫晶與藍寶維持原值。
- 驗證（桌面 Chromium 模擬）：1440／1024／393／320，中韓泰，三 skin；26 張 logo 皆載入、通道可選、無橫向溢出、console 0。實體裝置未驗。
- 未同步：archived-design-01～03 的頁尾廠商文字標與 v2 廠商清單仍是文字；`v4/site/lab` 實驗頁未改。

## 2026-12-29｜v4 側欄：語言／主題／客服固定在左下

- 需求：使用者圈出側欄底部三項「這個區塊設定固定在左下」。技能庫：小修，沿用既有元件，無新設計。②版面，中央代辦。
- 做法：側欄底部區塊改為 sticky，桌機側欄（含收合）與手機抽屜共用。視窗高度 480px 以下（手機橫放）不固定，避免佔掉選單。
- 驗證（桌面 Chromium 模擬）：1440×900、1280×640、1440×760 收合、1920×1500、393×740、320×568、740×360；中英韓泰、三 skin；換語言、換主題、開客服、鍵盤 Tab 不被遮；console 0。實體裝置未驗。
- 其他版本：v1.5／v2／v3 與封存區沒有這個區塊（語言、主題、客服不在側欄底部同一組），未改。

## 2026-12-28｜VPN 頁簡約版：工程師下載包

- 需求：使用者「vpn page 給我下載網址。我要請工程師上傳上去」「給我簡約版」。技能庫：不涉新設計，無需調用。中央代辦。
- 產出：`prototypes/downloads/vpn-page.zip`，由 `prototypes/power-switch-simple/` 加上共用的 `banners.js` 與三張占位橫幅組成，路徑改為包內相對路徑，附中英 README。原型之後若再改，需重新打包。
- 驗證（桌面 Chromium 模擬 390×664）：解壓後以 http 與直接開檔測更新→連線→斷線、白底切換；http 另測連線失敗；無包外請求、console 0 錯誤。實體手機未驗。
- 未接：真實 VPN 連線、斷線、更新進度、橫幅連結。

## 2026-12-28｜v4 首頁橫幅：移除破格、畫面填滿

- 需求：使用者附 v4 首頁橫幅截圖「把破格效果移除。畫面填滿」。總監指派④美術（素材處理）＋②套版，中央代辦；⑥同對話完成製作後重驗。
- 設計調用紀錄：關鍵一刻是整張卡只有一個完整場景。技能庫已查，採用 evidence-method（同視窗前後對照）。不生新圖；聖誕、沙漠、卡包三張原稿上方 13% 為透明破格區，改以原圖背景向上延展補滿，兔比去背後原位疊回。
- 素材：原稿 IMG1711～1713（1600×1040）、交付 IMG1714～1716（1280×832 WebP）。舊圖 IMG1431／1432／1451 保留，仍供活動頁使用。
- 驗證（桌面 Chromium 模擬）：320、393、768、820、1024、1330、1440、1920 寬，三 skin，en／ko／th／zh 預覽；無橫向溢出、console 0 錯誤。實體裝置未驗。
- 未動：卡包、盲盒、聖誕活動頁的主圖仍是耳朵突出框外的版型，待使用者決定。

## 2026-12-28｜v4 遊戲封面：Play 不再蓋住圖

- 需求：使用者附 v4 首頁手機截圖圈出熱門遊戲「圈起來的地方按鈕遮到圖。請優化」。總監指派②版面頁面＋③互動，中央代辦；⑥同對話完成製作後重驗。
- 設計調用紀錄：關鍵一刻是看清封面後直接點遊戲。技能庫已查，採用 evidence-method（同視窗前後對照）與 micro-interactions（按下縮放回饋）。
- 改動：觸控裝置不再顯示 Play，整張封面（含名稱）可點開始，按下有輕微縮放；滑鼠 hover 與鍵盤 focus 仍浮出 Play，首頁小卡為圓形圖示鍵。首頁小卡星星 32→24px、點擊區 44→36px 並貼右上角。首頁、熱門遊戲、捕魚共用 `gameCard`，三處同步。
- 驗證（桌面 Chromium 模擬觸控與滑鼠）：首頁 320／393／820／1440、熱門遊戲 390／1440、捕魚 390；點圖、點名稱、點中央、收藏與取消、Tab＋Enter；三 skin、en／ko／th；console 0 錯誤。v1.5～v3 與封存區首頁 390 寬以腳本掃描，未找到蓋在封面上的 Play。實體手機未驗。

## 2026-12-28｜v4 首頁手機版獎池卡

- 需求：使用者附 v4 首頁手機截圖圈出獎池卡「v4手機版本調整一下」。總監指派②版面頁面／v4 首頁分支，中央代辦；⑥同對話完成製作後重驗。
- 設計調用紀錄：關鍵一刻是一眼看到獎池金額與兔比。技能庫已查，採用 evidence-method（同視窗前後對照）與 layout-composition（文字與主體分區）；不換圖，沿用已核可的 IMG1453。
- 改動（僅 860px 以下）：移除橫跨整張卡的半透明獎池框，GRAND／MAJOR／MINOR／MINI 改為左欄清單；主圖右移，兔比的臉、手勢與金牌不再被遮。文案、數值、連結不變。只改 `components.css` 並重建 `tailwind.css`。
- 驗證（桌面 Chromium 模擬手機）：320、360、390、393、430 寬，en／ko／th／zh 預覽，琥珀／紫晶／藍寶；無橫向溢出、console 0 錯誤。桌機 1024／1440／1920 座標未變。實體手機未驗。
- 2026-12-28 使用者「桌機版和平板版也一起改」→ 獎池清單與主圖位置改為所有寬度共用；平板單卡寬度上限 360px（原 84%），一次看得到兩張。同排同類問題一併修正：桌機兩欄排列時四張主圖改以上緣對齊並給最小高度 224px，不再裁掉頭；窄卡的聖誕主圖右移，臉不再被切。驗證：320～430、768、820、1024、1200、1330、1440、1920、2560 寬，en／ko／th，三 skin；無橫向溢出、console 0 錯誤。實體裝置未驗。

## 2026-12-28｜VPN 連線頁簡約版（與電源開關版並存）

- 工單 PSW-UI-03。總監指派②版面頁面／電源原型分支，中央代辦；⑥同對話完成製作後重驗。需求：「參考surshark」「做一個簡約版本」「這個也保留。但是在做一版簡約版本設計。」並附三張 Surfshark 手機截圖。電源開關版維持不動。
- 設計調用紀錄：關鍵一刻是進頁後一眼看到 Connect 並知道目前有沒有連上。技能庫已查，採用 evidence-method（同視窗、同狀態截圖）與 micro-interactions（單一動態重點，不自動輪播）。採自參考圖的有深灰底、細線圓環、左對齊大標、滿版主按鈕、黃色提示條；不採分頁列、地點選擇與防詐功能，因原型沒有這些功能，也不使用其商標與文案。三 skin 不適用，獨立原型。沒有新增圖檔。
- 成果：`prototypes/power-switch-simple/`。強制更新由彈窗改成頂端提示條，未更新按 Connect 會先更新再自動連線。沒有音效。橫幅圖與 banners.js 共用電源開關版。
- 驗證（桌面 Chromium 模擬）：320×568、360×640、390×664、390×844、820×1180、1440×900 一頁放得下，844×390 橫向需捲動；更新、連線、斷線、失敗、重試、更新中重複點擊、鍵盤、頁點換張、減少動態；console 無訊息。未驗：實體手機。橫幅沒有連結，屬占位。
- 2026-12-28 使用者「置中」→ 盾牌、圓環、標題與說明改為水平置中，盾牌放在提示條與標題之間的中央；圓環往標題方向淡出。提示條更新後保留位置，圖示不會跳動。同上七種尺寸重驗，中心偏差 0。技能庫已查，無適用。
- 2026-12-28 使用者附已連線圖「這一塊要有微微的波紋動畫」→ 已連線時三道柔和波紋由盾牌往外擴散淡出，6 秒一輪、每 2 秒一道；未連線維持靜止，減少動態時不播。技能庫已查，採用 evidence-method 連續格驗收。
- 2026-12-28 使用者「波紋動畫看起來好low」→ 退回重做：移除模糊光暈，改由 `ripple.js` 以畫布畫細線水波（近快遠慢、漸細漸淡、線上帶緩慢轉動的反光），連線時取代靜止圓環。只在已連線時繪製，斷線淡出後停止；減少動態時維持靜止圓環。
- 2026-12-28 使用者「可以質感高一點。然後讀取進度條細一點」→ 水波加次波與往外走的亮光、盾牌改受光漸層；兩版更新進度線改 1.5px（簡約版由整塊填色改細線）。驗證：390×664、320×568、1440×900 連續格與進度畫面，減少動態。實體手機未驗，待使用者認可。
- 2026-12-28 使用者「簡約版 幫我設計一個白底版本」→ `prototypes/power-switch-simple/index.html?theme=light`，與深色版共用同一份 HTML／CSS／JS，只換 token；深色版外觀不變。設計調用紀錄：關鍵一刻同深色版；技能庫已查，採用 evidence-method（同視窗深淺對照、量對比），不直接反相，青色加深並只用於已連線與進度，主按鈕改墨黑。沒有新增圖檔。
- 2026-12-28 使用者「並且設計一個開關調整黑白版面」→ 右上角太陽／月亮開關（`theme.js`），記住上次選擇，預設黑底，`?theme=light`／`dark` 可指定；切換時新底色由開關位置擴散，減少動態或不支援時直接切換。驗證：320×568、390×664、1440×900 各狀態截圖，連線中切換、重新整理、鍵盤、localStorage 不可用。實體手機未驗。

## 2026-12-28｜電源開關原型：連線引導與底部橫幅

- 工單 PSW-UI-02。總監指派②版面頁面／電源原型分支，中央代辦；⑥同對話完成製作後重驗。需求（老闆英文原話）：「simplify the design and clearly show how to connect」「need banner space for the vpn design」「Leave some space at the bottom, or design the banner area first with placeholder images」。
- 設計調用紀錄：關鍵一刻是進頁後一眼知道按哪裡連線。技能庫已查，採用 evidence-method（同視窗前後對照、開關連續圖）與 micro-interactions（不自動輪播）；三 skin 不適用，本頁為單一造型的獨立原型；未新增生圖，占位圖裁自 IMG1682／1684／1681。
- 改動：電源下方加 Tap to connect 按鈕（與電源同一顆）；未連線時電源圖示疊亮；計時只在連線後顯示；底板外框淡入背景；底部三張 3:1 占位橫幅，可滑動。影片、底圖、音效、更新流程與 connectVPN 接口未改。換圖做法見原型 README。
- 驗證（桌面 Chromium 模擬）：320×568、360×640、390×664、390×844、820×1180、1440×900 一頁放得下，844×390 橫向需捲動；更新→連線→斷線→失敗、關掉更新視窗後再按會重新彈出、觸控滑動、鍵盤、減少動態；console 無訊息。未驗：實體手機。橫幅沒有連結，屬占位。
- 2026-12-28 使用者「文字小一點。讀取時的聲音移除」→ Tap to connect 字級 4.9cqw 改 4cqw（390 寬 19→15.6px），按鈕尺寸不變；更新進度不再播 loading 音，移除 SFX055 與原檔 SFX047。技能庫已查，無適用。
- 2026-12-28 使用者「電源開關版的更新彈窗也改成提示條」→ 移除更新彈窗與遮罩，改頂端黃色提示條，進度顯示在 Tap to connect 按鈕上；未更新按連線會先更新再自動連線。彈窗音沒有觸發點，移除 SFX042 與原檔 SFX044。技能庫已查，沿用簡約版做法。驗證（桌面 Chromium 模擬）：320×568、360×640、390×664、390×844、820×1180、1440×900、844×390，更新、更新中連點、連線、斷線、失敗、鍵盤、減少動態；console 無訊息，未驗實體手機。補正：簡約版原列的「更新中重複點擊」當時的腳本沒有真的點到，本次以強制點擊重測兩版，皆正確忽略。
- 2026-12-28 使用者附圖「圖2改成圖1形式」→ Tap to connect 由膠囊按鈕改成與 Tap to disconnect 相同的純文字；Tap to try again 同步，更新進度改百分比加細線。點擊範圍不變。技能庫已查，無適用。

## 2026-12-27｜v4 活動頁手機版

- EV-COVER-03。使用者補充「手機版本的活動頁」。總監指派②版面與工程／響應式版面，Codex 代辦。依原截圖限定在 v4 活動總覽。標題區及卡片的預留間距只在手機版隱藏，桌機恢復 EV-COVER-01 版面。保留讀屏標題、各活動主視覺、活動連結及每日簽到。
- 技能庫已查，沿用 evidence-method。②建置及差異檢查通過，總監檢視 390 與 1600 截圖。⑥重新量測三種外觀，手機寬 360、390、860 第一排均從 y=72 開始。861、1101、1600 均顯示原標題，1600 第一排回到 y=188。六組均有八張活動圖、八個連結及簽到入口，無橫向溢出。瀏覽器模擬，未測實體手機。

- 中央驗收。主線 `2f74941`，部署 #1148、素材驗證 #718 皆成功。正式站以 390 與 1600 寬確認標題分別隱藏與顯示，八張主視覺均載入。備份 `9babe83` 的 cms_system 目錄與主線程式提交一致。

## 2026-12-27｜v4 活動總覽頂部

- EV-COVER-02。總監指派②版面與工程／活動總覽，Codex 代辦。依截圖將「不用show上面那一塊」理解為活動卡片上方的星章、標題與副標。保留可供讀屏的多語標題、導覽和八張活動卡，移除總覽卡片舊插畫預留的頂部空間。
- 技能庫已查，沿用 evidence-method 同視窗對照第一排位置。②自檢建置與差異，總監檢視 1600、390 畫面。⑥複核三種外觀，寬度 360、390、1024、1440、1600 均有 8 張獨立圖片、8 個活動連結與簽到入口，無橫向溢出。第一排在 1600 寬由 y=188 移至 88，在 390 寬由 y=170 移至 72。另以本機模擬登入核對剩餘次數和截止日。未測實體裝置。

- 中央驗收與發布。程式 `588e193`，Pages #1147 與素材驗證 #717 均成功。正式網址以 1600 和 390 寬複核第一排位置、8 張圖載入、簽到入口及標題區隱藏。備份 `f61951d` 的 cms_system 目錄與該程式提交的 Git tree 相同。

## 2026-12-27｜v4 活動卡片使用各活動主視覺

- 工單：EV-COVER-01；總監指定②版面與工程／活動卡片圖片對應分支，Codex 代辦；⑥品質驗收由同對話完成製作後獨立重驗。
- 需求：使用者「每張圖要用該活動的視覺活動圖」。沿用 EVENTS 已登錄的八款 event 分享／封面圖，移除六款舊兔比 art 覆寫；首頁與活動總覽共用 eventCard。僅更新兩個入口的 JS 快取鍵，不改活動流程與狀態資料。
- 技能前查：已讀共用技能庫 README／cms_system 查表，採用 evidence-method §1–2，核對每張卡的活動來源、實際尺寸和裁切；本案為既有圖片引用修正，沒有新增美術。三 skin（琥珀／紫晶／藍寶）在 390／1600 寬驗證八張圖載入、來源與無橫向溢出；分享圖區使用 40:21 避免裁掉內嵌字標。
- 自檢／總監審核／QA：JS 語法、git diff --check；八張來源皆為各活動自己的 event 資產；六份桌機／手機截圖。首頁另含簽到卡，圖片對應只核對 [data-events] 內八款活動。
- 素材檢查：tools/assets.py check 已執行；稀疏 checkout 未取全站素材，因其他目錄缺檔而未通過，未修改任何圖片或 manifest。不宣稱全庫素材驗證通過。未測實體手機。
- 發布：程式 b096ca1 已推 main；Deploy GitHub Pages #1146、Validate asset standard #716 均 success。正式站八張活動圖載入與 20261227-event-art 快取鍵已核對。備份 littlebow11549/mootech 66fca43。

> v7 後續接手先讀 [docs/modules/v7-redesign/TAKEOVER.md](docs/modules/v7-redesign/TAKEOVER.md)。
> GPT／美術接手先讀 [docs/GPT_TAKEOVER.md](docs/GPT_TAKEOVER.md)，需求單索引在 [docs/art-requests/README.md](docs/art-requests/README.md)。

# cms_system — Codex／Claude 交接

**遊戲重製與未完成事項，新對話先讀 [docs/HANDOFF_GAMES_2026-12-25.md](docs/HANDOFF_GAMES_2026-12-25.md)。**

**喵來神掌 GUI 元件（正式）（AR-088，2026-12-26）。** 使用者 2026-12-26 核准，已是正式外觀；`?ui=old` 看回舊版。細節見該活動 `docs/DESIGN_SYSTEM.md` 第 8 節。已驗 320×568、390×844、844×390、1440×900，EN／KO／TH／ZH，暫停續玩退出、靜音、紀錄全部狀態、設定、商城、收藏、結算、抽寶、載入失敗、缺圖退回。改過 js／css 要跑 `tools/event-meow-palm/stamp.py`。未驗：實體手機

**狗狗波特 GUI 元件（正式）（AR-087，2026-12-26）。** 使用者 2026-12-26 核准，已是正式外觀；`?ui=old` 看回舊版。細節見該活動 `docs/DESIGN_SYSTEM.md` 第 8 節。已驗 320×568、375×560、390×844、844×390、1440×900，EN／KO／TH／ZH，單開、全開、Skip、大獎、空頁與 20 筆紀錄、散步挖寶回程、零次、靜音、減少動態、缺圖退回。未驗：實體手機 **庭園寶箱重做（2026-12-26）**也已是正式外觀：新箱子、開蓋、噴寶石，挖寶規則與音效不變。

**生存轉盤 GUI 元件與 3D 守衛（正式）（AR-086／AR-100，2026-12-26）。** 使用者 2026-12-26 核准，已是正式外觀；`?ui=old` 看回舊版。細節見該活動 `docs/DESIGN_SYSTEM.md` 最後一節。已驗 320×568、390×844、1440×900，EN／KO／TH／ZH，三種結果、十連、快速、略過、樓層 9→10→11、歸零、缺圖與缺模型退回。`verify-wheel-auto`、`verify-wheel-result-art` 的筆數斷言在修改前就不符（十連已改合併顯示）。未驗：實體手機

**魔幻卡包 GUI 元件（正式）（AR-084，2026-12-26）。** 使用者 2026-12-26 核准，已是正式外觀；`?ui=old` 看回舊版。細節見該活動 `docs/DESIGN_SYSTEM.md` 第 8 節。已驗 320×568、390×844、1440×900，EN／KO／TH／ZH，十連、單包、隱藏版、拖轉、取消、手動撕包、開完重來、紀錄翻頁、缺圖退回。未驗：實體手機。兔比與聖誕妹 3D 的最終模型尚未進 Git（各分支只有 `d716c78` 代表樣），等製作端歸檔。

**聖誕星願 GUI 元件（AR-083，2026-12-26）已換成正式外觀。** 網址加 `?ui=old` 看換裝前。做法與尺寸在活動 `docs/DESIGN_SYSTEM.md` 第 9 節；原稿在 `art/gui-2026`。已驗：320／360／390／412／430／1440 寬、EN／KO／TH、單抽、批次、歸零重來、大獎、靜音、缺圖退回、嵌入。未驗：實體手機。遊戲中心開的是 `littlebow11549/mootech` 的 main，換版要同步過去。
- 2026-12-26 沙漠寶箱 AR-089 寶庫 GUI 經使用者看過實機圖認可，已換成正式（網址加 `?ui=old` 看回舊版）；細節見該活動 `docs/DESIGN_SYSTEM.md` 第 8 節。
- 2026-12-26 使用者「反正就是把新設計換過去」「可以都上傳吧」→ 幸運轉盤（AR-085，V5 圖示）與甜點王國（AR-090）新 GUI 換成正式；`?ui=old` 看回舊版，缺圖整組退回。玩法、獎池、次數、聲音不變；實體手機未測。

**遊戲特效重做：無盡之戰疊加特效、巨獸戰招式、共鳴技變身守護獸（六位依定位各有普攻與技能，設定在 resonance.json beastForm.kits）、祝福／毒池／自爆／鎖定特效與變身強度調整，已推上 games `07fb0902`、版號 `20261225k1`。衛焰用畢方 3D 模型；其餘角色暫以守護靈原畫附身。等 GPT：AR-073 守護獸魔法陣（先 C1 畢方）、AR-076 守護獸模型 5 隻（原 AR-074 撞號已改；使用者指定由 Kevin 製作，先 B1 夔，不用使用者的 Tripo 點數）。無盡之戰特效已做完，勇氣超人兩招樣本（勇氣衝拳、超勇氣波）已推上 games `7d455bf6`，只在 `play.html?dev=all&fx=new`，待使用者確認後轉正。未做：其他遊戲。實體手機與石破實戰未驗證。紀錄在 games `docs/handoffs/2026-12-25-additive-fx.md`。** **第二版樣本**（games `85797199`、版本鍵 `20261225ez`）：打擊改巨靈戰橘紅爆擊、光效全加色、速度線、震動與擊中閃光、普攻到大招五級遞增；使用者確認後已轉正式預設（games `10deee97`、版本鍵 `20261225fa`，`?fx=old` 看舊版）。未驗證實機幀率；下一步衝啊小巴隊長、星之旅途特效。

**無盡之戰守護獸魔法陣（2026-12-25）。** 六位全部使用者認可，已設為正式預設（版本鍵 `20261226c1`，網址加 `?circle=old` 切回舊法陣）。石破尚無 3D 模型不能上場，法陣已備好。未驗：實體手機。製作原始碼與總覽圖在 games `docs/art-requests/refs/war-magic-circles/v3/`。

**遊戲與活動改動帶回 CMS 的盤點（2026-12-25，只盤點，未動工，等使用者選項目）。** 量測為本機、390 寬。
- 建議先做：①複製按鈕在複製失敗時仍顯示 Copied（v1.5／v2／v3 推薦頁已重現，封存三版需登入未測；程式寫法相同）②v3 商城手機版內容貼齊左緣（標題 left=0，其他版 12～20）③首頁載入量 v1.5 8.4MB、v2 4.5MB、v3 3.9MB、封存 4.3～5.0MB，v4 1.7MB ④v4 活動頁彩虹慶典標 12/24 截止，活動本身寫 12/31。
- 可選加值：⑤簽到蓋章演出 ⑥會員升級／領獎慶祝（沿用 celebrate.js）⑦活動卡封面換新特效畫面 ⑧活動 iframe 全螢幕。
- 不建議帶回：戰鬥特效、震動、速度線、遊戲 GUI、每日 50 抽規則。

**七款抽獎活動開獎特效第二版（2026-12-25，使用者「方向可以，繼續做」）：每款依主題各自演出，取代被退回的共用爆炸版。**
- 卡牌兩款：`event/shared/unbox-3d/js/foil.js`，設定 `foil: 'cosmic'`（魔幻卡包：撕口漏光、鐳射箔、星座）／`'candy'`（彩虹慶典：珍珠粉彩箔、愛心）。讀卡面原圖決定哪裡反光；參考的 pokemon-cards-css 為 GPL-3.0，只取原理，未使用其程式碼。
- 其餘五款：`event/shared/glow/glow.js` 以 `data-theme` 選演出：stage 幸運轉盤（舞台燈、中獎格亮起）、neon 生存轉盤（霓虹描邊、○△□）、treasure 寶箱（箱口漏光、寶石折光，位置由 `scene.mouth()` 每格投影）、star 聖誕（樹頂星光滑到禮物、雪晶）、bubble 波特（泡膜破開、小泡泡與腳印）。
- 獎品視窗打開時呼叫 `EventGlow.settle()` 讓壓暗與轉盤光退場。`?fx=old` 與減少動態不播 glow；減少動態時卡面為靜止箔面。秒數、機率、扣次、版面未動。
- 已驗：七款實抽、自動十連（兩款）、大獎慶祝、減少動態、桌機、`verify-event-embeds` 全過、隱藏卡包。未驗證：實體手機幀率與觸感；波特挖到寶物、單顆泡泡的新光效；寶箱十連開的揭曉畫面。
- 使用者提過轉盤「Fast／Shop Now」按鈕造型與同寬，隨後表示這裡不是特效，本對話未改按鈕，留給別的對話。

**勇氣超人的小天使、惡夢超人專屬招式發光特效（2026-12-25）已推上 games `f6484610`，為預設畫法，`?fx=old` 可開回舊特效。** 傷害、範圍、招式秒數不變；交接在 games `docs/handoffs/2026-12-25-brave-guy-glow-fx.md` 最後一節。實體手機幀率未驗證。

**星之旅途戰鬥發光特效（2026-12-25）已設為 games `04_idle_party/` 預設，`?fx=old` 可開回舊特效。** 四級由小到大、全部疊加，36 位角色各有顏色；交接在 games `docs/handoffs/2026-12-25-star-journey-glow-fx.md`。實體手機幀率未驗證。下一步：勇氣超人的小天使與惡夢超人專屬招式，再來六款抽獎活動特效。

**衝啊小巴隊長發光特效（2026-12-25）使用者已核准，已轉為 games `01_memory_crash/crew/` 預設，`?fx=old` 可開回舊特效。** 六級由小到大、全部疊加、含速度線與震動；交接在 games `docs/handoffs/2026-12-25-pug-crew-glow-fx.md`。實機未驗證。下一項：星之旅途特效。

## 2026-12-25｜商城按鈕與上方同寬、快速鍵換材質圖（使用者看圖後核准上線）

- 使用者原話：「這個按鈕要符合遊戲風格 跟上方同寬」「每一款都要一起調整」。
- 幸運轉盤、生存輪盤：`#btnShop` 與「自動／快速／略過」整排同寬、高 54px，底圖改三段式拉伸；`#btnQuick` 由平面色塊改為材質圖（關、開各一張，由同活動主按鈕衍生，IMG039／040、IMG037／038）；`#btnAutoSpin`、`#btnSkipSpin` 取消 170px 上限，電腦版整排滿寬。
- 魔幻卡包、阿拉丁寶箱、甜點王國：`#btnShop` 與 `#btnAction` 同寬同高。
- 聖誕星願、波特驚喜原本已同寬同風格；喵來神掌沒有商城按鈕，未改。
- 規則寫在 `event/shared/buttons/README.md`。

## 2026-12-25｜八款活動設計系統基準（DS-01）

依使用者要求，整理 [event/DESIGN_SYSTEMS.md](event/DESIGN_SYSTEMS.md)；八款各一份 `docs/DESIGN_SYSTEM.md`，取現行 HTML、CSS、config、素材表、既有鎖規與交接，保留舊規格。包含色彩／字體／間距、造型材質、元件狀態、響應式、多語、音效動效、可及性與驗收。本次只新增文檔，未變更遊戲程式或媒體，未實測真機與視覺認可，未手動發布；下一次修改先讀對應 DS，再以最新實際畫面核對。

續接提示詞「從八款活動 DS-01 接手：先查共用技能庫與本 repo 鐵則、event/DESIGN_SYSTEMS.md、目標活動 docs/DESIGN_SYSTEM.md 和現行來源，保留已定案設計。新改版另立工單，實際畫面驗收後才能發布。」


遊戲中心十款遊戲 QA 盤點（2026-12-24）：只蒐集，程式都沒有改。234 項清單在私人頁面 https://claude.ai/artifact/3WxYoyaPJ6h93R7x94driJ ，十份完整報告（含程式位置）存在同一頁的 `reports/`。修、優化或不修由使用者逐項決定，收到結果前不要動手。未測實體手機與 Safari。

[聖誕星願](event/20261204_christmas_star/index.html)人物反應（2026-12-24）：
- 按下抽獎，待機動作在 160ms 內收回共同站姿並接期待；期待動作循環到開獎，開獎立刻接歡呼。歡呼不會被截斷，排隊中的舊動作會被最新一次取代。
- 現役 11 段圖集改為 600×750 一格重新壓縮，三段呼吸待機由 48 格取 24 格；高畫質原圖集在 `source/images/christmas_star_SRC012_hq-atlases`，改圖從那裡出。
- `ChristmasActor.keep()` 預先解碼下一次的期待、歡呼與呼吸，其餘釋放。載入畫面最多多等 4 秒，等第一段期待。
- 模擬量測（按下到期待開始）：快速網路 0.4～1.5 秒→0.2 秒內；三次抽獎的人物圖 40 MB→9 MB。未測實體手機。

[每日補充](event/shared/daily.js)與[共用獎品](event/shared/hub-prizes.js)（2026-12-24），兩者只在 `?from=game-center` 生效，CMS 版不變：
- 每日補充：六款每跨一天（玩家裝置日期）+10，上限 50，超過的不保留；喵來神掌補遊戲幣，不動 CREDIT。「用完再領 50」原樣保留。
- 獎品：幸運轉盤、生存轉盤、魔幻卡包、聖誕星願改用狗狗波特的七種獎品、圖示與機率，愛心會退還該抽。爪印章在波特是挖寶，這四款沒有挖寶，改列三獎。獎品版本不同，舊的遊戲中心紀錄會重置並重發 50 抽。
- 未測實體手機。

[Android 全螢幕](event/shared/fullscreen.js)（2026-12-24）：從遊戲中心開啟的六款活動，第一次點畫面就進全螢幕；玩家自己退出後不再強制。瀏覽器換頁會退出全螢幕，所以每款入口各自載入本檔。CMS 內嵌與 iPhone 不變。`littlebow11549/games` 的 `assets/js/fullscreen.js` 是同一份，改動要兩邊同步。未測實體手機。

[喵來神掌：遊戲中心版派對可用 CREDIT 買](event/20261223_meow_palm/docs/HANDOFF.md)（2026-12-24）：只在 `?from=game-center` 生效，遊戲幣先扣、不足用 CREDIT 補；一般 CMS 版規則不變。未測實體手機。

[鼠大哥／美女喵高解析原始骨架母版交接](event/20261223_meow_palm/source/3d/meow_palm_SRC046_lady/original-rigged-restore/README.md)：使用者 2026-12-24 要求先提交。兩個未減面原始 GLB，18 關節本機蒙皮、無損 zstd 封裝；原始貼圖、幾何及 UV 保留，附逐頂點驗證與渲染。非 Tripo Auto Rig；正式遊戲、R2／舞群 LOD 及玩法未變，Claude 接入及手機效能待驗。

[SRC052 R2／053／054 與 SRC051 R3 同批更新](event/20261223_meow_palm/docs/HANDOFF.md)：使用者已核定連續紀錄畫面、短貓印票券、四支聲音、戰中金色箭頭及昨晚 R3 材質，保留玩法、木紋、Claude 最新架構。見 build 1c40ede8e3、實際瀏覽器證據與原稿；正式入口含 CMS 與 Game Center mirror。

[SRC048 三件好道具細緻貼圖版](event/20261223_meow_palm/source/3d/meow_palm_SRC048_items/README.md)　使用者 21:48 指示先交；時間／MP／加分三件 2464／1324／888面、512 PBR 貼圖，三場局部驗證已完成，已接入遊戲，實體手機驗收待辦。

[SRC044 載入與視角鍵修正](event/20261223_meow_palm/source/images/meow_palm_SRC044_loading-view/README.md)　使用者確認無大框／無紅牌載入和深藍雙態視角鍵；已套入本架構分支 main.css，待 Claude 發布時更新 build，三場四語、回選關／失敗重試／三視角重驗，正常正式站及手機仍待驗；本次未推 main。

[SRC043 視角切換 ICON 修正](event/20261223_meow_palm/source/images/meow_palm_SRC043_viewkey/README.md)　重新設計光學鏡頭與第一人稱準心，保留金屬圓框與三視角。架構本機 trial=43；未發布。

[第37批精修 R2](event/20261223_meow_palm/docs/CABINET_37_R2.md)　候選倒數精修與三場/四語試接、有聲實戰、V10/流星待接；未發布。

[第 37 批補件](event/20261223_meow_palm/docs/CABINET_37.md)　SRC037、038、039、041。機台、商城、戰鬥框、招式按鈕、踢腿腳模、低面模型與倒數音。架構分支本機 trial=37，未發布。


[SRC036 第 29 次盤點](event/20261223_meow_palm/docs/FIELD_36.md)　本機 trial=36 接入喵喵 V10、三場環境與載入圖，附有聲實戰、雙指測試和六槽缺圖表。舊試玩 32～35 已撤，待真機與使用者驗收，未發布。


[SRC035 第 28 次盤點](event/20261223_meow_palm/docs/STRIDE_35.md)　架構分支以 trial=35 試接喵喵 V10。含髖踝、尾部、步態、橫掃、V9 對照、526 個動作樣本與練武場有聲錄影。保留 trial=34 及 0／50／100 MP。待真機與使用者驗收，未發布。


[SRC034 第 27 次盤點](event/20261223_meow_palm/docs/MIAO_34.md)　架構分支以 trial=34 試接喵喵 V9。含手腕、四趾、眼皮眉毛、走跑、橫掃踢腿、練武場有聲錄影與近景檢閱。保留 SRC033 及 0／50／100 MP。待真機與使用者驗收，未發布。


[SRC033 第 26 次盤點](event/20261223_meow_palm/docs/WORLD_33.md)　架構分支以 trial=33 試接練武場、街頭、森林。含有聲錄影、固定岸邊鏡頭及材質清單。保留 SRC032 的視角與 MP 規則。待真機與使用者驗收，未發布。


[SRC032 第 25 次盤點](event/20261223_meow_palm/docs/TRIAL_32.md)。PC 按 V 切視角，觸控僅顯示圖示。費用 0／50／100 MP。架構分支以 trial=32 試接流星光刃與前景遮擋。以下為歷史紀錄，候選未發布。

**美術同步回執**　Codex 0a08a12 已收進 [Claude 12fe393](https://github.com/mootech-asia/cms_system/commit/12fe393fd9d2cac990393e4f41580cb3d22d5826)。以 a5e358c 第十輪控制為準，保留 FPS 瞄準、戰中切視角、10 m 射程與按鈕彈跳，不恢復 Explore。同步 028 修正及 029～031 原稿、機台樣式、試玩與證據。架構端 482 項素材及 86 組原稿通過檢查。巨靈原音暫存 SRC030 的 packed/，避免撞用 SFX017。未改架構程式或啟用素材，喵光波 50 MP 及場景套用待恢復，未推 main。

[SRC031 第 24 次盤點](event/20261223_meow_palm/docs/COURTS_31.md)。對照 Claude 8b2bffd。三場精修、橘色喵掌波持續放大、藍色喵光波、返回鍵與加幣鍵。0／50／100 MP。暫停新製作，候選未發布。

[SRC030 第 23 次盤點](event/20261223_meow_palm/docs/CONTACT_30.md)。單發喵掌波改用深度測試與 Screen 濾色。喵亂打使用五份指定動效與巨靈命中原音，含黑白閃光。0／50／100 MP，候選待驗。

[SRC029 第 22 次盤點](event/20261223_meow_palm/docs/SCENES_29.md)。三場、金箱、倒數、返回選場與搖桿。按鍵由左至右為 0、50、100 MP。候選待驗。

[SRC028 第 21 次盤點](event/20261223_meow_palm/docs/FPS_28.md)。原配置，準心單發免 MP，橫掃踢腿 50 MP，金色喵亂打 100 MP。候選未發布。

[SRC027 練武場近身打擊與第 20 次盤點](event/20261223_meow_palm/docs/GYM_27.md)。以 8a1fc7c 試接毛流、板材、金屬與命中破碎。待驗收，未發布。

[練武場打擊、原聲帶與第 19 次盤點](event/20261223_meow_palm/docs/STRIKE_25.md)。保留先前候選與四首配樂。

[MP-02 練武場實戰與三場核定介面試接](event/20261223_meow_palm/docs/SCENES_24.md)。SRC024 取代 SRC023 作為目前場景比較版本，保留前版，不發布。

[MP-02 三場實機對照與待修項目](event/20261223_meow_palm/docs/SCENES_23.md)。以核定預覽圖為最低標準，對照波特實際遊戲。SRC023 僅供試接，未驗收，未發布。

[喵來神掌 MP-01 V7 試玩、錄影與缺項](event/20261223_meow_palm/docs/MP01_V7_TRIAL.md)。SRC021 為隔離候選，沿用 SRC020 原稿，尚未核定或發布。

## 2026-12-24 兩款轉盤與活動共用修正

- 依使用者核定的問題清單，完成幸運轉盤、生存轉盤與共用層：遊戲中心版獨立存檔（`_hub`，沿用舊進度）、按下即存結果、分頁同步、伺服器日期、常駐規則與機率、日文、分享入口、收藏累計、連抽合併紀錄、可停止的自動抽與快速模式、略過後指針對位、最小盤面 240px、生存轉盤每 10 次過一層加 1 抽。「再玩一輪」與遊戲中心版的假名單已移除。
- 新增 `shared/strings.js`（共用文案與日文）、`shared/celebrate/`（大獎演出，三級與二級）。大獎演出待使用者看效果後複查。
- 未完成：聖誕、卡包、波特、喵來神掌尚未套用上述共用功能（只受到抽獎名單與日期移除、規則替換影響）；遊戲中心連結尚未帶日文；繁中字標、生存轉盤角色慶祝動作與音樂等 GPT。
- 使用者新方向：記憶水晶、勇氣超人場景、星之旅途走重製，無盡之戰補完剩餘關卡，先提規劃再開工；全部完成後盤點哪些適合帶回 CMS。
- 四款重製第一批（使用者 2026-12-24「開工吧」）：衝啊小巴隊長（系列名；第一篇：宇宙魔幻水晶篇，原暫名巴哥星晶隊）可玩樣本已推 games `c21fd545`（`01_memory_crash/crew/`，預覽、不在遊戲中心），等使用者試玩；無盡之戰 26 項修正上線 games `8ba91f78`；3-1 迷宮已推 games `9d5ef706`（場景模型已由 Blender Python 自製並換上（games `445940c2`），AR-068 只剩環境音；3-1 介面已統一；手機橫放是否開放待使用者決定）；勇氣超人 34 項已合併推上 games（33 項改程式，brave21 確認後不改；3-3 變太容易，等使用者決定）。字標需求 AR-067、3D 角色 AR-066 待 GPT。
- 轉盤批次已發布（main 51c26c4d、備份 86829e49，兩邊部署成功）。兩款轉盤各跑過語系／尺寸截圖與操作流程；實體手機未驗。
- 3D 角色需求 AR-066（太空巴哥、兔比、聖誕女孩）在 games 倉庫 `docs/art-requests/2026-12-24_3d-characters.md`，巴哥先做代表樣。兔比與聖誕女孩完成後放 `event/shared/hosts/`。
- 四款重製規劃已交使用者確認，未點頭前不開工。

## 2026-12-23｜喵來神掌接 SRC029～031，標準 FPS 操作上線

③⑤ Claude 併入 `2906f29d`：三場景、光影、材質、喵掌波與喵亂打特效、倒數與返回鍵；喵光波改 50 MP；滑鼠瞄準、戰鬥中切視角、果凍按鈕；首頁主視覺加速度線。推 `claude/meow-palm-architecture` 與 main。真實手機未測。見[交接第十一輪](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌 Codex 原稿已同步

已讀 Claude a5e358c，收錄 Codex 0a08a12 的 SRC028 修正、SRC029～031 三場、介面與特效。只交付素材，不變更第十輪行為，不推 main。[接收清單、分工及未驗項](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌暫停開發，與 Codex 同步

標準 FPS 操作、戰鬥中切視角、果凍按鈕在 `claude/meow-palm-architecture`，未推 main。喵掌波 0、喵光波 50、喵亂打 100 MP，以 Codex 版本為準；架構分支的喵光波仍是 0，SRC029／030 尚未併入。見[給 Codex 的同步點](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌整合 SRC024～028，兩種視角

③⑤ Claude 在 `claude/meow-palm-architecture` 併入 `bb60b302`：準心單發普攻、免費橫掃踢腿、100 MP 喵亂打、第一／第三人稱、三場與箱體精修、核定局內框、四首配樂、暫停面板「回到選單」。使用者指示推 main 試玩。真實手機未測。見[交接第九輪](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌上線：九個前台、六個 Studio、CMS 商城

使用者同意第 08～16 批美術設為正式並推 main。各前台新增 `meow-palm.html`，選單排最前；CMS 商城可拿試玩遊戲幣，不扣款。細節、測試與未完成項見 `event/20261223_meow_palm/docs/HANDOFF.md` 第八輪。真實手機未測。

## 2026-12-23｜喵來神掌試接 12～15，結算、抽寶、收藏與打擊

③⑤ Claude 在 `claude/meow-palm-architecture` 試接第 12～15 批：結算、開箱、收藏櫃與成套換獎、三場精修、練武場走動、箱鼠與命中演出。美術只在本機 `?trial=15` 出現，正式換獎清單是空的。模擬測試通過，真實手機未測；第 16 批與 MP-01 V7 只併原稿未接。不推 main、不發布。見[交接](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌試接 11 商城，載入畫面與開局倒數

③⑤ Claude 在 `claude/meow-palm-architecture` 併入第 11 批並試接商城，新增載入畫面（可取消、可重試）與 3-2-1 倒數，並修正開局扣款回覆遺失、慢速網路載入必失敗、滑動後 START 偶爾沒反應。美術只在本機 `?trial=11` 出現；購幣仍是模擬。模擬測試通過，真實手機未測；不推 main、不發布。缺件見[交接](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌試接 09、10，自由走動與紀錄版面

③⑤ Claude 在 `claude/meow-palm-architecture` 試接街頭、森林、四語字標與紀錄介面，新增自由走動、360 度轉向、移動中出掌及不扣 CREDIT 的參觀。只在本機 `?trial=10` 出現，正式設定未開。紀錄仍是本機模擬並標示例。模擬測試通過，真實手機未測；不推 main、不發布。缺件表見[交接](event/20261223_meow_palm/docs/HANDOFF.md)。

## 2026-12-23｜喵來神掌試接 07、08，主選單與紀錄

③⑤ Claude 在 `claude/meow-palm-architecture` 把第 08 批機台元件與練武場模型試接到主選單、投幣、選場，新增紀錄、收藏、玩法、設定頁，並重做文字樣式。玩法未動。試接美術只在本機 `?trial=08` 或 `07` 出現，待使用者確認；真實手機未測；不推 main、不發布。缺圖表與待決事項見[交接](event/20261223_meow_palm/docs/HANDOFF.md)。
## 喵來神掌第 16 批｜三招與速度線

[SRC019 有聲預覽與接線說明](event/20261223_meow_palm/docs/ART_16.md)。22–24 試接，喵光波由左後腿橫掃出刃。代用腳掌待換骨，未發布。

## 喵來神掌第 15 批｜木箱、金箱、老鼠與打擊演出

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC018。見[三份模型、巨靈圖集來源、接線及有聲影片](event/20261223_meow_palm/docs/ART_15.md)。請連同 impact.js 套用，只在回合 hit 事件播放。維持原有架構，尚未發布。

## 喵來神掌第 14 批｜三場精修

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC017。見[模型、材質接線與試看](event/20261223_meow_palm/docs/ART_14.md)。三場可走動及轉向。請連同 ambience.js 試接，正式架構與碰撞交由 Claude 整合。

## 喵來神掌第 13 批｜紋章收藏與兌換

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC016。見[試接、回執與有聲錄影](event/20261223_meow_palm/docs/ART_13.md)。獎品與門檻為展示設定，正式端仍由 Claude 接線。

## 喵來神掌第 12 批｜結算與抽寶

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC015，含 Blender 箱體、17 格輸出、四語試接與有聲影片。見[第 12 批](event/20261223_meow_palm/docs/ART_12.md)。抽寶為既有測試序列，未改正式遊戲。

## 喵來神掌第 11 批｜購幣商城

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC014。見[商城試接與測試紀錄](event/20261223_meow_palm/docs/ART_11.md)。保留遊戲中心購幣分工，僅本機錢包試接，未改正式遊戲。

## 喵來神掌第 10 批｜遊戲紀錄查詢

④ Codex 在 art/meow-palm-archive-06 歸檔 SRC013，沿用第 09 批隔離試接。參閱[第 10 批接線](event/20261223_meow_palm/docs/ART_10.md)。示例資料待 Claude 接入真實紀錄，未修改正式遊戲。


## 2026-12-23｜喵來神掌第 09 批

④ Codex 在 art/meow-palm-archive-06 依 event-workflow、design-production-3d 及 h5-game-production 試作兩座 3D 場景、自由走位及四語機台字標。見[素材、試接與驗收](event/20261223_meow_palm/docs/ART_09.md)。未改正式遊戲。待韓泰校對、視覺與真機驗收。

## 2026-12-23｜喵來神掌 07、08 隔離試接

④ Codex 依 event-workflow 與 d731b15 歸檔 SRC009、010，保留正式程式及原稿。見[雙版本、收件與缺槽](event/20261223_meow_palm/docs/ART_TRIAL.md)。07、08 已試跑練武場，08 驗證 143 項通過、13 提醒、0 不合格。待三個模型、手機效能、視覺確認及 Claude 接線。

## 2026-12-23｜喵來神掌機台試作 07

④ Codex 延續 881ac81 及 event-workflow，在 SRC008 交 17 個獨立元件、無字主圖與重製立體字標，見[交接](event/20261223_meow_palm/docs/ART_NEXT.md)。臨時套入四語，intake 81 項通過。未改遊戲程式，待美術確認與短螢幕實機驗收。

## 2026-12-23｜喵來神掌美術歸檔 06

④ Codex 在 art/meow-palm-archive-06 依 Claude 0a92fd2 及 event-workflow 歸檔[六組原稿](event/20261223_meow_palm/docs/ART_HANDOFF.md)。限 source、文件及登錄，保留 Claude 程式及其 SRC001 音效。
第 06 批 93 檔逐一比對，歸檔 124 項校驗及兩層素材檢查通過。待接線與實機驗收，下一批補介面獨立圖。

## 2026-12-23｜新活動完整入口美術鐵則

使用者指示「這些製作素材有要寫到鐵則裡。未來做新活動時。美術製作也要包含這些部分」。CLAUDE.md 第 13 條及 event-workflow 現已要求所有新活動在美術需求單就列齊六個入口原稿槽位（無字 icon、直橫獨立主視覺、繁中／英／日官方透明 logo），以及原有玩法與分享／操作狀態素材；精確構圖與 QA 規格見 [遊戲中心 §0.1](https://github.com/littlebow11549/games/blob/070c50a54dfe4dc596c6055744a5693e084b6c96/docs/GAME_DEV_PROCESS.md)。原稿復用、代表樣使用者確認、全批自檢、獨立套版與 QA 順序不變；本次只更新規則文件，未更動活動程式、美術檔或正式入口。

續接提示詞「新增活動先讀 CLAUDE.md 第 13 條、event-workflow 及遊戲中心上架包 §0.1。在 DESIGN_TASKS／GPT_ASSET_BRIEF／DELIVERY_CHECKLIST 列齊入口六槽及玩法素材，核對已定案可復用項目，代表樣獲認可再量產。」

## 2026-12-23｜五款抽獎活動改為每輪 50 抽並上架遊戲中心

使用者「改成預設都有５０抽，抽完可以重來的機制」、「放到遊戲中心」。總監交 ③ 互動動效與 ⑤ 多語，⑥ 複核。沿用 event-workflow，既有主按鈕美術不換。

- 幸運轉盤、生存轉盤、魔幻卡包、聖誕星願、狗狗波特預設 50 抽。歸零後主要按鈕改為「再玩一輪 ×50」，紀錄保留。取代 BB-27「只有作弊模式能重置」。設定鍵為 `restartSpins`／`restartOpens`，未設定的活動（沙漠寶箱、甜點王國）維持原樣。
- 卡包 3D 場景仍最多展示 20 包，其餘 30 包存在 `player.reserve`，開一包補一包。隱藏卡包每 100 抽一次的規則不變，跨輪累計。
- 內容版本號更新，舊瀏覽器會重發 50 抽，先前的示範紀錄會清空。波特改用 `draws.v2`，挖寶上限每輪 3 次，按「再玩一輪」時已挖次數歸零（使用者 2026-12-23「每輪重置挖寶」），未用完的挖寶資格與保底進度保留。九個入口 porter32。
- `?from=game-center` 供遊戲中心連入：可用 `lang=zh`，並隱藏商城按鈕。CMS 內嵌不受影響。
- 遊戲中心在 `littlebow11549/games`（分支 `claude/fervent-ride-4h0vjm`）首頁。美術需求為該 repo 的 `docs/art-requests/2026-12-23_game-center_refresh.md`（AR-063），待 GPT 製作。
- 驗證：手機寬度實際抽到 0、再玩一輪、重新整理後次數仍為 50（波特以儲存值設為 0）。九個前台的幸運轉盤、生存轉盤、聖誕星願內嵌頁均為 50。verify-unbox-batch、verify-wheel-auto、verify-player-encoder 通過，前兩支依新規則更新期望值。未測實體手機，韓文與泰文未經母語審校。

續接提示詞「五款抽獎活動每輪 50 抽已接入，先核對 restartSpins／restartOpens 與波特 roundDraws，再接使用者設計的增加次數機制。」

## 2026-12-23｜BB-31 移除波特活動詳情卡副標

使用者「移除」，紅框標示活動圖下的「試玩 · 不扣點」。基準 9787f29。總監交版面與多語處理，QA 對照截圖及不同寬度。檢查九個活動入口，只有 v4/site/porter.html 在詳情卡輸出 evp.porterPreview。移除該段落及對應手機隱藏規則，桌面雙欄標題上下各留 16px。保留列表、側欄與其他活動使用的共用資源及商城說明。未改遊戲、扣點或登入邏輯。

沿用共用庫 E13 和遊戲 UI 適配檢查，不需新增美術、音效、遊戲技術或共用技能。Chromium 原版重現截圖，新版驗證繁中、英文、韓文及泰文在 390、1024、1280 和 1440 寬度下皆無該段落。實際載入活動圖和 CMS 外框，確認 iframe 目標仍為 porter30，未執行 iframe 內遊戲或實體手機測試。

續接提示詞「從 BB-31 接手，核對 v4 活動詳情卡僅有波特主圖與名稱，保留原有列表資訊及遊戲機制。」

## 2026-12-22｜BB-30 抽完後的波特對話框

使用者「禮物抽光的時候。狗狗流汗增加一個對話匡在流汗後方」、「你要這樣設計的話也要做多語系唷」。基準 e294317。總監交介面與動效整合、四語對照、⑥ QA 複核。沿用共用庫 E13、E29、E30、E34、E37、threejs-game-ui-designer 與 H5 試玩流程，方法同步 E40。這次僅需向量輪廓和文字，不替換既有 3D 骨架、音效、掉率與挖寶額度。

- 待機且餘額歸零才顯示奶油金邊框。定位沿用角色舞台錨點，框線在汗滴後方。框與文字一起入場，汗滴獨立循環。對話框不攔截手勢，點波特時整組暫退，散步、發獎、取得次數後隱藏。減少動態模式為靜態。英文 Woof… / No bubbles left!、繁中 汪嗚… / 泡泡都抽光了！、韓文 멍… / 방울이 다 떨어졌어!、泰文 โฮ่ง… / ฟองสบู่หมดแล้ว!。跟隨 CMS，不增加遊戲語言選單。
- Chromium 實景手機比例 WebGL 四語截圖複核，前景汗滴、臉與舉爪可見，沒有 GL 錯誤。額外以介面重播量測 320×568、390×788、844×390、1440×900，檢查四語字寬、標題間隔、歸零、補回、摸波特、減少動態及散步進出。motion-check、chances-check 與 batch-check 通過。未測實體手機，翻譯未經母語審校。九個入口 porter30。

續接提示詞「查最新共用庫與 E37～40，從 BB-30 接手。沿用原角色與 CMS 語言，檢查減少動態、四語零次提示、補回次數與散步返回，勿修改其他活動。」

## 2026-12-22｜BB-29 隱藏寶物音效

使用者「我不是說哇隱藏寶物的時候音效要換成我指定的嗎」、「作弊面板試開 用原本挖到寶的音效」。基準 0478454。總監交互動與音訊整合，⑥ QA 分開檢查行走和直接試開。修正先前把面板放置點位也當直接試開的判斷。用 E32、E33、E37、E38、threejs-audio-generator、web-games 及 H5 試玩流程。沿用指定 WAV，不需合成、改配樂、換 3D 或重做美術。

- 面板勾選直接試開才播放 SFX022 找到寶原檔。沒勾選時，放置不播挖寶聲，波特走到測試點播放 SFX023 button3026。一般走到已解鎖點同樣播放 SFX023，僅正常挖掘消耗資格。修訂 BB-27 對測試點的舊說明。未改掉率、保底、上限及其他活動。
- motion-check 與行動尺寸 Chromium 重播三條路徑。固定點位、注入可挖狀態並定位角色，檢查 Web Audio 實際 start 的緩衝區與次數。改前依序 3.003、3.003、2.194 秒，改後 3.003、2.194、2.194 秒。測試兩路不扣，一般只扣 1。未測手機喇叭。環境未掛載 iCloud 或當時上傳的 button3026.wav，保留 CMS 已核對的 3026 WAV，無法證明與新附件逐位元相同。

續接提示詞「先查最新共用庫 E32、E37 和 E39。BB-29 僅面板直接試開使用原找到寶音效，走到點位一律 3026。分開驗證音效與扣次，保留抽獎設定。」

## 2026-12-22｜BB-28 波特逐顆抽獎與庭園操作

使用者指定「票券 2%、紫鑽 5%、印章 8%、愛心 16%、金幣 29%、綠黃禮物各 20%」，並要求作弊數量與泡泡同步、移除 asset label、加速載入、波特壓著箭頭、點波特播放移動聲、Skip 符合活動。基準 fa760bb。沿用共用庫 T07、E15、E26、E34～37、threejs-scene-setup、scene-review、threejs-game-ui-designer 與 H5 流程。主流程整合場景、介面、抽取及載入，⑥ QA 獨立覆核產物、權重、分片及選取。保留原 GLB 與貼圖，無需重綁、換渲染引擎、引入特效庫或再製音檔。

- 取代 BB-27 固定七獎。每顆獨立，可重複。每顆愛心加回一次。連續 49 抽未中印章，下一抽保底印章，命中後重新計數。已挖與待挖合計最多三次，滿額後保留基礎掉率但不再保底或增加資格。這是瀏覽器試玩，無真實扣點、派獎或跨裝置帳務。
- 依餘額顯示 0～7 顆，額外次數保留。單抽和全開共用一次結算，演出固定當次快照，重複獎品分開顯示。移除換圖標籤。光圈與箭頭跟隨地面並接受深度測試。點波特先播放點地聲再接狗叫，拖動與靜音不觸發。Skip 換活動金橙按鈕，四語三尺寸檢查。
- garden-state.test.mjs 七項通過，含 10,000 點區間及保底跨批。chances-check、batch-check、pan-check、motion-check 通過，含 0～10 次、49 個多抽位置及 196 種單抽選擇。另以 Chromium 手機尺寸、真實 WebGL 場景和測試亂數重播三抽，確認票券與兩個黃禮物、紀錄相符、歸零與重置，GL 錯誤 0。原型測試先前抓住原亂數，已修正測試注入並重播。
- 提前請求雜湊分片，並行解碼場景和角色。分片順序、短檔重試測試通過。相同本機瀏覽器交錯各兩輪，到模型解析完成從 13946、14364 ms 降到 10179、11472 ms，均為 23 個互異分片。未量實體手機、外網首幀或 FPS。九入口升 porter28，僅變更本活動。

續接提示詞「查最新共用庫與 E37、E38，從 BB-28 接手。先重播跨批保底、多愛心、重複獎、零次、商城返回和地面箭頭。保留原角色與手機畫質，補實體機首幀量測。實際派獎須另做伺服器權威結算。」

## 2026-12-22｜BB-27 波特獎品、次數與共用作弊面板

使用者要求「作弊模式的介面要跟其他遊戲相同」、零抽煩惱、只有作弊模式能重置或去商城補充，以及票券大獎、紫鑽二獎、綠黃禮物普獎、遊戲幣、愛心再抽、印章挖寶。基準 efaaa32。總監沿用 20261118_blind_box 的 ev-panel、控制順序、配色與四語，共用商城既有手勢與尺寸規範。主流程負責狀態、商店與製作物，角色部門用原骨架加動作，⑥ QA 獨立查驗。採用 T07、E07、M22、E30、E34、threejs-game-ui-designer、角色動作與原生觸控。未換引擎、重綁模型、生成配音或更動其他活動抽取規則。

- 連點空白三下，在面板內調整與重置試玩次數、切換換圖標籤或測試隱藏泡泡。首次 7 次，確認抽取時結算，略過、返回、重載不重複給次數。零抽時仍能散步、挖已解鎖的寶物及點角色。角色低頭、歪頭、揉臉，尊重減少動態。原模型 960 組骨架及 120 組蒙皮取樣，未驗額外毛束碰撞。
- 維持既有七個固定示範位置，全開含一次愛心，淨減 6 次。印章與同一抽命中保底只算一次，已挖加待挖最多 3 次。印章、愛心的商城標籤暫採 rare，金幣 common，無新增掉率、金額、真實錢包或派獎。
- 九版本商城使用原四方案及獎品清單。新增 IMG040～050，沿用活動主圖及圖集。免費試用增加 1、12、30、50 次，依頁面每日上限，不計真實紅利或扣款。僅瀏覽器本地，未接跨裝置帳務。商城與活動均更新版本參數。QA 指出 v2 手機識別轉錯頁及短橫向裁切，已將活動指定到手機商城及移出直式畫面裁切區。
- 瀏覽器模擬試跑全開、愛心、票券、零抽、重設、試開隱藏泡泡。九個商城均測切換、試用數量與返回網址。保留 chances-check.mjs、motion-check.mjs、pan-check.mjs 及 garden-state.test.mjs。驗證限瀏覽器和重播，未實機測速，未串金流。
- 使用者追加「找到隱藏寶物的音效換這個」、「作弊面板試開 用原本挖到寶的音效」。一般挖寶成功才播放 SFX023，依指定共用來源沿用卡包 3026 WAV，與 CMS 同名 button3026 試聽檔對齊後波形相關 0.99983。未能直接比對新附件位元。面板試開與放置測試均使用 SFX022 原檔，不消耗正式尋寶機會。重播實際遊戲邏輯與 Web Audio，正常路徑 2.194 秒，兩個測試路徑各 3.003 秒。未修改卡包資產。

續接提示詞「查最新共用庫與 E34～37，從 BB-27 接手。先測各版商城返回、四語面板、零抽重載、印章及保底。保持原模型和試玩限制，若要實際發獎需另接伺服器權威次數、獎率與冪等交易。」

## 2026-12-22｜BB-26 波特滑動、入場配樂與效能

[滑動、載入、配樂驗收](docs/RELEASE_QUEUE.md#2026-12-22bb-26-波特滑動入場配樂與效能)。九個前台改載 porter26。保留靜音及瀏覽器限制，入場嘗試啟動原配樂，首次操作重試。

## 2026-12-22｜BB-25 波特讀取泡泡與落點箭頭

[讀取及落點驗收](docs/RELEASE_QUEUE.md#2026-12-22bb-25-波特讀取泡泡與落點箭頭)。九入口改載 porter25。讀取頁沿用場景同款金星泡泡，散步箭頭標記實際目的地。

## 2026-12-22｜BB-24 波特移除人聲

[無人聲版及驗收紀錄](docs/RELEASE_QUEUE.md#2026-12-22bb-24-波特移除人聲)。九入口同步移除預錄人聲、裝置朗讀與人聲備援。保留 14 項音效和 B 版純音樂。步伐改用 SFX021，波特點擊涵蓋待機、散步與結果頁。

## 2026-12-22｜BB-23 波特庭園點地與尋寶

[最新音效及續接說明](docs/RELEASE_QUEUE.md#2026-12-22bb-23庭園點地與尋寶音效)。已納入 SFX021、SFX022 兩個使用者指定原音。技能庫 E33 已同步。

## 2026-12-22｜BB-22 波特音樂與語系

[驗收、適用範圍與續接提示](docs/RELEASE_QUEUE.md#2026-12-22bb-22波特語系配樂及狗叫)。遊戲內不再提供獨立語言選單，九個 CMS 入口沿用上層語系。配樂與狗叫由右上角音效鍵控制。

## 2026-12-22｜BB-21 波特同步到九個前台與六個 Studio

[部署範圍、試聽、驗證與續接提示](docs/RELEASE_QUEUE.md#2026-12-22bb-21全版本活動入口與波特試聽)。每次新增活動請執行 `python3 scripts/check-event-menus.py`。後續聲音需求自動走共用技能庫 E32 及 E17。

## 2026-12-21｜GPT 美術交付 A12 第二批

[11 張交付明細和接圖注意](docs/art-requests/v4-a12-fill-gaps.md#第二批交付檔案) · `art/v4-a12-fill-gaps` · `8c15de81`。首批 3 張已獲使用者核可，本次交付 3 款付款、4 枚 VIP 和 4 張兔比頁首，依使用者指定的 3＋11 修正原單表頭。
總監與⑥審查通過。三外觀在 Chromium 360／390／1440 px 試排，另查 1920 px 側欄。④已登錄 29 個新檔。交付包收齊兩批 37 個素材。
待使用者驗收後再由②接圖並按發布批次處理。手機圖文分開，桌機等高靠右以免裁切。信用卡僅校樣，兩條 USDT 共用橘幣。未改頁面、實際通道、發布佇列或正式站。

## 2026-12-21｜A12 首批三張候選

[工單與八個素材檔案](docs/art-requests/v4-a12-fill-gaps.md#首批檔案) · 分支 `art/v4-a12-fill-gaps`，認領 `3e7e03fe`，美術 `c50e58a4`。銀行卡、VIP 3、每日簽到頁首已交。總監看過紫晶、琥珀、藍寶三外觀的 390／1440 px 本機套圖及 1920 px 側欄。⑥獨立核對 8 份素材、63 張校樣與交付包，素材清單檢查通過。
現有銀行卡顯示 36 px、帳戶徽章 72 px，簽到頁首是文字版。工單規格另以臨時套圖驗收。等待使用者確認方向後再製作其餘 11 個具名項目，另 3 個待釐清表頭與明細差異。A9、A11 暫緩項沿用先前決定。

## A9 非 icon 補件

[逐項盤點、原單 29 項及交付範圍](docs/art-requests/v7-a9-tubi-mascot-icons.md#原單-29-項盤點)。從已發布的 `23fb33ff` 與 A11 暫緩紀錄接續，工作分支 `art/v4-a9-non-icon`。原單已有 7 套遊戲封面和 2 套空態，另有 2 個分類 icon 的樣稿在 PR #71。這輪補五張封面及連線錯誤插畫。Treasure Hunt 在兩個既有 lab 設計頁可實看，其餘用途以 v4 元件校樣驗收，尚待對應遊戲與斷線狀態接入。十四個 icon 保留原狀。總監終審六張通過；⑥核對 12 個新檔、19 項交付包及兩個 lab 頁共三處 Treasure Hunt 引用。前台遊戲目錄維持原資料。使用者已核可這六張，排入 v4.2 批次發布，icon 繼續暫緩。

## v4.2 候選 · 獎池、F6、F10 與 A11 分類代表樣

分支 `art/v4-announcements-jackpot`，需求基準 `ca4a8f44`，美術依 [新版 guideline](docs/modules/v7-redesign/DESIGN_SYSTEM_V71.md)。使用者已核可的獎池 IMG1453 已接入候選首頁。F6 包含五個遊戲頁的搜尋／收藏、八個頁面的紀錄篩選。F10 把捕魚列表的八款 SVG 佔位改成八款專畫封面，保留 50 筆原有順序與八槽輪替。詳細分工與素材在 [F6／F10 工單](docs/art-requests/v7-a9-tubi-mascot-icons.md#v4-新版-guideline-延續工單--f6-與-f10)。

總監以真實面板及縮圖審查 F6、F10 與獎池。⑥獨立驗證 390／1440 px 篩選、清除、收藏、獎池 CTA；捕魚四語搜尋、20→40→50、全部圖片解碼及 16 個素材指紋。中央另在 360、390、768、1024、1440、1920 px、三套外觀檢查圖槽與版面。

[A11 首頁分類](docs/art-requests/v7-a11-category-icons.md) 為 v4.2 新收第七項。首批熱門／捕魚以三外觀的 48 px 首頁實卡通過總監與⑥審查。⑥另核對六份透明圖、編號及交付包的 28 份資產。使用者隨後指出首輪風格不合，並指示暫緩整張 A11；首頁沿用既有圖示。[發布佇列](docs/RELEASE_QUEUE.md)保留獎池、F6、F10 的原單號。

## v7 A10 十項角色套版

使用者已核可八張頭像、登入及 VIP 的第二版。總監派②版面工程由中央承辦。整合提交 `5bcb9f64` 基於 `c05650e4`，在實際首頁大獎表、共用登入對話框及 ≥1880 px 的 VIP 側欄套用角色。榜單為展示八張頭像而新增三筆示意紀錄。詳見[實際元件規格](docs/art-requests/v7-a10-tubi-costume-system.md#第二版接入-v7-實際元件)。

總監審過 390／1440 px 的榜單、登入以及 1920 px VIP。⑥在 Pages 打包預覽獨立驗證 12 張圖逐位元符合核可版，另檢查中、英、韓、泰文版面、短視窗側欄捲動、登入／註冊切換、錯誤提示與取消／關閉。此次交付在 `integrate/v7-a10-portraits`，等候使用者預覽，未從此分支部署正式站。
## A9 首批遊戲封面收件

[工單內有兩張 PNG 原稿與 WebP](docs/art-requests/v7-a9-tubi-mascot-icons.md#兩張遊戲封面原稿補交)。分支 `art/v7-a9-cover-masters`，原稿提交 `deb1a912`。Diamond Vault 與 Royal Roulette 已交由總監審過，兩款均採素面背心兔比與漂流宇宙設定。本輪只交兩封面待使用者認可；熱門、真人及沒有紀錄另依 A9 工單追蹤。當前頁面仍沿用既有封面引用。

## v7 A10 兔比美術交付

使用者已核可獎池與聖誕星願首批 2 張，委製其餘 15 張並要求改善按鈕與背景。④已交付五張活動、八張頭像、登入及 VIP 各一張；總監視覺審核、⑥獨立驗收通過。15 PNG 與 15 WebP 皆已登錄於素材清單。中央交付 [互動審圖頁](docs/art-requests/previews/a10/index.html) 與[需求單、各圖尺寸和壓縮交付對照](docs/art-requests/v7-a10-tubi-costume-system.md)。390 與 1440 px 套版和 1920 px VIP 右欄已於本機 Chromium 檢視。本批待使用者驗收，正式首頁尚未套用。A9 仍依原單追蹤。

十項第二版沿用初稿 `477dbe66` 的用途與素材編號。八張大獎頭像重新取景、調整手勢與耳向，登入／VIP 分別加入可獨立交付的氣閘艙與觀星艙。中央檢查 48 px 榜單、390／1440 px 登入及 1920 px VIP 右欄；總監終審與⑥獨立複核通過。使用者可從[第二版十項審圖頁](docs/art-requests/previews/a10/index.html#portraits)切換原尺寸檢視，等待本次使用者驗收。

## 2026-12-14｜Lucky Wheel 正式入口的兔比背心

- 使用者提供 Skip 旁胸口仍有公司標的實景。總監指定④複用已審五份原圖，②／③由中央承辦入口套用與版本更新，⑥獨立驗收。依 event-workflow 追實際圖槽，依 character-motion-rabbit 核對四段全姿勢動畫。
- `729c697` 更新轉盤的載入海報、待機、轉動、揭曉、未中獎及原稿，五份角色素材與海報預載採用同一新版本。六個活動的影響範圍列在 [event/README.md](event/README.md#兔比背心影響範圍)。
- 中央已以手機 390 px、桌面 1100 px 對照發布前與修正版，在活動頁實際執行 Spin、Skip、關閉揭曉；亦由 v7 桌機入口觸發轉動。總監審核與⑥獨立驗收通過。⑥重走待機、轉動、Skip、結果及回到待機，核對五份檔案指紋與四段動畫各 47 幀／2 秒，另驗其餘五活動入口無載入錯誤。歷史轉盤交付表中五項原待辦仍維持原狀。

## 2026-12-14｜v7 方向 A「深色產品型」：32 頁上線

- 使用者選方向 A（Roobet／Stake 型），同意設計稿 `v7/site/lab/app/` 後要求補齊 v6 全部頁面與表格。
- 上線提交：`e1bd0b15`（第 1 批 16 頁：外框、7 頁紀錄表格、金流與會員頁）、`20126160`（第 2 批 16 頁：遊戲、體育投注單、6 活動 iframe、簽到、優惠、商城、關於）、`08b30419`（刪頁尾博彩提示；`event-runtime.js` 認得 v7，v7 活動內商城鈕改到 v7 商城）、`11259147`（內容寬到 1600px，≥1880px 出現右側欄：VIP、我的活動、即時大獎）。
- 驗證：32 頁 × 390／1440／1920，console 0、≥400 回應 0、無橫向溢出；6 個活動 iframe 商城鈕都導到 `v7/site/mall.html?event=…`，v6 仍導到 v6。互動點擊由兩個代理逐頁完成（第 1 批 81 情境、第 2 批 93 項），中央重跑全頁掃描。部署 run 49260773559 success。
- 佔位：登入註冊、儲值提款送出、收藏、簽到、客服、投注單「前往投注」、開始遊戲只寫本機或顯示提示。
- 未驗證：實機 Safari、其他 skin、慢網路；about 新寫的 en/ko/th 未經母語審。
- 下一步：A9 兔比代表樣（缺真人圖示、空狀態、兩張封面原稿）交齊後給使用者驗收；舊未引用素材 IMG1201／1202、1205–1207、1281／1282 待決定是否移除。

## 2026-12-14｜宇宙卡包上封口去標

- 依使用者截圖移除紫色一般包、黑金隱藏包上封口下方的公司標與光暈，保留金色星芒、弧線和宇宙箔面。兩張上線貼圖與原稿見 `2042b08`。入口與貼圖版本為 `20261214-seal2`。
- 總監審閱兩款實際卡面並放行。⑥ 在 390×844 Chromium 獨立驗證一般及隱藏條件，兩張貼圖 HTTP 200，指紋符合清單。另核對其他包面、四個商城圖槽與分享預覽。
- 使用者授權驗證通過後發布本次卡包修正。六活動背心排查另存於 `art/tubi-unbranded-event-audit`。

## 2026-12-14｜兔比漂流宇宙：總監已審航線選擇提案

- 使用者指定所有兔比設計與背景以漂流宇宙為世界觀，已補入共用美術需求與 [A9 提案、裁示、兩張介面稿和互動原型](docs/art-requests/v7-a9-tubi-mascot-icons.md#方向提案兔比漂流宇宙)。已排除抱調色盤與持藍色卡片的參考。
- 總監採用航行員肖像、冷暖選取狀態與小格選擇／大圖預覽，已看過 Diamond Vault 在 390 與 1440 px 的切片並同意送使用者審議。兩款選項可切換；本地 Chromium 驗過選取、獨立進入及關閉示意視窗時保留選擇。
- A9 首批通過使用者驗收 0/5。舊熱門造型校樣 `608dcae` 供比對；提案兩張太空場景只用於介面評估。正式串接、四語長名、完整目錄與實機操作留待後續。

**2026-12-14｜派工鐵則**　先讀[固定派工順序與工單](MODULAR_WORKFLOW.md)。總監依第 7 節分派，新增工作歸既有部門，逐項回報百分比與證據。僅更新流程文件，未改產品程式或素材。

## 2026-12-14｜GPT 美術交付：A2～A8

- 分支 `art/v7-a2-a8-20261214` 承接 A1。A2～A8 共 36 份原稿，提交 `fc886d2`、`a88075d`。逐檔像素與試編碼容量在[需求索引所列各單](docs/art-requests/README.md)。
- 總監已終審 A2～A8 並同意交④收件。採用墨藍與琥珀金；遊戲封面以輪廓區分，第五階徽章重塑冠飾與月桂。已檢查 SVG 拼接、32 px 灰階辨識、點陣裁切與透明邊緣、CTA 試切及各單 WebP 試編碼預算。
- ④ 收件後正式輸出、補 CTA 缺口金邊並登錄。原稿分支的素材檢查列出 38 份未登錄；此次使用稀疏 checkout，另列出未取出的既有媒體。由②接圖，⑥於 360／390／1440 重驗四語、換膚、互動與實際裁切。尚未發布。

## 2026-12-14｜GPT 美術交付：A1 首頁主視覺

- `art/v7-a1-hero-20261214` 原稿提交：桌機 `e95fd74`、手機 `ed2c343`。[A1 原稿規格、提示詞與自檢](docs/art-requests/v7-a1-home-hero.md)。
- 總監核可桌機方向與成套交付。依規格裁切後看過桌機 720×405、手機寬 328／360／390；桌機右側與手機上方的文字區無亮金。WebP 試壓為 117,258／62,446 bytes。
- 待④收件、正式輸出並登錄；②核對桌機取景與手機入口，⑥再查四語套頁及 328 px 的打孔細節。僅在美術分支交付。

## 2026-12-14｜v7 第一輪：統整 v2／v3／v6 的新版面（中央＋部門）

- 工單與視覺語言：`docs/modules/v7-redesign/README.md`（記憶點「午夜鈔紋」：票根、金幣、燙金、guilloché）。
- ① token／換膚：`v7/site/assets/css/tokens.css`（琥珀、翡翠）、`components.css`、`src/v7/theme.css`；`vite.config.js` 加 v7 entry 與 SVG 內嵌，`scripts/publish.mjs` 加 v7。
- ②③⑤：`v7/site/{index,hot-games,deposit,account}.html`、`assets/js/site.js`、`assets/js/i18n.js`（zh／en／ko／th）；根目錄 `index.html` 加 v7 入口。示意資料沿用 v6。
- ④ 美術：subagent 交付 `docs/GPT_TAKEOVER.md`、`docs/art-requests/`（A1–A8，待 GPT 認領）；佔位圖與鈔紋登錄 `ASSET_MANIFEST.json`。
- `scripts/stage-pages.py` 排除 `vN/source/`（GPT 原稿不進 Pages）。
- 佔位功能：登入、儲值送出、收藏只寫 localStorage；提款、體育等標「即將開放」；開始遊戲只顯示提示。
- 自檢：390／1440 截圖四頁、29 項互動腳本 PASS、console 0。
- ⑥ 獨立驗收三輪：第一輪退回 B1（閘門登入後儲值表單未初始化，製作方造成）、B2（焦點被 dock 蓋住）、B3（泰文 360 頁首爆版）與多項建議 → `e84f5b7a`；第二輪退回空收藏焦點、送出中連按 Esc 關閉確認單、減少動態仍顯示暫停鍵 → `81542718`；第三輪全部 PASS，含四頁 × 390／1440 × 登入／未登入回歸、jade 390。
- 沒被要求的介面變更：手機頁首精簡版「註冊」僅在泰文且寬度 <640 隱藏（抽屜選單仍有）。
- 未驗證：Safari／Firefox／實機、讀屏工具、慢網路；jade 1440；en／ko／th 只抽查首頁與頁首。已知小問題：送出中約 900ms 焦點在 body，讀屏聽不到「送出中」。
- 下一步：GPT 交付 A1–A8 後由 ④ 收件替換佔位；其餘頁面下一輪；是否做 v7 studio 待使用者決定。

## 2026-12-14｜全 repo 共用模塊式開發方式

- 新增 `MODULAR_WORKFLOW.md`（四個 repo 共用：中央、模塊部門、總監、品質複核、四個時期、閘門）；最後一節對照本 repo：沿用 `docs/DEPARTMENTS.md` 六部門。
- 同日使用者推翻「禁止分派 subagent」：`CLAUDE.md` 鐵則 2、`AGENTS.md`、`docs/DEPARTMENTS.md`、本檔協作規則改為部門可分派 subagent（同時最多 3 個），中央整合、⑥ 獨立重驗。
- `docs/DEPARTMENTS.md` 補「總監審核與四個時期」；`CLAUDE.md`、`AGENTS.md` 開頭加入口連結。
- 純文件改動，未跑建置與瀏覽器驗證。

## 2026-12-14｜跨 repo 模組分工開工規則

- 下一個接手對話先讀 [AGENTS.md 的跨 repo 鐵則](AGENTS.md#跨-repo-開發鐵則中央模組分工與交接2026-12-14)與[部門分工](docs/DEPARTMENTS.md#轉盤活動與美術製作)。中央拆單並認領路徑；代表樣先驗，新設計先在原對話預覽，再量產、獨立複核和交接。
- 規則提交：`cd0738f587f8`。已從預設分支回讀確認同版規則；只更新開工與交接文件，不改程式、玩法、素材或發布設定。下一件工作先寫模組工單。

## 2026-12-07｜Christmas Star 側欄圖示

- 星頂三層樹取代聖誕活動的禮盒／盲盒圖示。v1.5 使用 IMG1152 遮罩，v2 至 v6 保留各版原有圖示渲染方式。已確認八個入口套用相同輪廓，並以 1440px 桌機和 360、390px 手機抽屜實看 v3。

## 2026-12-03｜活動換主題對照與驗收鐵則

- 卡包、盲盒／寶箱、幸運轉盤、生存輪盤統一使用 [美術對照與製作規格](docs/EVENT_THEME_RESKIN.md)。每次「更改主題」先對照現役素材與實際畫面，按順序完成並直接在對話貼預覽；已定條件不重問。
- 新增開工前、匯出後、套用後三道規格核對。這批只更新文件，沒有改活動、玩法、素材或正式入口；甜點王國外包裝背面維持原版。


更新日期：2026-12-01（Asia/Taipei）。適用本 repo 與同組專案協作；專案規則以 CLAUDE.md、AGENTS.md 與使用者最新指示為準。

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
- 不使用 reset／clean 或刪檔清空他人的工作；遇到不明修改先保留，透過 Git 差異判斷來源。部門可依 CLAUDE.md 鐵則 2 分派 subagent（同時最多 3 個，各用獨立 worktree），由中央整合與重驗。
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

- `v1.5`～`v6`：各版本前台／設計後台，保留各自發布根目錄。框架、Tailwind、手寫 CSS 的例外以 CLAUDE.md 為準，不因整理素材而轉框架。
- `event/`：Lucky Wheel、Survival Spin、Card Pack、Blind Box 四款活動。完整入口與素材清單見 [活動總覽](event/README.md)。
- 卡包／寶箱共用 `event/shared/unbox-3d/`；兩個轉盤目前各有自己的 wheel.js，改共同行為需同步回歸兩款。
- event 有獨立 `event/ASSET_MANIFEST.json`，repo 層級 checker 委派給 `scripts/event-assets.py check`；不要在兩份 manifest 重複登錄同一活動素材。
- 改活動前讀 [event-workflow](https://github.com/littlebow11549/skill-library/blob/main/skills/event-workflow/SKILL.md)；新活動從 [玩法範本](event/_template/README.md) 建立完整槽位，不複製舊主題素材當成新交付。

## 活動行為與待辦界線

- 兩款轉盤支援剩餘次數上限 10 的自動連轉、Skip、結果彙總；獎項底圖預載／解碼完成再顯示，載入失敗有備用面板，等待期間不可重複扣次數。
- 卡包／寶箱保留選擇、開啟、揭曉流程；角色、粒子、3D、操作位置與減少動態規格依現行程式及 CLAUDE.md，不重畫版面配合換圖。
- 獎項、次數與紀錄仍有 mock；正式後端需依 store.js 的 `EVENT_CONTENT`／`EVENT_RESOLVE` 介面接入，後端處理資格、扣次數與冪等，不能把 localStorage 當成正式交易憑據。
- 美術人工審核仍以各活動 DELIVERY_CHECKLIST.md 為準，不能把路徑檢查通過當成品牌終審；新角色動畫依 CLAUDE.md 的 12fps／24 幀新規格，不強制把舊素材改速充數。

## 本機與相關驗證

```bash
python3 -m http.server 8900
# 另一個 terminal，依修改範圍選擇：
python3 tools/assets.py check
python3 scripts/event-assets.py check
node scripts/check-event-structure.cjs
python3 scripts/test_event_assets.py
CHECK_BASE=http://127.0.0.1:8900 node scripts/verify-wheel-auto.cjs
CHECK_BASE=http://127.0.0.1:8900 node scripts/verify-wheel-result-art.cjs
```

Playwright 腳本需 npm 相依套件與 Chromium；以腳本內指定的瀏覽器路徑／環境變數為準。Tailwind 原始碼改動才執行 npm run build；相關發布驗證依 CLAUDE.md 的 pre-report 規則。其他互動回歸腳本位於 scripts/，不用因純文件修改無差別全跑。

## 發布與下一步

- 本 repo 依既有授權推 origin/main；發布流程 `.github/workflows/deploy-pages.yml`，素材檢查 `asset-standard.yml`。
- 原稿不加入活動首屏；Pages staging 由 `scripts/stage-pages.py` 控制，改路徑要一起查 staging、metadata 與嵌入頁。
- 下一步由實際需求決定：新主題先開完整素材清單；接後台前確認冪等與失敗回復；不要順手刪除有用途的舊路徑契約。

## 工作紀錄／下一步

**2026-12-14｜部門技能前查**　先讀[共同工單與技能檢查](MODULAR_WORKFLOW.md#skill-check)，再按第 7 節選用本案指引。中央統籌、文件維護與品質複核依序處理。此次只整理開工入口和分工文件，依現有規格核對差異、連結、技能對應及工單欄位，未變更程式、素材或發布設定，未做產品實機驗收。下一張工單從技能前查開始。基準 `main@41de5585ab`，本次文件提交見本檔 Git 紀錄。

- 2026-11-23：前台各版本新增「商城」（盲盒購買頁）＋左側選單入口。分支 `claude/hopeful-galileo-kxt06l`，並已推 `main`。
  - 範圍：v1.5／v2／v3／v4／v5／v6 的 `site/` 皆新增 `mall.html` 與左側 menu 的 Mall 項目；v2 另補 `site-mobile/mall.html`＋手機選單（v2 site/ 會把手機 UA 轉址到 site-mobile，故需對應頁）。v3 site/ 無手機轉址（響應式），v4/v5/v6 無 site-mobile，故不另做。
  - 每版依自身設計系統與 token 製作：v2（win100 MEMBER_NAV＋data.js i18n）、v4 金／v5 橘（site.js MEMBER_NAV＋i18n.js，data-i18n）、v6（每頁烘焙 v6-sidebar 連結＋i18n.js）、v3（新 `assets/css/mall.css` 用 v3 token＋每頁 sb-item＋巢狀 t.nav.* i18n）、v1.5（JS user-sidebar Event 群組＋pointmall.svg＋扁平 nav.* i18n）。
  - 商城內容一致：剩餘抽獎次數／紅利餘額／我的獎勵摘要＋四款盲盒（單抽/十連/超值/VIP，含單價、每日上限、高數量額外獎勵標籤、購買鍵連到既有抽獎頁 blind-box.html）。新字串四語（部分版本 zh/ko/en）翻譯齊備，預設英文介面無中文殘留。
  - 驗證：`npm run build` 重建各版 tailwind.css 並提交；`scripts/pre-report-check.sh` PASS（工作樹乾淨、HEAD 在 origin/main、建置無差異）；`tools/assets.py check` PASS；Playwright 無頭逐版截圖目視（桌機 1440 六版＋v2 手機 390），側欄入口到位、主題一致、console 無新增實質錯誤（file:// 下的 img CORS 非實站問題）。
  - 發布：commit cf36ab9／b2c3fbb／933d926 已上 `main`；`Deploy GitHub Pages` 最新 run [45106603696](https://github.com/mootech-asia/cms_system/actions/runs/45106603696) 結論 success。正式站各版 `.../vN/site/mall.html`。
  - 未驗證／下一步：購買鍵目前連到既有 blind-box 抽獎頁（原型連動，非真實下單）；數字為佔位；v3 site-mobile 既有頁未加 Mall（v3 以響應式 site/ 服務手機，站內其他活動頁同樣僅存在於 site-mobile 直接網址）；完整「購買確認→多連抽動畫→我的獎勵報表」流程未做。
- 2026-11-20：素材整理基準 [commit 0483d8e](https://github.com/mootech-asia/cms_system/commit/0483d8e2a0a2f7925aa2181b57aa09b33b91fb6d)；分支 `main`。這是程式／素材基準，不是本文件未來的最新版本號。
- 本 repo 層級登錄 1192 項素材；[素材 CI](https://github.com/mootech-asia/cms_system/actions/runs/44700770566) 已通過。 event 子清單另行管理，不重複計入上述數量。
- 已完成：跨 repo 標準、用途清單、缺檔／編號／指紋檢查與協作入口。現有 contract 路徑仍保留，沒有宣稱所有舊檔都已改名。
- 本次交接補齊：本文件、Claude 閱讀入口及每次完工更新交接的規則；本次僅修改文件，不改 runtime 或部署保護設定。
- 前一輪有相關手機／桌機與語系操作驗證；本次未重新跑 UI／實機或後端驗收。接手改 runtime 時依上述指令與影響範圍重測，不把舊結果當成新驗收。
- 2026-11-21／Claude：新增本週 Figma 修改單與交接包 `docs/handover/figma-changes-20261121-week.md`、`figma-handover-20261121-week.zip`（依 main `9d1bd00` 截圖：四款活動 390 寬 en、v3／v6 選單、v6 手機兩張新頁）。純文件，未改 runtime；v1.5／v2／v4／v5 選單入口未截圖。
- 2026-12-01／Claude：ui-craft 技能新增第十五層（現代 CSS 動效與文字，來源 GoogleChrome/modern-web-guidance）與第十六層（活動頁 UI 美術，來源遊戲 UI 業界資料），新檔 `references/modern-css-motion.md`、`references/game-ui-art.md`。純技能文件，未改 runtime、未跑 UI 驗證。
- 2026-12-01／Claude：ui-craft 技能新增第十七層（操縱性設計紅線）、第十八層（負責任博弈 UX 信號），新檔 `references/dark-patterns.md`、`references/responsible-play.md`，`systems.md` 補 OKLCH 色階法（`49d4286`）；與上一條並行衝突，合併時保留對方第十五／十六層、本條改為第十七／十八層、來源 20–23（`7ae749a`）。純技能文件，未改 runtime。
- 2026-12-08／Claude：ui-craft 技能新增第十九層（原生元件模式：dialog／輪播／tab／toast／下拉，來源 GoogleChrome/modern-web-guidance）與第二十層（狀態色 OKLCH 推導＋WCAG 3／APCA 現況），新檔 `references/native-components.md`、`references/color-derivation.md`，來源 24–25；色彩推導配合 `systems.md` 既有「CSS 不混用 oklch()」決定。純技能文件，未改 runtime、未跑 UI 驗證。
- 2026-12-09／Claude：依使用者提供的 10 個設計資源站，ui-craft 新增第二十一層與 `references/inspiration-sources.md`（各站定位、授權查證、React 效果翻譯規則、Magic UI 效果對照、three.js 手冊效能做法），`three-d.md` 補交叉連結，來源 26。純技能文件，未改 runtime、未跑 UI 驗證；Shadertoy 條款頁容器內被 Cloudflare 擋，預設授權取自第三方整理。
- 2026-12-14／Claude：ui-craft 新增第二十三層（素材交付、執行效能與圖示，來源 32：GoogleChrome/modern-web-guidance 效能／圖示指南），新檔 `references/asset-runtime-performance.md`。純技能文件，未改 runtime、未跑 UI 驗證。
- 2026-12-14／Claude：CLAUDE.md 新增鐵則 4「中央核心＋部門分工」，細節 `docs/DEPARTMENTS.md`（中央＋①設計系統②版面頁面③互動動效④美術⑤內容多語⑥品質驗收），並同步到 mootech_website、bo_system、Informatica-Administrator（各 repo `docs/DEPARTMENTS.md`＋CLAUDE.md／AGENTS.md）。純規則文件。下一步：依此分工統整 v2／v3／v6 設計新版面、建立 GPT 美術交接檔（等使用者確認範圍）。
- 2026-12-01／Claude：用第十七／十八層對既有頁面做唯讀稽核（未改程式，待使用者決定是否修改）：(1) v4／v5／v6 `deposit.html` 首存加碼 50% 單選框預設 `checked`，選擇處未揭露流水條件，但提款與紀錄頁有「打碼量未達標」限制；v3 兩選項皆未預設、v1.5／v2 未找到此區塊。(2) `event/20261118_card_pack/index.html` 未宣告 `EVENT_CONTENT`，`store.js` 會無聲退回 `config.js` mock，跑馬燈顯示 6 筆假得獎紀錄；接後台時需確保正式環境不顯示 mock 名單。(3) v6 `withdrawal.html` 送出後直接跳「提款成功」，無金額／手續費確認步驟，標題「成功」與內文「申請已送出」不一致。(4) v6 全站未找到限額／自我排除等安全博弈工具，屬業務決策，未自行新增。站台頁尾註明為介面示範、不涉真實投注。
- 2026-12-09／Claude：與另一個工作階段（7b6a237，第二十一層＋`references/inspiration-sources.md`）撞上同一份 10 站清單。合併時保留對方的編號與內容（來源 26、第二十一層、Shadertoy 授權說明），我這邊重複的 Shadertoy 授權條目與 `three-d.md` 第 6 條已刪除。只多留一項：來源 27 Awwwards 評審四面向（設計／可用性／創意／內容），放在「驗收時的自我檢查」的四面向檢視條，只當提問清單、不打分、不引用權重百分比（官方頁直接抓取失敗，只有搜尋摘要，權重未核實）。另修正第一層 F 型掃視的來源引用編號（原寫第 21 項，應為第 23 項）。只改文件，未跑站台測試；`references/` 連結檢查無缺檔。未驗證：Awwwards 權重原文；10 站中 godly.website 我這邊未獨立查證，採對方 inspiration-sources.md 的說法。
- 2026-12-13／Claude：使用者說「更新設計能力」，沿用上次決定只更新 cms_system 的 ui-craft（populove 不動）。先 grep 技能找出四個沒覆蓋的缺口，再抓官方原文核實後新增第二十二層與來源 28~31：①`references/mobile-viewport.md`（新檔）：svh／lvh／dvh 選用、`env(safe-area-inset-*)` 與 `viewport-fit=cover` 成對、虛擬鍵盤與固定底部列；②`i18n-layout.md` 末段：lang、`text-autospace`（MDN 標 Baseline 2025）、`text-spacing-trim`（Limited）、`word-break: keep-all`、泰文行高；③`aria-patterns.md` 末段：WCAG 2.2 的 2.5.7／2.4.11／2.5.8／3.3.8／3.3.7／3.2.6；④`game-ui-art.md` 末段：活動音效重用 `sound.js`、WCAG 1.4.2。稽核發現（未改任何站台檔，等使用者決定）：a) v2／v4／v5／v6 `site` 的 HTML 用了 `env(safe-area-inset-bottom)`（12／25／25／32 頁）但 viewport meta 都沒有 `viewport-fit=cover`，只有 `v2/site-mobile` 26 頁成對，推論這些 env() 補償為 0、未實機驗證；b) v2~v6 `site/*.html` 共 62 個 password input、0 個有 `autocomplete`（v2 3、v3 34、v4 15、v5 5、v6 5）。未驗證：以上兩項沒在實機或瀏覽器操作；泰文行高 ≥1.6 為論壇經驗值；`keep-all` 對中文的影響依 MDN 定義推得、未實測；WCAG 2.4.11 在本 repo 固定底部列的實際遮擋未測。只改技能與文件，未跑站台測試。
- 2026-12-24／Claude：使用者說「把game cms_system 累積的所有技能與學習筆記 獨立開一個repo」，並要求任何 repo 開新任務都先讀那裡、新筆記也歸檔到那裡、閱讀鐵則路徑全部更新。
  **工單**：中央派單，總監指派 ①設計系統，分支 `claude/brave-hamilton-4bqlpj`，本對話代辦（未派代理）。
  **成果**：[skill-library](https://github.com/littlebow11549/skill-library) 收錄 69 個技能、N01～N23、遊戲與活動經驗筆記、五份專案查表、第三方授權全文與查詢檢查工具。
  本 repo 改了 `CLAUDE.md`、`AGENTS.md`、`MODULAR_WORKFLOW.md`、`docs/DEPARTMENTS.md`、`docs/GPT_TAKEOVER.md`、v7 `TAKEOVER.md`；
  `docs/DESIGN_STUDY_NOTES.md` 改成轉址；`.claude/skills/` 四個技能標明是自動載入用的副本，正本在技能庫。
  **自檢**：技能庫 `check` 0 錯誤，本 repo 指向技能庫的連結逐一比對存在。只改文件，未跑畫面測試。
  **待辦**：獨立 QA、使用者認可；新流程尚未在實際任務走過一次。
- 2026-12-24／Claude：使用者說「先做好學習筆記與技能歸檔／每次做新的設計時都要先調用學習筆記。看需要調哪些技能來用」。
  **工單**：中央派單，總監指派 ①設計系統，分支 `claude/brave-hamilton-4bqlpj`，本對話代辦（未派代理）。
  **成果**：新增 `docs/DESIGN_STUDY_NOTES.md`（任務對技能查表、N01～N23、外部原文索引與未讀候選、調用紀錄範本）；
  `CLAUDE.md`、`AGENTS.md`、`MODULAR_WORKFLOW.md` §7、ui-craft、event-workflow 都加上「新設計先查」。
  MengTo/Skills 再讀 25 份，累計 48 份，其餘 262 份只看過說明。
  **自檢**：引用的原文路徑、參考檔與筆記編號逐一比對存在。N04 實測過，N03 部分實測，其餘未在本 repo 試做。
  **待辦**：獨立 QA、使用者認可；卡包節奏依使用者「先」字延後。（後續：筆記已移到共用技能庫，見上一則。）
- 2026-12-24／Claude：使用者貼 MengTo/Skills 介紹並說「幫我充實技能庫／研究他的方法／然後歸檔」。
  **工單**：中央派單，總監指派 ①設計系統，工作分支 `claude/brave-hamilton-4bqlpj`，承辦為本對話代辦（未派代理）。
  **技能前查**：既有 ui-craft 全部參考檔標題與相近章節、games 共用技能庫 E01～E42，無 MengTo 紀錄。
  **成果**：ui-craft 新增第二十五層、來源 36 與 `references/evidence-method.md`；研究筆記收入 games 共用技能庫 E44（方法與逐作評估）。
  核實原庫 310 份、12 類、MIT；讀了 23 份，其餘未讀，未執行其腳本、未取素材。
  **實測**：卡包活動 390×844 以步進時鐘拍開 10 包 32 格，間隔全為 50ms，兩次狀態切換時間相同。
  **看到但沒改，待使用者決定**：卡片 700ms 才升起、950ms 直接切到結果頁、「Seal torn」早於撕開；
  捲到底時 `ev-tap` 仍在跑。單包開啟、其他活動、實機未驗。
  純文件改動，只查連結、編號與差異，未跑全站建置；獨立 QA 與使用者認可待辦。
- 2026-12-15／Claude：使用者說「升級一下能力」，沿用只更新 cms_system 的 ui-craft。新增第二十四層與來源 33~35（讀 MDN 原文核實，泰文佛曆為 Node 實跑）：`references/clipboard-feedback.md`（新檔）、`i18n-layout.md` 末段（Intl＋站台語系）、`aria-patterns.md` 末段（焦點框、forced-colors）。稽核發現（未改任何站台檔，等使用者決定）：a) v2～v6 `site*/assets/js` 共 15 處 `clipboard.writeText`（v2 6、v3 3、v4 2、v5 2、v6 2）都不檢查結果、成功文字無條件顯示，含 v6 `site.js:1187` 儲值轉帳資訊複製；`event/shared/unbox-3d/js/share.js` 是正確範本；b) `.listing-search input { outline: 0 }` 且全 CSS 無 `:focus-within`，v4 7 頁、v5 13 頁、v6 13 頁的搜尋輸入框沒有可見焦點樣式（讀 CSS 判斷，未在瀏覽器實測）；c) v6 `site.js:1667,1746` 寫死 `toLocaleString('en-US')`，是否刻意不明。未驗證：複製失敗情境（HTTP、權限拒絕）、焦點樣式實際畫面、其他版本的 `.listing-search` 是否同樣無替代焦點。只改技能與文件，未跑站台測試。
- 2026-12-01／Claude：四款活動（blind_box、card_pack、lucky_wheel、survival_spin）`assets/js/config.js` 的活動規則改為使用者指定的 3 條（en 原文；第 1 條依玩法改為 open boxes／open card packs／spin the wheel；ko／th／zh 由 Claude 翻譯）。驗證：本機 Playwright 390 寬 en／ko／th 讀取 `#rulesList` 內容正確、console 0 錯誤，目視 card_pack th、survival_spin en 截圖未跑版；zh（預覽語系）、桌機寬度、CMS 嵌入未驗證。
- 2026-12-01／Claude：v3 商城紀錄。`v3/site/mall.html` 移除「紅利餘額」卡，「我的獎勵／查看紀錄與報表」改為「查看紀錄／查看抽獎紀錄」並連到新頁 `mall-record.html#draw`；新頁「商城紀錄」沿用提款紀錄版面（返回、日期篩選、rec-table），以既有 `cv-tabs` 做「購買紀錄（購買時間到秒／訂單號碼／金額）」「抽獎紀錄（抽獎時間到分／獎項）」兩分頁；v3/site 全部 30 頁側欄在「儲值紀錄」下加「商城紀錄」；studio 頁面清單同步。新 i18n key（mallRecordsLabel、mallViewDrawRecords、Mall/Purchase/Draw Record）四語，未改舊 key，避免影響共用 i18n 的 v3/site-mobile。資料為佔位假資料；日期「確認」鍵與其他紀錄頁一樣未接篩選。v3/site-mobile 未改。
- 2026-12-01／Claude：四款活動 `index.html` 的分享按鈕 `#btnShare` 加 `hidden`（`2df9ebf`，合併 main 後 `3a87fdd` 推上 main，Deploy GitHub Pages success）。分享 sheet 與 share.js 保留，移除 `hidden` 即可恢復；音效按鈕位置不變（頂 8px、右 16px、36×36）。驗證：正式站 Playwright 四款活動 × 獨立頁／v3 嵌入頁 × 390／1440 寬，`#btnShare` 皆不可見，card_pack 截圖目視確認；其他版本（v1.5／v2／v4–v6）嵌入頁未逐一驗證。使用者曾提出「商城購買次數要跟 event 次數連動」，後已取消，未實作。

- 2026-12-01／Codex：四款 event 新增商城購買導引 `#btnShop`（舞台後、規則前），支援三語、當前 CMS 版本導向及 `EVENT_CONFIG.shopUrl` 正式商城覆寫。共用邏輯在 event/shared/event-runtime.js；保留原舞台、Auto／Skip、音效與已隱藏分享按鈕的位置。詳見 event/README.md「商城購買入口」。
  - 驗證腳本：`CHECK_BASE=http://127.0.0.1:8900 node scripts/verify-event-shop.cjs`；三語 × 360／390／1440 × 四款獨立頁、v1.5/site、v2/site、v2/site-mobile、v3/site、v3/site-mobile、v4/site、v5/site、v6/site 的四款實際嵌入頁、零次數／鍵盤／不安全網址回退／自訂商城／studio 預覽。
  - 範圍：僅前往商城，不連動購買與活動次數，保留先前取消決定。必要清理：目前 HEAD 的 lucky_wheel config 已將內部 zh 主標指向英文圖，舊 IMG032 中文 SVG 未被引用且會阻擋資源檢查，移除舊檔與登錄；其他素材編號不重排。
  - 未驗證：實體手機、正式付款與後端發放次數；導引不代表金流／次數串接完成。發布提交與 workflow 結論以本次 Git／Actions 紀錄為準。
- 2026-12-01／Claude：v3/site-mobile 同步商城紀錄：mall.html 移除紅利餘額卡、改「查看紀錄／查看抽獎紀錄」連到 `mall-record.html#draw`；新 `site-mobile/mall-record.html`（同 site 版內容）；30 頁側欄在儲值紀錄下加「商城紀錄」。移除已無任何頁面引用的舊 i18n key（mallBonusBal、mallMyRewards、mallViewRecords）。驗證：Playwright site-mobile 360／390、site 1440，四語系點卡片→商城紀錄抽獎分頁、切購買分頁欄位、側欄位置、表格無橫向溢出、console 0 錯誤。
- 2026-12-01／Claude：v3 site／site-mobile 商城標題旁加「獎項清單」按鈕，點開以既有 `.modal sm`（showDialog，Esc／關閉鈕／點背景可關）列出盲盒活動獎項：資料直接讀 `event/20261118_blind_box/assets/js/config.js` 的 defaultContent.prizes（排除空獎），顯示圖示、名稱（依語系）與文字稀有度標籤。後台若改以 EVENT_CONTENT 提供獎項，此彈窗仍只讀 mock，需再接。10 頁 site.js 版本參數改為 `?v=20261201-mall1`。驗證：Playwright site 1440、site-mobile 360／390 四語系、white skin，圖示載入、console 0 錯誤。


- 2026-12-01／Codex：修正上一版商城入口需向下捲動的問題，四款 `#btnShop` 改放頂端工具列（取代上一筆「舞台後、規則前」的位置），使用購物車與短文案、完整 aria-label／title；維持 44px 點擊高度及主題背景原比例。音訊設定未更動，商城導向與購買／活動次數不連動的規則保持不變。
  - 驗證：`CHECK_BASE=http://127.0.0.1:8900 node scripts/verify-event-shop.cjs`，新增 320×568／360×640／390×844／1440×900 三語首屏可見、未捲動、中心點未遮擋、與語系／音效／主要操作不重疊；八種 CMS 前台以 390×640 實際內嵌四款活動並點擊商城。完整導向／零次數／鍵盤／自訂網址／studio 測試沿用。
  - 未驗證：實體裝置與正式金流／發放次數；發布版本與結果見對應 Git commit／Actions。後續改版須維持首屏可見，不能再把唯一商城入口放到規則區。

- 2026-12-01／Claude：修正獎項清單彈窗顯示 `t.nav.mallPrizeTitle` 等 key 字串（上一輪造成：只更新 site.js 版本參數，i18n.js 無版本參數，瀏覽器以新 site.js 配舊 i18n.js；且 `tr(path, null)` 找不到時回傳 key）。修正：`tr` 明確傳 null 時回 null，applyI18n 保留 HTML 內建文字；彈窗文字改以 tr 加英文後備；v3 site／site-mobile 62 頁的 i18n.js、i18n-member.js、site.js 統一加 `?v=20261201-mall2`，studio 的 i18n.js 同步。驗證：以攔截方式餵舊版 i18n.js 重現，修正後無 key 字串；site／site-mobile 全 31 頁 en／zh 無 key 殘留、無 JS 錯誤。

- 2026-12-01／Codex：依最新截圖與使用者明確選擇「依箭頭位置為準」，四款商城入口移至主要操作下方、跑馬燈上方，顯示完整購買文案。此決定取代上一筆頂端／首屏要求，短螢幕允許捲動至操作區。音量在獨立頁及內嵌頁一律靠最右；以 `margin-inline-start:auto` 修正語系列隱藏後音量跑到左側的情況，圖示大小及切換音效功能不變。
  - 驗證：`scripts/verify-event-shop.cjs` 檢查四款三語 320／360／390／1440 的操作→商城→跑馬燈順序、音量靠右與商城導向，並涵蓋八種 CMS 前台內嵌、零次數、鍵盤、自訂／不安全網址與 studio 預覽。按鈕繼續共用主題素材，不更動音訊檔或恢復已取消的購買次數連動。
  - 未驗證：實體裝置、正式金流及後端發放次數。後續版面以本筆最新確認為準，不將商城入口自行放回工具列。

- 2026-12-01／Codex：修正兔腳壓住商城按鈕的前後層級；`.ev-shop` 建立 z-index:2 的操作層，位於角色 z-index:1 前方。只改疊層，不移動／縮放角色或按鈕，不更動 Skip 灰態、音訊或商城導向。共用按鈕樣式版本碼同步四款入口。驗證兩款轉盤的實際截圖與商城點擊、資源檢查；實體裝置未驗證。
- 2026-12-01／Claude：v3 商城（site／site-mobile 共用 i18n）移除活動名稱「盲盒」：副標、區塊標題「抽獎方案」、四個方案名稱「抽獎 x1（單抽）…VIP 限定抽獎 x50」、獎項清單標題「獎項清單」，四語同步，HTML 內建中文同步；i18n.js 版本參數升為 `?v=20261201-mall3`。獎項清單資料仍讀盲盒活動 config（只是不再顯示活動名稱）。v1.5／v2／v4～v6 的商城未改。驗證：Playwright site 1440、site-mobile 390 四語系頁面與彈窗無「盲盒／Blind Box／블라인드／กล่องสุ่ม」、console 0 錯誤。

- 2026-12-02／Codex（台北時間）：商城商品卡的通用禮物圖示改為宇宙卡包宣傳圖，按單包／多包扇形／成套／VIP 收藏盒區分四方案。此次按「卡包四方案、所有版本同步」製作，未收到改為四款 event 各一張的選擇回覆。v1.5/site、v2/site、v2/site-mobile、v3/site、v3/site-mobile、v4/site、v5/site、v6/site 八個入口直接共用 event/20261118_card_pack/assets/images/mall 的 IMG025–028；3:2 全圖顯示，不拉伸／裁切，原徽章保留。此輪只換商品美術，不變更各版既有方案文字、價格、額外獎勵、購買導向或次數連動。
  - 母稿 card_pack_SRC004_mall-products.png（1536×1024／2×2）保留於 source/images，正式單圖 768×512 WebP 約 92–114 KiB，四張合計約 420 KiB（母稿約 2.9 MiB）；頁面 lazy/decode async，活動 config 的 mallProducts 僅作素材槽位，不加入舞台圖片預載。可換主題規格及分割順序見 docs/GPT_ASSET_BRIEF.md；登錄與 catalog 同步。
  - 驗證：八入口各 390／1440 寬，四張解碼成功、3:2 比例、無橫向溢出、無 pageerror，親檢桌面／手機整頁截圖；npm run build、tools/assets.py check、diff --check 通過。Chromium 模擬 390×844、CPU6x、1.6Mbps／150ms、冷快取：v3/site 進站至四張圖捲入並解碼 10.062 秒、TaskDuration 1.967 秒（包含整站載入，不是單獨圖檔耗時）。未驗證實體裝置、所有語系／skin、付款與後端；圖片不含動態文字。
- 2026-12-01／Claude：商城改動同步到全部 CMS 版本（v1.5、v2 site／site-mobile、v4、v5、v6；v3 先前已完成）。各版內容：移除紅利餘額卡、「查看紀錄／查看抽獎紀錄」卡連 `mall-record.html#draw`、側欄（v2 手機版為選單抽屜）在儲值紀錄下加「商城紀錄」、新增商城紀錄頁（購買紀錄：購買時間到秒／訂單號碼／金額；抽獎紀錄：抽獎時間到分／獎項；兩分頁、#draw 開抽獎分頁）、商城標題旁「獎項清單」彈窗（讀盲盒 config、排除空獎、文字稀有度）、文案移除「盲盒」。各版沿用自己的元件：v4～v6 openPayModal＋MEMBER_NAV／v6 烘焙側欄、v2 mf-modal＋MEMBER_NAV＋SWEEP_PAIRS、v2 手機版卡片列表＋抽屜模板、v1.5 客服彈窗外框＋USER_SIDEBAR_GROUPS＋WIN15_PAGE_INIT。v1.5 只有 zh／ko／en。各版 i18n／site／data 腳本加 `?v=20261201-mall3`。CLAUDE.md 新增回報規則 20（CMS 修改預設同步所有版本）。驗證：Playwright 各版 mall／mall-record 四語系（v1.5 三語）桌機 1440、手機 360／390：卡片、#draw 跳轉、分頁切換、側欄位置與反白、彈窗 6 項含圖示、可關閉、稀有度標籤未被浮動客服遮擋；全站 v1.5～v6 site／site-mobile 每頁 en／zh 無 JS 錯誤、無 key 殘留。既有問題（非本次）：v1.5 中文頁 NanumGothic 字型 404（origin/main 的 tailwind.css 已含 /assets/ 絕對路徑）；v2 其他會員彈窗（mf-modal）在手機寬度會被浮動客服列遮住。

- 2026-12-01／Codex：依補充「不只卡包，4 個 event 都要做」，補齊寶箱、Lucky Wheel、Survival Spin 各四方案宣傳圖，共四主題／16 張。商城八入口（v1.5/site、v2/site、v2/site-mobile、v3/site、v3/site-mobile、v4/site、v5/site、v6/site）共用活動選項與四個商品槽；各自的 config.mallProducts 是唯一圖路徑來源。新增編號：blind_box IMG027–030／SRC008、lucky_wheel IMG035–038／SRC008、survival_spin IMG033–036／SRC007；母稿 2×2、正式 768×512 WebP、完整 3:2 顯示。主題材質分別為紫金星雲卡包、金雕寶箱／神燈、紅絨金邊轉盤券、粉紅深綠競技場券。
  - shared/mall-products.js 串行載入／快取選中 config，並同步圖片、主題標題、獎項清單來源、前往活動連結；快速切換以 request 序號避免過期回應覆蓋。載入時停用獎項清單（含 v1.5 兩個響應式按鈕），失敗保留原主題並可重試；語系依 html lang 同步 en／ko／th／zh。HTML 無預設圖片 src，僅選中主題才設定四張 lazy 圖，避免從 event 直達時先下載卡包。四款 Shop 帶 event 參數直達對應主題，自訂 shopUrl 不覆寫。此輪取代上一筆只做卡包／固定讀寶箱獎項及購買導向的狀態；價格、方案、獎勵文字仍沿用 CMS 原資料，購買依然是前往活動的原型，未接下單／次數。
  - 驗證：八入口 × 四主題 × 390／1440，64 組圖片解碼／獎項內容與圖示／關閉／目的連結／無橫向溢出／pageerror 檢查通過；補驗最終 HTML 槽位後八入口兩寬共16組圖片載入。v3 實際點擊四款購買進入對應活動、四活動 Shop 實際進商城選中對應主題；v3 四語 selector、拒絕 config 請求→重試、快速交錯切換通過。v4–v6 彈窗沿用既有關閉鈕（沒有新增 Esc 行為）。親檢四主題桌面及 v3／v1.5 手機實際截圖；npm build、資源及活動結構檢查、diff check 通過。模擬 Chromium390×844／CPU6x／1.6Mbps／150ms 冷快取：v3 四圖捲入解碼9.949秒、TaskDuration1.683秒，含整站；未選主題不預載圖片。
  - 未驗證：實體手機、全 skin／全頁語系回歸、真實付款及後端發放。共用程式及換圖契約見 event/README.md「四款商城主題商品圖」。發布版本與工作流以本次 Git／Actions 為準。
- 2026-12-01／Claude：「商城增加不同 event 頁籤」與 Codex 的 6eafc21（shared/mall-products.js，四活動主題商品）同時進行；main 已有 Codex 版本，故不合併我這輪的重複實作（本機留存未推送的 backup/mall-event-tabs-local，可捨棄），只補一個 Codex 版本上重現的問題：七份獎項清單彈窗（v1.5、v2 site、v2 site-mobile mobile.js、v3、v4、v5、v6）對兩個轉盤把全部獎項標成「普通」且列出「再轉一次」（isLose）。改為排除 isLose、沒有 rarity 不顯示標籤；site.js／mobile.js 版本參數 `?v=20261201-mall4`。驗證：8 入口 × card_pack／lucky_wheel／survival_spin 開獎項清單：卡包 6 項四種稀有度不變、兩轉盤 6 項無標籤無「再轉一次」；全站 v1.5～v6 每頁 en／zh 無錯誤。
- 2026-12-01／Claude：商城活動切換按鈕改依各版風格。`event/shared/mall-products.js` 讀 script 標籤的 data-selector-class／data-button-class（未指定沿用 mall-products.css 共用樣式），選中時同步加 active／is-active，並在可橫向捲動時把選中項捲入可見範圍。各版：v1.5 白底＋g-action 漸層、v2／v2 手機 surface＋g-primary、v3／v3 手機 cv-tabs／cv-tab、v4 金色漸層、v5／v6 accent 漸層；桌機四欄、手機兩欄（v3 手機為可捲動列）。mall-products 版本參數 `?v=20261201-styled2`。驗證：8 入口計算樣式（選中為漸層、未選中為各版底色、無共用 class）、截圖桌機 6 版／手機 4 版、8 入口逐一點四活動選中狀態與商品圖載入、無橫向溢出、無 JS 錯誤。

- 2026-12-02／Codex：新增獨立活動 `event/20261202_sweet_kingdom/`（Sweet Kingdom Drop 彩虹慶典），以 `20261118_card_pack` 為玩法基準；原活動與 CMS 各版本入口未替換。
  - 美術：使用者已認可公主／騎士與糖果品牌概念；依使用者退回修正 Logo 僅佔原主標槽、包面原生 2:3 滿版，不再補色邊或加副標框。`docs/SPEC_LOCK.json` 鎖定原 manifest 尺寸與透明規格，`scripts/check-sweet-specs.py` 獨立比對 43 個繼承圖片槽，並鎖原相機／sceneScale。新實際頁面仍待使用者視覺驗收，功能 PASS 不等於品牌終審。
  - 聲音：使用者 Drive 24 個 WAV 原樣分類保留，8 個網頁音檔覆蓋背景／選包／翻卡／稀有揭曉等事件；撕包依最新指示恢復共用原 `card_pack_SFX012_tear.wav`。完整路徑、原檔 SHA256 與事件對照在新活動 `docs/AUDIO_MAP.json`。
  - 驗證：`tools/assets.py check`、`scripts/event-assets.py check`、`node scripts/check-event-structure.cjs`、`python3 scripts/test_event_assets.py`、`python3 scripts/check-sweet-specs.py` PASS；`npm run build` PASS 且 Tailwind 輸出未變。`CHECK_BASE=http://127.0.0.1:3000 node scripts/verify-sweet-kingdom.cjs` PASS：en／ko／th × 360／390／1440；3 組與原活動座標比對；單包、十連、翻卡、收下、持久化、0 次、空獎項、儲存被拒與後端拒絕；15 個聲音事件解碼與靜音。詳見新活動 `docs/VALIDATION.json`。
  - 效能：Chromium／SwiftShader、6 倍 CPU 降速、1.6Mbps／150ms 模擬，loading 隱藏約 23.2 秒；這是模擬結果，不是實機保證。第一次用 load 等待導致測試 30 秒逾時，已改等 DOMContentLoaded 並由活動 loading 判斷可操作；沒有修改活動動畫時間。
  - 交接：原生母稿在新活動 source/{images,3d,effects}/sweet_kingdom_SRC003_locked-art；輸出與裁切見 LOCKED_EXPORTS.json。早期比例錯誤母稿已移除並記錄 REJECTED_EXPORTS.json；無另建候選頁或截圖資料夾。
  - 限制：獎項／日期／20 次／紀錄仍為 mock；不顯示假得獎名單；Shop 使用既有卡包商城方案。實機、正式後端／資格／發獎、專屬商城 SKU、完整隱藏版流程及各版 CMS 內嵌未重驗。
  - Git／發布：基準 main `5afffd2`；本次修改與交接一併提交。提交當下尚未確認 Pages 部署，發布結論以本次對話 Git／Actions 回報為準；不把提交等同上線。

- 2026-12-02／Codex 補充：使用者選定亮面金屬箔上／下封邊，新增粉紅／湖水藍／金色三款 512×64 RGB；config `images.packCrimp` 依包面索引給陣列，共用 scene.js 僅新增陣列選圖，原單路徑維持原行為，幾何／UV／座標不變。app.js 與新活動 HTML 已更新版本參數，避免舊模組讀到新陣列。母稿與裁切索引在 `source/3d/sweet_kingdom_SRC003_locked-art/seal-colors.png`、`docs/SEAL_EXPORTS.json`。
  - 前批 `6e6ea42` 已推 main；Pages run 46845210043／素材 run 46845210046 均 success。本次封邊修正的提交與發布結論仍以最新 Git／Actions 為準，不能用前批結果冒認新圖已部署。
  - 原 `verify-pack-rotation.cjs` 與 `verify-unbox-art.cjs` 實際執行未通過：分別固定期待 5→4 與卡包 5→4／寶箱 3→2，但本次基準 main 的兩個 config 早已 freeOpens=20；art 腳本後段亦嘗試點已隱藏分享鍵。未順手修改舊腳本。新回歸 `verify-sweet-kingdom.cjs` 依現役 20→19 驗證兩個原活動的選擇、開啟、揭曉、紀錄及原單路徑材質。結果以 docs/VALIDATION.json 為準。
- 2026-12-02／Claude：全版本商城「剩餘抽獎次數」卡右側加「馬上抽」（四語：馬上抽／Draw Now／지금 뽑기／ลุ้นเลย），樣式沿用各版卡片的購買按鈕；連結由 `event/shared/mall-products.js` 依目前選中活動設定（同購買鍵，帶 ?lang=），點擊直接進活動頁。v2 手機版卡片半欄寬，按鈕置於數字下方。另修我上一輪造成的 v3/site 手機寬度 4px 橫向溢出（活動選擇列 cv-tabs 的 -4px 外距；main 舊版即可重現），於 mall.css 對 `.mall-wrap > .cv-tabs` 取消左右外距。mall-products `?v=20261202-drawnow1`、v3 mall.css `?v=20261202-drawnow2`。驗證：8 入口 × 三語（v1.5 為 zh／en／ko）× 1440／360／390：切幸運轉盤與卡包時按鈕文字與連結正確、按鈕在卡內、無橫向溢出、實際點擊進入 card-pack.html、無 JS 錯誤；截圖桌機 6 版、手機 4 版目視。

- 2026-12-02／Codex：依使用者截圖，Sweet Kingdom 的主操作與 Shop 按鈕文字改為 `--ev-color-on-primary` 白色，SVG 購物車繼承 currentColor；其他文字、位置與素材不變。僅更新新活動 theme.css 與其載入版本，首輪 computed color 檢查發現 Shop 被 shared 的較高 specificity 覆蓋；後續以新活動的 `.ev-shop .ev-action.ev-shop-link` 修正，不改共用樣式。兩按鈕重驗結果以本次對話為準，無新增測試檔。

- 2026-12-02／Codex：使用者要求先發布、QA 同步。Sweet Kingdom 更新 EN／KO／TH 主標（690×240）、本主題左右糖果箭頭（128×128／36px 顯示）、正常粉／青／純紫包同色正背側及封邊，金色只供原隱藏卡包；原 tear WAV 保留。白字按鈕保留，僅暗化文字底部以改善對比（EN／KO／TH min4.99／5.05）。長獎名 clamping，完整名稱留 DOM/title。
  - 共用所有 card-pack：寬1.48→1.62、枕型厚.125→.18；依使用者「一點點空隙」環半徑係數5.2→5.75，主包尺寸與控制槽不動、寶箱幾何不動。封口支援點擊、28–42px滑動、斜滑及快放，觸控18px選包容差；捕捉取消復位、即時封邊捲曲、等待後端時阻擋重複手勢；2D fallback同樣支援封口點擊。兩個卡包各8種手勢（含取消不扣、雙擊單扣）PASS。原卡包／寶箱既有開啟流程亦PASS。
  - Loading 改公主抱騎士24幀透明WebP（480×480、83/83/84ms×8＝2000ms、12fps），23不同原生姿勢＋同基準首尾，無補幀／混合；24 PNG 權威與原生圖稿在 SRC004。愛心持續飛出，減少動態用poster，隱藏／背景停止播放。已給對話實際頁面動態GIF預覽（僅/tmp，未加第二預覽頁）。必要圖與3D材質解碼後才開放；失敗維持遮罩、提供重試，通過失敗→重試及inert測試。
  - QA：9語系／尺寸、3版面對照、17視覺與長文案／secret／zero／empty狀態、16手勢、15音效解碼、單包／十連／保存／拒絕／reduced PASS；v3實際iframe390×758無溢出且Shop至v3。逐圖親檢紫包及金包前後、間距、韓文主標、泰文長名。完整證據 docs/QA_20261202.json、MOTION_EXPORTS.json；最後優化後冷網路測試與正式站抽驗將接續，不能把先前數據當最終實機FPS。
  - 原生母稿不變；既有runtime WebP壓縮10項省2.879MB，新增母稿輸出再省.912MB，尺寸與alpha不變、PSNR≥36（標誌／包面40），未達門檻的不壓。manifest253項／45組原稿、根1192、49繼承槽、結構／測試／diff check通過。
  - 限制：實體手機未測、CMS其餘入口未重驗、mock／正式發獎／金流未串接。發布狀態以此次Git與Actions結果為準；使用者尚未視覺終審。

  - 最終壓縮／URL對齊後冷網路重測：390×844／Chromium SwiftShader／CPU6x／1.6Mbps150ms／停快取，必要圖與材質解碼可操作32.413秒、6.29MB（優化前37.732秒／7.39MB）；2秒idle task268ms、揭曉task344ms、離屏WebGL停止，無pageerror。RAF量測並非3D實際FPS，實體裝置未測。視覺版本1d28db1已推main，Pages46856202359與素材46856202379結果待查。
  - 發布已確認：UI 1d28db1 的 Pages46856202359／素材46856202379 success；正式站EN／KO／TH各語主標、糖果箭頭、同色素材引用／無金色正常封邊／無橫向溢出與零pageerror通過，正式站封口點擊完成20→19、翻卡揭曉通過。此後提交僅補QA證據與同基準base-frame原稿，不改runtime。

- Sweet Kingdom：修正獎卡圖集非等寬分區的裁切，從原透明母稿重取公主、騎士、雙人完整輪廓。實際翻卡確認騎士右側無相鄰角色殘影。Loading 24 個原生姿勢以可見腳底置中對齊，最小化相鄰姿勢差，維持 12fps／2 秒和同基準首尾。活動規則標題換糖果棒棒糖。共用封口加寬可操作範圍、銜接點擊與短滑距離並放寬斜向，兩款卡包共16個 Chromium 手勢案例通過（含22px短滑及22×30斜滑）。Loading 減少動態、重試、實際 iframe 與素材檢查通過。未測實體手機。
- Sweet Kingdom：規則標題改成立體草莓奶油棒棒糖。音效、靜音、回頂端換圖2粉色糖果／奶油金邊，正式圖IMG036／037，128×128、36px顯示；原生透明圖保留SRC004。390px頁面親檢規則、音效與靜音，捲至底部驗證回頂端使用同款底圖、實際點擊scrollY歸零。素材檢查通過。

- Sweet Kingdom：活動規則 01／02／03 改用透明立體玫瑰花圈 IMG038（160×160，25px 顯示），深莓色 10px 編號由 CSS counter 繪製。已在 Chromium 390px 英文、360px 韓文、320px 泰文各驗證三條規則與無水平溢出，目視英文實際截圖。原稿已登錄，素材檢查通過。
- Sweet Kingdom：My Prizes 標題改用與 Event Rules 相同的 36px 立體棒棒糖，移除裝飾序號 02。360px Chromium 英／韓／泰實際比對兩標題圖檔、尺寸、字型、字色一致，英文截圖已目視。
- Sweet Kingdom 金色隱藏卡背：移除卡背繼承的淺色描邊與硬邊陰影。390px Chromium 實際開啟隱藏包，檢視三張卡展開與圓角，並驗證首張翻牌成功。
- Sweet Kingdom 隱藏版獎卡正面：新增專屬金色皇冠與糖果絞紋邊框 IMG006（600×900），獨立 secretFront 槽，原稿保留。Chromium 390px 驗證隱藏包三張翻開皆使用新圖，保留動態獎項與文字；素材／繼承尺寸檢查通過。
- 依使用者截圖，隱藏卡包「點擊翻牌前」IMG005 改為一般皇冠菱格卡背的專屬金色版，四角愛心寶石、扭糖圓框與中央大皇冠；600×900 RGB。390px Chromium 實際驗證一般單包仍顯示粉色 IMG003，隱藏包三張翻前皆為金色 IMG005，並附實際展開畫面。素材與尺寸檢查通過。
- 2026-12-03：Sweet Kingdom Drop 新增至 v1.5～v6 的 CMS Event 選單與獨立 sweet-kingdom.html，含 v2／v3 site-mobile；v3～v6 Studio 活動預覽與商城選擇器同步加入。以 Chromium 跑過八個入口，驗證商城選中主題、馬上抽目的頁、Event 選單項目、實際 iframe 載入與 Shop 帶回 event=sweet_kingdom；v2 手機抽屜亦驗證。npm build、根素材與活動結構檢查通過；活動資料沿用既有展示設定。
- 甜點王國：卡包地面柔影改為莓棕色 #773e54，在亮粉色舞台上增加包底對比。390×844 Chromium 以相同選包狀態比對調整前後。
- Sweet Kingdom Drop 選包場景加入兩陣暖金色光粒，12fps、8 秒循環。390×844 Chromium 驗證選包、開包、揭曉期間暫停及減少動態設定。
- 選包光粒每輪由 24 增至 64 顆（36／28），維持 8 秒雙陣、12fps。390×844 Chromium 驗證選包、開包及減少動態設定。
- 選包光塵每輪增加十倍至 640 顆（360／280），單一 Canvas 重用三種光點貼圖。390×844 Chromium 測試粒子實際繪出、選包、開包、揭曉暫停與減少動態；8 秒 0 次 layout、主執行緒約 259ms。未測實機。
- Sweet Kingdom 光粒套用 screen 濾色，琥珀金漸層與錯峰呼吸星芒；保留每輪 640 顆、12fps。390×844 Chromium 實際選包、開包、減少動態與揭曉暫停通過，8 秒 0 次 layout、主執行緒約 279ms。

- 2026-12-04／Codex：使用者選定 Christmas Star 的約 1:3 成年韓系 K-pop 偶像、三層禮物聖誕樹 H5 視覺，要求符合既有 Event 規格。以 main `6e18d9c` 的 Lucky Wheel 經 init 建立 `event/20261204_christmas_star`，44 個素材槽位全部明確待製作，沒有複製舊美術充新交付。新增 DESIGN_TASKS／GPT_ASSET_BRIEF／SPEC_LOCK／DELIVERY_CHECKLIST，紀錄共用 H5、三語、按鈕、DOM 文案、Shop、紀錄契約，以及使用者授權的樹形玩法、選數量、側邊結果與七段新動作。
  - 規格驗證：JSON 可讀，24 個 83／84ms 幀時長總計精確 2000ms、12fps，恰好三層樹；44 槽均維持待製作。git diff --check 檢查。
  - 尚未交付／未驗證：新樹體與禮物素材、分層 LED、透明角色基準與七段原生序列、正式主標與 UI、新數量選擇與結果卡、實際手機／CMS／慢網路與動態驗證。初始化入口引用的待製作檔案尚不存在，不可作正式頁。沒有發布、沒有宣稱素材檢查通過。
  - 下一步：以規格鎖定對照現役畫面與 manifest，先製作分層場景、獨立角色基準及一段原生連續動作並直接在對話預覽，確認代表段後擴充；不能把整張設定圖當網頁或用補幀冒充動畫。

- 2026-12-04／Codex：Christmas Star新模組已實作並完成本機瀏覽器驗證。基準main `6e18d9c`，目前main；新增`event/20261204_christmas_star`與八個`christmas-star.html`入口、Event選單／三語及商城選項、四方案宣傳圖。原輪盤保留。
  - 視覺與動態：約1:3成年韓系K-pop角色、三層禮物樹／獨立LED、數量選擇、左側獎項卡；角色固定站位。7×24原生RGBA PNG／12fps／2000ms，共用首尾與無損poster；網頁用新編號WebP圖集及canvas播放器，離屏／減少動態停在共同基準。保留多視圖、分層原稿、無損母帶與壓縮證據，沒有GLB冒充骨架模型。24新正式素材，其餘通用圖示／框飾／輔助按鈕與操作音效直接引用。
  - 驗證：`verify-christmas-star.py`25項、`verify-christmas-star-cms.py`34項PASS；含三語×320/360/390/1440、批次／Skip／防重複扣次／返次／保存、空／零／長文、儲存拒絕、失敗重試、七段切換／12fps／減少動態／離屏、原轉盤共用元件座標。八個CMS×390/1440的內嵌、Shop／商城馬上抽、四商品圖與3–12獎項配置通過。原兩輪盤Auto與結果圖失敗回歸、四活動Shop跨八入口回歸PASS。根素材／event素材／結構／素材工具測試、npm build與diff check通過。
  - 效能／聲音：Chromium390×844、CPU6x、冷快取1.6Mbps/150ms模擬，約14.8秒可操作、初始2.80MB，角色開獎期間未消失；2秒idle主執行緒約718ms，開獎與揭曉約2110ms。BGM與SFX分開量測有訊號，靜音輸出0；數據不是實機保證。完整證據位於新活動docs/*VALIDATION.json／PERFORMANCE.json。
  - 已修正：短螢幕結果卡收下按鈕擋分頁、半透明底、錯誤緞帶比例、媒體偏好停幀與原生素材錨點；新模組主邏輯為tree.js，不沿用輪盤旋轉。
  - 限制：資料沿既有mock，未串正式資格／發獎／付款；未測實體手機，實際美術待使用者終審。Pages發布與commit以本次Git／Actions為準；確認前不宣稱已上線。

  - Christmas Star程式／素材提交：`55a389f`。24個新正式素材的提交欄據此填寫，使用者審核欄不改；下一提交只補交付追蹤。尚未推送或確認Pages結論。

  - 初版已推main `d05f964`，Pages run47262556104與素材run47262556070均success。補做iPhone UA時發現本次新增的v2/site入口錯誤沿用甜點王國手機轉址，修正為`../site-mobile/christmas-star.html`；新增真實UA的Chromium模擬回歸，CMS／商城檢查更新為34項PASS（不是實體Safari驗證）。結果卡捲動改標準`auto`以維持瀏覽器相容。修正版提交與部署以最新Git／Actions為準。

  - 最終功能版`bdfa886`已在origin/main；Pages [47262956088](https://github.com/mootech-asia/cms_system/actions/runs/47262956088)與素材 [47262955953](https://github.com/mootech-asia/cms_system/actions/runs/47262955953)均success。正式站抽驗5項PASS：EN／KO／TH各選3抽→Skip→結果三筆、v3內嵌與Shop返回v3聖誕商城、iPhone UA下v2正確進入聖誕手機版（Chromium模擬，非實體Safari）。詳見`docs/LIVE_VALIDATION.json`。`pre-report-check.sh`三項PASS：乾淨工作樹、HEAD在origin/main、重建Tailwind無差異。
  - 正式入口：[v3聖誕星願](https://mootech-asia.github.io/cms_system/v3/site/christmas-star.html)、[獨立活動](https://mootech-asia.github.io/cms_system/event/20261204_christmas_star/)。本次最後僅補發布／交付紀錄，不再改runtime。美術仍待使用者終審，mock／實機限制同上；無功能阻塞。

- 2026-12-04／Codex：Christmas Star 品質精修（本輪尚待最終提交／Pages確認）。使用者指出人物動畫嚴重閃爍，指定沿用現役 Lucky Wheel／Survival Spin 六關鍵姿勢全身光流；同時要求樹置中按紅框加大、人物右移放大並提高清晰度、移除Quantity、上方長繩木牌落至定點且不擋人物、禮物綁在鉤子、在對話直接預覽動態。
  - 角色改為6×512px完整姿勢／DIS／24幀12fps2秒，600×750 PNG與網頁格（原200×250）；使用1024×1536高清頭髮／臉／鞋靴，頭部剛性對應保細節，完整上身姿勢避免將手部中立底圖拉成殘影；source002可重建。中途發現手後衣料殘影，已調整遮擋配方後重輸出；早先功能PASS不得當成這段美術已驗收。
  - 樹保持比例與原底座位置、置中加大到標題下；右側角色不影響原Auto／Skip／Shop／跑馬燈座標。Quantity DOM／邏輯移除，主按鈕單抽，Auto依剩餘次數最多10抽。木牌去除舊直繩、用整張64×1536繩索延伸到頂端並藏入繩結，無repeat；整組由上方落到固定左側位置。禮物掛環鎖定樹圖鉤心，底層中央補金屬鉤，預設2／2／3配置。
  - 播放以HTTP快取預載壓縮回應、按需解碼，避免一次解碼所有HD圖集搶主執行緒；decoded atlas持有上限3。曾以CPU6x冷1.6Mbps/150ms模擬量到2秒24次換幀／中位83.2ms、idle Task391ms，最終素材仍需重測並以PERFORMANCE.json為準。未測實體手機。
  - 對話已附修正後idle-1 GIF；全七段近景MP4與實際頁面MP4由verify-christmas-star-quality.py輸出。最終證據、提交、部署狀態以本輪後續記錄為準。獎項／發獎仍為mock；使用者美術終審保持待審。

  - 最終重輸出後：功能／版型25項、CMS／商城／鉤位34項、品質整合（四尺寸前後座標、樹置中加大、木牌不擋人物、長繩無repeat、實際落下與定點、七段首尾／母帶／播放）PASS；根素材／活動素材／結構、2項素材工具測試與npm build PASS。新增docs/QUALITY_REVISION.md對應使用者原話與證據。七段影片28秒600×840、12fps，每段2秒重播2次；頁面實錄與影片已直接嵌入對話。
  - 最終獨立效能模擬：冷1.6Mbps／150ms、CPU6x，約19.2秒可操作，初始3.34MB；idle2秒Task406ms、24次換幀中位83.4ms；抽獎＋揭曉Task2028ms。一次與其他瀏覽器／PNG回歸重疊的量測曾僅2次換幀，停止並獨立重測後恢復24次；報告以獨立條件為準，不是實機保證。將腳本加入換幀數斷言避免未來低幀數卻回報PASS。

  - 精修程式／25個現行新素材／source002已提交`0f5371e`；提交欄據此更新，使用者審核欄保持待審。尚待推送、Pages成功與正式站抽驗。

  - 換幀斷言加入後再次獨立重測PASS：19.8秒可操作、初始3.34MB，idle2秒24次／83.3ms、Task412ms；開獎至揭曉Task2352ms。最終效能／聲音報告已更新。

  - 精修正式來源`e328159`（runtime／素材`0f5371e`）已在origin/main；Pages run47271649807與素材run47271649822均success。正式站EN／KO／TH的600×750角色、12fps實際換幀、Quantity移除、7個掛環／長繩／單抽結果／人物不遮擋，以及v3內嵌／Shop共4項PASS，見新LIVE_VALIDATION.json。pre-report-check三項PASS（乾淨工作樹、HEAD在origin/main、重建無差異）；交付33/33 PASS。後續只補這份正式抽驗紀錄，不改runtime。
  - 對話內影片：/workspace/deliverables/christmas-star/character-seven-clips.mp4（28秒／12fps七段各重播兩次）、page-performance.mp4（頁面實錄），已直接附在本對話。實體手機、使用者美術終審與正式發獎後端仍未涵蓋。

- 2026-12-04／Codex：使用者再次退回Christmas人物「有明顯閃爍」，並指出幀數不夠、要求每一個動作單獨在對話看預覽。上一輪24樣本／12fps的換幀測試不能當成外觀穩定驗收。已確認SRC002仍混用多張完整上身姿勢／眼口，再做雙向光流混合，會改變刺繡、材質與邊緣；這是上一輪製作方式的問題。
  - 改採逐段代表段：SRC003只先做待機一，單一高清角色紋理、全畫面連續UV形變，無姿勢圖RGB替換、無交叉淡化、無拆肢貼片；24fps／48幀／2秒（最新幀數回饋取代本段舊12fps）。呼吸、髮尾與一次眨眼；600×750、首尾相同、腳部區域像素固定，無損WebP實際48幀2000ms。
  - 已在對話直接貼「待機一」單段MP4與同速前後對照，兩支6秒24fps，各重播3次；檔案/workspace/deliverables/christmas-star/idle-1-single-texture-24fps.mp4及idle-1-before-after-24fps.mp4。此為獨立候選，尚未換正式站或其餘六段；未宣稱全部修好。
  - 已依使用者逐段檢視方式詢問待機一仍有閃爍／流暢／幅度太小的回饋；後續先按回饋修正此代表段，再逐個製作其餘動作。這是2D紋理形變，不是新的綁骨3D模型，也不證明大幅手勢能直接沿用。原正式站仍是dd9edd6／12fps素材。

- 2026-12-04／Codex：後續使用者認為七段微動雖較流暢，但幅度、差異性不足，指定活潑現場主持人；拆肢／2.5D手臂試作亦被退回，不能套用。已停止該方案。先前稱需要3D模型或Weave才能做連續動態的說法錯誤，已在對話更正；兔比既有完整姿勢／全畫面補間不需要這些前提。
  - 新增必讀 `.claude/skills/character-motion-rabbit/SKILL.md`，AGENTS／CLAUDE／event-workflow均導向它；依最新明確指示取代12fps／24幀與禁止兔比補間流程的衝突規則。程序區分完整原生姿勢、RGBA對位補間、輸出影格、母帶／壓縮實際影格及視覺審核；預設兩秒48格／約24fps，禁止拆肢旋轉或靜圖微晃冒充同流程。
  - 已直接讀實檔：SRC004兔比四段各48張PNG，待機／期待／回復各24張不同圖、慶祝25張；PNG首尾相同。現行IMG017／018／020／021壓縮WebP均47格、2000ms；有損雜訊造成的不同像素不能冒稱更多原生動作。實作參照 `brand/moo-rabbit/tools/build_video_call.py` 的DIS與預乘RGBA；該腳本另含三秒時序／品牌UI，不是活動可直接執行的共用匯出器。
  - **下一步順序：人物 → 音效 → 控制區排版。** 女角新七段尚未重做完成，不可宣稱已達標。先以完整角色、密集連續姿勢修好大幅揮手代表段，再依同方向擴展；對話逐段貼可播放預覽。
  - 音效：已找到Git共91個音訊；Seal Online在 `docs/audio-audition/seal-online/audio` 有25候選，甜點王國亦獲准依需求選用。尚未套新聲音；人物完成後再做，不新增試聽網站。
  - 控制區新要求：剩餘次數獨立第一排；DRAW／Auto／Skip／Shop Now四顆於下方兩列、等寬對齊。明確等人物完成再修；未開始這項重排。
  - 工作樹另有前次已授權的紅金音效／箭頭素材、人物右移20px、Winners避星與各版Event日期排序；尚未提交／發布。局部九情境（en/ko/th×320/360/390）紅圖切換、Auto→Skip→結果翻頁、Winners字不壓星通過；CMS排序原34情境已驗。這些不得混寫成角色完成。

- 2026-12-04／Codex：依使用者連續明確指示「上一輪先上正式，再回頭修動態」，先發布上一輪紅金音效／分頁按鈕、人物右移20px、Winners避星、各版Event日期排序，以及已預覽且流暢度獲肯定的SRC003第一版24fps微動。新大幅揮手試作被使用者指出閃爍、未通過，留在工作區，不替換正式。
  - 控制區：剩餘次數獨立一整排；DRAW／Auto、Skip／Shop兩列四顆等寬等高，保留操作ID及既有商城返回路由。
  - 角色：七段各48格／2000ms、600×750，首尾共用SRC003基準；本次是明確授權的先行平滑修正版，不冒稱新的兔比大幅展演。source003恢復48格PNG／無損母帶並保留可重建匯出器。
  - 超大單張3600×6000圖集在CPU6x模擬嚴重掉幀，已拆為每段三張2400×3000（16格／張），保留每格600×750，RGB有損quality92、alpha逐格相同；播放器依每段frameCount／durationMs切換，共同首尾不再依賴每段等長。首屏只等高清poster，動畫下載完成前保留人物；decoded clip cache上限2，背景僅預取壓縮回應。
  - 使用者最新釐清：秒數依演出，不固定2／3秒，要求只有任意動作無縫串聯與製作品質；已同步兔比SOP／CLAUDE／event-workflow。第一版既有微動仍為兩秒，並非後續硬限制。
  - 驗證：分圖前活動功能／三語四尺寸與2×2排列25項、CMS／商城／排序34項、根1192素材／event299素材及49原稿、build與diff check通過。分圖後正式發布smoke另見RELEASE_VALIDATION.json。舊PERFORMANCE.json明確標歷史12fps，不能當本輪低階效能通過證據；使用者授權先發布，分圖後CPU6x重測放在後續動態工作。
  - 新揮手中段預覽／workspace/deliverables/christmas-star/host-wave-cycle-24fps.mp4 已在對話貼出；使用者「有閃爍。不通過」，須修製作一致性，不准重貼為合格。暫存完整姿勢與試算在／tmp/christmas-wholepose，未套正式。音效選用仍在人物之後。
  - 版本 3cd75ca 已於台北時間 16:19 上正式。GitHub Pages 47295913957 與素材檢查 47295914105 均通過。從正式 v3 入口驗到新版 iframe、抽數首列與四顆等寬按鈕，並操作 Auto、Skip、結果翻頁及音量切換；正式檔案比對與測量見活動 docs/RELEASE_VALIDATION.json。

- 2026-12-04／Christmas Star 輔助按鈕補正。往下捲入活動說明時，shared runtime 產生的「回到頂端」箭頭仍是棕金圖。聖誕頁改用獨立的控制項主題，返回頂端與左右箭頭共用 IMG055；分享鍵沿用同款底框配獨立圖示，音量兩態維持 IMG053／054。著色與 hover 由主題變數控制，保留既有功能與點擊區。八個 CMS 入口同步更新活動版號，360／390／1440 的 v3 入口已實測捲動返回、自動抽獎／跳過、左右翻頁及音量切換。

- Christmas Star 輔助按鈕已於 16:28（台北）部署，版本 de9d7c6，Pages 47297384516 與素材 CI 均 success。八個正式 CMS 入口已回新版活動路徑；正式 v3 在 360／390／1440 寬度確認返回頂端鍵與左右鍵使用 IMG055，實測返回頁首、音效切換及獎項前後翻頁。更新後完整活動測試 25 項通過。
- 主持人下一輪要求已釐清：演出從原始製作時即須連續；不可用補幀或調整幀率代替。使用者指出中獎跳躍試作仍閃爍，這支留作退回紀錄。兔比的歷史序列保留真實來源；主持人後續改成原生逐格或直接取樣整段連續演出。當前測試不套用正式活動。

- Christmas Star 本輪獲授權正式套用髮尾版歡呼小跳。IMG070 對應 SRC005 已預覽的 16 格，12fps，無損圖集。每次新開頁第一次中獎優先演出，其餘反應接續既有輪替。v3 入口實際單抽測得待機 → 期待 → 小跳 → 領取後待機，三次切換均自第 0 格開始。

- Christmas Star 歡呼切換修正版已套入本機 CMS。IMG070 保留 16 張、12fps；SRC005/finished 是逐張校正後的成品。修正進出站姿的頭頂和服裝對位、可辨識材質的細節差異。播放器遇到跨段延遲時先呈現舊段末幀，再從新段第 0 幀起算。
  - 本機 360／390 寬度確認待機 → 歡呼 → 待機；390 錄下完整 0–15 格。模擬主執行緒延遲時依序呈現 47→0→1、15→0→1，四個接點畫布像素相同。完整抽獎另錄 12.84 秒；26 項功能檢查、素材清單及無損圖集對照通過。使用者已授權此修正版上正式，從 v3 入口觀看接點。

- Christmas Star 操作與音樂更新。背景曲選用使用者 Seal Online 庫 Sound TeMP《Christmas Story》（34.mp3），女聲用 voice4010.wav。抽中和再試一次皆登記一段歡呼，女聲在該段第一次到達指定動作格時播放；快速連抽和關閉結果不會取消已登記的歡呼。未跳過時使用原有期待圖集。此批沿用既有全部角色圖檔。
  - 啟用的操作鈕共用點擊回饋，包含獎項翻頁、紀錄翻頁、回頂與語言鈕；支援滑鼠滑入回彈及短音、停用及靜音狀態。Winners 在缺少真實資料時顯示有遮罩、明示示範的多語得獎名單；使用目前有效獎項，雙組捲動。
  - 本機 v3 以實際混音錄到期待、跳躍第 6 格的歡呼、領取與回到待機。三連抽全為再試一次、按 Skip、立刻領取仍有三段歡呼音；左右與回頂各一次點擊聲。26 項既有檢查、全站素材與活動清單通過。

- 操作與音樂版本 f6309f2 已上 GitHub Pages（47310027845）；正式 v3 確認取回 Christmas Story 音檔，跳躍第 6 格播放歡呼，Winners 顯示 Demo 遮罩資料。在正式活動頁以測試資料走完三連抽 Skip，三次再試一次各自播放一次女聲。
- 人物新圖集留在本機 christmas-host-stage 分支。IMG071–076 為三待機、緊張期待、拍手和朝樹方向舉手；與 IMG070 歡呼小跳共七段。每段 16 張 600×750 PNG、12 fps，共同起訖站姿；原畫格 256×384。固定踏步鏡位，將雙臂歡呼改向樹，手機畫面可見兩手。七段各錄兩個循環並附 ZIP。七組共112張逐格與圖集像素驗證通過，本機操作測試 25 項通過。新動態未部署。

- 使用者授權七段人物動作上正式以檢視銜接。移除主持人女聲及其預載與播放呼叫，原檔改存 SRC008。抽獎仍排入完整歡呼視覺；背景曲、操作和開獎音效沿用原配置。CMS 各入口同步切到 host-seven-no-voice。

- Christmas Star 待機改為五輪自然呼吸（約 10 秒）再穿插一個招手、介紹樹或踏步。保留 IMG074 緊張期待；新 IMG077 在揭曉後向觀眾高舉雙掌、張指歡呼，接回共同站姿，小跳與拍手輪替。揭曉吊牌同步提早落下，角色向舞台內調整 14px，讓手機畫面完整容納指尖。女聲維持關閉。
- IMG077 來自 SRC007 的 4×4 全身原畫，16 個時間點、12 fps、透明 600×750 成品；沿用已發布的 24 fps 呼吸。舞台加入微風細雪、三層流光和錯開亮滅的 33 顆燈珠。3–12 個禮物隨機增減掛位，保留其他禮物的位置，分頁內記住配置。
- 本機驗證 26 項活動測試、34 項 CMS／商城／掛鉤測試及兩份素材清單。390px CMS 實播依序為呼吸、招手、呼吸、期待、雙掌歡呼、呼吸，每次切段由第 0 格開始。手機美術終審以本輪實播為準。

- 依最新回饋重設開獎與歡呼兩段。開獎 IMG078 是主持人轉身向樹側耳聽禮物，等待時在原畫第 7–9 格往返，接到揭曉後完成收手。結果第一段 IMG079 改為側踏、笑著握拳收肘，另一手輕展；小跳、拍手仍輪替。兩段各 16 個原畫時點，來源 256×384／格、正式輸出 600×750 RGBA、12 fps。首尾共用基準，原生圖格播放遇到延遲時延長該次演出以保留姿勢。
- 木牌寬度依伸手最左位置調整。樹頂五角星沿原始金屬輪廓加上流光與五顆獨立燈點，減少動態時常亮。已完成 27 項活動驗證、34 項 CMS／商城／掛鉤檢查。390px 實播驗證兩段均呈現 0–15 全部原生畫格、首格切換和回到呼吸。三連抽按 Skip 並立刻領取後三種歡呼依序播放。兩段個別預覽與實際抽獎錄影已輸出；視覺效果由使用者審閱。

- 使用者指定將兩個新期待動作發布。IMG080–081 跺腳、IMG082–083 合掌依同頁一般抽獎次序輪替，每段 32 格、12 fps。共同站姿等待下一段解碼；Skip 維持結算與歡呼，CMS 八個入口一起更新版本。原畫與逐格來源為 SRC009。

- 聖誕開獎輪替改為首抽睜大眼，接續跺腳、合掌。首段取回 55a389f 的 24 格原畫；另兩段以十二張四格高解析原畫重做。每段 24 格、12fps、600×750 RGBA，測試包含滑離舞台返回後接續、正常開獎的三種歡呼與回呼吸。IMG078 側耳圖集退回原稿，往返播放邏輯移除。三段舞台錄影與放大預覽放在 /workspace/deliverables/christmas-star/host-hd/。

- 2026-12-07 聖誕主持人三段期待使用 SRC010 全身原畫與固定 768×960 畫布。首抽向上看、雙拳收在胸前，第二抽交替跺腳，第三抽正面合掌。前兩段各 24 格、合掌 22 格，12 fps。64 張動作原畫與共用首尾按時間順序播放。待機實測為慢呼吸約 12 秒，插入一項輕擺、招手、歪頭等短動作後回到呼吸。390px V3 頁面連抽三次播放全部畫格並各接歡呼。原速動圖與舞台錄影在活動 docs/previews；機型效能與美術終審仍待實機確認。正式入口版本碼 draw-host-native-hd2，發布記錄以 GitHub Pages workflow 為準。

- 2026-12-07 聖誕主持人依使用者指示回到兔比雙向全畫面 DIS。SRC011 引用 SRC010 每段六個完整姿勢，以手部遮擋與靴底作對位；握拳和跺腳各 24 個播放時點、23 個不同影格，合掌為 22 個時點、17 個不同影格。三段均維持每秒 12 格、768×960 與共用站姿。局部逐格查過手指、胸飾、承重腳與靴底，再用 390px CMS 實際連抽檢查期待接歡呼再回到呼吸。各段原速與實播影片存於活動 docs/previews/*-rabbit*。發布版本碼 rabbit-poses1，發布紀錄見 main 的 Pages workflow；未在實體手機覆核。

- 2026-12-07 聖誕活動已將原地跺腳移出開獎輪替。一般抽獎交替播放胸前握拳與正面合掌；390px 舞台連抽三次依序播放握拳、合掌、握拳，均完整接到歡呼與呼吸，未載入跺腳圖集。

- 聖誕活動預設獎池為 12 項，新增的第 8–12 項沿用原本 12 項預覽的名稱、圖示及權重。首次開啟掛滿上 3、中 4、下 5 個鉤位；同一分頁手動調整後沿用該掛位配置。

- 聖誕主持人向右移動角色畫布寬度的 7.5%，保持尺寸與站位高度。三層樹繼續置中，禮物和編號繪於角色前，保留禮物點擊與左側結果木牌。驗證包含 12 個禮物各五處點位、三種語言及手機到桌面寬度。

- 2026-12-07 聖誕首抽「抬眼、胸前握拳」在原畫對齊胸針及上下兩排金扣後重算全身雙向光流。IMG084–085 共 24 格、12 fps、768×960，首末接回原站姿。逐格比對衣飾位置，並以舞台檢查握拳→歡呼→慢呼吸及 12 個掛位。正式活動 README 含原速動圖、胸口特寫與舞台錄影。
- 2026-12-07／Claude：修正八個商城頁「剩餘抽獎次數」卡出現 3 顆「馬上抽」。新增 Sweet Kingdom（dad73bd6）與 Christmas Star（55a389f5）時，入口腳本在每個 `href="card-pack.html"` 後補新活動連結，誤複製了同樣連到 card-pack.html 的 `[data-mall-draw-now]`；移除兩顆多餘按鈕，保留一顆（連結本由 mall-products.js 依選中活動設定）。驗證：八入口選 christmas_star 時僅 1 顆可見、指向 christmas-star.html、無溢出與 JS 錯誤。日後新增活動的入口腳本需排除 data-mall-draw-now。

- 聖誕主持人 09 側踏握拳歡呼已按原畫逐格清除腰側灰白色和袖下亮點，保留紅絨布、白毛與金色裙襬。IMG079 為 16 格、12 fps，首尾共用原站姿。活動 docs/previews 有全身原速、放大前後對照及 390px 舞台錄影。
- 2026-12-07／Claude：新增 Figma 修改單 `docs/handover/figma-changes-20261207.md`＋截圖包 `figma-handover-20261207.zip`（100 張，JPEG q88，約 22MB）。範圍：CMS（接 11/23 交接，main 6b799d43：商城八入口改版、商城紀錄頁、側欄、四款活動共用變更、Sweet Kingdom Drop、Christmas Star）、官網（接 FIGMA_SYNC_2026-11-25，87fe148＝正式站 D 版）、BO（接 11/23，afd1c17：商城購買紀錄分頁、用戶列表操作下拉）；INFA 本期無提交。截圖以本機最新版拍攝，八商城入口、六活動頁、官網 D 三種寬度逐區塊、BO 兩畫面皆無 pageerror。純文件，未改 runtime。

- 聖誕主持人全 11 段共 286 格複查。IMG071/072/073/075 改由當格原畫保留動作中的手與袖口，各 16 格。IMG082–085 重新輸出兩段期待的全身雙向 DIS，修正座標圖邊界取樣造成的游離亮線。兩段中央畫面修前後逐像素一致，四邊透明。播放時所有片段延遲後逐格續播、離開畫面返回時接續原姿勢。verify-christmas-star.py 實測 11 段的 220 ms 延遲、揮手捲出再捲回、抽獎銜接與期待透明邊界，28 項通過；CMS 34 項通過。逐段 WebP、MP4 與手機舞台錄影在活動 docs/previews/action-review/。

- 已將聖誕主持人的製作與退修經驗寫入既有的兔比人物連續動畫標準程序。新增可複製的角色／單段工作單、原畫至舞台四層比對、白色污染與手部遮擋診斷、切段及離屏續播驗收。已核對專案三個規範入口、案例連結與目前的 11 段／286 格，07 案例的 6 個原生姿勢、24 格輸出及 23 張不同母帶影像均可由來源重查。

- Christmas Star 效能驗證見活動 docs/PERFORMANCE.json 的 stagePerformancePass。首屏將聖誕樹與 loading 徽章以原尺寸、相同 alpha 輸出，延後結果圖示，載入遮罩下暫停舞台動畫。角色由整套背景抓取改成下一段單一預取，重用同一個 Image，支援省流量與預取失敗後按需重試。390px 冷啟、6 倍 CPU 降速、1.6 Mbps／150ms，三次進場中位數 8.99→6.90 秒；不限速待機八秒的角色圖集傳輸 49.23→12.22 MB。11 段動畫的原圖與時序維持既有版本。28 項活動、34 項 CMS、正常／省流量／預取失敗與重試均已驗證。慢網路首次抽獎仍受高清圖集首次下載限制。

- 2026-12-08 聖誕活動 Winners 跑馬燈右側依金框圖內綠色區域內縮裁切，固定標籤位置不動。320、360、390、480、1440px 的 CMS 畫面以長文字測三個捲動時間點，修後右金框均無文字溢出。390px 畫面截圖在活動 docs/previews/ticker-right.png。

- 聖誕主持人縮小 9.6%，右側前景站位統一覆蓋樹、燈帶與禮物。三層保留 3／4／5 個禮物，移位的禮物以金繩連到樹上既有掛環。320、360、390、430、480、1440px 的 CMS 版面以 11 段共 286 格透明輪廓檢查，12 個號碼牌皆清楚；待機與跳躍定格對照在活動 docs/previews/host-foreground.jpg。

- 聖誕活動樹體、燈帶與掛位共用舞台水平中線。主持人沿用原右側前景位置，調整金繩落點來保留 12 個編號的可見度。12 組手機直橫向、平板和桌面配置量得中心差最大 0.008 CSS px，並用 286 格角色輪廓比對。舞台待機、跳躍對照見活動 docs/previews/centered-tree.jpg。

- Christmas Star 上層右金環掛一份禮物，中、下層圈選的右掛位各以單條垂直金繩連至禮盒。三層仍為 3／4／5 份。主持人顯示寬度隨舞台調整，12 組視窗以 11 段共 286 格輪廓比對，所有編號都可見。舞台對照見活動 docs/previews/straight-hooks.jpg。

### 2026-12-15｜兔比角色體系（參考 MetaWin）
- 範圍：v7 方向 A 32 頁未改（最後一次 v7 頁面提交仍是 11259147）。`v7/site/lab/tubi/` 參考 MetaWin 的代表樣（02d2e334）被使用者退回：現成姿勢重複貼圖、兔比未入場景、擅自換主色／字體／版面；已撤下（1c25597c，部署 49447189037 success，pre-report-check 全 PASS）。
- 文件：`docs/modules/v7-redesign/TUBI_SYSTEM.md`（兔比只進 v7 現行元件的插畫型位置）、`docs/art-requests/v7-a10-tubi-costume-system.md`（IMG1401～1449，先交 IMG1401 獎池、IMG1402 聖誕星願）。
- 下一步：A10 交 GPT；收件後套進 v7 首頁現行元件，總監審、截圖給使用者。A9 仍缺真人圖示、空狀態與兩張封面原稿。

### 2026-12-15｜v7 補齊 CMS 全部內容（第 3、4 批）
- 驗收：⑥獨立比對 v6→v7 33 頁（zh、登入／未登入），列出缺口。
- 第 3 批（b4fe0526，main 3c78aadb，部署 49455171996 success）：客服視窗＋聊天（佔位）＋可拖曳浮動鈕、註冊對話框（佔位）、儲值付款資訊／QR／複製地址（示意）、首頁公告彈窗 4 張與 v6 首頁 6 區塊、側欄商城紀錄移到儲值紀錄下、Bonus Shop／Rewards／App 卡片、側欄收合、頁首點數、熱門遊戲顯示更多（61 款）。
- 第 4 批（67c70764）：新增 `v7/studio/`（站名、可見語言、skin、32 頁預覽、首頁 15 區塊開關排序、12 欄寬度），根目錄入口；首頁補「探索更多」「近期贏家」。中央修正：studio 預覽 iframe 內不跳首頁公告。
- 待決：聖誕星願 config 獎項 8～12 無正式名稱；撲克區配圖暫用遊戲封面；v6 只有英文的段落由代理翻譯，待⑤複核；studio 只有中文（同 v6）。

### 2026-12-15｜收兔比 A10 美術並套進 v7
- 收件：合併 `art/v7-a10-intake`（另一工作階段的 A10 交付：獎池、6 張活動插畫、8 頭像、登入、VIP 原稿＋WebP）。
- 交付檔搬到 `v7/site/assets/images/tubi/`（原 `v7/source/images/a10-webp/`，清單與文件路徑同步）；新增 IMG1450 獎池 448×560（53,550 B）、IMG1451 聖誕星願 1280×832（72,672 B）。`tools/assets.py check` PASS。
- 套用（版面、配色不變）：首頁獎池卡右側兔比；首頁限時活動卡＋活動卡（首頁、活動總覽）改用兔比插畫，雙耳越出卡片上緣；近期贏家 48px 兔比頭像；登入框頂部氣閘場景＋揮手兔比；右側欄 VIP 卡觀星場景＋披風兔比。
- 驗證：32 頁 × 390／1920 無 JS 錯誤、404、橫向溢出；首頁 1440／390／1920 截圖目視。
- 未驗證：韓文、泰文截圖；另一工作階段文件記載頭像、登入、VIP 第二版仍待使用者認可。

### 2026-12-15｜v7 首頁限時活動卡重排、側欄收合動畫、全站互動層；新增④-A 交互設計組
- 限時活動卡：桌機與獎池卡頂端對齊，兔比雙耳越出上緣；標題移到插畫左側留白區；修掉卡片底部被裁（原因：卡片上外距讓總高超出列高）。
- 互動：側欄收合／展開改為寬度動畫（`@property --sidebar-w`）＋文字淡入；活動卡 hover 插畫上浮、分類圖示傾斜、頭像放大；卡片按下回饋；toast 進場；首屏以下區塊捲動淡入（減少動態偏好時全部關閉）。
- 部門：`docs/DEPARTMENTS.md` 在④美術下新增「④-A 交互設計組」（互動規格、狀態美術、分鏡；③負責實作）。
- 驗證：32 頁 × 390／1440 無錯誤、404、溢出，捲到底無殘留隱藏區塊；側欄寬度實測 248→72→248 有中間值。

### 2026-12-15｜收圖（A10 頭像整合、A9 兩張封面）＋首頁下半部重排
- 合併 `integrate/v7-a10-portraits`（使用者已認可的頭像、登入、VIP 第二版接入）與 `art/v7-a9-cover-masters`（IMG1304／1306 原稿、IMG1316／1318 WebP；頁面尚未引用，待使用者認可）。
- ②＋④-A 代理重排首頁下半部（worktree 提交 0b7d854e）：章節標頭、會員中心主卡、紀錄連結列、俱樂部主視覺帶、撲克與評價輪播、bento 特色、探索清單、廠商跑馬燈；總監審稿通過。
- 修正我上一輪的捲動淡入：跳到頁尾時中間區塊停在隱藏狀態，改為捲動檢查（含被跳過的區塊）。
- 移除「探索更多」的龍、錦鯉封面（73ad431e）。
- 驗證：v7 32 頁＋studio × 390／1440／1920 無 JS 錯誤、4xx、溢出；首頁 1440 整頁截圖目視；End 鍵跳底後無殘留隱藏區塊。

### 2026-12-15｜v7 換上 A9 兩張新封面
- 使用者認可：g04 改名 Diamond Vault（IMG1316）、g06 改名 Royal Roulette（IMG1318）。原 g10 也叫 Royal Roulette，為避免重名改為 Grand Roulette。撲克／優惠區仍用舊封面 04／06（非遊戲本身）。

### v7 熱門遊戲八張統一封面

以兩張核可封面為美術基準。總監派④製作，design_scope 承作 Lion’s Crown、Golden Pharaoh；event_art 承作 Wild Harvest、Grand Roulette；中央代④承作 Ace Table、Ocean Reef，並承接②套入共用遊戲資料。本輪以既有角色原稿及核可 3D 封面為 ImageGen 參考，並用實際 Chromium 卡片檢查道具、素面背心和文字留白。遊戲對照見 [A9 實卡表](docs/art-requests/v7-a9-tubi-mascot-icons.md#v7-熱門遊戲八張實卡)。發布依使用者「好了就直接替換上去」指示。其他 A9 代表樣循原審件流程。

### v7 大獎榜玩家欄改用十款圓頭小人

使用者指定 MSN 小頭風格。中央交總監核派④與②由中央承辦，技能採 design-production-3d，以 Blender 幾何母版、雙色塑料與棚燈渲染十款原創頭像。首頁大獎榜與右欄大獎摘要使用同一玩家資料，現有八列各配置一款，另兩款已備妥。[製作與交付](docs/art-requests/v7-a10-tubi-costume-system.md#大獎榜玩家預設頭像改版)。編號 IMG1501–1510 為原稿，IMG1511–1520 為正式圖。

### 2026-12-15｜v7.1 設計系統：C 階段驗收退回，修正暫停（使用者用量將盡）
- 分支 claude/relaxed-franklin-5lt8e5：A 7f9c3933、B 2734ae57 已合併；a45299ed 補登錄盤點截圖（assets check PASS）。未推 main（批次發布規則，v7.1 佇列 #1）。
- C 階段⑥驗收：功能、token、焦點框、console 皆 PASS；退回 F1 熱門遊戲插畫／照片分段、F2 公告彈窗換 A10 圖、F3 btn-field 48 列正式變體＋頁尾觸控 44、F4 客服浮鈕遮擋（scroll-padding／底部預留）、F5 profit-loss 日期篩選、F7 返回鈕統一在 h1 前、F8 規格補充內容圖片例外、F9 簽到天數一致。F6 空狀態、F10 捕魚封面待美術。證據：scratchpad/ds-c/（容器暫存）。
- 修正代理已依使用者指示停止，未產生任何改動。下一步：恢復後重派同一張修正單 → 中央重驗 → 佇列 #1 完成 → #2 活動頁兔比頂部（worktree-agent-a5cc3e5c24fc1c4aa／cedf2449，需改接新元件）。

### 2026-12-16｜v7.1 設計系統驗收退回項修正並發布
- f75c3efe：hot-games 分「Bet100 原創／真人・第三方」兩段；頁尾觸控 44；客服浮鈕避讓（scroll-padding、底部預留、焦點捲開、rail 84px）；profit-loss 日期篩選；返回鈕統一在 h1 前（9 頁）；簽到天數共用 CI_STREAK。
- 中央重驗：10 頁 × 390／1440 登入，console／4xx／溢出 0；看過 hot-games 1440、lucky-wheel 390 截圖。
- 另已上線：v7 分頁標題 CMS_Frontend_v7、左上 logo 縮小（fd48df8e）；規範頁 artifact https://claude.ai/artifact/8N5zWNJhbzUSFDy2ZpQdFs。
- 待辦：F6 空狀態、F10 捕魚封面等美術；pill 與 nav-title 觸控高度待決；佇列 #2 活動頁兔比頂部（cedf2449，需改接新元件）。

### 2026-12-16｜v7 六個活動頁頂部兔比插畫（A10-2）發布
- af099121（代理）：手機 page-head 下方兔比橫幅（耳朵越框、剩餘次數／期間疊左側）；桌機 container query 兩欄（左卡插畫＋h1＋說明＋全部活動／進入商城，右欄 H5）。新增 evp.rule* 四語。
- 3485fee8（中央）：單欄時 fit() 從橫幅頂端計算高度，避免橫幅壓縮 H5 場景（390 iframe 696px、360 592px，原代理版為 520）。
- 驗證：6 頁 × 360／390／1440／1920 zh、th390、en1440 錯誤／溢出 0（代理）；中央重量 3 頁 × 4 寬 iframe 高度與錯誤。
- 未驗：ko、jade、未登入、側欄 mini、861–1100 單欄桌機；插畫上剩餘次數為 EVENTS 示意資料，與 iframe 內數字不一致。

### 2026-12-16｜v7 觸控點擊範圍：篩選 pill 與側欄分組標題（v7.1 佇列 #5，只在工作分支）
- components.css `@media (pointer: coarse)`：.pill ::after 上下各延伸 5px（可見仍 36）；含 pill 的 overflow-x 容器加 padding-block 5／margin-block -5，避免延伸區被捲動容器裁掉；.nav-title 觸控時 44。
- 驗證：觸控模擬 390 六頁 pill 上緣外 4px、下緣外 3px 命中（約 44–45px）；抽屜 .nav-title 44；滑鼠 1440 維持 32；8 頁 × 390／1440 錯誤／溢出 0。

### 2026-12-16｜v7 補驗（⑥第二輪）與修正（v7.1 佇列 #8、#9，只在工作分支）
- ⑥補驗 0eaaa1bf：33 頁 429 次載入，錯誤／4xx／溢出 0；退回 F1–F12。jade 的 --win 琥珀維持。
- 8003ddfc：獎池 .jp-hero 改 grid 讓兔比佔獨立欄（900–1440 每 20px × 四語交集 0）；賠率選中小字 gold-ink；未登入商城次數卡改登入提示、活動卡／右欄改截止日；分類／活動名稱兩行換行不截斷；mini 側欄徽章圓點＋自製 tooltip、側欄新增「全部活動」；右欄底部 84px border 避開浮鈕；活動頁兩欄門檻 50.25rem；₩ text-mid；登入提示副標分金流／會員／活動三種。
- af3832df：活動頁橫幅只顯示截止日／進行中（剩餘次數以 H5 內為準）。
- 中央重驗：10 頁 × 390／1440 登入、390 未登入、1024，錯誤／溢出 0；首頁主卡 1220–1920 標題斷行正常。
- 待辦：側欄「每日簽到」未登入仍顯示連續天數；v7 補 ui-kit 元件展示頁；首頁區塊版型切換；美術（獎池 IMG1452、空狀態、捕魚封面）。

### 2026-12-17｜資料夾改名：v7→v4、v4～v6→封存設計區（插隊上線）
- 搬移：v4→archived-design-01、v5→archived-design-02、v6→archived-design-03、v7→v4；src/ 同步改名。vite entry、publish.mjs、event-runtime 商城連結判斷、pre-report-check 版本清單、驗證腳本、ASSET_MANIFEST（素材檔名維持 cms_v7_ 前綴）一併改路徑。
- 標題：封存區前台 Archived_Design_0N、設計後台 Archived_Design_0N_Studio；新 v4 為 CMS_Frontend_v4／CMS_Studio_v4。新 v4 內部 localStorage 與 id 仍用 v7.* 前綴（保留使用者狀態、避免與封存區鍵衝突）。
- 統一首頁：現行四版＋「Archived Designs」區（三張卡）。舊 v5／v6／v7 網址失效，舊 v4 網址直接開新 v4（使用者同意不轉址）。
- 封存區仍依規則 20 同步 CMS 修改。shared/i18n/master.json 的 targets 鍵維持 v4／v5／v6，對應 archived-design-01～03。
- 驗證：統一首頁、v1.5～v3、v4 與三個封存區 site／studio 共 19 頁標題正確、0 錯誤；四個資料夾 128 頁全載入。封存區 01 有 7 頁 --hero-image 相對路徑 404，main 上舊 v4 同一行相同（既有問題，未修）。
- 同批上線佇列第 8、9 項。

### 2026-12-17｜進站廣告點外面全關＋封存區收合（使用者指示上線）
- v1.5、v2（site／site-mobile）、v3（site／site-mobile 共用 site.js）、archived-design-01～03 的首頁進站廣告：點卡片以外（背景、卡片間空隙）或按 Esc 一次關閉全部；關閉時已勾「今天不再提醒」的卡記入當天 localStorage。與 v4 的 dialog 背景點擊行為一致（v4 本身不動）。site.js／home.js 版本參數改 20261217-popclose。
- 統一首頁封存區改 <details> 收合，預設關閉，點標題展開。
- 驗證：8 個前台 × 1440／390 共 14 組：點外面全關、勾選後重載該卡不再出現、Esc 全關、0 錯誤；點卡片內不會關。封存區預設收合、點擊開／關正常。

### 2026-12-17｜統一首頁改用 v4 設計系統（使用者指示上線）
- index.html 直接載入 v4/site/assets/css/tailwind.css（token、.btn、.badge），assets/style.css 只做版面。頂部列、主視覺（太空艙＋兔比）、數字列、v4 大卡、v3／v2／v1.5 卡、封存區收合（移除瀏覽器預設三角形）、頁尾。
- 新增 7 張版本首頁縮圖 assets/hub/cms_system_IMG1550～1556（800×500 webp，25～50KB），已登錄。
- 驗證：1440／390 截圖、0 錯誤、無橫向捲動、封存區預設收合可展開。
- 主視覺區已移除（使用者「不用這一塊」，已上線）。
- 頂部 GitHub 按鈕移除、左上改 Bet100 logo（已上線）。使用者指示之後改好就推上正式、不用再問，已寫入 CLAUDE.md。

### 2026-12-17｜v4 第三個 skin「紫晶」＋中文改隱藏快捷鍵（改好就推）
- tokens.css 新增 :root[data-skin="amethyst"]（覆寫 gold 系 token，win 維持綠）；site.js 換膚鈕改為琥珀→翡翠→紫晶循環，32 頁首段 inline 腳本與 studio 皆支援三個 skin，studio 外觀改三欄。
- 中文比照 v1.5～v3：不在前台語言選單，Ctrl+Alt+L（Mac Control+Option+L）切換中文預覽，旗標存 sessionStorage `cms-zh-preview`（與其他版本共用），選其他語言即關閉；預設語言改英文；studio 可見語言只剩 en／ko／th。
- v4 i18n.js／site.js／tailwind.css／studio.js 加版本參數 20261217-skin。CLAUDE.md 新增「至少三個 skin」規則。
- 驗證：換膚三段循環與重載保留、mall／betting-record／christmas-star／首頁紫晶截圖、手機 390、studio 三選一並即時套到預覽；語言預設 en、選單無中文、Ctrl+Alt+L 後 zh 並跨頁保留、選 ko 後關閉預覽、舊存 zh 落回 en；0 錯誤。
- 紫晶重做（使用者「好醜」）：原版只換粉紫重點色且配深色字、壓在海軍藍表面上不協調。改為整組紫黑表面（bg-0～4、line、text-mid/dim）＋飽和紫 #8657F2 配白字（對比 4.51），--gold-hi 改淺紫當強調字；components.css 的 btn-gold hover 改用 --gold-hover（未定義時沿用 --gold-hi，琥珀／翡翠不變）。三個 skin × 首頁／商城／儲值 1440＋手機首頁截圖比對。
- 中文隱藏修正（使用者「你繁體中文還是沒藏起來啊」「其他怎麼做的你就怎麼做」）：上一輪中文預覽開啟時把「繁體中文」加進選單，與 v1.5～v3 不同。改為選單永遠只有 English／한국어／ไทย，預覽時標籤顯示「中文」（同 v2），選任一語言即關閉預覽；lab 設計稿殘留字樣改 English。js 版本參數 20261217-zh2。
- v4 預設外觀改紫晶（使用者「然後v4版本預設用紫色」）：未選過外觀的訪客與 studio 預設皆為紫晶，換膚循環改為紫晶→琥珀→翡翠；已選過琥珀／翡翠的訪客保留原選擇。統一首頁 v4 縮圖（IMG1553）改拍紫晶版並更新指紋。
- v4 鈴鐺通知面板（使用者「沒有通知也要做一個彈出介面」）：按鈴鐺在下方開 360px 面板（標題、全部已讀、清單或空狀態「目前沒有通知」＋看看優惠活動），點外面／Esc／再按鈴鐺關閉並回到鈴鐺；第一次打開後紅點消失（v7.notifSeen）。NOTICES 目前為空（預覽站無通知來源，佔位）。驗證：紫晶 en／琥珀 ko／翡翠 th 三組截圖與開關操作，0 錯誤。

### v4 公告專用插畫與獎池重畫收件

本次從 `main` 的 `32d8f1a9` 接單。Claude 的設計系統已由總監定案，並在 `6563e240` 補充三套外觀、隱藏中文與浮層規格。④依 A10 造型及專用活動動作重畫四張公告，由②套到 v4 現行公告視窗。四圖合計列入 v4.2 #6，候選分支 `art/v4-announcements-jackpot`。另收 v4.1 #7 獎池原稿與 WebP，使用者認可前以本機實卡疊圖送審。F6 空狀態與 F10 捕魚封面依 v4.1 #1 原紀錄續追。[交件對照](docs/art-requests/v7-a10-tubi-costume-system.md#v4-公告專用圖與獎池候選交件)。

### 2026-12-21｜收 art/v4-announcements-jackpot 並發布
- 使用者「推上正式」：獎池 IMG1453、四張公告、捕魚八封面、空狀態兩張、F6 搜尋／篩選修正上 main。
- A11 分類圖示：熱門、捕魚兩張代表樣僅收件未套用；Claude 總監意見：捕魚魚餌在 48px 份量不足，建議加大。其餘六張待使用者認可方向。

### 2026-12-21｜v4 翡翠外觀換成藍寶
- tokens.css `[data-skin="sapphire"]`；SKINS、i18n、studio、32 頁 head 腳本同步；舊 `jade` 儲存值自動轉為 sapphire。
- 驗證：三外觀 × 首頁／商城／儲值 1440、首頁 390 截圖；換膚循環紫晶→琥珀→藍寶；舊 jade 轉換；console 0 錯誤。

### 2026-12-21｜A9 五張新封面套用 v4
- site.js GAMES 新增 g01／g03／g07／g08／g13 五款老虎機；TUBI_COVER 補入五張，熱門／老虎機／小遊戲列表的補位封面也會輪到新圖。首頁熱門列固定顯示 8 款（含五張新封面），其餘在熱門遊戲頁。
- 驗證：首頁三外觀 1440、紫晶 1024／390；熱門、老虎機、小遊戲 390／1440；圖片全數載入、console 0、無橫向溢出。

### 2026-12-21｜v4 補版面（使用者「把該補的補上」）
- 144a1c2f（②＋③代理）：check-in／referral／security／about／sport 加頁首圖槽（PAGE_ART，暫用兔比圖，A12 交件後換 src）、簽到 7 天獎勵軌、推薦三步驟與統計、安全等級、關於我們客服卡與直式分頁、斷線提示（IMG1366）。
- 中央重驗：7 頁 × 360／1440 × 紫晶／藍寶 × 登入／未登入 × 泰文，56 次 0 錯誤、0 失效請求、0 溢出；看過 8 張截圖。
- 待解：第 7 天獎勵 100 Points（ciReward）與側欄／首頁文案「第 7 天送卡包」不一致；兩個 Telegram 帳號並存；簽到頁自動簽到所以「簽到」按鈕不出現。A12 美術待 GPT。

### 2026-12-21｜A12 收件並套用
- 合併 art/v4-a12-fill-gaps（14 張）。PAGE_ART 改用 headers IMG1690～1694；儲值通道改用 IMG1630～1632（96px）；帳戶頁、首頁 VIP 卡改用 IMG1672（192px）、右側欄 IMG1662（96px）、獎勵俱樂部 IMG1674。IMG1633 信用卡、其他 VIP 等級暫無掛點。
- 驗證：8 頁 × 390／1440 × 三外觀，48 次 0 錯誤、0 失效請求、0 破圖、0 溢出；看過截圖。

### 2026-12-21｜v4 預設外觀改回琥珀
- 32 頁 head 腳本、site.js SKINS／load 預設、studio 預設與標示改為琥珀；換膚順序琥珀→紫晶→藍寶；已選紫晶／藍寶者保留，舊 jade 仍轉藍寶。統一首頁 v4 縮圖 IMG1553 重拍琥珀版。

### 2026-12-21｜v4 阻擋頁 unavailable.html

使用者：「製作一個頁面寫 this page is no longer available 阻擋的頁面」。總監指派②版面（主責）＋⑤四語，中央承辦；ui-craft 規範沿用既有 `.panel`／`.btn`／`.badge` 與 IMG1365 兔比空狀態插畫，不新增 CSS 或素材。新增 `v4/site/unavailable.html`（noindex，保留 v4 外框）、i18n `gone.*` 四語、studio「其他」頁清單。⑥ 本機 Chromium：琥珀／紫晶／藍寶 × 390／1440 截圖、ko／th 390 無溢出、客服鈕開啟對話框、回到大廳導回首頁、console 與 ≥400 回應 0。只做 v4；其他版本（v1.5～v3、封存區）未同步。

### 2026-12-21｜阻擋頁同步到所有版本

使用者：「每個頁面都要用每個設計去套用」。`unavailable.html` 新增到 v1.5/site、v2/site（手機 UA 轉 v2/site-mobile/unavailable.html）、v2/site-mobile、v3/site、v3/site-mobile、archived-design-01～03/site，各版用自己的面板、按鈕、token 與客服入口（v1.5 為 `WIN15.showCustomerServiceModal`，已加入匯出；v2/site 為 Telegram 連結；v2m／封存區為 `data-cs-open`；v3 為 `data-action="open-cs"`）。四語字串加到各版字典（v1.5 只有 zh／ko／en）。v3 的 `.grid` 會覆蓋 Tailwind 的 grid，所以 v3 兩版改用 `ap-panel`／`btn` 加 token 行內樣式。v2、v3、archived 01～03 studio 頁面清單已加入。⑥ 本機 Chromium：各版 3 個 skin（v1.5 無 skin）× 390／1440（手機版只看 390）截圖、ko／th 390 無溢出、客服鈕與回到大廳實測、console 0、studio 6 套載入無錯誤。未驗證：實機手機 UA 轉址、Safari。

### 2026-12-21｜阻擋頁改為擋 IP 用的獨立整頁

使用者：「這個設計應該是整個頁面」「可能用途是擋ip」「總之是一整個頁面」。9 個 `unavailable.html`（v4、v1.5、v2 site／site-mobile、v3 site／site-mobile、archived-design-01～03）改為獨立頁：只載入該版 CSS，不載入外框與 site.js（不會跳進站廣告），頁內小腳本依各版語系鍵套四語並加上 `i18n-ready`（各版 CSS 在此 class 出現前隱藏 body），依各版 skin 鍵套外觀（v2/site 另換 themes/*.css）。內容：品牌 logo、圖示（v4 用 IMG1365 兔比）、「存取受限」、This page is no longer available、IP／地區受限說明、Telegram（win10096cs）與 Email（support@bet100.gg）。撤回上一版加進各版字典的 gone.* 與 v1.5 的 showCustomerServiceModal 匯出。v2/site 的 main.css 未分層，會蓋過 Tailwind 的 h1／img／a 樣式，該頁相關 utility 加 `!`。⑥ 本機 Chromium：各版 3 skin（v1.5 無 skin）× 390／1440（手機版只看 390）、ko／th、console 0、無溢出、無導覽元素。未驗證：Safari、實機、真正的 IP 封鎖接線（需伺服器或 CDN 規則把被擋流量導到此頁）。

### 2026-12-21｜阻擋頁精簡為英韓雙語

使用者圈出 logo 與客服按鈕「不要」「紅框移除」，再指示「文字用英文＋韓文」「那句刪掉」。9 個 `unavailable.html` 只留圖示（v4 兔比）、Access restricted · 접속 제한、英韓標題與英韓一句說明；移除語系腳本（不再跟語系切換），韓文 `word-break: keep-all`。⑥ 本機 44 情境（各版 3 skin × 390／1440）console 0、無溢出、無連結與 logo。

### 2026-12-21｜設計改動備份到 littlebow11549/mootech（待使用者建 repo）

使用者：「把目前在jkson的每一個工作專案 都合併進去littlebow11549 專案寫mootech」「未來只要有改動設計。11549那邊也要備份一份」。已確認範圍為 mootech-asia 四個 repo，做法為一個私有 repo、每專案一個子資料夾並保留歷史。阻擋：本 session 的 GitHub 身分是 JKson188，無法在個人帳號 littlebow11549 底下建 repo（orgs API 404）。下一步：使用者用 littlebow11549 建空的私有 repo `mootech` 並授權 Claude GitHub App，之後以 add_repo 接上、git subtree 匯入四個 repo（cms_system 本機為淺複本、.git 約 2.6 GB，匯入前需取得完整歷史），再依 CLAUDE.md 新規則每次設計改動同步。

### 2026-12-21｜littlebow11549/mootech 備份完成

四個 repo 已連同歷史併入 `littlebow11549/mootech` 的 main（`887d6995`），每個 repo 一個資料夾：cms_system 1467、mootech_website 220、bo_system 94、Informatica-Administrator 15 個 commit，四個資料夾內容與來源分支逐一比對 tree 相同。cms_system 歷史約 3.2 GB，分批推送。遠端殘留暫存分支 `import-tmp`（session 代理拒絕刪除分支），可由使用者在 GitHub 刪除，不影響 main。之後設計改動依 CLAUDE.md 同步。

## 2026-12-22 BB-16 狗狗波特的驚喜

v4/site/events.html → porter.html → event/20261222_porters_surprise/。使用者核准發布免費試玩。已驗手機模擬、讀取、環視、散步尋寶、返回選取、單開及全開。無扣點或發獎。實機效能待驗。

BB-17　補波特活動卡及桌面主圖 IMG032，1280×832 WebP，手機保留直達遊戲版面。

## BB-18 庭園尋寶

v4 波特試玩採用 E26～28。每次載入重排 10 處，單開計 1、全開計 7。每輪第 1～50 抽隨機解鎖一次。待挖加已挖上限 3，進度保留在同一瀏覽器。測試整趟獨立，沒有扣點與發獎。單元測試涵蓋保底、跨批次、重載、上限與 2,000 組佈局。實體手機及跨裝置同步未驗。接手請依 LIB-01～10 先查 E28 與 BB-18，保留這一版模型及獨立測試流程。

## 2026-12-22 BB-19／20　波特整合調整

廢棄初版大緞帶及金框，改為精簡玩法與獎品簿。標題跟隨 CMS 現行語系，保留英、韓、泰與編輯者繁中預覽。只有波特 iframe 啟用 data-sync-locale，切換時沿用當局。Walk 移至提示上方。七顆泡泡滑入或觸碰有彈性，庭院隱藏獎改為金色薄膜、立體開蓋寶箱與寶石。

保留原驗收模型及抽取進度。待機與揭曉各有五個動作分支，點波特搔癢後轉向叫，移動依速度混合原始走路剪輯。首次操作解鎖聲音，沿用舊音效並加入新音效及英語合成短句。其餘語言優先使用裝置的本機聲線，缺少時用內建短歡呼。無付費語音請求、未串接扣點或發獎。

共用庫 E29／30 版本 4c27ccc。檢查包含原 GLB 的 1,680 個骨架樣本、六項庭園測試、CMS 360×780 受控時鐘 WebGL 測試、單開和兩次七開、語言切換、20 段解碼、摸身體及隱藏獎測試。360／390、窄橫屏及桌機另以瀏覽器介面測試。手機實機、長時間效能、全語系原生發音與使用者美術終審待驗。

續接提示詞「先查預設分支 LIB-01～10、E17～19 與 E28～30。從 v4/site/events.html 進入波特，沿用 BB-20 原綁骨、簡潔視窗及 CMS 語系，複驗真機步行、聲音與多語，保留試玩和結算邊界。」

## 2026-12-23 波特活動改正式名稱

- `event/20261222_mystery_box` 改為 `event/20261222_porters_surprise`，素材前綴同步改為 `porters_surprise_`；商城鍵值同名更新，`?event=mystery_box` 仍可用。
- 舊網址由 `scripts/stage-pages.py` 在部署時產生轉址頁，repo 內不留舊資料夾。`littlebow11549/games` 遊戲中心（`assets/js/hub.js`）仍連舊網址，靠轉址運作，下次改該 repo 時更新。
- 玩家暫存鍵沒有改，試玩次數保留。
- 進行中的其他分支若還改舊路徑，合併時要搬到新資料夾。
- `CLAUDE.md` 鐵則 5、6：新活動開在 `event/` 並用正式名稱；必須備份到 `littlebow11549/mootech` 並附 commit；新遊戲等使用者說 OK、製作完成後才一次備份。

## 2026-12-23 喵來神掌（進行中，未發布）

分支 `claude/meow-palm-architecture`，完整交接見 [event/20261223_meow_palm/docs/HANDOFF.md](event/20261223_meow_palm/docs/HANDOFF.md)，素材接入規格見同資料夾 `STAGE_CONTRACT.md`。投幣到抽寶的簡單幾何版可操作；三招效果、16 個候選音效、對位截圖與遮罩、裝置與異常測試已完成一輪，真實手機未測；不推 main、不接真實金流，使用者說 OK 且製作完成後才備份。

### 2026-12-24｜上傳青藍電源開關原型
- 使用者上傳 Power-Switch-UI.zip，放在 prototypes/power-switch-ui/（原檔 index.html／styles.css／app.js／README.txt，未改互動）。底圖原稿 IMG1701 放 source/images，頁面改用壓縮 WebP IMG1700（2,426,330 → 219,078 bytes），已登錄素材清單。
- 驗證：390／1440 開啟、點開關跳更新視窗、Update Now 跑完、再點變 Connected；console 0、無失效請求。
- 2026-12-24 音效：使用者「要配上高科技按鈕音效」→ 新增 sfx.js（不改 app.js）與 8 個合成音效 SFX026～033（WAV 原稿 SFX034～041 與合成腳本在 source/sounds/），已登錄素材清單。驗證：按下、開機、連線、關機、更新視窗開／關、進度、完成皆各響一次。
- 2026-12-24 開啟動畫：使用者上傳即夢影片與兩個 WAV「套入開啟的時候。影片視情況可以加速」→ 連線時播放原片 2.0～5.0 秒（1.5 倍速，VID009，365KB），同時播 SFX042 開機撞擊＋SFX043 充能（重擊對準 1.0 秒閃光）；app.js 連線延遲 750→1000ms 對準閃光；移除被取代的合成音 SFX027／028（原稿 035／036）。驗證 390：影片 0→2.0 秒播放、1.0 秒切 Connected、播完淡出與靜態底圖同格；音效各一次；console 0。
- 2026-12-24 使用者「把讀取聲音移除。難聽死了」→ 移除更新進度每 10% 的讀取音（SFX032，原稿 SFX040）；更新完成音保留。
- 2026-12-24 使用者「100％的也移除」「彈出 改成。9176 這個」「打開用11020」→ 移除更新完成音（SFX033／041）；更新視窗彈出改用 9176（SFX042 改名 psw-dialog-open，取代合成音 SFX030／038，彈出時不再疊按鍵聲）；打開電源只播 11020（SFX043）。驗證：彈出只響 9176、打開只響 11020、更新過程與 100% 無聲。
- 2026-12-24 使用者上傳 counting-518133.mp3「loading. 音效」→ 更新進行中循環播放（SFX046，原檔太小聲已 +20dB；原檔 SFX047），100% 時 0.12 秒淡出。驗證 390：Update Now 後 2.18 秒開始循環、8.54 秒（100%）停止，console 0。
- 2026-12-24 使用者「你合成的都很爛。移除」並上傳 clunk 按鍵聲、power-down 關閉音 → 合成音全數移除（SFX026／029／031 與原稿 034／037／039、synth_sfx.py）；按鍵改 SFX048（原檔 049）、關閉電源改 SFX050（原檔 051）、關掉更新視窗只剩按鍵聲。原型現在只用使用者提供的 5 個音效。
- 2026-12-24 使用者「預設是尚未打開的樣子。點打開直接動畫」「目前按下去播動畫後。會有斷的的感覺」「我要所有動作都是連續的」「不要有數字」→ app.js updated=true（不再先跳更新視窗）；待機改顯示影片 2.0 秒暗燈格 IMG1702；新增關閉動畫 VID011（原片 0～2.0 秒、2 倍速，末格＝待機格）；開啟動畫播完停在末格不淡出；切換一律等新影片第一格上畫面後才換層（rVFC）；移除計時數字。驗證 390：開→關→開→關兩輪連續截圖，切換瞬間相鄰畫面差 0.0～0.4（其餘為動畫本身變化），console 0。
- 2026-12-24 使用者「數字加回去」→ 計時數字 #timer 恢復（未開啟 00:00:00，開啟後從 Connected 起算）。
- 2026-12-24 使用者上傳新即夢影片「拿這段去更新」「開跟關分別幫我裁剪。但要注意連續性」「音效可以直接用。移除原本的也行」→ 開啟 VID012（原片 1.6～5.05 秒、1.5x）、關閉 VID013（亮燈 0.25 秒溶接＋原片 0～1.6 秒、1.5x）、待機 IMG1703（全暗＝開啟首格）、亮燈 IMG1704；音效改用原片同段聲音 SFX052／053（atempo 保持音高）；移除 11020、clunk、降頻嗡聲與舊影片／底圖（VID009～011、IMG1700／1702、SFX043／045／048～051）。驗證 390：開關兩輪連拍，切換瞬間差 0.5～0.8（編碼雜訊級），console 0。
- 2026-12-24 使用者「一開始的強制更新呢。介面呢」→ 我先前把「預設未開啟、點了直接動畫」誤做成拿掉強制更新（updated=true），是我造成的；已改回 updated=false：第一次按電源先彈出 Update Required，更新完成後再按才播開啟動畫。驗證 390：彈出→Update Now 進度→完成→按電源 Connected，音效 9176／loading／開啟音各一次，console 0。
- 2026-12-24 使用者上傳兩支即夢影片「影片更新」→ 其中一支是現行開關動畫的高解析版（2160×3824，與 VID014 逐格相同），換掉舊檔：開啟 VID015、關閉 VID016（1080×1912，裁切點與倍速不變）、待機 IMG1705、亮燈 IMG1706、原片 VID017；音效同段聲音沿用 SFX052／053。連拍時抓到兩個不連續並修正：待機圖比影片暗約 1 階（轉檔進位，已對齊且待機改停在開啟影片第一格）；關閉瞬間偶爾閃一格待機圖（影片換層漏畫，亮燈時底圖改墊亮燈圖）。驗證：390／1440 更新視窗→更新→開關兩輪，console 0、無失效請求；逐格擷取 8 次關閉、2 次開啟無閃格。只用桌面 Chromium 驗過，iPhone／Android 實機未驗。技能庫：已查，採用 evidence-method 連續格驗收。
- 2026-12-24 使用者「加測試按鈕切換失敗」→ 新增 failed 狀態與下方測試按鈕（沿用 details-button 樣式）：On 時按電源播開啟動畫→失敗動畫 VID018，停紅燈並顯示 Connection failed，再按重新連線。原片（VID019）以原圖為首幀，按鈕位置比開啟動畫小約 2%，裁片時已縮放對齊、校色，前 0.25 秒溶接；停格 IMG1707、音效 SFX054。驗證：390／1440 失敗→重試再失敗→關閉測試後連上→關→開，console 0；390 逐格擷取五段切換無閃格。實機未驗。
- 2026-12-24 使用者「移除測試連線失敗。直接套用。未來真的失敗了用這段」→ 移除測試按鈕；app.js 改看 window.connectVPN() 的結果，false／reject 播失敗動畫，未定義時一律成功（原型目前沒有真的連線，所以平常看不到紅燈）。失敗影片改為預先載入，斷網時也播得出來。
- 2026-12-24 使用者上傳「連線中」循環影片並指示套入、注意連續性 → VID020 接在開啟動畫之後循環，到關閉或失敗為止（原片 VID021）。原片只有 720×1280，所以靜態底改用高解析亮燈格、只疊原片動態光；同時修正失敗動畫 VID018／IMG1707 約 1 階的偏色。驗證：390／1440 開啟、循環一圈以上、循環中關閉、等 6 秒連上、等 6 秒失敗、重試、快速開關，console 0；390 逐格量測循環接點與開啟→循環無跳動。實機未驗。
- 2026-12-24 曾把待機格與開關動畫的光改成暗靛紫（5f0345de），使用者「第一張不要換啊。我只要你關閉的部分做調整」→ 待機格、開啟與關閉動畫全部還原；暗靛紫只用在「關閉中」循環影片。
- 2026-12-24 使用者上傳「關閉中」影片「先套入看看。雖然我還是不太滿意」→ VID024 接在待機與關閉後循環（原片 VID025）；第一張待機格與開關動畫不變。原片開頭有多餘的光點圈，未採用。上方光芒原片是亮藍白色，照原片保留，未改色。此版為試套，使用者可能再換片。
- 2026-12-24 使用者「應該一進去頁面強制更新完。就要播放待機片段了」→ 更新視窗改為進頁就彈出，更新完成、視窗關閉時開始循環待機片段（VID024）；音檔改為進頁預先下載，第一次點 Update Now 就有 loading 音。沒更新就關視窗時停在待機格，按電源再彈出。
- 2026-12-24 進頁彈出更新視窗後，程式移動焦點使電源鈕留下藍綠焦點框 → 焦點框改為只在使用鍵盤後顯示。
- 2026-12-24 使用者「讀取的音太尖銳。調低音量」→ 更新中循環音 SFX046 音量 0.7 改 0.3（約小 7 dB），音檔不變。
- 2026-12-24 使用者「還是有點刺耳，把高音削掉」→ 原音幾乎全是 7.4 kHz 的滴答聲，直接濾掉會變無聲；改為把原檔每一下降兩個八度（主音約 1.85 kHz）、節奏不變、再濾掉高頻 → SFX055 取代 SFX046，音量維持 0.3。


## AR-066 host representative opt-in preview (2026-12-27)
- Scope: Lucky Wheel Rabbit and Christmas Star Christmas Girl. Guard unchanged. Skill lookup: skill-library README, CMS project map, event-workflow and character-motion-rabbit; adopted current user-approved 3D approach and existing Guard renderer baseline, not historical DIS 2D production.
- Existing source art branch d716c78 contains only two verified clips per character, no full 3D animation package accessible. Reuse as opt-in preview (`?host=3d`) only: idle and positive result joy_big. Existing 2D assets handle anticipation, losses, normal default, loading/GLB/WebGL failure. Original GLBs preserved; no new Tripo generation or credit.
- Host slots preserve existing CSS container and poster alpha anchor, programmatic rendering only. No game rules, records, outcome selection, audio, existing source or Guard changes. Verify actual scene via Chrome, no real draws; production 3D replacement waits verified complete models and approval.

- Local isolated 390x844 Chrome: both actual two-clip assets loaded, idle/positive mock result joy_big, 2D fallback on spinning/loss, default no 3D canvas; no JS exceptions, no real draws. Rabbit optimized 3,328,216 bytes (197 nonimage views identical); Christmas 1,693,268 bytes unchanged. Proof: event/shared/hosts/docs/ar066-preview-v1/README.md. Physical device and full clip pack remain pending.


## AR-066 V2 visual-quality opt-in preview (2026-12-27)
- User review of first opt-in: visual quality insufficient. Preserved V1 and default; V2 uses archive review PMREM studio panels, ACES exposure, cool/warm fill and rim, ortho camera, transparent 3D contact shadow and larger safe game framing. Existing two motion clip source, no new Tripo. 2K source texture derivatives only; original 4K raw remains intact.
- Skill lookup reused AR066 prior character review/AR074, event-workflow and character-motion-rabbit. No Guard/other games changes. Existing 2D fallback for spinning/loss/loading or error. No full-model pack; do not claim fixed topology or accepted art.


## AR-066 V3 quality rework (2026-12-27)
- User rejected V2 and requested one further quality attempt. The two source models were manually repaired and rendered, not regenerated. No Tripo credits. V3 is opt-in `?host=3d-v3`; formal 2D, guard, V1 and V2 untouched. Compare to original 2D and V2 before approving. Only existing idle / joy_big in candidate, spinning and loss use original fallback.
- Skills: existing character review/AR-066 and character-motion-rabbit; AR066 source model repair, runtime event-workflow and per-character PBR QA. See event/shared/hosts/docs/ar066-preview-v3/README.md for exact evidence and limitations.


## AR-066, high-quality 2D remaster 2026-12-27
User rejected 3D visual quality and approved the shared 2D neutral before remaking all motions. New 2D opt-in only `?host=2d-v5`; original 2D formal default, existing 3D previews and guard untouched. No Tripo or paid service. Lucky Rabbit four distinct 2s full-pose sequences, 480×600, PNG frame records 192; breathing, anticipation, cheer, loss/recovery. Christmas girl 12 existing-state motions, 600×750 atlas frame size, 480 PNG frame records at 24fps. Each raw key pose and full lossless frame sequence archived, not all frames native drawings. Preview-only result→lose presentation mapping when isLose, no reward/draw/odds/accounting changes. Source packages: event/20261111_lucky_wheel/source/images/lucky_wheel_SRC009_rabbit-fullpose-2d-v5 and event/20261204_christmas_star/source/images/christmas_star_SRC013_jiyoon-fullpose-2d-v4. User art acceptance of motion and formal promotion pending. Browser/controller QA evidence separate from physical-device tests.


## AR-066 2D host remaster v6, 2026-12-27

Opt-in ?host=2d-v6: enlarged Rabbit from 52% to 60%, natural separate floor shadows on both hosts, remove brow marks from Rabbit spinning and losing native poses. Two new versioned WebP clips and SRC010, poster/idle/celebration retained. Christmas existing 12 source clips retained. No paid generation, odds, reward/transaction, gameplay, controls layout, or original/default 2D changes; historical ?host=2d-v5 remains. User motion and v6 preview acceptance pending. [QA and work order](event/shared/hosts/docs/ar066-preview-2d-v6/README.md).


## AR-066 V6 2D 正式版，2026-12-27

使用者先認可 V6 較大且無眉毛兔比及兩款接地陰影的實機預覽，後明確要求「推到正式」及「把這兩個設計更新也推到cms」。兩活動 CMS 主線預設 V6；保留 ?host=old 原 2D、?host=2d-v5 歷史預覽與既有 3D 預覽，未更改玩法、機率、交易。原始圖／動作／提示詞／母檔已在 CMS V5/V6 提交中註冊；兩活動 DESIGN_SYSTEM 與 ASSETS 已更新。遊戲中心仍開啟 littlebow11549/mootech/cms_system/event/ 鏡像，待 CMS Pages 驗證後依 CLAUDE.md 同步整套現行 CMS 子樹。正式 QA：[ar066-formal-2d-v6](event/shared/hosts/docs/ar066-formal-2d-v6/README.md)。

### 2026-12-28｜v4 活動頁手機版移除頂部活動橫幅
- 使用者截圖（聖誕星願 390）「手機版本移除紅匡」→ components.css 新增 @media (max-width:53.8124rem) .ev-hero{display:none}（dt 斷點以下），8 個活動頁 tailwind.css 版本參數 20261228-ev-mobile。只有 v4 有此橫幅（其他版本與封存區活動頁無對應元件）。
- 驗證：6 個活動頁 × 360／390／860（隱藏）與 862／1024／1440（保留），iframe 位置正常、無橫向溢出、console 0。

### 2026-12-28｜活動一次性效能優化
- 11 張首屏圖片重新壓縮（無損 WebP／PNG 改高品質 WebP，平均誤差 ≤4.4/255，透明保留）：共 6.6 MB → 1.6 MB；波特標題 PNG 改 WebP。版本參數 perf1228。
- 卡包、盲盒：three.js 預載參數與 import 不一致導致下載兩次（619 KB），已統一。生存轉盤：3D 守衛（three.js＋模型約 1.9 MB）改在頁面載入完成後的閒置時間再載。
- 量測（390 手機、150ms 延遲、1.6 Mbps、CPU 4 倍降速，非實機保證）：生存轉盤 load 20.0→12.8 s；卡包 25.6→19.9 s；盲盒 27.2→18.1 s；甜蜜王國 35.6→27.4 s；聖誕星願 16.8→15.8 s；波特 70.7→64.1 s。
- 未處理：幸運轉盤（已延後載入動畫）、喵來神掌與波特的 3D 模型／內嵌腳本（需改建置流程，另案）。

## 2026-12-28 生存轉盤守衛持握與站位 guard1
依熊隊長要求，沿用已上線 AR-100 近、遠 GLB，補上非功能性舞台道具隨右手持握、待機／期待左手輔助，揮手等由自由手演出。舞台右側定位 -36% → -12%，陰影對齊，保留原 3D `?host=guard-old` 與 2D `?host=2d`。不改玩法、事件扣次、獎項、音訊、原 GLB，0 點。修改只限 Survival 的 CSS、guard.js、config.js、index.html；保留上游 perf1228 延遲掛載變更。驗收：隔離 Chrome 截圖、近遠版實際模型請求、無橫向溢出、以 EventHost.react 模擬動作（不扣次、不發獎）。正式部署及公開鏡像需另行讀回確認；未測實體手機。
## 生存轉盤 2026-12-28 host2d

### 2026-12-28 恢復原版 2D（host2d）
依熊隊長選擇，原本的 IMG019 待機、IMG017 期待／揭曉、IMG018 失落與 IMG020 poster 恢復為正式預設，使用原始 2D 動畫及站位，沒有重繪。票根介面保留。3D guard1 僅以 `?host=3d` 預覽，原 3D 仍可用 `?host=guard-old`；`?host=2d` 明確回退仍有效。原 GLB、素材、轉盤玩法、聲音及扣次均不動，0 點。
### 2026-12-28｜喵來神掌、波特效能優化
- 波特：狗模型 3 張 4096 貼圖改 2048（JPEG q90），狗與庭院模型改 meshopt 壓縮（解碼器沿用 meow_palm vendor）；3D 下載 46 MB → 27.6 MB（分片 23 → 14，3D017／018、3D022～028 移除）。index.html 內嵌的 three.js／GLTFLoader（base64）抽成 assets/js/vendor/ 三個檔，內嵌的 11 段音效 PCM 改讀既有 SFX010～020 wav（逐位元組相同）；HTML 3.2 MB → 0.24 MB。驗證 4096 貼圖的檢查改為 2048。
- 喵來神掌：3D 道具（約 7.7 MB）改在首屏圖片載完後（最多等 4 秒）才開始下載。模型本身已是 meshopt＋WebP，未改。
- 量測（390、150ms、1.6 Mbps、CPU 4x，非實機）：波特 HTML 解析 64→11 s、可操作 280→183 s、下載 54→35 MB；喵來神掌 LCP 59→24 s、load 59→31 s（並行測試），完整就緒約 68 s 不變。
- 驗證：波特待機、開 1 顆（音效 5 次同原版）、散步模式與原版截圖一致；喵來神掌投幣→選關→開局進入 play；兩者 console 0。
- 注意：porter config.js 註明「web-preview.py 同步生成內嵌載入表」，該產生器不在本 repo；若再用它重產頁面，需同步這次的分片與 vendor 改動。

### 2026-12-28｜v4 大廳往 Tonybet 版面方向改版
- 設計調用紀錄：技能庫 c24ecaa，採用 ui-craft layout-composition（首屏促銷卡做記憶點、遊戲／廠商列維持規整網格）、dark-casino（金額與 CTA 用對比頂出、不新增色碼）；驗證＝三 skin × 1440／1920、390／360、ko／th、登入／未登入截圖。
- 頂部列：桌機改橫排文字選單（大廳、老虎機、真人、體育、捕魚、小遊戲、優惠、VIP、活動、商城），搜尋改放大鏡彈出框（/ 鍵仍可用）、加禮物鈕。左側欄：錢包卡與 4 張小卡改 3 張圖片促銷卡；選單改圓角面板＋右側 ›。手機抽屜未登入時加登入／註冊鈕。
- 首頁：4 張促銷卡（獎池跳動數字與四級獎池保留、聖誕星願倒數保留、優惠、商城）；分類改橫滑圖示鈕；熱門遊戲改直式封面＋在線人數（假資料）；廠商改卡片＋4 張縮圖；最新得獎改橫排卡片＋HOT。右側欄：保留我的活動，VIP 卡與大獎清單改 4 張圖片促銷卡。首頁區塊順序調整（studio 清單同步）。
- 移除：側欄錢包卡（餘額在頂部列）、Android／iOS 佔位按鈕、Rewards Club 小卡、廠商跑馬燈與暫停鈕、獎池副標文字（i18n 保留）。
- 製作：①②部門代理（獨立 worktree）；中央重驗後修：聖誕卡文字壓圖、手機訪客無註冊鈕、泰文標題斷字。
