# 喵來神掌 SRC033｜三場環境

遊戲入口與測試位於 claude/meow-palm-architecture。本目錄在兩個工作分支保持一致，保留 SRC031 場景及 SRC032 戰鬥演出。試接和驗收見[第 26 次盤點](../../../docs/WORLD_33.md)。

- world.js 配合素材載入，掛上森林地表、溪石、瀑布、風場及圓形場印。court.js 處理練武場布面、沙袋懸掛、地墊和街場的金屬、溼地、天際線。
- living.js 批次建立岸石、草叢、風中落葉、球場飛鳥與練武場浮塵。水流按落點與岸線計算，水底河石受兩層法線擾動。飛沫以重力加速度和各自的飛行週期計算拋物線。
- flora.js 讀取 flora.bin，variants.js 記錄網格的位移、頂點數與索引數。四種植物共九種原型，沿用原模型 UV 與法線。按方向分區裁切，風場以根部世界座標取樣。縮減動態或暫停時，時間由遊戲統一停止。
- 三張 780 × 1688 WebP 是本版引擎渲染的載入圖。review 僅供審查，遊戲不載入。

## 素材來源與重建

下列原始模型和貼圖來自 [Poly Haven](https://polyhaven.com/license)，授權 CC0 1.0。未使用《波特》的角色、場景檔、貼圖或音檔。對照的是遊戲運行畫面、花園風場和水流的製作方法。

- 植栽採用 [Gazania](https://polyhaven.com/a/flower_gazania)、[Periwinkle](https://polyhaven.com/a/periwinkle_plant)、[Fern 02](https://polyhaven.com/a/fern_02) 和 [Grass Medium 02](https://polyhaven.com/a/grass_medium_02)。
- 森林採用 [Forest Ground 04](https://polyhaven.com/a/forest_ground_04)、[Mossy Rock](https://polyhaven.com/a/mossy_rock)、[River Small Rocks](https://polyhaven.com/a/river_small_rocks)。
- 場館與街場採用 [Wool Boucle](https://polyhaven.com/a/wool_boucle)、[Weathered Planks](https://polyhaven.com/a/weathered_planks)、[Concrete Floor 02](https://polyhaven.com/a/concrete_floor_02)、[Rusty Metal 03](https://polyhaven.com/a/rusty_metal_03)。

交付含可直接載入的本地資產。若要重製，進入本目錄，執行 `sh pack.sh` 和 `python3 foliage.py`。需要 curl、ImageMagick 和 NumPy。上游檔案日後可能改版，可用 `sha256sum -c SHA256SUMS` 比對本次歸檔。六張混合紋理使用 RG 儲存切線法線、B 儲存亮度，獨立河床彩色及法線紋理另存。
