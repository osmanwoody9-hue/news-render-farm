#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-04 part 1/2 s03 15.233333-50.18 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s03.js out/chunk-04-p1.mp4 --from 15.233333 --to 50.18
echo "=== chunk-04 part 2/2 s04 0.0-17.6 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s04.js out/chunk-04-p2.mp4 --from 0.0 --to 17.6
cat > out/chunk-04.list.txt << 'EOF'
file 'chunk-04-p1.mp4'
file 'chunk-04-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-04.list.txt -c copy out/chunk-04.mp4
echo "DONE chunk-04 -> out/chunk-04.mp4"
