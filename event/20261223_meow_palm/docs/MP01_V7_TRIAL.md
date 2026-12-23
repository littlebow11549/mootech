# MP-01 V7 遊戲接入候選

[完整試玩 ZIP](../source/3d/meow_palm_SRC021_v7_trial/review/MP01-V7.zip) · [12 秒有聲錄影](../source/3d/meow_palm_SRC021_v7_trial/review/MP01-V7.mp4) · [近景](../source/3d/meow_palm_SRC021_v7_trial/review/V7-close.jpg) · [動作紀錄](../source/3d/meow_palm_SRC021_v7_trial/review/contact.log) · [網格掃描](../source/3d/meow_palm_SRC021_v7_trial/review/mesh.log)

解壓後用支援 WebGL 2 的瀏覽器開啟 MP01-V7.html。拖動角色可以環視，先選近景再按左右掌或左右趾。喊招可再按一次中止。選試玩進入機台，點主視覺可回到驗收台。投幣、選場、START 後使用搖桿或 WASD 移動，拖曳轉身，點近箱，累積 20 MP 按第一招。錢包為隔離模擬。角色台預設繁中，網址可加 ?lang=en、ko 或 th，驗收標題與語音保留中文。

## 本次實測

架構 82a31e7 合併美術 2322a88，含 c6a8eeb 的 SRC020。11 檔 SHA256 全數相符，原始高模六段串流合併雜湊與 README 一致。未修改 SRC007、SRC020 或預設正式入口。SRC021 使用獨立建置，試玩 HTML 雜湊為 cfe4dbd76df20745fe5d13e5b0773114aadff9158abe9cd226b7dde4ee9be822。

|檢查|結果|
|---|---|
|待機、蓄力、出掌、收招|Chromium 390×844 實際播放 Miao_Idle、Miao_Charge、Miao_Palm_L/R。蓄力由角色台獨立觸發，非戰鬥蓄力規則。左右掌結束回待機。|
|發射與計分|將 GLB 首取樣 1/30 秒歸零，命中在 17/30 秒。讀取 palm_socket.L/R 世界位置和局部 +Y 轉世界向量，驅動角色掌心光環。實測左右位置約 (±0.1992,0.6869,0.3322) m，方向 Z 接近 1。跟 Blender 重匯紀錄有毫米級差異，未硬編座標。|
|遊戲內|街頭固定種子 316，兩次近箱普攻從 0 到 21 MP，喵掌波後剩 1。影片第 316 幀分數 2，317 幀亮掌、三箱破裂、分數 5，335 幀已收招。影片幀編號從 0 起算。戰鬥用左上角色特寫輪換左右手，保留第一人稱雙掌。世界傷害依玩家位置與朝向判定，未把特寫鏡頭座標直接套進場地。|
|語音|Sound 生成 Jun 國語試音「喵來神掌」。依音檔時間插值 jawOpen、mouthWide、mouthRound，不播 Miao_Mouth_Demo、不轉下顎。實播完畢、中斷均清零。錄影以固定 30 fps 擷取 360 幀，依事件時間混入同一語音與現有音效。非手機即時效能數據。|
|近景未通過|Blender 4.3.2 非共用頂點三角面相交抽查，第 18 幀左、右前臂與同側掌部各 67、65 對，頸與上臂各 27 對。按最高權重分區，數字包含內部交界，不等於畫面可見破洞數。需複查腕部權重、肩頸、嘴角與牙舌。|
|分趾與臉部未通過|左右各 4 根趾骨有權重，左右 Paw_Test 能播放。連續掌網格不能證明逐趾分離或深握拳。無獨立眼球、眼皮及眉骨，無眨眼、挑眉控制。|
|待驗|未在真手機測效能、記憶體和音畫延遲。50,234 三角面超過 STAGE_CONTRACT 的 40,000 建議值。無全身走跑或踢腿動畫，走位維持第一人稱，半月踢仍用代用腳掌。|

沿用 16b 近身普攻 3.2 m、7 至 12 箱、木箱 10 MP、金箱 20 MP。練武場以 4.35 m 保守方形走位區試接。喵掌波此版將錐內目標對齊同一命中幀。16b 的 60 秒模擬結果不可當成 V7 真人操作結果。保留預設架構設定，尚未核定正式素材。

## 重現

需 esbuild、Node Playwright、Chromium，另可用 Blender 跑網格掃描。於倉庫根目錄執行，HTML 輸出使用新路徑。

```sh
python3 -B tools/event-meow-palm/v7.py ../candidate.html
node tools/event-meow-palm/v7.test.cjs ../candidate.html ../candidate-frames
node --test tools/event-meow-palm/state.test.mjs
d=event/20261223_meow_palm/source/3d
blender -b --python-exit-code 1 -P "$d"/meow_palm_SRC021_v7_trial/check.py -- "$PWD"/"$d"/meow_palm_SRC020_miao_mp01/*.glb
```
