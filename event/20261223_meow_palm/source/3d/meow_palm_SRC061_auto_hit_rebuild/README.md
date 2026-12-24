# SRC061｜P5 自動連打道具，真實模型補交
基準 SRC057/P5 原批准三掌造型及 SRC056 舊 R5 的實際渲染證據，重建而非原始遺失檔 byte-identical。原創美術；不改角色、道具功能、獎勵或程式。
- `item-auto.glb`：GLTF 2.0，2,392 三角面（≤2,500），最大邊 0.72 公尺、原點居中、+Y 朝上、+Z 朝前；實際三掌、金屬軌道、發光肉球和雙箭頭；2 張內嵌 PBR base-color 貼圖，金屬、粗糙度、發光材質；GLB 277,636 B、貼圖 102,241 B。
- `item-auto.blend`：可編輯 3D 幾何、packed 材質；`build.py` + 兩張原始紋理可重建。 `model-views.jpg` 為**重新匯入實際交件 GLB**渲染正面、斜側、背面，非概念圖。 `import-audit.json`、`glb-audit.json` 通過尺寸、面數、中心、貼圖與匯入；完整遊戲 WebGL/手機實測待 Claude 接入。
- Claude：按現有 item-auto 槽位複製至正式資產路徑、註冊 asset manifest；保留 5 秒/每拍4下、每場最多3次規則。依需求單，不推 main。
