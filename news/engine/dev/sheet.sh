#!/bin/bash
# sheet.sh <رقم المشهد 08> <عدد الكادرات> <ملف الخرج.jpg>
n=$1; k=${2:-12}; out=$3
cd /home/claude/nroot/news/engine
export NEWS_ROOT=/home/claude/nroot CHROME=/usr/bin/google-chrome NODE_PATH=/home/claude/crun/node_modules
dur=$(grep -o "duration: *[0-9.]*" ../episodes/ep01/scenes/s$n.js | head -1 | grep -o "[0-9.]*$")
times=$(python3 -c "d=$dur;k=$k;print(','.join(f'{d*(i+0.5)/k:.2f}' for i in range(k)))")
rm -rf /tmp/sh_$n; timeout 900 node render.cjs ../episodes/ep01/scenes/s$n.js x.mp4 --times $times --frames /tmp/sh_$n 2>&1 | grep -i "pageerror\|error" | head -3
python3 - "$n" "$out" <<'PY'
import sys, glob
from PIL import Image, ImageDraw, ImageFont
n, out = sys.argv[1], sys.argv[2]
fs = sorted(glob.glob(f'/tmp/sh_{n}/*.jpg')); w, h = 800, 450; cols = 2; rows = (len(fs) + 1) // 2
s = Image.new('RGB', (w * cols, h * rows))
for i, f in enumerate(fs):
    im = Image.open(f).resize((w, h)); d = ImageDraw.Draw(im)
    t = f.split('f_')[-1][:-4].lstrip('0') or '0'
    d.rectangle([0, 0, 130, 34], fill='black'); d.text((8, 6), f't={t}s', fill='yellow', font=ImageFont.load_default(24))
    s.paste(im, ((i % cols) * w, (i // cols) * h))
s.save(out, quality=82); print('sheet', out, len(fs))
PY
