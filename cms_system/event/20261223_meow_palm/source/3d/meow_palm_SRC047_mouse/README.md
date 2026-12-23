# SRC047 銀灰老鼠｜R2 修復美術核定（2026-12-23 22:42）

**R2 替換已退回 R1。** 保留原始 Tripo UV／毛髮／眼睛貼圖，降低重複法線陰影和反光；使用者核定修復預覽。原始 GLB SHA256 `3219c7d2d2fab3e9d180fd33eff9b3ef4c0cd3075894d9f5f3755b2d77ba0574` 完整保存在私有交付庫。

- `rat.glb`：120760 tris，1024² 色彩及法線貼圖，6.30 MB，無損 meshopt 壓縮；0 skin，Blink、Startled 順序固定，.372×.50×.260m，腳底原點。保留核定 T-pose。
- `rat-rig-source.blend` 可編輯原始骨架；`rat-morph.blend` runtime 形變版可編輯原稿，無骨架。
- `count-rat.png` 140×140 alpha，重新渲染 R2 頭部供結算。
- 共同驗證見 ../meow_palm_SRC046_lady/。原先 3k/512² 版本被退回；高品質版面數超過原定手機預算，需 Claude 進行 LOD 及實機效能評估、勿偷換回 R1。此分支交付未發布正式站。