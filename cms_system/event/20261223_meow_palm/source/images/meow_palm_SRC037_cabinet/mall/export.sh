#!/bin/sh
set -eu
cd "$(dirname "$0")"
convert cover.png -resize 1280x832^ -gravity center -extent 1280x832 -quality 93 cover.webp
for i in 'single 768x512+0+0' 'ten 768x480+768+0' 'value 768x512+0+512' 'vip 768x544+768+480'; do
  set -- $i
  convert products.png -crop "$2" +repage -resize '768x512!' -quality 94 "$1.webp"
done
