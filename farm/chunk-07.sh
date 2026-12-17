#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
echo "=== chunk-07 part 1/2 s06 11.2-52.89 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s06.js out/chunk-07-p1.mp4 --from 11.2 --to 52.89
echo "=== chunk-07 part 2/2 s07 0.0-10.866667 ==="
node news/engine/render.cjs news/episodes/ep03/scenes/s07.js out/chunk-07-p2.mp4 --from 0.0 --to 10.866667
cat > out/chunk-07.list.txt << 'EOF'
file 'chunk-07-p1.mp4'
file 'chunk-07-p2.mp4'
EOF
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i out/chunk-07.list.txt -c copy out/chunk-07.mp4
echo "DONE chunk-07 -> out/chunk-07.mp4"
