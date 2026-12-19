"""Level narration lines by their active speech, not by integrated loudness.

loudnorm on a 1-2 s line is unreliable (short lines came out 2-5 dB quieter, owner noticed at 1:55 in Haiti v3).
Every line is scaled so the RMS of its speech frames (20 ms frames within 30 dB of the line's peak frame) equals
TARGET dBFS, then written mono 48 kHz. Usage: python vo_level.py <src_dir> <out_dir> [--target -20.5]
"""
import os, subprocess, sys
import numpy as np
src, out = sys.argv[1], sys.argv[2]
target = float(sys.argv[sys.argv.index("--target") + 1]) if "--target" in sys.argv else -20.5
os.makedirs(out, exist_ok=True)
def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True)
    return np.frombuffer(r.stdout, np.float32).copy()
def active_db(a):
    n = 960; fr = a[: len(a) // n * n].reshape(-1, n); db = 10 * np.log10((fr ** 2).mean(1) + 1e-12)
    act = fr[db > db.max() - 30]; return 10 * np.log10((act ** 2).mean() + 1e-12)
for f in sorted(os.listdir(src)):
    if not f.endswith(".wav"): continue
    a = load(os.path.join(src, f)); g = 10 ** ((target - active_db(a)) / 20); b = np.clip(a * g, -0.97, 0.97)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "48000", "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", os.path.join(out, f)], input=b.tobytes())
    print(f, f"{20*np.log10(g):+.1f} dB")
