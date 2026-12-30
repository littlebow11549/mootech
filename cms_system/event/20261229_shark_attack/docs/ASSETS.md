# 20261229_shark_attack 素材製作與用途清單

> 本表由 `python3 scripts/event-assets.py catalog` 產生；資料來源為 `event/ASSET_MANIFEST.json`。編號固定，新增素材接續編號，不重排既有編號。

檔名規則：`活動名稱_類別編號_用途描述.副檔名`。表內尺寸是目前實際交付尺寸；未標示可變更前請維持比例、透明區與錨點。按鈕、日期、次數、獎品文字保留程式疊字，活動主標分 en／ko／th 製作。

## 正式交付素材

### 圖片 — `assets/images/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| IMG001 | [shark_attack_IMG001_crest.webp](../assets/images/shark_attack_IMG001_crest.webp) | 巨鯊狂襲與 Shark Rush 雙語浪花字標、圓胖笑鯊 | 960×480 | 保留 alpha · webp | `logos.zh`、`images.logo` |
| IMG002 | [shark_attack_IMG002_pursuit.webp](../assets/images/shark_attack_IMG002_pursuit.webp) | 海面破浪追逐、開場與桌機橫幅 | 1859×846 | 不透明 · webp | `images.chase` |
| IMG003 | [shark_attack_IMG003_ambush.webp](../assets/images/shark_attack_IMG003_ambush.webp) | 深淵巨口水下近景 | 1254×1254 | 不透明 · webp | `images.reef` |
| IMG004 | [shark_attack_IMG004_storyboard.webp](../assets/images/shark_attack_IMG004_storyboard.webp) | 出航、俯視、躍出與爆炸分鏡 | 1254×1254 | 不透明 · webp | `images.stills` |
| IMG005 | [shark_attack_IMG005_rescue.webp](../assets/images/shark_attack_IMG005_rescue.webp) | 遊艇救援與橘色快艇 | 1254×1254 | 不透明 · webp | `images.rescue` |
| IMG006 | [shark_attack_IMG006_underwater.webp](../assets/images/shark_attack_IMG006_underwater.webp) | 直式倍率與進度條下方的水下光束、氣泡與礁石 | 1931×814 | 不透明 · webp | `images.underwater` |
| IMG007 | [shark_attack_IMG007_cover.webp](../assets/images/share/shark_attack_IMG007_cover.webp) | CMS 首頁捷徑、V4 活動圖卡與分享封面 | 1200×630 | 不透明 · webp | 共用 CSS／社群 metadata 引用 |
| IMG008 | [shark_attack_IMG008_crest-en.webp](../assets/images/title/shark_attack_IMG008_crest-en.webp) | 英文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.en` |
| IMG009 | [shark_attack_IMG009_crest-ko.webp](../assets/images/title/shark_attack_IMG009_crest-ko.webp) | 韓文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.ko` |
| IMG010 | [shark_attack_IMG010_crest-th.webp](../assets/images/title/shark_attack_IMG010_crest-th.webp) | 泰文笑鯊字標 | 1024×512 | 保留 alpha · webp | `logos.th` |
| IMG011 | [shark_attack_IMG011_race-bay.webp](../assets/images/shark_attack_IMG011_race-bay.webp) | 陽光島構圖與色彩參考，追逐場景不載入 | 1942×809 | 不透明 · webp | `bay` |
| IMG012 | [shark_attack_IMG012_greeting.webp](../assets/images/shark_attack_IMG012_greeting.webp) | 主選單胖鯊與陽光島首幀，減少動態效果、載入中與無法播放時使用 | 1440×900 | 不透明 · webp | `images.greeting` |
| IMG013 | [shark_attack_IMG013_harbor.webp](../assets/images/shark_attack_IMG013_harbor.webp) | 主選單陽光島寬景，沿相同機位延伸桌機與橫式畫面兩側 | 3600×1120 | 不透明 · webp | `images.harbor` |
| IMG014 | [shark_attack_IMG014_chase-loading.jpg](../assets/images/shark_attack_IMG014_chase-loading.jpg) | 追逐模式讀取圖，胖鯊與快艇衝出陽光島，底部保留語系與進度條空間 | 1024×1536 | 不透明 · jpg | `images.chaseLoading` |
| IMG015 | [shark_attack_IMG015_bonus-loading.jpg](../assets/images/shark_attack_IMG015_bonus-loading.jpg) | 獎金模式讀取圖，夕陽寶藏洞與胖鯊，底部保留語系與進度條空間 | 1024×1536 | 不透明 · jpg | `images.bonusLoading` |
| IMG016 | [shark_attack_IMG016_crest-ja.png](../assets/images/title/shark_attack_IMG016_crest-ja.png) | 遊戲中心日文笑鯊字標 | 840×420 | 保留 alpha · png | `logos.ja` |
| IMG017 | [shark_attack_IMG017_sun.jpg](../assets/images/lookbook/shark_attack_IMG017_sun.jpg) | ENV-01 環島海域・陽光島 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.sun` |
| IMG018 | [shark_attack_IMG018_reef.jpg](../assets/images/lookbook/shark_attack_IMG018_reef.jpg) | ENV-02 環島海域・珊瑚礁 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.reef` |
| IMG019 | [shark_attack_IMG019_volcano.jpg](../assets/images/lookbook/shark_attack_IMG019_volcano.jpg) | ENV-03 環島海域・火山灣 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.volcano` |
| IMG020 | [shark_attack_IMG020_storm.jpg](../assets/images/lookbook/shark_attack_IMG020_storm.jpg) | ENV-04 環島海域・暴風海峽 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.storm` |
| IMG021 | [shark_attack_IMG021_stars.jpg](../assets/images/lookbook/shark_attack_IMG021_stars.jpg) | ENV-05 環島海域・星夜群島 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.stars` |
| IMG022 | [shark_attack_IMG022_ice.jpg](../assets/images/lookbook/shark_attack_IMG022_ice.jpg) | ENV-06 環島海域・冰川之門 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.ice` |
| IMG023 | [shark_attack_IMG023_whale.jpg](../assets/images/lookbook/shark_attack_IMG023_whale.jpg) | ENV-07 環島海域・極光鯨灣 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.whale` |
| IMG024 | [shark_attack_IMG024_fjord.jpg](../assets/images/lookbook/shark_attack_IMG024_fjord.jpg) | ENV-08 環島海域・松林峽灣 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.fjord` |
| IMG025 | [shark_attack_IMG025_falls.jpg](../assets/images/lookbook/shark_attack_IMG025_falls.jpg) | ENV-09 環島海域・千瀑谷 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.falls` |
| IMG026 | [shark_attack_IMG026_shrine.jpg](../assets/images/lookbook/shark_attack_IMG026_shrine.jpg) | ENV-10 環島海域・潮汐鳥居 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.shrine` |
| IMG027 | [shark_attack_IMG027_sakura.jpg](../assets/images/lookbook/shark_attack_IMG027_sakura.jpg) | ENV-11 環島海域・櫻花浮塔 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.sakura` |
| IMG028 | [shark_attack_IMG028_lantern.jpg](../assets/images/lookbook/shark_attack_IMG028_lantern.jpg) | ENV-12 環島海域・燈籠水巷 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.lantern` |
| IMG029 | [shark_attack_IMG029_junk.jpg](../assets/images/lookbook/shark_attack_IMG029_junk.jpg) | ENV-13 環島海域・竹帆漁港 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.junk` |
| IMG030 | [shark_attack_IMG030_dragon.jpg](../assets/images/lookbook/shark_attack_IMG030_dragon.jpg) | ENV-14 環島海域・雙龍石窟 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.dragon` |
| IMG031 | [shark_attack_IMG031_mills.jpg](../assets/images/lookbook/shark_attack_IMG031_mills.jpg) | ENV-15 環島海域・風車海岸 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.mills` |
| IMG032 | [shark_attack_IMG032_aegean.jpg](../assets/images/lookbook/shark_attack_IMG032_aegean.jpg) | ENV-16 環島海域・藍頂山城 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.aegean` |
| IMG033 | [shark_attack_IMG033_dunes.jpg](../assets/images/lookbook/shark_attack_IMG033_dunes.jpg) | ENV-17 環島海域・金字塔沙海 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.dunes` |
| IMG034 | [shark_attack_IMG034_mesa.jpg](../assets/images/lookbook/shark_attack_IMG034_mesa.jpg) | ENV-18 環島海域・赤岩峽谷 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.mesa` |
| IMG035 | [shark_attack_IMG035_rail.jpg](../assets/images/lookbook/shark_attack_IMG035_rail.jpg) | ENV-19 環島海域・仙人掌鐵橋 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.rail` |
| IMG036 | [shark_attack_IMG036_ruins.jpg](../assets/images/lookbook/shark_attack_IMG036_ruins.jpg) | ENV-20 環島海域・海神遺跡 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.ruins` |
| IMG037 | [shark_attack_IMG037_temple.jpg](../assets/images/lookbook/shark_attack_IMG037_temple.jpg) | ENV-21 環島海域・雨林神殿 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.temple` |
| IMG038 | [shark_attack_IMG038_pirate.jpg](../assets/images/lookbook/shark_attack_IMG038_pirate.jpg) | ENV-22 環島海域・黑帆灣 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.pirate` |
| IMG039 | [shark_attack_IMG039_skull.jpg](../assets/images/lookbook/shark_attack_IMG039_skull.jpg) | ENV-23 環島海域・骷髏島 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.skull` |
| IMG040 | [shark_attack_IMG040_foundry.jpg](../assets/images/lookbook/shark_attack_IMG040_foundry.jpg) | ENV-24 環島海域・蒸汽港 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.foundry` |
| IMG041 | [shark_attack_IMG041_docks.jpg](../assets/images/lookbook/shark_attack_IMG041_docks.jpg) | ENV-25 環島海域・貨櫃港 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.docks` |
| IMG042 | [shark_attack_IMG042_city.jpg](../assets/images/lookbook/shark_attack_IMG042_city.jpg) | ENV-26 環島海域・霓虹都市 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.city` |
| IMG043 | [shark_attack_IMG043_wheel.jpg](../assets/images/lookbook/shark_attack_IMG043_wheel.jpg) | ENV-27 環島海域・星光樂園 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.wheel` |
| IMG044 | [shark_attack_IMG044_balloon.jpg](../assets/images/lookbook/shark_attack_IMG044_balloon.jpg) | ENV-28 環島海域・熱氣球谷 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.balloon` |
| IMG045 | [shark_attack_IMG045_prism.jpg](../assets/images/lookbook/shark_attack_IMG045_prism.jpg) | ENV-29 環島海域・水晶瀑布 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.prism` |
| IMG046 | [shark_attack_IMG046_regatta.jpg](../assets/images/lookbook/shark_attack_IMG046_regatta.jpg) | ENV-30 環島海域・彩虹帆船節 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.regatta` |
| IMG047 | [shark_attack_IMG047_item-turbo.jpg](../assets/images/lookbook/shark_attack_IMG047_item-turbo.jpg) | PROP-01 海上補給・噴射渦輪 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-turbo` |
| IMG048 | [shark_attack_IMG048_item-fuel.jpg](../assets/images/lookbook/shark_attack_IMG048_item-fuel.jpg) | PROP-02 海上補給・燃油桶 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-fuel` |
| IMG049 | [shark_attack_IMG049_item-shield.jpg](../assets/images/lookbook/shark_attack_IMG049_item-shield.jpg) | PROP-03 海上補給・護盾 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-shield` |
| IMG050 | [shark_attack_IMG050_item-magnet.jpg](../assets/images/lookbook/shark_attack_IMG050_item-magnet.jpg) | PROP-04 海上補給・磁鐵 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-magnet` |
| IMG051 | [shark_attack_IMG051_item-clock.jpg](../assets/images/lookbook/shark_attack_IMG051_item-clock.jpg) | PROP-05 海上補給・慢速沙漏 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-clock` |
| IMG052 | [shark_attack_IMG052_item-treasure.jpg](../assets/images/lookbook/shark_attack_IMG052_item-treasure.jpg) | PROP-06 海上補給・寶箱 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-treasure` |
| IMG053 | [shark_attack_IMG053_item-bait.jpg](../assets/images/lookbook/shark_attack_IMG053_item-bait.jpg) | PROP-07 海上補給・魚餌 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-bait` |
| IMG054 | [shark_attack_IMG054_item-reverse.jpg](../assets/images/lookbook/shark_attack_IMG054_item-reverse.jpg) | PROP-08 海上補給・左右混亂 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.item-reverse` |
| IMG055 | [shark_attack_IMG055_move-side.jpg](../assets/images/lookbook/shark_attack_IMG055_move-side.jpg) | MOVE-01 攻擊分鏡・側翼撲咬 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-side` |
| IMG056 | [shark_attack_IMG056_move-front.jpg](../assets/images/lookbook/shark_attack_IMG056_move-front.jpg) | MOVE-02 攻擊分鏡・正面突襲 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-front` |
| IMG057 | [shark_attack_IMG057_move-dive.jpg](../assets/images/lookbook/shark_attack_IMG057_move-dive.jpg) | MOVE-03 攻擊分鏡・潛水突襲 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-dive` |
| IMG058 | [shark_attack_IMG058_move-wave.jpg](../assets/images/lookbook/shark_attack_IMG058_move-wave.jpg) | MOVE-04 攻擊分鏡・巨浪衝擊 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-wave` |
| IMG059 | [shark_attack_IMG059_move-fake.jpg](../assets/images/lookbook/shark_attack_IMG059_move-fake.jpg) | MOVE-05 攻擊分鏡・假動作 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-fake` |
| IMG060 | [shark_attack_IMG060_move-breach.jpg](../assets/images/lookbook/shark_attack_IMG060_move-breach.jpg) | MOVE-06 攻擊分鏡・飛身重咬 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-breach` |
| IMG061 | [shark_attack_IMG061_move-tail.jpg](../assets/images/lookbook/shark_attack_IMG061_move-tail.jpg) | MOVE-07 攻擊分鏡・甩尾橫掃 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-tail` |
| IMG062 | [shark_attack_IMG062_move-double.jpg](../assets/images/lookbook/shark_attack_IMG062_move-double.jpg) | MOVE-08 攻擊分鏡・狂暴連咬 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-double` |
| IMG063 | [shark_attack_IMG063_move-spiral.jpg](../assets/images/lookbook/shark_attack_IMG063_move-spiral.jpg) | MOVE-09 攻擊分鏡・螺旋鑽擊 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-spiral` |
| IMG064 | [shark_attack_IMG064_move-jaw.jpg](../assets/images/lookbook/shark_attack_IMG064_move-jaw.jpg) | MOVE-10 攻擊分鏡・深淵巨口 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-jaw` |
| IMG065 | [shark_attack_IMG065_move-cross.jpg](../assets/images/lookbook/shark_attack_IMG065_move-cross.jpg) | MOVE-11 攻擊分鏡・交叉追擊 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-cross` |
| IMG066 | [shark_attack_IMG066_move-ram.jpg](../assets/images/lookbook/shark_attack_IMG066_move-ram.jpg) | MOVE-12 攻擊分鏡・鐵頭衝撞 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.move-ram` |
| IMG067 | [shark_attack_IMG067_boost.jpg](../assets/images/lookbook/shark_attack_IMG067_boost.jpg) | FX-01 演出設計・加速・放射速度線 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.boost` |
| IMG068 | [shark_attack_IMG068_boat-turn.jpg](../assets/images/lookbook/shark_attack_IMG068_boat-turn.jpg) | FX-02 演出設計・快艇・左右壓彎 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.boat-turn` |
| IMG069 | [shark_attack_IMG069_expressions.jpg](../assets/images/lookbook/shark_attack_IMG069_expressions.jpg) | FX-03 演出設計・鯊 B・追游與撲空 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.expressions` |
| IMG070 | [shark_attack_IMG070_event-shoal.jpg](../assets/images/lookbook/shark_attack_IMG070_event-shoal.jpg) | EVT-01 航程事件・飛魚群 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-shoal` |
| IMG071 | [shark_attack_IMG071_event-pod.jpg](../assets/images/lookbook/shark_attack_IMG071_event-pod.jpg) | EVT-02 航程事件・鯨魚躍水 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-pod` |
| IMG072 | [shark_attack_IMG072_event-maelstrom.jpg](../assets/images/lookbook/shark_attack_IMG072_event-maelstrom.jpg) | EVT-03 航程事件・漩渦 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-maelstrom` |
| IMG073 | [shark_attack_IMG073_event-wreck.jpg](../assets/images/lookbook/shark_attack_IMG073_event-wreck.jpg) | EVT-04 航程事件・漂流木 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-wreck` |
| IMG074 | [shark_attack_IMG074_event-jet.jpg](../assets/images/lookbook/shark_attack_IMG074_event-jet.jpg) | EVT-05 航程事件・跳浪板 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-jet` |
| IMG075 | [shark_attack_IMG075_event-meteor.jpg](../assets/images/lookbook/shark_attack_IMG075_event-meteor.jpg) | EVT-06 航程事件・流星雨 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.event-meteor` |
| IMG076 | [shark_attack_IMG076_menu-run.jpg](../assets/images/lookbook/shark_attack_IMG076_menu-run.jpg) | FX-04 演出設計・主選單・環島追逐 V2 模型取景 | 1592×580 | 不透明 · jpg | `lookbook.menu-run` |
| IMG077 | [shark_attack_IMG077_landfall.jpg](../assets/images/lookbook/shark_attack_IMG077_landfall.jpg) | FX-05 演出設計・地區登場・航海名牌 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.landfall` |
| IMG078 | [shark_attack_IMG078_fin-only.jpg](../assets/images/lookbook/shark_attack_IMG078_fin-only.jpg) | FX-06 演出設計・獎金模式・背鰭待機 概念圖 | 1672×941 | 不透明 · jpg | `lookbook.fin-only` |
| IMG079 | [shark_attack_IMG079_sun-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG079_sun-sm.jpg) | ENV-01 環島海域・陽光島 縮圖 | 418×235 | 不透明 · jpg | `thumbs.sun` |
| IMG080 | [shark_attack_IMG080_reef-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG080_reef-sm.jpg) | ENV-02 環島海域・珊瑚礁 縮圖 | 418×235 | 不透明 · jpg | `thumbs.reef` |
| IMG081 | [shark_attack_IMG081_volcano-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG081_volcano-sm.jpg) | ENV-03 環島海域・火山灣 縮圖 | 418×235 | 不透明 · jpg | `thumbs.volcano` |
| IMG082 | [shark_attack_IMG082_storm-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG082_storm-sm.jpg) | ENV-04 環島海域・暴風海峽 縮圖 | 418×235 | 不透明 · jpg | `thumbs.storm` |
| IMG083 | [shark_attack_IMG083_stars-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG083_stars-sm.jpg) | ENV-05 環島海域・星夜群島 縮圖 | 418×235 | 不透明 · jpg | `thumbs.stars` |
| IMG084 | [shark_attack_IMG084_ice-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG084_ice-sm.jpg) | ENV-06 環島海域・冰川之門 縮圖 | 418×235 | 不透明 · jpg | `thumbs.ice` |
| IMG085 | [shark_attack_IMG085_whale-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG085_whale-sm.jpg) | ENV-07 環島海域・極光鯨灣 縮圖 | 418×235 | 不透明 · jpg | `thumbs.whale` |
| IMG086 | [shark_attack_IMG086_fjord-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG086_fjord-sm.jpg) | ENV-08 環島海域・松林峽灣 縮圖 | 418×235 | 不透明 · jpg | `thumbs.fjord` |
| IMG087 | [shark_attack_IMG087_falls-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG087_falls-sm.jpg) | ENV-09 環島海域・千瀑谷 縮圖 | 418×235 | 不透明 · jpg | `thumbs.falls` |
| IMG088 | [shark_attack_IMG088_shrine-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG088_shrine-sm.jpg) | ENV-10 環島海域・潮汐鳥居 縮圖 | 418×235 | 不透明 · jpg | `thumbs.shrine` |
| IMG089 | [shark_attack_IMG089_sakura-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG089_sakura-sm.jpg) | ENV-11 環島海域・櫻花浮塔 縮圖 | 418×235 | 不透明 · jpg | `thumbs.sakura` |
| IMG090 | [shark_attack_IMG090_lantern-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG090_lantern-sm.jpg) | ENV-12 環島海域・燈籠水巷 縮圖 | 418×235 | 不透明 · jpg | `thumbs.lantern` |
| IMG091 | [shark_attack_IMG091_junk-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG091_junk-sm.jpg) | ENV-13 環島海域・竹帆漁港 縮圖 | 418×235 | 不透明 · jpg | `thumbs.junk` |
| IMG092 | [shark_attack_IMG092_dragon-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG092_dragon-sm.jpg) | ENV-14 環島海域・雙龍石窟 縮圖 | 418×235 | 不透明 · jpg | `thumbs.dragon` |
| IMG093 | [shark_attack_IMG093_mills-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG093_mills-sm.jpg) | ENV-15 環島海域・風車海岸 縮圖 | 418×235 | 不透明 · jpg | `thumbs.mills` |
| IMG094 | [shark_attack_IMG094_aegean-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG094_aegean-sm.jpg) | ENV-16 環島海域・藍頂山城 縮圖 | 418×235 | 不透明 · jpg | `thumbs.aegean` |
| IMG095 | [shark_attack_IMG095_dunes-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG095_dunes-sm.jpg) | ENV-17 環島海域・金字塔沙海 縮圖 | 418×235 | 不透明 · jpg | `thumbs.dunes` |
| IMG096 | [shark_attack_IMG096_mesa-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG096_mesa-sm.jpg) | ENV-18 環島海域・赤岩峽谷 縮圖 | 418×235 | 不透明 · jpg | `thumbs.mesa` |
| IMG097 | [shark_attack_IMG097_rail-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG097_rail-sm.jpg) | ENV-19 環島海域・仙人掌鐵橋 縮圖 | 418×235 | 不透明 · jpg | `thumbs.rail` |
| IMG098 | [shark_attack_IMG098_ruins-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG098_ruins-sm.jpg) | ENV-20 環島海域・海神遺跡 縮圖 | 418×235 | 不透明 · jpg | `thumbs.ruins` |
| IMG099 | [shark_attack_IMG099_temple-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG099_temple-sm.jpg) | ENV-21 環島海域・雨林神殿 縮圖 | 418×235 | 不透明 · jpg | `thumbs.temple` |
| IMG100 | [shark_attack_IMG100_pirate-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG100_pirate-sm.jpg) | ENV-22 環島海域・黑帆灣 縮圖 | 418×235 | 不透明 · jpg | `thumbs.pirate` |
| IMG101 | [shark_attack_IMG101_skull-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG101_skull-sm.jpg) | ENV-23 環島海域・骷髏島 縮圖 | 418×235 | 不透明 · jpg | `thumbs.skull` |
| IMG102 | [shark_attack_IMG102_foundry-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG102_foundry-sm.jpg) | ENV-24 環島海域・蒸汽港 縮圖 | 418×235 | 不透明 · jpg | `thumbs.foundry` |
| IMG103 | [shark_attack_IMG103_docks-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG103_docks-sm.jpg) | ENV-25 環島海域・貨櫃港 縮圖 | 418×235 | 不透明 · jpg | `thumbs.docks` |
| IMG104 | [shark_attack_IMG104_city-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG104_city-sm.jpg) | ENV-26 環島海域・霓虹都市 縮圖 | 418×235 | 不透明 · jpg | `thumbs.city` |
| IMG105 | [shark_attack_IMG105_wheel-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG105_wheel-sm.jpg) | ENV-27 環島海域・星光樂園 縮圖 | 418×235 | 不透明 · jpg | `thumbs.wheel` |
| IMG106 | [shark_attack_IMG106_balloon-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG106_balloon-sm.jpg) | ENV-28 環島海域・熱氣球谷 縮圖 | 418×235 | 不透明 · jpg | `thumbs.balloon` |
| IMG107 | [shark_attack_IMG107_prism-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG107_prism-sm.jpg) | ENV-29 環島海域・水晶瀑布 縮圖 | 418×235 | 不透明 · jpg | `thumbs.prism` |
| IMG108 | [shark_attack_IMG108_regatta-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG108_regatta-sm.jpg) | ENV-30 環島海域・彩虹帆船節 縮圖 | 418×235 | 不透明 · jpg | `thumbs.regatta` |
| IMG109 | [shark_attack_IMG109_item-turbo-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG109_item-turbo-sm.jpg) | PROP-01 海上補給・噴射渦輪 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-turbo` |
| IMG110 | [shark_attack_IMG110_item-fuel-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG110_item-fuel-sm.jpg) | PROP-02 海上補給・燃油桶 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-fuel` |
| IMG111 | [shark_attack_IMG111_item-shield-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG111_item-shield-sm.jpg) | PROP-03 海上補給・護盾 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-shield` |
| IMG112 | [shark_attack_IMG112_item-magnet-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG112_item-magnet-sm.jpg) | PROP-04 海上補給・磁鐵 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-magnet` |
| IMG113 | [shark_attack_IMG113_item-clock-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG113_item-clock-sm.jpg) | PROP-05 海上補給・慢速沙漏 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-clock` |
| IMG114 | [shark_attack_IMG114_item-treasure-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG114_item-treasure-sm.jpg) | PROP-06 海上補給・寶箱 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-treasure` |
| IMG115 | [shark_attack_IMG115_item-bait-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG115_item-bait-sm.jpg) | PROP-07 海上補給・魚餌 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-bait` |
| IMG116 | [shark_attack_IMG116_item-reverse-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG116_item-reverse-sm.jpg) | PROP-08 海上補給・左右混亂 縮圖 | 418×235 | 不透明 · jpg | `thumbs.item-reverse` |
| IMG117 | [shark_attack_IMG117_move-side-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG117_move-side-sm.jpg) | MOVE-01 攻擊分鏡・側翼撲咬 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-side` |
| IMG118 | [shark_attack_IMG118_move-front-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG118_move-front-sm.jpg) | MOVE-02 攻擊分鏡・正面突襲 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-front` |
| IMG119 | [shark_attack_IMG119_move-dive-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG119_move-dive-sm.jpg) | MOVE-03 攻擊分鏡・潛水突襲 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-dive` |
| IMG120 | [shark_attack_IMG120_move-wave-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG120_move-wave-sm.jpg) | MOVE-04 攻擊分鏡・巨浪衝擊 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-wave` |
| IMG121 | [shark_attack_IMG121_move-fake-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG121_move-fake-sm.jpg) | MOVE-05 攻擊分鏡・假動作 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-fake` |
| IMG122 | [shark_attack_IMG122_move-breach-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG122_move-breach-sm.jpg) | MOVE-06 攻擊分鏡・飛身重咬 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-breach` |
| IMG123 | [shark_attack_IMG123_move-tail-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG123_move-tail-sm.jpg) | MOVE-07 攻擊分鏡・甩尾橫掃 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-tail` |
| IMG124 | [shark_attack_IMG124_move-double-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG124_move-double-sm.jpg) | MOVE-08 攻擊分鏡・狂暴連咬 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-double` |
| IMG125 | [shark_attack_IMG125_move-spiral-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG125_move-spiral-sm.jpg) | MOVE-09 攻擊分鏡・螺旋鑽擊 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-spiral` |
| IMG126 | [shark_attack_IMG126_move-jaw-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG126_move-jaw-sm.jpg) | MOVE-10 攻擊分鏡・深淵巨口 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-jaw` |
| IMG127 | [shark_attack_IMG127_move-cross-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG127_move-cross-sm.jpg) | MOVE-11 攻擊分鏡・交叉追擊 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-cross` |
| IMG128 | [shark_attack_IMG128_move-ram-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG128_move-ram-sm.jpg) | MOVE-12 攻擊分鏡・鐵頭衝撞 縮圖 | 398×145 | 不透明 · jpg | `thumbs.move-ram` |
| IMG129 | [shark_attack_IMG129_boost-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG129_boost-sm.jpg) | FX-01 演出設計・加速・放射速度線 縮圖 | 398×145 | 不透明 · jpg | `thumbs.boost` |
| IMG130 | [shark_attack_IMG130_boat-turn-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG130_boat-turn-sm.jpg) | FX-02 演出設計・快艇・左右壓彎 縮圖 | 398×145 | 不透明 · jpg | `thumbs.boat-turn` |
| IMG131 | [shark_attack_IMG131_expressions-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG131_expressions-sm.jpg) | FX-03 演出設計・鯊 B・追游與撲空 縮圖 | 398×145 | 不透明 · jpg | `thumbs.expressions` |
| IMG132 | [shark_attack_IMG132_event-shoal-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG132_event-shoal-sm.jpg) | EVT-01 航程事件・飛魚群 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-shoal` |
| IMG133 | [shark_attack_IMG133_event-pod-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG133_event-pod-sm.jpg) | EVT-02 航程事件・鯨魚躍水 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-pod` |
| IMG134 | [shark_attack_IMG134_event-maelstrom-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG134_event-maelstrom-sm.jpg) | EVT-03 航程事件・漩渦 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-maelstrom` |
| IMG135 | [shark_attack_IMG135_event-wreck-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG135_event-wreck-sm.jpg) | EVT-04 航程事件・漂流木 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-wreck` |
| IMG136 | [shark_attack_IMG136_event-jet-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG136_event-jet-sm.jpg) | EVT-05 航程事件・跳浪板 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-jet` |
| IMG137 | [shark_attack_IMG137_event-meteor-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG137_event-meteor-sm.jpg) | EVT-06 航程事件・流星雨 縮圖 | 418×235 | 不透明 · jpg | `thumbs.event-meteor` |
| IMG138 | [shark_attack_IMG138_menu-run-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG138_menu-run-sm.jpg) | FX-04 演出設計・主選單・環島追逐 縮圖 | 398×145 | 不透明 · jpg | `thumbs.menu-run` |
| IMG139 | [shark_attack_IMG139_landfall-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG139_landfall-sm.jpg) | FX-05 演出設計・地區登場・航海名牌 縮圖 | 418×235 | 不透明 · jpg | `thumbs.landfall` |
| IMG140 | [shark_attack_IMG140_fin-only-sm.jpg](../assets/images/lookbook/thumbs/shark_attack_IMG140_fin-only-sm.jpg) | FX-06 演出設計・獎金模式・背鰭待機 縮圖 | 418×235 | 不透明 · jpg | `thumbs.fin-only` |

### 背景音樂 — `assets/music/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

