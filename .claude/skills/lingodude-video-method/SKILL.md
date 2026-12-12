---
name: lingodude-video-method
description: LingoDude Video Method. The established workflow, formats, rules and style for making scripted 1080p "X Languages be like…" / ranking / series videos with real recordings, Wojak characters, credits, thumbnails and YouTube metadata. Use when planning, building, rendering, checking or uploading a LingoDude video, or when reusing the method for another channel or niche.
---

# LingoDude Video Method

Code lives in `lingo/` (repo anaqqad/Test). Commit and push every finished step to the working branch.

## 1. Topic rules
- Meme-category titles in the reference style (youtube.com/@thatsquiteinteresting): "X Languages be like…", "Languages That…", rankings ("Ranking the Most Polite Languages"), "…Simulated by AI".
- Topics are language categories, never one country or region (owner rejected "Italy's languages", "Middle East").
- Series are real series: label every part, including Part 1, once Part 2 exists ("(Part 1)" in the title, PART 1 on the thumbnail, `part: "Part 1"` in the video). Add "Part 2" only when a Part 1 exists.
- Before a series: check that there are enough languages with real recordings for each part. Never repeat a language within the same series. Reusing a language from another video is fine.
- Keep the idea list in `lingo/ideas/TODO.md`. Saved ideas go in `lingo/ideas/<idea>.md`.

## 2. Audio rules (hard)
- Use only real recordings that were actually found: Wikimedia Commons (Wikitongues, Lingua Libre, other CC files), Creative Commons YouTube clips, or clips used with the uploader's or subscriber's permission. No synthesized speech or generated music.
- A language with no recording gets replaced or dropped, never faked.
- Only exception: the owner's AI-simulation series (`ancient*`). There, Piper voices read scholarly IPA reconstructions, every clip is labelled "AI SIMULATION", and YouTube's altered/synthetic box is ticked.
- Verify every clip:
  - Whisper language ID in windows (avoid English intros);
  - listen for music-only intros (skip to where the voice starts);
  - the clip must be speech, not instruments (e.g. Solresol must be spoken).
- **Let the recording run a little longer (owner, 2026-11-22).** In "can you understand" and listen-style videos, the
  first seconds often sound like any ordinary language (a greeting, a name, a place). Add a few seconds to what we used
  to do: about 20–25 s per clip (the Portuguese video used 14–22 s). Not long clips: the owner doesn't want them long.
  Pick the stretch with the most characteristic speech, not only the self-introduction.
- Run `python3 analyze_audio.py <key>` to get the voice gender. **The Wojak or avatar gender must match the voice.**
  Pitch alone is not enough between about 160 and 210 Hz: a high male voice read as female in the Portuguese video
  (Papiamento, 198 Hz, the speaker is Ricardo). Confirm the speaker from the transcript, the video or the file page first.
- Credit every recording (title, author, licence, link) in `out/<key>_credits.txt`, which goes into the description. Credit subscribers who send voices by name.

## 3. Finding recordings
- Commons API: `list=search` with `intitle:WIKITONGUES intitle:"speaking <Lang>"`. When the API returns 429, use the HTML search `commons.wikimedia.org/w/index.php?search=...&ns6=1&fulltext=1`, retry slowly and honour Retry-After.
- If Commons keeps answering 429 to scripts, fetch through headless Chromium (Playwright `page.request.get` on `Special:FilePath/<name>` or the API): it worked at once when plain HTTP was blocked for hours.
- Images: use standard thumbnail sizes only (`/thumb/h/hh/Name/1280px-Name`). Audio: `/transcoded/.../Name.mp3`.
- YouTube Creative Commons search: `results?search_query=...&sp=EgIwAQ%253D%253D`. YouTube blocks downloads from the cloud, so give the owner video IDs or links. The owner downloads the files and uploads them (to chat uploads or `lingo/incoming/`).
- Lingua Libre (via Wikidata P443) for single words.

