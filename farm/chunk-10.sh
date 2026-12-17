#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-10 part 1/2 s09 33.166667-61.25 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s09.js out/chunk-10-p1.mp4 --from 33.166667 --to 61.25
echo "=== chunk-10 part 2/2 s10 0.0-24.433333 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s10.js out/chunk-10-p2.mp4 --from 0.0 --to 24.433333
cat > out/chunk-10.list.txt << 'EOF'
file 'chunk-10-p1.mp4'
file 'chunk-10-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-10.list.txt -c copy out/chunk-10.mp4
echo "DONE chunk-10 -> out/chunk-10.mp4"
