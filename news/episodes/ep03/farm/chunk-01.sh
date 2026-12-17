#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-01 part 1/1 s01 0.0-52.566667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s01.js out/chunk-01.mp4 --from 0.0 --to 52.566667
echo "DONE chunk-01 -> out/chunk-01.mp4"
