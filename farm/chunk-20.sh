#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-20 part 1/2 s19 86.2-87.49 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s19.js out/chunk-20-p1.mp4 --from 86.2 --to 87.49
echo "=== chunk-20 part 2/2 s20 0.0-51.272 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s20.js out/chunk-20-p2.mp4 --from 0.0 --to 51.272
cat > out/chunk-20.list.txt << 'EOF'
file 'chunk-20-p1.mp4'
file 'chunk-20-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-20.list.txt -c copy out/chunk-20.mp4
echo "DONE chunk-20 -> out/chunk-20.mp4"
