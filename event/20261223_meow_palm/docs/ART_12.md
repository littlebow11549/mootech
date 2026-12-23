# 第 12 批｜結算與抽寶演出

④ 美術 Codex 於 art/meow-palm-archive-06 以 a498b14 為基準。第 26、27、28 項更新試作。未改正式遊戲、抽獎規則、獎池或發佈設定。

[原稿與可編輯場景](../source/effects/meow_palm_SRC015_reveal) · [實際試接截圖](../source/effects/meow_palm_SRC015_reveal/review) · [有聲示範](../source/effects/meow_palm_SRC015_reveal/review/MeowDraw12.mp4)

## 給 Claude

請保留現有架構，先比對 tools/event-meow-palm/reveal12.py 中 prepare 對暫存副本的修改。使用 SRC015 的 reveal.js 與 reveal.css，圖檔和音檔由建置時提供。沿用 SRC009 的三枚紋章和底座、SRC008 的主次按鈕、SRC013 的獎盃主圖。三個計數圖示由 SRC005 原模型渲染。遊戲內文字沿用既有四語表，新增的跳過與換算說明在 reveal.js。

1. 結算只用本局 score 及 settle 回執的 draws、carry。結算時先鎖操作，失敗保留重試。可抽總數由 wallet.state.draws 提供。
2. 開箱先鎖定操作並向錢包要求結果，成功後以 reveal.play(result) 播放。跳過只結束演出。未收到確定回覆時沿用原交易 ID。空箱、銅、銀、金的循環僅供試看，未決定正式機率。請勿將固定序列接入正式獎池。
3. 銅、銀、金各有一、二、三道光軌，對應一、二、三顆星。金章再追加延遲爆光與高音。已入藏的紋章以原 badge ID 送出兌換。金、銀、銅各換 3、2、1 CREDIT，入帳僅依兌換回執變更。第 13 批另做收藏與換獎視覺。
4. 正式接線請保留 reduced motion、隱藏分頁暫停和靜止時停止繪製。素材按需下載，勿直接將離線單檔嵌入正式站。若開箱素材解碼失敗，完整試接使用原本 prize 槽位保底。

## 生成及驗證

在專案根目錄執行，須有 Python 3 和 PATH 內的 esbuild，輸出路徑須未被使用。

```sh
python3 -B tools/event-meow-palm/reveal12.py /tmp/MeowDraw12.html
python3 -B tools/event-meow-palm/art-trial.py 12 /tmp/MeowTrial12.html
```

Chest.blend 保留箱體、箱蓋、鉸鏈與燈具。用 Blender 4.3.2 在空目錄執行 blender -b -t 4 -P /絕對路徑/chest.py 可重建 17 格透明圖。以 ImageMagick WebP 品質 89 輸出到 lids，檔名 lid00 至 lid16。arena.png 為舞台生成原稿。影片用試看版逐格擷取，以同一組操作的 32 個 Web Audio 觸發點混音，30 fps 輸出。未使用外部遊戲素材。環境未掛載 iCloud sound 或共用 E32、E17，沿用活動現有 SFX001、002、004、008、014、015、016。未更換正式音檔。

- Chromium 繁中 390×844、泰文 360×640、韓文 360×740、英文 1100×790 居中。137 分顯示 13 抽、餘 7 分。繁中完整播放、泰韓測跳過、英文測減少動態。各四抽後剩 9 抽，金章換 3 CREDIT。
- 完整試玩以 dev 控制結束時間與分數，首局 7 分無抽，次局 36 分得 4 抽、餘 3 分。第一抽模擬回覆遺失，重試未多扣。連點與跳過後四抽用完，留下銅、銀各一枚，金章兌換後回選關。
- 單次輕量試看 360×640，CPU 降速 4 倍、1.6 Mbps 下載、150 ms 延遲，啟動按鈕可見約 16.4 秒，長任務最高 338 ms。單檔含四語與音畫資源，慢網路載入仍需優化。影片幀率不代表手機效能。待真機、獨立 QA、母語及視覺驗收。

舞台原稿 1,997,595 bytes，網頁版 172,346 bytes。17 張透明箱蓋序列合計 933,642 bytes。
