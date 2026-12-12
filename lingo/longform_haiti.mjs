// Long-form map explainer with narration: Haitian Creole (copy of longform_finland.mjs, generalised: projection,
// timeline, clip region, credits and thumbnail come from the episode). Finland notes below still describe the techniques.
// Long-form map explainer with narration: Finland Swedish (Blueprint 04 look). v3 techniques (owner, 2026-11-29): walking
// people (wander, migrations, speech bubbles, crowd recolour), real documents (3D desk + Vox-style cut-outs with a
// highlighter), portrait cards with a mystery silhouette, Finnish/Swedish place names that flip, a street-sign photo,
// a timeline ribbon, a population race chart and a then/now wipe.
//   node longform_finland.mjs [--still 12,90,h3,a9@5] [--workers 3] [--preview] [--thumb] [--audio-only]
//   episode:  longform/finland/episode.mjs   recordings: incoming/longform_finland/   music: EP.music
//   output:   out/longform_finland.mp4, out/longform_finland_credits.txt, out/longform_finland_chapters.txt,
//             out/brand/thumbL_finland.png (with --thumb)
// Map: Natural Earth (public domain) via world-atlas; the Swedish-speaking coastal areas are hand-drawn approximations.
// Frames whose whole on-screen state is unchanged reuse the previous JPEG (most of a card hold is still), so a
// full 11-minute render needs only a fraction of the screenshots.
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import * as d3 from "d3-geo";
import * as topo from "topojson-client";
import { logoSvg } from "./render.mjs";

const PY = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3"); // Windows: `python`; ImageMagick calls go through img_tool.py (Pillow)
const HERE = path.dirname(fileURLToPath(import.meta.url));
const W = 1920, H = 1080, FPS = 30, OX = 270; // OX: map subject sits right of centre, cards on the left
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i < 0 ? d : args[i + 1] ?? true; };
const has = (k) => args.includes("--" + k);
const key = "haiti";
const EP = (await import(pathToFileURL(path.join(HERE, "longform", key, "episode.mjs")).href)).default;
const CACHE = path.join(HERE, "cache", "longform", key), OUT = path.join(HERE, "out"), INC = path.join(HERE, "incoming", "longform_" + key);
const PAPER = path.join(HERE, "cache", "longform", "paper.png"); // grain texture, normally made by longform.mjs
if (!fs.existsSync(PAPER)) { fs.mkdirSync(path.dirname(PAPER), { recursive: true }); spawnSync(PY, [path.join(HERE, "img_tool.py"), "paper", PAPER]); }
fs.mkdirSync(path.join(CACHE, "clips"), { recursive: true }); fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });
const nm = (p) => path.join(HERE, "node_modules", p), furl = (p) => pathToFileURL(p).href;
const r1 = (n) => Math.round(n * 10) / 10;
const dur = (f) => parseFloat(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout);

// ───────── recordings: cut, fade, level to -16 LUFS ─────────
const CLIP = {};
for (const [k, c] of Object.entries(EP.clips)) {
  const out = path.join(CACHE, "clips", `${k}_${c.a}_${c.b}.wav`), d = c.b - c.a;
  if (!fs.existsSync(out)) spawnSync("ffmpeg", ["-v", "error", "-y", "-ss", String(c.a), "-t", String(d), "-i", path.join(INC, c.file), "-vn", "-ac", "1", "-ar", "48000",
    "-af", `highpass=f=70,afade=t=in:d=0.12,afade=t=out:st=${(d - 0.35).toFixed(2)}:d=0.35,loudnorm=I=-16:TP=-2:LRA=11`, out]);
  CLIP[k] = { ...c, wav: out, d: dur(out) };
  // owner 2026-12-08 (no static map during recordings): the speaker's real video, 30 fps JPG frames
  const fd = path.join(CACHE, "vid", `${k}_${c.a}_${c.b}`);
  if (!fs.existsSync(path.join(fd, "f_0001.jpg"))) { fs.mkdirSync(fd, { recursive: true });
    spawnSync("ffmpeg", ["-v", "error", "-y", "-ss", String(c.a), "-t", String(d), "-i", path.join(INC, c.file), "-an", "-vf", "fps=30,scale=-2:720", "-q:v", "4", path.join(fd, "f_%04d.jpg")]); }
  CLIP[k].frames = { dir: fd, n: fs.readdirSync(fd).filter((n) => /^f_\d+\.jpg$/.test(n)).length };
}

// ───────── narration: Kokoro lines from longform_tts.py, levelled to -16 LUFS like the recordings ─────────
const VOICE = opt("voice", "am_fenrir"), VODIR = path.join(CACHE, "vo_" + VOICE), VO16 = path.join(CACHE, "vo16_" + VOICE);
fs.mkdirSync(VO16, { recursive: true });
function VOLINE(id) {
  const src = path.join(VODIR, id + ".wav"), out = path.join(VO16, id + ".wav");
  if (!fs.existsSync(src)) throw new Error(`no narration for ${id}: python3.11 longform_tts.py ${key} --voice ${VOICE}`);
  // owner 2026-12-08 (voice quieter at 1:55): level every line by its active speech (vo_level.py), not per-line loudnorm
  if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(src).mtimeMs) spawnSync(PY, [path.join(HERE, "vo_level.py"), VODIR, VO16, "--target", "-16.7"], { stdio: "ignore" });
  return { wav: out, d: dur(out) };
}

// ───────── timeline ─────────
const words = (s) => String(s || "").replace(/\*/g, "").split(/\s+/).filter(Boolean).length;
const LEAD = 0.35, TAIL = 0.5; // the narration introduces each recording, so only a short lead-in
let t = 0; const T = []; let lastCam = null, act = 0;
for (const B of EP.beats) {
  const c = B.card || {}; let d;
  if (B.hear) d = LEAD + CLIP[B.hear].d + TAIL;
  else if (c.type === "chapter") d = 4.6;
  else if (c.type === "title") d = 6.5;
  else if (c.type === "end") d = 11;
  else if (c.type === "grid") d = 9;
  else if (c.type === "chart") d = 12;
  else if (c.type === "versus") d = 8.5;
  else if (c.type === "number") d = Math.max(6.5, 3.4 + words(c.caption) / 2.4);
  else if (c.type === "quote" || c.type === "doc") d = Math.max(8, 3 + words(c.text + " " + (c.title || "")) / 2.2);
  else d = Math.max(5.0, 2.4 + words(c.text) / 2.35);
  const camMove = B.cam && B.cam !== lastCam;
  if (camMove && !B.hear && c.type !== "chapter") d += 1.0;
  if (B.cam) lastCam = B.cam;
  if (B.act !== undefined) act = B.act;
  const row = { ...B, act, t0: t, d };
  if (B.say) { // narration drives the clock (blueprint 04 §2.1: ~178 wpm, a short breath between sentences, no reading holds)
    const v = VOLINE(B.id), lead = camMove ? 0.45 : 0.15;
    const minD = { table: 6, number: 3.2, grid: 4.5, chart: 6, versus: 3.0, chapter: 2.4, title: 4.5, end: 7, plate: 3.0, pin: 3.0 }[c.type] || 2.6; // owner 2026-12-08: no dead air
    const prev = T[T.length - 1], ok = prev && prev.hold > 0 && !prev.midroll && !["chapter", "title"].includes(c.type);
    const early = ok ? Math.min(1.5, prev.hold) : 0; row.jcut = early || undefined;
    row.voT = t + lead - early; row.vo = v.wav; row.voD = v.d; const nat = lead + v.d + 0.45 - early;
    // owner 2026-12-08: viewers must be able to read every card. Card on screen >= ~1.2 s + 3 words/s of its text, and a
    // beat can ask for a reading hold after the voice (readHold, e.g. 2 s after the opening question).
    const ctext = [c.text, c.caption, c.quote, c.title, c.name, c.role, ...(c.rows || []).flat().slice(0, 0)].filter(Boolean).join(" ");
    const readT = ctext ? 1.2 + words(ctext) / 3.0 : 0, rh = B.readHold ? lead + v.d + B.readHold - early : 0;
    d = row.d = Math.max(minD, nat, readT, rh); row.pad = rh ? 0 : d - nat;
  }
  // owner, 2026-11-30: "you switch too quickly, people can't read" -> only documents (~2 s longer, shown up to 6.6 s) and
  // full-screen images (+2 s) are held; end card +4 s music tail. Owner, same day: no extra stops between sentences, so the
  // next sentence starts up to 1.5 s early while the document/image is still on screen (J-cut), leaving a ~1 s breath.
  if (!B.hear) {
    const ty = c.type || (B.card ? "text" : ""), d0 = d;
    if (["dochand", "doc3d"].includes(ty)) d = Math.max(d, Math.min(d, 4.6) + 2.0, Math.min(d + 2.0, 7.2));
    else if (["plate", "photo", "docflat"].includes(ty)) d += B.card.text ? 0.4 : 1.2;
    else if (ty === "end") d += 0;
    row.d = d; row.hold = ty === "end" ? 0 : d - d0 + (row.pad || 0);
  }
  if (B.hear) row.clipT = t + LEAD;
  t += d;
  row.t1 = t;
  T.push(row);
}
const TOTAL = t + 0.3;
// owner 2026-12-08: no still or unchanged frame over 6-8 s. A beat can list shots: { at: seconds into the beat or a narration cue,
// img/cap/tag/frame/pos (image insert, keeps the beat's keyword card) | cam: { c, h } (map re-frame) }.
const shotAt = (r, a) => { if (typeof a === "number") return r.t0 + a; const say = String(r.say || "").replace(/\[\w+:([^\]]+)\]/g, (m, n) => (n + "            ").slice(0, 12)); const k = say.toLowerCase().indexOf(a.toLowerCase()); if (k < 0) throw new Error(`shot cue "${a}" not in ${r.id}`); return (r.voT ?? r.t0) + k / say.length * (r.voD ?? 3) - 0.2; };
for (const r of T) r.shotT = (r.shots || []).map((sh) => shotAt(r, sh.at));
// owner 2026-12-08: the 1791-1804 revolution is one vertical timeline that climbs upward; the camera moves to each event
// and then pushes into the important part of its picture (beat.tl: [{ at, year, label, img, focus: [x%, y%, scale] }]).
const TL = T.flatMap((r) => (r.tl || []).map((n) => ({ ...n, t: shotAt(r, n.at) })));
for (const r of T) if (r.tl) r.tlT = r.tl.flatMap((n) => { const a = shotAt(r, n.at); return a > r.t0 + 0.3 ? [a, a + 1.4] : [a + 1.4]; });
for (const r of T) r.shotU = (r.shots || []).map((sh) => sh.until !== undefined ? shotAt(r, sh.until) : r.t1);
const vidRow = (r) => { const k = CLIP[r.hear]; return k.frames?.n ? [{ id: r.id + "_v", t0: r.t0, t1: r.t1, act: r.act, clipT: r.t0 + LEAD,
  card: { type: "plate", frame: true, video: k.frames, img: null, tag: "REAL RECORDING · WIKITONGUES", cap: `${k.place.split(" · ")[0]} · ${k.credit}` } }] : []; };
// owner 2026-12-08: word cards/tables/chapter cards that would sit on the map for too long get a dimmed photo behind them (beat.bg)
const bgRow = (r) => r.bg ? [{ id: r.id + "_bg", t0: r.t0, t1: r.t1, act: r.act, card: { type: "plate", img: r.bg.img, pos: r.bg.pos, cap: r.bg.cap, bgdim: true } }] : [];
const SHOTROWS = T.flatMap((r) => [...bgRow(r), ...(r.hear ? vidRow(r) : []), r, ...(r.shots || []).map((sh, j) => sh.img ? { id: r.id + "_s" + j, t0: r.shotT[j], t1: r.shotU[j], say: r.say, voT: r.voT, voD: r.voD, act: r.act,
  card: { type: "plate", img: sh.img, cap: sh.cap, tag: sh.tag, frame: !!sh.frame, pos: sh.pos, punch: sh.punch, text: sh.text !== undefined ? sh.text : (["plate", undefined].includes(r.card?.type) ? r.card?.text : undefined) } } : null).filter(Boolean)]);
