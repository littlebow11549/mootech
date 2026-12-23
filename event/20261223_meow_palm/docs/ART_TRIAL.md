# 喵來神掌｜隔離試接報告

基準為 art/meow-palm-archive-06 的 d731b15，沿用 Claude 0a92fd2 架構。保留正式設定、素材和程式。所有新增內容待確認，沒有發布。

## 兩版對照

- 07 直接使用 SRC008 機台、主圖與雙語立體字標。圖片槽 19／28。以下九個槽沿用遊戲內替代樣式。
- 08 的 [SRC009](../source/images/meow_palm_SRC009_arcade/README.md) 補齊 portrait、skill-wave、skill-beam、skill-flurry、badge-bronze、badge-silver、badge-gold、prize-closed、prize-empty。英韓泰依原語系表共用英文字標。新的音效開關依使用者指定試套。四語介面與短螢幕檢查見該目錄。
- 兩版都使用 gym、wood、gold、rat、pawL、pawR 六個模型。street.glb、forest.glb 和 character.glb 尚缺，具體配置鍵為 stages[id=street].glb、stages[id=forest].glb、character.glb。街頭和森林進入遊戲後仍是工程場景。全身骨架、說話和正式踢腿需要 Tripo 回件。紀錄查詢仍只有 SRC002 的介面原型。移動及完整技能動畫不在本次接線範圍。

## 收件與重建

原模型經 intake.cjs 檢出練武場地面 −0.08 m、老鼠最低點 −0.05 m。兩版試接皆使用 SRC010 的座標校正副本。align.py 僅新增根節點平移，幾何、動畫、材質的二進位資料一致。原稿留在 SRC004、005。用校正副本時不要重複抬高。

[完整檢查紀錄](../source/3d/meow_palm_SRC010_fit/check.txt) 共通過 143 項、13 項提醒、0 項不合格。模型提醒為 wood、pawL、pawR 三個檔案超建議大小，以及 wood、gold、rat、pawL、pawR 五個模型各有面數和材質批次超標。未減面或變更外觀。19 個箱位無遮擋，未做實機效能或走位碰撞驗收。

在 repo 根目錄使用 Python 3、PATH 可用的 esbuild 及全新的輸出路徑執行

```sh
python3 tools/event-meow-palm/art-trial.py 07 /tmp/MeowTrial07.html
python3 tools/event-meow-palm/art-trial.py 08 /tmp/MeowTrial08.html
```

各自產生獨立 HTML。使用模擬金幣與隔離錢包，預設繁中，可加 ?lang=en、?lang=ko 或 ?lang=th。兩版透過 Chromium 本機測試完成投幣、選擇練武場與開局，音效各載入 16 檔。整包預載僅適合預覽。請以原架構的延遲載入方式接入正式版。
