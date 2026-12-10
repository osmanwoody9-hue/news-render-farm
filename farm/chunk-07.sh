#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-07 part 1/2 s09 35.666667-85.8 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s09.js out/chunk-07-p1.mp4 --from 35.666667 --to 85.8
echo "=== chunk-07 part 2/2 s10 0.0-34.166667 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s10.js out/chunk-07-p2.mp4 --from 0.0 --to 34.166667
cat > out/chunk-07.list.txt << 'EOF'
file 'chunk-07-p1.mp4'
file 'chunk-07-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-07.list.txt -c copy out/chunk-07.mp4
echo "DONE chunk-07 -> out/chunk-07.mp4"
