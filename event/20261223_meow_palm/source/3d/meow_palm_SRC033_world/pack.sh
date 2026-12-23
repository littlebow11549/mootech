#!/bin/sh
# CC0 source maps. R/G = tangent-space normal, B = sRGB luminance.
set -eu
cd "$(dirname "$0")"
mkdir -p maps
work=$(mktemp -d ./cc0.XXXXXXXX)
trap 'rm -rf "$work"' EXIT
for name in mossy_rock forest_ground_04 concrete_floor_02 weathered_planks wool_boucle rusty_metal_03; do
  for part in nor_gl diff; do
    file="${name}_${part}"
    if [ -n "${MAP_INPUT:-}" ]; then cp "$MAP_INPUT/$file.jpg" "$work/$part.jpg"
    else curl -fsSL "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/$name/${file}_1k.jpg" -o "$work/$part.jpg"; fi
  done
  convert "$work/nor_gl.jpg" -channel R -separate "$work/r.png"
  convert "$work/nor_gl.jpg" -channel G -separate "$work/g.png"
  convert "$work/diff.jpg" -colorspace Gray "$work/b.png"
  convert "$work/r.png" "$work/g.png" "$work/b.png" -combine -set colorspace sRGB -sampling-factor 4:4:4 -quality 92 "maps/$name.jpg"
  identify -format '%f %wx%h %[colorspace] %[fx:mean.r] %[fx:mean.g] %[fx:mean.b]\n' "maps/$name.jpg"
done