fs.writeFileSync(path.join(OUT, `longform_${key}_timeline.json`), JSON.stringify(T.map((r) => ({ id: r.id, t0: r.t0, t1: r.t1, type: r.hear ? "hear" : (r.card?.type || (r.card ? "text" : "map")), img: r.card?.img, voT: r.voT, voD: r.voD, vo: r.vo, clipT: r.clipT, clipD: r.hear ? CLIP[r.hear].d : undefined, midroll: r.midroll, readHold: r.readHold, shotT: [...(r.shotT || []), ...(r.tlT || []), ...(r.card?.bAt ? [shotAt(r, r.card.bAt)] : []), ...(r.shotU || []).filter((u) => u < r.t1 - 0.01), ...[r.card?.punch, ...(r.shots || []).map((sh) => sh.punch)].filter(Boolean).map((pu) => shotAt(r, pu.at))], vid: !!(r.hear && CLIP[r.hear].frames?.n), bg: !!r.bg, say: r.say })), null, 1));
console.log(`  ${T.length} beats, total ${TOTAL.toFixed(1)} s (${Math.floor(TOTAL / 60)}:${String(Math.round(TOTAL % 60)).padStart(2, "0")})`);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const chapters = [{ t: 0, title: "Intro" }, ...T.filter((r) => r.card?.type === "chapter").map((r) => ({ t: r.t0, title: r.card.title }))];
const midrolls = T.filter((r) => r.midroll).map((r) => r.t1 - 0.4);
if (has("plan")) { const rows = T.map((r) => [r.id, r.t0.toFixed(1), r.t1.toFixed(1), (r.t1 - r.t0).toFixed(1), r.hear ? "RECORDING " + r.hear : (r.card?.type || (r.card ? "text" : "map")) + (r.card?.text ? ": " + r.card.text.replace(/\*/g, "") : r.card?.caption ? ": " + r.card.caption : r.card?.title ? ": " + r.card.title : r.card?.name ? ": " + r.card.name : ""), r.cam ? "cam" : "", r.say || ""].join("\t")); fs.writeFileSync(opt("plan"), "id\tt0\tt1\tdur\tvisual\tcamMove\tnarration\n" + rows.join("\n") + "\n"); console.log("plan " + opt("plan")); }
if (has("timeline")) process.exit(0);
fs.writeFileSync(path.join(OUT, `longform_${key}_chapters.txt`), chapters.map((c) => `${fmt(c.t)} ${c.title}`).join("\n") + "\n\nMid-roll points: " + midrolls.map(fmt).join(", ") + "\n");

// ───────── map geometry ─────────
const S = EP.proj?.scale || 6000, pxPerDeg = S * Math.PI / 180;
const proj = d3.geoAzimuthalEqualArea().rotate(EP.proj?.rotate || [-22, -62]).scale(S).translate([0, 0]).clipExtent(EP.proj?.clip || [[-4200, -3600], [4200, 3600]]);
const gp = d3.geoPath(proj).digits(1);
const P = (k) => { const ll = Array.isArray(k) ? k : EP.places[k]; if (!ll) throw new Error("no place " + k); return proj(ll).map(r1); };
const w50 = JSON.parse(fs.readFileSync(nm("world-atlas/countries-50m.json"))), f50 = topo.feature(w50, w50.objects.countries).features;
const w10 = JSON.parse(fs.readFileSync(nm("world-atlas/countries-10m.json"))), f10 = topo.feature(w10, w10.objects.countries).features;
const NB = EP.proj?.near || [-15, 60, 48, 78]; const near = (f) => { const [[a, b], [c, d]] = d3.geoBounds(f); return c > NB[0] && a < NB[1] && d > NB[2] && b < NB[3]; };
const landD = f50.filter(near).filter((f) => !Object.values(EP.regions).map((v) => v.id).includes(f.id)).map((f) => gp(f) || "").join("");
const REG = Object.fromEntries(Object.entries(EP.regions).map(([k, v]) => [k, gp(f10.find((x) => x.id === v.id))]));
const ring = (pts) => { let r = [...pts, pts[0]]; if (d3.geoArea({ type: "Polygon", coordinates: [r] }) > 2 * Math.PI) r = r.reverse(); return r; };
const AREA = Object.fromEntries(Object.entries(EP.areas).map(([k, pts]) => [k, gp({ type: "Polygon", coordinates: [ring(pts)] })]));
const finD = REG[EP.clipRegion || "finland"];

// camera keyframes
const camK = [];
for (const r of T) { const cams = []; if (r.cam) cams.push([r.t0, r.cam]); (r.shots || []).forEach((sh, j) => { if (sh.cam) cams.push([r.shotT[j], sh.cam]); });
  for (const [ct, cm] of cams) { const [x, y] = proj(cm.c); const z = H / (cm.h * pxPerDeg); const last = camK[camK.length - 1]; if (!last || last.x !== x || last.y !== y || last.z !== z) camK.push({ t: ct, x, y, z }); } }
