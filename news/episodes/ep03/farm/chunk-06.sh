#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-06 part 1/2 s05 8.666667-50.02 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s05.js out/chunk-06-p1.mp4 --from 8.666667 --to 50.02
echo "=== chunk-06 part 2/2 s06 0.0-11.2 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s06.js out/chunk-06-p2.mp4 --from 0.0 --to 11.2
cat > out/chunk-06.list.txt << 'EOF'
file 'chunk-06-p1.mp4'
file 'chunk-06-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-06.list.txt -c copy out/chunk-06.mp4
echo "DONE chunk-06 -> out/chunk-06.mp4"
