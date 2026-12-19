# LingoDude story-video runner: one spec in, a checked video + thumbnail + metadata out.
#   python -X utf8 tools/run_story.py <key> [--from N] [--to N] [--only N]
# Spec: specs/<key>.json (see specs/islands4.json for a full example). Claude writes the spec (languages, Commons files,
# clip starts, cards, photos, Wojak prompts, hook); this script does every mechanical step with checks.
# On a problem it prints "STOP step N: <reason>" (also in out/<key>_run.log): fix that, rerun with --from N.
# Steps: 1 spec  2 fetch  3 langid  4 audio  5 photos  6 entry  7 voices  8 wojaks  9 stills  10 render  11 thumb  12 meta  13 deliver
import html
import argparse, glob, json, os, re, shutil, subprocess, sys, time, urllib.parse, urllib.request

L = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # lingo/
os.chdir(L)
sys.path.insert(0, L)
import fetch_audio as fa  # noqa: E402  (slug() and SR shared with render.mjs/analyze_audio.py)

UA = {"User-Agent": "LingoDudeBot/1.0 (educational video credits)"}
# Preply affiliate link (impact.com, media property @lingodude), first line of every description (owner, 2026-12-10)
PREPLY = ("🗣️ Want to actually speak a new language? Learn with a real tutor on Preply: "
          "https://preply.sjv.io/OYPooK (affiliate link, it supports the channel)\n\n")
STEPS = ["spec", "fetch", "langid", "audio", "photos", "entry", "voices", "wojaks", "stills", "render", "thumb", "meta", "deliver"]
LOG = None


class Stop(Exception):
    pass


def log(msg):
    print(msg, flush=True)
    with open(LOG, "a", encoding="utf8", newline="\n") as f:
        f.write(time.strftime("%H:%M:%S ") + msg + "\n")


def stop(n, why):
    raise Stop(f"STOP step {n}: {why}")


def free_gb():
    return shutil.disk_usage(L).free / 1e9


def chromium_env():
    env = dict(os.environ)
    if "CHROMIUM" not in env:
        c = sorted(glob.glob(os.path.join(os.environ.get("LOCALAPPDATA", ""), "ms-playwright", "chromium-*", "chrome-win64", "chrome.exe")))
        if c:
            env["CHROMIUM"] = c[-1]
    return env


def get(url, raw=False):
    for t in range(8):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
            return r if raw else json.loads(r)
        except Exception as e:  # Commons answers 429 when hit fast: back off
            log(f"  retry {t + 1}: {e}")
            time.sleep(8 * (t + 1))
    raise RuntimeError("download failed: " + url)


def api(**p):
    return get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({**p, "format": "json"}))