// fills (regions + areas)
const fillK = {}; for (const k of [...Object.keys(REG), ...Object.keys(AREA)]) fillK[k] = [];
for (const r of T) {
  if (r.fill) for (const [k, v] of Object.entries(r.fill)) { if (!fillK[k]) throw new Error("no region " + k); fillK[k].push({ t: r.t0 + 0.2, c: v }); }
  if (r.fillSeq) for (const st of r.fillSeq) for (const [k, v] of Object.entries(st.fill)) fillK[k].push({ t: (r.voT ?? r.t0) + st.at * (r.voD ?? r.d), c: v });
}
for (const k in fillK) fillK[k].sort((a, b) => a.t - b.t);
// persistent states: year, kicker, line, route
const stepK = (prop) => T.filter((r) => prop in r).map((r) => ({ t: r.t0, v: r[prop] }));
const yearK = stepK("year"), kickK = stepK("kicker");
const lineK = stepK("line").map((k) => ({ ...k, v: k.v && { d: "M" + k.v.pts.map((p) => P(p).join(",")).join(" L"), label: k.v.label, at: P(k.v.pts[Math.floor(k.v.pts.length / 2)]) } }));
const routeK = stepK("route").map((k) => { if (!k.v) return k; const a = P(k.v.from), b = P(k.v.to), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; return { ...k, v: { d: `M${a} Q${r1(mx - dy * 0.25)},${r1(my + dx * 0.25)} ${b}` } }; });
// labels: a set lasts until the next beat that sets labels or moves the camera
const labelSets = []; let curL = null;
for (const r of T) {
  if (r.labels || (r.cam && curL)) { if (curL) curL.tOut = r.t0; curL = null; }
  if (r.labels && r.labels.length) { curL = { tIn: r.t0 + (r.cam ? 1.0 : 0.3), tOut: TOTAL, items: r.labels.map(([txt, at]) => ({ txt, p: P(at), big: txt === txt.toUpperCase(), flip: txt.includes("|") })) }; labelSets.push(curL); }
}
// person icons: a set lasts until the next beat that sets icons
const iconSets = []; let curI = null;
for (const r of T) if (r.icons) {
  if (curI) curI.tOut = r.t0; curI = null;
  if (r.icons.length) {
    const items = []; r.icons.forEach((g) => { const p = P(g.at); for (let i = 0; i < g.n; i++) { const row = Math.floor(i / 3), col = i % 3, inRow = Math.min(3, g.n - row * 3); items.push({ p, dx: (col - (inRow - 1) / 2) * 50, dy: row * 70 - 35 * Math.floor((g.n - 1) / 3), color: g.color, k: items.length, then: g.thenN === undefined || i < g.thenN }); } });
    curI = { tIn: r.t0 + (r.cam ? 1.1 : 0.4), tOut: TOTAL, items }; iconSets.push(curI);
  }
}
// movers: people who walk (or sail, with a boat) from one place to another during a beat
const movers = []; T.forEach((r) => (r.walk || []).forEach((g) => { const a = P(g.from), b = P(g.to); for (let i = 0; i < g.n; i++) movers.push({ a, b, color: g.color, sea: !!g.sea, k: i, n: g.n, tA: r.t0 + 0.5 + i * 0.22, tB: r.t1 - 0.5, tOut: r.t1 + 0.3 }); }));
// speech bubbles on the map: a phrase and its translation
const bubbles = []; T.forEach((r) => (r.bubbles || []).forEach((b, i) => bubbles.push({ p: P(b.at), a: b.a, b: b.b, tIn: r.t0 + 0.6 + i * 0.6, tOut: r.t1 })));
// then/now wipe: a line sweeps across; people right of it show the 'then' state (hidden if they were not there yet)
const wipes = T.filter((r) => r.wipe).map((r) => ({ tA: r.t0 + 0.9, tB: Math.min(r.t1 - 0.6, r.t0 + 4.2), tIn: r.t0 + 0.3, tOut: r.t1, now: r.wipe.now, then: r.wipe.then }));
// timeline ribbon (1100-2030): the marker follows the year chip
const yearNum = (v) => { if (!v) return null; const s = String(v); if (/today/.test(s)) return 2024; const ys = [...s.matchAll(/(\d{4})(s?)/g)]; if (!ys.length) return null; const n = +ys[ys.length - 1][1]; return !ys[ys.length - 1][2] ? n : n % 100 === 0 ? n + 50 : n + 5; };
const ribK = yearK.map((k) => ({ t: k.t, v: yearNum(k.v) })).filter((k) => k.v);
const RIB = EP.rib || { x0: 1100, x1: 2030, segs: [[1150, 1250, "rgba(217,164,65,.45)", "LEGEND"], [1250, 1809, "#d9a441", "SWEDEN"], [1809, 1917, "#c0463c", "RUSSIA"], [1917, 2024, "#e8eef7", "INDEPENDENT"]], ticks: [1200, 1323, 1500, 1700, 1809, 1917, 2024] };
const imgDir = path.join(INC, "img"), IMG = (f) => furl(path.join(imgDir, f));
const imgWH = (f) => spawnSync(PY, [path.join(HERE, "img_tool.py"), "wh", path.join(imgDir, f)], { encoding: "utf8" }).stdout.trim().split(/\s+/).slice(0, 2).map(Number);
// cards
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const hl = (s) => esc(s).replace(/\*([^*]+)\*/g, '<b class="hl">$1</b>');
const person = (c, s = 1, badge = false) => `<svg viewBox="${badge ? "-6 -5 32 36" : "0 0 20 28"}" style="width:${(badge ? 32 : 20) * s}px;height:${(badge ? 36 : 28) * s}px">${badge ? `<rect x="-5" y="-4" width="30" height="34" rx="9" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1"/>` : ""}<circle cx="10" cy="6" r="5.2" fill="${c}" stroke="#fff" stroke-width="${badge ? 0 : 1.4}"/><path d="M1.5 27 v-7.5 a8.5 8.5 0 0 1 17 0 v7.5z" fill="${c}" stroke="#fff" stroke-width="${badge ? 0 : 1.4}"/></svg>`;
// walking person: head, body, two legs that swing (ids: <id>a/<id>b legs, <id>f flip group, <id>c body colour)
const walker = (id, c, s = 1.9) => `<svg viewBox="0 0 24 46" style="width:${24 * s}px;height:${46 * s}px;overflow:visible"><ellipse cx="12" cy="44" rx="8" ry="2.2" fill="rgba(0,0,0,.28)"/><g id="${id}f"><g id="${id}a"><line x1="10" y1="29" x2="10" y2="42" stroke="#2b2118" stroke-width="3.4" stroke-linecap="round"/></g><g id="${id}b"><line x1="14" y1="29" x2="14" y2="42" stroke="#2b2118" stroke-width="3.4" stroke-linecap="round"/></g><rect id="${id}c" x="5.5" y="13" width="13" height="18" rx="4.5" fill="${c}" stroke="#2b2118" stroke-width="1.6"/><circle cx="12" cy="7" r="5.6" fill="#f3c9a0" stroke="#2b2118" stroke-width="1.6"/><circle cx="14" cy="6.4" r=".9" fill="#2b2118"/></g></svg>`;
const boat = `<svg viewBox="0 0 120 40" style="position:absolute;left:50%;top:100%;width:130px;transform:translate(-50%,-62%)"><path d="M4 14 H116 L100 36 H20 Z" fill="#7a4b2a" stroke="#2b2118" stroke-width="2.4"/><path d="M10 14 H110" stroke="#c99a62" stroke-width="3"/></svg>`;
const flagUrl = (c) => furl(nm(`flag-icons/flags/4x3/${c}.svg`));
const CARDS = SHOTROWS.filter((r) => r.card || r.hear).map((r, i) => {
  const c = r.card || {}; const id = "c" + i; let html = "", cls = "card", extra = {};
  if (r.hear) {
    const k = CLIP[r.hear]; cls = "hear";
    const wj = path.join(CACHE, `wj_${r.hear}.png`); if (!fs.existsSync(wj)) spawnSync(PY, [path.join(HERE, "img_tool.py"), "trim", path.join(HERE, k.wojak), wj, "420x420"]);
    html = `<div class="qrow"><div class="wj" style="background-image:url('${furl(wj)}')"><img class="fl" src="${flagUrl(k.flag)}"></div>
      <div class="qbody"><div class="qk"><span class="eq">${[0, 1, 2, 3].map((j) => `<i id="${id}e${j}"></i>`).join("")}</span>REAL RECORDING · ${esc(k.name)}</div><div class="qt2" id="${id}q"></div>
      <div class="qs">${esc(k.place)}${k.year ? " · " + esc(k.year) : ""}</div></div></div><div class="bar"><div class="barf" id="${id}f"></div></div>`;
    extra = { clipT: r.clipT, clipD: k.d, lines: k.lines };
  } else if (c.type === "number") { cls = "card num"; html = `<div class="big" id="${id}n">0</div><div class="cap">${esc(c.caption)}</div>`; extra = { from: c.from, to: c.to, dec: c.dec, pre: c.prefix || "", suf: c.suffix || "" }; }
  else if (c.type === "grid") { cls = "card grid"; const bl = Math.max(c.blue, c.blueFrom || 0); html = `<div class="gw">${Array.from({ length: c.n }, (_, j) => `<span class="gi" id="${id}g${j}">${person(EP.colors.fi, 1.55)}${j < bl ? `<span class="gb" id="${id}g${j}b">${person(EP.colors.sv, 1.55)}</span>` : ""}</span>`).join("")}</div><div class="cap" id="${id}cap">${esc(c.caption)}</div>`; extra = { n: c.n, blue: c.blue, blueFrom: c.blueFrom || c.blue, reAt: c.reAt || 0, cap2: c.caption2 || null }; }
  else if (c.type === "chart") { cls = "card chart"; const mx = Math.max(...c.bars.map((b) => b[1])); html = `<div class="kick">${esc(c.caption)}</div><div class="bars">${c.bars.map((b, j) => `<div class="bc"><div class="bv">${esc(b[2])}</div><div class="bb" id="${id}b${j}" style="height:${(b[1] / mx * 330).toFixed(0)}px"></div><div class="bl">${esc(b[0])}</div></div>`).join("")}</div>`; extra = { n: c.bars.length }; }
  else if (c.type === "versus") { cls = "card vs"; html = `<div class="vsr"><div><div class="vy">${esc(c.a[0])}</div><div class="vn">${esc(c.a[1])}</div></div><div class="va" id="${id}ar">→</div><div id="${id}b"><div class="vy">${esc(c.b[0])}</div><div class="vn">${esc(c.b[1])}</div></div></div><div class="cap">${esc(c.caption)}</div>`;  extra = { bT: c.bAt ? shotAt(r, c.bAt) : null }; }
  else if (c.type === "quote") { cls = "card quote"; html = `<div class="kick">${esc(c.kicker)}</div><div class="qt">“${esc(c.text)}”</div>`; }
  else if (c.type === "doc") { cls = "card doc"; html = `<div class="kick">${esc(c.kicker)}</div><div class="dt">${esc(c.title)}</div><div class="tx">${hl(c.text)}</div>`; }
  else if (c.type === "chapter") { cls = "chap"; html = `<div class="chn">CHAPTER ${c.num}</div><div class="cht">${esc(c.title)}</div>`; }
  else if (c.type === "title") { cls = "titlec"; html = `<div class="tk">LINGODUDE</div><div class="tt">${EP.cardTitle.map(esc).join("<br>")}</div>`; }
  else if (c.type === "end") { cls = "endc"; html = `<div class="el">${logoSvg(120)}</div><div class="et">${esc(EP.endText || "Which minority language should we map next?")}</div>`; }
  else if (c.type === "portrait") { cls = "card port"; html = `<div class="pf${c.mystery ? " myst" : ""}" style="${c.mystery ? "" : `background-image:url('${IMG(c.img)}');background-position:${c.pos || "50% 25%"};background-size:${c.zoom || "cover"}`}">${c.mystery ? `<svg viewBox="0 0 100 100"><circle cx="50" cy="36" r="20" fill="#2b2118"/><path d="M14 100 a36 34 0 0 1 72 0z" fill="#2b2118"/><text x="50" y="45" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="30" fill="#f6f1e6">?</text></svg>` : ""}</div><div class="pt"><div class="pn">${esc(c.name)}</div><div class="pr">${hl(c.role)}</div></div>`; }
  else if (c.type === "doc3d" || c.type === "docflat") {
    const [iw, ih] = imgWH(c.img), ph = c.type === "doc3d" ? 860 : 700, pw = Math.round(ph * iw / ih), [x0, y0, x1, y1] = c.hl;
    cls = c.type === "doc3d" ? "docz" : "card flat";
    const paper = `<div class="paper" id="${id}p" style="width:${pw}px;height:${ph}px"><img src="${IMG(c.img)}" style="width:100%;height:100%"><div class="hlr" id="${id}h" style="left:${x0 * 100}%;top:${y0 * 100}%;height:${(y1 - y0) * 100}%;width:0"></div></div>`;
    html = c.type === "doc3d" ? `<div class="desk"></div><div class="dstage" id="${id}s">${paper}</div><div class="dcap"><span>${esc(c.kicker)}</span>${esc(c.title)}</div>` : `${paper}<div class="fcap"><span>${esc(c.kicker)}</span>${esc(c.title)}</div>`;
    extra = { hw: (x1 - x0) * 100, hx: (x0 + x1) / 2, hy: (y0 + y1) / 2, pw, ph, full: c.type === "doc3d" };
  }
  else if (c.type === "pin") { cls = "pin"; html = `<div class="pimg" style="background-image:url('${IMG(c.img)}')"></div><div class="pcap">${esc(c.cap)}</div>`; extra = { p: P(c.at), rot: c.rot ?? -3 }; }
  else if (c.type === "tl") { cls = "plate tlc"; const SP = 760, n = TL.length;
    html = `<div class="tlgrid"></div><div class="tlcol" id="${id}col"><div class="tlsp" style="top:${540 - (n - 1) * SP - 500}px;height:${(n - 1) * SP + 1200}px"></div><div class="tlsf" id="${id}fill" style="top:540px;height:700px"></div>`
      + TL.map((nd, j) => { const [iw, ih] = imgWH(nd.img), a = iw / ih; let h = 700, w = h * a; if (w > 1150) { w = 1150; h = w / a; }
        return `<div class="tln" id="${id}n${j}" style="top:${540 - j * SP}px"><div class="tlt"><div class="tly">${esc(nd.year)}</div><div class="tll">${hl(nd.label)}</div></div><div class="tld"></div>`
          + `<div class="tlb" style="left:${Math.max(640, 1240 - w / 2).toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;top:${(-h / 2).toFixed(0)}px"><div class="tli" id="${id}n${j}i" style="background-image:url('${IMG(nd.img)}')"></div></div></div>`; }).join("")
      + `</div><div class="plcap ftag"><i></i>THE REVOLUTION · 1791–1804</div>`;
    extra = { full: true, SP }; }
  else if (c.type === "plate" && c.frame) { // owner 2026-12-08: archive picture in a frame on a blurred copy of itself (WWII-channel look, LingoDude colours)
    cls = "plate framec" + (c.video ? " vidc" : ""); const src0 = c.video ? furl(path.join(c.video.dir, "f_0001.jpg")) : IMG(c.img);
    html = `<div class="fbg" style="background-image:url('${src0}')"></div><div class="fgrid"></div><div class="fpic" id="${id}i"><img id="${id}v" src="${src0}"></div>`
      + `<div class="plcap ftag"><i></i>${esc(c.tag)}</div>${c.text ? `<div class="pltx"><div class="tx">${hl(c.text)}</div></div>` : ""}`; extra = { full: true, frame: true, vid: c.video ? furl(c.video.dir) + "/f_" : null, nfr: c.video?.n, clipT: r.clipT, punch: c.punch ? { t: shotAt(r, c.punch.at), x: c.punch.x, y: c.punch.y, s: c.punch.s } : null }; }
  else if (c.type === "plate" && c.quote) { // quote over a darkened photo
    cls = "plate quotec"; html = `<div class="pl" id="${id}i" style="background-image:url('${IMG(c.img)}');background-position:${c.pos || "50% 50%"}"></div><div class="qshade"></div>`
      + `<div class="pqw"><div class="pq">“${hl(c.quote)}”</div><div class="pqb">${esc(c.by)}</div></div><div class="plcap sm">${esc(c.cap)}</div>`; extra = { full: true, punch: c.punch ? { t: shotAt(r, c.punch.at), x: c.punch.x, y: c.punch.y, s: c.punch.s } : null }; }
  else if (c.type === "table") { // explainer table: English | French | Kreyòl, cells appear when the narration reaches them
    cls = "card tbl"; const cell = (v, k) => `<div class="tc ${k}">${esc(v).replace(/\*([^*]+)\*/g, '<b>$1</b>')}</div>`;
    const sayW = String(r.say || "").replace(/\[\w+:([^\]]+)\]/g, (m, n) => (n + "            ").slice(0, 12)), cueT = (q) => { const k = q ? sayW.toLowerCase().indexOf(q.toLowerCase()) : 0; return (r.voT ?? r.t0) + Math.max(0, k) / sayW.length * (r.voD ?? 3); };
    html = `<div class="kick">${esc(c.caption)}</div><div class="tg">${c.head.map((h, j) => `<div class="th h${j}">${esc(h)}</div>`).join("")}`
      + c.rows.map((row, j) => row.slice(0, 3).map((v, k) => `<div id="${id}r${j}_${k}" style="opacity:0;grid-row:${j + 2};grid-column:${k + 1}">${cell(v, ["en", "fr", "kr"][k])}</div>`).join("")).join("") + `</div>`;
    extra = { cells: c.rows.map((row) => [cueT(row[3]), cueT(row[3]), cueT(row[4] ?? row[3])]) }; }
  else if (c.type === "plate" && c.bgdim) { cls = "plate bgc"; extra = { full: true }; html = `<div class="pl" id="${id}i" style="background-image:url('${IMG(c.img)}');background-position:${c.pos || "50% 50%"}"></div><div class="plcap sm">${esc(c.cap)}</div>`; }
  else if (c.type === "plate") { cls = "plate"; extra = { punch: c.punch ? { t: shotAt(r, c.punch.at), x: c.punch.x, y: c.punch.y, s: c.punch.s } : null }; html = `<div class="pl" id="${id}i" style="background-image:url('${IMG(c.img)}');background-position:${c.pos || "50% 50%"}"></div><div class="plcap${c.text ? " sm" : ""}">${esc(c.cap)}</div>${c.text ? `<div class="pltx"><div class="tx">${hl(c.text)}</div></div>` : ""}`; extra = { ...extra, full: true }; }
  else if (c.type === "dochand" && fs.existsSync(path.join(CACHE, "hand", r.id, "f_0001.jpg"))) {
    // owner-approved hand-held-document skill (HandHeldDocSynth), pre-rendered by handdoc/render.mjs as a frame sequence
    const hd = path.join(CACHE, "hand", r.id); cls = "docz";
    html = `<img id="${id}v" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div class="dcap"><span>${esc(c.kicker)}</span>${esc(c.title)}</div>`;
    extra = { hand: furl(hd) + "/f_", nfr: fs.readdirSync(hd).filter((n) => /^f_\d+\.jpg$/.test(n)).length };
  }
  else if (c.type === "dochand") {
    const [iw, ih] = imgWH(c.img), ph = 1000, pw = Math.round(ph * iw / ih), [x0, y0, x1, y1] = c.hl; cls = "docz";
    const hx = { l: -pw / 2 - 200, r: pw / 2 - 100 }, tx = { l: -pw / 2 - 50, r: pw / 2 - 70 }, hy = ph / 2 - 330;
    const hand = (side) => `<svg class="hand ${side}" style="left:${hx[side]}px;top:${hy}px" viewBox="0 0 220 260"><rect x="40" y="150" width="150" height="130" rx="30" fill="#24365e"/><rect x="40" y="140" width="150" height="26" rx="10" fill="#e9e1d0"/><path d="M60 150 C40 90 50 40 80 30 L150 22 C178 20 190 40 186 70 L180 150 Z" fill="#e9b893" stroke="#8a5a3c" stroke-width="4"/></svg>`;
    const thumb = (side) => `<svg class="thumb ${side}" style="left:${tx[side]}px;top:${hy + 40}px" viewBox="0 0 120 120"><path d="M20 110 C10 70 20 30 50 18 C78 8 96 24 92 50 C88 72 70 92 60 110 Z" fill="#efc29f" stroke="#8a5a3c" stroke-width="4"/><path d="M48 34 C60 28 74 30 80 40" fill="none" stroke="#c9906c" stroke-width="5" stroke-linecap="round"/></svg>`;
    html = `<div class="hbg"></div><div class="hstage" id="${id}s">${hand("l")}${hand("r")}<div class="paper" id="${id}p" style="width:${pw}px;height:${ph}px"><img src="${IMG(c.img)}" style="width:100%;height:100%"><div class="hlr" id="${id}h" style="left:${x0 * 100}%;top:${y0 * 100}%;height:${(y1 - y0) * 100}%;width:0"></div></div>${thumb("l")}${thumb("r")}</div><div class="dcap"><span>${esc(c.kicker)}</span>${esc(c.title)}</div>`;
    extra = { hw: (x1 - x0) * 100, full: true };
  }
  else if (c.type === "photo") { cls = "card photo"; html = `<div class="ph" style="background-image:url('${IMG(c.img)}');background-position:${c.pos || "50% 50%"}"></div><div class="cap">${esc(c.caption)}</div>`; }
  else if (c.type === "race") {
    const X = (y) => 40 + (y - c.x0) / (c.x1 - c.x0) * 680, Y = (v) => 380 - v / c.max * 340;
    const line = (s, j, col) => `<path id="${id}l${j}" d="M${s.pts.map(([y, v]) => X(y).toFixed(0) + "," + Y(v).toFixed(0)).join(" L")}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="0 1"/>`
      + `<text id="${id}t${j}" x="${X((c.x0 + c.x1) / 2 - 15)}" y="${Y((s.pts[1][1] + s.pts[2][1]) / 2) - (j === 0 ? 40 : 22)}" text-anchor="middle" font-family="Fraunces" font-weight="900" font-size="32" fill="${col}" opacity="0">${esc(s.label)}</text>`;
    html = `<div class="kick">${esc(c.caption)}</div><svg viewBox="0 0 760 420" style="width:720px;height:398px"><line x1="40" y1="380" x2="730" y2="380" stroke="#8a7d6c" stroke-width="2"/>${c.years.map((y) => `<text x="${X(y)}" y="412" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#d9d2c4">${y}</text>`).join("")}${(c.yticks || []).map(([v, lab]) => `<line x1="40" x2="730" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.12)" stroke-width="2"/><text x="44" y="${Y(v) - 8}" font-family="Inter" font-weight="800" font-size="20" fill="#9c958a">${lab}</text>`).join("")}${c.series.map((s2) => s2.pts.filter((_, k, all) => k === 0 || k === all.length - 1).map(([y, v]) => `<text x="${X(y)}" y="${Y(v) - 14}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="19" fill="${s2.color}">${s2.fmt ? s2.fmt(v) : v}</text>`).join("")).join("")}${c.series.map((s, j) => line(s, j, s.color)).join("")}</svg><div class="cap" style="font-size:24px">${esc(c.note)}</div>`;
    cls = "card race"; extra = { n: c.series.length };
  }
  else { html = `<div class="tx">${hl(c.text)}</div>`; }
  const tIn = r.t0 + (r.card?.type === "chapter" ? 0.15 : r.cam && !r.hear && !["plate", "dochand", "doc3d", "tl"].includes(c.type) ? 0.9 : 0.25);
  let tOut = r.t1 - 0.3; if (["doc3d", "dochand"].includes(c.type)) tOut = Math.min(tOut, tIn + 6.6); // 3D documents: ~6.6 s max (owner: 2 s longer than before)
  return { id, type: r.hear ? "hear" : c.type || "text", cls, html, tIn, tOut, voT: r.voT ?? r.t0, voD: r.voD ?? r.d, dim: ["chapter", "title", "end"].includes(c.type), ...extra };
});

