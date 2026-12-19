// "Languages Even AI Can't Understand" (guess-the-language format): each round plays one real recording (Wikitongues, Commons) while three
// language-ID AIs show their REAL top-3 guesses on exactly that clip (Whisper large-v3, SpeechBrain VoxLingua107, Meta
// MMS-LID-4017; outputs made by tools/guessai_lid.py, never edited). Then the answer, one fact, and a live scoreboard.
// Data: cache/guessai/data.json (built by tools/guessai_build.py).   node guessai.mjs [--still 2,9,14]
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { FONT_CSS, renderClip, logoSvg } from "./render.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "out"), G = path.join(HERE, "cache", "guessai"), TMP = path.join(HERE, "cache", "clips", "guessai");
fs.mkdirSync(TMP, { recursive: true });
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i < 0 ? d : args[i + 1] ?? true; };
const D = JSON.parse(fs.readFileSync(path.join(G, "data.json")));
const nm = (p) => path.join(HERE, "node_modules", p);
const fileUrl = (p) => pathToFileURL(p).href;
const flag = (c) => fileUrl(nm("flag-icons/flags/4x3/" + c + ".svg"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const img = (f) => fileUrl(path.isAbsolute(f) ? f : path.join(HERE, f));
const AIS = [
  { k: "whisper", name: "WHISPER", by: "OpenAI", logo: "cache/guessai/logos/openai.png", col: "#4fd17a" },
  { k: "vox", name: "VOXLINGUA", by: "SpeechBrain", logo: "cache/guessai/logos/speechbrain.svg", col: "#4fc3ff" },
  { k: "mms", name: "MMS", by: "Meta", logo: "cache/guessai/logos/meta.png", col: "#ffb340" },
];
const N = D.items.length;

const CSS = `*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;font-family:Montserrat,"DejaVu Sans",sans-serif;background:#101522;color:#fff}
.a{position:absolute}.f{opacity:0}
#photo{left:0;top:0;width:1920px;height:1080px;object-fit:cover;transform-origin:50% 50%}
#top{left:0;top:0;width:1920px;height:118px;background:linear-gradient(#fff,#efece6);box-shadow:0 6px 24px rgba(0,0,0,.3);color:#16161c}
#top .q{position:absolute;left:0;width:1920px;top:6px;text-align:center;font-weight:800;font-size:66px;line-height:1}
#top .sub{position:absolute;left:0;width:1920px;top:80px;text-align:center;font-weight:700;font-size:24px;color:#6b6f7a}
#top .ans{position:absolute;left:0;width:1920px;top:14px;display:flex;justify-content:center;align-items:center;gap:22px;font-weight:800;font-size:66px;line-height:1}
#top .ans img{height:56px;border-radius:7px;box-shadow:0 2px 6px rgba(0,0,0,.3)}
#num{left:24px;top:22px;background:#16161c;color:#fff;font-weight:800;font-size:44px;padding:6px 18px;border-radius:12px}
#brand{right:26px;top:28px}
#who{left:0;bottom:0;width:770px;height:900px;display:flex;align-items:flex-end;justify-content:center;transform-origin:50% 100%}
#who img{max-height:880px;max-width:770px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.45))}
#ais{left:770px;top:160px;width:1120px;gap:24px;display:flex;flex-direction:column;gap:16px}
.ai{display:grid;grid-template-columns:170px 1fr;gap:14px;align-items:center;background:rgba(14,17,26,.9);border-radius:20px;padding:12px 18px;box-shadow:0 12px 30px rgba(0,0,0,.4);border:3px solid rgba(255,255,255,.08);position:relative}
.ai .tag{width:170px;height:110px;border-radius:16px;background:#fff;border:5px solid;display:flex;align-items:center;justify-content:center;padding:10px}.ai .tag img{max-width:100%;max-height:100%}
.ai .hd{font-weight:800;font-size:24px;letter-spacing:2px;margin-bottom:6px}.ai .hd span{color:#8c93a3;font-size:19px;letter-spacing:1px;margin-left:10px}
.ai .r{display:grid;grid-template-columns:310px 1fr 104px;gap:14px;align-items:center;height:38px;font-weight:800;font-size:28px}
.ai .r .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai .r .bar{height:20px;border-radius:10px;background:rgba(255,255,255,.1);overflow:hidden}
.ai .r .bar i{display:block;height:100%;width:0;border-radius:10px}
.ai .r .v{text-align:right;font-variant-numeric:tabular-nums}
.ai .r.dim{color:#9aa0ad}
.stamp{position:absolute;right:22px;top:-22px;font-weight:800;font-size:34px;padding:4px 16px;border-radius:10px;border:4px solid;transform:rotate(-6deg);opacity:0;background:rgba(14,17,26,.85)}
.stamp.ok{color:#34c759;border-color:#34c759}.stamp.no{color:#ff453a;border-color:#ff453a}
#card{left:770px;top:790px;width:1120px;background:rgba(255,255,255,.97);color:#1d1d24;border-radius:20px;padding:18px 28px;font-weight:600;font-size:34px;line-height:1.3;box-shadow:0 12px 30px rgba(0,0,0,.35);border-left:10px solid #e8262b}
#card .k{font-weight:800;font-size:24px;letter-spacing:2px;color:#e8262b}
#card b{color:#e8262b}
#score{left:30px;top:150px;display:flex;gap:14px;font-weight:800;font-size:30px;color:#16161c}
#score div{display:flex;align-items:center;gap:8px;background:#fff;border:4px solid;border-radius:12px;padding:4px 12px;height:60px;box-shadow:0 6px 18px rgba(0,0,0,.35)}#score img{height:36px;max-width:92px}#score b{font-variant-numeric:tabular-nums}
#listen{left:770px;top:810px;width:1120px;text-align:center;font-weight:800;font-size:40px;color:#ffd23f;text-shadow:0 4px 16px rgba(0,0,0,.8),0 0 2px #000}
`;
const SCRIPT = `<script>
const S=window.__S, ease=(x)=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
window.setT=function(t){
  document.querySelectorAll('[data-in]').forEach(e=>{const i=+e.dataset.in,o=+(e.dataset.out||1e9);const v=ease((t-i)/0.35)*ease((o-t)/0.3);e.style.opacity=v;e.style.transform='translateY('+(1-v)*16+'px)';});
  const ph=document.getElementById('photo'); if(ph) ph.style.transform='scale('+(1.04+0.04*t/S.dur).toFixed(4)+')';
  const w=document.getElementById('who'); if(w){const talk=t>S.a0&&t<S.a1;w.style.transform='translateY('+((1-ease(t/0.5))*140).toFixed(1)+'px) scale('+(talk?1+0.025*Math.abs(Math.sin(t*7)):1).toFixed(3)+')';}
  if(!S.ai) return;
  const g=ease((t-S.a0-0.3)/(S.a1-S.a0-0.6));  // bars fill while the clip plays
  S.ai.forEach((a,j)=>{a.top.forEach((r,i)=>{const b=document.getElementById('b'+j+'_'+i),v=document.getElementById('v'+j+'_'+i);if(!b)return;const p=r[1]*g;b.style.width=p+'%';v.textContent=(p<1&&p>0?p.toFixed(1):Math.round(p))+'%';});
    const st=document.getElementById('st'+j);const k=ease((t-S.rev-0.5-j*0.35)/0.25);st.style.opacity=k;st.style.transform='rotate(-6deg) scale('+(1.6-0.6*k).toFixed(3)+')';
    const box=document.getElementById('ai'+j);if(t>S.rev+0.5+j*0.35)box.style.borderColor=a.ok?'#34c759':'#ff453a';});
  const q=document.getElementById('q'),an=document.getElementById('ans');if(q){const k=ease((t-S.rev)/0.3);q.style.opacity=1-k;document.getElementById('qs').style.opacity=1-k;an.style.opacity=k;an.style.transform='scale('+(1.25-0.25*k).toFixed(3)+')';}
  S.sc.forEach((s,j)=>{const e=document.getElementById('sc'+j);if(e)e.textContent=(t>S.rev+0.5+j*0.35?s[1]:s[0])+'/'+S.n;});
};
</script>`;
const page = (body, S) => `<!doctype html><html><head><meta charset="utf-8">${FONT_CSS}<style>${CSS}</style></head><body>${body}<script>window.__S=${JSON.stringify(S)}</script>${SCRIPT}</body></html>`;

const scenes = [];
const add = (name, dur, html, S, audio, sfx = []) => scenes.push({ name, dur, html: page(html, { dur, ...S }), audio: [audio, ...sfx].filter(Boolean) });
const SFX = { pop: path.join(HERE, "chat/assets/sfx/pop.wav"), ding: path.join(G, "ding.wav"), buzz: path.join(G, "buzz.wav") };
const aiBox = (j, a, top, ok) => `<div class="ai" id="ai${j}"><div class="tag" style="border-color:${a.col}"><img src="${img(a.logo)}"></div><div>
  <div class="hd" style="color:${a.col}">${a.name}<span>by ${a.by} · THINKS IT'S:</span></div>
  ${top.map((r, i) => `<div class="r${i ? " dim" : ""}"><span class="n">${esc(r[0])}</span><div class="bar"><i id="b${j}_${i}" style="background:${i ? "#6b7280" : a.col}"></i></div><span class="v" id="v${j}_${i}">0%</span></div>`).join("")}</div>
  <div class="stamp ${ok ? "ok" : "no"}" id="st${j}">${ok ? "RIGHT" : "WRONG"}</div></div>`;

// running score before/after each round
const tally = AIS.map(() => 0);
const rounds = D.items.map((it) => { const before = [...tally]; AIS.forEach((a, j) => { if (it.ok[a.k]) tally[j]++; }); return { before, after: [...tally] }; });

function roundScene(it, idx, { teaser = false } = {}) {
  const clip = it.dur, a0 = 0.6, a1 = a0 + clip, rev = a1 + 0.4;
  const dur = teaser ? +(a1 + 0.2).toFixed(2) : +(rev + 6.2).toFixed(2);
  const rr = rounds[idx], sc = AIS.map((a, j) => [rr.before[j], rr.after[j]]);
  const num = teaser ? "" : `<div class="a" id="num">#${N - idx}</div>`;
  const html = `<img class="a" id="photo" src="${img(it.photo)}">
    <div class="a" id="who"><img src="${img("wojaks/" + it.wojak + ".png")}"></div>
    <div class="a" id="ais">${AIS.map((a, j) => aiBox(j, a, it.ai[a.k], it.ok[a.k])).join("")}</div>
    ${teaser ? `<div class="a f" id="listen" data-in="0.3" style="top:800px;font-size:52px">3 AIs. 1 real recording. Who gets it?</div>`
      : `<div class="a f" id="listen" data-in="0.4" data-out="${a1}">🎧 Listen… can YOU guess it first?</div>
    <div class="a f" id="card" data-in="${(rev + 1.6).toFixed(2)}"><div class="k">IT'S ACTUALLY ${esc(it.name.toUpperCase())} · ${esc(it.place)}</div>${it.fact}</div>
    `}
    <div class="a" id="top"><div class="q" id="q">???</div><div class="sub" id="qs">Can YOU guess the language?</div>
      <div class="ans" id="ans" style="opacity:0"><img src="${flag(it.flag)}">${esc(it.name)}</div></div>
    ${teaser ? "" : `<div class="a" id="score">${AIS.map((a, j) => `<div style="border-color:${a.col}"><img src="${img(a.logo)}"><b id="sc${j}">${sc[j][0]}/${N}</b></div>`).join("")}</div>`}
    ${num}<div class="a" id="brand">${logoSvg(62, true)}</div>`;
  return { dur, html, S: { a0, a1, rev: teaser ? 999 : rev, ai: AIS.map((a) => ({ top: it.ai[a.k], ok: it.ok[a.k] })), sc: teaser ? [] : sc, n: N } };
}

// teaser: the first seconds of the hardest round, three AIs guessing live
const tz = D.items.findIndex((it) => it.key === D.teaser);
{ const it = { ...D.items[tz], dur: Math.min(5, D.items[tz].dur) }; const s = roundScene(it, tz, { teaser: true });
  add("teaser", s.dur, s.html, s.S, { file: D.items[tz].wav, start: D.items[tz].start, len: it.dur, at: 0.6 }); }
// intro title
add("intro", 3.2, `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(#26304a,#0d111c);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
  <div data-in="0.1" class="f">${logoSvg(96)}</div>
  <div data-in="0.25" class="f" style="margin-top:30px;font-weight:800;font-size:104px;line-height:1.05;color:#ffd23f;-webkit-text-stroke:3px #000;paint-order:stroke fill">GUESS THE LANGUAGE</div>
  <div data-in="0.55" class="f" style="margin-top:18px;font-weight:800;font-size:46px;letter-spacing:3px">3 AIs vs ${N} REAL RECORDINGS</div>
  <div data-in="0.9" class="f" style="margin-top:44px;display:flex;gap:40px">${AIS.map((a) => `<div style="border:5px solid ${a.col};border-radius:18px;padding:14px 26px;font-weight:800;font-size:38px;color:${a.col};display:flex;flex-direction:column;align-items:center;gap:10px"><div style="background:#fff;border-radius:12px;width:240px;height:120px;display:flex;align-items:center;justify-content:center;padding:12px"><img src="${img(a.logo)}" style="max-width:100%;max-height:100%"></div>${a.name}<div style="font-size:22px;color:#aab">by ${a.by}</div></div>`).join("")}</div></div>`, {}, null);
for (const [idx, it] of D.items.entries()) {
  const s = roundScene(it, idx);
  const fx = [{ file: SFX.pop, start: 0, len: 0.6, at: s.S.rev, gain: 0.8 }, ...AIS.map((a, j) => ({ file: it.ok[a.k] ? SFX.ding : SFX.buzz, start: 0, len: 0.7, at: s.S.rev + 0.5 + j * 0.35, gain: 0.7 }))];
  add(it.key, s.dur, s.html, s.S, { file: it.wav, start: it.start, len: it.dur, at: s.S.a0 }, fx);
}
// outro: final scores
const fin = AIS.map((a, j) => ({ ...a, s: tally[j] })).sort((x, y) => y.s - x.s);
add("outro", 7, `<div class="a" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(#26304a,#0d111c);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
  <div data-in="0.1" class="f" style="font-weight:800;font-size:44px;letter-spacing:4px;color:#ffd23f">FINAL SCORE</div>
  <div style="margin-top:30px;display:flex;gap:46px">${fin.map((a, i) => `<div data-in="${(0.4 + i * 0.4).toFixed(1)}" class="f" style="display:flex;flex-direction:column;align-items:center;gap:12px">
    <div style="background:#fff;border-radius:16px;width:260px;height:140px;display:flex;align-items:center;justify-content:center;padding:14px;border:6px solid ${a.col}"><img src="${img(a.logo)}" style="max-width:100%;max-height:100%"></div><div style="font-weight:800;font-size:34px;color:${a.col}">${a.name}</div><div style="font-weight:800;font-size:76px">${a.s}/${N}</div></div>`).join("")}</div>
  <div data-in="2.0" class="f" style="margin-top:40px;font-weight:800;font-size:58px">What was YOUR score? 👇</div></div>`, {}, null);

// ---------- render ----------
const stills = opt("still", null), only = opt("only", null);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--font-render-hinting=none"] });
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
  for (const a of s.audio) if (!a.gain) quiet.push([t + a.at - 0.3, t + a.at + a.len + 0.2]);
  for (const a of s.audio) {
    const n = ins.length / 2 + 1, d = Math.round((t + a.at) * 1000);
    ins.push("-i", a.file);
    const fade = a.gain ? "" : `afade=t=in:d=0.15,afade=t=out:st=${(a.len - 0.4).toFixed(2)}:d=0.4,`;
    filt.push(`[${n}]atrim=${a.start}:${a.start + a.len},asetpts=PTS-STARTPTS,${fade}aresample=48000,pan=stereo|c0=c0|c1=c0,volume=${a.gain ?? 1},adelay=${d}|${d}[a${n}]`);
  }
  t += s.dur;
}
// music bed (Kevin MacLeod, "Thinking Music", CC BY 3.0), silent while a recording plays
{ const n = ins.length / 2 + 1; ins.push("-stream_loop", "-1"); ins.push("-i", path.join(HERE, "chat/assets/music/thinking_music.mp3"));
  const off = quiet.map(([a, b]) => `between(t,${a.toFixed(2)},${b.toFixed(2)})`).join("+");
  filt.push(`[${n}]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${t.toFixed(2)},volume=eval=frame:volume='if(${off},0,0.16)',afade=t=out:st=${(t - 2.5).toFixed(2)}:d=2.5[a${n}]`); }
const n = ins.filter((x) => x === "-i").length, T = t.toFixed(2);
const list = path.join(TMP, "list.txt");
fs.writeFileSync(list, clips.map((c) => `file '${c}'`).join("\n"));
const raw = path.join(TMP, "raw.mp4"), outFile = path.join(OUT, "guessai.mp4");
let r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, ...ins, "-filter_complex",
  filt.join(";") + `;anullsrc=r=48000:cl=stereo,atrim=0:${T}[base];[base]` + [...Array(n).keys()].map((i) => `[a${i + 1}]`).join("") + `amix=inputs=${n + 1}:normalize=0,apad,atrim=0:${T}[mx];[mx]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[aout]`,
  "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", outFile], { stdio: "inherit" });
if (r.status) throw new Error("ffmpeg failed");
let t0 = 0;
fs.writeFileSync(path.join(OUT, "guessai_timeline.json"), JSON.stringify(scenes.map((s) => { const e = { name: s.name, start: +t0.toFixed(2), dur: s.dur }; t0 += s.dur; return e; }), null, 1));
console.log(`done: ${outFile} (${T}s)`);
