# Handover: Finland Swedish long-form (v4 in progress, 2026-11-29)

Video: "Why Did Sweden Rule Finland for Over 550 Years but Leave Only About 5% Swedish Speakers?" (~9:40, narrated).
Branch: ccr-8ac24617-wsx0n3 (anaqqad/Test).

## Files
- Episode (beats, narration SAY map, keyword cards SHORT map): `lingo/longform/finland/episode.mjs`
- Renderer: `lingo/longform_finland.mjs` (`--still id@sec,...`, `--plan file.tsv`, `--audio-only`, full render `--workers 4`)
- Narration: `python3.11 lingo/longform_tts.py finland --voice am_fenrir --speed 1.2` (Kokoro, local, free)
- Metadata: `lingo/meta/longform_finland.md` (+ `_description/_title/_tags.txt`); chapters/credits are written by the renderer
- Script/sources: `lingo/ideas/longform_finland_swedish/script.md`, `sources.md`
- Quality method: `.claude/skills/video-quality-council/SKILL.md`; logs in `lingo/longform/finland/qc/`

## Local setup on the owner's Windows PC (2026-11-29)
- `python longform/finland/fetch_assets.py` (from `lingo/`) rebuilds recordings, images + `img/meta.json`, and the Jansson face crop.
  Commons answers 429 to scripts for originals and non-standard sizes, so images use standard thumb widths (960/1280/1920).
  The music mp3s (originals) were blocked; they came from incompetech.com (same Kevin MacLeod tracks, CC BY 3.0).
  The Jenni recording: `ffmpeg -i "WIKITONGUES- Jenni speaking Finnish.webm" -vn -c:a libvorbis "...audio.ogg"`.
- Narration: `C:\Users\anass\Desktop\kokoro\venv\Scripts\python.exe longform_tts.py finland --voice am_fenrir --speed 1.2` (PYTHONUTF8=1).
- Windows: the renderer uses `python` (or `$PYTHON`) and `img_tool.py` (Pillow) instead of ImageMagick, makes paper.png itself,
  and finds the installed ms-playwright Chromium.
- Hand-held shots a4d and b12 now use the approved hand-held-document skill: `lingo/handdoc/` (HandHeldDocSynth + the skill's
  tracked v2 plate in `public/fin`; `node_modules` is a junction to the visual-skills lab install). `node handdoc/render.mjs`
  writes `cache/longform/finland/hand/<id>/f_*.jpg`; `longform_finland.mjs` uses those frames when they exist (else the old CSS hands).
  The local copy of HandHeldDocSynth clamps the camera inside the plate (the 1323 heading sits at the very top of the page).

## Not in git (re-download on a new machine)
- Recordings: `lingo/incoming/longform_finland/` (Commons files listed in sources.md; licences in meta.json)
- Images: `lingo/incoming/longform_finland/img/` (Commons file names + licences in img/meta.json, also listed in out/longform_finland_credits.txt after a render)
- Narration cache `lingo/cache/longform/finland/vo_am_fenrir/` (regenerate with the TTS command)

## Status
- v4 renderer and episode done; council test-frame round 1 fixed (qc/council_testframes_v4.md).
- Full v4 render was stopped by the owner before it finished. Next: render, then Gate 2 council (2 fresh reviewers: frames; sound & timing), max 1 more fix round, deliver.
- Done 2026-11-29 (local): replaced the two hand-held shots (a4d 1323 treaty ~1:11, b12 1863 decree ~4:33) with the owner's approved **hand-held-document** skill
  (on the PC: `C:\Users\anass\.claude\skills\hand-held-document`, Remotion `HandHeldDocSynth`). Highlights: 1323 heading (x 0-34%, y 0-6.5%);
  1863 title block (x 6-94%, y 36-47%). On-screen label without "Wikimedia/Commons" text.
- v5 (2026-11-30, owner feedback "you switch too quickly, people can't read"): end-card credit line removed; documents held ~2 s
  longer (max 6.6 s, hand-held plate now 7 s), full-screen images +2 s, short portraits +1.5 s, short text cards +1 s; the four
  Gate 2 open items fixed (b16 grid 1900, music under chapter cards, 4 s music tail, year chip cleared on b0). 10:36, -14.5 LUFS.
  Uploaded private, later deleted (replaced by v6).
- v6 (2026-11-30, owner: "you added stops between sentences"): the +1 s on text cards and +1.5 s on portraits were removed
  (the owner only asked for documents and full-screen images). Documents and full-screen images keep their ~2 s hold, and the
  next sentence starts 1.5 s early over the held image (J-cut), leaving a ~1.4 s breath instead of ~3 s. 9:58, -14.4 LUFS.
  New thumbnail (owner pick): "Why Not / Swedish?!", no tag, no 5% marker (`--thumb --alts` renders the other options).
  Uploaded PRIVATE to LingoDude: https://youtu.be/4-aV4mKN0XQ (local file videos/..._v6.mp4, not in git). The v5 upload
  (-D1cK1qCJnM) was deleted from the channel on the owner's request (2026-11-30).
- v7 (2026-11-30, owner: "this highlight was off, correct it and publish directly"): the highlight boxes on the
  Hufvudstadsbladet, Kalevala and SAIMA pages sat above the titles; moved onto the titles (measured from the scans).
  **PUBLISHED (Public) on LingoDude: https://youtu.be/wIU71mrkQ1s**, after processing and checks finished with no notices;
  end screen "1 video, 1 subscribe" added. v6 (https://youtu.be/4-aV4mKN0XQ) is still private on the channel.
- Owner questions still open: title "Over 550 Years" vs "600"; new Wojak for the Helsinki speaker; Finnish video flags (Karelian, Ludic, Veps).
- v3 MP4 in lingo/videos/ is modified but uncommitted (large file; committing was blocked by the safety check).
