# Test repo: Blender shots for history documentaries

Handover from a cloud Claude Code session (no GPU) to a local session on the owner's PC (RTX 3090 Ti, 24 GB).

## What this is
- `blender/globe_mongols.py`: 8-second 1080p/24 fps shot, fully scripted (no clicking): a 3D globe turns from
  Europe to Asia, the camera zooms in, the Mongol Empire spreads in red from Karakorum with a gold front line,
  the year counts 1206 -> 1279, titles in Cinzel.
- `blender/assets/`: map texture (real coastlines, Natural Earth via world-atlas), empire mask, Cinzel Bold
  with overlapping contours removed (Blender's text fill drops letters on fonts with overlaps).
- `blender/globe_tex.mjs`: regenerates the textures for another empire (edit `ring`).
- `blender/install_vps.sh`: Ubuntu/Debian install of Blender 4.2 LTS + Rhubarb Lip Sync.

## Running on this PC (Windows)
1. Install Blender 4.2 LTS from blender.org and make sure `blender` is on PATH (or use the full path to
   `blender.exe`). Update the NVIDIA driver; `nvidia-smi` must show the card.
2. Check frames first, then the full shot:
       blender -b --factory-startup -P blender/globe_mongols.py -- --gpu --preview --still 1,60,120,190
       blender -b --factory-startup -P blender/globe_mongols.py -- --gpu
   Output: `blender/out/` (PNG stills, MP4). The script prints "GPU devices: [...]"; if the list is empty,
   OptiX isn't available (driver) and it renders on the CPU.
3. Options: `--engine CYCLES|EEVEE` (default CYCLES), `--samples N` (default 8; the scene is unlit, so
   samples only anti-alias edges), `--frames 1-192`, `--out file.mp4`.

## Measured
- Cloud VM, 4 CPU cores, no GPU: EEVEE ~42 s/frame (software OpenGL), Cycles ~1.1 s per sample per 1080p
  frame (8 samples ~20 s/frame). EEVEE/Workbench on Linux without a GPU need `libegl1` or Blender aborts.
- A 3090 Ti should be far faster; measure and note it here.

## Next ideas (not started)
- Photoreal Earth from space (NASA Blue Marble + clouds + night lights), real-terrain flyovers from
  elevation data, museum-style artefact close-ups, smoke/fire, collapsing walls.

## Rules from the owner
- Commit Blender work to this repo (anaqqad/Test), not to the-ink-effect.
- Never print, log or commit API keys; secrets come from environment variables.
- Ask before any paid API usage.
- Don't touch unrelated projects or folders on this machine.

# LingoDude (YouTube channel about languages): `lingo/`
Owner's channel name: **LingoDude**. Six scripted 1080p videos in the "Nearly Extinct Languages be like" style
(reference channel: youtube.com/@thatsquiteinteresting; second reference for ideas since 2026-11-12: youtube.com/@verbaledgee, slang Shorts, see `lingo/ideas/reference_verbaledgee.md`; third reference since 2026-11-16: youtube.com/@languagesexplained2, see `lingo/ideas/reference_languagesexplained.md`; also youtube.com/@Langfocus, see `lingo/ideas/reference_langfocus.md`; long-form inspiration since 2026-11-19: youtube.com/@TheLanguageMap, see `lingo/ideas/reference_thelanguagemap.md`; since 2026-11-22: youtube.com/@elchuro ("Fake Scientist"), the owner likes its Maya and Chinese-cities videos, see `lingo/ideas/reference_elchuro.md`; since 2026-12-08: youtube.com/@AirlearnLanguageShow, 10-17 min ranking and "why" explainers, see `lingo/ideas/reference_airlearn.md`). Details: `lingo/README.md`, analysis: `lingo/ANALYSIS.md`.

## Owner rules for these videos
- Build **6 videos** around the same idea (keys in `lingo/videos.mjs`: extinct, niche, hardest, sounds, conlangs, revived; plus `soundlike` "Languages That Sound Like a Different Language", 2:38, done).
- Topics must match the reference channel's style: meme-category titles ("X Languages be like…", rankings) + interesting
  facts. No "Part 2" on the original six (they have no part 1), except where the owner asks for one: "These Languages Break the Rules of Speech (Part 2)" (`rules2`, Part 1 is `sounds`) and "People Actually Speak These Made-Up Languages (Part 2)" (`conlangs2`, Part 1 is `conlangs`), both requested by the owner (2026-10-22/23). Exception: the AI-simulation series is a real series, "Extinct Languages Simulated by AI (Part 1)" is `ancient`; Part 2 (Lost empires) is `ancient2`, Part 3 (Medieval) is `ancient3`, Part 4 `ancient4`, Part 5 `ancient5` (follower requests), Part 6 `ancient6` (full sentences), all done. Thumbnails: `node thumb_ancient.mjs 1|2|3`. **Not** videos about one country or region (owner rejected "Italy's languages" and "Middle East").
- **Only use sounds that were actually found**: real recordings from Wikimedia Commons. No synthesized speech or
  generated music. A language with no recording found gets replaced or dropped, never faked.
  Exception the owner asked for: `ancient` ("Extinct Languages Simulated by AI (Part 1)") uses Piper voices
  reading scholarly IPA reconstructions (`lingo/sim_audio.py`, `lingo/ipa_say.py`), labelled "AI SIMULATION" on screen
  and in the description. Tick YouTube's altered/synthetic content box for it.
- Exception (owner, 2026-10-30): the whistled-language song series (`lingo/song/`) may use a computer-made beat; the whistles stay real recordings (tuned/cut). Say so in the description.
- Backgrounds: real photos of the place where each language is spoken (owner, 2026-11-25: the drawn scenes looked bad, "house over tree, tree under road"). In videos.mjs set `photo: "<name>"` (file `lingo/cache/photos/<name>.jpg`, free licence from Commons), `photoPos` and `place` (caption). Credit the photos in the description.
- Credit every recording (`lingo/out/<video>_credits.txt` → YouTube description).
- Let each recording play a few seconds longer than before (owner, 2026-11-22: "I don't want recordings to be long, just add more seconds to what we used to do"): about 20–25 s per language instead of 14–22 s. The first seconds often sound like an ordinary language; viewers need a bit more time to hear it. Check the speaker's gender from the transcript or video, not pitch alone (a 198 Hz male voice was misread in the Portuguese video).
- Map-tour videos: `lingo/maptour.mjs` + `lingo/maptour_episodes.mjs` (done: `official`, Countries With the Most Official Languages).
  Saved idea the owner liked, **option 2**: `lingo/ideas/same_language_different_countries.md` (the original country says it first, then each other country's version, then the next language).
- Thumbnails (`thumb_photo.mjs`): always the channel look: white name strip, photo, Wojak, flag, PART label for series, and the hook in **red** text with a white outline (owner: "keep it"). Never another hook colour.
- Similar-languages video: `lingo/similar.mjs` + `similar_pairs.json` + `swadesh.json` (owner: random words are no basis; every pair is scored on the same 41 Swadesh core words, `similar_score.py`: vocabulary = same root, sound = spelling edit distance, grammar = 6-point checklist, averaged to a %; 10 of the words are played per pair, real Lingua Libre recordings; `fetch_pairs.py` downloads the mp3 transcodes, `--rescore` refreshes scores only). Czech–Slovak and Danish–Norwegian dropped: no Czech/Danish core-word recordings on Lingua Libre.
- Wojaks are generated with ChatGPT through the Codex CLI (device-code sign-in by the owner). Stay signed in between batches; the owner says "logout" when they want the session closed (owner, 2026-10-20). ChatGPT sometimes fails to save the image: retry the job, it is not a content problem. No Wojak holds a book or any object (owner, 2026-11-20: the generated books came out upside down); prompt for "nothing in his/her hands".
- Babies video: `lingo/babycry.mjs` (cries from public YouTube videos the owner is asking permission for; pitch traced with `baby_analyze.py`), Wojak crying babies `wojaks/baby_*.png`.

- Swedish "understand" video (done, `swedish_understand`, `build_swedish.py`): Norwegian, Åland Swedish, Danish, Närpes dialect, Icelandic, Runic Swedish, Old Norse. Faroese and Elfdalian have no free speech recording on Commons/Lingua Libre. Dutch done too (`dutch_understand`, `build_dutch.py`), and Finnish (`finnish_understand`, `build_finnish.py`: Estonian, Siberian Ingrian Finnish, Livvi Karelian, Võro, Ludic, Veps, Hungarian; no free recordings of Meänkieli, Kven, Livonian, Votic, Izhorian). Next "understand" idea from the owner: Italian (Italian is one country: confirm first).
- Easiest languages (done): `lingo/easy.json` rendered with `node vulgar.mjs --set easy` (explicit `rank` field). Rank = FSI weeks, ties broken by Swadesh look-alike % (`easy_score.py`, Wiktionary appendices in `easy_data/`).
- Long-form (8–12 min) map explainers in the TheLanguageMap style: Blueprint 04 `lingo/blueprints/long-form-thelanguagemap.md`, ranked ideas `lingo/blueprints/long-form-video-ideas.md` (first pick Malta; narrator still to be decided by the owner).
- **Next project (owner, 2026-11-25): Infinite Language Generator** + AI deciphering video. Brief and blockers: `lingo/ideas/infinite_language_generator.md`. Code goes in a separate GitHub repo the owner is creating. Paused by the owner on 2026-11-25; first step done in `langgen/` (see its README).
- Next-videos to-do list from the owner: `lingo/ideas/TODO.md` (polite ranking, Arabic variants, masculine ranking, hardest and easiest rankings).

## Uploading to YouTube (local session on the owner's PC)
- `python lingo/upload_youtube.py <key> lingo/videos/<file>.mp4` reads title, description, tags, category, kids,
  synthetic flag and thumbnail from `lingo/meta/<key>.md`; uploads as **private** by default (`--public` to publish,
  `--dry-run` to check). Needs `pip install google-api-python-client google-auth-oauthlib`.
- Credentials: `lingo/client_secret.json` (Google Cloud OAuth client, Desktop app, YouTube Data API v3 enabled) and
  `lingo/youtube_token.json` (created on first sign-in). Both are gitignored: never print or commit them.
- Ask the owner before publishing anything public.
- Viewer requests: `python lingo/read_comments.py [--days 14]` reads every video's comments (own token `youtube_token_read.json`, gitignored) and writes `lingo/comments/summary.txt` with the most requested languages; the owner sends that file. Free API, quota ~10,000 units/day (an upload costs about 1,600).

## Continue from here
1. `cd lingo && npm i && pip install faster-whisper`
2. `python3 fetch_audio.py` (resumable; cached clips are skipped. Commons answers HTTP 429 when downloading fast;
   the script waits as long as Retry-After asks)
3. `node render.mjs <video>` for each of the 6 → `lingo/out/<video>.mp4`; check stills first with `--still 3,12`.
4. Look at each `out/<video>_credits.txt`; listen to the clips in `cache/audio/<video>/`, since the auto-pick
   (Whisper language ID) can land on the wrong language in recordings that mix languages.
5. MP4s are large: don't commit them; upload them to YouTube.
