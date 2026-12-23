# 喵來神掌｜美術歸檔 06

[SRC043 視角切換 ICON 修正](../source/images/meow_palm_SRC043_viewkey/README.md)　重新設計光學鏡頭與第一人稱準心，保留金屬圓框與三視角。架構本機 trial=43；未發布。

[第37批精修 R2](./CABINET_37_R2.md)　候選倒數精修與三場/四語試接、有聲實戰、V10/流星待接；未發布。

[第 37 批補件](./CABINET_37.md)　SRC037、038、039、041。機台、商城、戰鬥框、招式按鈕、踢腿腳模、低面模型與倒數音。架構分支本機 trial=37，未發布。


[SRC036 第 29 次盤點](./FIELD_36.md)　本機 trial=36 接入喵喵 V10、三場環境與載入圖，附有聲實戰、雙指測試和六槽缺圖表。舊試玩 32～35 已撤，待真機與使用者驗收，未發布。


[SRC035 第 28 次盤點](./STRIDE_35.md)　架構分支以 trial=35 試接喵喵 V10。含髖踝、尾部、步態、橫掃、V9 對照、526 個動作樣本與練武場有聲錄影。保留 trial=34 及 0／50／100 MP。待真機與使用者驗收，未發布。


[SRC034 第 27 次盤點](./MIAO_34.md)　架構分支以 trial=34 試接喵喵 V9。含手腕、四趾、眼皮眉毛、走跑、橫掃踢腿、練武場有聲錄影與近景檢閱。保留 SRC033 及 0／50／100 MP。待真機與使用者驗收，未發布。


[SRC033 第 26 次盤點](./WORLD_33.md)　架構分支以 trial=33 試接練武場、街頭、森林。含有聲錄影、固定岸邊鏡頭及材質清單。保留 SRC032 的視角與 MP 規則。待真機與使用者驗收，未發布。


[喵來神掌 MP-01 V7 試玩、錄影與缺項](MP01_V7_TRIAL.md)。SRC021 為隔離候選，沿用 SRC020 原稿，尚未核定或發布。


本目錄為 ④ Codex 美術交接。Claude 在架構分支接入，沿用該分支的 STAGE_CONTRACT.md，走位與橫掃踢腿以最新需求為準。原稿及試作不可直接作為正式站載入路徑。

1. [開啟機台預覽](../source/images/meow_palm_SRC002_arcade/Arcade/Arcade.html) · [介面串接表](../source/images/meow_palm_SRC002_arcade/Arcade/README.md) · [四語字串](../source/images/meow_palm_SRC002_arcade/Arcade/Strings.json)
2. [招式試播](../source/effects/meow_palm_SRC003_waves/Waves/Preview.html) · [喵掌波與踢腿光刃](../source/effects/meow_palm_SRC003_waves/Waves/review/Waves.mp4) · [喵亂打 V3](../source/effects/meow_palm_SRC003_waves/FlurryV3-Impact.mp4)
3. [32 項盤點](Meow-Palm-Art-Plan.md) · [第 06 批交接原文](Claude-06.md) · [檔案校驗](ART_SHA256SUMS)

| 原稿組 | 內容 | 檔數 |
|---|---|---:|
| [meow_palm_SRC007_miao](../source/images/meow_palm_SRC007_miao/) | 喵喵核定造型、Tripo 四視圖、掌心、口型及綁骨規格 | 9 |
| [meow_palm_SRC002_arcade](../source/images/meow_palm_SRC002_arcade/) | 主選單、投幣、選場、紀錄、結算及四語介面試作 | 48 |
| [meow_palm_SRC003_waves](../source/effects/meow_palm_SRC003_waves/) | 練武場招式整組試播工程，保留相依模型、音效、原始碼與影片 | 44 |
| [meow_palm_SRC004_gym](../source/3d/meow_palm_SRC004_gym/) | 練武場 v2 Blender 原稿、貼圖及輸出模型 | 9 |
| [meow_palm_SRC005_targets](../source/3d/meow_palm_SRC005_targets/) | 木箱、金箱、老鼠與碎裂原稿及模型 | 7 |
| [meow_palm_SRC006_skills](../source/sounds/meow_palm_SRC006_skills/) | 三招立體聲 WAV 母帶，與試播工程同版 | 3 |

先對照機台與紀錄，再接入戰鬥。Waves/art 包含第一人稱雙掌與同版模型。以 SRC004、005、006 作為修改來源。投幣、紀錄與獎勵為模擬，主圖尚需拆字，後腳為暫用模型。街頭和森林只有選場及構圖，未交可走動場景。Tripo 全身模型及動作、自由走位仍待製作或驗收。正式版本經確認才輸出至 assets 並登錄。

在活動目錄執行 `sha256sum -c docs/ART_SHA256SUMS` 可核對本批歸檔。

## MP-01 V7 3D 候選已收件（2026-12-23）

[完整 Git 原稿包](../source/3d/meow_palm_SRC020_miao_mp01/README.md)：V7 手機候選 GLB、可編輯 Blender、原始 4K 高模六段無損原檔、重匯驗收與 SHA256。沿用 SRC007 四視圖，不另重製。Tripo 全身候選與基本骨架／動作已交付；實際遊戲接入、語音、近景手指及眉眼驗收尚未完成。由 Claude 先讀原稿包，相對架構分支的最新 STAGE_CONTRACT 進行隔離接入；舊說明「Tripo 全身模型及動作待製作」就 V7 候選收件已更新，不代表正式完成。