目前採程式合成／未配置背景曲；不建立假的音檔。

### 音效 — `assets/sounds/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| SFX001 | [shark_attack_SFX001_wake.mp3](../assets/sounds/shark_attack_SFX001_wake.mp3) | 海浪與風聲循環，航行中作為環境音 | 13.88 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.wake` |
| SFX002 | [shark_attack_SFX002_actions.mp3](../assets/sounds/shark_attack_SFX002_actions.mp3) | 動作音效 8 段，撲咬、閃躲、落水、爆炸、倒數、達標、下潛、加速 | 13.47 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.fx` |
| SFX003 | [shark_attack_SFX003_captain-zh.mp3](../assets/sounds/shark_attack_SFX003_captain-zh.mp3) | 台灣華語男船長 17 句，6 段海域導航與 11 段局內反應 | 35.32 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.captain` |
| SFX004 | [shark_attack_SFX004_engine.mp3](../assets/sounds/shark_attack_SFX004_engine.mp3) | 快艇引擎循環，模擬出航到停船 | 7.22 秒 | 音訊依音量配置；不得削波 · mp3 | `sounds.engine` |

### 視覺特效 — `assets/effects/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|

此活動目前未使用此類素材；新主題有需要時新增正式槽位。

### 3D 物件與貼圖 — `assets/3d/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| 3D001 | [shark_attack_3D001_shark_runtime.glb](../assets/3d/models/shark_attack_3D001_shark_runtime.glb) | 胖鯊 · 8.50m · 18 骨 · 三動作 · V2 games ea3072d | 依原交付規格 | 2K PBR · glb | `models.shark` |
| 3D002 | [shark_attack_3D002_boat_runtime.glb](../assets/3d/models/shark_attack_3D002_boat_runtime.glb) | 雙白條快艇 · 5.00m · 獨立引擎蓋 · V2 games ea3072d | 依原交付規格 | 2K PBR · glb | `models.boat` |
| 3D003 | [shark_attack_3D003_sunshine-bay.glb](../assets/3d/models/shark_attack_3D003_sunshine-bay.glb) | 陽光島立體環港、燈塔、棕櫚、碼頭、石拱及雙瀑布 · 11 組網格 · 344,882 三角面 | 依原交付規格 | 不透明，頂點色與烘焙光照，無 UV 或圖片 · glb | `models.coast` |
| 3D004 | [shark_attack_3D004_shark-visibility.bin](../assets/3d/models/shark_attack_3D004_shark-visibility.bin) | 胖鯊主選單環境遮蔽，依 V2 原始頂點順序從 SRC014 以 160 個方向計算 | 依原交付規格 | 每頂點一個正規化無號位元組 · bin | `sharkLight` |
| 3D005 | [shark_attack_3D005_sunshine-transfer.bin](../assets/3d/models/shark_attack_3D005_sunshine-transfer.bin) | 陽光島網格傳輸版，解碼後與 3D003 完全相同，保留原模型供相容性回退 | 同 3D003 | 位元組差分及 zlib · bin | `packedCoast` |

