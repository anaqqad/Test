# Small Pillow stand-in for the ImageMagick calls in the long-form renderers (works on Windows, where `convert` is the disk tool).
#   python img_tool.py wh <img>                      -> prints "W H"
#   python img_tool.py trim <in> <out> [WxH]         -> trims the transparent margin, optionally fits inside WxH (like -trim +repage -resize WxH)
#   python img_tool.py paper <out.png>               -> the long-form paper grain texture (same recipe as longform.mjs)
import sys
import numpy as np
from PIL import Image

cmd = sys.argv[1]
if cmd == "wh":
    with Image.open(sys.argv[2]) as im: print(im.width, im.height)
elif cmd == "trim":
    im = Image.open(sys.argv[2]).convert("RGBA")
    box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if box: im = im.crop(box)
    if len(sys.argv) > 4:
        w, h = map(int, sys.argv[4].lower().split("x"))
        s = min(w / im.width, h / im.height)
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    im.save(sys.argv[3])
elif cmd == "paper":
    rng = np.random.default_rng(7); n = 1024
    def blur(a, k):
        for _ in range(k): a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
        return a
    g = blur(rng.random((n, n)), 2) * 0.5 + blur(rng.random((n, n)), 12) * 0.5
    fib = blur(rng.random((n, n)) ** 8, 1)
    v = np.clip(200 + (g - g.mean()) / g.std() * 14 - fib * 40, 0, 255).astype(np.uint8)
    Image.fromarray(v, "L").save(sys.argv[2])
else:
    sys.exit("unknown command " + cmd)
