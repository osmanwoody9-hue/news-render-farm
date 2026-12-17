#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-11 part 1/3 s10 24.433333-24.62 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s10.js out/chunk-11-p1.mp4 --from 24.433333 --to 24.62
echo "=== chunk-11 part 2/3 s11 0.0-33.54 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s11.js out/chunk-11-p2.mp4 --from 0.0 --to 33.54
echo "=== chunk-11 part 3/3 s12 0.0-18.833333 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s12.js out/chunk-11-p3.mp4 --from 0.0 --to 18.833333
cat > out/chunk-11.list.txt << 'EOF'
file 'chunk-11-p1.mp4'
file 'chunk-11-p2.mp4'
file 'chunk-11-p3.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-11.list.txt -c copy out/chunk-11.mp4
echo "DONE chunk-11 -> out/chunk-11.mp4"