### 影片 — `assets/videos/`

| 編號 | 檔案 | 用途 | 尺寸／時間 | 透明／格式 | 引用槽位 |
|---|---|---|---|---|---|
| VID001 | [shark_attack_VID001_greeting.mp4](../assets/videos/shark_attack_VID001_greeting.mp4) | 主選單胖鯊揮鰭眨眼、追泡、怒氣前撲與陽光島動態海面，30 fps | 1440×900；240 幀／8000ms 無縫循環 | 不透明 H.264，無音軌 · mp4 | `videos.greeting` |

## 程式生成的動態／3D 物件

以下不是遺漏的模型或影片檔；圖檔控制視覺材質，程式控制幾何與動態。換造型、UV 或骨架時需工程配合。

| 編號 | 程式來源 | 用途 |
|---|---|---|
| GEN001 | [assets/js/free/world.js](../assets/js/free/world.js) | 雙模式共用的即時水面、尾流與三段骨架動畫 |
| GEN002 | [assets/js/free/circuit.js](../assets/js/free/circuit.js) | 30 個海域的環狀航道、地標、天空與氣候過渡 |
| GEN003 | [assets/js/bonus-effects.js](../assets/js/bonus-effects.js) | 獎金事件的救援艇、警示燈、船側水花與爆炸粒子 |
| GEN004 | [assets/css/lobby.css](../assets/css/lobby.css) | 主選單珊瑚旁的上浮氣泡及暫停樣式，由 lobby.js 控制播放 |
| GEN005 | [assets/js/free/landmarks.js](../assets/js/free/landmarks.js) | 30 區航線的建築、船艦、山脈與自然地標，與 islands.js 共用網格製作方式 |
| GEN006 | [assets/js/free/pickups.js](../assets/js/free/pickups.js) | 八種追逐道具、六種航行事件、護盾與拾取碎光 |
| GEN007 | [assets/js/free/blast.js](../assets/js/free/blast.js) | 快艇中彈的水面衝擊波、火焰、煙團、水霧和餘燼 |
| GEN008 | [assets/js/free/climates.js](../assets/js/free/climates.js) | 30 組天色、海水反光和天候混合參數，與 weather.js 共用 |
| GEN009 | [assets/js/menu/live.js](../assets/js/menu/live.js) | 主選單以 3D001、3D003 和 3D004 即時呈現胖鯊、海浪、瀑布、移雲與輪換港灣 |
| GEN010 | [assets/js/free/surface-patterns.js](../assets/js/free/surface-patterns.js) | 開場海面、泡沫和雲層紋理，動態航線另產生十六格地景材質圖 |
| GEN011 | [assets/js/free/choreography.js](../assets/js/free/choreography.js) | 鯊 B 十二種攻勢、撲空、疲累與視線變化，沿用 V2 骨架 |
| GEN012 | [assets/js/free/collectibles.js](../assets/js/free/collectibles.js) | 動態航線補給與遭遇，包含接觸水紋、拾取碎光、護罩和漩渦中心 |
| GEN013 | [assets/js/free/supplies.js](../assets/js/free/supplies.js) | 噴射渦輪、油桶、護盾、磁鐵、慢速沙漏、寶箱、魚餌和左右混亂八組立體物件 |
| GEN014 | [assets/js/free/encounters.js](../assets/js/free/encounters.js) | 飛魚群、鯨魚、漩渦、漂流木、跳浪板與流星的立體造型及分段運動 |

