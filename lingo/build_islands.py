# Audio for "Island Languages be like… (Part 1)": python build_islands.py
# Wikitongues videos from Wikimedia Commons (cache/islands/src/<key>.webm, the 240p transcodes).
# Each language: 25 s of speech from START (checked with Whisper: no English in the window), loudness-matched, faded.
# Writes cache/audio/islands/<slug>.wav, manifest.json (credits) and out/islands_credits.txt.
import json, os, subprocess, urllib.parse
import fetch_audio as fa

HERE = os.path.dirname(os.path.abspath(__file__))
KEY = "islands"
SRC = os.path.join(HERE, "cache", "islands", "src")
OUT = os.path.join(HERE, "cache", "audio", KEY)
os.makedirs(OUT, exist_ok=True)
LEN = 25.0
ITEMS = {  # name: (source key, start s)
    "Malagasy": ("malagasy", 30.0),
    "Fijian": ("fijian", 3.0),
    "Greenlandic": ("greenlandic", 12.0),
    "Tuvaluan": ("tuvaluan", 15.0),
    "Nauruan": ("nauruan", 15.0),
    "Miyako": ("miyako", 57.0),
    "Niuafo'ou": ("niuafoou", 29.0),
    "Ainu": ("ainu", 20.0),
}
meta = json.load(open(os.path.join(SRC, "meta.json"), encoding="utf8"))
manifest, lines = {}, ["Audio credits (Island Languages be like…, Part 1)", ""]
for name, (k, start) in ITEMS.items():
    dst = os.path.join(OUT, fa.slug(name) + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(LEN + 1), "-i", os.path.join(SRC, k + ".webm"), "-vn", "-af",
                    f"aresample=48000,pan=stereo|c0=c0|c1=c0,loudnorm=I=-17:TP=-2,apad,atrim=0:{LEN},afade=t=in:d=0.15,afade=t=out:st={LEN - 0.6}:d=0.6",
                    "-ar", str(fa.SR), dst], check=True)
    m = meta[k]
    page = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote("File:" + m["file"].replace(" ", "_"))
    manifest[name] = {"sig": f"{KEY}|{name}", "start": 0, "captions": [],
                      "credits": [{"title": "File:" + m["file"], "artist": "Wikitongues", "license": m["license"], "page": page}]}
    lines.append(f'{name}: "{m["file"].rsplit(".", 1)[0]}" by Wikitongues, {m["license"]}, via Wikimedia Commons, {page}')
    print(name, fa.slug(name), "from", start)
json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w", encoding="utf8"), indent=1, ensure_ascii=False)
open(os.path.join(HERE, "out", f"{KEY}_credits.txt"), "w", encoding="utf8").write("\n".join(lines) + "\n")
