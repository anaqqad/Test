// Thumbnail for "Guess the Language: 3 AIs vs 10 Real Recordings" in the owner's chosen reference style
// (blurred landscape, big yellow title with black outline, red hook line, the country Wojak).  node guessai_thumb.mjs [variant]
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { FONT_CSS } from "./render.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const u = (p) => pathToFileURL(path.join(HERE, p)).href;
const V = {
  a: { photo: "cache/photos/ga_chechen.jpg", wojak: "wojaks/ga_chechen.png", hook: "3 AIs FAILED" },
  b: { photo: "cache/photos/ga_kinyarwanda.jpg", wojak: "wojaks/ga_kinyarwanda.png", hook: "3 AIs: 16/30" },
};
const v = V[process.argv[2] || "a"];
const stroke = (w, c) => `-webkit-text-stroke:${w}px ${c};paint-order:stroke fill`;
const html = `<!doctype html><html><head><meta charset="utf-8">${FONT_CSS}<style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;font-family:Montserrat,sans-serif;position:relative;background:#222}
#bg{position:absolute;inset:-30px;background:url('${u(v.photo)}') center/cover;filter:blur(7px) brightness(.85) saturate(1.15)}
#w{position:absolute;left:-40px;bottom:-6px;height:560px}
#t{position:absolute;left:440px;top:60px;width:820px;text-align:center;font-weight:800;font-size:118px;line-height:1.02;color:#ffd21f;${stroke(16, "#000")};letter-spacing:1px}
#h{position:absolute;left:470px;top:372px;width:790px;text-align:center;font-weight:800;font-size:100px;line-height:1;color:#ff3b30;${stroke(14, "#000")}}
#tags{position:absolute;left:470px;top:530px;width:790px;display:flex;justify-content:center;gap:20px}
#tags div{display:flex;align-items:center;gap:10px;background:#fff;border:6px solid #ff3b30;border-radius:18px;padding:10px 16px;height:110px;font-size:46px}#tags img{max-height:72px;max-width:170px}
</style></head><body><div id="bg"></div><img id="w" src="${u(v.wojak)}">
<div id="t">GUESS THE<br>LANGUAGE</div><div id="h">${v.hook}</div>
<div id="tags"><div><img src="${u("cache/guessai/logos/openai.png")}">❌</div><div><img src="${u("cache/guessai/logos/speechbrain.svg")}">❌</div><div><img src="${u("cache/guessai/logos/meta.png")}">❌</div></div></body></html>`;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const hf = path.join(HERE, "cache", "guessai", "thumb.html"); fs.writeFileSync(hf, html); await p.goto(pathToFileURL(hf).href);
await p.evaluate(() => document.fonts.ready);
const out = path.join(HERE, "out", `guessai_thumb_${process.argv[2] || "a"}.png`);
await p.screenshot({ path: out });
await b.close();
console.log(out);
