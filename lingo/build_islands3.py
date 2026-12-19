# Audio for "Island Languages be like… (Part 3)": python build_islands3.py
# Wikitongues videos from Wikimedia Commons (cache/islands/src/<key>.webm, the 240p transcodes).
# Each language: 25 s of speech from START (checked with Whisper: no English in the window), loudness-matched, faded.
# Writes cache/audio/islands/<slug>.wav, manifest.json (credits) and out/islands_credits.txt.
import json, os, subprocess, urllib.parse
import fetch_audio as fa

HERE = os.path.dirname(os.path.abspath(__file__))
KEY = "islands3"
SRC = os.path.join(HERE, "cache", "islands", "src")
OUT = os.path.join(HERE, "cache", "audio", KEY)
os.makedirs(OUT, exist_ok=True)
LEN = 25.0
ITEMS = {  # name: (source key, start s)
    "Faroese": ("faroese", 19.0),  # LibriVox reading of the UDHR (the preamble)
    "Jèrriais": ("jerriais", 2.0),
    "Corsican": ("corsican", 62.5),  # France 3 Corse ViaStella report: an Antisanti villager (on screen, male) speaks Corsican about the post office; the narrator is off screen
    "Tagalog": ("tagalog", 36.8),
    "Ilocano": ("ilocano", 0.0),
    "Balinese": ("balinese", 0.5),
    "Minangkabau": ("minang", 0.0),
    "Iban": ("iban", 6.8),
}
ART = {"faroese": "Phileas (LibriVox)", "corsican": "France 3 Corse ViaStella", "jerriais": "Skimel (Ben Spink speaking)"}
meta = json.load(open(os.path.join(SRC, "meta.json"), encoding="utf8"))
manifest, lines = {}, ["Audio credits (Island Languages be like…, Part 3)", ""]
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
