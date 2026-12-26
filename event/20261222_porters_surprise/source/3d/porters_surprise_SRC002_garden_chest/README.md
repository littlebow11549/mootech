# 庭園寶箱

Blender 程式建模（未用付費生成），藍漆木箱、金框、狗掌徽章、紫藤，與庭園收藏簿同一套配色。

- 開蓋 16 格：`python chest.py <輸出資料夾> frames 512 40 0 16 16`
- 金幣與寶石：`python chest.py <輸出資料夾> items 200 32`
- 單張試看：`python chest.py <檔名.png> still=<0 關～1 開> 420 24`

需要 `pip install bpy`。出圖後拼成 4×4（每格 448）與 5×1（每格 160）的 WebP，放在 `assets/images/ui/`。
