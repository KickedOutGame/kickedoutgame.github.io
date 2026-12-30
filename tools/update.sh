#!/usr/bin/env bash
# Copies the game from its working repo and points its own links at this address.
set -euo pipefail
from="$1"; here="$(cd "$(dirname "$0")/.." && pwd)"
test -s "$from/index.html" && test -s "$from/texts.js"
for d in brand art; do rm -rf "$here/$d"; cp -r "$from/$d" "$here/$d"; done
rm -f "$here"/*.js
cp "$from"/index.html "$from"/*.js "$here"/
sed -i 's#https://65n9skhhd8-collab.github.io/butterclaw/#https://butterclawgame.github.io/#g' "$here/index.html"
