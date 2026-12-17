#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-02 part 1/2 s01 52.566667-65.12 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s01.js out/chunk-02-p1.mp4 --from 52.566667 --to 65.12
echo "=== chunk-02 part 2/2 s02 0.0-40.0 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s02.js out/chunk-02-p2.mp4 --from 0.0 --to 40.0
cat > out/chunk-02.list.txt << 'EOF'
file 'chunk-02-p1.mp4'
file 'chunk-02-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-02.list.txt -c copy out/chunk-02.mp4
echo "DONE chunk-02 -> out/chunk-02.mp4"
