# Rebuild the gitignored assets of the Finland Swedish long-form on a new machine.
#   python longform/finland/fetch_assets.py        (run from lingo/; resumable, skips files that exist)
# Writes incoming/longform_finland/ (recordings), incoming/longform_finland/img/ (+ meta.json),
# incoming/malta3/score/ (+ meta.json). Sources: Wikimedia Commons (licences below).
import json, os, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LINGO = os.path.abspath(os.path.join(HERE, "..", ".."))
INC = os.path.join(LINGO, "incoming", "longform_finland")
IMG = os.path.join(INC, "img")
SCORE = os.path.join(LINGO, "incoming", "malta3", "score")
UA = {"User-Agent": "lingo-longform-fetch/1.0 (asset rebuild script)"}

# name: (Commons file, thumb width, what, artist, licence)
IMAGES = {
    "doc_1323.jpg": ("Dogovor-1323.jpg", 2000, "Treaty of Nöteborg (1323), later Russian copy", "unknown author", "Public domain"),
    "doc_1809.jpg": ("Treaty of Fredrikshamn last page signatures.jpg", 2000, "Treaty of Fredrikshamn (Hamina), 1809, last page with signatures",
                     "signed by Nikolai Rumyantsev and David Alopaeus for Russia, Curt von Stedingk for Sweden", "Public domain"),
    "doc_1863.jpg": ("Kieliasetus1863a.jpg", 2000, "Language Decree of 1863 (Suomen Suuriruhtinanmaan Asetus-Kokous No 26)", "Alexander II of Russia", "Public domain"),
    "doc_saima.jpg": ("Saima First Issue.png", 1800, "Saima, first issue, 4 January 1844", "J. V. Snellman (editor)", "Public domain"),
    "doc_hbl.jpg": ("Husis No 1.jpg", 1800, "Hufvudstadsbladet No 1, 1864", "unknown author", "Public domain"),
    "doc_kalevala.jpg": ("Kalevala1.jpg", 1800, "Kalevala, title page of the 1835 edition", "Elias Lönnrot", "Public domain"),
    "p_lonnrot.jpg": ("Elias Lönnrot portrait.jpg", 800, "Elias Lönnrot", "unknown author", "Public domain"),
    "p_snellman.jpg": ("JV Snellman (Nylander) 1849.jpg", 800, "J. V. Snellman, 1849", "Oskar Nylander", "Public domain"),
    "p_runeberg.jpg": ("Johan Ludvig Runeberg 1863.jpg", 800, "Johan Ludvig Runeberg, 1863", "Jonnmann (Wikimedia Commons)", "CC BY 3.0"),
    "p_jansson.jpg": ("Tove Jansson 1956.jpg", 960, "Tove Jansson, 1956", "Reino Loppinen", "Public domain"),
    "sign_docksgatan.jpg": ("Bilingual street sign of Telakkakatu in Punavuori, Helsinki, Finland, 2021.jpg", 1920,
                            "Bilingual street sign Telakkakatu / Docksgatan, Helsinki", "Coen", "CC BY-SA 4.0"),
    "pl_stockholm.jpg": ("Suecia 1-013 ; Stockholm från öster.jpg", 1920, "Stockholm from the east (Suecia antiqua et hodierna, about 1690)", "Willem Swidde", "Public domain"),
    "pl_turku.jpg": ("B Reinhold Åbo slott och Auras mynning.jpg", 1920, "Turku Castle and the mouth of the Aura (En resa i Finland, 1870s)", "Bernhard Reinhold", "Public domain"),
    "pl_eckero.jpg": ("Eckero post och tullhus.jpg", 1920, "Eckerö post and customs house, Åland", "Vhnk", "CC BY-SA 4.0"),
    "pl_helsingfors.jpg": ("B Reinhold Helsingfors hamn.jpg", 1920, "Helsingfors harbour (En resa i Finland, 1870s)", "Bernhard Reinhold", "Public domain"),
    "pl_helsinki1900.jpg": ("Monument of Alexander II, Helsingfors, Russia, i.e., Helsinki, Finland-LCCN2001697411.jpg", 1920,
                            "Monument of Alexander II, Helsinki (photochrom print, 1890s, Library of Congress)", "Photochrom Print Collection", "Public domain"),
    "pl_narpes.jpg": ("Närpes church.jpg", 1920, "Närpes church", "Tomisti", "CC BY-SA 3.0"),
}
JANSSON_FACE = (232, 290, 515, 60)  # crop w, h, x, y on the Jansson photo scaled to 960 wide -> p_jansson_face.jpg


def get(url, dest=None, tries=6):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
                data = r.read()
            if dest:
                with open(dest + ".part", "wb") as f: f.write(data)
                os.replace(dest + ".part", dest)
            return data
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            wait = int(e.headers.get("Retry-After") or 10 * (i + 1)); print(f"  429, waiting {wait}s"); time.sleep(wait)


STD = [960, 1280, 1920]  # Commons only serves standard thumbnail widths to scripts (others and originals: HTTP 429), see w.wiki/GHai


def thumb_url(title, width):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|size", "titles": "File:" + title})
    pages = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"]
    ii = next(iter(pages.values()))["imageinfo"][0]
    w = max([x for x in STD if x <= max(width, STD[0]) and x < ii["width"]] or [STD[0]])
    orig = ii["url"].split("?")[0]
    head, name = orig.rsplit("/", 1)
    return head.replace("/commons/", "/commons/thumb/") + f"/{name}/{w}px-{name}"

def main():
    os.makedirs(IMG, exist_ok=True); os.makedirs(SCORE, exist_ok=True)
    # recordings
    for name, m in json.load(open(os.path.join(INC, "meta.json"), encoding="utf-8")).items():
        dest = os.path.join(INC, name)
        if not os.path.exists(dest): print("rec", name); get(m["url"].split("?")[0], dest); time.sleep(1)
    # images
    meta = {}
    for name, (title, w, what, artist, lic) in IMAGES.items():
        dest = os.path.join(IMG, name)
        if not os.path.exists(dest): print("img", name); get(thumb_url(title, w), dest); time.sleep(1)
        meta[name] = {"file": "File:" + title, "what": what, "artist": artist, "license": lic}
    face = os.path.join(IMG, "p_jansson_face.jpg")
    if not os.path.exists(face):
        from PIL import Image
        w, h, x, y = JANSSON_FACE
        im = Image.open(os.path.join(IMG, "p_jansson.jpg"))
        if im.width != 960: im = im.resize((960, round(im.height * 960 / im.width)), Image.LANCZOS)
        im.convert("RGB").crop((x, y, x + w, y + h)).save(face, quality=95)
    json.dump(meta, open(os.path.join(IMG, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # music (same Kevin MacLeod files as Malta v3)
    am = json.load(open(os.path.join(LINGO, "longform", "malta3", "assets_meta.json"), encoding="utf-8"))
    tracks = {k: v for sec in am.values() if isinstance(sec, dict) for k, v in sec.items() if isinstance(v, dict) and k.endswith(".mp3")}
    ep = open(os.path.join(HERE, "episode.mjs"), encoding="utf-8").read()
    smeta = {}
    for name, m in tracks.items():
        if name not in ep: continue
        dest = os.path.join(SCORE, name)
        if not os.path.exists(dest): print("music", name); get(m["url"].split("?")[0], dest); time.sleep(1)
        smeta[name] = {"license": m.get("license", "CC BY 3.0")}
    json.dump(smeta, open(os.path.join(SCORE, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"done: {len(meta)} images, {len(smeta)} music tracks")


main()
