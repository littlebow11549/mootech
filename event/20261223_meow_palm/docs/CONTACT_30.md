# 喵來神掌｜第 23 次盤點

依核定圖、使用者的連擊與金掌截圖及巨靈戰鬥原檔返工。基準 64a2f5b，工作分支 art/meow-palm-archive-06。總監指派④美術 Codex 負責金掌及命中，③互動協作得分顯示，⑥品質獨立測試。範圍為本活動的呈現層、試玩打包工具、證據與交接文件。design-production-3d 比對接觸點與分層，h5-game-production 重播技能、操作與計分。驗收要求為多箱同擊無重疊跳分、原始巨靈光效可辨識、金掌不超框、不遮 100、成本和玩法不變。

## 試玩與檢查

**影片內含一次黑白閃光與強烈震動。** 可改看下列靜態圖。試玩可使用系統「減少動態效果」或遊戲內低動態模式。

- [試玩 ZIP](../source/effects/meow_palm_SRC030_contact/review/Meow-Palm30.zip) 解壓後用 WebGL 瀏覽器開啟 HTML，使用本機模擬帳本。沿用 SRC029 的三場景。
- [移動時準心射擊](../source/effects/meow_palm_SRC030_contact/review/Shot.jpg) 與 [金掌未滿、可用、按下](../source/effects/meow_palm_SRC030_contact/review/Dial.jpg)。
- [全畫面喵亂打有聲片](../source/effects/meow_palm_SRC030_contact/review/Flurry.mp4) 及 [連擊靜態圖](../source/effects/meow_palm_SRC030_contact/review/Flurry.jpg)。固定種子 224，Chromium 使用遊戲時鐘逐格擷取 40 fps，原速播放。依遊戲記錄的觸發時間、音量、音高與原始音檔離線重建立體聲，手機效能另驗。

## 給架構端

1. 左紅掌「喵掌波」0 MP，準心單發。保留判定與飛行時間。assets/js/palm-light.js 使用 WebGL 深度測試及 Screen 合成，RGB 為 S + D × (1 − S)。雙手只保留待機微動。攝影機轉向或角色移動時依發射瞬間位置及原命中座標重投影。中藍波「喵光波」50 MP，踢腿半月斬照舊。右金掌「喵亂打」100 MP。
2. 五個上傳 GIF 全部只用在喵亂打。原檔在 source/effects/meow_palm_SRC030_contact/raw，SHA256SUMS 供比對。pack.cjs 以 FFmpeg 讀取 GIF 完整幀，移除黑底並編成 VFX003 至 VFX007。依序是黃轉藍白、斜角金芒、金白多芒、黃球碎光、橘紅三向爆光。assets/js/flurry.js 排列主擊和加速追擊，以畫面濾色混合，HUD、準心與操作位置不受震動影響。
3. [巨靈鬥氣戰原始碼](https://github.com/littlebow11549/games/blob/484eabbc58ed688f5237ffd5f017c306928790a7/03_endless_war/js/kaiju/view.js#L245-L274) 的橘紅三段 23 格 × 40 ms。1.04 秒開始，黑白黑各 30 ms，震動沿用 255 ms 位移曲線，依力道調整十次衝擊。低動態模式停用強閃和位移。命中星芒、金箱電弧沿用巨靈 VFX001、002，移除舊版壓低星芒透明度的建置覆寫。
4. [巨靈命中](https://github.com/littlebow11549/games/blob/484eabbc58ed688f5237ffd5f017c306928790a7/03_endless_war/js/kaiju/stage.js#L673-L685) 使用 sfx_duel_green_orb。依 data/audio-catalog.json 對應 assets/runtime/audio/sfx/sfx_foe_hit_v08.mp3。SFX017 原檔 Git blob 9c7679c9bec782c86ba1a610098190dab84db8b1，未重新編碼。14 個打擊節點，金箱另保留提示聲。喵亂打不疊加每箱的舊撞擊和碎裂重音。
5. assets/js/points.js 合併同招得分。刪除 meow_palm_SRC024_courts/hud.css 的鋸齒貼紙，金掌高光限於鏡片，100 MP 銘牌不受遮擋。沿用 0／50／100。勿將舊版試玩包的內嵌 CSS 或 JS 複製回去。

## 驗證方式

```sh
T=tools/event-meow-palm
python3 -B "$T/scene24.py" /tmp/Meow-Palm30.html --stages29
node "$T/fps28.test.cjs" /tmp/Meow-Palm30.html /tmp/palm30 --depth
node "$T/contact30.test.cjs" /tmp/Meow-Palm30.html /tmp/flurry30
node --test "$T/state.test.mjs"
```

450 × 800、DPR 1.2 的移動單發實測，開啟深度測試後 2,224 個受遮蔽像素恢復原畫面。發光區 12,257 個紅色通道變亮，未發現紅色通道降低超過兩階。狀態測試 23 項通過。候選未發布。手機效能及畫面接受度待驗收。

第 23 次候選實測共 94 格，五種圖集都繪製，14 次 duelHit。命中六木兩金，8 分加 26 得 34，MP 100 降到 0，累計跳分最多一組。第 41 至 43 格取樣依序黑白黑（從 0 起算）。73 格含相機位移，結束歸零，低動態模式覆測未載入強閃演出。影片 H.264 及 AAC 同為 2.35 秒，峰值 −2.7 dB。詳見 [逐格紀錄](../source/effects/meow_palm_SRC030_contact/review/trace.json)。
