#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-09 part 1/2 s08 33.066667-52.48 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s08.js out/chunk-09-p1.mp4 --from 33.066667 --to 52.48
echo "=== chunk-09 part 2/2 s09 0.0-33.166667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s09.js out/chunk-09-p2.mp4 --from 0.0 --to 33.166667
cat > out/chunk-09.list.txt << 'EOF'
file 'chunk-09-p1.mp4'
file 'chunk-09-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-09.list.txt -c copy out/chunk-09.mp4
echo "DONE chunk-09 -> out/chunk-09.mp4"
