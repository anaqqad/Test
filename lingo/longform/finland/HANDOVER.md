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

## Not in git (re-download on a new machine)
- Recordings: `lingo/incoming/longform_finland/` (Commons files listed in sources.md; licences in meta.json)
- Images: `lingo/incoming/longform_finland/img/` (Commons file names + licences in img/meta.json, also listed in out/longform_finland_credits.txt after a render)
- Narration cache `lingo/cache/longform/finland/vo_am_fenrir/` (regenerate with the TTS command)

## Status
- v4 renderer and episode done; council test-frame round 1 fixed (qc/council_testframes_v4.md).
- Full v4 render was stopped by the owner before it finished. Next: render, then Gate 2 council (2 fresh reviewers: frames; sound & timing), max 1 more fix round, deliver.
- Open: replace the two hand-held shots (a4d 1323 treaty ~1:11, b12 1863 decree ~4:33) with the owner's approved **hand-held-document** skill
  (on the PC: `C:\Users\anass\.claude\skills\hand-held-document`, Remotion `HandHeldDocSynth`). Highlights: 1323 heading (x 0-34%, y 0-6.5%);
  1863 title block (x 6-94%, y 36-47%). On-screen label without "Wikimedia/Commons" text.
- Owner questions still open: title "Over 550 Years" vs "600"; thumbnail hook "Only 5%?!"; new Wojak for the Helsinki speaker; Finnish video flags (Karelian, Ludic, Veps).
- v3 MP4 in lingo/videos/ is modified but uncommitted (large file; committing was blocked by the safety check).
