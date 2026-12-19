# Metadata for guessai (title, description with chapters + credits, tags) -> meta/guessai*.  python tools/guessai_meta.py
import json, urllib.parse
D = json.load(open("cache/guessai/data.json", encoding="utf8")); C = json.load(open("cache/guessai/credits.json", encoding="utf8"))
T = json.load(open("out/guessai_timeline.json", encoding="utf8")) if __import__("os").path.exists("out/guessai_timeline.json") else None
title = "Languages Even AI Can't Understand"
start = {s["name"]: s["start"] for s in T} if T else {}
fmt = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
sc = D["score"]
L = ["🗣️ Want to actually speak a new language? Learn with a real tutor on Preply: https://preply.sjv.io/OYPooK (affiliate link, it supports the channel)", "",
     "We played 10 real recordings to three language-detection AIs and asked one question: what language is this? "
     f"Final score: Meta MMS {sc['mms']}/10, OpenAI Whisper {sc['whisper']}/10, SpeechBrain VoxLingua {sc['vox']}/10. One language fooled all three. Can you beat them? Comment your score!", "",
     "0:00 Can 3 AIs guess it?"]
for i, it in enumerate(D["items"]):
    L.append(f"{fmt(start.get(it['key'], 0))} #{10 - i} {it['name']}")
L.append(f"{fmt(start.get('outro', 0))} Final score")
L += ["", "THE THREE AIs (all free, run on our own PC; every guess and percentage on screen is their real, unedited output on exactly the clip you hear):",
      "- Whisper large-v3 by OpenAI: identifies about 100 languages.",
      "- VoxLingua107 ECAPA by SpeechBrain: identifies 107 languages.",
      "- MMS-LID-4017 by Meta: identifies about 4,000 languages.",
      "A guess counts as right only when the AI's top pick is the language. Whisper and VoxLingua do not know Wolof, Kinyarwanda, Sorani Kurdish or Chechen at all, so they had to pick the closest-sounding language they know.", "",
      "Facts: English Wikipedia (Mongolian script, Assamese language, Armenian alphabet, Malayalam, Wolof language, Khmer language, Languages of Nepal, Kinyarwanda, Sorani, Chechen language).", "",
      "RECORDINGS (via Wikimedia Commons)"]
for it in D["items"]:
    f, a, lic = C["rec"][it["key"]]
    a = "Wikitongues" if a.startswith("http") else a
    L.append(f"- {it['name']}: \"{f.rsplit('.', 1)[0]}\" by {a}, {lic}, via Wikimedia Commons, https://commons.wikimedia.org/wiki/File%3A{urllib.parse.quote(f.replace(' ', '_'))}")
L += ["", "PHOTOS (via Wikimedia Commons)"]
for it in D["items"]:
    f, a, lic = C["photo"][it["key"]]
    L.append(f"- {it['place']}: photo by {a}, {lic}, via Wikimedia Commons")
f, a, lic = C["photo"]["chechen"]; L.append(f"- Thumbnail: Grozny, Chechnya: photo by {a}, {lic}, via Wikimedia Commons")
L += ["", "MUSIC", "- \"Thinking Music\" by Kevin MacLeod (incompetech.com), CC BY 3.0. Sound effects: made by LingoDude.", "", "AI logos belong to OpenAI, SpeechBrain and Meta; shown only to identify each model.", "", "#languages #ai #linguistics"]
desc = "\n".join(L).replace("<", "").replace(">", "")
tags = ["guess the language", "language quiz", "ai guesses language", "whisper ai", "meta mms", "language identification", "can you guess the language",
        "languages", "linguistics", "LingoDude", "Mongolian", "Assamese", "Armenian", "Malayalam", "Wolof", "Khmer", "Nepali", "Kinyarwanda", "Sorani Kurdish", "Chechen"]
open("meta/guessai_title.txt", "w", encoding="utf8", newline="\n").write(title + "\n")
open("meta/guessai_description.txt", "w", encoding="utf8", newline="\n").write(desc + "\n")
open("meta/guessai_tags.txt", "w", encoding="utf8", newline="\n").write(", ".join(tags) + "\n")
open("meta/guessai.md", "w", encoding="utf8", newline="\n").write(f"# YouTube metadata: {title}\n\n## Title\n{title}\n\n## Description\n{desc}\n\n## Tags\n{', '.join(tags)}\n\n## Settings\n- Category: Education\n- Made for kids: No\n- Altered or synthetic content: No\n- Visibility: Private first\n- Thumbnail: videos/languages_even_ai_cant_understand_thumb.png\n")
print(len(desc), "chars;", len(", ".join(tags)), "tag chars")
