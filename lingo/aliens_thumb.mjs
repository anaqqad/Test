// Thumbnail for "Languages We Sent to Aliens (Part N)": alien Wojak (owner rule), the Golden Record, red hook with white outline.
// node aliens_thumb.mjs <part> [variant a|b]
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { FONT_CSS } from "./render.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PART = process.argv[2] || "1", VAR = process.argv[3] || "a";
const M = path.join(HERE, "cache", "aliens", "media");
const media = (k) => pathToFileURL(path.join(M, fs.readdirSync(M).find((x) => x.startsWith(k + ".")))).href;
const u = (p) => pathToFileURL(path.join(HERE, p)).href;
const V = {
  a: { alien: "wojaks/al_alien_shock.png", hook: ["WE SENT THIS", "TO ALIENS"] },
  b: { alien: "wojaks/al_alien.png", hook: ["ALIENS WILL", "HEAR THIS"] },
}[VAR];
const html = `<!doctype html><html><head><meta charset="utf-8">${FONT_CSS}<style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;font-family:Montserrat,sans-serif;position:relative;background:#05070d}
#bg{position:absolute;inset:-20px;background:url('${media("voyager_space")}') center/cover;filter:blur(3px) brightness(.75)}
#rec{position:absolute;right:30px;top:150px;width:470px;height:470px;border-radius:50%;object-fit:cover;box-shadow:0 0 60px rgba(255,210,80,.55),0 20px 40px rgba(0,0,0,.6);border:6px solid #ffd23f}
#strip{position:absolute;left:0;top:0;width:1280px;height:96px;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:58px;color:#16161c;letter-spacing:1px}
#w{position:absolute;left:-20px;bottom:0;height:600px}
#h{position:absolute;left:400px;top:120px;width:880px;text-align:center;font-weight:800;font-size:96px;line-height:1.02;color:#e8262b;-webkit-text-stroke:16px #fff;paint-order:stroke fill;filter:drop-shadow(0 8px 14px rgba(0,0,0,.7))}
#part{position:absolute;left:440px;bottom:40px;background:#e8262b;color:#fff;font-weight:800;font-size:54px;padding:6px 22px;border-radius:12px;border:5px solid #fff;transform:rotate(-4deg)}
#yr{position:absolute;right:60px;bottom:40px;background:#16161c;color:#ffd23f;font-weight:800;font-size:48px;padding:6px 20px;border-radius:12px}
</style></head><body><div id="bg"></div><img id="rec" src="${media("golden_record")}">
<div id="strip">LANGUAGES SENT TO ALIENS</div><img id="w" src="${u(V.alien)}">
<div id="h">${V.hook.join("<br>")}</div><div id="part">PART ${PART}</div><div id="yr">1977</div></body></html>`;
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const hf = path.join(HERE, "cache", "aliens", "thumb.html"); fs.writeFileSync(hf, html); await p.goto(pathToFileURL(hf).href);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
const out = path.join(HERE, "out", `aliens${PART}_thumb_${VAR}.png`);
await p.screenshot({ path: out });
await b.close();
console.log(out);
