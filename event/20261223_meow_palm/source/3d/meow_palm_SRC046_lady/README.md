# SRC046 美女貓｜R2 修復美術核定（2026-12-23 22:42）

**R2 替換已退回 R1。** 使用者確認材質修復預覽「好些了。直接上吧」。保持原始 Tripo H3.5 毛髮／眼睛貼圖與 UV，降低正常貼圖強度及重複高光陰影；移除台座，直接站地面，四掌 20 顆粉肉球。18 joints，Lady_Idle 2.0s／Lady_Hit 0.7083s。原始 GLB SHA256 `68cafdcbfe13441847f095797e3dc1d5a4a55b26f6d23cb1a0bb7a24a8d0404f` 仍完整保存於私有交付庫。

- `lady.glb` 是已核定視覺之無損 meshopt 版本，162005 tris、2048² 原始貼圖、6.12 MB、約 1.2m 高／.839m 寬。每個壓縮 buffer 已做逐 byte 回解驗證。
- `lady-rig.blend` 可編輯原稿，T-pose、現有 NLA、肉球，無台座；原始 Tripo Auto Rig 頁面伺服器錯誤且按鈕停用，因此保留已制作 Blender 骨架，不冒稱 Tripo 綁骨架。
- 原版 390×844 CSS／DPR2 實際三場載入成功，另以壓縮版街場完成實際載入（skin、morph 成功，無 pageerror/HTTP error）。詳見 audit.json、trial-audit.json、meshopt-trial.json。移除台座後本機 config 試接 size=1.2,y=.6,wide=.70，扣分與權重不動。
- **面數與貼圖大於先前 25k/1024² 手機預算**。修復優先於強行降面，原先測試版本視覺被退回。美術核定，不等同手機效能核定：完整對局、實體 Android/iPhone、遠近 LOD 必須由 Claude 測定；不可把已退回 R1 替代或擅自推 main。源檔和預覽已歸檔，正式接入由架構處理。
- `lady-review.jpg` 為使用者核定的實際修復渲染，`three-stages.jpg` 實際三場測試畫面。R1 製程腳本僅歷史，R2 以 refine-R2.py／compress-R2.mjs 為準。