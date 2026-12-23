# 喵來神掌｜MP-02 三場實機比對

[三場核定圖、V7、本次實機與八方向](../source/3d/meow_palm_SRC023_environments/review/Compare.html) · [戰鬥截圖](../source/3d/meow_palm_SRC023_environments/review/Combat.jpg) · [九秒有聲戰鬥](../source/3d/meow_palm_SRC023_environments/review/Meow-Scenes.mp4) · [離線試玩包](../source/3d/meow_palm_SRC023_environments/review/Meow-Scenes.zip)

解壓縮後用支援 WebGL 2 的瀏覽器開啟 Meow-Scenes.html。角色台按「試玩」，投幣、選場、START。搖桿或 WASD 移動，拖曳轉向及俯仰，點近處的箱子。沿用 V7 角色與 3.2 m 攻擊距離，使用獨立模擬錢包。正式入口、帳務、主分支都維持原狀。

## 固定的驗收基準

核定原圖在 [SRC002](../source/images/meow_palm_SRC002_arcade/Arcade/art)，01-street、02-gym、03-forest。三圖 SHA256 與 approved 交接包一致。後續改版沿用這三圖，保留與波特實際遊戲對照的要求。亮部不能蓋過目標，地面要有清楚材質與接觸影，近景需經得起走近和轉向。僅有開場畫面、模型載入或自動測試通過，仍需保留試接狀態。

1. 戰鬥用 390×844、亂數種子 316、原點朝 −Z、遊戲時間 25/30 秒，顯示真實 HUD 和手掌。V7 與 SRC023 用相同流程。核定圖描繪戰鬥中段，開局沒有金箱、老鼠與連擊。另需複查中段構圖。
2. 空景正面在原點，其餘在 x=2、z=−1，每 45° 取一張。戰鬥錄影逐場三秒，每秒 20 次固定步進，依遊戲事件和延遲混入原音效。影片無法證明實體手機即時幀率。
3. 未通過項目需另列。視覺品質由使用者確認，不能因 GLB 建好、歸檔或拍完影片就轉為正式交付。

## 本次場景修訂

V7 的場景載入路徑漏掉 SRC017 的 ambience14。此候選恢復該層，加入 lighting.js，按場景獨立計時。停格或使用減少動態時停止推進環境時間。垂直視角 65° 調至 88°，俯角 6° 調至 12°，雙掌下移外展。保留原碰撞與轉向規則。

| 項目 | 新增內容 | GLB 三角面 | 位元組 | 尚待精修 |
|---|---|---:|---:|---|
|06 練武場|燈架、側窗、斜向窗格光影、浮塵、地墊反光|76,596|6,366,488|側窗縱深、擂台與看台比例、後場牆面層次|
|07 美式街頭|球場燈、音箱振膜與等化器面板、彩繪護板、夕照反射及天空漸層|39,916|4,120,988|天際線層次、水塔在窄螢幕的裁切、近看籃板質感|
|08 森林|瀑布岩壁、垂藤、前景樹根、飛沫、石盤與水面視角反光|58,310|6,731,476|林地近景重複、根部接地、石盤質感及瀑布遠近層次|

**三場仍在試接。** 尚無依據認定已達核定圖或超過波特。波特的材質反光、柔影及景深層次作為參考。這版以程序化窗影、角度反光和既有貼圖合成，尚待真機測試。沿用 V7 的共用 HUD，各場專屬外框、毛髮與光線融合還有差距。按 STAGE_CONTRACT 建議值 6 萬面及 6 MB，練武場兩項、森林檔案大小超出。建議先共用燈暈幾何、壓縮貼圖後實測材質批次、幀時間、發熱及記憶體，不以移除場景細節換取通過。

## 與架構分支的關係

本次試玩與錄影以 dece82b 的 V7 作為對照基底。歸檔時已合併 Claude 的 ff45df5，保留其第 12 至 15 批接線，未將正式入口改為 SRC023。建置工具從 Git 擷取固定版本至暫存目錄，需含該提交的完整歷史。移植到新版請在既有 ambience 掛接處加入 lighting.js，沿用 s.air，避免重複加光或套用兩次打擊效果。

## 重建與檢查

從儲存庫根目錄執行。需要 Python、NumPy、esbuild、Playwright、Chromium、FFmpeg 和 ImageMagick。路徑使用新建的暫存資料夾，輸出候選不可覆蓋其他試玩包。

```bash
T=tools/event-meow-palm
D=event/20261223_meow_palm/source/3d
N=$D/meow_palm_SRC023_environments
W=$(mktemp -d)
python3 -B "$N/build.py"
python3 -B "$T/check23.py" --geometry
python3 -B "$T/v7.py" "$W/Meow-Scenes.html" --scene23
unzip -q "$D/meow_palm_SRC021_v7_trial/review/MP01-V7.zip" -d "$W"
node "$T/scene23.test.cjs" "$W/MP01-V7.html" "$W/base" 0
node "$T/scene23.test.cjs" "$W/Meow-Scenes.html" "$W/new" 8 --movie
python3 -B "$T/package23.py" "$W/Meow-Scenes.html" "$W/base" "$W/new"
python3 -B "$T/check23.py"
```

試接工具只在臨時副本套用場景。整合時必須同時保留 SRC017/ambience.js、SRC023/lighting.js 及時鐘掛接。僅載入 GLB 會缺水流、窗影及反光。三份 JSON 的 trace 依序為幀序、分數、MP、玩家 x、z、轉向弧度。sounds 為時間與事件名稱。
