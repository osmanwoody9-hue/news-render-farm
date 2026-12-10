# Render farm worker package
Episode: ep01
Chunks: 10  Total frames: 25284  (~842.8s)

## Requirements
- Node 18+
- ffmpeg in PATH
- Chrome/Chromium installed

## Setup
npm install

## Environment
Set NEWS_ROOT to the package root (the folder containing this README).
Set CHROME to your chrome executable path.
Windows cmd:
  set NEWS_ROOT=%CD%
  set CHROME=C:\Path\To\chrome.exe
Linux/mac:
  export NEWS_ROOT=$PWD
  export CHROME=/usr/bin/google-chrome

## Render your chunk
See farm/chunk-XX.sh or farm/chunk-XX.bat. Each renders one chunk to an mp4.
Example:
  node news/engine/render.cjs news/episodes/ep01/scenes/s01.js out/chunk-01.mp4 --from 0 --to 10

## Return
Upload the resulting chunk mp4 files (keep names). Audio mix is done by the owner after merge.
No .env / tokens / keys needed. Tiles download automatically from tiles.maps.eox.at (or use news/cache/tiles if provided).
