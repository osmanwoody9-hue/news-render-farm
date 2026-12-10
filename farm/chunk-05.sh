#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-05 part 1/2 s06 26.733333-35.2 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s06.js out/chunk-05-p1.mp4 --from 26.733333 --to 35.2
echo "=== chunk-05 part 2/2 s07 0.0-75.8 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s07.js out/chunk-05-p2.mp4 --from 0.0 --to 75.8
cat > out/chunk-05.list.txt << 'EOF'
file 'chunk-05-p1.mp4'
file 'chunk-05-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-05.list.txt -c copy out/chunk-05.mp4
echo "DONE chunk-05 -> out/chunk-05.mp4"
