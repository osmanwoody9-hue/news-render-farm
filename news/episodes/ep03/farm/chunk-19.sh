#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-19 part 1/1 s19 33.633333-86.2 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s19.js out/chunk-19.mp4 --from 33.633333 --to 86.2
echo "DONE chunk-19 -> out/chunk-19.mp4"
