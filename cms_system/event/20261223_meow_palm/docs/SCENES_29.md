# 喵來神掌｜第 22 次盤點

**本批完成 4／5 項，最後一項為實機與美術驗收。** 美術分支 art/meow-palm-archive-06，接續 469bdf3。保留架構分支及原始檔。未發布、未接正式錢包。

## 試玩與畫面

- [離線試玩](../source/3d/meow_palm_SRC029_light/review/Meow-Courts29.zip) 解壓後用支援 WebGL 的瀏覽器開啟 HTML。試玩獨立存檔，投幣後選場。可先試走，按左上返回選場，再開始倒數。
- [倒數與拖動對照](../source/3d/meow_palm_SRC029_light/review/Interface.jpg) 及 [三場實戰](../source/3d/meow_palm_SRC029_light/review/Battle.jpg) 均取自試玩版。實戰以固定種子與時間重現金箱構圖。
- [環境影片](../source/3d/meow_palm_SRC029_light/review/Three-Courts.mp4) 為遊戲渲染器逐幀擷取，每場 3 秒，隱藏操作介面與目標，後製混入 SRC026 各場配樂。另有 [每 45 度一張的場景檢查](../source/3d/meow_palm_SRC029_light/review/Turns.jpg)。影片不代表手機幀率。

## 本批結果

1. 練武場調整採光、地墊、吊掛與接地陰影。街頭調整樓群、球場地表與飄旗。森林增加樹根、花草風擺、瀑布水流與水霧。三場以同鏡頭相隔 0.79 秒的 Front、Breeze 圖留存。
2. 金箱依核定圖增厚護角、鉚釘與肉球，調整金屬高光與傾角，保留分片破碎。GLB 驗證 0 錯誤、0 警告。練武場 72,152、街頭 47,556、森林 82,342、金箱含碎片 39,537 三角面。
3. 補齊紅翼圓盤倒數、返回選場及方向搖桿。沿用多語文字與既有操作。左紅掌單發 0、中藍波橫掃踢腿 50、右金掌 100 MP。舊版中鍵 0 已作廢。
4. Chromium 測試 390×844 返回選場、拖動、倒數 3／2／1 進遊戲。450×800 三場轉向、金箱命中各加 10 分。狀態測試 23 項通過。
5. 待手機實測觸控、幀率、記憶體與四語版面，以及對照核定預覽的美術確認。場景先驗，再處理喵喵 V8。

## 接入

操作外觀使用 assets/css/cabinet29.css。三場與金箱在 source/3d/meow_palm_SRC029_light，接入需一併套用 lighting.js、noise.glsl、gold.glsl 與 tools/event-meow-palm/stages29.py 所列變更。只替換 GLB 會缺動態與反光。架構端請先同步 469bdf3 的技能費用與本批美術，避免覆蓋既有進度。下列命令只組裝候選版，正式環境尚未啟用。

```sh
T=tools/event-meow-palm
python3 -B "$T/scene24.py" /tmp/Meow-Courts29.html --stages29
node --test "$T/state.test.mjs"
node "$T/cabinet29.test.cjs" /tmp/Meow-Courts29.html /tmp/controls29
node "$T/scenes29.test.cjs" /tmp/Meow-Courts29.html /tmp/real29 --all --turn --motion
```
