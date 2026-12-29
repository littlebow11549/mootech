# 主選單胖鯊待機原稿

以本活動 3D001 原始 V2 骨架、蒙皮、PBR 與共用的 Three.js 離線渲染。保留核定模型。網頁只取 VID001 和同構圖的 IMG012，不執行此目錄的程式。

- `cues.mjs` 控制抬鰭眨眼、循著泡泡歪頭、鼻尖破泡、瞇眼回彈和落水。時間以秒為單位。回到基準姿勢時速度也連續。
- `studio.mjs` 固定鏡頭、燈光、骨架與前後層次。`light.mjs` 計算遮蔽、濕潤高光、眼神、瞳孔和左右眼瞼。
- `air.mjs` 負責日光、上浮氣泡與鼻尖的主泡泡。`spray.mjs` 依重力、拍鰭時點和兩層水面密度繪製浪花。
- 8 秒，每秒 30 幀。240 幀各自渲染，無光流、無插值補幀。0240 與 0000 比對通過後只輸出 0000 至 0239。近景母版 2240 × 1408，左右各裁 96 像素、底部裁 128 像素後等比縮至 1440 × 900。無文字與音軌。

安裝 Python 3.10 以上、Playwright、Chromium、含 libx264 和 libwebp 的 FFmpeg 與 ffprobe。在此目錄執行以下命令。可將 CHROMIUM 指向瀏覽器。設定 DISPLAY 時使用桌面 OpenGL，無 DISPLAY 時使用無頭軟體渲染。不同繪圖環境可能有微小像素差異。

```sh
python3 build.py /tmp/shark-preview --sample
python3 build.py /tmp/shark-master --isolate
python3 build.py /tmp/shark-master
```

工作圖與核對用尾幀保留在指定輸出目錄。重建不覆寫正式素材。換版時先驗收原速播放、銜接與手機版位，再一起更新影片、首幀和活動素材表。
