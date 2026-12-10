#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-03 part 1/2 s03 26.466667-78.8 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s03.js out/chunk-03-p1.mp4 --from 26.466667 --to 78.8
echo "=== chunk-03 part 2/2 s04 0.0-31.933333 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s04.js out/chunk-03-p2.mp4 --from 0.0 --to 31.933333
cat > out/chunk-03.list.txt << 'EOF'
file 'chunk-03-p1.mp4'
file 'chunk-03-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-03.list.txt -c copy out/chunk-03.mp4
echo "DONE chunk-03 -> out/chunk-03.mp4"
