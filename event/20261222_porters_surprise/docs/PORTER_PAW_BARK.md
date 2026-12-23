# 波特｜四掌肉球與原叫聲對嘴（SRC001）

使用者要求波特加入肉球，點擊叫時嘴也動，23:15 要求套入並更新波特遊戲。保留已核准原始 80,000 tris、65 joints、3×4K 貼圖與原 walk/run 動作，GLB 原始分片完全不改（合併 SHA256 b423329532e950451460d55beafbd948f79a6eb0737148f9b385466b96d90141）。

- 原掌底三角面實際射線定位 20 顆粉肉球，形成額外可旋轉真 3D SkinnedMesh，取表面三角重心皮膚權重，跟原手／腳骨一起動。以原毛髮區域排除肉球，抬掌時手臂分散旋轉顯示肉球，保留走跑。
- 原本沒有 jaw bone，使用原模型下顎、舌頭的局部頂點形變（不碰頭眼、鼻、上唇和面部外形），在 shader skinning 之前執行。從既有 SFX001 1.704s 原叫聲每 20ms 提取包絡值，用實際 Web Audio 播放 clock 同步；靜音保留點擊反饋、終止音效清除狀態，減少動態時仍保留局部對嘴。
- 實際本機 390×844 點擊波特頭部，觸發真實 hit test 回應、音訊 running，測得兩個原聲峰值約 .090s/.769s，jaw .90/.90，無錯誤；凍結畫面對照使用相同遊戲 renderer 固定姿勢，非聲稱實機幀率。preview.jpg 為實際遊戲下顎合／張與肉球展示，foot-pad.png 模型掌底技術特寫。audio-clock-audit.json 逐時間取樣、test-frozen.cjs 與 local-qa-hook.patch 只供本機測試，正式 index 沒有測試 hook。未在實體手機聽測。

只改 Porter event 專屬 index 與 porter-details.js、文檔、manifest，不碰抽獎、機率、音效檔、商城、喵來神掌或其他活動。正式遊戲更新由此次使用者指示授權；來源分支先保存。