#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-08 part 1/2 s07 10.866667-30.36 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s07.js out/chunk-08-p1.mp4 --from 10.866667 --to 30.36
echo "=== chunk-08 part 2/2 s08 0.0-33.066667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s08.js out/chunk-08-p2.mp4 --from 0.0 --to 33.066667
cat > out/chunk-08.list.txt << 'EOF'
file 'chunk-08-p1.mp4'
file 'chunk-08-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-08.list.txt -c copy out/chunk-08.mp4
echo "DONE chunk-08 -> out/chunk-08.mp4"
