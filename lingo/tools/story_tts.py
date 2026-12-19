"""Narration for story-layout videos (monetisation audit 2026-12-07: our own voice before and after every recording).

Reads specs/<key>.json: item["narr"] = {"pre": "...", "post": "..."}, plus top-level "narr_intro" / "narr_outro".
Writes cache/audio/<key>/narr/*.wav (48 kHz, loudness -17 LUFS like the clips) and narr.json for render.mjs.
Kokoro is a GPU model load: follow the pc-job-queue rule before running.

  C:\\Users\\anass\\Desktop\\kokoro\\venv\\Scripts\\python.exe -X utf8 tools/story_tts.py <key> [--voice am_fenrir] [--speed 1.1] [--force]
"""
import argparse, json, os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument("key"); ap.add_argument("--voice", default="am_fenrir"); ap.add_argument("--speed", type=float, default=1.1)
ap.add_argument("--force", action="store_true")
a = ap.parse_args()
S = json.load(open(os.path.join(HERE, "specs", a.key + ".json"), encoding="utf8"))
out = os.path.join(HERE, "cache", "audio", a.key, "narr"); os.makedirs(out, exist_ok=True)
sys.path.insert(0, HERE)
from fetch_audio import slug  # same clip naming as the recordings

lines = []  # (id, text)
if S.get("narr_intro"): lines.append(("_intro", S["narr_intro"]))
for it in S["items"]:
    n = it.get("narr") or {}
    if not n.get("pre") or not n.get("post"):
        sys.exit(f"{it['name']}: narr.pre and narr.post are both needed")
    lines += [(slug(it["name"]) + "_pre", n["pre"]), (slug(it["name"]) + "_post", n["post"])]
if S.get("narr_outro"): lines.append(("_outro", S["narr_outro"]))

pipe = None
def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)

for lid, text in lines:
    f = os.path.join(out, lid + ".wav")
    if os.path.exists(f) and not a.force:
        continue
    if pipe is None:
        from kokoro import KPipeline
        pipe = KPipeline(lang_code="b" if a.voice.startswith("b") else "a", repo_id="hexgrad/Kokoro-82M")
    say = text
    for k, v in (S.get("narr_say") or {}).items():  # spoken respellings (subtitles keep the real spelling), e.g. "Txeli": "Cheli"
        say = say.replace(k, v)
    wav = np.concatenate([aud.numpy() if hasattr(aud, "numpy") else np.asarray(aud) for _, _, aud in pipe(say, voice=a.voice, speed=a.speed)]).astype(np.float32)
    tmp = f + ".f32"; wav.tofile(tmp)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", tmp, "-af",
                    "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                    "loudnorm=I=-17:TP=-1.5:LRA=7", "-ar", "48000", "-ac", "2", f], check=True)
    os.remove(tmp)
    print(lid, round(dur(f), 2), "s", flush=True)

meta = {"voice": a.voice, "speed": a.speed, "items": {}}
for it in S["items"]:
    s = slug(it["name"]); pre, post = os.path.join(out, s + "_pre.wav"), os.path.join(out, s + "_post.wav")
    meta["items"][it["name"]] = {"pre": round(dur(pre), 2), "post": round(dur(post), 2), "preText": it["narr"]["pre"], "postText": it["narr"]["post"],
                                 "preFile": pre, "postFile": post}
for k in ("intro", "outro"):
    f = os.path.join(out, f"_{k}.wav")
    if os.path.exists(f) and S.get("narr_" + k):
        meta[k] = {"file": f, "dur": round(dur(f), 2), "text": S["narr_" + k]}
json.dump(meta, open(os.path.join(out, "narr.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
total = sum(v["pre"] + v["post"] for v in meta["items"].values())
print(f"narr.json: {len(meta['items'])} items, {total:.1f} s of narration")
