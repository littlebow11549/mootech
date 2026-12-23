# SRC031 材質圖

六組原始材質取自 [Poly Haven](https://polyhaven.com/license)，CC0 1.0。使用 1K JPG diffuse 及 OpenGL normal，保留各資產的原始名稱。

- [rubberized_track](https://polyhaven.com/a/rubberized_track) 練武場地墊
- [leather_white](https://polyhaven.com/a/leather_white) 沙袋與皮墊
- [red_brick_03](https://polyhaven.com/a/red_brick_03) 場館、街區磚牆
- [asphalt_02](https://polyhaven.com/a/asphalt_02) 街球場瀝青
- [forest_leaves_03](https://polyhaven.com/a/forest_leaves_03) 林下落葉
- [bark_brown_01](https://polyhaven.com/a/bark_brown_01) 樹幹與倒木

每組打包成 1024×1024 RGB 資料貼圖，RG 存切線法線的 XY，B 存局部明暗。maps.js 沿用遊戲色票，在片段著色器用這些通道計算明暗、斜向光和視角高光。以世界座標取樣，mipmap、4 倍異向過濾。保留原 GLB 基礎材質，檢查請用試玩包。單獨開 GLB 看不到這一層。

重製方式（k 為上列材質名稱，ImageMagick 6）

```bash
base="https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/$k/${k}"
curl -fLsS "${base}_diff_1k.jpg" -o diff.jpg
curl -fLsS "${base}_nor_gl_1k.jpg" -o normal.jpg
convert normal.jpg -channel RG -separate +channel \
  \( diff.jpg -colorspace Gray -contrast-stretch 1%x1% \) \
  -set colorspace sRGB -combine -sampling-factor 4:4:4 -quality 89 "$k.jpg"
```
