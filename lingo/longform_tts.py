# Narration for long-form episodes with Kokoro (local, free; voice chosen by the owner).
#   python3 longform_tts.py <key> --voice <name or path/to/voice.pt> [--speed 1.0] [--only id1,id2] [--force]
# Reads longform/<key>/episode.mjs (via node), writes cache/longform/<key>/vo_<voice>/<id>.wav (openings included) (48 kHz mono, trimmed).
# Pronunciation fixes for names/foreign words live in SAY below (respellings, applied only to what Kokoro reads).
import argparse, json, os, re, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SAY = {  # what Kokoro reads instead (the on-screen text is unchanged)
    "Caxaro": "Ka-sharo", "Kantilena": "Kanti-layna", "Giliberto Abbate": "Jili-bairto Ab-bahtay", "al-Himyari": "al-Him-yaari",
    "Agius de Soldanis": "Ah-joos deh Sol-dah-nis", "Mifsud": "Mif-sood", "Micallef": "Mika-lef", "Zammit": "Zam-mit",
    "Lucera": "Loo-chair-a", "Siculo-Arabic": "Sickulo-Arabic", "Ktieb": "K-teeb", "Kittieb": "Kit-teeb",
    "kitaab": "kitahb", "kaatib": "kah-tib", "jazeera": "ja-zeera", "Alla jbierek": "Alla yibb-ee-rek", "Alla": "Alla",
    # v3 (malta3)
    "ktieb": "k-teeb", "tariiq": "ta-reek", "bi'r": "beer", "Triq": "Treek", "Bir": "Beer", "ljun": "l-yoon", "khubz": "khoobz",
    "ħobża": "hob-za", "ġirieni": "jee-ree-ay-nee", "jiiraan": "jee-raan", "Ktieb il-Kliem Malti": "K-teeb il-Kleem Maltee",
    "Mikiel Anton Vassalli": "Mee-keel Anton Vas-salli", "Pietru": "Pee-etru", "Mazara": "Ma-tsara", "Marsaxlokk": "Marsa-shlock",
    "Mdina": "Im-deena",
    # v5 (malta4 board rebuild)
    "kitāb": "kitahb", "zàgara": "zah-gara", "zahra": "zah-ra", "Nicosia": "Nee-ko-zee-a", "San Fratello": "San Fra-tello",
    "Brandano de Caxaro": "Brandahno, deh Kasharo",
    # finland (Finland Swedish long-form)
    "Nöteborg": "Nur-teh-borg", "Hamina": "Hah-mee-na", "Helsingfors": "Hel-sing-fors", "Elias Lönnrot": "Eh-lee-as Lurn-root",
    "Kalevala": "Kah-leh-vah-lah", "Saima": "Sigh-ma", "Johan Vilhelm": "Yo-hahn Vil-helm", "Johan Ludvig": "Yo-hahn Lood-vig",
    "Runeberg": "Roo-neh-bairy", "Uusimaa": "Oo-see-mah", "Åboland": "Oh-bo-land", "Åland": "Oh-land", "Åland's": "Oh-land's",
    "Närpes": "Nair-pes", "Eckerö": "Ek-keh-rur", "Hufvudstadsbladet": "Hoo-vood-stads-blah-det", "Vårt land": "Vort land",
    "Svenska Yle": "Sven-ska Ew-leh", "Yle": "Ew-leh", "Tove Jansson": "Toh-veh Yahn-son", "Jenni": "Yenni", "Turku": "Toor-koo",
    "Nyland": "Nee-land", "Edvin": "Ed-veen", "Snappertuna": "Snap-per-too-na", "Nämpnäs": "Nemp-ness",
    # haiti (Haitian Creole long-form)
    "Je ne sais pas": "Zhuh nuh say pah", "Mwen pa konnen": "Mwen pah kon-nen", "Connaître": "Ko-netr", "Moi": "Mwah", "Pas": "Pah",
    "Kreyòl": "Kray-ol", "Saint-Domingue": "San Doh-mang", "Cap-Français": "Kap Frahn-say", "Ryswick": "Rize-wick",
    "Hispaniola": "His-pan-yo-la", "Code Noir": "Code Nwahr", "Kikongo": "Kee-kong-go", "Igbo": "Ig-bo", "Wolof": "Wo-lof", "Fon": "Fawn",
    "Lefebvre": "Luh-fev-ruh", "DeGraff": "Duh-Graff", "de l'eau": "duh low", "Dlo": "Dlow", "L'école": "Lay-kol", "lekòl": "lay-kol",
    "les amis": "lay-zah-mee", "zanmi": "zahn-mee", "les": "lay", "Mwen manje": "Mwen mahn-zhay", "Ou manje": "Oo mahn-zhay",
    "Nou manje": "Noo mahn-zhay", "Mwen te manje": "Mwen tay mahn-zhay", "M ap manje": "Mahp mahn-zhay", "La maison": "Lah may-zon",
    "kay la": "kai lah", "Les livres": "Lay leevr", "liv yo": "leev yo", "Toussaint Louverture": "Too-san Loo-ver-toor",
    "Gonaïves": "Go-na-eev", "Jean-Jacques Dessalines": "Zhahn Zhahk Dess-ah-leen", "Castelline": "Kas-teh-leen", "Blan": "Blahn",
    "Port-au-Prince": "Port-oh-Prince", "Seychelles": "Say-shells", "Boisrond-Tonnerre": "Bwah-ron Toh-nair", "moi": "mwah", "mwen": "mwen", "Guadeloupe": "Gwah-deh-loop", "Martinique": "Mar-tee-neek",
}

