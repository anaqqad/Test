# Metadata for "Languages We Sent to Aliens (Part N)". Reads cache/aliens/part<N>.json, media credits and the render
# timeline (out/aliens<N>_timeline.json); writes meta/aliens<N>.md + _title.txt, _description.txt, _tags.txt.
# python -X utf8 tools/aliens_meta.py 1
import json, sys, pathlib
H = pathlib.Path(__file__).resolve().parent.parent
P = sys.argv[1] if len(sys.argv) > 1 else "1"
D = json.loads((H / f"cache/aliens/part{P}.json").read_text(encoding="utf-8"))
TL = json.loads((H / f"out/aliens{P}_timeline.json").read_text(encoding="utf-8"))
CR = {c["key"]: c for c in json.loads((H / "cache/aliens/media/credits.json").read_text(encoding="utf-8"))}
N = len(D["items"]); first = (int(P) - 1) * N + 1
ts = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
start = {e["name"]: e["start"] for e in TL}
title = D["title"]
names = [it["name"] for it in D["items"]]
desc = [
    "🗣️ Want to actually speak a new language? Learn with a real tutor on Preply: https://preply.sjv.io/OYPooK (affiliate link, it supports the channel)",
    "",
    f"In 1977 NASA launched Voyager 1 and 2 with a Golden Record on board: a message for any aliens who might find it. "
    f"On it are real spoken greetings in 55 languages, from Sumerian, a language nobody has spoken for about 4,000 years, to modern ones. "
    f"This is Part {P}: greetings #{first} to #{first + N - 1}, in the order they are on the record, with what the aliens would hear. "
    f"Voyager 1 is now more than 25 billion km from Earth, still carrying these voices.",
    "",
    "Which language would YOU send to aliens? Comment below 👇",
    "",
    "0:00 Languages We Sent to Aliens",
] + [f"{ts(start[it['key']])} #{first + i} {it['name']}" for i, it in enumerate(D["items"])] + [
    f"{ts(start['outro'])} Which language next?",
    "",
    "ABOUT THE RECORDINGS",
    "Every greeting is the real recording from the Voyager Golden Record (1977), unedited, played twice. The greetings were recorded "
    "for NASA by Carl Sagan's team at Cornell University. Source: NASA/JPL, \"Greetings in 55 Languages\", public domain: "
    "https://commons.wikimedia.org/wiki/File:Voyager_Golden_Record_-_Greetings_In_55_Languages.mp3",
    "Speakers in this part: " + "; ".join(f"{it['name']}: {it['voice']}" for it in D["items"]) + ".",
    "Texts and translations follow NASA's list of the greetings (some translations are loose, as on NASA's own list).",
    "",
    "FOOTAGE AND PHOTOS",
    "Voyager 2 launch and Golden Record footage: NASA/JPL, public domain, https://commons.wikimedia.org/wiki/File:Voyager_2_Launches.webm",
    f"Voyager in space: NASA/JPL, public domain, {CR['voyager_space']['url']}",
] + [f"{it['name']}: \"{CR[it['key']]['commons_title'].removeprefix('File:')}\" by {CR[it['key']]['author']}, {CR[it['key']]['licence']}, {CR[it['key']]['url']}" for it in D["items"]] + [
    "",
    "Music: \"Investigations\" by Kevin MacLeod (incompetech.com), CC BY 3.0, https://creativecommons.org/licenses/by/3.0/",
    "Characters drawn for LingoDude. Speaker counts and dates are estimates; sources differ.",
    "",
    "#languages #voyager #goldenrecord #aliens #linguistics",
]
tags = ["voyager golden record", "languages sent to aliens", "golden record greetings", "voyager greetings 55 languages",
        "nasa golden record", "message to aliens", "languages", "linguistics", "LingoDude", "dead languages"] + names
text = "\n".join(desc).replace("<", "").replace(">", "")
assert len(text) <= 5000, len(text)
md = H / "meta"; md.mkdir(exist_ok=True)
(md / f"aliens{P}_title.txt").write_text(title, encoding="utf-8")
(md / f"aliens{P}_description.txt").write_text(text, encoding="utf-8")
(md / f"aliens{P}_tags.txt").write_text(", ".join(tags), encoding="utf-8")
(md / f"aliens{P}.md").write_text(
    f"# Title\n{title}\n\nTitle A/B test (Test & compare): A \"{title}\" vs B \"Languages Sent Into Space for Aliens (Part {P})\"\n\n"
    f"# Description\n{text}\n\n# Tags\n{', '.join(tags)}\n\n# Settings\n- Category: Education\n- Made for kids: No\n"
    f"- Altered or synthetic content: No (real recordings; characters are drawings)\n- Visibility: Private first\n"
    f"- Thumbnail: videos/languages_we_sent_to_aliens_part{P}_thumb.png\n", encoding="utf-8")
print(f"{len(text)} chars, {len(tags)} tags")
