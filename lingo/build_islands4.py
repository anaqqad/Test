# Audio for "Island Languages be like… (Part 4)": python build_islands3.py
# Wikitongues videos from Wikimedia Commons (cache/islands/src/<key>.webm, the 240p transcodes).
# Each language: 25 s of speech from START (checked with Whisper: no English in the window), loudness-matched, faded.
# Writes cache/audio/islands/<slug>.wav, manifest.json (credits) and out/islands_credits.txt.
import json, os, subprocess, urllib.parse
import fetch_audio as fa

HERE = os.path.dirname(os.path.abspath(__file__))
KEY = "islands4"
SRC = os.path.join(HERE, "cache", "islands", "src")
OUT = os.path.join(HERE, "cache", "audio", KEY)
os.makedirs(OUT, exist_ok=True)
LEN = 25.0
ITEMS = {  # name: (source key, start s)
    "Javanese": ("javanese", 43.0),
    "Sundanese": ("sundanese", 15.0),
    "Batak Toba": ("batak", 75.0),
    "Haitian Creole": ("haitian", 60.0),
    "Tok Pisin": ("tokpisin", 28.0),
    "Bislama": ("bislama", 100.0),
    "Lemerig": ("lemerig", 75.0),
    "Natügu": ("natqgu", 0.0),
}
ART = {}
meta = json.load(open(os.path.join(SRC, "meta.json"), encoding="utf8"))
manifest, lines = {}, ["Audio credits (Island Languages be like…, Part 4)", ""]
for name, (k, start) in ITEMS.items():
    dst = os.path.join(OUT, fa.slug(name) + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(LEN + 1), "-i", os.path.join(SRC, k + ".webm"), "-vn", "-af",
                    f"aresample=48000,pan=stereo|c0=c0|c1=c0,loudnorm=I=-17:TP=-2,apad,atrim=0:{LEN},afade=t=in:d=0.15,afade=t=out:st={LEN - 0.6}:d=0.6",
                    "-ar", str(fa.SR), dst], check=True)
    m = meta[k]
    page = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote("File:" + m["file"].replace(" ", "_"))
    manifest[name] = {"sig": f"{KEY}|{name}", "start": 0, "captions": [],
                      "credits": [{"title": "File:" + m["file"], "artist": ART.get(k, "Wikitongues"), "license": m["license"], "page": page}]}
    lines.append(f'{name}: "{m["file"].rsplit(".", 1)[0]}" by {ART.get(k, "Wikitongues")}, {m["license"]}, via Wikimedia Commons, {page}')
    print(name, fa.slug(name), "from", start)
json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w", encoding="utf8"), indent=1, ensure_ascii=False)
open(os.path.join(HERE, "out", f"{KEY}_credits.txt"), "w", encoding="utf8").write("\n".join(lines) + "\n")
