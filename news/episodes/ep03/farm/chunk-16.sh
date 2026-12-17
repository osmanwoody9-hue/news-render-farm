#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-16 part 1/2 s16 15.366667-50.86 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s16.js out/chunk-16-p1.mp4 --from 15.366667 --to 50.86
echo "=== chunk-16 part 2/2 s17 0.0-17.066667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s17.js out/chunk-16-p2.mp4 --from 0.0 --to 17.066667
cat > out/chunk-16.list.txt << 'EOF'
file 'chunk-16-p1.mp4'
file 'chunk-16-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-16.list.txt -c copy out/chunk-16.mp4
echo "DONE chunk-16 -> out/chunk-16.mp4"
