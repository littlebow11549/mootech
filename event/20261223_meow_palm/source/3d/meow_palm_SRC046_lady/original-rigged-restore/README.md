# 喵來神掌｜鼠大哥、美女喵 原始高解析模型恢復與骨架驗證

## 問題與原始素材
原始 Tripo GLB 均已取回，SHA-256 與原始下載備份一致。美女喵 4,812,268 三角面；鼠大哥 4,925,908 三角面。原始檔案無骨架。派對使用的遠距 dancer 模型只有 7,454／4,194 三角面；實際渲染比較可看到臉部、毛髮、耳朵與貼圖破碎。

## 骨架母版（未減面、未修改原始貼圖）
- lady-original-rigged.glb：207,801,484 bytes；18 joints
- rat-original-rigged.glb：214,399,024 bytes；18 joints
- Tripo Auto Rig 的兩個原始專案均報伺服器錯誤，按鈕停用；此次未扣點。上述檔案是本機沿用既有骨架進行權重轉移，並非 Tripo Auto Rig 成果。
- 原始 GLB 的 BIN chunk 原封不動保留為新 GLB 的前綴；原始頂點、法線、索引、UV、貼圖均無變更。附加 JOINTS_0、WEIGHTS_0、inverseBindMatrices、18 joints 及 Rig_Check 1.6s 測試動畫。
- Rig_Check 在 t=0、1.6s 回到原來的 T-pose，在 .8s 測肩、肘、頭部。全部頂點都有歸一權重；逐頂點實算 skin matrix，首尾誤差 < 模型高度 0.00001%。這是骨架矩陣測試，並非遊戲完整舞蹈動作驗收。
- 原始母檔和帶骨架母版都保留；不要再做粗暴減面或以低模覆蓋母版。

## 遊戲接入限制／下一步
目前沒有修改正式遊戲、沒有推 main 或 Claude 分支。原始高模兩份加骨架後共約 422 MB，每個角色約 480–493 萬面；派對最多 13 位模型，直接全數渲染可能超過 6,000 萬面。不可將這些母版誤當已完成玩家端的效能版本。
應先在獨立測試頁，於相同遊戲鏡頭/光照對照 original、R2 舊版、現行 far LOD，確認遠距外觀。優先恢復不破壞原始外觀的資產與原始材質；若需歷史 R2 暫用，清楚標示它仍非未修改原版。骨架動作、舞群 FPS、首次下載、記憶體、實機手機須驗證。不要修改連擊、場景、掉落或其他遊戲規則。

## Git 交件（2026-12-24）
本批只歸檔原始外觀＋本機蒙皮母版，不是 Tripo Auto Rig；兩份均為 **Zstandard 無損封裝，分為各 13 個 Git blobs**（不是減面、貼圖壓縮或 GLB 重製）。Claude 必須先解封再驗證，不可直接將分件當執行期 GLB。既有 R2、近遠距舞群、程式及正式版完全未改。
```sh
# 在 SRC046_lady/original-rigged-restore 下：
cat parts/lady.part-* | zstd -dc > lady-original-rigged.glb
# 在 SRC047_mouse/original-rigged-restore 下：
cat parts/rat.part-* | zstd -dc > rat-original-rigged.glb
```
解封後的 SHA-256（完整 GLB）：
- lady: 563eb9ccaa75522934ce340a85b8013cb732909feec3ea7c777e1db8700ac5cb
- rat: 9b5b0d00761f0b84b8c7b986834fca3490ee91ce46951d1bcf643e367c04ff05

### 本次工單
④美術：原始高模與蒙皮交件；⑥QA：原始 BIN 逐 byte 比對、全頂點骨架驗算、同角度渲染。基準 dd0ab30c。現場同時 13 個角色的效能／完整動作、實體手機均未驗收；③動效／②工程由 Claude 另行接入。使用者已指示先提交這批，另行嘗試 Tripo Auto Rig。技能選用 design-production-3d、h5-game-production；既有原始模型、骨架與視覺檢查優先，未重製臉、毛髮或貼圖。