// owner 2026-12-08: no map between two images. A plate stays up until the next image (or a chapter/end card over the
// next image) has fully faded in.
const FULLS = ["plate", "doc3d", "dochand", "docflat", "tl"];
CARDS.forEach((C, i) => { if (!FULLS.includes(C.type)) return; const nx = CARDS.slice(i + 1).filter((N) => N.tIn > C.tIn + 0.5 && N.tIn > C.tOut - 1.5).sort((a, b) => a.tIn - b.tIn); const n1 = nx[0], n2 = nx[1]; C.capOut = C.tOut;
  if (n1 && (FULLS.includes(n1.type) || (C.type === "plate" && n1.type === "end"))) C.tOut = Math.max(C.tOut, n1.tIn + 0.75); // fade out only after the next picture is fully in (no map ghost between two pictures)
  else if (n1 && n1.type === "chapter" && n2?.type === "plate") C.tOut = Math.max(C.tOut, n2.tIn + 0.45); });
// ───────── page ─────────
const fontCss = ["fraunces/700.css", "fraunces/800.css", "fraunces/900.css", "fraunces/700-italic.css", "inter/700.css", "inter/800.css", "montserrat/800.css"].map((f) => `<link rel="stylesheet" href="${furl(nm("@fontsource/" + f))}">`).join("");
const DATA = { TL: TL.map((n) => ({ t: n.t, f: n.focus || [50, 45, 1.3] })), W, H, OX, camK, fillK, yearK, kickK, lineK, routeK, labelSets, iconSets, movers, bubbles, wipes, ribK, RIB, CARDS: CARDS.map(({ html, cls, ...x }) => x), CAP: Object.fromEntries(SHOTROWS.filter((r) => r.card || r.hear).map((r, i) => ["c" + i, r.card?.caption || ""])) };
const page = `<!doctype html><meta charset="utf-8">${fontCss}<style>
*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;background:#174a63;font-family:Inter}
.a{position:absolute}#sea{position:absolute;inset:0;background:radial-gradient(ellipse at 62% 48%,#2c7090 0%,#21607e 50%,#143a4f 100%)}
#map{position:absolute;inset:0}.land{fill:#e9dcbf;stroke:#c9b48e;stroke-width:1}.reg{stroke:rgba(60,40,20,.35);stroke-width:1}
#hi{filter:drop-shadow(0 5px 0 rgba(70,45,20,.35)) drop-shadow(0 10px 14px rgba(0,0,0,.25))}
#dim{position:absolute;inset:0;background:rgba(14,26,34,.62)}
.lab{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:800 30px Inter;letter-spacing:.1em;color:#2b2118;text-shadow:0 0 6px #fff,0 0 3px #fff,0 0 12px rgba(255,255,255,.8)}
.lab.s{font:italic 700 34px Fraunces;letter-spacing:0}
.ic{position:absolute;transform:translate(-50%,-100%);filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.card,.hear{position:absolute;left:48px;bottom:48px;width:max-content;max-width:1640px;background:rgba(19,21,38,.97);border:1px solid rgba(255,255,255,.09);border-radius:10px;box-shadow:0 14px 40px rgba(0,0,0,.45);padding:24px 32px;color:#f3ede1;transform-origin:0 100%}
.tx{font:700 48px/1.2 Fraunces;white-space:nowrap}.hl{color:#ff5b4f;font-weight:800;white-space:nowrap}
.num .big{font:900 170px/1 Fraunces;color:#ff5b4f}.cap{font:800 34px/1.3 Inter;letter-spacing:.06em;color:#d9d2c4;margin-top:14px;text-transform:uppercase;white-space:nowrap}
.kick{font:800 24px Inter;letter-spacing:.14em;color:#f2b84b;margin-bottom:14px}
.qt{font:italic 700 62px/1.2 Fraunces}.dt{font:900 66px/1.1 Fraunces;margin-bottom:16px}
.doc{background:#fbf5e4;border:3px solid #cbb98f}
.gw{display:grid;grid-template-columns:repeat(10,1fr);gap:6px 10px;justify-items:center}.gi{display:block;position:relative}.gb{position:absolute;left:0;top:0}
.bars{display:flex;align-items:flex-end;justify-content:space-between;height:430px;padding-top:10px}.bc{display:flex;flex-direction:column;align-items:center;width:104px}
.bb{width:78px;background:#2f6fd0;border-radius:6px 6px 0 0;transform-origin:bottom}.bv{font:900 34px Fraunces;color:#ff5b4f;margin-bottom:8px}.bl{font:800 30px Inter;margin-top:10px;color:#d9d2c4}.chart{width:860px}
.vs{width:max-content}.vsr{display:flex;align-items:center;gap:60px;text-align:center}.vy{font:800 40px Inter;color:#d9d2c4}.vn{font:900 84px/1.1 Fraunces;color:#ff5b4f}.va{font:900 90px Fraunces;color:#f3ede1}
.chap,.titlec,.endc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(19,21,38,.94);border:1px solid rgba(255,255,255,.1);border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center;padding:56px 80px;color:#f3ede1}
.chn{font:800 34px Inter;letter-spacing:.2em;color:#f2b84b;margin-bottom:12px}.cht{font:900 96px/1.1 Fraunces;white-space:nowrap}
.tk{font:800 30px Inter;letter-spacing:.24em;color:#f2b84b;margin-bottom:20px}.tt{font:900 80px/1.14 Fraunces;white-space:nowrap}
.endc{background:#16182b;color:#fff;padding:60px 90px}.et{font:800 64px/1.2 Fraunces;margin-top:26px;white-space:nowrap}.es{font:700 30px Inter;margin-top:20px;color:#cfd3e6}
.rec{display:inline-block;background:#c8322b;color:#fff;font:800 26px Inter;letter-spacing:.12em;padding:6px 16px;border-radius:6px;margin-bottom:22px}
.hrow{display:flex;gap:30px;align-items:center}.wj{position:relative;flex:none;width:230px;height:230px;border-radius:50%;background:#dfe7ef center 18%/cover no-repeat;border:6px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.fl{position:absolute;right:-14px;bottom:4px;width:86px;border-radius:6px;box-shadow:0 4px 10px rgba(0,0,0,.4)}
.hn{font:800 50px/1.1 Inter;color:#1c1712}.hp{font:700 34px/1.25 Inter;color:#3a3029;margin-top:10px}.hs{font:italic 700 32px/1.25 Fraunces;color:#3a3029;margin-top:6px}
.bar{height:16px;border-radius:8px;background:#d9cfbd;margin-top:30px;overflow:hidden}.barf{height:100%;width:0;background:#c8322b}
.hc{font:700 26px Inter;color:#6a5f55;margin-top:14px}
#sub{position:absolute;left:960px;bottom:54px;transform:translateX(-50%);max-width:1640px;background:#fff;border-radius:10px;padding:14px 30px;font:700 46px/1.2 Inter;color:#111;box-shadow:0 8px 24px rgba(0,0,0,.4);text-align:center}
#year{position:absolute;right:48px;top:40px;background:rgba(19,21,38,.92);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:6px 24px;font:900 58px Fraunces;color:#f3ede1;box-shadow:0 6px 18px rgba(0,0,0,.35)}
#kick{position:absolute;left:48px;top:44px;background:rgba(19,21,38,.92);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px 24px;font:800 26px Inter;letter-spacing:.14em;color:#f2b84b;box-shadow:0 6px 18px rgba(0,0,0,.3)}
#kick:before{content:"";display:inline-block;width:14px;height:14px;border-radius:50%;background:#c8322b;margin-right:14px;vertical-align:2px}
#logo{position:absolute;right:34px;bottom:26px;background:rgba(22,24,43,.82);border-radius:14px;padding:6px 14px 2px}
.ic,.mv{position:absolute;transform:translate(-50%,-100%)}.mv{z-index:2}
.bub{position:absolute;background:#f6f1e6;border-radius:12px;padding:10px 20px 12px;box-shadow:0 8px 20px rgba(0,0,0,.35);transform-origin:20% 100%;white-space:nowrap}
.bub:after{content:"";position:absolute;left:26px;bottom:-14px;border:9px solid transparent;border-top:14px solid #f6f1e6}
.bub b{display:block;font:italic 900 46px/1.05 Fraunces;color:#1c1712}.bub span{display:block;font:700 26px Inter;color:#5a4f45;margin-top:2px}
.lab .alt{position:absolute;left:0;top:0}
.port{display:flex;gap:34px;align-items:center}.port .pf{width:200px;height:250px}.pf{flex:none;width:250px;height:310px;border-radius:50%;background-color:#d8ccb4;border:7px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.3);overflow:hidden}
.pf.myst{background:#cdbfa5;display:flex;align-items:flex-end;justify-content:center}.pf.myst svg{width:230px;height:230px}
.pn{font:900 56px/1.05 Fraunces}.pr{font:800 28px/1.3 Inter;letter-spacing:.05em;text-transform:uppercase;color:#d9d2c4;margin-top:12px}
.docz{position:absolute;inset:0;overflow:hidden}.desk{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#6b4a2f 0%,#4a3220 55%,#2a1c11 100%)}
.dstage{position:absolute;left:50%;top:50%;transform-style:preserve-3d}
.paper{position:relative;box-shadow:0 30px 60px rgba(0,0,0,.55),0 4px 10px rgba(0,0,0,.4);background:#efe6d0}
.dstage .paper{position:absolute;left:0;top:0;transform:translate(-50%,-50%)}
.hlr{position:absolute;background:rgba(255,214,0,.42);mix-blend-mode:multiply;border-radius:4px}
.dcap,.fcap{position:absolute;left:48px;bottom:48px;background:rgba(19,21,38,.94);border-radius:10px;padding:14px 28px;font:900 38px Fraunces;color:#f3ede1;box-shadow:0 10px 26px rgba(0,0,0,.45);white-space:nowrap}
.dcap span,.fcap span{display:block;font:800 22px Inter;letter-spacing:.14em;color:#c8322b;margin-bottom:4px}
.flat{background:transparent;box-shadow:none;border:0;padding:0;width:auto;max-width:none;top:50%;bottom:auto;left:64px}.flat .paper{border:10px solid #fff;box-shadow:0 18px 40px rgba(0,0,0,.5)}
.flat .fcap{position:relative;left:0;bottom:auto;transform:none;display:inline-block;margin-top:-26px;margin-left:30px}
.photo{width:900px;padding:16px}.photo .ph{width:864px;height:560px;border-radius:6px;background-size:cover}.photo .cap{margin:16px 10px 4px}
.race{width:860px}
#rib{position:absolute;left:56px;bottom:30px;width:1440px;height:60px}#rib .bar{position:absolute;left:0;right:0;top:0;height:16px;border-radius:8px;overflow:hidden;display:flex;box-shadow:0 4px 12px rgba(0,0,0,.35);background:#555}
#rib .seg{height:100%}#rib .tk{position:absolute;top:22px;transform:translateX(-50%);font:800 20px Inter;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.8)}
#ribm{position:absolute;top:-9px;width:6px;height:34px;margin-left:-3px;background:#fff;border-radius:3px;box-shadow:0 0 0 3px #c8322b,0 4px 10px rgba(0,0,0,.5)}
#wipe{position:absolute;top:0;bottom:0;width:6px;margin-left:-3px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.5)}
#wipe div{position:absolute;top:150px;white-space:nowrap;background:#fff;border-radius:8px;padding:8px 18px;font:900 40px Fraunces;color:#1c1712;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.hear{width:1180px;max-width:1180px;padding:22px 30px}.qrow{display:flex;gap:26px;align-items:center}.hear .wj{width:150px;height:150px;border-width:4px}.hear .fl{width:60px;right:-10px}
.qk{font:800 22px Inter;letter-spacing:.14em;color:#f2b84b;display:flex;align-items:center;gap:12px}.eq{display:inline-flex;gap:4px;align-items:flex-end;height:24px}.eq i{display:block;width:5px;height:8px;background:#f2b84b;border-radius:2px}
.qt2{font:700 42px/1.22 Inter;color:#fff;margin-top:8px;min-height:104px}.qs{font:italic 700 24px Fraunces;color:#c9c1b2;margin-top:6px}
.hear .bar{height:6px;margin-top:16px;background:rgba(255,255,255,.15)}.hear .barf{background:#f2b84b}
.pin{position:absolute;width:620px;background:#f6f1e6;padding:12px 12px 0;border-radius:4px;box-shadow:0 20px 40px rgba(0,0,0,.5);transform-origin:50% 100%}.pimg{width:596px;height:400px;background-size:cover;background-position:50% 50%}
.pcap{white-space:nowrap;font:800 22px Inter;letter-spacing:.06em;color:#2b2118;padding:10px 4px 12px;text-transform:uppercase}
.plate{position:absolute;inset:0;overflow:hidden;background:#111}.pl{position:absolute;inset:-2%;background-size:cover}.plcap{position:absolute;left:48px;bottom:48px;background:rgba(19,21,38,.92);border-radius:10px;padding:14px 26px;font:800 26px Inter;letter-spacing:.08em;color:#f3ede1;text-transform:uppercase}
.framec{background:#0e1020}.tlc{background:radial-gradient(ellipse at 60% 50%,#1b2036 0%,#0b0d19 75%)}.tlgrid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px}
.tlcol{position:absolute;left:0;top:0;width:1920px;height:1080px}.tlsp{position:absolute;left:557px;width:6px;background:rgba(243,237,225,.18);border-radius:3px}.tlsf{position:absolute;left:557px;width:6px;background:#f2b84b;border-radius:3px;box-shadow:0 0 18px rgba(242,184,75,.5)}
.tln{position:absolute;left:0;width:1920px;height:0}.tlt{position:absolute;right:1420px;width:470px;top:-90px;text-align:right}.tly{font:900 84px/1 Fraunces;color:#ff5b4f}.tll{margin-top:16px;font:700 36px/1.25 Inter;color:#f3ede1}.tll .hl{color:#f2b84b}
.tld{position:absolute;left:538px;top:-22px;width:44px;height:44px;border-radius:50%;background:#0b0d19;border:8px solid #f2b84b;box-shadow:0 0 22px rgba(242,184,75,.6)}
.tlb{position:absolute;left:640px;overflow:hidden;border:8px solid #f3ede1;border-radius:4px;box-shadow:0 24px 60px rgba(0,0,0,.6);background:#222}.tli{position:absolute;inset:0;background-size:100% 100%}.fbg{position:absolute;inset:-80px;background-size:cover;background-position:center;filter:blur(30px) brightness(.32) saturate(.5)}
.fgrid{position:absolute;inset:0;background-image:linear-gradient(rgba(243,237,225,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(243,237,225,.07) 1px,transparent 1px);background-size:54px 54px}
.fpic{position:absolute;left:50%;top:48%;background:#f6f1e6;padding:14px;box-shadow:0 30px 80px rgba(0,0,0,.65);transform:translate(-50%,-50%)}.fpic img{display:block;max-width:1280px;max-height:790px}
.vidc .fpic{top:41%}.vidc .fpic img{max-height:640px;max-width:1180px}
.plcap.ftag{left:auto;right:48px;top:40px;bottom:auto;display:flex;align-items:center;gap:14px;background:#131526;border:1px solid rgba(255,255,255,.14);border-radius:4px;padding:10px 22px;font:800 28px Inter;letter-spacing:.06em}.ftag i{display:block;width:14px;height:14px;background:#c8322b}
.plcap.fcred{left:auto;right:50px;top:104px;bottom:auto;background:none;padding:0;font:600 15px "Courier New",monospace;letter-spacing:.14em;color:rgba(243,237,225,.55);white-space:nowrap}
.quotec .pl{filter:grayscale(.7) brightness(.46)}.qshade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(10,12,24,.2) 0%,rgba(10,12,24,.75) 100%)}
.pqw{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1500px;text-align:center}.pq{font:600 66px/1.28 Fraunces;color:#f3ede1;text-shadow:0 4px 24px rgba(0,0,0,.6)}.pq .hl{color:#f2b84b}.pqb{margin-top:30px;font:700 26px Inter;letter-spacing:.08em;color:rgba(243,237,225,.6);text-transform:uppercase}
.tbl{padding:26px 36px 30px}.tbl .kick{margin-bottom:16px}.tg{display:grid;grid-template-columns:auto auto auto;column-gap:56px;row-gap:10px;align-items:baseline}
.th{font:800 22px Inter;letter-spacing:.14em;color:#8f93ad;padding-bottom:6px;border-bottom:2px solid rgba(255,255,255,.12)}.th.h1{color:#7fa2e0}.th.h2{color:#f2b84b}
.tc{font:700 56px/1.22 Fraunces;color:#f3ede1;white-space:nowrap}.tc.en{font:700 32px Inter;color:#b9bdd3}.tc.fr b{color:#ff5b4f}.tc.kr b{color:#f2b84b}
.bgc .pl{filter:blur(7px) brightness(.42) saturate(.8)}.plcap.sm{left:auto;right:48px;bottom:auto;top:40px;font-size:18px;padding:10px 18px;max-width:900px}.pltx{position:absolute;left:48px;bottom:48px;width:max-content;max-width:1640px;background:rgba(19,21,38,.97);border-radius:10px;box-shadow:0 14px 40px rgba(0,0,0,.45);padding:24px 32px;color:#f3ede1}
.hbg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a3350 0%,#151a2c 70%,#0b0e18 100%)}.hstage{position:absolute;left:50%;top:54%}
.hstage .paper{position:absolute;left:0;top:0;transform:translate(-50%,-50%)}.hand{position:absolute;width:300px}.hand.r{transform:scaleX(-1)}
.thumb{position:absolute;width:120px}.thumb.r{transform:scaleX(-1)}
#vt{position:absolute;right:118px;top:150px;bottom:130px;width:16px}#vt .vbar{position:absolute;inset:0;border-radius:8px;overflow:hidden;background:#555;box-shadow:0 0 0 2px rgba(19,21,38,.85),0 4px 12px rgba(0,0,0,.35)}
#vt .seg{position:absolute;left:0;right:0}#vt .tk{position:absolute;left:26px;transform:translateY(-50%);font:800 19px Inter;color:#f3ede1;background:rgba(19,21,38,.8);border-radius:5px;padding:2px 7px}
#varr{position:absolute;right:24px;transform:translateY(-50%);display:flex;align-items:center}#varr span{background:#e8262b;color:#fff;font:900 34px Fraunces;padding:4px 16px;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.45)}
#varr:after{content:"";border:14px solid transparent;border-left:18px solid #e8262b;margin-left:-1px}
#vdot{position:absolute;left:-5px;width:26px;height:6px;border-radius:3px;background:#fff;transform:translateY(-50%);box-shadow:0 0 0 2px #e8262b}
#tex{position:absolute;inset:0;background:url(${furl(path.join(HERE, "cache", "longform", "paper.png"))});background-size:800px;mix-blend-mode:multiply;opacity:.28;pointer-events:none}
</style>
<div id="sea"></div>
<svg id="map" viewBox="0 0 ${W} ${H}"><defs><clipPath id="finclip"><path d="${finD}"/></clipPath></defs><g id="cam">
<path class="land" d="${landD}" vector-effect="non-scaling-stroke"/>
<g id="hi">${Object.entries(REG).map(([k, d]) => `<path id="r_${k}" class="reg" d="${d}" fill="#e9dcbf" vector-effect="non-scaling-stroke"/>`).join("")}
<g clip-path="url(#finclip)">${Object.entries(AREA).map(([k, d]) => `<path id="r_${k}" d="${d}" fill="none"/>`).join("")}</g></g>
<path id="line" d="" fill="none" stroke="#c8322b" stroke-width="5" stroke-dasharray="14 10" vector-effect="non-scaling-stroke"/>
<path id="route" d="" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
</g></svg>
<div id="tex"></div>
<div id="labs">${labelSets.map((s, i) => s.items.map((it, j) => `<div class="lab${it.big ? "" : " s"}" id="L${i}_${j}">${it.txt.includes("|") ? `<span id="L${i}_${j}a">${esc(it.txt.split("|")[0])}</span><span class="alt" id="L${i}_${j}b" style="opacity:0">${esc(it.txt.split("|")[1])}</span>` : esc(it.txt)}</div>`).join("")).join("")}<div class="lab s" id="lineLab"></div></div>
<div id="icons">${iconSets.map((s, i) => s.items.map((it, j) => `<div class="ic" id="I${i}_${j}">${walker(`I${i}_${j}`, it.color)}</div>`).join("")).join("")}${movers.map((m, i) => `<div class="mv" id="M${i}">${m.sea && m.k === Math.floor(m.n / 2) ? boat : ""}${walker(`M${i}`, m.color)}</div>`).join("")}</div>
<div id="bubs">${bubbles.map((b, i) => `<div class="bub" id="B${i}" style="opacity:0"><b>${esc(b.a)}</b><span>${esc(b.b)}</span></div>`).join("")}</div>
<div id="wipe" style="opacity:0"><div id="wipeL" style="right:22px"></div><div id="wipeR" style="left:22px"></div></div>
<div id="vt" style="opacity:0"><div class="vbar">${RIB.segs.map(([a, b, col]) => `<div class="seg" style="top:${((a - RIB.x0) / (RIB.x1 - RIB.x0) * 100).toFixed(2)}%;height:${((b - a) / (RIB.x1 - RIB.x0) * 100).toFixed(2)}%;background:${col}"></div>`).join("")}</div>${RIB.ticks.map((y) => `<div class="tk" style="top:${((y - RIB.x0) / (RIB.x1 - RIB.x0) * 100).toFixed(2)}%">${y}</div>`).join("")}<div id="vdot"></div><div id="varr" style="opacity:0"><span id="vartx"></span></div></div>
<div id="dim"></div>
<div id="kick"></div><div id="year"></div>
${CARDS.map((c) => `<div class="${c.cls}" id="${c.id}" style="opacity:0">${c.html}</div>`).join("")}
<div id="sub" style="opacity:0"></div>
<div id="logo">${logoSvg(58)}</div>
<script>
const D = ${JSON.stringify(DATA)};
const $ = (id) => document.getElementById(id);
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, eout = (x) => 1 - Math.pow(1 - x, 3);
const hex = (c) => c ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16), 1] : null;
let SIG, HD = []; const cache = new Map();
function S(el, prop, v) { SIG.push(v); const k = el.id + prop; if (cache.get(k) === v) return; cache.set(k, v); if (prop[0] === "@") el.setAttribute(prop.slice(1), v); else if (prop === "text") el.textContent = v; else el.style[prop] = v; }
const step = (K, t) => { let v; for (const k of K) if (k.t <= t) v = k; return v; };
function drift(k, i, t) { // camera never sits still: a slow push-in (even keyframes) or pull-out (odd), with a sideways drift
  const s = Math.min(Math.max(0, t - k.t), 30), dir = i % 4, zr = dir % 2 === 0 ? 0.011 : -0.006, sx = [1, -1, -1, 1][dir] * 9, sy = [0.4, 0.3, -0.4, -0.3][dir] * 9;
  const z = k.z * Math.exp(zr * s); return { x: k.x + sx * s / z, y: k.y + sy * s / z, z };
}
function cam(t) {
  const K = D.camK; let i = -1; for (let j = 0; j < K.length; j++) if (K[j].t <= t) i = j;
  if (i < 0) return K[0]; const k = drift(K[i], i, t); if (i === 0) return k; const p = ease(cl((t - K[i].t) / 1.7)), a = drift(K[i - 1], i - 1, K[i].t);
  return { x: a.x + (k.x - a.x) * p, y: a.y + (k.y - a.y) * p, z: Math.exp(Math.log(a.z) + (Math.log(k.z) - Math.log(a.z)) * p) };
}
function fillAt(K, t) {
  let i = -1; for (let j = 0; j < K.length; j++) if (K[j].t <= t) i = j;
  const cur = i < 0 ? null : hex(K[i].c), prev = i < 1 ? null : hex(K[i - 1].c);
  const p = i < 0 ? 1 : ease(cl((t - K[i].t) / 0.9));
  const a = prev || (cur ? [...cur.slice(0, 3), 0] : null), b = cur || (prev ? [...prev.slice(0, 3), 0] : null);
  if (!a && !b) return "none";
  const m = a.map((v, j) => v + (b[j] - v) * p); return m[3] < 0.004 ? "none" : "rgba(" + m.slice(0, 3).map(Math.round).join(",") + "," + m[3].toFixed(2) + ")";
}
const vis = (t, tIn, tOut, fi = 0.35, fo = 0.3) => Math.min(cl((t - tIn) / fi), cl((tOut - t) / fo));
window.setT = (t) => {
  SIG = []; HD = [];
  const c = cam(t), tr = "translate(" + (D.W / 2 + D.OX) + " " + D.H / 2 + ") scale(" + c.z.toFixed(5) + ") translate(" + (-c.x).toFixed(2) + " " + (-c.y).toFixed(2) + ")";
  S($("cam"), "@transform", tr);
  const sp = (p) => [(p[0] - c.x) * c.z + D.W / 2 + D.OX, (p[1] - c.y) * c.z + D.H / 2];
  for (const k in D.fillK) { const el = $("r_" + k), f = fillAt(D.fillK[k], t); S(el, "@fill", f === "none" && el.classList.contains("reg") ? "#e9dcbf" : f); }
  // border line / route (draw-in)
  for (const [id, K] of [["line", D.lineK], ["route", D.routeK]]) {
    const k = step(K, t), el = $(id);
    if (!k || !k.v) { S(el, "@d", ""); if (id === "line") S($("lineLab"), "opacity", "0"); continue; }
    S(el, "@d", k.v.d); const p = eout(cl((t - k.t - 0.6) / 1.6)); S(el, "@pathLength", "1"); S(el, "@stroke-dasharray", id === "line" ? (p < 1 ? p.toFixed(3) + " 1" : "0.018 0.012") : p.toFixed(3) + " 1");
    if (id === "line") { const [x, y] = sp(k.v.at); const l = $("lineLab"); S(l, "text", k.v.label); S(l, "left", (x + 150).toFixed(0) + "px"); S(l, "top", (y + 10).toFixed(0) + "px"); S(l, "opacity", cl((t - k.t - 1.6) / 0.4).toFixed(2)); }
  }
  D.labelSets.forEach((s, i) => { const o = vis(t, s.tIn, s.tOut, 0.4, 0.3); s.items.forEach((it, j) => { const el = $("L" + i + "_" + j); S(el, "opacity", o.toFixed(2)); if (o > 0) { const [x, y] = sp(it.p); S(el, "left", x.toFixed(0) + "px"); S(el, "top", y.toFixed(0) + "px");
    if (it.flip) { const ph = (t - s.tIn) / 2.6, f = Math.floor(ph) % 2, q = cl((ph - Math.floor(ph)) * 2.6 / 0.4); const vb = ph < 1 ? 0 : (f === 1 ? q : 1 - q); S($("L" + i + "_" + j + "a"), "opacity", (1 - vb).toFixed(2)); S($("L" + i + "_" + j + "b"), "opacity", vb.toFixed(2)); } } }); });
  const tq = Math.floor(t * 12) / 12;
  const legs = (id, sw, flip) => { S($(id + "a"), "@transform", "rotate(" + sw.toFixed(0) + " 12 29)"); S($(id + "b"), "@transform", "rotate(" + (-sw).toFixed(0) + " 12 29)"); S($(id + "f"), "@transform", flip ? "translate(24 0) scale(-1 1)" : ""); };
  const W0 = D.wipes.find((w) => t >= w.tIn && t <= w.tOut), wx = W0 ? 260 + 1560 * ease(cl((t - W0.tA) / (W0.tB - W0.tA))) : -1;
  D.iconSets.forEach((s, i) => s.items.forEach((it, j) => { const id = "I" + i + "_" + j, el = $(id); let o = vis(t, s.tIn + j * 0.05, s.tOut, 0.3, 0.3);
    if (o > 0) { const [x, y] = sp(it.p); const w = 0.45 + (it.k % 5) * 0.07, ph = it.k * 1.7, dxw = 13 * Math.sin(w * tq + ph), v = Math.cos(w * tq + ph);
      const sx = x + it.dx + dxw; if (wx >= 0 && !it.then && sx > wx) o = 0;
      const sc = 0.4 + 0.6 * eout(cl((t - s.tIn - j * 0.05) / 0.3)); S(el, "left", sx.toFixed(0) + "px"); S(el, "top", (y + it.dy + 20).toFixed(0) + "px"); S(el, "transform", "translate(-50%,-100%) scale(" + sc.toFixed(2) + ")");
      legs(id, 24 * Math.sin(tq * 9 + it.k) * Math.min(1, Math.abs(v) * 1.6), v < 0); }
    S(el, "opacity", o.toFixed(2)); }));
  D.movers.forEach((m, i) => { const id = "M" + i, el = $(id), o = vis(t, m.tA - 0.3, m.tOut, 0.3, 0.3); S(el, "opacity", o.toFixed(2)); if (o <= 0) return;
    const p = ease(cl((t - m.tA) / Math.max(0.5, m.tB - m.tA))), a = sp(m.a), b = sp(m.b), off = (m.k - (m.n - 1) / 2) * 36;
    S(el, "left", (a[0] + (b[0] - a[0]) * p + off).toFixed(0) + "px"); S(el, "top", (a[1] + (b[1] - a[1]) * p + 14).toFixed(0) + "px");
    const moving = p > 0 && p < 1 && !m.sea; legs(id, moving ? 26 * Math.sin(tq * 10 + m.k) : 0, b[0] < a[0]); });
  D.bubbles.forEach((b, i) => { const el = $("B" + i), o = vis(t, b.tIn, b.tOut, 0.25, 0.3); S(el, "opacity", o.toFixed(2)); if (o <= 0) return; const [x, y] = sp(b.p);
    S(el, "left", (x - 30).toFixed(0) + "px"); S(el, "top", (y - 80).toFixed(0) + "px"); S(el, "transform", "translate(0,-100%) scale(" + (0.6 + 0.4 * eout(cl((t - b.tIn) / 0.3))).toFixed(2) + ")"); });
  if (W0) { S($("wipe"), "opacity", vis(t, W0.tIn, W0.tOut).toFixed(2)); S($("wipe"), "left", wx.toFixed(0) + "px"); S($("wipeL"), "text", W0.now); S($("wipeR"), "text", W0.then); S($("wipeL"), "opacity", cl((wx - 600) / 200).toFixed(2)); S($("wipeR"), "opacity", cl((1700 - wx) / 200).toFixed(2)); } else S($("wipe"), "opacity", "0");
  const y = step(D.yearK, t); S($("year"), "text", y && y.v ? y.v : ""); S($("year"), "opacity", y && y.v ? cl((t - y.t) / 0.3).toFixed(2) : "0");
  const kk = step(D.kickK, t); S($("kick"), "text", kk && kk.v ? kk.v : ""); S($("kick"), "opacity", kk && kk.v ? cl((t - kk.t - 4.4) / 0.4).toFixed(2) : "0");
  let dim = 0, sub = "", subO = 0, cover = 0;
  for (const C of D.CARDS) {
    const el = $(C.id), o = vis(t, C.tIn, C.tOut); S(el, "opacity", o.toFixed(2));
    const centred = C.dim, base = centred ? "translate(-50%,-50%)" : "translateY(0)";
    if (C.dim) dim = Math.max(dim, o);
    if (C.dim || C.full || C.type === "hear" || C.type === "pin" || C.type === "docflat") cover = Math.max(cover, o);
    if (o <= 0) continue;
    if (C.type === "pin") { const [px, py] = sp(C.p); const q = eout(cl((t - C.tIn) / 0.5)); S(el, "left", (px - 310).toFixed(0) + "px"); S(el, "top", Math.max(30, py - 530 + 40 * (1 - q)).toFixed(0) + "px"); S(el, "transform", "rotate(" + C.rot + "deg) scale(" + (0.9 + 0.1 * q).toFixed(3) + ")"); }
    else if (C.full) S(el, "transform", "none");
    else if (C.type === "docflat") S(el, "transform", "translateY(-50%) translateX(" + (-140 * (1 - eout(cl((t - C.tIn) / 0.5)))).toFixed(0) + "px) rotate(-2deg)");
    else S(el, "transform", base + " scale(" + (0.94 + 0.06 * eout(cl((t - C.tIn) / 0.35))).toFixed(3) + ")");
    if (C.type === "doc3d" || C.type === "docflat") {
      const hq = eout(cl((t - C.tIn - 1.1) / 0.9)); S($(C.id + "h"), "width", (C.hw * hq).toFixed(1) + "%");
      if (C.full) { const p = cl((t - C.tIn) / Math.max(2, C.tOut - C.tIn)), e = ease(p), k = 0.3 * e, sc = 0.82 + 0.26 * e;
        S($(C.id + "s"), "transform", "translate(" + ((0.5 - C.hx) * C.pw * k * sc).toFixed(0) + "px," + ((0.5 - C.hy) * C.ph * k * sc - 20).toFixed(0) + "px) perspective(1800px) rotateX(" + (24 - 18 * e).toFixed(1) + "deg) rotateZ(" + (-3 + 2 * e).toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")"); }
    }
    if (C.type === "plate") { const co = vis(t, C.tIn + 0.4, Math.min(C.tOut, C.capOut ?? C.tOut), 0.25, 0.2).toFixed(2); SIG.push(co); el.querySelectorAll(".plcap,.pltx").forEach((x) => { if (x.style.opacity !== co) x.style.opacity = co; });
      const p2 = cl((t - C.tIn) / Math.max(3, C.tOut - C.tIn));
      if (C.vid) { const n = Math.min(C.nfr, Math.max(1, Math.floor((t - C.clipT) * 30) + 1)), v = $(C.id + "v"); S(v, "@src", C.vid + String(n).padStart(4, "0") + ".jpg"); if (!v.complete) HD.push(v.decode().catch(() => {})); }
      if (C.frame) S($(C.id + "i"), "transform", "translate(-50%,-50%) scale(" + (0.97 + 0.05 * ease(p2)).toFixed(4) + ")");
      else if (C.punch) { const q = ease(cl((t - C.punch.t) / 0.7)), sc = 1.0 + 0.05 * p2 + (C.punch.s - 1) * q; S($(C.id + "i"), "transform-origin", C.punch.x + "% " + C.punch.y + "%"); S($(C.id + "i"), "transform", "scale(" + sc.toFixed(4) + ")"); }
      else S($(C.id + "i"), "transform", "scale(" + (1.0 + 0.09 * p2).toFixed(4) + ") translate(" + (-1.2 * p2).toFixed(2) + "%,0)"); }
    if (C.type === "versus" && C.bT) { const q = eout(cl((t - C.bT + 0.1) / 0.35)); S($(C.id + "ar"), "opacity", q.toFixed(2)); S($(C.id + "b"), "opacity", q.toFixed(2)); S($(C.id + "b"), "transform", "translateX(" + (-30 * (1 - q)).toFixed(1) + "px)"); }
    if (C.type === "tl") { let pos = 0; for (let j = 1; j < D.TL.length; j++) pos += ease(cl((t - D.TL[j].t) / 1.1));
      const drift = 6 * Math.sin(t * 0.5); S($(C.id + "col"), "transform", "translateY(" + (pos * C.SP + drift).toFixed(1) + "px)");
      S($(C.id + "fill"), "top", (540 - pos * C.SP).toFixed(1) + "px"); S($(C.id + "fill"), "height", (700 + pos * C.SP).toFixed(1) + "px");
      D.TL.forEach((n, j) => { const a = Math.max(0, 1 - Math.abs(pos - j)), z = ease(cl((t - n.t - 1.3) / 1.8)) * a;
        S($(C.id + "n" + j), "opacity", (0.28 + 0.72 * a).toFixed(3)); S($(C.id + "n" + j + "i"), "transform-origin", n.f[0] + "% " + n.f[1] + "%");
        S($(C.id + "n" + j + "i"), "transform", "scale(" + (1 + (n.f[2] - 1) * z).toFixed(4) + ")"); }); }
    if (C.type === "table") C.cells.forEach((row, j) => row.forEach((at, k) => { const q = eout(cl((t - at + 0.15) / 0.35)); S($(C.id + "r" + j + "_" + k), "opacity", q.toFixed(2)); S($(C.id + "r" + j + "_" + k), "display", t - at + 0.15 > 0 ? "block" : "none"); S($(C.id + "r" + j + "_" + k), "transform", "translateY(" + (14 * (1 - q)).toFixed(1) + "px)"); }));
    if (C.type === "dochand" && C.hand) { const n = Math.min(C.nfr, Math.max(1, Math.floor((t - C.tIn) * 30) + 1)), el = $(C.id + "v");
      S(el, "@src", C.hand + String(n).padStart(4, "0") + ".jpg"); if (!el.complete) HD.push(el.decode().catch(() => {})); }
    else if (C.type === "dochand") { const hq = eout(cl((t - C.tIn - 1.0) / 0.9)); S($(C.id + "h"), "width", (C.hw * hq).toFixed(1) + "%"); const e = eout(cl((t - C.tIn) / 0.7)), tt = t - C.tIn;
      S($(C.id + "s"), "transform", "translate(0," + (260 * (1 - e) + 6 * Math.sin(tt * 1.7)).toFixed(1) + "px) rotate(" + (-1.5 + 0.8 * Math.sin(tt * 1.1)).toFixed(2) + "deg) scale(" + (1.0 + 0.05 * cl(tt / 4.6)).toFixed(3) + ")"); }
    if (C.type === "race") for (let j = 0; j < C.n; j++) { const q = eout(cl((t - C.tIn - 0.4 - j * 0.5) / 2.2)); S($(C.id + "l" + j), "@stroke-dasharray", q.toFixed(3) + " 1"); S($(C.id + "t" + j), "@opacity", cl((t - C.tIn - 2.4 - j * 0.5) / 0.4).toFixed(2)); }
    const p = cl((t - C.tIn - 0.2) / 1.2);
    if (C.type === "number") { const v = C.from + (C.to - C.from) * eout(p); S($(C.id + "n"), "text", C.pre + v.toFixed(C.dec) + C.suf); }
    if (C.type === "grid") { const nb = C.reAt && t > C.tIn + C.reAt ? C.blueFrom - Math.round((C.blueFrom - C.blue) * eout(cl((t - C.tIn - C.reAt) / 1.6))) : C.blueFrom;
      for (let j = 0; j < C.n; j++) { S($(C.id + "g" + j), "opacity", cl((t - C.tIn - 0.3 - j * 0.025) / 0.2).toFixed(2)); const gb = $(C.id + "g" + j + "b"); if (gb) S(gb, "opacity", j < nb ? "1" : "0"); }
      if (C.cap2 && C.reAt) S($(C.id + "cap"), "text", t > C.tIn + C.reAt + 0.8 ? C.cap2 : D.CAP[C.id]); }
    if (C.type === "chart") for (let j = 0; j < C.n; j++) { const at = C.voT + 0.3 + (j / C.n) * C.voD * 0.92; S($(C.id + "b" + j), "transform", "scaleY(" + eout(cl((t - at) / 0.7)).toFixed(3) + ")"); }
    if (C.type === "hear") {
      const q = cl((t - C.clipT) / C.clipD); S($(C.id + "f"), "width", (Math.round(q * 100) ).toFixed(0) + "%");
      const rel = t - C.clipT; let cur = null; for (const L of C.lines) if (L[0] <= rel) cur = L;
      S($(C.id + "q"), "text", cur ? "“" + cur[1] + "”" : "");
      const tq2 = Math.floor(t * 12) / 12, live = rel > 0 && rel < C.clipD; for (let j = 0; j < 4; j++) S($(C.id + "e" + j), "height", (live ? 6 + Math.round(16 * Math.abs(Math.sin(tq2 * (5 + j * 1.7) + j))) : 6) + "px");
    }
  }
  S($("dim"), "opacity", (dim * 1).toFixed(2));
  const rk = step(D.ribK, t), rp0 = (t2) => { const K = D.ribK; let i = -1; for (let j = 0; j < K.length; j++) if (K[j].t <= t2) i = j; if (i < 0) return K[0].v; if (i === 0) return K[0].v; const e = ease(cl((t2 - K[i].t) / 1.2)); return K[i - 1].v + (K[i].v - K[i - 1].v) * e; };
  // vertical timeline: the bar stays, the arrow slides in when the year changes and slides out after ~4.5 s
  S($("vt"), "opacity", (rk ? Math.min(cl((t - 3) / 0.6), 1 - cover) : 0).toFixed(2));
  if (rk) { const yp = (((rp0(t) - D.RIB.x0) / (D.RIB.x1 - D.RIB.x0)) * 100).toFixed(2) + "%", ya = cl((t - rk.t) / 0.35) * cl((rk.t + 4.8 - t) / 0.45);
    S($("vdot"), "top", yp); S($("varr"), "top", yp); S($("varr"), "opacity", ya.toFixed(2)); S($("varr"), "transform", "translateY(-50%) translateX(" + (-70 * (1 - ya)).toFixed(0) + "px)");
    const yv = step(D.yearK, t), ys = yv && yv.v ? String(yv.v) : ""; S($("vartx"), "text", /^\d{4}$/.test(ys) ? ys : "~" + rk.v); }
  S($("sub"), "opacity", "0");
  const sig = SIG.join("|");
  return HD.length ? Promise.all(HD).then(() => sig) : sig; // hand-held frames: wait until the new frame is decoded
};
</script>`;
const pageFile = path.join(CACHE, "page.html"); fs.writeFileSync(pageFile, page);

