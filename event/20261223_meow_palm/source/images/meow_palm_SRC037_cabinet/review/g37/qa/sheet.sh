#!/bin/bash
cd "$(dirname "$0")/$1"
for i in 360 390 1440; do
 for lang in zh en ko th; do
  convert "$i-$lang-home.png" -gravity South -crop 470x325+0+0 +repage "$i-$lang-bottom.png"
 done
 montage "$i-"{zh,en,ko,th}-bottom.png -tile 2x2 -geometry '+2+2' -background '#112' "$i-bottom.jpg"
done
