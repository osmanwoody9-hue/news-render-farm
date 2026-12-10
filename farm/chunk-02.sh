#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-02 part 1/2 s02 17.666667-75.5 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s02.js out/chunk-02-p1.mp4 --from 17.666667 --to 75.5
echo "=== chunk-02 part 2/2 s03 0.0-26.466667 ==="
node news/engine/render.cjs news/episodes/ep01/scenes/s03.js out/chunk-02-p2.mp4 --from 0.0 --to 26.466667
cat > out/chunk-02.list.txt << 'EOF'
file 'chunk-02-p1.mp4'
file 'chunk-02-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-02.list.txt -c copy out/chunk-02.mp4
echo "DONE chunk-02 -> out/chunk-02.mp4"
