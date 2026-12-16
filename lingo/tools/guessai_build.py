# Build cache/guessai/data.json for guessai.mjs from the real language-ID outputs (cache/guessai/lid_out.json,
# made by tools/guessai_lid.py) plus names, facts and photos. AI outputs are copied as they are; only codes -> names.
import json, re
L = json.load(open("cache/guessai/lid_out.json", encoding="utf8"))
NAMES = {  # Whisper ISO 639-1, MMS ISO 639-3, VoxLingua English names
    "hy": "Armenian", "ar": "Arabic", "ru": "Russian", "bn": "Bengali", "si": "Sinhala", "en": "English", "ka": "Georgian",
    "lv": "Latvian", "km": "Khmer", "cy": "Welsh", "my": "Burmese", "sw": "Swahili", "sn": "Shona", "ml": "Malayalam",
    "ta": "Tamil", "mn": "Mongolian", "et": "Estonian", "ko": "Korean", "ps": "Pashto", "fa": "Persian", "yo": "Yoruba",
    "ne": "Nepali", "hi": "Hindi",
    "zza": "Zazaki", "hyw": "Western Armenian", "yid": "Yiddish", "asm": "Assamese", "ben": "Bengali", "bam": "Bambara",
    "sqi": "Albanian", "bos": "Bosnian", "cym": "Welsh", "glv": "Manx", "mri": "Māori", "kin": "Kinyarwanda", "run": "Kirundi",
    "bod": "Tibetan", "mal": "Malayalam", "tel": "Telugu", "tam": "Tamil", "mon": "Mongolian", "xal": "Kalmyk", "bxr": "Buryat",
    "ckb": "Sorani Kurdish", "fas": "Persian", "aii": "Assyrian", "wol": "Wolof", "som": "Somali", "ara": "Arabic",
    "npi": "Nepali", "guj": "Gujarati", "jav": "Javanese",
    "Central Khmer": "Khmer", "Pushto": "Pashto", "Panjabi": "Punjabi", "Haitian": "Haitian Creole",
}
ORDER = ["mongolian", "assamese", "armenian", "malayalam", "wolof", "khmer", "nepali", "kinyarwanda", "sorani", "chechen"]
INFO = {
    "mongolian": ("Mongolian", "mn", "Mongolia", "Traditional Mongolian script is written top to bottom, in columns running left to 'right'."),
    "assamese": ("Assamese", "in", "Assam, India", "Unusual among its close relatives, Assamese has a throaty 'x' sound, like Scottish 'loch'."),
    "armenian": ("Armenian", "am", "Yerevan, Armenia", "Its alphabet was invented in '405' AD by one man, the monk Mesrop Mashtots."),
    "malayalam": ("Malayalam", "in", "Kerala, India", "A script reform cut Malayalam typesetting from about '900' letter shapes to under 90."),
    "wolof": ("Wolof", "sn", "Dakar, Senegal", "The English word 'banana' may come from Wolof, via Portuguese or Spanish."),
    "khmer": ("Khmer", "kh", "Cambodia", "Unlike Thai, Lao and Vietnamese, Khmer has 'no' tones at all."),
    "nepali": ("Nepali", "np", "Kathmandu Valley, Nepal", "Nepal’s 2021 census counted '124' languages; Nepali is the one they share."),
    "kinyarwanda": ("Kinyarwanda", "rw", "Kigali, Rwanda", "Kinyarwanda is so close to Burundi’s 'Kirundi' that speakers understand each other."),
    "sorani": ("Sorani Kurdish", "iq", "Erbil, Kurdistan Region of Iraq", "Sorani uses Arabic letters but writes almost every 'vowel', which Arabic usually skips."),
    "chechen": ("Chechen", "ru", "Grozny, Chechnya, Russia", "Chechen sorts every noun into one of 'six' classes, a bit like genders."),
}
TARGET = {  # codes/names that count as a correct top guess
    "mongolian": {"mn", "mon", "Mongolian"}, "assamese": {"as", "asm", "Assamese"}, "armenian": {"hy", "hye", "Armenian"},
    "malayalam": {"ml", "mal", "Malayalam"}, "wolof": {"wo", "wol", "Wolof"}, "khmer": {"km", "khm", "Central Khmer"},
    "nepali": {"ne", "npi", "nep", "Nepali"}, "kinyarwanda": {"rw", "kin", "Kinyarwanda"}, "sorani": {"ckb", "ku", "kur", "Kurdish"},
    "chechen": {"ce", "che", "Chechen"},
}
VOICE = {"armenian": "m", "chechen": "m", "khmer": "m", "nepali": "m"}
items = []
for k in ORDER:
    r = L[k]; name, flag, place, fact = INFO[k]
    ai = {m: [[NAMES.get(n, n), p] for n, p in r[m]] for m in ("whisper", "vox", "mms")}
    ok = {m: r[m][0][0] in TARGET[k] for m in ("whisper", "vox", "mms")}
    fact_html = re.sub(r"'([^']+)'", r"<b>\1</b>", fact)
    items.append({"key": k, "name": name, "flag": flag, "place": place, "fact": fact_html, "wojak": "ga_" + k,
                  "photo": f"cache/photos/ga_{k}.jpg", "wav": f"cache/guessai/audio/{k}.wav", "start": r["start"], "dur": r["dur"],
                  "voice": VOICE.get(k, "f"), "ai": ai, "ok": ok})
    print(f"{name:15} " + "  ".join(f"{m}:{'OK ' if ok[m] else 'NO '}{ai[m][0][0]} {ai[m][0][1]}%" for m in ai))
tot = {m: sum(i["ok"][m] for i in items) for m in ("whisper", "vox", "mms")}
print("score", tot)
json.dump({"teaser": "chechen", "items": items, "score": tot}, open("cache/guessai/data.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
