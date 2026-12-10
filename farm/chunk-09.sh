#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-09 part 1/4 s11 76.533333-113.5 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s11.js out/chunk-09-p1.mp4 --from 76.533333 --to 113.5
echo "=== chunk-09 part 2/4 s12 0.0-24.0 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s12.js out/chunk-09-p2.mp4 --from 0.0 --to 24.0
echo "=== chunk-09 part 3/4 s13 0.0-21.5 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s13.js out/chunk-09-p3.mp4 --from 0.0 --to 21.5
echo "=== chunk-09 part 4/4 s14 0.0-1.833333 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s14.js out/chunk-09-p4.mp4 --from 0.0 --to 1.833333
cat > out/chunk-09.list.txt << 'EOF'
file 'chunk-09-p1.mp4'
file 'chunk-09-p2.mp4'
file 'chunk-09-p3.mp4'
file 'chunk-09-p4.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-09.list.txt -c copy out/chunk-09.mp4
echo "DONE chunk-09 -> out/chunk-09.mp4"
