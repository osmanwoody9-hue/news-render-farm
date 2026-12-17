#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-12 part 1/1 s12 18.833333-71.4 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s12.js out/chunk-12.mp4 --from 18.833333 --to 71.4
echo "DONE chunk-12 -> out/chunk-12.mp4"
