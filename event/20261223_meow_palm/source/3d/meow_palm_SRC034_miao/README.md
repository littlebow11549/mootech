# 喵喵 MP-01 V9｜SRC034

供本機試接。沿用 SRC007 核定造型，讀取 SRC020 的 V7 工程，以工作區未驗收 V8 草稿的權重與動作程式為起點。保留 V7 原檔、原貼圖、掌心發射點和口型。未呼叫 Tripo。

- [Miao_V9.blend](Miao_V9.blend) 為可編輯工程，動作放在 Actions。選中 Miao_Rig，在 Action Editor 指定動作。眼皮和臉頰的同名 blink 權重需要一起設定。
- [Miao_V9.glb](Miao_V9.glb) 含 54,826 三角面、35 骨骼、兩張 2K 貼圖、11 段動畫，約 10.16 MB。尚待手機記憶體與下載效能評估。
- [motion.js](motion.js) 在架構分支由 trial=34 載入。手部連續表面使用八個原指骨分權重，不再附加球體。保留原掌紋和肉墊，趾根有皮膚相連。眼皮為各側獨立上下弧面，眉型單獨控制。加入六根鬍鬚、口腔內壁、眼神光、尾巴側擺和兩腳分開的接觸陰影。
- [遊戲錄影](review/Game34.mp4) 和 [模型檢閱](review/Studio34.mp4) 的錄製條件見 [交接說明](../../../docs/MIAO_34.md)。
- [動作分解](review/Poses.jpg) 為正面與斜側面檢查。近景有獨立分趾測試，前掌每側四趾分別在第 5、13、20、28 幀屈曲。後腳維持整體腳掌。

## 重建與檢查

在本目錄以 Blender 4.3.2 執行。輸出到獨立目錄，避免蓋掉已歸檔工程。重建的匯出時間與資料區塊順序可能不同。

    v7=../meow_palm_SRC020_miao_mp01/Miao_MP01_Mobile_Rig_V7.blend
    dir=$(mktemp -d)
    blender -b "$v7" --python-exit-code 1 -P build.py -- "$dir"
    blender -b --python-exit-code 1 -P check.py -- "$dir/Miao_V9.glb"
    sha256sum -c SHA256SUMS

[geometry.log](review/geometry.log) 為重匯 GLB 後的 Blender BVH 檢查。WRIST 計算主權重分別屬手掌與前臂且互相穿越的非鄰接三角面對，排除相同索引或重合頂點。SCAN 包含其他區域，僅列最大的八組。此方法無法保證皮膚表面、附加網格或任意混合時間點完全不相交。[V7-wrists.log](review/V7-wrists.log) 為舊版同類檢查的出掌幀節錄。

[glTF.json](review/glTF.json) 為 Khronos 驗證器報告。0 錯誤，6 警告，含切線在執行期生成，以及 5 個有父節點的蒙皮網格。測試引擎為專案內的 Three.js。[runtime.json](review/runtime.json) 記錄循環、移動出掌、掌心世界座標及眨眼抽查。
