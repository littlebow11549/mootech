# SRC064｜連擊豁免獨立護盾圖示
使用者 14:08 要簡潔版，14:12「好吧 這樣也可以」先採用，14:12:59 明確指出先扣左邊。基準架構 3dc1705/d58e24e。原 `item-auto` 3D 與玩法解說不重畫。獨立護盾（深藍、青綠貓掌、單一細金屬邊），只用於階段條下方連擊豁免三格。
- `exports/combo-guard.png` / WebP：256×256 RGBA 真透明無字，自動縮放至現行 11.4cqw（390px 約44px）。不另做新的掉落道具。
- `combo-guard-concept.png` 原始核定圖、`cut.py` 重建分件、`audit.json` 尺寸/透明/可見像素與 SHA256；`review` 原對新在隔離 390px 階段條及 44px 轉灰狀態的視覺比較，不是正式遊戲畫面。
- Claude 接入：新增獨立 slot `combo-guard`，取代 guards 三格的 `n.dataset.art = 'item-auto'`；保留 item-auto 本身. 用原本 `is-on`／`is-spent` 與原觸發、數值，不重做道具。
- **使用左起扣除**：由左至右填亮；失誤消耗時從最左仍亮的一格先轉灰（滿三格 -> 灰亮亮 -> 灰灰亮）。新取得補最左空格，不把餘下圖示位置移動。新局歸零。既有 `round.guards`/ `round.saved` 仍為唯一真實計數；附 `guard-display.mjs` 顯示投影 helper 及 12 項測試。接入時每新 round 先 reset，guardsView 用 sync 回傳的三格布林值切類；既有 savedShown 提示、音效保持。這只是獨立已測 source helper，未覆寫 runtime。
- 本批只提交 source 與交接，請架構接入及實際遊戲／手機驗證；不推 main。