// ───────── credits (generic: EP.clips[k].label + the Commons file name in incoming/longform_<key>/meta.json) ─────────
const meta = JSON.parse(fs.readFileSync(path.join(INC, "meta.json")));
const scoreMeta = JSON.parse(fs.readFileSync(path.join(HERE, EP.music.dir, "meta.json")));
const page_ = (f) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));
const cred = ["Audio credits (all via Wikimedia Commons):"];
for (const [k, c] of Object.entries(EP.clips)) {
  if (cred.some((x) => x.includes(c.file.replace(/\.[a-z0-9]+$/i, "")))) continue;
  const m = meta[c.file]; if (!m) throw new Error("no licence for " + c.file);
  cred.push(`${c.label}: "${c.file.replace(/\.[a-z0-9]+$/i, "")}" by ${c.by || m.artist}, ${m.license}, ${page_(c.file)}`);
}
for (const f of [...new Set(Object.values(EP.music.acts))]) cred.push(`Music: "${f.replace(/ \(ISRC.*\)\.mp3$/, "")}" by Kevin MacLeod (incompetech.com), ${scoreMeta[f].license}`);
{ const im = JSON.parse(fs.readFileSync(path.join(imgDir, "meta.json"))); const used = new Set(EP.beats.flatMap((b) => [b.card?.img, ...(b.shots || []).map((x) => x.img), ...(b.tl || []).map((x) => x.img), b.bg?.img]).filter(Boolean));
  cred.push("Maps, documents, portraits and photos (all via Wikimedia Commons):");
  for (const [f, m] of Object.entries(im)) if (used.has(f)) cred.push(`${m.what}: ${m.artist}, ${m.license}, ${page_(m.file.replace(/^File:/, ""))}`); }
{ const wm = path.join(INC, "words", "meta.json"); // native-speaker words played inside the narration
  if (fs.existsSync(wm)) { const W = JSON.parse(fs.readFileSync(wm)); const said = EP.beats.map((b) => b.say || "").join(" ");
    const used = Object.entries(W).filter(([k]) => said.includes(":" + k + "]"));
    if (used.length) { cred.push("French words in the narration, read by native speakers (Lingua Libre, via Wikimedia Commons):");
      for (const [k, m] of used) { const spk = m.artist.split(/\r?\n/)[0].replace(/^Speaker:\s*/, ""); const word = m.file.slice(`File:LL-Q150 (fra)-${spk}-`.length).replace(/\.wav$/, "");
        cred.push(`"${word}" by ${spk}, ${m.license}, ${page_(m.file.replace(/^File:/, ""))}`); } } } }
