# LingoDude monetisation audit (7 Dec 2026)

Goal: keep LingoDude in the YouTube Partner Program (YPP). This audit checks the channel against the two
policies that demonetise whole channels, Reused content and Generic/Repetitive (formerly "inauthentic") content,
and proposes a format mix.

## 1. What YouTube's rules say now

Sources: YouTube Help "YouTube channel monetization policies" (support.google.com/youtube/answer/1311392), plus
third-party summaries of the 2026 changes (channelterminated.com, outlierkit.com, scalelab.com). The third-party
dates should be checked against the Help page.

- **15 Jul 2025:** "Repetitious content" was renamed "inauthentic content", covering mass-produced or repetitive
  videos. YouTube said this content was already ineligible.
- **May 2026:** The Spam policy was extended to cover automated or synthetic mass production and scraped content.
  Breaking it can mean removals, strikes or termination, not only demonetisation. The AI disclosure setting became
  "AI use".
- **9–16 Jul 2026:** The monetisation policies were split into four parts: Generic or Repetitive Content, Reused
  Content, Unsatisfying or Off-putting Content, and AI Personas Related to Sensitive Topics. Simply reading out
  other people's material now counts as reused.
- **The review covers the whole channel as it stands now, not one video.** Permission from the original creator,
  including a CC licence, does **not** exempt a video from the reused-content rule.

**Reused content is allowed when it adds:**
- "significant original commentary";
- substantive audio and visual changes;
- a storyline with commentary;
- educational value.

**Reused content is not allowed when it is:**
- a compilation of other people's videos;
- copied content with no substantive changes;
- driven mostly by non-verbal reactions with no voice commentary.

**Generic or repetitive content is not allowed when it is:**
- "made with a template";
- low in variation;
- "slideshows, templated storylines, or scrolling text with little narrative value";
- AI content on generic templates with no creator perspective.

**Recurring formats are allowed** (same intro and outro, a series with recurring characters) if each video has a
"distinct storyline, focus, or concept".

**If the channel is demonetised:**
- Appeal within 21 days with a short unlisted video (under 5 min) explaining the process.
- If the appeal fails, reapply after 90 days.
- Keep proof of the work: specs, research notes, raw files. Our git history already does this.

## 2. Audit of our uploads

About 60 videos. Main families:

| Family | Videos (approx.) | How it is built |
|---|---|---|
| "X Languages be like…" story layout | ~30 (Island 1–5, Tonal 1–4, Native 1–3, Isolates 1–2, Dying 1–2, Agglutinative, Extinct/Niche/Hardest/Sounds/Revived, Made-up 1–3, Rules 1–2, Sound-like 1–2) | Intro, then 8–12 × (flag + Wojak + 3 cards + 20–25 s Wikitongues clip), then outro. No narration. |
| "Languages X Speakers Can Almost Understand" | ~9 (English 1–2, Spanish, German, Russian, Turkish, Arabic, French, Finnish/Dutch/Swedish) | Same idea: clips of other people's recordings, with cards. |
| Rankings by counted data | ~6 (accents, cases, sounds, speed, easiest, polite) | Our own counting method; clips illustrate the result. |
| AI simulation (ancient 1–6) | 6 | Piper TTS reads IPA reconstructions. Labelled and disclosed. |
| Original or one-off | Finland long-form, whistle song, similar pairs (Swadesh score), babies, map tour, Teaching English 1–2 | Narration, original analysis or original composition. |

### Risk by family

1. **Story layout and "Can almost understand": HIGH.**
   - About 94% of the runtime is someone else's recording (Dying Part 2: 8 × 25 s of 212 s).
   - What we add (cards, Wojak, photo, flag) is visual only. There is **no voice commentary**.
   - Viewed from outside, that is close to "a compilation of other people's videos" plus "slideshow / scrolling
     text with little narrative value".
   - Nearly 40 videos share one template, and five series have 3–5 parts.
   - A reviewer watching five in a row (the "binge test") would see the same structure with only the languages
     swapped. This is the main risk to the channel.
   - Our `run_story.py` automation is fine as a tool, but the output looks mass-produced.
