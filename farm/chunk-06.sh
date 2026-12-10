#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-06 part 1/3 s07 75.8-95.8 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s07.js out/chunk-06-p1.mp4 --from 75.8 --to 95.8
echo "=== chunk-06 part 2/3 s08 0.0-28.6 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s08.js out/chunk-06-p2.mp4 --from 0.0 --to 28.6
echo "=== chunk-06 part 3/3 s09 0.0-35.666667 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s09.js out/chunk-06-p3.mp4 --from 0.0 --to 35.666667
cat > out/chunk-06.list.txt << 'EOF'
file 'chunk-06-p1.mp4'
file 'chunk-06-p2.mp4'
file 'chunk-06-p3.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-06.list.txt -c copy out/chunk-06.mp4
echo "DONE chunk-06 -> out/chunk-06.mp4"