def strip_html(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def node_videos():
    r = subprocess.run(["node", "-e", "import('./videos.mjs').then(m=>console.log(JSON.stringify(m.VIDEOS)))"], capture_output=True, text=True, encoding="utf8")
    if r.returncode:
        raise RuntimeError("videos.mjs does not load:\n" + r.stderr[-1500:])
    return json.loads(r.stdout)


def ff_loud(path):
    r = subprocess.run(["ffmpeg", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True, encoding="utf8", errors="replace")
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    return float(m[-1]) if m else None


def ff_silences(path, db=-45, d=2.0):
    r = subprocess.run(["ffmpeg", "-i", path, "-af", f"silencedetect=n={db}dB:d={d}", "-f", "null", "-"], capture_output=True, text=True, encoding="utf8", errors="replace")
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    durs = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", r.stderr)]
    return [(e - d_, e) for e, d_ in zip(ends, durs)]


def duration(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip())


def sheet(frames, out, cols=3, w=640):
    from PIL import Image
    ims = [Image.open(f) for f in frames]
    h = int(w * ims[0].height / ims[0].width)
    o = Image.new("RGB", (w * cols, h * ((len(ims) + cols - 1) // cols)), "white")
    for i, im in enumerate(ims):
        o.paste(im.convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    o.save(out, quality=82)


# ---------------------------------------------------------------- steps
def s_spec(S, n):
    need = ["key", "title", "part", "items", "thumb", "meta"]
    miss = [k for k in need if k not in S]
    if miss:
        stop(n, f"spec misses {miss}")
    names = [it["name"] for it in S["items"]]
    if len(set(names)) != len(names):
        stop(n, "a language appears twice in this video")
    for it in S["items"]:
        for k in ["name", "source", "src_key", "start", "voice", "flag", "speakers", "photo_file", "photo_key", "place", "cards", "wojak"]:
            if k not in it:
                stop(n, f"{it.get('name')}: missing '{k}'")
        if it["voice"] not in ("m", "f"):
            stop(n, f"{it['name']}: voice must be m or f (confirm from the video/file page, not pitch)")
        if len(it["cards"]) != 3:
            stop(n, f"{it['name']}: needs 3 cards (one claim each)")
        if any(c.count("'") % 2 for c in it["cards"]):
            stop(n, f"{it['name']}: odd number of ' in a card: highlights are 'quoted', use ’ inside names (Vera’a)")
        for c in it["cards"]:
            if "'" not in c:
                log(f"  WARN {it['name']}: card without a 'highlighted' word: {c[:60]}")
        if it["flag"] and not os.path.exists(f"node_modules/flag-icons/flags/4x3/{it['flag']}.svg"):  # null = no flag (conlangs)
            stop(n, f"{it['name']}: no flag icon '{it['flag']}'")
    txt = json.dumps(S["meta"], ensure_ascii=False) + json.dumps([it["cards"] for it in S["items"]], ensure_ascii=False)
    if "<" in txt or ">" in txt:
        stop(n, "YouTube rejects < and > in the description: write 'fewer than' / 'up to'")
    # never reuse a language the channel already featured in ANY video (owner, 2026-12-09:
    # "I need a video with new languages"); aliases list other names of the same language
    series = S.get("series") or re.sub(r"\d+$", "", S["key"])
    vids = node_videos()
    used = {}
    for k, v in vids.items():
        if k != S["key"]:
            for it in v.get("items", []):
                used.setdefault(it["name"].lower(), k)
    dup = [f"{x} (in {used[a]})" for it in S["items"] for x in [it["name"]]
           for a in [x.lower()] + [y.lower() for y in it.get("aliases", [])] if a in used]
    if dup and S.get("allow_reused"):
        # owner exception, e.g. 2026-12-10: Easiest/Hardest Languages be like follow a viral format whose
        # famous languages are already on the channel; never within the same series
        same = [f"{x} (in {used[a]})" for it in S["items"] for x in [it["name"]]
                for a in [x.lower()] + [y.lower() for y in it.get("aliases", [])]
                if a in used and re.sub(r"\d+$", "", used[a]) == series]
        if same:
            stop(n, "already used in this series: " + ", ".join(dict.fromkeys(same)))
        log(f"  reused languages allowed ({S['allow_reused']}): " + ", ".join(dict.fromkeys(dup)))
    elif dup:
        stop(n, "already used on the channel: " + ", ".join(dict.fromkeys(dup)) + " (pick languages never featured before)")
    if free_gb() < 3:
        stop(n, f"only {free_gb():.1f} GB free on C: (need ~3 GB). Free your own files or ask the user; never delete other sessions' files")
    log(f"  {len(names)} languages, series '{series}', {free_gb():.0f} GB free")


def s_fetch(S, n):
    src = S["src_dir"]
    os.makedirs(src, exist_ok=True)
    mp = os.path.join(src, "meta.json")
    meta = json.load(open(mp, encoding="utf8")) if os.path.exists(mp) else {}
    for it in S["items"]:
        k, f = it["src_key"], it["source"]
        dst = os.path.join(src, k + ".webm")
        if k in meta and meta[k].get("file") == f and os.path.exists(dst):
            continue
        j = api(action="query", titles="File:" + f, prop="videoinfo", viprop="url|extmetadata|derivatives|size")
        pg = list(j["query"]["pages"].values())[0]
        if "videoinfo" not in pg:
            stop(n, f"{it['name']}: Commons file not found: {f} (copy the exact title from the file page)")
        vi = pg["videoinfo"][0]
        em = vi["extmetadata"]
        ders = [d for d in vi.get("derivatives", []) if "240p.vp9" in d["src"]] or [d for d in vi.get("derivatives", []) if "360p" in d["src"]]
        url = ders[0]["src"] if ders else vi["url"]
        open(dst, "wb").write(get(url, True))
        meta[k] = {"file": f, "license": em.get("LicenseShortName", {}).get("value", ""), "artist": strip_html(em.get("Artist", {}).get("value", "")),
                   "dur": vi.get("duration"), "src": url, "desc": strip_html(em.get("ImageDescription", {}).get("value", ""))[:600]}
        json.dump(meta, open(mp, "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
        log(f"  {it['name']}: {meta[k]['license']}, {meta[k]['dur']} s")
        time.sleep(3)
    for it in S["items"]:
        m = meta[it["src_key"]]
        if m.get("dur") and it["start"] + it.get("clip_len", S["clip_len"]) > float(m["dur"]) + 0.5:
            stop(n, f"{it['name']}: start {it['start']} + {it.get('clip_len', S['clip_len'])} s is past the end ({m['dur']} s)")
    # one frame per speaker, to confirm gender/person by eye (pitch alone fails between ~160 and 210 Hz)
    frames = []
    for it in S["items"]:
        fr = f"out/_{S['key']}_spk_{it['src_key']}.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(it["start"] + 5), "-i", os.path.join(src, it["src_key"] + ".webm"), "-frames:v", "1", "-vf", "scale=640:-2", fr])
        if os.path.exists(fr):
            frames.append(fr)
    if frames:
        sheet(frames, f"out/{S['key']}_speakers.jpg")
        [os.remove(f) for f in frames]
        log(f"  speaker frames -> out/{S['key']}_speakers.jpg (check every Wojak gender against it)")


def s_langid(S, n):
    import numpy as np
    from faster_whisper import WhisperModel
    m = WhisperModel("small", device="cpu", compute_type="int8")
    rep, bad = [], []
    for it in S["items"]:
        a = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(it["start"]), "-t", str(it.get("clip_len", S["clip_len"])), "-i", os.path.join(S["src_dir"], it["src_key"] + ".webm"),
                            "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
        x = np.frombuffer(a, np.float32)
        w = len(x) // 3
        langs = []
        for i in range(3):
            seg = x[i * w:(i + 1) * w]
            s, info = m.transcribe(seg, beam_size=2)
            txt = "".join(z.text for z in s)[:90]
            langs.append(f"{info.language}:{info.language_probability:.2f}")
            if info.language == "en" and info.language_probability > 0.6 and not it.get("allow_en"):
                bad.append(f"{it['name']} part {i + 1} sounds English ({txt.strip()})")
            rep.append(f"  {it['name']:16s} {i + 1}/3 {info.language} {info.language_probability:.2f} | {txt}")
        sil = [s_ for s_ in ff_silences(os.path.join(S["src_dir"], it["src_key"] + ".webm").replace("\\", "/"), -40, 2.0) if s_[1] > it["start"] and s_[0] < it["start"] + it.get("clip_len", S["clip_len"])]
        if sil:
            bad.append(f"{it['name']}: silence of 2+ s inside the clip at {[round(a_, 1) for a_, _ in sil]}")
    for r in rep:
        log(r)
    if bad:
        stop(n, "; ".join(bad) + ". Move 'start' (or set allow_en: true for an English-based creole after listening)")
    log("  note: Whisper has no model for many small languages; garbage text there is normal. English text in a creole is a translation, listen.")


def s_audio(S, n):
    out = f"cache/audio/{S['key']}"
    os.makedirs(out, exist_ok=True)
    meta = json.load(open(os.path.join(S["src_dir"], "meta.json"), encoding="utf8"))
    LEN = S["clip_len"]
    manifest, lines = {}, [f"Audio credits ({S['title']}, {S['part']})", ""]
    for it in S["items"]:
        LEN = it.get("clip_len", S["clip_len"])  # per-item clip length (a speaker with long pauses)
        dst = os.path.join(out, fa.slug(it["name"]) + ".wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(it["start"]), "-t", str(LEN + 1), "-i", os.path.join(S["src_dir"], it["src_key"] + ".webm"), "-vn", "-af",
                        f"aresample=48000,pan=stereo|c0=c0|c1=c0,loudnorm=I=-17:TP=-2,apad,atrim=0:{LEN},afade=t=in:d=0.15,afade=t=out:st={LEN - 0.6}:d=0.6",
                        "-ar", str(fa.SR), dst], check=True)
        m = meta[it["src_key"]]
        artist = it.get("artist") or ("Wikitongues" if "WIKITONGUES" in m["file"].upper() else m["artist"] or "unknown")
        page = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote("File:" + m["file"].replace(" ", "_"))
        manifest[it["name"]] = {"sig": f"{S['key']}|{it['name']}", "start": 0, "captions": [],
                                "credits": [{"title": "File:" + m["file"], "artist": artist, "license": m["license"], "page": page}]}
        lines.append(f'{it["name"]}: "{m["file"].rsplit(".", 1)[0]}" by {artist}, {m["license"]}, via Wikimedia Commons, {page}')
    json.dump(manifest, open(os.path.join(out, "manifest.json"), "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
    open(f"out/{S['key']}_credits.txt", "w", encoding="utf8", newline="\n").write("\n".join(lines) + "\n")
    log(f"  {len(S['items'])} clips of {LEN} s -> {out}, credits -> out/{S['key']}_credits.txt")


def s_photos(S, n):
    cp = S["photo_credits"]
    cr = json.load(open(cp, encoding="utf8")) if os.path.exists(cp) else {}
    want = [(it["photo_key"], it["photo_file"]) for it in S["items"]] + [(S["thumb"]["photo_key"], S["thumb"]["photo_file"])]
    # optional "photo_artist": when Commons has no Artist field, the author named on the file page (wikitext)
    override = {it["photo_key"]: it["photo_artist"] for it in S["items"] + [S["thumb"]] if it.get("photo_artist")}
    for k, f in want:
        dst = f"cache/photos/{k}.jpg"
        if os.path.exists(dst) and cr.get(k, {}).get("file") == f:
            continue
        j = api(action="query", titles="File:" + f, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1920)
        pg = list(j["query"]["pages"].values())[0]
        if "imageinfo" not in pg:
            stop(n, f"photo not found on Commons: {f}")
        ii = pg["imageinfo"][0]
        if ii.get("width", 0) < 1200:
            log(f"  WARN {k}: only {ii.get('width')} px wide (looks soft full-screen)")
        em = ii["extmetadata"]
        open(dst, "wb").write(get(ii.get("thumburl") or ii["url"], True))
        cr[k] = {"file": f, "artist": override.get(k) or strip_html(em.get("Artist", {}).get("value", "")), "license": em.get("LicenseShortName", {}).get("value", ""), "page": ii["descriptionurl"]}
        json.dump(cr, open(cp, "w", encoding="utf8", newline="\n"), indent=1, ensure_ascii=False)
        log(f"  {k}: {cr[k]['artist']}, {cr[k]['license']}")
        time.sleep(3)
    for k, _ in want:
        c = cr[k]
        if not c["artist"] or not c["license"]:
            stop(n, f"photo {k} has no artist/licence on Commons: pick another photo (every photo must be credited)")
    frames = [f"cache/photos/{k}.jpg" for k, _ in want]
    sheet(frames, f"out/{S['key']}_photos.jpg", cols=3, w=480)
    log(f"  photo sheet -> out/{S['key']}_photos.jpg (look at it: landscapes, no maps/satellite unless nothing else)")


def entry_obj(S):
    items = []
    for it in S["items"]:
        items.append({"name": it["name"], "wojak": it["wojak"], "flag": it["flag"], "speakers": it["speakers"], "scene": S.get("scene", "faroe"), "loc": None,
                      "photo": it["photo_key"], "place": it["place"], "photoPos": it.get("photoPos", "50% 50%"), "cards": it["cards"],
                      "audio": {"file": f"cache/audio/{S['key']}/{fa.slug(it['name'])}.wav", "start": 0, "voice": it["voice"]}})
    return {"title": S["title"], "part": S["part"], "layout": "story", "fullClip": True, "counterLabel": S.get("counterLabel", "speakers"),
            "accent": S.get("accent", "#0077b6"), "items": items,
            # narrated (spec items have "narr"): run tools/story_tts.py <key> before step 9 (render.mjs needs narr.json)
            **({"narrated": True} if any(it.get("narr") for it in S["items"]) else {}),
            # "Can Almost Understand" series: translation card only after the clip ends
            **({"reveal": True} if S.get("reveal") else {})}


def s_entry(S, n):
    k = S["key"]
    block = f"// AUTO {k} start (tools/run_story.py, specs/{k}.json)\nVIDEOS[{json.dumps(k)}] = {json.dumps(entry_obj(S), ensure_ascii=False, indent=1)};\n// AUTO {k} end\n"
    src = open("videos.mjs", encoding="utf8").read()
    pat = re.compile(rf"// AUTO {re.escape(k)} start.*?// AUTO {re.escape(k)} end\n", re.S)
    if pat.search(src):
        src = pat.sub(lambda _: block, src)
    elif re.search(rf"^  {re.escape(k)}: \{{", src, re.M):
        log(f"  {k} is already hand-written in videos.mjs: leaving it as it is")
        src = None
    else:
        src = src.rstrip("\n") + "\n" + block
    if src is not None:
        open("videos.mjs", "w", encoding="utf8", newline="\n").write(src)
    v = node_videos().get(k)
    if not v:
        stop(n, f"VIDEOS.{k} missing after writing")
    for it in v["items"]:
        f = (it.get("audio") or {}).get("file")
        if not f or not os.path.exists(f):
            stop(n, f"{it['name']}: audio file {f} missing: the clip name must match the item name (fa.slug)")
        if not os.path.exists(f"cache/photos/{it['photo']}.jpg"):
            stop(n, f"{it['name']}: photo {it['photo']} missing")
    log(f"  VIDEOS.{k} loads, {len(v['items'])} items, all clips and photos present")


def s_voices(S, n):
    r = subprocess.run([sys.executable, "-X", "utf8", "analyze_audio.py", S["key"]], capture_output=True, text=True, encoding="utf8")
    if r.returncode:
        stop(n, "analyze_audio.py failed: " + r.stderr[-400:])
    a = json.load(open(f"cache/audio/{S['key']}/analysis.json", encoding="utf8"))
    bad = []
    for it in S["items"]:
        x = a.get(it["name"])
        if not x:
            stop(n, f"{it['name']}: no analysis (clip name mismatch?)")
        guess = "m" if x["f0"] < 165 else "f"
        sure = x["f0"] < 150 or x["f0"] > 215
        tag = "" if guess == it["voice"] or it.get("voice_checked") else ("  MISMATCH" if sure else "  (pitch unsure, trust the video)")
        log(f"  {it['name']:16s} f0 {x['f0']:4d} Hz  speech ends {x['end']:5.1f}s  spec voice {it['voice']}{tag}")
        if tag == "  MISMATCH":
            bad.append(f"{it['name']} pitch {x['f0']} Hz vs voice '{it['voice']}'")
        if x["end"] < it.get("clip_len", S["clip_len"]) - 4:
            bad.append(f"{it['name']} speech stops at {x['end']} s")
    if bad:
        stop(n, "; ".join(bad) + f". Look at out/{S['key']}_speakers.jpg; fix voice/start in the spec, --from 4")


CODEX = ("Use your image generation tool to create this image, then save it in the current directory as {n}.png (square 1:1, transparent background PNG, "
         "highest quality). Copy the image file the tool produced; never paste base64 into a shell command. Prompt: Classic Wojak meme line-art style "
         "character, head and shoulders portrait, clean black outlines with flat colours, transparent background, no text, nothing in the hands. {p}.")


def cut_white(src, dst):
    import numpy as np
    from PIL import Image
    from scipy import ndimage
    im = np.array(Image.open(src).convert("RGB")).astype(int)
    lab, _ = ndimage.label(im.min(axis=2) > 232)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = ndimage.binary_dilation(np.isin(lab, list(edge)), iterations=1)
    a = ndimage.gaussian_filter(np.where(bg, 0, 255).astype(float), 0.6).clip(0, 255).astype(np.uint8)
    Image.fromarray(np.dstack([im.astype(np.uint8), a]), "RGBA").save(dst)


def s_wojaks(S, n):
    gen = f"cache/{S['key']}/gen"
    inc = f"incoming/wojaks"
    os.makedirs(gen, exist_ok=True)
    todo = [it for it in S["items"] if not os.path.exists(f"wojaks/{it['wojak']}.png")]
    # 1) PNGs dropped in incoming/wojaks (ChatGPT web, white background): cut out the background
    for it in list(todo):
        p = f"{inc}/{it['wojak']}.png"
        if os.path.exists(p):
            cut_white(p, f"wojaks/{it['wojak']}.png")
            log(f"  {it['wojak']}: cut from {p}")
            todo.remove(it)
    # 2) Codex CLI for the rest
    limit = False
    for it in todo:
        if "wojak_prompt" not in it:
            stop(n, f"{it['name']}: no wojak_prompt (age, skin, hair, clothes from the speaker frame + 'calm, friendly, gentle smile')")
        if limit:
            continue
        logf = os.path.join(gen, f"_codex_{it['wojak']}.log")
        for _ in range(2):
            with open(logf, "w", encoding="utf8", newline="\n") as lf:
                subprocess.run([shutil.which("codex") or "codex", "exec", "--skip-git-repo-check", "-s", "workspace-write", CODEX.format(n=it["wojak"], p=it["wojak_prompt"])],
                               cwd=gen, stdin=subprocess.DEVNULL, stdout=lf, stderr=subprocess.STDOUT)
            if os.path.exists(os.path.join(gen, it["wojak"] + ".png")):
                break
            if "usage limit" in open(logf, encoding="utf8", errors="replace").read():
                limit = True
                break
        g = os.path.join(gen, it["wojak"] + ".png")
        if os.path.exists(g):
            from PIL import Image
            im = Image.open(g)
            if im.mode == "RGBA" and im.getpixel((3, 3))[3] == 0:
                shutil.copy(g, f"wojaks/{it['wojak']}.png")
            else:
                cut_white(g, f"wojaks/{it['wojak']}.png")
            log(f"  {it['wojak']}: Codex")
    left = [it for it in S["items"] if not os.path.exists(f"wojaks/{it['wojak']}.png")]
    if left:
        lst = "; ".join(f"{it['wojak']} = {it.get('wojak_prompt', '?')}" for it in left)
        why = "Codex usage limit" if limit else "Codex did not save the image"
        stop(n, f"{why}. Make these in ChatGPT web (Chrome, clear the prompt box first, white background), save as {inc}/<id>.png, then --from 8: {lst}")
    frames = [f"wojaks/{it['wojak']}.png" for it in S["items"]]
    from PIL import Image
    tmp = []
    for f in frames:  # flatten on grey for the sheet
        im = Image.open(f).convert("RGBA")
        bg = Image.new("RGBA", im.size, (200, 200, 200, 255))
        bg.alpha_composite(im)
        t = f"out/_{os.path.basename(f)}"
        bg.convert("RGB").save(t)
        tmp.append(t)
    sheet(tmp, f"out/{S['key']}_wojaks.jpg", cols=4, w=320)
    [os.remove(t) for t in tmp]
    log(f"  all Wojaks present -> out/{S['key']}_wojaks.jpg (gender must match out/{S['key']}_speakers.jpg)")


def s_stills(S, n):
    r = subprocess.run(["node", "render.mjs", S["key"], "--still", "9"], env=chromium_env(), capture_output=True, text=True, encoding="utf8", errors="replace")
    if r.returncode:
        stop(n, "still render failed: " + r.stderr[-600:])
    fr = sorted(glob.glob(f"out/{S['key']}_[0-9][0-9]_9s.png"))
    if len(fr) != len(S["items"]):
        stop(n, f"{len(fr)} stills for {len(S['items'])} items (an item was skipped: '{r.stdout[-300:]}')")
    sheet(fr, f"out/{S['key']}_stills.jpg", cols=4, w=480)
    [os.remove(f) for f in glob.glob(f"out/{S['key']}_[0-9][0-9]_*s.png")]
    log(f"  stills -> out/{S['key']}_stills.jpg (check text fits, flags, photos, Wojak gender)")


def s_render(S, n):
    if free_gb() < 2:
        stop(n, f"only {free_gb():.1f} GB free; the render needs ~1-2 GB. Follow pc-job-queue; never delete other sessions' files")
    log("  rendering (follow pc-job-queue first if other sessions run heavy jobs) ...")
    r = subprocess.run(["node", "render.mjs", S["key"], "--workers", "2"], env=chromium_env(), capture_output=True, text=True, encoding="utf8", errors="replace")
    open(f"out/{S['key']}_render.log", "w", encoding="utf8", newline="\n").write(r.stdout + r.stderr)
    mp4 = f"out/{S['key']}.mp4"
    if r.returncode or not os.path.exists(mp4):
        stop(n, f"render failed (see out/{S['key']}_render.log): {r.stderr.strip()[-300:]}")
    if "skipping" in r.stdout:
        stop(n, "render skipped an item: " + ", ".join(re.findall(r"skipping [^\n]*", r.stdout)))
    tl = json.load(open(f"out/{S['key']}_timeline.json", encoding="utf8"))
    d = duration(mp4)
    lufs = ff_loud(mp4)
    sil = [s for s in ff_silences(mp4) if 4 < s[1] < d - 5]
    log(f"  {d:.1f} s, {lufs} LUFS, {len(tl) - 2} items, silences inside: {[(round(a), round(b)) for a, b in sil]}")
    bad = []
    if len(tl) - 2 != len(S["items"]):
        bad.append(f"timeline has {len(tl) - 2} items")
    if lufs is None or not -18.5 <= lufs <= -14.5:
        bad.append(f"loudness {lufs} LUFS (want about -17)")
    if S.get("reveal"):  # reveal videos: ~7 s of quiet after each clip while the translation card is read
        sil = [x for x in sil if x[1] - x[0] > 8.0]
    if sil:
        bad.append(f"silence inside the video at {sil}")
    frames = []
    for i, row in enumerate(tl[:-1]):
        f = f"out/_qc{i}.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(row["start"] + (1.5 if i == 0 else 12)), "-i", mp4, "-frames:v", "1", "-vf", "scale=640:360", f])
        frames.append(f)
    sheet(frames, f"out/{S['key']}_qc.jpg")
    [os.remove(f) for f in frames]
    shutil.rmtree(f"cache/clips/{S['key']}", ignore_errors=True)  # disk is tight on this PC
    if bad:
        stop(n, "; ".join(bad))
    log(f"  QC frames -> out/{S['key']}_qc.jpg; clip cache deleted")


def s_thumb(S, n):
    T = S["thumb"]
    k = S["key"]
    src = open("thumb_photo.mjs", encoding="utf8").read()
    cr = json.load(open(S["photo_credits"], encoding="utf8"))[T["photo_key"]]
    credit = f'  {T["photo_key"]}: {json.dumps(T.get("credit_place", T["photo_key"]) + ": photo by " + cr["artist"] + ", " + cr["license"] + ", via Wikimedia Commons", ensure_ascii=False)},\n'
    if f"  {T['photo_key']}:" not in src:
        src = src.replace("export const PHOTO_CREDITS = {\n", "export const PHOTO_CREDITS = {\n" + credit, 1)
    line = f'  {k}: {{ part: {json.dumps(S["part"].upper())}, name: {json.dumps(T["name"], ensure_ascii=False)}, photo: "{T["photo_key"]}", pos: "{T.get("pos", "50% 50%")}", flag: "{T["flag"]}", hook: {json.dumps(T["hook"], ensure_ascii=False)} }},\n'
    if re.search(rf"^  {re.escape(k)}: \{{", src, re.M):
        src = re.sub(rf"^  {re.escape(k)}: \{{.*\n", lambda _: line, src, count=1, flags=re.M)
    else:
        src = src.replace("const T = {\n", "const T = {\n" + line, 1)
    open("thumb_photo.mjs", "w", encoding="utf8", newline="\n").write(src)
    shutil.copy(f"wojaks/{T['wojak_from']}.png", f"wojaks/{k}.png")
    r = subprocess.run(["node", "thumb_photo.mjs", k], env=chromium_env(), capture_output=True, text=True, encoding="utf8", errors="replace")
    if r.returncode or not os.path.exists(f"out/brand/thumbP_{k}.png"):
        stop(n, "thumbnail failed: " + r.stderr[-400:])
    if len(T["hook"]) != 2:
        stop(n, "hook must be 2 short lines (red with white outline is automatic)")
    log(f"  thumbnail -> out/brand/thumbP_{k}.png (send it to the owner for approval)")


def s_meta(S, n):
    SYN = "Yes (AI narration voice; every language you hear is a real recording)" if any(it.get("narr") for it in S["items"]) else "No (all real recordings)"
    k, M = S["key"], S["meta"]
    tl = json.load(open(f"out/{k}_timeline.json", encoding="utf8"))
    sp = {it["name"]: it.get("chapter_speakers", it["speakers"]) for it in S["items"]}
    fmt = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
    ch = "\n".join(f"{fmt(r['start'])} {r['name'].capitalize() if r['name'] in ('intro', 'outro') else r['name']}" + (f" ({sp[r['name']]})" if r["name"] in sp else "") for r in tl)
    cr = [l for l in open(f"out/{k}_credits.txt", encoding="utf8").read().splitlines()[2:] if l]
    pc = json.load(open(S["photo_credits"], encoding="utf8"))
    photos = [f"- {it['place']}: photo by {pc[it['photo_key']]['artist']}, {pc[it['photo_key']]['license']}, via Wikimedia Commons" for it in S["items"]]
    T = S["thumb"]
    photos.append(f"- Thumbnail: {T.get('credit_place', T['photo_key'])}: photo by {pc[T['photo_key']]['artist']}, {pc[T['photo_key']]['license']}, via Wikimedia Commons")
    title = f"{S['title']} ({S['part']})" if S["part"] else S["title"]  # one-off videos keep the exact title (owner, 2026-12-14)
    desc = (PREPLY + M["hook"] + "\n\n" + M.get("question", "Which language should come next? Tell us in the comments 👇") +
            ("\n" + M["playlist_line"] if M.get("playlist_line") else "") + "\n\n" + ch + "\n\n" +
            M.get("note", "Speaker numbers are estimates; sources vary.") + "\n\nRECORDINGS (via Wikimedia Commons)\n" + "\n".join("- " + l for l in cr) +
            "\n\nPHOTOS (via Wikimedia Commons)\n" + "\n".join(photos) + "\n\n" + M.get("hashtags", "#languages #linguistics"))
    tags = ", ".join(M["tags"])
    if "<" in desc or ">" in desc or len(desc) > 5000 or len(title) > 100 or len(tags) > 500:
        stop(n, f"metadata limits: title {len(title)}/100, description {len(desc)}/5000, tags {len(tags)}/500, no < or >")
    md = (f"# YouTube metadata: {title}\n\n## Title\n{title}\n\n## Description\n{desc}\n\n## Tags\n{tags}\n\n## Settings\n- Category: Education\n- Made for kids: No\n"
          f"- Altered or synthetic content: {SYN}\n- Ad suitability: None of the above\n- Monetisation: On\n"
          f"- Thumbnail: lingo/videos/{S['file_stem']}_thumb.png\n" + (f"- Playlist: {M['playlist']}\n" if M.get("playlist") else "") +
          "- End screen: 1 video, 1 subscribe\n- Upload: Private first; Public only with the owner's OK\n")
    os.makedirs("meta", exist_ok=True)
    for name, c in [(f"{k}.md", md), (f"{k}_title.txt", title + "\n"), (f"{k}_description.txt", desc + "\n"), (f"{k}_tags.txt", tags + "\n")]:
        open("meta/" + name, "w", encoding="utf8", newline="\n").write(c)
    log(f"  meta/{k}.md + _title/_description/_tags.txt (description {len(desc)} chars)\n" + ch)


def s_deliver(S, n):
    k, stem = S["key"], S["file_stem"]
    mp4 = f"out/{k}.mp4"
    if os.path.exists(mp4):
        shutil.move(mp4, f"videos/{stem}.mp4")
    if not os.path.exists(f"videos/{stem}.mp4"):
        stop(n, "no video to deliver (run step 10)")
    shutil.copy(f"out/brand/thumbP_{k}.png", f"videos/{stem}_thumb.png")
    gi = open(".gitignore", encoding="utf8").read()
    if f"videos/{stem}.mp4" not in gi:
        open(".gitignore", "a", encoding="utf8", newline="\n").write(f"\nvideos/{stem}.mp4\n")
    files = [f"specs/{k}.json", "videos.mjs", "thumb_photo.mjs", ".gitignore", f"meta/{k}.md", f"meta/{k}_title.txt", f"meta/{k}_description.txt", f"meta/{k}_tags.txt",
             f"out/{k}_credits.txt", f"videos/{stem}_thumb.png", f"wojaks/{k}.png"] + [f"wojaks/{it['wojak']}.png" for it in S["items"]]
    forced = [f"out/{k}_timeline.json", f"cache/audio/{k}", S["photo_credits"], os.path.join(S["src_dir"], "meta.json")] + \
             [f"cache/photos/{it['photo_key']}.jpg" for it in S["items"]] + [f"cache/photos/{S['thumb']['photo_key']}.jpg"]
    log(f"  videos/{stem}.mp4 ({os.path.getsize(f'videos/{stem}.mp4') / 1e6:.0f} MB) + _thumb.png")
    log("  commit (check `git diff videos.mjs thumb_photo.mjs` first: other sessions may have uncommitted lines there):\n"
        f"    git add {' '.join(files)}\n    git add -f {' '.join(forced)}")


FUN = [s_spec, s_fetch, s_langid, s_audio, s_photos, s_entry, s_voices, s_wojaks, s_stills, s_render, s_thumb, s_meta, s_deliver]


def main():
    global LOG
    ap = argparse.ArgumentParser()
    ap.add_argument("key")
    ap.add_argument("--from", dest="frm", type=int, default=1)
    ap.add_argument("--to", type=int, default=len(STEPS))
    ap.add_argument("--only", type=int)
    a = ap.parse_args()
    S = json.load(open(f"specs/{a.key}.json", encoding="utf8"))
    S.setdefault("key", a.key)
    series = S.get("series") or re.sub(r"\d+$", "", S["key"])
    S.setdefault("clip_len", 25.0)
    S.setdefault("src_dir", f"cache/{series}/src")
    S.setdefault("photo_credits", f"cache/{series}/photo_credits.json")
    S.setdefault("file_stem", re.sub(r"[^a-z0-9]+", "_", f"{S['title']} {S['part']}".lower()).strip("_"))
    os.makedirs("out", exist_ok=True)
    LOG = f"out/{S['key']}_run.log"
    lo, hi = (a.only, a.only) if a.only else (a.frm, a.to)
    for i in range(lo, hi + 1):
        log(f"step {i} {STEPS[i - 1]}")
        try:
            FUN[i - 1](S, i)
        except Stop as e:
            log(str(e))
            sys.exit(1)
    log(f"done steps {lo}-{hi}")


if __name__ == "__main__":
    main()
