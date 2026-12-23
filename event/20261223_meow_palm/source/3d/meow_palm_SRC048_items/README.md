# SRC048｜三件獎勵道具 3D 細緻貼圖候選
使用者 2026-12-23 21:48 指示三件先提交；基準 main/Claude d96c2c7。美術部門「好道具低面數模型」中央同對話承辦，Claude 接入。已讀 design-production-3d、h5-game-production、event-workflow、AGENTS、MODULAR_WORKFLOW 及 [需求單](../../../../../docs/art-requests/meow-palm-items.md)。新美術已核准先提交，不含美女貓、鼠、不包含 runtime 變更，不推 main。

| 槽位 | 模型 | 三角面 | glTF XYZ 尺寸 m | 功能 |
|---|---|---:|---|---|
| time | time.glb | 2464 | .6315 × .72 × .2786 | +5 秒 |
| mp | mp.glb | 1324 | .36 × .72 × .36 | +30 MP |
| score | score.glb | 888 | .72 × .6848 × .2445 | +20 分 |

glTF 2.0，+Y up、+Z front、中心正好 (0,0,0)，米制，所有 mesh ≤2,500 三角面；不含燈光、相機、動畫、文字。GLB 已嵌 512×512 PNG：BaseColor、MetallicRoughness（G 粗糙度 / B 金屬度）、Normal，MP 另有 Emissive。真實材質圖包括金屬拉絲／微刮痕、漆面與琺瑯、角切晶面、時間盤細刻圈；無平面圖替代。完整檢查見 model-audit.json（內含 SHA256、貼圖尺寸及 PBR slots）。

**檔案**：bonus-items-base.blend 為無貼圖幾何母稿，bonus-items-textured.blend 為最終可編輯含內嵌圖片版本；textures-512.zip 是獨立 10 張原始貼圖；build_items.py / texture_items.py 可重建。重產：複製 base 為 models/bonus-items.blend 或跑 build_items.py，再跑 texture_items.py。實際模型 render.jpg；三場遊戲實畫 three-stages.jpg。[設計原稿](../../images/meow_palm_SRC048_items/README.md)。

**QA**：在 d96c2c7 local runtime 只暫填 items.list[time/mp/score].glb 到候選 source path，無 demo 代替；街頭、練武場、森林 390×844 實際遊戲均載入三件貼圖 GLB，正常規則 seed=100 在 6.7s 產生 mp，另一個固定定位的視覺 fixture 將三件並排在 -5.2m 以約 60px 寬或最大長邊看輪廓，不是正常遊戲同時產生三件。無 JS pageerror 與非預期 HTTP 錯誤；trial-audit.json。真實手機與使用者正式接入後驗收未完成。

**Claude 接入前注意**：正式版目前 glb 為 null；從此 source 複製到 assets/3d/models，依最新空號建立 IMG/3D manifest 規格，只填這三個 glb 路徑；不改 100 points/draw、現有 MP 計分、機率／獎勵數值或正式發布流程。失敗復原檢驗 failure-recover.json：模擬 time GLB 503（兩次內部請求），MP、score 仍可玩、未載入的 time 不出現；移除阻擋後另載練武場，time 未再請求，shown 仍 true。請 Claude 只重試缺失的選用模型，guide 依可用狀態呈現，避免卡住或使用不存在的道具。本次不改架構 loader。四個專屬音效、貓與鼠由後續另外交付。
