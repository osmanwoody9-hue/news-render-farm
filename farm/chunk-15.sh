#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-15 part 1/3 s14 12.166667-14.02 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s14.js out/chunk-15-p1.mp4 --from 12.166667 --to 14.02
echo "=== chunk-15 part 2/3 s15 0.0-35.32 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s15.js out/chunk-15-p2.mp4 --from 0.0 --to 35.32
echo "=== chunk-15 part 3/3 s16 0.0-15.366667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s16.js out/chunk-15-p3.mp4 --from 0.0 --to 15.366667
cat > out/chunk-15.list.txt << 'EOF'
file 'chunk-15-p1.mp4'
file 'chunk-15-p2.mp4'
file 'chunk-15-p3.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-15.list.txt -c copy out/chunk-15.mp4
echo "DONE chunk-15 -> out/chunk-15.mp4"
