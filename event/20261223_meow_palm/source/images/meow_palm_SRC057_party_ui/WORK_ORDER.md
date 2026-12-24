# 電音派對｜第一批概念候選
基準：docs/art-requests/meow-palm-party.md @ a30ae64b。中央／總監／④美術 Daniel，⑥QA 候選視覺核對；Claude ②③玩法整合；不改數值、發獎、投幣手感與已核定模型。只寫新候選資料，第一批核定前不建模、不推 main。
設計調用紀錄：共用技能庫 2d29dd2 README / projects/cms_system.md / NOTES.md，event-workflow、game-ui-art、three-d；design-production-3d、h5-game-production。
關鍵一刻：多顆節奏圓點在 Drop 階段可點且不混淆，場景在低亮度仍有立體深度與明亮焦點。
採用 N01 用途、尺寸、材質、限制造型先圖後模；N12 24 顆目標視覺密度與前方空間可讀；N15 圖示 40px 與淺深底縮樣驗證。
不採 N20/21（不做轉場跑馬燈）；N05 與 N07 在 Claude 整合/第二批聲音才驗，不宣稱現階段已實測。
色票：午夜藍、冷青、紫洋紅 LED，香檳金金屬及少量紅烤漆延續既有機台；弧形貓耳聲波舞台，環形地面嵌燈；主光左上暖白、邊緣冷青。
P1 場景概念、P2 同景選場圖及鎖定示意、P4 三狀態、P5 三視圖、P8 投幣圖示與門票，P6 兩版原聲候選，不做正式版本。P3/P7/建模與精剪待核定。
P6 Suno candidate IDs A e5b4e77a-84cf-45ea-b682-72f005a452a2, B 2015c12a-becd-489d-a342-0893821d049d, both private. Suno analysis measured ~131.8 BPM for both, A minor / G major respectively (requested 128 BPM F minor). No vocals tags, ~81.72 /84.72 s. Need actual audition then retime/key align as appropriate or regenerate only if requested, do not claim 90-second game-ready.
## 候選交件
P1 R2: 使用者追加充滿各種藍綠雷射，依原圖局部調整，保留舞台結構。R1 不列正式候選。
P2 R2: 同場景兩種狀態各 1536×864，無字。上鎖圖以金屬貓掌鎖表示。
P4/P8 q: 五張 RGBA 512px 背景真正透明，圖示保持比例、至少26px周邊留白。P4-P8-proof-40px.png 是概念素材縮放比較，並非遊戲實際畫面。P5 正／側／後3/4 候選三視圖，不能當已建模。
P6 兩版皆 Suno 生成及分析、設私人。A 131.8 BPM A minor；B 131.8 BPM G major；非指定128/F minor，未做時間與調性精修，待選曲。
P1 設計方向、P2、P4、P5、P8、P6 原曲 6/6 第一批候選；未獲使用者整批驗收。GLB、HUD、精剪、音效、實機測試及架構分支歸檔尚未做。
