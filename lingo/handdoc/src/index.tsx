// Hand-held document inserts for the Finland Swedish long-form (owner-approved hand-held-document skill, HandHeldDocSynth).
// Plate + sheet tracking come from the skill's v2 plate (public/fin: frames/, masks/, track.json).
// Render: node render.mjs  ->  ../cache/longform/finland/hand/<id>/f_0001.jpg ... (read by longform_finland.mjs)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { HandHeldDocSynth } from "./HandHeldDocSynth";

export const LEN = 150; // 5 s at 30 fps (the dochand shot is capped at 4.6 s)
const T = { push: [0, 5], mark: [1.0, 2.6], dim: [2.7, 3.5] };

// a4d: Treaty of Nöteborg 1323, later Russian copy (456 x 609): the heading
const A4d: React.FC = () => (
  <HandHeldDocSynth dir="fin" page="fin/doc_1323.jpg" pageSize={[456, 609]} timing={T}
    highlight={[{ x0: 0, x1: 155, y0: 0, y1: 40 }]} />
);
// b12: Language Decree of 30 July 1863 (1280 x 1641): the title block, line by line
const B12: React.FC = () => (
  <HandHeldDocSynth dir="fin" page="fin/doc_1863.jpg" pageSize={[1280, 1641]} timing={T}
    highlight={[{ x0: 77, x1: 1203, y0: 591, y1: 651 }, { x0: 77, x1: 1203, y0: 651, y1: 711 }, { x0: 77, x1: 1203, y0: 711, y1: 771 }]} />
);

const Root: React.FC = () => (
  <>
    <Composition id="a4d" component={A4d} durationInFrames={LEN} fps={30} width={1920} height={1080} />
    <Composition id="b12" component={B12} durationInFrames={LEN} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
