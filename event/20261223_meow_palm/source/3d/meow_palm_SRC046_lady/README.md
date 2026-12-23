**R1 × 使用者退回，禁止接入正式版。** 22:26–22:28 使用者要求移除美女貓台座，並指出兩隻低面化後外觀品質不合格；保留完整 Tripo 原始模型及本次骨架/肉球/形變工程供 R2 改善，R1 GLB 不得使用。等待新一版美術品質確認。

# SRC046 美女貓｜遊戲候選 R1

核定左款：白色長毛、琥珀眼、玫紅頸結。Tripo H3.5 原始 GLB 152602512 bytes、SHA256 `68cafdcbfe13441847f095797e3dc1d5a4a55b26f6d23cb1a0bb7a24a8d0404f`，原始位元已在私有交付庫保存（超過普通 Git 單檔限制）。

- `lady.glb`：+Y up、+Z front、台座底面原點、高 2m、寬 .83964m，23758 tris、1024² PNG 色彩/法線，18 joints，真實權重骨架；四掌共 20 個貼合表面粉色肉球，跟隨手/腳骨。Lady_Idle 2.0s、Lady_Hit .7083s。
- `lady-rig.blend`：可編輯 T-pose、兩段 NLA 動作及台座。GLB 由幾何優先低面化、UV 重建、高面投影重烘焙產出，無新 Tripo 耗點。
- `audit.json` 兩隻規格、SHA256；`trial-audit.json` 與 `three-stages.jpg`：架構 d96c2c7 本地試接，390×844 三場固定配置，實際遊戲 GLB 200、skin、morph 均成功，無 console pageerror/HTTP error。不是正式站／實體手機驗收，未涵蓋整局隨機規則、音效。
- `lady-review.jpg` T-pose、招手及肉球模型近照。可編輯工程是重製起點；同目錄 Python 腳本留作製程紀錄（原始及中間 GLB 路徑需對應本機）。

Claude 可將 lady.glb 複製至正式 assets/3d/models 及設定 items.list[].glb，維持 20 分扣分、連擊等已核定規則；此提交未改 config 或 main。模型屬候選，須再由遊戲驗收，不宣稱成品已上線。