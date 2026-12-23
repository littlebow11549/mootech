# 第 10 批｜第 31 項遊戲紀錄試接

[交接提示詞](CLAUDE_10.txt) · [SRC013 原稿](../source/images/meow_palm_SRC013_records) · [四語截圖](../source/images/meow_palm_SRC013_records/review)

投幣頁中央「紀錄」開啟唯讀查詢。日期含首尾，場景採 street、gym、forest，局號支援部分比對。選一局查看前局餘分、當局得分、抽數、餘分和獎品去向。返回保留篩選。原生日期格式依裝置地區顯示。

## Claude 接線

- records.js 內的六筆資料只展示版面，與試玩中的實際對局無關。請保留明顯示例標記直至接妥真實查詢。正式版需驗證使用者權限，局號、玩家時區、結算時間、場景、得分、前後餘分、獲得抽數均取自結算紀錄。
- 示例假設該局抽數已抽完，每局至多一枚紋章。正式版須支援未抽、多筆、空箱及跨局共用抽數。現有 state.js 使用共用抽數池，若無明確局號關聯，請分開列抽寶流水。請勿把示例的空箱換算套到真實玩家。
- 紋章用唯一 ID 和兌換回執關聯，只有已兌換且確認入帳才顯示 CREDIT 差額。讀取紀錄不能重新發獎。正式動態文字以 textContent 等安全方式填入。
- champion.png 1,985,843 bytes，champion.webp 68,518 bytes。保留 3:1，文字區位於左半。沿用 SRC008 按鈕、SRC009 場景卡、機台底座、紋章和空箱。

## 重新產生

從 repo 根目錄使用新檔名。完整試玩需 PATH 可用的 esbuild。

```sh
python3 -B tools/event-meow-palm/records10.py /tmp/MeowRecords10.html
python3 -B tools/event-meow-palm/art-trial.py 10 /tmp/MeowTrial10.html
```

輕量版直接進入紀錄，預設繁中，網址可加 ?lang=en、?lang=ko 或 ?lang=th。完整試玩從投幣畫面進入。

## 自檢

Chromium 繁中 390×844、泰文 360×640、韓文 360×740、英文 1080×860 桌機置中。四語均測過開啟、金章 +3 CREDIT、返回、場景、日期、反向日期、重設、局號、Esc 返回。未見橫向溢出。使用輕量版單次模擬 360×640、CPU 降速 4 倍、下載 1.6 Mbps、延遲 150 ms，六筆列表可見約 5.46 秒，長任務 51 和 237 ms，點選至兩次動畫幀約 78 ms。正式版建議重用已載入的圖，按需載入紀錄。上述數字不涵蓋 3D 試玩版。真機、母語校對、獨立 QA 與視覺驗收尚待進行。
