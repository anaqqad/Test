// Render the hand-held document inserts as JPEG frame sequences for longform_finland.mjs.
//   node render.mjs [--still]      (--still: one check frame per shot into ../out/hand_<id>.jpg)
// Needs remotion, @remotion/bundler and @remotion/renderer (4.0.x) in node_modules (a junction to another install is fine).
import { bundle } from "@remotion/bundler";
import { renderFrames, renderStill, selectComposition } from "@remotion/renderer";
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "..", "cache", "longform", "finland", "hand");
const still = process.argv.includes("--still");
const serveUrl = await bundle({ entryPoint: path.join(HERE, "src", "index.tsx"), publicDir: path.join(HERE, "public") });
for (const id of ["a4d", "b12"]) {
  const composition = await selectComposition({ serveUrl, id });
  if (still) {
    const f = path.join(HERE, "..", "out", `hand_${id}.jpg`);
    await renderStill({ serveUrl, composition, frame: 75, output: f, imageFormat: "jpeg" }); console.log(f); continue;
  }
  const dir = path.join(OUT, id); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  await renderFrames({ serveUrl, composition, outputDir: dir, imageFormat: "jpeg", jpegQuality: 92, concurrency: Number(process.env.CONC || 2),
    onStart: () => {}, onFrameUpdate: () => {}, outputFileName: undefined });
  // Remotion names frames element-<n>.jpeg; rename to f_0001.jpg ...
  const files = fs.readdirSync(dir).filter((n) => /\.jpe?g$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));
  files.forEach((n, i) => fs.renameSync(path.join(dir, n), path.join(dir, `f_${String(i + 1).padStart(4, "0")}.jpg`)));
  console.log(id, files.length, "frames ->", dir);
}
fs.rmSync(serveUrl, { recursive: true, force: true });
