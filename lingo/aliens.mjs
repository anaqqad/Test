// "Languages We Sent to Aliens (Part N)": the real spoken greetings of the Voyager Golden Record (1977, NASA, public domain),
// in the order they are on the record. Each round: speaker Wojak, the greeting plays (original script on screen), what the
// aliens would hear (English translation), the greeting plays again, one fact. An alien Wojak listens on the right.
// Data: cache/aliens/part<N>.json; media: cache/aliens/media (credits.json).   node aliens.mjs 1 [--still 1,5] [--only key] [--mix 1]
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { FONT_CSS, renderClip, logoSvg } from "./render.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i < 0 ? d : args[i + 1] ?? true; };
const PART = args.find((a) => /^\d+$/.test(a)) || "1";
const A = path.join(HERE, "cache", "aliens"), M = path.join(A, "media"), OUT = path.join(HERE, "out");
const TMP = path.join(HERE, "cache", "clips", "aliens" + PART);
fs.mkdirSync(TMP, { recursive: true });
const D = JSON.parse(fs.readFileSync(path.join(A, `part${PART}.json`)));
const fileUrl = (p) => pathToFileURL(path.isAbsolute(p) ? p : path.join(HERE, p)).href;
const flag = (c) => fileUrl(path.join(HERE, "node_modules/flag-icons/flags/4x3/" + c + ".svg"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const media = (k) => { const f = fs.readdirSync(M).find((x) => x.startsWith(k + ".")); if (!f) throw new Error("missing media " + k); return path.join(M, f); };
const AUDIO = path.join(HERE, D.audio);
const N = D.items.length, first = (+PART - 1) * N + 1;

const CSS = `@font-face{font-family:Cun;src:url('${fileUrl(path.join(A, "fonts/NotoSansCuneiform-Regular.ttf"))}')}
*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;font-family:Montserrat,"Segoe UI",sans-serif;background:#05070d;color:#fff}
.a{position:absolute}.f{opacity:0}
#photo{left:0;top:0;width:1920px;height:1080px;object-fit:cover;transform-origin:50% 50%}
#shade{left:0;top:0;width:1920px;height:1080px;background:linear-gradient(rgba(5,8,20,.15),rgba(5,8,20,.05) 40%,rgba(5,8,20,.55))}
#top{left:0;top:0;width:1920px;height:112px;background:linear-gradient(#fff,#efece6);box-shadow:0 6px 24px rgba(0,0,0,.3);color:#16161c;display:flex;justify-content:center;align-items:center;gap:22px;font-weight:800;font-size:64px}
#top img{height:56px;border-radius:7px;box-shadow:0 2px 6px rgba(0,0,0,.3)}
#top .badge{font-size:24px;letter-spacing:2px;background:#16161c;color:#ffd23f;padding:8px 14px;border-radius:10px}
#num{left:24px;top:20px;background:#16161c;color:#fff;font-weight:800;font-size:44px;padding:6px 18px;border-radius:12px}
#brand{right:22px;top:20px;background:rgba(255,255,255,.92);border-radius:14px;padding:6px 12px}
#who{left:-10px;bottom:0;width:660px;height:760px;display:flex;align-items:flex-end;justify-content:center;transform-origin:50% 100%}
#who img{max-height:740px;max-width:660px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))}
#alien{right:-10px;bottom:0;width:520px;height:600px;display:flex;align-items:flex-end;justify-content:center;transform-origin:50% 100%}
#alien img{max-height:580px;max-width:520px;transform:scaleX(-1);filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))}
#bub{left:660px;top:236px;width:1200px;background:#fff;color:#16161c;border-radius:28px;padding:24px 34px;box-shadow:0 14px 34px rgba(0,0,0,.45);text-align:center}
#bub:after{content:"";position:absolute;left:-34px;bottom:46px;border:22px solid transparent;border-right:40px solid #fff;border-left:0}
#bub .s{font-weight:800;font-size:54px;line-height:1.22}
#bub .s.cun{font-family:Cun;font-size:96px;line-height:1.2}
#bub .s.zh{font-family:"Microsoft JhengHei","Microsoft YaHei";font-size:58px}
#bub .s.th{font-family:"Leelawadee UI",Leelawadee;font-size:52px}
#bub .s.ar{font-family:"Segoe UI",Arial;font-size:60px;direction:rtl}
#bub .s.my{font-family:"Myanmar Text";font-size:66px;line-height:1.5}
#bub .t{margin-top:12px;font-weight:600;font-style:italic;font-size:30px;color:#5b6070}
#bub .v{margin-top:10px;font-weight:700;font-size:20px;color:#9aa0ad;letter-spacing:1px}
#bub .k{font-weight:800;font-size:22px;letter-spacing:3px;color:#e8262b;margin-bottom:8px}
#tr{left:700px;top:0;width:1120px;background:#16161c;color:#fff;border-radius:24px;padding:18px 28px;box-shadow:0 14px 34px rgba(0,0,0,.45);font-weight:800;font-size:40px;line-height:1.25;border:4px solid #ffd23f}
#tr .k{font-size:22px;letter-spacing:3px;color:#ffd23f;margin-bottom:6px}
#card{left:660px;bottom:34px;width:1200px;background:rgba(255,255,255,.97);color:#1d1d24;border-radius:20px;padding:16px 26px;font-weight:600;font-size:32px;line-height:1.3;box-shadow:0 12px 30px rgba(0,0,0,.35);border-left:10px solid #e8262b}
#card b{color:#e8262b}
#data{left:660px;top:134px;width:1200px;display:flex;gap:14px;flex-wrap:wrap}
#data div{background:rgba(255,255,255,.95);color:#16161c;border-radius:14px;padding:8px 16px;font-weight:800;font-size:27px;box-shadow:0 8px 20px rgba(0,0,0,.35)}#data span{color:#e8262b;font-size:20px;letter-spacing:2px;margin-right:10px;text-transform:uppercase}
#voice{left:600px;top:122px;font-weight:700;font-size:22px;color:#fff;text-shadow:0 2px 8px #000;letter-spacing:1px}
.big{font-weight:800;text-align:center;color:#fff;-webkit-text-stroke:3px #000;paint-order:stroke fill;text-shadow:0 6px 24px rgba(0,0,0,.8)}
`;
const SCRIPT = `<script>
const S=window.__S, ease=(x)=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
window.setT=async function(t){
  document.querySelectorAll('[data-in]').forEach(e=>{const i=+e.dataset.in,o=+(e.dataset.out||1e9);const v=ease((t-i)/0.35)*ease((o-t)/0.3);e.style.opacity=v;e.style.transform='translateY('+(1-v)*16+'px)';});
  const ph=document.getElementById('photo'); if(ph) ph.style.transform='scale('+(1.03+0.06*t/S.dur).toFixed(4)+')';
  const w=document.getElementById('who'); if(w){const talk=S.plays&&S.plays.some(([a,b])=>t>a&&t<b);w.style.transform='translateY('+((1-ease(t/0.5))*140).toFixed(1)+'px) scale('+(talk?1+0.025*Math.abs(Math.sin(t*7)):1).toFixed(3)+')';}
  const al=document.getElementById('alien'); if(al){const k=ease((t-0.2)/0.5);al.style.transform='translateY('+((1-k)*160).toFixed(1)+'px) rotate('+(Math.sin(t*1.6)*1.5).toFixed(2)+'deg)';}
  const v=document.querySelector('video'); if(v){const tt=Math.min(v.duration-0.05,S.v0+t); if(Math.abs(v.currentTime-tt)>0.001){await new Promise(r=>{v.onseeked=r;v.currentTime=tt;});}}
};
</script>`;
const page = (body, S) => `<!doctype html><html><head><meta charset="utf-8">${FONT_CSS}<style>${CSS}</style></head><body>${body}<script>window.__S=${JSON.stringify(S)}</script>${SCRIPT}</body></html>`;
const scenes = [];
const add = (name, dur, body, S, audio = []) => scenes.push({ name, dur, html: page(body, { dur, ...S }), audio });
const SFX = { pop: path.join(HERE, "chat/assets/sfx/pop.wav") };
const brand = `<div class="a" id="brand">${logoSvg(60, true)}</div>`;

// ---- intro: real launch footage (hook in second 1), then the record itself ----
add("hook", 4.6, `<video class="a" src="${fileUrl(media("voyager_launch"))}" muted style="left:0;top:0;width:1920px;height:1080px;object-fit:cover"></video>
  <div class="a" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,0) 35%,rgba(0,0,0,.45))"></div>
  <div class="a big f" data-in="0.1" style="left:0;top:110px;width:1920px;font-size:84px">In 1977, NASA sent these voices into space…</div>
  <div class="a big f" data-in="1.9" style="left:0;top:820px;width:1920px;font-size:120px;color:#7dffa8">…for ALIENS 👽</div>${brand}`, { v0: 6.5 });
add("record", 4.4, `<video class="a" src="${fileUrl(media("voyager_launch"))}" muted style="left:0;top:0;width:1920px;height:1080px;object-fit:cover"></video>
  <div class="a big f" data-in="0.2" style="left:0;top:60px;width:1920px;font-size:72px">55 languages on a golden record</div>
  <div class="a big f" data-in="1.2" style="left:0;top:880px;width:1920px;font-size:56px;color:#ffd23f">Now over 25 billion km from Earth</div>
  <div class="a f" data-in="2.4" style="left:70px;top:420px;background:#e8262b;color:#fff;font-weight:800;font-size:58px;padding:10px 26px;border-radius:14px;transform:rotate(-4deg)">PART ${PART}</div>${brand}`, { v0: 39.5 });

for (const [i, it] of D.items.entries()) {
  const L = +(it.end - it.start).toFixed(2), a0 = 0.8, tr = a0 + L + 0.3, a1 = a0 + L + 1.4, card = a1;
  const dur = +(a1 + L + 3.2).toFixed(2);
  const head = it.flag ? `<img src="${flag(it.flag)}">${esc(it.name)}` : `${esc(it.name)}<span class="badge">${it.badge}</span>`;
  const trTop = it.script.length > 40 ? 620 : 540;
  const body = `<img class="a" id="photo" src="${fileUrl(media(it.key))}"><div class="a" id="shade"></div>
    <div class="a" id="who"><img src="${fileUrl("wojaks/" + it.wojak + ".png")}"></div>
    <div class="a f" id="bub" data-in="${(a0 - 0.2).toFixed(2)}"><div class="k">ON THE GOLDEN RECORD (1977)</div><div class="s ${it.cls || ""}">${esc(it.script)}</div>${it.translit ? `<div class="t">${esc(it.translit)}</div>` : ""}<div class="v">Voice: ${esc(it.voice)}</div></div>
    <div class="a f" id="tr" data-in="${tr.toFixed(2)}" style="top:${trTop}px"><div class="k">MEANING</div>“${esc(it.tr.replace(/\.$/, ""))}”</div>
    <div class="a f" id="data" data-in="0.5">${it.data.map(([k, v]) => `<div><span>${esc(k)}</span>${esc(v)}</div>`).join("")}</div>
    <div class="a f" id="card" data-in="${(card + 0.4).toFixed(2)}">${it.fact}</div>
    <div class="a" id="top">${head}</div><div class="a" id="num">#${first + i}</div>${brand}`;
  add(it.key, dur, body, { plays: [[a0, a0 + L], [a1, a1 + L]] }, [
    { file: AUDIO, start: it.start, len: L, at: a0 },
    { file: AUDIO, start: it.start, len: L, at: a1 },
    { file: SFX.pop, start: 0, len: 0.6, at: tr, gain: 0.6 },
  ]);
}

add("outro", 6.5, `<img class="a" id="photo" src="${fileUrl(media("voyager_space"))}"><div class="a" id="shade"></div>
  <div class="a" id="alien" style="right:120px"><img src="${fileUrl("wojaks/al_alien.png")}"></div>
  <div class="a big f" data-in="0.2" style="left:60px;top:200px;width:1300px;font-size:76px">Next: languages #${first + N} to #${Math.min(55, first + 2 * N - 1)}</div>
  <div class="a big f" data-in="1.4" style="left:60px;top:420px;width:1300px;font-size:64px;color:#ffd23f">Which language would YOU send to aliens? 👇</div>${brand}`, {});

// ---------- render ----------
const stills = opt("still", null), only = opt("only", null);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--font-render-hinting=none", "--autoplay-policy=no-user-gesture-required"] });
const clips = [];
for (const [i, s] of scenes.entries()) {
  if (only && s.name !== only) continue;
  const f = path.join(TMP, `${String(i).padStart(2, "0")}_${s.name}.mp4`);
  if (opt("mix", false) && fs.existsSync(f)) { clips.push(f); continue; }
  if (stills) await renderClip(browser, s.html, s.dur, f, String(stills).split(",").map(Number));
  else { await renderClip(browser, s.html, s.dur, f); console.log(`  ${s.name} (${s.dur}s)`); }
  clips.push(f);
}
await browser.close();
if (stills || only) { console.log("stills -> " + TMP); process.exit(0); }
let t = 0; const ins = [], filt = [], quiet = [];
for (const s of scenes) {
  for (const a of s.audio) {
    if (!a.gain) quiet.push([t + a.at - 0.25, t + a.at + a.len + 0.15]);
    const n = ins.filter((x) => x === "-i").length + 1, d = Math.round((t + a.at) * 1000);
    ins.push("-i", a.file);
    filt.push(`[${n}]atrim=${a.start}:${(a.start + a.len).toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=${Math.max(0, a.len - 0.08).toFixed(2)}:d=0.08,aresample=48000,pan=stereo|c0=c0|c1=c0,volume=${a.gain ?? 1},adelay=${d}|${d}[a${n}]`);
  }
  t += s.dur;
}
{ // music bed (Kevin MacLeod, Investigations, see meta credits), ducked while a greeting plays
  ins.push("-stream_loop", "-1", "-i", path.join(HERE, D.music));
  const n = ins.filter((x) => x === "-i").length;
  const off = quiet.map(([a, b]) => `between(t,${a.toFixed(2)},${b.toFixed(2)})`).join("+");
  filt.push(`[${n}]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${t.toFixed(2)},volume=eval=frame:volume='if(${off},0.035,0.17)',afade=t=out:st=${(t - 2.5).toFixed(2)}:d=2.5[a${n}]`);
}
const n = ins.filter((x) => x === "-i").length, T = t.toFixed(2);
const list = path.join(TMP, "list.txt");
fs.writeFileSync(list, clips.map((c) => `file '${c}'`).join("\n"));
const outFile = path.join(OUT, `aliens${PART}.mp4`);
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, ...ins, "-filter_complex",
  filt.join(";") + `;anullsrc=r=48000:cl=stereo,atrim=0:${T}[base];[base]` + [...Array(n).keys()].map((i) => `[a${i + 1}]`).join("") + `amix=inputs=${n + 1}:normalize=0,apad,atrim=0:${T}[mx];[mx]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[aout]`,
  "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", outFile], { stdio: "inherit" });
if (r.status) throw new Error("ffmpeg failed");
let t0 = 0;
fs.writeFileSync(path.join(OUT, `aliens${PART}_timeline.json`), JSON.stringify(scenes.map((s) => { const e = { name: s.name, start: +t0.toFixed(2), dur: s.dur }; t0 += s.dur; return e; }), null, 1));
console.log(`done: ${outFile} (${T}s)`);
