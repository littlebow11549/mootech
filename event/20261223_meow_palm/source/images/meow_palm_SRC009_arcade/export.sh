#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
a=../meow_palm_SRC002_arcade/Arcade/art
mkdir -p webp cards
part(){
  convert "$1.png" -crop "$2" +repage -resize "$3!" -gravity center -background none -extent "$4" -strip -quality 94 "webp/$5.webp"
}
part Hardware 1254x382+0+0 780x286 780x286 marquee
part Hardware 1226x398+15+395 594x220 600x224 coin-slot
part Hardware 485x454+0+800 336x318 344x344 start
part Hardware 419x417+490+814 150x150 152x152 coin
part Hardware 318x450+914+803 86x124 88x128 arrow-l
convert Hardware.png -crop 318x450+914+803 +repage -resize 86x124! -gravity center -background none -extent 88x128 -flop -quality 94 webp/arrow-r.webp
part Details 738x359+21+38 780x476 780x476 deck
part Details 692x358+800+34 692x498 692x498 stage-frame
part Details 465x546+170+435 190x224 232x232 prize-empty
part Details 524x524+884+443 152x152 152x152 skill-beam
part "$a/Rewards" 627x627+0+0 228x228 232x232 badge-bronze
part "$a/Rewards" 627x627+627+0 228x228 232x232 badge-silver
part "$a/Rewards" 627x627+0+627 228x228 232x232 badge-gold
part "$a/Rewards" 627x627+627+627 228x228 232x232 prize-closed
for pair in street:0 gym:512 forest:1024;do
 convert "$a/Arenas.png" -crop "1024x512+0+${pair#*:}" +repage -gravity center -resize '680x440^' -extent 680x440 -strip -quality 94 "cards/${pair%:*}.webp"
done
# Circular viewport for the three reusable dials on the opaque source atlas.
dial(){
 convert "$a/Dials.png" -crop "627x627+$1+$2" +repage \( -size 627x627 xc:black -fill white -draw 'circle 313,313 610,313' \) -alpha off -compose copyopacity -composite -resize "$3x$3" -quality 96 "webp/$4.webp"
}
dial 0 0 92 portrait
dial 627 0 152 skill-wave
dial 627 627 152 skill-flurry
mkdir -p sound
convert Sound.png -crop 887x887+0+0 +repage -resize 144x144 -quality 96 sound/on.webp
convert Sound.png -crop 887x887+887+0 +repage -resize 144x144 -quality 96 sound/off.webp
