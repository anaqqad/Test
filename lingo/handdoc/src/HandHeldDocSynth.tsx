// Hand-held document v2b: motion made from ONE still plate (no video model). A single displacement field moves the
// hands + sheet a little (handheld sway: small rotation about the forearms + drift) and flexes the sheet's bow; the room
// stays put (foreground weight from hand_doc_fg.py). The SAME field warps the plate, the paper mask and the document
// grid, so print, thumbs and paper can never drift apart. All compositing happens on one canvas:
//   plate (warped)  x multiply  [ page+highlight warped through the sheet grid, cut by the warped paper mask ]
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, Easing, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";

export type HandDocSynthProps = {
  dir: string;                       // public dir: frames/f_0001.jpg, masks/m_0001.png, track.json (+ fg grid)
  page: string; pageSize: [number, number];
  highlight: { x0: number; x1: number; y0: number; y1: number }[];
  credit?: string; zoom?: number; color?: string; ink?: number;
  motion?: { sway?: number; drift?: number; flex?: number };   // degrees, px, px
  frame?: { k0: number; k1: number };   // framing between wide (0) and full push (1); default 0.72 -> 0.78 (the 0:03 look)
  timing?: Partial<typeof HS_T>;
};
// default framing = the 0:03 look the user chose (2026-11-29): already close, hands half in frame, NO wide start and NO
// big zoom - only a slow creep (frame.k0 -> frame.k1 over the shot). Highlight starts right away.
export const HS_T = { push: [0, 10], mark: [1.0, 2.6], dim: [2.7, 3.5] };
type Track = { nx: number; ny: number; frames: number[][][]; fg: number[][]; fgGrid: [number, number] };
const W = 1920, H = 1080, FPS = 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const loadImg = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("img " + src)); i.src = src; });
const useAsset = <T,>(load: () => Promise<T>) => {
  const [h] = useState(() => delayRender("handdoc synth assets")); const [v, set] = useState<T | null>(null);
  useEffect(() => { load().then((x) => { set(x); continueRender(h); }).catch((e) => { console.error("asset failed", String(e)); continueRender(h); }); }, []);
  return v;
};
const affine = (s: number[][], d: number[][]) => {
  const [[x0, y0], [x1, y1], [x2, y2]] = s, [[u0, v0], [u1, v1], [u2, v2]] = d;
  const den = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1);
  return [(u0 * (y1 - y2) + u1 * (y2 - y0) + u2 * (y0 - y1)) / den, (v0 * (y1 - y2) + v1 * (y2 - y0) + v2 * (y0 - y1)) / den,
    (u0 * (x2 - x1) + u1 * (x0 - x2) + u2 * (x1 - x0)) / den, (v0 * (x2 - x1) + v1 * (x0 - x2) + v2 * (x1 - x0)) / den,
    (u0 * (x1 * y2 - x2 * y1) + u1 * (x2 * y0 - x0 * y2) + u2 * (x0 * y1 - x1 * y0)) / den,
    (v0 * (x1 * y2 - x2 * y1) + v1 * (x2 * y0 - x0 * y2) + v2 * (x0 * y1 - x1 * y0)) / den] as const;
};
// textured triangle: source triangle of `img` -> destination triangle, slightly grown to hide seams
const tri = (ctx: CanvasRenderingContext2D, img: CanvasImageSource, s: number[][], d: number[][]) => {
  const cx = (d[0][0] + d[1][0] + d[2][0]) / 3, cy = (d[0][1] + d[1][1] + d[2][1]) / 3;
  const g = d.map(([x, y]) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * 0.7, y + (dy / l) * 0.7]; });
  ctx.save(); ctx.beginPath(); ctx.moveTo(g[0][0], g[0][1]); ctx.lineTo(g[1][0], g[1][1]); ctx.lineTo(g[2][0], g[2][1]); ctx.closePath(); ctx.clip();
  const [a, b, c, dd, e, f] = affine(s, d); ctx.setTransform(a, b, c, dd, e, f); ctx.drawImage(img, 0, 0); ctx.restore();
};
const meshDraw = (ctx: CanvasRenderingContext2D, img: CanvasImageSource, nx: number, ny: number, src: (j: number, i: number) => number[], dst: (j: number, i: number) => number[]) => {
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    tri(ctx, img, [src(j, i), src(j, i + 1), src(j + 1, i)], [dst(j, i), dst(j, i + 1), dst(j + 1, i)]);
    tri(ctx, img, [src(j, i + 1), src(j + 1, i + 1), src(j + 1, i)], [dst(j, i + 1), dst(j + 1, i + 1), dst(j + 1, i)]);
  }
};

