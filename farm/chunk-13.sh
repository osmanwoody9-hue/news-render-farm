#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-13 part 1/2 s12 71.4-96.1 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s12.js out/chunk-13-p1.mp4 --from 71.4 --to 96.1
echo "=== chunk-13 part 2/2 s13 0.0-27.866667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s13.js out/chunk-13-p2.mp4 --from 0.0 --to 27.866667
cat > out/chunk-13.list.txt << 'EOF'
file 'chunk-13-p1.mp4'
file 'chunk-13-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-13.list.txt -c copy out/chunk-13.mp4
echo "DONE chunk-13 -> out/chunk-13.mp4"
