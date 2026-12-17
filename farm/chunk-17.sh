#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-17 part 1/2 s17 17.066667-55.0 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s17.js out/chunk-17-p1.mp4 --from 17.066667 --to 55.0
echo "=== chunk-17 part 2/2 s18 0.0-14.6 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s18.js out/chunk-17-p2.mp4 --from 0.0 --to 14.6
cat > out/chunk-17.list.txt << 'EOF'
file 'chunk-17-p1.mp4'
file 'chunk-17-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-17.list.txt -c copy out/chunk-17.mp4
echo "DONE chunk-17 -> out/chunk-17.mp4"
