> 場景現已補交重建版，請使用 [SRC060 實際場景 GLB](../meow_palm_SRC060_party_stage_rebuild/README.md)；本包仍是歷史 R5 證據與雷射契約，P5 道具和 P3 分件待補。

# SRC056｜電音派對 R5 建模驗證證據與雷射接手契約（原檔待補）
依 a30ae64b 開單、使用者核定藍綠雷射方向，後完成 R5 細節精修。12:24 Git 歸檔途中工作中斷，原執行工作區重置，未提交 GLB/Blender/材質原稿目前未能恢復。**本包不是可用的場景模型與道具模型，不可把截圖/影片當成模型，不可稱正式已接入。** 從使用者已收件的 Library 原件回收 R5 前方、手機視覺、6秒24fps 前側背雷射影片及道具實際畫面。
之前實際渲染記錄：場景 35,326 三角面、貼圖 2,707,840 bytes、22 LASER anchors ×7 =154 道藍綠束、5 COLLIDER、4 glTF 燈；道具 2,418 面、0.72m、貼圖391,434 bytes。原始 stage GLB SHA256 6c84ada2e806eea1ae8f9c173192f6a7597ed7b1675fc514b850d9b647cd0605；item GLB SHA256 045b20afc1bd59a77fa4e1c01afbf49df5d8e41654c4968217356ddd5cee32（僅歷史指紋，不是已提交檔）。已驗證的是獨立 vendor Three.js WebGL、1280×720/390×844/430×932、四方向及減少動態；手機與正式玩法整合未驗證。
雷射接手：party-lasers-recovered.js 由既有 R5 實作紀錄恢復，非原檔 byte-identical，目前只通過 JS 語法檢查，需恢復模型後重驗。實體發射點命名 LASER_00...LASER_21，負 Z 朝舞台（既有 STAGE_CONTRACT），半徑約9m、單 batch depth-tested additive。呼叫 createPartyLasers(THREE,stageRoot,camera,{bpm:139}); update(elapsed,{active,paused,reducedMotion,intensity}); dispose()；不改現有邏輯或獎勵。現有相機裁掉上方燈架，原候選 pitch +2 / lower=0 僅供 Claude 按實際準心測試，不改其他場景。
舞台材質設計圖與道具三視圖在 SRC057。需要先恢復 GLB/Blend 與紋理，無可用原檔就依核定概念重建並明確重新驗收。使用者指定本次只提交非音樂；未推 main。
