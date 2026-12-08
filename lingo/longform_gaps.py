"""Long-form QA: find dead air and map flashes from out/longform_<key>_timeline.json.

Usage: python longform_gaps.py <key> [--max-gap 1.2] [--video out/longform_<key>.mp4]

Checks (owner feedback on Haiti v2, 2026-12-08):
  GAP    no voice (narration or recording) for longer than --max-gap seconds (chapter cards allowed 2.0 s)
  FLASH  a map shot shorter than 4 s squeezed between two full-screen images (the map "flashes" between photos)
  END    more than 6 s from the last spoken word to the end of the video
  LEN    video shorter than 8:00 (no mid-rolls)
Speech edges are measured inside each wav (leading/trailing silence below -40 dBFS is not speech).
With --video, also runs ffmpeg silencedetect on the final mix (music included) as a second opinion.
"""
import json, subprocess, sys, wave, os
import numpy as np

key = sys.argv[1]
args = sys.argv[2:]
opt = lambda k, d: type(d)(args[args.index("--" + k) + 1]) if "--" + k in args else d
MAXGAP = opt("max-gap", 1.2)
HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.path.join(HERE, "out", f"longform_{key}_timeline.json"), encoding="utf8"))
CLIPDIR = os.path.join(HERE, "cache", "longform", key, "clips")


def edges(path, thr_db=-40):
    """first and last time (s) the 20 ms RMS is above thr_db"""
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
    a = np.frombuffer(r.stdout, np.float32)
    n = 320
    if len(a) < n:
        return 0.0, 0.0
    fr = a[: len(a) // n * n].reshape(-1, n)
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    on = np.where(db > thr_db)[0]
    if not len(on):
        return 0.0, 0.0
    return on[0] * 0.02, (on[-1] + 1) * 0.02


def speech_holes(path, thr_db=-40, min_hole=1.0):
    """silences inside a narration line (e.g. around inserted recordings)"""
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
    a = np.frombuffer(r.stdout, np.float32)
    n = 320
    fr = a[: len(a) // n * n].reshape(-1, n)
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    loud = db > thr_db
    out, start = [], None
    for i, l in enumerate(loud):
        if not l and start is None:
            start = i
        if l and start is not None:
            if (i - start) * 0.02 >= min_hole and start > 0:
                out.append((start * 0.02, (i - start) * 0.02))
            start = None
    return out


spans = []  # (start, end, id)
issues = []
for r in T:
    if r.get("vo"):
        a, b = edges(r["vo"])
        spans.append((r["voT"] + a, r["voT"] + b, r["id"]))
        # owner 2026-12-08: lines with [p:x] pauses wait on purpose after a native-speaker word (up to ~1.4 s)
        for s, d in speech_holes(r["vo"], min_hole=1.45 if "[p:" in (r.get("say") or "") else 1.0):
            issues.append((r["voT"] + s, "HOLE", f"{d:.1f} s silence inside narration line {r['id']}"))
    if r.get("clipT") is not None:
        spans.append((r["clipT"], r["clipT"] + r["clipD"], r["id"]))
spans.sort()
chap_ids = {r["id"] for r in T if r["type"] in ("chapter", "title")}
hold = {r["id"]: r.get("readHold") or 0 for r in T}
for (s0, e0, i0), (s1, e1, i1) in zip(spans, spans[1:]):
    gap = s1 - e0
    lim = 2.0 if (i1 in chap_ids or i0 in chap_ids) else MAXGAP
    lim = max(lim, hold.get(i0, 0) + 0.8)  # owner-requested reading hold after this line
    if gap > lim:
        issues.append((e0, "GAP", f"{gap:.1f} s with no voice between {i0} and {i1}"))

IMG = ("plate", "photo")
for a, b, c in zip(T, T[1:], T[2:]):
    if a["type"] in IMG and c["type"] in IMG and b["type"] not in IMG + ("chapter",) and b["t1"] - b["t0"] < 4.0:
        issues.append((b["t0"], "FLASH", f"{b['id']} ({b['type']}, {b['t1'] - b['t0']:.1f} s) between images {a['id']} and {c['id']}"))
    if a["type"] in IMG and b["type"] in IMG:
        pass
# SHOT: owner 2026-12-08, no still/unchanged frame over 6-8 s; MAPRUN: no more than ~16 s of map in a row
MAXSHOT = opt("max-shot", 7.5)
MAPT = ("text", "map", "number", "versus", "table", "quote", "chart", "portrait", "pin")
run0 = None
for r in T:
    cuts = [r["t0"]] + sorted(r.get("shotT") or []) + [r["t1"]]
    for a_, b_ in zip(cuts, cuts[1:]):
        if b_ - a_ > MAXSHOT and r["type"] not in ("chapter", "title", "end", "table") and not r.get("vid"):
            issues.append((a_, "SHOT", f"{r['id']} ({r['type']}) holds one shot for {b_ - a_:.1f} s"))
    if r["type"] in MAPT + ("chapter",) and not r.get("bg") and not any(True for _ in (r.get("shotT") or [])):
        run0 = r["t0"] if run0 is None else run0
        if r["t1"] - run0 > 16:
            issues.append((run0, "MAPRUN", f"{r['t1'] - run0:.0f} s of map in a row up to {r['id']}")); run0 = r["t1"]
    else:
        run0 = None
total = T[-1]["t1"] + 0.3
last = max(e for _, e, _ in spans)
if total - last > 6:
    issues.append((last, "END", f"{total - last:.1f} s after the last word"))
if total < 480:
    issues.append((total, "LEN", f"video is {int(total // 60)}:{int(total % 60):02d}, under 8:00 (no mid-rolls)"))

vid = opt("video", "")
if vid:
    r = subprocess.run(["ffmpeg", "-i", vid, "-af", "silencedetect=n=-38dB:d=1.5", "-vn", "-f", "null", "-"], capture_output=True, text=True)
    for line in r.stderr.splitlines():
        if "silence_end" in line:
            p = line.split()
            end, d = float(p[p.index("silence_end:") + 1]), float(p[p.index("silence_duration:") + 1])
            issues.append((end - d, "MIX", f"{d:.1f} s near-silence in the final mix"))

fmt = lambda s: f"{int(s // 60)}:{s % 60:04.1f}"
for t, k, m in sorted(issues):
    print(f"{fmt(t):>7}  {k:5}  {m}")
print(f"\n{len(issues)} issue(s); total {fmt(total)}")
sys.exit(1 if issues else 0)