ap = argparse.ArgumentParser()
ap.add_argument("key"); ap.add_argument("--voice", required=True); ap.add_argument("--speed", type=float, default=1.0)
ap.add_argument("--only", default=""); ap.add_argument("--force", action="store_true")
a = ap.parse_args()
ep = json.loads(subprocess.run(["node", "-e", f"import('./longform/{a.key}/episode.mjs').then(m=>console.log(JSON.stringify([...Object.values(m.default.openings||{{}}).flat(),...(m.default.lines||[]),...(m.default.beats||[])].filter(l=>l.say).map(l=>({{id:l.id,say:l.say}})))))"],
                               cwd=HERE, capture_output=True, text=True, check=True).stdout)
vname = os.path.splitext(os.path.basename(a.voice))[0]
out = os.path.join(HERE, "cache", "longform", a.key, "vo_" + vname); os.makedirs(out, exist_ok=True)  # one folder per voice
only = set(filter(None, a.only.split(",")))

from kokoro import KPipeline
voice = a.voice
lang = "b" if os.path.basename(voice).startswith("b") else "a"   # bf_/bm_ voices are British English
pipe = KPipeline(lang_code=lang, repo_id="hexgrad/Kokoro-82M")
if voice.endswith(".pt"):
    import torch; voice = torch.load(voice, weights_only=True)

def fix(text):
    for k in sorted(SAY, key=len, reverse=True):
        text = re.sub(r"(?<![\w-])" + re.escape(k) + r"(?![\w-])", SAY[k], text)
    return text

for line in ep:
    f = os.path.join(out, line["id"] + ".wav")
    if (only and line["id"] not in only) or (os.path.exists(f) and not a.force and not only):
        continue
    # [fr:name] in a line = a real recording (incoming/longform_<key>/words/<name>.wav, e.g. a Lingua Libre native speaker)
    # played inside the narration instead of Kokoro reading a foreign word.
    parts = re.split(r"\[(\w+):([^\]]+)\]", line["say"])
    seq = []
    for j, part in enumerate(parts):
        if j % 3 == 0:
            if re.search(r"\w", part):
                seq.append(("tts", np.concatenate([aud.numpy() if hasattr(aud, "numpy") else np.asarray(aud) for _, _, aud in pipe(fix(part.strip()), voice=voice, speed=a.speed)]).astype(np.float32)))
        elif j % 3 == 2 and parts[j - 1] == "p":  # [p:0.6] = a pause (owner 2026-12-08: wait after each word so viewers can follow)
            seq.append(("sil", np.zeros(int(float(part) * 24000), np.float32)))
        elif j % 3 == 2:
            src = os.path.join(HERE, "incoming", "longform_" + a.key, "words", part + ".wav")
            raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", "24000", "-af",
                                  "highpass=f=70,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",
                                  "-f", "f32le", "-"], capture_output=True, check=True).stdout
            seq.append(("rec", np.frombuffer(raw, dtype=np.float32).copy()))
    tts = [x for k, x in seq if k == "tts"]
    ref = np.sqrt(np.mean(np.concatenate(tts) ** 2)) if tts else 0.08
    gap = np.zeros(int(0.22 * 24000), np.float32)
    out_parts = []
    for k, x in seq:
        if k == "rec":
            x = x * (ref / max(np.sqrt(np.mean(x ** 2)), 1e-6)); x = np.clip(x, -0.98, 0.98)
            out_parts += [gap, x, gap]
        else:
            out_parts.append(x)
    wav = np.concatenate(out_parts).astype(np.float32)
    tmp = f + ".f32"; wav.tofile(tmp)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", tmp, "-af",
                    "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                    "-ar", "48000", f], check=True)
    os.remove(tmp)
    print(line["id"], round(len(wav) / 24000, 2), "s", flush=True)