## 4. Formats and builders
- **Story layout** (`videos.mjs`, `node render.mjs <key>`): per language:
  - flag, speakers, scene, map `loc`, `wojak`;
  - 2 short fact `cards` (one claim each, highlighted words in quotes; use ’ instead of ' inside names);
  - `audio: { file, start: "auto"|seconds, voice: "m"|"f" }`;
  - optional `like` + `verdict` [text, colour] for the "sounds like" series.
  - About 12 languages and about 2:40 long. Intro card with title, PART label and all flags; outro at the end.
- **Countdown/ranking** (`node vulgar.mjs --set <set>`, JSON set with an explicit `rank`). Rank by a stated, reproducible method (e.g. FSI weeks + Swadesh %, corpus counts), never by feel. Fix card claims to what was actually counted ("We counted over 900").
- **Similar pairs** (`similar.mjs`): score on the same 41 Swadesh words (vocabulary root, spelling edit distance, 6-point grammar checklist) and play 10 real Lingua Libre words.
- **Map tour** (`maptour.mjs` + `maptour_episodes.mjs`).
- **Custom builders** for YouTube or uploaded sources (`build_<key>.py`): a CLIPS list of (source, start, title, author, licence) that writes `cache/audio/<key>/manifest.json` and the credits.
- Audio fetch for Commons-based sets: `python3 fetch_audio.py <key>` (resumable).

## 5. Characters (Wojaks)
- Use Wojaks for every language, not the plain drawn avatars (owner correction). Use a `wojak: "<id>"` field per item, with the PNG in `lingo/wojaks/`.
- Generate them with ChatGPT through the Codex CLI (`gen.sh name "description"` + a job loop that passes `</dev/null`):
  - classic Wojak line style, head and shoulders, transparent background, no text;
  - describe age, skin, hair and local clothing, plus "calm, friendly, gentle smile".
- If ChatGPT fails to save an image, retry the job; it is not a content problem.
- Gender must match the voice. No shouting Wojaks, except in the curse/vulgar video.
- Stay signed in to Codex between batches. Log out only when the owner says "logout".

## 6. Thumbnails (`node thumb_photo.mjs <key>`)
- Always the channel look:
  - white name strip with the language name;
  - real landscape photo (free licence from Commons, credited in the description);
  - Wojak on the left, touching the bottom edge (transparent margin trimmed, no gap), flag top right;
  - red PART label for series;
  - hook of 2 short lines in **red text with a white outline**, never another hook colour.
- Hook examples: "This Isn't / Japanese?!", "No Relatives / At All?!", "Too / Polite?!".
- Send the thumbnail to the owner for approval before publishing.
- **Exception, long-form 8-min map explainers (owner, 2026-12-08): TheLanguageMap-style map thumbnail**, not the
  Wojak/photo look. Set `thumbMap` in the episode (`style: "map"`, `tag`, `hook`, `bubble`, `tagColor`, `cam`, `fx`,
  `bubbleAt`, `fills`, `labels`) and run `node longform_<key>.mjs --thumbmap` (Haiti: `thumbL_haiti_map.png`). Look:
  teal sea, parchment land, the country raised in dark red with a drop shadow, its **name written on the map** in white
  with a dark outline, a cream speech bubble with a native phrase, a coloured tag pill and a big white 2-line hook
  bottom-left.
- Long-form videos go in the playlist "Language Stories Around the World" (public, newest first).

## 7. Check, render, deliver
1. Render stills first: `node render.mjs <key> --still 2,8`. Check the text fits, the facts, the flags, the Wojak gender and the in-video branding (big LingoDude logo plus part label).
2. Run the full render, then spot-check frames and any timestamp the owner flags. Look for silence, music-only parts and wrong languages.
3. Run `node make_meta.mjs <key>`, then fix the title (add "(Part N)").
4. Write `meta/<key>.md` (Title, Description, Tags, Settings) plus plain-text `<key>_title.txt`, `_description.txt` and `_tags.txt` for copy-paste. Give the owner the metadata in copyable text boxes in chat too.
5. Description:
   - first line: the Preply affiliate line with https://preply.sjv.io/OYPooK (owner, 2026-12-10; `PREPLY` in
     `tools/run_story.py` and `make_meta.mjs`; hand-written long-form descriptions need it too, so keep them under ~4,850 characters; Studio bulk edit
     drops line breaks and skips videos that would pass 5,000);
   - hook paragraph and a "which language next?" question;
   - chapters with speaker counts;
   - all recording credits, licence links and the thumbnail photo credit;
   - hashtags.
   - No `<` or `>` (YouTube rejects them).
