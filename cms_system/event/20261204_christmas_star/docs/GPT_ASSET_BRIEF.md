# Christmas Star 美術製作鎖定

以 `DESIGN_TASKS.md`、`SPEC_LOCK.json` 與使用者認可的設定圖為準。

## STYLE LOCK

Adult Korean K-pop female idol, approximately three heads tall, chibi-realistic 3D in the same family as Moo Rabbit. Rounded silhouette, expressive adult identity, groomed chestnut hair, crimson velvet, warm ivory faux fur, champagne gold embroidery. Consistent front-upper-left lighting, physically detailed fabrics and grounded perspective holiday concert stage. Exactly three tree tiers; gifts attached to branches; LED ribbons on separate controllable layers. Fixed character camera, scale and feet anchor. No long-legged realistic fashion-model proportions.

## 交付分層

1. 場景不含角色、禮物獎項與 UI；樹體獨立，恰好三層；禮物以資料配置掛點。LED 亮帶與光暈獨立，不能只有背景內畫死的燈。
2. 角色先製作獨立透明基準幀與一段 24 幀代表動作，確認自然、連續、無尺度漂移後再擴充；完整設定圖不能當作動畫。
3. 主標三語各製作 690×240 真透明；日期、按鈕、結果名稱、編號與次數不烘焙進圖片。
4. 特殊樹體與結果面板屬新增輪廓／互動，不使用原轉盤圓框硬裁或拉伸。沿用槽位嚴格依原尺寸、透明、錨點輸出；新增槽位先登錄。
5. 每段角色動作6個原生512px關鍵姿勢，以現役全身DIS光流製成24樣本／12fps／2秒，共用首尾。採1024×1536高細節角色的同源頭部／鞋靴紋理；上身使用完整關鍵姿勢，色彩及alpha同位變形；PNG600×750為權威。不可將未對位的兩張姿勢直接交叉淡化。

## 輸出檢查

檢查真 alpha、固定畫布與腳底、至少 8px 四邊留白、同一角色與服裝材質；用實際 H5 尺寸看材質與五官，再以實速看循環及切換。先驗代表段，不批量複製尚未驗證的動作。這份 brief 不代表任何槽位已交付。
