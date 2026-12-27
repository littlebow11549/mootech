# 幸運轉盤｜兔比 2D 高畫質 v5 候選，待視覺認可

## 工作單與調用
中央／總監：root；④美術兔比承辦；⑥整合 QA 另由中央檢查。前一次 3D V3 退件，本次使用者改為高品質 2D 全動作重做。使用者已認可共同中立角色，未認可新動畫前不得換正式預設。
已讀 CMS AGENTS、CLAUDE.md 美術鐵則、event-workflow、ASSET_STANDARD 和 skill-library `character-motion-rabbit/SKILL.md`。採用過往整身原生姿勢→雙向 DIS→RGBA PNG 母帶→透明動態 WebP（不是 3D、拆件或一張圖微晃）。N04/N14：表演完整姿勢、原速預覽。原版形象固定白毛、彩漸層眼鏡、黑金耳機、麥克風、素深藍背心。無 Tripo、無付費服務。

## 狀態與輸出
- `idle` 自然呼吸、頭與耳朵微傾、重心變化；`spinning` 雙拳從腰到胸、張口期待；`celebration` 雙拳抬高、開口笑、原生躍起、逆向收勢；`lose` 耳朵低落＋垂眼、抬頭回復微笑。四種正是現有 config 所有狀態。
- 原生圖：每段 3×2 的 1536×1024 透明 ImageGen sheet、6 個獨立全身姿勢，共 24；一張使用者認可 768×1024 單角母圖另作共同首尾。原始合併認可圖保留。
- 每段輸出 480×600 48 個 PNG 影格紀錄、2 秒、24fps 時序；各檔解碼影格與不同畫面數見 `qa-all.json`，不將補間寫成原生繪畫。各動作共同 PNG 首尾 pixel-identical。播放文件 WebP 93 品質，alpha 保留；GIF 為有底色審稿，不是透明播放檔。高畫質母稿/原始姿勢尺寸據實記錄，480×600 候選有對位縮放，非 480×600 原生逐格手繪。
- 製作：ImageGen 真透明姿勢，使用高 alpha 核心周圍距離支持區保留毛髮半透明（僅清除外側灰霧與微小雜點，不用色差去背），統一腳底錨點 576px 與重心，跳躍保留 24px 離地。OpenCV DIS 雙向全身光流、RGBA 預乘、同位移場補間；遮擋不一致避免雙手融合，較大動作以實際原姿勢收勢；少量可見瑕疵影格以鄰近完整姿勢替換（明列在 QA）。多次修復 spin 透明灰霧、lose 大手臂突變；補生 loss sheet 後改用耳朵/臉部情感版本。無新設計造型。沒有把未通過的中間候選放 runtime。
- `actual-frame-grid.jpg` 是實際 48 PNG 於 160×200 角色尺寸的逐格對照，`contact.jpg` 是原尺寸代表格。`Rabbit-V5-All-Motions.mp4` 為實際 PNG 兩輪每段，共 16 秒無聲；不是靜態動畫假圖。

## 整合注意
保留正式 `mascot` 設定不變，僅在 `?host=2d-v5` opt-in 配置選取新 poster/idle/spinning/result/lose。既有程式 `setMascot('result',prize)` 不論是否 lose 都傳 result，新預覽需純表演映射 `result && outcome.isLose -> lose`，不動機率/次數/獎項或舊預設。4 段長度相同，切換沿用整輪切換。320/390、mock win/loss、Skip/Fast、正常入口與減少動態由中央整合確認，未做實體手機。

## 待認可
此為候選美術，技術與視覺自檢已做，不等同使用者最終認可。未部署正式或強制覆蓋，未扣點；新的 動態 WebP 為 480×600，比既有 400×500 大，手機下載成本另測。完整來源 PNG／可重建腳本保留。