6. Settings: Education, not made for kids, synthetic content No (Yes only for AI simulation). Ad suitability: "None of the above", except tick "Inappropriate language" for the vulgar video.
7. Copy the MP4 and thumbnail to `lingo/videos/`, commit, push, and send the MP4, the thumbnail and the description to the owner.
8. If the owner says "do not rerender", stop immediately and say if it was too late.

## 8. Upload
- `python lingo/upload_youtube.py <key> lingo/videos/<file>.mp4` reads `meta/<key>.md` and uploads as **private** (`--dry-run` to check, `--public` only with the owner's OK).
- `client_secret.json` and `youtube_token.json` are gitignored. Never print or commit them.
- Ask before publishing anything public. Quota is about 10,000 units a day (an upload costs about 1,600).

## 9. General rules
- Never print, log or commit API keys; secrets come from environment variables.
- Ask before any paid API usage.
- Don't touch unrelated projects or folders.
- Fact-check every card. Use speaker counts with "~" and note in the description that estimates vary.
- Don't commit generated MP4s from `out/`. The deliverable copy goes in `videos/`, and ignored cache sources need `git add -f`.

## Reusing for another channel or niche
Keep the pipeline and swap these:
- the topic category list;
- the source rules (only real, licensed material, credited);
- the character style;
- the thumbnail template (name strip, photo, character, flag, part label, red hook);
- the brand logo.

## Long-form techniques (Malta v3)
Reusable scene techniques for long-form map explainers (`lingo/longform3.mjs`), each with origin, when to use, how to build
and where it appears in Malta v3: `.claude/skills/lingodude-video-method/techniques/`
(The Word Arrives Before the Place, The Consonants Lock In, Two Islands One Clock, The Cut Starts in the Soundtrack,
Read the Ink, The Claim Revises Itself, Footage With Its Own Air). QA: `python3 lingo/longform_qa.py <key> <tag>`.

## Long-form v4: shot-based edit (Malta v4)
`lingo/longform4.mjs` cuts every line into `shots` and refuses shots over 5 s (The Five-Second Rule). New shot types:
`table` (3D Mediterranean Table), `board` (Investigation Board, with The Claim Rewrites Itself on cards), `desk`
(Document Pullback), `plate` (cards on a clean background, never over the map), `words` (Typography Follows the Voice),
and pillarboxed vertical footage. Location beds per sequence (`EP.beds`) and Foley on every event. Techniques:
`.claude/skills/lingodude-video-method/techniques/` (investigation-board, mediterranean-table, document-pullback,
live-action-match-cuts, typography-follows-the-voice, five-second-rule). QA adds a scene-cut check on the MP4.

## Long-form pacing QA (owner, Haiti v2 feedback, 2026-12-08)
- No dead air: silence over ~1.2 s between narration lines is a fault, also after chapter cards. Recording lead 0.35 s,
  tail 0.5 s; short lines get only a short minimum card time; extra card/image time is covered by starting the next
  line early (J-cut).
- Never show the map between two full-screen images (the outgoing image stays until the next has faded in).
- Pictures must not be cut off by the screen edge (pins near the top get clamped; prefer full-screen plates).
- Ending: ~8 s end card with a short spoken sign-off, not 15 s of music.
- Long-forms must run past 8:00 for mid-rolls: add sourced story beats, never padding or slower speech.
- After every render: `python longform_gaps.py <key> --video out/longform_<key>.mp4` (needs `--timeline` output) and
  the `longform-pacing-reviewer` agent (`.claude/agents/longform-pacing-reviewer.md`) to check frames at every image
  boundary and crop.
- (v3 feedback, 2026-12-08) Reading holds win over speed: `readHold` on a beat (2-2.5 s after the opening lines and the
  title question); every card stays at least 1.2 s + 3 words/s. No sentence written twice (map bubble and card).
  Narration levelled by active speech (`vo_level.py`), not per-line loudnorm. Card styles: `plate` with `frame: true, tag`
  (archive frame), `plate` with `quote, by` (quote over a darkened photo), `table` (English | French | Kreyòl, cells
  appear on narration cues). Independent review: `codex exec -s read-only -i sheet_*.jpg` with plan.tsv and an audio
  audit (see `lingo/ideas/longform_haiti/qc/`).

## Long-form v6 rules (owner, Haiti v5 feedback, 2026-12-08)
- **No still over 6-8 s, no map over 16 s in a row.** `longform_gaps.py` flags SHOT (> 7.5 s on one picture) and MAPRUN.
  Fix with in-beat `shots` (`{at: cue, img, cap, tag, frame, until}` or `{at, cam}`), a `punch` zoom on a plate, or
  `bg: {img, cap}` (a dimmed, blurred photo behind word cards, tables and chapter cards so they don't sit on the map).
- **Hook = cold open on the real voices** (2-4 s of each native recording with its footage and a one-line subtitle),
  then the title question with a 1.5 s reading hold, then one proof (a word table with native-speaker words).
- Re-hook every chapter with a question; mid-rolls right after those questions.
- **Review with frames, not samples:** Codex on 4-s contact sheets misses shot changes; always pair it with the
  frame-accurate pacing reviewer (`.claude/agents/longform-pacing-reviewer.md`; from a parent folder, run it as a
  general-purpose Sonnet agent that reads that file).
- Check every image caption against its Commons page (a "griot" photo was the dish; a "market" was the Iron Market).
- **Word pairs (owner, Haiti v7):** narration "In French, X is: [fr:word] [p:0.6] In Creole: Y." plus `readHold: 1.2`;
  versus cards take `bAt: "<cue>"` so the Kreyòl side appears only when it is said. `longform_tts.py` reads `[p:secs]` as a pause.
- **Dated sequences → upward timeline:** card `{ type: "tl" }` with `tl: [{ at, year, label, img, focus: [x%, y%, scale] }]`
  on consecutive beats. One climbing spine; the camera moves up to each event, then pushes into `focus`.
- No small grey source line under the archive tag boxes; credits go in the description and the pinned comment.

## Long-form v7 lessons (Haiti, 2026-12-08)
Full list of errors and fixes: `lingo/ideas/longform_haiti/qc/lessons_haiti.md`. Key rules:
- **Carousel timeline for several events or photos (owner):** whenever a sequence has several dated events or several photos,
  use the timeline card (`type: "tl"`, vertical climbing; build a horizontal variant when the layout suits it) instead of
  separate plates: the camera moves to each item, then pushes into its key detail.
- Kokoro TTS: run with `C:\Users\anass\Desktop\kokoro\venv\Scripts\python.exe longform_tts.py <key> --voice am_fenrir --speed 1.2`.
- After adding a card type, diff `out/<key>_credits.txt` (new `tl`/`bg` images must stay credited).
- Full-screen cards: the outgoing card stays opaque until the incoming one is fully in (no map ghost).
- Mid-rolls: automatic slots off; manual slots right after chapter questions (Studio time format m:ss:ff).
- Preview for Remote Control: 480p (under 30 MB).
