#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-10 part 1/2 s14 1.833333-77.8 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s14.js out/chunk-10-p1.mp4 --from 1.833333 --to 77.8
echo "=== chunk-10 part 2/2 s15 0.0-8.3 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s15.js out/chunk-10-p2.mp4 --from 0.0 --to 8.3
cat > out/chunk-10.list.txt << 'EOF'
file 'chunk-10-p1.mp4'
file 'chunk-10-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-10.list.txt -c copy out/chunk-10.mp4
echo "DONE chunk-10 -> out/chunk-10.mp4"
