# 喵來神掌｜練武場打擊與原聲帶試接

[有聲遊戲片段](../source/3d/meow_palm_SRC025_strike/review/Gym25.mp4) · [命中原幀](../source/3d/meow_palm_SRC025_strike/review/Contact.jpg) · [離線試玩包](../source/3d/meow_palm_SRC025_strike/review/Meow-Strike25.zip) · [四曲原聲帶](../source/music/meow_palm_SRC026_suno/Meow-Palm-OST.zip) · [核定圖](../source/images/meow_palm_SRC002_arcade/Arcade/art/02-gym.png)

解壓縮後用支援 WebGL 2 的瀏覽器開啟 Meow-Strike25.html。投幣後預選練武場。按 START，按住左下角或按 WASD 走動，拖曳轉向。普攻限 3.2 公尺內。測試使用獨立的模擬金幣與紀錄。保留 SRC024 原版和正式入口。

## 第 19 次盤點

原美術清單 32 項，2 項已交付、30 項試作中。這批沿用編號 06、09、10、12、13、14。音樂另列，選單與三場配樂 4／4，指定共用封面 1／1，既有打擊音效 5 檔。美術品質待確認。

| 核對畫面 | 這版變更 | 配樂 |
|---|---|---|
| 選單 | 首次操作解鎖音訊，選場後交叉淡入 | 投幣開局 |
| [練武場](../source/3d/meow_palm_SRC025_strike/review/gymPlay.jpg) | 調整窗格斜光、地面反射、遠景暖光。命中時拳背反映爆裂光 | 拳台晨光 |
| [美式街頭](../source/3d/meow_palm_SRC025_strike/review/streetPlay.jpg) | 沿用 SRC024 場景，套用共用雙掌、箱體與破碎 | 屋頂熱浪 |
| [森林](../source/3d/meow_palm_SRC025_strike/review/forestPlay.jpg) | 沿用 SRC024 場景，套用共用雙掌、箱體與破碎 | 瀑布追風 |

## 交接

- [SRC025](../source/3d/meow_palm_SRC025_strike) 的 fur.js 處理 SRC003 的第一人稱雙掌。每側 26,700 片毛束隨握拳變形。沿用 SRC024 動態 HUD。MP-01 V7 全身模型及暫停中的 V8 未修改。
- build.py 以 SRC018 的箱體為輸入，沿每塊木板設定紋理方向。兩個 GLB 預設場景均為完整箱體，第二場景 Fracture 於命中時依 _PIECE 切換為 12 組帶切面的碎塊。fracture.js 處理亮邊、磨損、旋轉、重力與碰地反彈。另有木屑 22 片或金屑 16 片。減少動態效果時略過碎塊。
- 比照 [STAGE_CONTRACT](STAGE_CONTRACT.md)，木箱 8,220、金箱 13,564 三角面，裂開後分別為 17,238、25,399。箱體與雙掌仍高於行動裝置建議。切換雙場景前後同一個練武場鏡頭的繪製量從 224,949 降至 195,078 三角面。待補實體手機長時間測試、連續必殺技遮擋及核定圖對照驗收。
- 音效取自 littlebow11549/games 的 484eabbc58ed688f5237ffd5f017c306928790a7，位於 03_endless_war/assets/source/sfx/。五檔均已與 Git 原檔逐位元組核對，移除檔名前綴 endless_war_sfx_。出處表為 endless_war_ar048_sources.csv。pres_impact_heavy_v01、v02 交替，木箱補 foe_hit_v02，金箱輪用 boss_slam_hit_v03、nestcore_break_v01，第二層延遲 46 毫秒。
- [SRC026 曲目表與 Suno 連結](../source/music/meow_palm_SRC026_suno/README.md)。四首 MP3 均內嵌同一張 1254 × 1254 PNG。Suno 曲庫的八個版本已回讀同一封面 ID。試玩包移除音樂檔內的圖片以縮小體積。仍需實聽長時間循環交界與手機喇叭混音。

## 試玩驗證

以 Chromium 從投幣進入各場，三場均載入對應配樂，沒有缺圖或模型替代警告。另用英文觸控測選單配樂、暫停、恢復和移動。21 項狀態測試通過。

影片取自架構分支 54da112 加本批試接。Chromium 固定步進錄製 450 × 800、24 fps 共 96 幀。以種子 5268 推進至約 00:37，依射線選取近處箱子，移動及轉向時打中五木一金。得分 6 → 21，MP 75 → 100。音訊以遊戲當下的音效、音高、增益、延遲及場景音樂離線混成雙聲道。共排定 31 筆音效，最後一筆尾音在片段之外。[逐幀資料](../source/3d/meow_palm_SRC025_strike/review/gym.json) 供核對。錄影幀率無法代表手機效能。

從倉庫根目錄重建。需 NumPy、SciPy、esbuild、FFmpeg、Chromium 及 Playwright。HTML 輸出使用倉庫外未占用的路徑。

```sh
python3 -B event/20261223_meow_palm/source/3d/meow_palm_SRC025_strike/build.py
python3 -B tools/event-meow-palm/scene24.py ../Meow-Strike25.html --strike25
node tools/event-meow-palm/scene24.test.cjs ../Meow-Strike25.html ../capture25 1 --movie --all --strike25
node tools/event-meow-palm/controls24.cjs ../Meow-Strike25.html --strike25
node --test tools/event-meow-palm/state.test.mjs
ffmpeg -framerate 24 -i ../capture25/gymF%02d.jpg -f f32le -ar 44100 -ac 2 -i ../capture25/gym.raw -af 'alimiter=limit=.91:latency=1,afade=t=out:st=3.972:d=0.028' -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags faststart ../Gym25.mp4
```
