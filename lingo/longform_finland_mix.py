# Mix for longform_finland.mjs: python3 longform_finland_mix.py mix.json out.wav
# items: recordings {f, t, gain} (pre-levelled to -16 LUFS) and music-bed pieces {bed, t, off, d, fin, fout, gain}
# (pre-levelled to -23 LUFS, looped if the act is longer than the track). The mono mix is measured and set so that the
# stereo file (same signal on both channels, +3 dB in EBU R128) sits near -18 LUFS; a limiter keeps true peak <= -1.5 dBFS.
import json, re, subprocess, sys
import numpy as np

SR = 48000
spec = json.load(open(sys.argv[1]))
out = np.zeros(int((spec["total"] + 1) * SR), np.float32)
cache = {}
def load(f):
    if f not in cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
        cache[f] = np.frombuffer(raw, np.float32)
    return cache[f]
for it in spec["items"]:
    i = int(it["t"] * SR)
    if "bed" in it:
        src = load(it["bed"]); n = int(it["d"] * SR); o = int(it["off"] * SR) % len(src)
        a = np.resize(np.roll(src, -o), n).copy()
        fi, fo = int(it["fin"] * SR), int(it["fout"] * SR)
        a[:fi] *= np.linspace(0, 1, min(fi, n))[: len(a[:fi])]
        a[-fo:] *= np.linspace(1, 0, min(fo, n))[-len(a[-fo:]):]
    else:
        a = load(it["f"])
    a = a * it.get("gain", 1.0)
    out[i:i + len(a)] += a[: len(out) - i]
tmp = sys.argv[2] + ".f32"; out.tofile(tmp)
def measure(src_args):
    r = subprocess.run(["ffmpeg", "-hide_banner", *src_args, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]); tp = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
    return I, tp
I, tp = measure(["-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", tmp])
gain = min(-21.0 - I, 4.0)
print(f"mix before: {I:.1f} LUFS, true peak {tp:.1f} dBFS -> gain {gain:+.1f} dB")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", tmp,
                "-af", f"volume={gain:.2f}dB,alimiter=limit=0.79:level=false:attack=5:release=80,pan=stereo|c0=c0|c1=c0", "-ar", str(SR), sys.argv[2]], check=True)
import os; os.remove(tmp)
I2, tp2 = measure(["-i", sys.argv[2]])
print(f"mix {sys.argv[2]}: {len(out) / SR:.1f} s, {I2:.1f} LUFS, true peak {tp2:.1f} dBFS")
