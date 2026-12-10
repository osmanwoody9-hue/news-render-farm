#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-04 part 1/3 s04 31.933333-51.4 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s04.js out/chunk-04-p1.mp4 --from 31.933333 --to 51.4
echo "=== chunk-04 part 2/3 s05 0.0-38.1 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s05.js out/chunk-04-p2.mp4 --from 0.0 --to 38.1
echo "=== chunk-04 part 3/3 s06 0.0-26.733333 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s06.js out/chunk-04-p3.mp4 --from 0.0 --to 26.733333
cat > out/chunk-04.list.txt << 'EOF'
file 'chunk-04-p1.mp4'
file 'chunk-04-p2.mp4'
file 'chunk-04-p3.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-04.list.txt -c copy out/chunk-04.mp4
echo "DONE chunk-04 -> out/chunk-04.mp4"
