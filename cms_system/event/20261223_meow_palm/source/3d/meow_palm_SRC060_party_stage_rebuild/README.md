# SRC060｜真正電音派對場景 GLB／Blender 補交
使用者 12:38、12:43 指示立即上 Git 場景。SRC056 的原 R5 檔因工作區重置無法取回，此為依原核定構圖與 R5 證據重建的可載入版本，不冒稱原始 R5 二進位相同。
- **party-stage-rebuild.glb** 可直接以既有 GLTFLoader 載入：35,866 三角面、2,294,250 bytes 內嵌貼圖、22 LASER anchors、5 COLLIDER、50 nodes、19 materials，負 Z 正前方、±9m 舞池；四周完整，實體喇叭、DJ 台、護欄、圓形燈架與前後 LED 牆。SHA256 a5b9dd5412358e1dc8a1a428cc6cbeb2aa8c15008f799dcca695bf8127c1e90c
- **party-stage-rebuild.blend** 可編輯，7 個貼圖已 packed；來源 ZIP 有 build.py、映射材質、原始圖稿、anchor JSON。
- 直接配合 SRC056/party-lasers-recovered.js，同一 vendor Three.js 實際載入 960×540 四向與 390×844，22×7=154 動態光束，無 console error。review 為本次重建實際圖，不是舊 R5 證據。proof-results.json 記錄固定時間驗證；尚未接正式遊戲、無真機測試。
- Claude 依現有架構接實際 runtime slot；不要把場景圖替代 GLB，勿改玩法、獎項、音樂、不推 main。P5 道具／P3 HUD 原檔仍待補，本回只完成場景，音樂不進 Git。