export const HandHeldDocSynth: React.FC<HandDocSynthProps> = ({ dir, page, pageSize, highlight, credit, zoom = 1.7, color = "#f3cf4a", ink = 0.92, motion = {}, frame = { k0: 0.72, k1: 0.78 }, timing }) => {
  const f = useCurrentFrame(); const t = f / FPS; const T = { ...HS_T, ...timing };
  const { sway = 0.55, drift = 5, flex = 7 } = motion;
  const [pw, ph] = pageSize;
  const track = useAsset<Track>(() => fetch(staticFile(`${dir}/track.json`)).then((r) => r.json()));
  const imgs = useAsset(() => Promise.all([loadImg(staticFile(`${dir}/frames/f_0001.jpg`)), loadImg(staticFile(`${dir}/masks/m_0001.png`)), loadImg(staticFile(page))]));
  const cv = useRef<HTMLCanvasElement>(null);
  const aux = useMemo(() => [0, 1, 2].map(() => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; }), []);
  const pageCv = useMemo(() => { const c = document.createElement("canvas"); c.width = pw; c.height = ph; return c; }, []);
  const G0 = track ? track.frames[0] : null;

  // ---- the displacement field (screen px), shared by plate, mask and document
  const field = useMemo(() => {
    if (!track || !G0) return null;
    const { nx, ny } = track; const P = (j: number, i: number) => G0[j * (nx + 1) + i];
    const TL = P(0, 0), TR = P(0, nx), BR = P(ny, nx), BL = P(ny, 0);
    const th = (sway * Math.PI / 180) * (Math.sin(2 * Math.PI * t / 5.3) + 0.45 * Math.sin(2 * Math.PI * t / 2.15 + 1.1));
    const tx = drift * Math.sin(2 * Math.PI * t / 4.1), ty = drift * 0.7 * Math.sin(2 * Math.PI * t / 3.3 + 1);
    const B = flex * Math.sin(2 * Math.PI * t / 3.7 + 0.4) + flex * 0.35 * Math.sin(2 * Math.PI * t / 1.9);
    const piv = [(BL[0] + BR[0]) / 2, BL[1] + 260];   // forearms below the sheet
    const uv = (x: number, y: number) => {             // approximate sheet coords from its corners
      const v = (y - (TL[1] + TR[1]) / 2) / ((BL[1] + BR[1]) / 2 - (TL[1] + TR[1]) / 2);
      const xl = TL[0] + (BL[0] - TL[0]) * v, xr = TR[0] + (BR[0] - TR[0]) * v; return [(x - xl) / (xr - xl), v];
    };
    const disp = (x: number, y: number, w: number, uvKnown?: number[]) => {
      const [u, v] = uvKnown ?? uv(x, y);
      // flex: the far edge rises and falls in the middle (bow), nothing at the held corners
      let fy = 0;
      if (u > 0 && u < 1) { const vv = Math.max(0, v); const above = v < 0 ? Math.exp(-((v * 9) ** 2)) : 1; fy = B * (1 - (2 * u - 1) ** 2) * (1 - Math.min(1, vv)) ** 1.6 * above; }
      const dx = x - piv[0], dy = y - piv[1];
      const rx = dx * Math.cos(th) - dy * Math.sin(th) - dx, ry = dx * Math.sin(th) + dy * Math.cos(th) - dy;
      return [x + w * (rx + tx), y + w * (ry + ty + fy)];
    };
    return { disp, P };
  }, [track, f]);

  useLayoutEffect(() => {
    if (!track || !imgs || !field || !cv.current) return;
    const [plate, mask, scan] = imgs; const { nx, ny, fg, fgGrid: [GX, GY] } = track;
    // page: scan + highlighter sweep (page space)
    const p = pageCv.getContext("2d")!; p.globalCompositeOperation = "source-over"; p.globalAlpha = 1;
    p.fillStyle = "#fff"; p.fillRect(0, 0, pw, ph); p.globalAlpha = ink; p.drawImage(scan, 0, 0, pw, ph); p.globalAlpha = 1;
    const per = (T.mark[1] - T.mark[0]) / highlight.length; p.globalCompositeOperation = "multiply";
    highlight.forEach((l, i) => {
      const kk = interpolate(t, [T.mark[0] + i * per, T.mark[0] + (i + 1) * per], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
      if (kk <= 0) return; const py = (l.y1 - l.y0) * 0.18;
      p.globalAlpha = 0.78; p.fillStyle = color; p.filter = "blur(0.8px)";
      p.beginPath(); p.roundRect(l.x0 - 10, l.y0 - py, (l.x1 - l.x0 + 20) * kk, l.y1 - l.y0 + 2 * py, [3, 10, 6, 9]); p.fill(); p.filter = "none";
    });
    p.globalCompositeOperation = "source-over"; p.globalAlpha = 1;
    // full-frame warp grid for plate + mask
    const S = (j: number, i: number) => [(i / GX) * W, (j / GY) * H];
    const Dp = (j: number, i: number) => { const [x, y] = S(j, i); return field.disp(x, y, fg[j][i]); };
    const [docC, maskC] = aux;
    const out = cv.current.getContext("2d")!; out.setTransform(1, 0, 0, 1, 0, 0); out.globalCompositeOperation = "source-over"; out.clearRect(0, 0, W, H);
    meshDraw(out, plate, GX, GY, S, Dp);
    const m = maskC.getContext("2d")!; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, W, H); meshDraw(m, mask, GX, GY, S, Dp);
    // document through the sheet grid, moved by the same field (weight 1 on the sheet)
    const d = docC.getContext("2d")!; d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = "source-over"; d.clearRect(0, 0, W, H);
    const Ps = (j: number, i: number) => [(i / nx) * pw, (j / ny) * ph];
    const Pd = (j: number, i: number) => { const q = field.P(j, i); return field.disp(q[0], q[1], 1, [i / nx, j / ny]); };
    meshDraw(d, pageCv, nx, ny, Ps, Pd);
    d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = "destination-in"; d.drawImage(maskC, 0, 0);
    out.setTransform(1, 0, 0, 1, 0, 0); out.globalCompositeOperation = "multiply"; out.filter = "contrast(0.94) blur(0.3px)"; out.drawImage(docC, 0, 0); out.filter = "none";
    out.globalCompositeOperation = "source-over";
  }, [f, track, imgs, field]);

  if (!track || !G0) return <AbsoluteFill style={{ background: "#000" }} />;
  // camera: fixed aim at the passage, push "a bit"
  const { nx, ny } = track; const P0 = (j: number, i: number) => G0[j * (nx + 1) + i];
  const hx = (Math.min(...highlight.map((l) => l.x0)) + Math.max(...highlight.map((l) => l.x1))) / 2 / pw * nx;
  const hy = ((highlight[0].y0 + highlight[highlight.length - 1].y1) / 2) / ph * ny;
  const i0 = Math.floor(hx), j0 = Math.floor(hy), a = P0(j0, i0), b = P0(j0 + 1, i0 + 1);
  const tgt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const k = interpolate(t, T.push, [frame.k0, frame.k1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  // LingoDude: clamp the view inside the plate (a highlight at the very top of a page pushed the view past the plate's edge)
  const s = 1 + (zoom - 1) * k, mx = W / (2 * s) + 12, my = H / (2 * s) + 12;
  const cx = Math.min(W - mx, Math.max(mx, W / 2 + (tgt[0] - W / 2) * k)), cy = Math.min(H - my, Math.max(my, H / 2 + (tgt[1] - H / 2) * k));
  const dim = interpolate(t, T.dim, [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }}>
        <canvas ref={cv} width={W} height={H} style={{ position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", left: tgt[0] - 1400, top: tgt[1] - 900, width: 2800, height: 1800,
          background: `radial-gradient(ellipse 22% 16% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,${0.32 * dim}) 100%)` }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, backdropFilter: `blur(${1 + 5 * k}px)`, WebkitMaskImage: "linear-gradient(180deg,#000 0%,transparent 30%,transparent 72%,#000 100%)", maskImage: "linear-gradient(180deg,#000 0%,transparent 30%,transparent 72%,#000 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)" }} />
      {credit && <div style={{ position: "absolute", left: 46, bottom: 34, fontFamily: "Inter, Arial, sans-serif", fontSize: 22, color: "rgba(230,224,214,0.72)" }}>{credit}</div>}
    </AbsoluteFill>
  );
};
