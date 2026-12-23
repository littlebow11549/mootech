#!/usr/bin/env bash
# Collects the event games and the shop page they link to into $1, under the paths they have in this repository.
# Only what a player's browser loads is copied: no source art, no notes, none of the other projects.
set -euo pipefail
out=${1:?output folder}; cd "$(dirname "$0")/../.."
[ ! -e "$out" ] || { echo "$out already exists"; exit 1; }
mkdir -p "$out/cms_system/event" "$out/cms_system/v2"
for g in $(cd cms_system/event && ls -d 2026* shared); do
  tar -C cms_system/event --exclude="$g/source" --exclude="$g/docs" --exclude="*.md" -cf - "$g" | tar -C "$out/cms_system/event" -xf -
done
cp -r cms_system/v2/site "$out/cms_system/v2/site"
# Share links and previews name the site they are served from.
grep -rlZ --include='*.html' --include='*.js' --include='*.json' 'mootech-asia.github.io/cms_system/event' "$out/cms_system/event" \
  | xargs -0 -r sed -i 's#mootech-asia\.github\.io/cms_system/event#littlebow11549.github.io/mootech/cms_system/event#g'
# Every page above the games leads back to the Game Center.
for d in . cms_system cms_system/event; do
  echo '<!doctype html><meta charset="utf-8"><title>Game Center</title><meta http-equiv="refresh" content="0;url=https://littlebow11549.github.io/games/"><a href="https://littlebow11549.github.io/games/">Game Center</a>' > "$out/$d/index.html"
done
touch "$out/.nojekyll"
du -sh "$out"