cred.push(...(EP.creditsExtra || []));
fs.writeFileSync(path.join(OUT, `longform_${key}_credits.txt`), cred.join("\n") + "\n");

// ───────── thumbnail ─────────
// owner 2026-12-08: long-form (8+ min) thumbnails in TheLanguageMap style: textured parchment map, the country raised in
// colour, a small coloured tag, a big white serif hook bottom-left, and a cream speech bubble with a real word. No Wojak, no name strip.
async function thumbMap(b, th, suffix) {
  const tw = 1280, thh = 720, c = th.cam, fx = th.fx ?? 0.66;
  const [cx, cy] = proj(c.c), z = thh / (c.h * pxPerDeg), tr = `translate(${tw * fx} ${thh / 2}) scale(${z}) translate(${-cx} ${-cy})`;
  const sp = (ll) => { const [x, y] = proj(ll); return [(x - cx) * z + tw * fx, (y - cy) * z + thh / 2]; };
  const [bx, by] = sp(th.bubbleAt), tc = th.tagColor || "#c8322b";
  const ext = (d, col) => [10, 8, 6, 4, 2].map((k) => `<path d="${d}" transform="translate(0 ${k / z})" fill="${col}"/>`).join("");
  const html = `<!doctype html><meta charset="utf-8">${fontCss}<style>*{margin:0;padding:0}body{width:${tw}px;height:${thh}px;overflow:hidden;background:#0d2f3e}.a{position:absolute}
  #sea{position:absolute;inset:0;background:radial-gradient(ellipse at 62% 45%,#2a6a80 0%,#1b4e62 45%,#0c2a38 100%)}
  #vig{position:absolute;inset:0;background:radial-gradient(ellipse at 55% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)}</style><div id="sea"></div>
  <svg class="a" style="inset:0" viewBox="0 0 ${tw} ${thh}"><defs>
  <filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.22  0 0 0 0.22 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity=".45"/></filter></defs>
  <g filter="url(#paper)"><g transform="${tr}"><path d="${landD}" fill="#e6d8b6" stroke="#b9a27a" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
  ${Object.entries(REG).filter(([k]) => !(th.fills || {})[k]).map(([, d]) => `<path d="${d}" fill="#e6d8b6" stroke="#b9a27a" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`).join("")}</g></g>
  <g transform="${tr}" filter="url(#sh)">${Object.entries(th.fills || {}).map(([k, col]) => ext(REG[k], "#7d1a16") + `<path d="${REG[k]}" fill="${col}" stroke="rgba(255,255,255,.35)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`).join("")}</g></svg>
  <div id="vig"></div>
  ${(th.labels || []).map(([t, ll]) => { const [lx, ly] = sp(ll); return `<div class="a" style="left:${lx}px;top:${ly}px;transform:translate(-50%,-50%);font:900 44px Inter;letter-spacing:.12em;color:#fff;text-shadow:0 0 3px #3a0d0a,0 0 3px #3a0d0a,0 3px 0 #3a0d0a,0 6px 14px rgba(0,0,0,.6)">${t}</div>`; }).join("")}
  <div class="a" style="left:${bx}px;top:${by}px;transform:translate(-50%,-100%) rotate(-3deg);background:#f7f0df;border:3px solid #6b1d17;border-radius:10px;padding:4px 20px 8px;font:italic 800 50px Fraunces;color:#1c1712;box-shadow:0 10px 22px rgba(0,0,0,.5)">${th.bubble}</div>
  <div class="a" style="left:44px;bottom:${44 + th.hook.length * 104}px;background:${tc};border-radius:4px;padding:6px 14px 5px;font:800 26px Inter;letter-spacing:.09em;color:#fff;box-shadow:0 4px 10px rgba(0,0,0,.35)">${th.tag}</div>
  <div class="a" style="left:40px;bottom:36px;font:900 100px/1.04 Fraunces;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.35),0 8px 24px rgba(0,0,0,.55),0 0 2px rgba(0,0,0,.6)">${th.hook.join("<br>")}</div>`;
  const f = path.join(CACHE, "thumb.html"); fs.writeFileSync(f, html);
  const p = await b.newPage({ viewport: { width: tw, height: thh } }); await p.goto(furl(f)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const out = path.join(OUT, "brand", "thumbL_" + key + suffix + ".png"); await p.screenshot({ path: out }); await p.close(); console.log(out);
}
async function thumb(b, th = EP.thumb, suffix = "") {
  if (th.style === "map") return thumbMap(b, th, suffix);
  const tw = 1280, thh = 720, c = th.cam || { c: [23.6, 62.6], h: 9.2 };
  const [cx, cy] = proj(c.c), z = thh / (c.h * pxPerDeg), tr = `translate(${tw * 0.6} ${thh / 2 + 30}) scale(${z}) translate(${-cx} ${-cy})`;
  const sp = (ll) => { const [x, y] = proj(ll); return [(x - cx) * z + tw * 0.6, (y - cy) * z + thh / 2 + 30]; };
  const wj = path.join(CACHE, "thumb_wj.png"); spawnSync(PY, [path.join(HERE, "img_tool.py"), "trim", path.join(HERE, th.wojak), wj]);
  const stroke = (w, col) => [...Array(16)].map((_, i) => { const a = (i / 16) * 2 * Math.PI; return `${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${col}`; }).join(",");
  const [bx, by] = sp(th.bubbleAt || [22.5, 63.5]), [px, py] = [640, 345];
  const html = `<!doctype html><meta charset="utf-8">${fontCss}<style>*{margin:0;padding:0}body{width:${tw}px;height:${thh}px;overflow:hidden}.a{position:absolute}
  #sea{position:absolute;inset:0;background:radial-gradient(ellipse at 60% 50%,#2c7090 0%,#21607e 45%,#143a4f 100%)}</style><div id="sea"></div>
  <svg class="a" style="inset:0" viewBox="0 0 ${tw} ${thh}"><defs><clipPath id="fc"><path d="${finD}"/></clipPath></defs><g transform="${tr}">
  <path d="${landD}" fill="#e9dcbf" stroke="#c9b48e" stroke-width="1" vector-effect="non-scaling-stroke"/>
  ${Object.entries(REG).filter(([k]) => !(th.fills || {})[k]).map(([, d]) => `<path d="${d}" fill="#e9dcbf" stroke="#c9b48e" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join("")}
  <g style="filter:drop-shadow(0 5px 0 rgba(70,45,20,.4)) drop-shadow(0 10px 14px rgba(0,0,0,.3))">${Object.entries(th.fills || {}).map(([k, col]) => `<path d="${REG[k]}" fill="${col}" stroke="rgba(60,40,20,.35)" vector-effect="non-scaling-stroke"/>`).join("")}</g></g></svg>
  <div class="a" style="left:${bx + 6}px;top:${by - 6}px;transform:translate(0,-100%);background:#fbf7ee;border-radius:12px;padding:6px 18px;font:italic 800 46px Fraunces;color:#1c1712;box-shadow:0 8px 18px rgba(0,0,0,.45)">${th.bubble}</div>
  ${th.pill ? `<div class="a" style="left:${px}px;top:${py}px;transform:translate(-50%,-50%);background:${EP.colors.sv};border:4px solid #fff;border-radius:12px;padding:2px 16px;font:800 44px Montserrat;color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.45)">${th.pill}</div>` : ""}
  <div class="a" style="left:0;top:0;width:${tw}px;height:78px;background:#fff;text-align:center;font:800 50px/80px Montserrat;color:#111">${th.name}</div>
  <div class="a" style="right:40px;top:104px;width:210px;height:140px;background:url('${flagUrl(th.flag)}') center/cover;box-shadow:0 6px 18px rgba(0,0,0,.45)"></div>
  <img class="a" src="${furl(wj)}" style="left:-20px;bottom:0;height:440px">
  ${th.tag ? `<div class="a" style="right:40px;bottom:262px;background:#c8322b;border-radius:8px;padding:6px 16px;font:800 30px Inter;letter-spacing:.06em;color:#fff;box-shadow:0 6px 14px rgba(0,0,0,.4)">${th.tag}</div>` : ""}
  <div class="a" style="right:40px;bottom:40px;text-align:right;font:800 112px/1.0 Montserrat;color:#e8262b;text-shadow:${stroke(7, "#fff")},0 10px 20px rgba(0,0,0,.45)">${th.hook.join("<br>")}</div>`;
  const f = path.join(CACHE, "thumb.html"); fs.writeFileSync(f, html);
  const p = await b.newPage({ viewport: { width: tw, height: thh } }); await p.goto(furl(f)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const out = path.join(OUT, "brand", "thumbL_" + key + suffix + ".png"); await p.screenshot({ path: out }); await p.close(); console.log(out);
}

// ───────── audio mix ─────────
function mix() {
  const items = [];
  for (const r of T) if (r.hear) items.push({ f: CLIP[r.hear].wav, t: r.clipT, gain: 1 });
  for (const r of T) if (r.vo) items.push({ f: r.vo, t: r.voT, gain: 1 });
  const BED = 0.1; // music about 27 dB under the narration (blueprint: at most -30 dB under speech is fine; owner: no loud music)
  // one bed per act, silent from 0.8 s before to 0.6 s after each recording
  const actStart = {}; for (const r of T) if (actStart[r.act] === undefined) actStart[r.act] = r.t0;
  const acts = Object.keys(actStart).map(Number).sort((a, b) => a - b);
  const beds = {};
  for (const a of acts) {
    const f = EP.music.acts[a]; if (!f) continue;
    const src = path.join(HERE, EP.music.dir, f), lv = path.join(CACHE, "bed23_" + f.replace(/[^A-Za-z0-9]+/g, "_") + ".wav");
    if (!fs.existsSync(lv)) spawnSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-ac", "1", "-ar", "48000", "-af", "loudnorm=I=-23:TP=-4:LRA=9", lv]);
    const s = actStart[a], e = a === acts[acts.length - 1] ? TOTAL : actStart[a + 1];
    const holes = T.filter((r) => r.hear && r.clipT >= s && r.clipT < e).map((r) => [r.clipT - 0.8, r.clipT + CLIP[r.hear].d + 0.6]);
    let cur = s; for (const [h0, h1] of [...holes, [e, e]]) { if (h0 - cur > 1) items.push({ bed: lv, t: cur, off: cur - s + 2.5, d: h0 - cur + (h0 === e && e < TOTAL ? 1.2 : 0), fin: cur === s ? 0.5 : 1.5, fout: h0 === TOTAL ? 4.0 : 1.6, gain: BED }); cur = h1; }
    // (+2.5 s skips the tracks' silent lead-in) no dead air on chapter cards and the end card: lift the bed there (fades in and out)
    for (const r of T.filter((r) => ["chapter", "end"].includes(r.card?.type) && r.t0 >= s && r.t0 < e)) {
      const d0 = r.card.type === "end" ? TOTAL - r.t0 : r.t1 - r.t0;
      items.push({ bed: lv, t: r.t0, off: r.t0 - s + 2.5, d: d0, fin: 0.3, fout: r.card.type === "end" ? 4.0 : 1.2, gain: 0.3 });
    }
  }
  const spec = path.join(CACHE, "mix.json"), out = path.join(CACHE, "mix.wav");
  fs.writeFileSync(spec, JSON.stringify({ total: TOTAL, items }));
  const r = spawnSync(PY, [path.join(HERE, "longform_finland_mix.py"), spec, out], { stdio: "inherit" }); if (r.status) throw new Error("mix failed");
  return out;
}

// ───────── render ─────────
// Windows: playwright-core's own Chromium build, or any installed ms-playwright chromium-* folder
const winChromium = () => { const own = chromium.executablePath(); if (fs.existsSync(own)) return own;
  const root = path.join(process.env.LOCALAPPDATA || "", "ms-playwright"); const d = fs.existsSync(root) ? fs.readdirSync(root).filter((n) => /^chromium-\d+$/.test(n)).sort().pop() : null;
  return d ? path.join(root, d, "chrome-win64", "chrome.exe") : own; };
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || (process.platform === "win32" ? winChromium() : "/opt/pw-browsers/chromium"), args: ["--font-render-hinting=none", "--disable-lcd-text"] });
async function openPage() { const p = await b.newPage({ viewport: { width: W, height: H } }); await p.goto(furl(pageFile)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); return p; }
if (has("thumbmap")) { await thumb(b, EP.thumbMap, "_map"); await b.close(); process.exit(0); }
if (has("thumb")) { if (EP.thumbAlt && has("alts")) for (const [k, v] of Object.entries(EP.thumbAlt)) await thumb(b, { ...EP.thumb, ...v }, "_" + k); else await thumb(b); if (!opt("still") && !has("full")) { await b.close(); process.exit(0); } }
if (has("audio-only")) { console.log(mix()); await b.close(); process.exit(0); }
const stills = opt("still");
if (stills) {
  const p = await openPage();
  const list = String(stills).split(",").map((s) => { if (!/^[a-z]/.test(s)) return +s; const [id, off] = s.split("@"); const r = T.find((x) => x.id === id); if (!r) throw new Error("no beat " + id); return off === "end" ? r.t1 - 0.5 : r.t0 + (off ? +off : 2.2); });
  for (const s of list) { await p.evaluate((x) => window.setT(x), s); const f = path.join(OUT, `longform_${key}_${s.toFixed(1)}s.png`); await p.screenshot({ path: f }); console.log(f); }
  await b.close(); process.exit(0);
}
const mixFile = mix();
const workers = +opt("workers", 3), nF = Math.ceil(TOTAL * FPS), per = Math.ceil(nF / workers);
const parts = []; let shots = 0;
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const p = await openPage(), f0 = w * per, f1 = Math.min(nF, f0 + per), out = path.join(CACHE, `part${w}.mp4`); parts[w] = out;
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", has("preview") ? "veryfast" : "medium", "-crf", "24", "-tune", "stillimage", "-pix_fmt", "yuv420p", out], { stdio: ["pipe", "inherit", "inherit"] });
  let lastSig = null, lastBuf = null;
  for (let f = f0; f < f1; f++) {
    const sig = await p.evaluate((x) => window.setT(x), f / FPS);
    if (sig !== lastSig) { lastBuf = await p.screenshot({ type: "jpeg", quality: 92 }); lastSig = sig; shots++; }
    if (!ff.stdin.write(lastBuf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (w === 0 && f % 600 === 0) console.log(`  frame ${f}/${f1} (worker 0), ${shots} screenshots so far`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await p.close();
}));
await b.close();
console.log(`  ${shots} screenshots for ${nF} frames`);
fs.writeFileSync(path.join(CACHE, "parts.txt"), parts.map((p) => `file '${p}'`).join("\n"));
const final = path.join(OUT, `longform_${key}.mp4`);
spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(CACHE, "parts.txt"), "-i", mixFile, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final], { stdio: "inherit" });
for (const p of parts) fs.rmSync(p, { force: true });
console.log(final);
