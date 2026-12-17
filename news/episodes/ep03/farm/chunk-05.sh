#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-05 part 1/2 s04 17.6-61.5 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s04.js out/chunk-05-p1.mp4 --from 17.6 --to 61.5
echo "=== chunk-05 part 2/2 s05 0.0-8.666667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s05.js out/chunk-05-p2.mp4 --from 0.0 --to 8.666667
cat > out/chunk-05.list.txt << 'EOF'
file 'chunk-05-p1.mp4'
file 'chunk-05-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-05.list.txt -c copy out/chunk-05.mp4
echo "DONE chunk-05 -> out/chunk-05.mp4"
