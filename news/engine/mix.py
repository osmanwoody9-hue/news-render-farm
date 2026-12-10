# مكساج المشهد: صوت الراوي + مؤثرات في توقيتات محددة → يركّبه على فيديو الرندر
# python mix.py <ملف cues.json> <فيديو الرندر.mp4 أو -> <out.mp4 أو out.wav>
# مسار الصوت في cues نسبي لفولدر ملف cues (مثلاً ../voice.ogg)
import json, subprocess, sys, os, tempfile
cues_file, video, out = sys.argv[1], sys.argv[2], sys.argv[3]
C = json.load(open(cues_file, encoding="utf-8"))
KIT = os.environ.get("SFX_KIT", r"D:\Image_Video_Models\2D\assets\sfx\sfx-kit\sfx-kit-1.0.0\sounds")
GEN = os.environ.get("SFX_GEN", r"D:\Image_Video_Models\2D\assets\sfx\generated")
tmp = tempfile.mkdtemp(prefix="nmix_")
SR = 48000
dur = C["duration"]

def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *a], check=True)

SYN = {
    # موج بحر هادي
    "waves": lambda d: (["-f", "lavfi", "-i", f"anoisesrc=color=brown:amplitude=0.6:d={d}:r={SR}"], "lowpass=f=700,highpass=f=60,tremolo=f=0.17:d=0.55,volume=1.6"),
    # محرك زورق سريع بيقرب (النبرة بتعلى)
    "engine": lambda d: (["-f", "lavfi", "-i", f"aevalsrc='0.35*sin(2*PI*(70*t+9*t*t))+0.25*sin(4*PI*(70*t+9*t*t))+0.12*sin(6*PI*(70*t+9*t*t))+0.08*(random(0)-0.5)':d={d}:s={SR}",
                         ], f"lowpass=f=1400,tremolo=f=22:d=0.25,afade=t=in:d={d*0.9}:curve=exp"),
    # رنين في الودن
    "ring": lambda d: (["-f", "lavfi", "-i", f"sine=f=3700:d={d}:r={SR}"], f"volume=0.12,afade=t=out:st=0.2:d={d-0.2}"),
}

inputs, filters = [], []
idx = 0
def add(src_args, at, vol=1.0, fin=0, fout=0, trim=None, rate=1.0, lp=None, pre=None):
    global idx
    inputs.extend(src_args)
    chain = f"[{idx}:a]" + (pre + "," if pre else "") + f"aformat=sample_rates={SR}:channel_layouts=stereo"
    if rate != 1.0: chain += f",asetrate={int(SR*rate)},aresample={SR}"
    if trim: chain += f",atrim=0:{trim}"
    if lp: chain += f",lowpass=f={lp}"
    if fin: chain += f",afade=t=in:d={fin}"
    if fout and trim: chain += f",afade=t=out:st={max(0, trim-fout)}:d={fout}"
    chain += f",volume={vol},adelay={int(at*1000)}|{int(at*1000)}[a{idx}]"
    filters.append(chain); idx += 1

# الراوي
v = C["voice"]
vf = os.environ.get("VOICE") or (v["file"] if os.path.isabs(v["file"]) else os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(cues_file)), v["file"])))
# قص دقيق بالـ atrim بدل -ss قبل -i (الـ seek في ogg بيقف على أقرب صفحة فبيزحزح الصوت عن الصورة) — إصلاح 2026-12-09
add(["-i", vf], 0, v.get("vol", 1.0), pre=f"atrim=start={v['from']}:duration={dur},asetpts=PTS-STARTPTS")
for c in C["cues"]:
    if "syn" in c:
        src, pre = SYN[c["syn"]](c["dur"])
        add(src, c["at"], c.get("vol", 1), c.get("fin", 0), c.get("fout", 0), c["dur"], c.get("rate", 1), c.get("lp"), pre)
    else:
        f = c["file"]
        f = os.path.join(GEN, f[4:]) if f.startswith("gen/") else (f if os.path.isabs(f) else os.path.join(KIT, *f.split("/")))
        if not os.path.exists(f): print("تحذير: مؤثر مش موجود واتشال:", c["file"]); continue
        add(["-i", f], c["at"], c.get("vol", 1), c.get("fin", 0), c.get("fout", 0), c.get("dur"), c.get("rate", 1), c.get("lp"))

n = idx
# الراوي أعلى من المؤثرات: نعمل sidechain خفيف للمؤثرات تحت الصوت
fx_labels = "".join(f"[a{i}]" for i in range(1, n))
filters.append(f"{fx_labels}amix=inputs={n-1}:normalize=0[fx]")
filters.append("[a0]asplit=2[vo][vosc]")
filters.append("[fx][vosc]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[fxd]")
filters.append(f"[vo][fxd]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:{dur}[mix]")
wav = os.path.join(tmp, "mix.wav")
ff(*inputs, "-filter_complex", ";".join(filters), "-map", "[mix]", "-ar", str(SR), wav)
import shutil
if video == "-": shutil.copy(wav, out); print("تم:", out); sys.exit(0)
ff("-i", video, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", out)
print("تم:", out)