2. **AI simulation: MEDIUM.** The voice is synthetic and the template repeats over 6 parts. It is not on a sensitive
   topic, it is disclosed, and the reconstructions are scholarly. Do not add more parts soon.
3. **Rankings with a stated method: LOW–MEDIUM.** There is real research (we counted things), but the presentation
   is again cards plus clips with no voice.
4. **Finland long-form, similar pairs, whistle song: LOW.** They are clearly original analysis or composition. This
   is the direction to grow.

**Things that are fine:**
- Wojaks are drawn, not photoreal, so "AI use: No" is correct for them.
- Every recording is credited.
- We keep research notes and specs in git, which helps an appeal.

## 3. Fixes for the formats we already have

1. **Add our own voice to every video.** Use a narrator (the owner's voice, or a cloned owner voice, which needs no
   AI disclosure) for:
   - 5–10 s before each clip: what to listen for (ejectives, tones, a Venetian word);
   - 5–10 s after each clip: what we just heard, and why it matters.
   This turns a compilation into commentary, the main "allowed" case.
2. **Change the clip itself, not only what surrounds it.**
   - Add on-screen transcription and English translation lines (Wikitongues files often include them).
   - Highlight one word with a waveform or IPA, or loop one sound slowly and say what it is.
3. **Keep our content above 50% of the runtime.**
   - Clips stay around 20 s (the owner rule), but each language also gets about 20–25 s of our own analysis.
   - The result is fewer languages per video (6–8) and the same length.
4. **Vary the skeleton.** Story videos should not all run intro → N identical blocks → outro. Rotate a few
   structures:
   - Countdown with a winner;
   - "Guess the language" pause before the reveal;
   - Head-to-head pairs;
   - A map journey that links languages along a route;
   - A question that the video answers.
5. **Cap the series.** At most 3 parts per series. Leave at least 3 other videos between two parts of the same
   series.
6. **Pace uploads.** Fewer, better uploads beat daily template uploads. Never upload two story-layout videos in a
   row.

## 4. Format mix to use from now on (per 7 uploads)

| Share | Format | Why it is safe | Examples |
|---|---|---|---|
| 2 / 7 | **Narrated explainers** (8–12 min long-form or 4–6 min mid-form, maps + documents + narration) | Original script, research, storyline | Finland already done; Malta; "Why Arabs Can't Understand Each Other" redone with narration; "How Latin Split Into 40 Languages" |
| 2 / 7 | **Data rankings with a shown method** (we count, we show the counting) | Original research, not reuse | Ranking polite languages, masculine/feminine words, longest words, most borrowed words |
| 1 / 7 | **Interactive quiz / game** ("Can you guess the language?", "Which is the real word?", score at the end) | Our own game structure; clips are short evidence | Guess-the-language 10 rounds; real vs made-up word |
| 1 / 7 | **Narrated "be like…" story** (the current format plus our voice-over, translated subtitles, varied structure) | Commentary on each clip | Dying Part 3, Island Part 6, only after the fixes |
| 1 / 7 | **Original experiment or creation** | Fully original | Whistle song 2; "I asked 5 AI models to invent a language" (Infinite Language Generator); scoring two languages on Swadesh words live; viewer-request episodes that answer a named comment |

**Shorts:**
- Cut from the narrated and data videos (one fact + one clip + our line), not raw clips.
- Never a run of near-identical Shorts.

## 5. Next steps

1. Pick the narrator voice. This is the owner's call; their own recorded voice is the strongest signal.
2. Add a `narration` step to `run_story.py`:
   - a line before and after each clip;
   - subtitle and translation lines;
   - a check that our content is at least 50% of the runtime.
3. Next uploads, in this order:
   1. a data ranking;
   2. a narrated explainer;
   3. a quiz;
   4. a narrated story.
4. Keep the old videos online. Do not delete or mass-privatise them: YouTube reviews the channel now, and deleting
   hurts appeal evidence. Only reconsider if a YPP notice arrives.
