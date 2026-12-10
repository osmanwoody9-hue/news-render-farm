#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-08 part 1/2 s10 34.166667-41.9 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s10.js out/chunk-08-p1.mp4 --from 34.166667 --to 41.9
echo "=== chunk-08 part 2/2 s11 0.0-76.533333 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s11.js out/chunk-08-p2.mp4 --from 0.0 --to 76.533333
cat > out/chunk-08.list.txt << 'EOF'
file 'chunk-08-p1.mp4'
file 'chunk-08-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-08.list.txt -c copy out/chunk-08.mp4
echo "DONE chunk-08 -> out/chunk-08.mp4"
