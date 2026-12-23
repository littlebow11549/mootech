# 喵來神掌第 15 批｜打擊目標與破碎

[有聲示範](../source/3d/meow_palm_SRC018_impacts/review/Impact15.mp4) · [同鏡比較](../source/3d/meow_palm_SRC018_impacts/review/Compare15.jpg) · [模型、生成程式和特效](../source/3d/meow_palm_SRC018_impacts)

## 巨靈戰鬥素材

依使用者指定直接沿用 [《無盡之戰》巨靈戰鬥](https://github.com/littlebow11549/games/tree/484eabbc58ed688f5237ffd5f017c306928790a7/03_endless_war/js/kaiju) 的兩張原始 WebP，路徑為該專案 03_endless_war/assets/runtime/fx。下列 Git 物件雜湊已與來源核對。

|原檔|來源行為及本批用途|Git blob|
|---|---|---|
|kaiju_hit_star.webp|stage.js 的 impactStar 呼叫 view.js 的 giantHitStar。沿用 272×272 的 9 格、320 ms 八步和 360 ms 移除。木箱與金箱共用。|d609dbc95921209ce28065e56936506f33e33da4|
|kaiju_center_arc.webp|原為對決中央電弧。本批改作金箱命中的附加層，384×290 的 9 格，另加暖色火星。|249d9d8ab25d7136ff6e3b9dcf245cb57eb94a0f|

## 美術與動作

|項目|GLB 三角面|處理|
|---|---:|---|
|Crate_Wood|8,220|壓暗內板、增加邊緣磨痕和鋼釘反差，12 片帶貼圖的尖裂木片。|
|Crate_Gold|13,564|區分凹槽、緞面和拋光外框。反光跟隨視角，14 片金屬碎塊有斜切面與邊緣亮帶。|
|Mouse_Peek|9,764|延用 SRC010 原點與完整 3D 網格。新增 Blink、Startled 兩組形變，含眼、眉、耳與嘴。探頭後眨眼，受驚側跳、落地退出。沒有新增骨架。|

箱體地面陰影依原有浮動高度下方投影。命中後的碎片由 Three.js 逐片計算方向、旋轉、重力和反彈，最多留 56 片。保留木箱 45 ms、金箱 80 ms 的視覺停頓。老鼠與碎片分開更新。誤擊老鼠保留木箱，打破有老鼠的木箱只讓老鼠逃走。減少動態時關閉星爆、電弧、飛散和震動，保留分數及淡出。

## Claude 試接

1. 沿用既有架構與第 14 批巡場。參照 tools/event-meow-palm/impact15.py，在載入素材後接入 impact.js、兩張圖集與三份模型。保留 GLB 材質名、形變順序、模型原點與場景比例。動態反光、破碎和表情由程式控制，通用 GLB 檢視器只顯示基礎模型。
2. 只在回合傳來 hit 時觸發。出掌到接觸仍由近、中、遠排原規則決定。每次渲染用相機投影對齊光效，回合結束清空碎片、逃跑中的鼠、陰影和疊層。圖集先解碼，勿把每格拆成獨立網路請求。
3. SFX004 掠風、005–007 輪替木裂、008 金屬提示、009 鼠叫。woodTail、goldTail 共用原音檔，各有獨立的節流計時。尾音延後 185／230 ms，避免搶掉下一掌。沿用遊戲靜音開關。
4. 只在倉庫外產出隔離 HTML。需 Python、NumPy、SciPy、PATH 內的 esbuild 和原有 SRC005、010、017。主程式的遊戲規則、金流、機率及活動入口未改。

```sh
python3 -B event/20261223_meow_palm/source/3d/meow_palm_SRC018_impacts/build.py
python3 -B tools/event-meow-palm/art-trial.py 15 ../MeowTrial15.html
```

## 證據

- 三份 GLB 經 glTF Validator 檢查均零錯誤與零警告。木箱保留既有非二次方木紋圖的資訊提示。
- 練武場影片為 Chromium 的 390×844 遊戲畫面，測試控制固定近排出箱，依每秒 24 格推進，依實際遊戲音效事件離線混音。鏡頭後段略向下看，展示老鼠的臉。對照圖上排為 14、下排為 15。
- 影片沒有代表手機實際幀率。仍待實體手機 GPU、音訊延遲、正式 CMS、獨立 QA 與視覺驗收。
- 影片四次接觸依序為木箱 +1、金箱 +10、[誤擊老鼠 −3 後保留木箱](../source/3d/meow_palm_SRC018_impacts/review/Mouse15.jpg)、再打木箱 +1。結果 9 分、25 MP。H.264 共 196 格，AAC 音軌峰值 −1.9 dB。
- Chromium 360×640 在森林一般模式、街頭減少動態模式分別用指標點中金箱，確認 10 分和 15 MP，再測暫停與恢復。測試控制補滿 MP 並同時放置四金、四木及一隻附著老鼠，觸發喵亂打。兩場均累計 54 分，未誤扣老鼠分數，演出結束後場景直接子物件由 17 回到 17。此項只檢查計分與清理，未量測八箱實機幀率。
- node --test tools/event-meow-palm/state.test.mjs 共 11 項通過。
