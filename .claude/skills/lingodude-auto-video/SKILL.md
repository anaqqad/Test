---
name: lingodude-auto-video
description: LingoDude Auto Video - make a ~3.5-min LingoDude story video ("X Languages be like… (Part N)", e.g. Island Languages) from real Wikimedia Commons recordings, with Claude doing only the judgment (languages, Commons files, clip starts, cards, photos, Wojak prompts, hook) in one spec file and lingo/tools/run_story.py doing every mechanical step with checks (series duplicates, downloads, Whisper language ID, silence, clip cutting, credits, photos, videos.mjs entry, voice pitch, Wojaks via Codex, stills, render with loudness/silence QC, thumbnail, metadata, delivery), a log and "STOP step N" resume. Learned 2026-12-04 on Island Languages Part 4. Use when the user asks for a new LingoDude video or "Part N" with the automation, "run the story steps", to resume from a STOP line, or to save Claude usage on LingoDude.
---

# LingoDude Auto Video (spec in, video out)

Code: `C:\Users\anass\Desktop\LingoDude\LingoDude-finland\lingo` (repo anaqqad/Test). Run Python with `-X utf8`.
The channel rules (real recordings only, credits, Wojak gender = voice, red hook, ~25 s clips, Private first) come
from the `lingodude-video-method` skill; this skill is the cheap, automated way to apply them.

## Division of work
| Who | Does |
|---|---|
| Claude | pick the topic/languages, find Commons files, choose clip starts, write 3 fact-checked cards per language, pick photos, Wojak prompts from the speaker frames, thumbnail hook, description hook |
| `tools/run_story.py` | everything mechanical, steps 1-13, with checks |
| Claude at the end | look at the 4 contact sheets, send video + thumbnail + metadata, upload (Private) only on request |

## Steps
1. **Find recordings** (cheap subagent or a few API calls): Commons search `intitle:WIKITONGUES "speaking <Lang>"`
   (scratch helpers in earlier sessions; the API answers 429 when hit fast: wait). Need ~8 languages, never one already
   in the same series (step 1 checks this). For 2-3 hard ones, look at the file page description: it often gives the
   speaker's name, place and facts (e.g. "one of the language's two remaining speakers").
2. **Write the spec** `lingo/specs/<key>.json`: copy `specs/islands4.json` (full worked example). Per item:
   `name, source` (exact Commons file title), `src_key, start, voice (m|f), flag, speakers, photo_file, photo_key,
   place, cards[3], wojak, wojak_prompt`; optional `chapter_speakers`, `allow_en` (English-based creoles), `artist`.
   Top level: `key, series, title, part, accent, file_stem, src_dir, photo_credits, thumb{name, flag, hook[2],
   photo_file, photo_key, credit_place, wojak_from}, meta{hook, question, playlist_line, playlist, note, hashtags, tags[]}`.
   First guess `start` (e.g. 30) and `voice`; steps 2-3 tell you where to move them.
3. **Run** `python -X utf8 tools/run_story.py <key> --to 8` (no render). Light steps; Whisper is CPU only.
4. **On `STOP step N: <reason>`** (also in `out/<key>_run.log`): fix only that, rerun `--from N`.
   | STOP | Fix |
   |---|---|
   | 1 already used in this series | pick another language |
   | 1 only X GB free | free your own files / ask the user; never delete other sessions' files |
   | 2 Commons file not found | copy the exact title from the file page (accents, "WIKITONGUES- " prefix) |
   | 2 start + 25 s past the end | earlier start |
   | 3 sounds English / silence inside | move `start`; for Tok Pisin/Bislama/creoles listen, then `allow_en: true` |
   | 5 photo has no artist/licence | another photo (every photo must be credited) |
   | 6 audio file missing | the clip name comes from the item `name` (`fetch_audio.slug`): keep names consistent |
   | 7 MISMATCH pitch vs voice | look at `out/<key>_speakers.jpg`; fix `voice` or `start`, `--from 4` |
   | 8 Codex usage limit | make the listed Wojaks in ChatGPT web through Chrome (see below), `--from 8` |
   | 10 loudness / silence / skipped item | fix the clip (`start`) and `--from 4`; skipped = name mismatch |
5. **Check the sheets** after step 9: `out/<key>_speakers.jpg` (who speaks), `_wojaks.jpg` (same gender/look),
   `_photos.jpg` (landscapes, not maps), `_stills.jpg` (text fits, flags, Part label). Fix the spec, rerun from the step.
6. **Render** (heavy): run `ListAgents`, follow `pc-job-queue` if another session is busy, then
   `python -X utf8 tools/run_story.py <key> --from 10`. Step 10 checks clip count, -17 LUFS, silences, makes
   `out/<key>_qc.jpg` and deletes the clip cache; 11 thumbnail, 12 metadata (`meta/<key>.md` + copy-paste txt), 13 moves
   the MP4 to `videos/` and prints the exact `git add` lines.
7. **Commit** only your files: other sessions may have uncommitted lines in `videos.mjs`, `render.mjs` or
   `thumb_photo.mjs` (`git diff` first; if so, commit the rest and tell the user). Never commit MP4s.
8. **Deliver**: send the thumbnail (and MP4 if under 30 MB to phone) + copyable title/description/tags. Upload with the
   `youtube-chrome-upload` skill **as Private** unless the owner says Public; Studio may default to Unlisted, so check.

## Wojaks when Codex hits its limit
ChatGPT web in Chrome (signed in as the owner): new chat, **clear the prompt box first** (a restored draft from another
session got sent once), prompt "Create an image: Classic Wojak meme line-art style character, head and shoulders
portrait, clean black outlines with flat colours, plain white background, no text, nothing in the hands. <prompt>.
Square image."; follow-ups "Same style, new character (new separate image): …". Type into the **visible** composer (there
are two contenteditables). Save each image (fetch the blob, `<a download>`) and move it to `lingo/incoming/wojaks/<id>.png`;
step 8 cuts the white background. Close your tabs and tell the other sessions "Chrome free".

## Lessons built into the runner (2026-12-04)
- The item `name` decides the clip filename; a name change after step 4 (Natqgu → Natügu) made the render skip it.
- `analyze_audio.py` only works after the videos.mjs entry exists (step 6 before 7).
- Pitch lies between ~150 and 215 Hz (Batak Toba male 211 Hz, Lemerig male 195 Hz): trust the speaker frames.
- Whisper has no model for most small languages: garbage text is normal; English text for a creole is a translation.
- Check free disk before rendering: C: went from 21 GB to 0 in an hour (Ollama + a 36 GB pagefile).
- Files are written with LF so `git diff` stays clean.

## Known gaps
- Finding the recordings and writing true cards is still Claude's work (most of the usage).
- No automatic check that a photo shows the right place or that card facts are right: verify sources.
- Upload is not automated (no YouTube API token on this PC): use `youtube-chrome-upload`.
