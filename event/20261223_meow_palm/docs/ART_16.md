# 第 16 批｜三招與速度線　SRC019

[有聲影片](../source/effects/meow_palm_SRC019_skills/review/Skills16.mp4) · [踢腿逐格](../source/effects/meow_palm_SRC019_skills/review/Kick16.jpg) · [上排第 15 批、下排第 16 批](../source/effects/meow_palm_SRC019_skills/review/Compare16.jpg) · [三招並排](../source/effects/meow_palm_SRC019_skills/review/Skills16.jpg)

22–24 各 4／5，試接待驗收。只改美術試玩，保留 Claude 的架構及正式資料流程。

|項目|MP|動作與命中|
|---|---:|---|
|22 喵掌波|20|速度線聚攏再放射，單發金色掌印沿縱深依序命中。|
|23 喵光波|50|左後腳收腿再橫掃，青色速度線沿腳尖展開，寬幅半月刃掃過整排。箱體沿本地 Y=0 切開，補截面後上下翻落。|
|24 喵亂打|100|紫色速度線隨左右掌交替換向，逐個追擊，殘影隨收勢淡出。|

## 交接給 Claude

- 將 [moves.js](../source/effects/meow_palm_SRC019_skills/moves.js) 配合 SRC018 的 impact.js 接入場景，組裝順序見 tools/event-meow-palm/skills16.py。正式版取 spot(h.target) 或 live.get(h.target.id).base 的世界座標，避免直接套用試玩版 position。技能扣款、命中與計分由狀態層執行一次，特效僅消費結果。
- 沿用 SRC018 的 kaiju_hit_star、kaiju_center_arc 及既有音效。42 道速度線參照 [巨靈戰鬥 view.js](https://github.com/littlebow11549/games/blob/484eabbc58ed688f5237ffd5f017c306928790a7/03_endless_war/js/kaiju/view.js#L116) 重排時序，避開上下介面和搖桿。減少動態時關閉速度線，保留命中提示。
- 缺件 KickFootPreview。暫用 Paw_L.glb 調形，待 Tripo 全身骨架換成髖部連動的左後腿、白色四趾和肉球。3D 依角色公尺比例，構圖基準 390×844，雙倍 780×1688。預備 0–0.29 秒、橫掃及伸展 0.25–0.655 秒、收腿 0.69–1.15 秒。換骨後確認腳尖出刃點與收腿穿模。

## 驗證範圍

影片 390×844、24 fps、213 幀。為方便比較，分段切換街頭、練武場、森林，指定箱位，每段開始補滿 MP。音效按試玩事件離線混音。三段共擊中 9 木箱、3 金箱。此段不驗證正常回復速度。

在倉庫根目錄準備 esbuild 和 Playwright Chromium，輸出路徑須未使用。

```sh
python3 -B tools/event-meow-palm/art-trial.py 16 ../MeowTrial16.html
node tools/event-meow-palm/skills16.test.cjs ../MeowTrial16.html
node --test tools/event-meow-palm/state.test.mjs
```

360×640 瀏覽器一般及減少動態模式通過走位轉向、MP 不足、連按、計分、介面邊界抽樣與演出清理。美術分支 11 項狀態測試通過。另獨立驗證 Claude d790677 的 17 項測試，未合併。正式紀錄查詢、抽寶和兌換防重入帳仍需 Claude 串接後端驗證。待手機實測、正式骨架與視覺驗收。

## 16b｜近身普攻與密集補箱試玩

- 站立及移動中以出掌當下玩家至箱心的 XZ 平面距離判定，3.2 公尺內可命中。沿用遮擋與單次命中鎖定。超距離只揮空，顯示還要靠近幾公尺，支援繁中、英、韓、泰。三招維持原本範圍。
- 場上箱數上限按原五階段改為 7、8、9、10、12。每 0.40、0.36、0.32、0.28、0.24 秒嘗試補一箱，少於 3 箱時加快至 0.14 秒。箱子保留 4.2 秒，優先補前方兩個近距離方向，仍受場地、障礙與已有箱位限制。
- 普攻木箱 10 MP、金箱 20 MP，連擊每段加 10%，最高加 50%。必殺技消耗維持 20／50／100，技能破箱不回 MP。正式接線由 Claude 將超距判定放在鎖定目標前，採正式世界座標。分數與抽寶換算未調整，密度提高會增加抽寶量，正式上線前需檢查獎勵分布。

驗證用以下指令。獨立移動測試按住 W，3.8 公尺點同一木箱提示再靠近 0.6 公尺，3.08 公尺命中一次。三場固定種子 316，自然生成、從零 MP 開始，鏡頭固定，自動選可見近箱，每 0.55 秒嘗試操作，依序輪放三招。每場 60 秒倒數內各招 7 次，含演出暫停約 89.4 秒。模擬跳過逐幀渲染，不能推算真人操作頻率或手機幀率。

```sh
python3 -B tools/event-meow-palm/art-trial.py 16b ../MeowTrial16b.html
node tools/event-meow-palm/melee16.test.cjs ../MeowTrial16b.html
```
