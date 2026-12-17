#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-18 part 1/2 s18 14.6-33.52 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s18.js out/chunk-18-p1.mp4 --from 14.6 --to 33.52
echo "=== chunk-18 part 2/2 s19 0.0-33.633333 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s19.js out/chunk-18-p2.mp4 --from 0.0 --to 33.633333
cat > out/chunk-18.list.txt << 'EOF'
file 'chunk-18-p1.mp4'
file 'chunk-18-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-18.list.txt -c copy out/chunk-18.mp4
echo "DONE chunk-18 -> out/chunk-18.mp4"