## 製作原稿

原稿與正式交付分離；序列幀／分層檔內部名稱保留，外層套用活動前綴與來源編號，避免破壞關鍵幀對應。字型授權與角色設定說明隨原稿保留。

| 分類 | 原稿包 | 用途 | 檔案數 |
|---|---|---|---|
| 圖片 | [source/images/shark_attack_SRC001_crest.png](../source/images/shark_attack_SRC001_crest.png) | 巨鯊狂襲與 Shark Rush 雙語浪花字標、圓胖笑鯊 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC002_pursuit.png](../source/images/shark_attack_SRC002_pursuit.png) | 海面破浪追逐、開場與桌機橫幅 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC003_ambush.png](../source/images/shark_attack_SRC003_ambush.png) | 深淵巨口水下近景 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC004_storyboard.png](../source/images/shark_attack_SRC004_storyboard.png) | 出航、俯視、躍出與爆炸分鏡 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC005_rescue.png](../source/images/shark_attack_SRC005_rescue.png) | 遊艇救援與橘色快艇 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC006_underwater.png](../source/images/shark_attack_SRC006_underwater.png) | 直式倍率與進度條下方的水下光束、氣泡與礁石 PNG 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC007_cover.html](../source/images/shark_attack_SRC007_cover.html) | CMS 首頁捷徑、V4 活動圖卡與分享封面 版面原稿，使用 SRC001、SRC002 | 1 |
| 圖片 | [source/images/shark_attack_SRC008_crest-en.png](../source/images/shark_attack_SRC008_crest-en.png) | 英文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC009_crest-ko.png](../source/images/shark_attack_SRC009_crest-ko.png) | 韓文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC010_crest-th.png](../source/images/shark_attack_SRC010_crest-th.png) | 泰文笑鯊字標 原稿 | 1 |
| 圖片 | [source/images/shark_attack_SRC011_race-bay.png](../source/images/shark_attack_SRC011_race-bay.png) | 海灣賽道遠景原稿 | 1 |
| 3D 物件與貼圖 | [source/3d/shark_attack_SRC012_bay](../source/3d/shark_attack_SRC012_bay) | 陽光島海灣場景可重建原稿 | 2 |
| 音效 | [source/sounds/shark_attack_SRC013_mix](../source/sounds/shark_attack_SRC013_mix) | 台灣男船長、動作音效與兩段環境循環的 PCM 母帶、剪輯時間和用途 | 6 |
| 影片 | [source/videos/shark_attack_SRC014_greeting](../source/videos/shark_attack_SRC014_greeting) | 以 3D001、3D003 製作主選單待機的骨架、表情、海島、光照、水花、泡泡、影片、首幀與寬景原稿 | 8 |
| 圖片 | [source/images/shark_attack_SRC015_chase-loading.png](../source/images/shark_attack_SRC015_chase-loading.png) | 追逐模式陽光島讀取圖原稿，1024×1536，無字 PNG | 1 |
| 圖片 | [source/images/shark_attack_SRC016_bonus-loading.png](../source/images/shark_attack_SRC016_bonus-loading.png) | 獎金模式夕陽寶藏洞讀取圖原稿，1024×1536，無字 PNG | 1 |
| 圖片 | [source/images/shark_attack_SRC017_crest-ja.png](../source/images/shark_attack_SRC017_crest-ja.png) | 遊戲中心日文笑鯊字標原稿，1774×887，透明 PNG | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC018_sun.png](../source/images/lookbook/shark_attack_SRC018_sun.png) | ENV-01 陽光島，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC019_reef.png](../source/images/lookbook/shark_attack_SRC019_reef.png) | ENV-02 珊瑚礁，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC020_volcano.png](../source/images/lookbook/shark_attack_SRC020_volcano.png) | ENV-03 火山灣，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC021_storm.png](../source/images/lookbook/shark_attack_SRC021_storm.png) | ENV-04 暴風海峽，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC022_stars.png](../source/images/lookbook/shark_attack_SRC022_stars.png) | ENV-05 星夜群島，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC023_ice.png](../source/images/lookbook/shark_attack_SRC023_ice.png) | ENV-06 冰川之門，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC024_whale.png](../source/images/lookbook/shark_attack_SRC024_whale.png) | ENV-07 極光鯨灣，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC025_fjord.png](../source/images/lookbook/shark_attack_SRC025_fjord.png) | ENV-08 松林峽灣，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC026_falls.png](../source/images/lookbook/shark_attack_SRC026_falls.png) | ENV-09 千瀑谷，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC027_shrine.png](../source/images/lookbook/shark_attack_SRC027_shrine.png) | ENV-10 潮汐鳥居，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC028_sakura.png](../source/images/lookbook/shark_attack_SRC028_sakura.png) | ENV-11 櫻花浮塔，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC029_lantern.png](../source/images/lookbook/shark_attack_SRC029_lantern.png) | ENV-12 燈籠水巷，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC030_junk.png](../source/images/lookbook/shark_attack_SRC030_junk.png) | ENV-13 竹帆漁港，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC031_dragon.png](../source/images/lookbook/shark_attack_SRC031_dragon.png) | ENV-14 雙龍石窟，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC032_mills.png](../source/images/lookbook/shark_attack_SRC032_mills.png) | ENV-15 風車海岸，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC033_aegean.png](../source/images/lookbook/shark_attack_SRC033_aegean.png) | ENV-16 藍頂山城，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC034_dunes.png](../source/images/lookbook/shark_attack_SRC034_dunes.png) | ENV-17 金字塔沙海，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC035_mesa.png](../source/images/lookbook/shark_attack_SRC035_mesa.png) | ENV-18 赤岩峽谷，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC036_rail.png](../source/images/lookbook/shark_attack_SRC036_rail.png) | ENV-19 仙人掌鐵橋，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC037_ruins.png](../source/images/lookbook/shark_attack_SRC037_ruins.png) | ENV-20 海神遺跡，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC038_temple.png](../source/images/lookbook/shark_attack_SRC038_temple.png) | ENV-21 雨林神殿，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC039_pirate.png](../source/images/lookbook/shark_attack_SRC039_pirate.png) | ENV-22 黑帆灣，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC040_skull.png](../source/images/lookbook/shark_attack_SRC040_skull.png) | ENV-23 骷髏島，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC041_foundry.png](../source/images/lookbook/shark_attack_SRC041_foundry.png) | ENV-24 蒸汽港，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC042_docks.png](../source/images/lookbook/shark_attack_SRC042_docks.png) | ENV-25 貨櫃港，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC043_city.png](../source/images/lookbook/shark_attack_SRC043_city.png) | ENV-26 霓虹都市，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC044_wheel.png](../source/images/lookbook/shark_attack_SRC044_wheel.png) | ENV-27 星光樂園，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC045_balloon.png](../source/images/lookbook/shark_attack_SRC045_balloon.png) | ENV-28 熱氣球谷，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC046_prism.png](../source/images/lookbook/shark_attack_SRC046_prism.png) | ENV-29 水晶瀑布，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC047_regatta.png](../source/images/lookbook/shark_attack_SRC047_regatta.png) | ENV-30 彩虹帆船節，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC048_item-turbo.png](../source/images/lookbook/shark_attack_SRC048_item-turbo.png) | PROP-01 噴射渦輪，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC049_item-fuel.png](../source/images/lookbook/shark_attack_SRC049_item-fuel.png) | PROP-02 燃油桶，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC050_item-shield.png](../source/images/lookbook/shark_attack_SRC050_item-shield.png) | PROP-03 護盾，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC051_item-magnet.png](../source/images/lookbook/shark_attack_SRC051_item-magnet.png) | PROP-04 磁鐵，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC052_item-clock.png](../source/images/lookbook/shark_attack_SRC052_item-clock.png) | PROP-05 慢速沙漏，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC053_item-treasure.png](../source/images/lookbook/shark_attack_SRC053_item-treasure.png) | PROP-06 寶箱，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC054_item-bait.png](../source/images/lookbook/shark_attack_SRC054_item-bait.png) | PROP-07 魚餌，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC055_item-reverse.png](../source/images/lookbook/shark_attack_SRC055_item-reverse.png) | PROP-08 左右混亂，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC056_move-side.png](../source/images/lookbook/shark_attack_SRC056_move-side.png) | MOVE-01 側翼撲咬，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC057_move-front.png](../source/images/lookbook/shark_attack_SRC057_move-front.png) | MOVE-02 正面突襲，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC058_move-dive.png](../source/images/lookbook/shark_attack_SRC058_move-dive.png) | MOVE-03 潛水突襲，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC059_move-wave.png](../source/images/lookbook/shark_attack_SRC059_move-wave.png) | MOVE-04 巨浪衝擊，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC060_move-fake.png](../source/images/lookbook/shark_attack_SRC060_move-fake.png) | MOVE-05 假動作，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC061_move-breach.png](../source/images/lookbook/shark_attack_SRC061_move-breach.png) | MOVE-06 飛身重咬，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC062_move-tail.png](../source/images/lookbook/shark_attack_SRC062_move-tail.png) | MOVE-07 甩尾橫掃，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC063_move-double.png](../source/images/lookbook/shark_attack_SRC063_move-double.png) | MOVE-08 狂暴連咬，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC064_move-spiral.png](../source/images/lookbook/shark_attack_SRC064_move-spiral.png) | MOVE-09 螺旋鑽擊，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC065_move-jaw.png](../source/images/lookbook/shark_attack_SRC065_move-jaw.png) | MOVE-10 深淵巨口，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC066_move-cross.png](../source/images/lookbook/shark_attack_SRC066_move-cross.png) | MOVE-11 交叉追擊，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC067_move-ram.png](../source/images/lookbook/shark_attack_SRC067_move-ram.png) | MOVE-12 鐵頭衝撞，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC068_boost.png](../source/images/lookbook/shark_attack_SRC068_boost.png) | FX-01 加速・放射速度線，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC069_boat-turn.png](../source/images/lookbook/shark_attack_SRC069_boat-turn.png) | FX-02 快艇・左右壓彎，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC070_expressions.png](../source/images/lookbook/shark_attack_SRC070_expressions.png) | FX-03 鯊 B・追游與撲空，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC071_event-shoal.png](../source/images/lookbook/shark_attack_SRC071_event-shoal.png) | EVT-01 飛魚群，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC072_event-pod.png](../source/images/lookbook/shark_attack_SRC072_event-pod.png) | EVT-02 鯨魚躍水，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC073_event-maelstrom.png](../source/images/lookbook/shark_attack_SRC073_event-maelstrom.png) | EVT-03 漩渦，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC074_event-wreck.png](../source/images/lookbook/shark_attack_SRC074_event-wreck.png) | EVT-04 漂流木，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC075_event-jet.png](../source/images/lookbook/shark_attack_SRC075_event-jet.png) | EVT-05 跳浪板，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC076_event-meteor.png](../source/images/lookbook/shark_attack_SRC076_event-meteor.png) | EVT-06 流星雨，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC077_menu-run.png](../source/images/lookbook/shark_attack_SRC077_menu-run.png) | FX-04 主選單・環島追逐，1592×580，V2 取景 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC078_landfall.png](../source/images/lookbook/shark_attack_SRC078_landfall.png) | FX-05 地區登場・航海名牌，1672×941，美術預覽 PNG 原稿 | 1 |
| 圖片 | [source/images/lookbook/shark_attack_SRC079_fin-only.png](../source/images/lookbook/shark_attack_SRC079_fin-only.png) | FX-06 獎金模式・背鰭待機，1672×941，美術預覽 PNG 原稿 | 1 |

## 製作／替換驗收

1. 依本表逐項製作，三語主標不可漏交；同槽位換圖保持檔名、尺寸、透明與定位。
2. 可編輯原稿放 `source/<分類>/`；網頁檔放 `assets/<分類>/`，不可把原稿加入首屏。
3. 圖片維持透明邊緣與主題材質；動畫維持畫布、循環時間、腳底基準與安全邊界；音樂可循環、音效依事件觸發。
4. 共用按鈕與借用的獎項圖示／音效見下表，不複製成另一份。新主題可改 config 槽位為自己的素材。
5. 執行 `python3 scripts/event-assets.py check`、交付檢查及實際手機／桌機流程驗證；更新 JS／CSS 版本碼後發布。

## 跨活動／共用引用

| 槽位 | 所屬素材 |
|---|---|
