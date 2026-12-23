# 喵來神掌｜第 27 次盤點

■■■■■■■■■□ 90%　9／10，候選待驗收

基準為美術 c36c301、架構 d64f08a。④ 美術由 Codex 依 design-production-3d 和角色連續動畫流程製作，參考《波特的驚喜》實際散步、表情與動作節奏。③ 互動沿用 Claude 第十輪，⑥ 品質依 h5-game-production 使用獨立規則檢查和遊戲實際入口。美術品質由使用者判定。

## Claude 試接

在 claude/meow-palm-architecture 根目錄執行 `python3 -m http.server 3932 --bind 127.0.0.1`。開啟[試玩候選](http://127.0.0.1:3932/event/20261223_meow_palm/?trial=34&dev=1&coins=5&shop=page)，投測試幣、選練武場、按 V 或觸控視角圖示。輕推搖桿走路、推遠跑步，普攻發射橘色掌波，中招需 50 MP。只在本機指定 trial=34 時套用，trial=33 可對照。兩分支已含同一份 SRC034，直接在架構分支續作即可。預設入口、三場環境、攻擊距離、0／50／100 MP、錢包與紀錄維持原狀。

[素材、工程與重建方式](../source/3d/meow_palm_SRC034_miao/README.md) · [有聲實戰](../source/3d/meow_palm_SRC034_miao/review/Game34.mp4) · [有聲模型近景](../source/3d/meow_palm_SRC034_miao/review/Studio34.mp4) · [動作分解](../source/3d/meow_palm_SRC034_miao/review/Poses.jpg)

| 工作 | 確認範圍 |
|---|---|
| 1 手腕 | 修正四元數翻轉、腕部混權與彎曲補償。V7 出掌第 18 幀左 67、右 65 對交叉，V9 左右均 0。重匯共 398 組樣本，手掌對前臂交叉數皆為 0。 |
| 2 分趾 | 移除 V8 外接球形趾，改在原網格分配八個指骨。逐趾測試峰值在 0.45 至 0.47 弧度，其他三趾局部旋轉為零。 |
| 3 眼皮 | 依眼眶建上下眼皮，左右獨立，閉眼保持眉線。眨眼時同步眼皮與臉頰，出招時抑制。 |
| 4 眉毛 | browL、browR 單側權重驗證。口型沿用 jawOpen、mouthWide、mouthRound，音句結束清零。 |
| 5 走路 | Miao_Walk 30 格循環。按移動距離推進相位。 |
| 6 跑步 | Miao_Run 20 格循環，和走路共用相位。移動中可左右出掌，腿部時間連續。 |
| 7 橫掃 | Miao_Sweep 1.30 秒，支撐腳骨位置漂移小於 0.001 mm，踢腳骨橫移 35.1 cm。以左腳前段座標引出藍色半月。 |
| 8 接入 | 第三人稱鏡頭後距由 5.2 調為 2.65，試接專用。依場地高度放置腳影。掌心 world position 與 local +Y 由 palm、axis 取得。第 18 幀對應動畫 17/30 秒，沿用遊戲的短前搖。 |
| 9 影音 | 瀏覽器實際入口、GLB 重匯、29 項規則測試、動作循環與左右掌連測。兩片皆含 AAC。 |
| 10 待驗 | 真機效能與使用者目視。頭部原有內層重疊，腿部抬起時髖、踝附近的網格仍有交疊。支撐骨位置通過不代表腳掌每點均固定。須查極近側視、連出招與轉身。 |

## 錄製條件

遊戲片採 Chromium 觸控模擬、SwiftShader、390 × 844，固定種子 224。從投幣選場進入遊戲後以每步 40 ms 控制行走、轉身、跑步、普攻及踢腿。為測中招於第 87 步給 50 測試 MP，分數 4 由遊戲計算。142 幀共 5.68 秒，依 cues.json 的 19 個音效事件與關卡音樂離線混音。影片幀率不代表手機速度。拍攝後補了角色口腔內壁與暗部，遊戲片的第三人稱未播放語音。第一人稱仍沿用獨立手腳視圖模型，未更換為全身骨架。

近景為同一組 GLB 動作的檢閱鏡頭，417 幀、30 fps。另配 SRC021 語音「喵來神掌」與出招音，首段以修正後的口腔重錄。依序檢查說話、左右分趾、雙側出掌、走路、跑步、兩角度橫掃及蓄力。語音與蓄力只在檢閱片展示，未新增對戰觸發規則。

## 重驗

架構分支需安裝 Playwright、Chromium、NumPy、FFmpeg。另開本機伺服器後執行以下命令。

    t=tools/event-meow-palm
    base=http://127.0.0.1:3932
    out=$(mktemp -d)
    node --test "$t/state.test.mjs"
    node "$t/rig34.test.cjs" "$base"
    node "$t/miao34.test.cjs" "$base" "$out" gym desktop
    node "$t/miao34.test.cjs" "$base" "$out" gym film
    node "$t/reel34.cjs" "$base" "$out"
    python3 "$t/film34.py" "$out" "$out/films"
