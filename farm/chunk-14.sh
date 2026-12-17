#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-14 part 1/2 s13 27.866667-68.26 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s13.js out/chunk-14-p1.mp4 --from 27.866667 --to 68.26
echo "=== chunk-14 part 2/2 s14 0.0-12.166667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s14.js out/chunk-14-p2.mp4 --from 0.0 --to 12.166667
cat > out/chunk-14.list.txt << 'EOF'
file 'chunk-14-p1.mp4'
file 'chunk-14-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-14.list.txt -c copy out/chunk-14.mp4
echo "DONE chunk-14 -> out/chunk-14.mp4"
