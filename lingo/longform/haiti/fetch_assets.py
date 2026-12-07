# Rebuild the gitignored assets of the Haitian Creole long-form.
#   python longform/haiti/fetch_assets.py        (run from lingo/; resumable, skips files that exist)
# Writes incoming/longform_haiti/ (recordings + meta.json) and incoming/longform_haiti/img/ (+ meta.json).
# Sources: Wikimedia Commons (licences below). Music: the Malta v3 Kevin MacLeod beds (longform/finland/fetch_assets.py).
import json, os, re, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LINGO = os.path.abspath(os.path.join(HERE, "..", ".."))
INC = os.path.join(LINGO, "incoming", "longform_haiti")
IMG = os.path.join(INC, "img")
UA = {"User-Agent": "lingo-longform-fetch/1.0 (asset rebuild script)"}

RECORDINGS = ["WIKITONGUES- Castelline speaking Haitian Creole.webm", "WIKITONGUES- Clara speaking French.webm"]

# name: (Commons file, width, what, artist, licence)
IMAGES = {
    "map_delisle.jpg": ("Carte de Delisle de l'isle de Saint Domingue.jpg", 1280, "Map of Saint-Domingue (Hispaniola), 1722", "Guillaume Delisle", "Public domain"),
    "pl_cap.jpg": ("Vue du Cap-Français.jpg", 1280, "View of Cap-Français, Saint-Domingue (1791)", "after Moreau de Saint-Méry", "Public domain"),
    "doc_codenoir.png": ("Le code noir ou Edit du roy de mars 1685, Girard 1735.png", 1280, "Le Code noir (edict of March 1685), 1735 edition, title page", "Girard (publisher)", "Public domain"),
    "doc_1804.jpg": ("Deklarasyon Endepandans Ayiti, 1804.djvu", 1920, "Haitian Act of Independence, 1804 (UK National Archives, MFQ 1/184)", "unknown author", "Public domain"),
    "p_toussaint.jpg": ("Toussaint Louverture jpg.jpg", 960, "Toussaint Louverture (engraving, 1840)", "François-Séraphin Delpech", "Public domain"),
    "p_dessalines.jpg": ("Jean Jacques Dessalines.jpg", 0, "Jean-Jacques Dessalines (1878)", "Louis Rigaud", "Public domain"),
    "pl_citadelle.jpg": ("Citadelle Laferrière Aerial View.jpg", 1920, "Citadelle Laferrière, Haiti (2010)", "SPC Gibran Torres, U.S. Army", "Public domain"),
    "pl_caphaitien.jpg": ("View of Cap-Haitien.jpg", 1920, "Cap-Haïtien today", "Rémi Kaupp", "CC BY-SA 3.0"),
    "pl_pap.jpg": ("Port-au-Prince Haiti 2008.JPG", 1920, "Port-au-Prince (2008)", "Chief MCS James G. Pinsky, U.S. Navy", "Public domain"),
}
STD = [960, 1280, 1920]


def get(url, dest=None, tries=7):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r:
                data = r.read()
            if dest:
                with open(dest + ".part", "wb") as f: f.write(data)
                os.replace(dest + ".part", dest)
            return data
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            wait = int(e.headers.get("Retry-After") or 15 * (i + 1)); print(f"  429, waiting {wait}s"); time.sleep(wait)


def info(title):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|size|extmetadata", "titles": "File:" + title})
    return next(iter(json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values()))["imageinfo"][0]


def img_url(title, width):
    ii = info(title)
    orig = ii["url"].split("?")[0]
    head, name = orig.rsplit("/", 1)
    thumbhead = head.replace("/commons/", "/commons/thumb/")
    if title.endswith(".djvu"):
        return f"{thumbhead}/{name}/page1-{width}px-{name}.jpg"
    ok = [x for x in STD if x <= max(width, STD[0]) and x < ii["width"]]
    if not width or not ok:
        return orig  # small file: the original
    return f"{thumbhead}/{name}/{max(ok)}px-{name}"


def main():
    os.makedirs(IMG, exist_ok=True)
    rmeta = {}
    for t in RECORDINGS:
        ii = info(t); em = ii["extmetadata"]
        rmeta[t] = {"url": ii["url"], "artist": re.sub("<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip(),
                    "license": em.get("LicenseShortName", {}).get("value", "")}
        dest = os.path.join(INC, t)
        if not os.path.exists(dest): print("rec", t); get(ii["url"], dest); time.sleep(2)
    json.dump(rmeta, open(os.path.join(INC, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    meta = {}
    for name, (title, w, what, artist, lic) in IMAGES.items():
        dest = os.path.join(IMG, name)
        if not os.path.exists(dest): print("img", name); get(img_url(title, w), dest); time.sleep(2)
        meta[name] = {"file": "File:" + title, "what": what, "artist": artist, "license": lic}
    json.dump(meta, open(os.path.join(IMG, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"done: {len(rmeta)} recordings, {len(meta)} images")


main()
