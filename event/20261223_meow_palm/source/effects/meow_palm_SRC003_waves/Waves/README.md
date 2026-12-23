# 練武場招式演出

先播放 review/Waves.mp4，或用瀏覽器打開 Preview.html 並點選招式啟用音效。影片為 390 × 844、30 fps、立體聲。音效另存 audio 目錄。

- 22 喵掌波消耗 20 MP。Palm.mp4 顯示蓄力、單發巨掌與爆破。
- 23 喵光波消耗 50 MP。Beam.mp4 顯示收掌、橫掃踢腿、寬弧刃穿排和箱體分切。Kick.js 暫用右前掌模型代替後腳。正式版待 Tripo 骨架，用腳掌定位點驅動光刃。Slice.js 負責箱體視覺切面。
- 24 喵亂打消耗 100 MP。Flurry.js 另供交替追擊參考。
- Stage.js 是展示場景，Skills.js 編排效果。正式接入時沿用玩家當前位置和朝向，移除展示用機位重設與固定目標。命中、扣 MP 和加分由正式邏輯觸發。減少動態時降低震動與閃光，保留命中提示。
- art 內為試版 GLB 和儀表。重建用 Node 22.12+，於 Waves 執行 npm install --no-save three@0.175.0 esbuild@0.25.1，再執行 python3 source/build.py。沿用既有 WAV 即可，重製音效另需 NumPy 和 SciPy。保留 source/THREE-LICENSE.txt。
