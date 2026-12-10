#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-01 part 1/2 s01 0.0-66.6 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s01.js out/chunk-01-p1.mp4 --from 0.0 --to 66.6
echo "=== chunk-01 part 2/2 s02 0.0-17.666667 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s02.js out/chunk-01-p2.mp4 --from 0.0 --to 17.666667
cat > out/chunk-01.list.txt << 'EOF'
file 'chunk-01-p1.mp4'
file 'chunk-01-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-01.list.txt -c copy out/chunk-01.mp4
echo "DONE chunk-01 -> out/chunk-01.mp4"
