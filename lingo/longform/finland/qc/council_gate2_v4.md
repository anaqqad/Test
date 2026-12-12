# Gate 2 council: Finland Swedish long-form v4 (2026-11-29, local render)

Render: `out/longform_finland.mp4`, 9:48 (587.6 s), 1080p30. Inputs for the reviewers: `qc/v4/` (contact sheet every 10 s,
chapter frames, hand-held frames, plan.tsv cue list, audio_audit.txt). Two fresh reviewers (Sonnet): Frames; Sound & timing.

## Scores
| Dimension | Score | Evidence |
|---|---|---|
| Aesthetics | 8 | consistent palette, dark lower-left panels, logo on every frame, hand-held document shots look real |
| Relevance | 8 | maps, recordings and documents follow the narration |
| Variety | 6 | ~60% of the runtime is the same map at different zooms |
| Sound | 6 → fixed | -18.0 LUFS / TP -4.5 dBFS; now -14.5 LUFS / TP -1.2 dBFS |
| Pacing | 8 | 162 wpm overall (reference ~170), nothing crammed |

## Findings
| Where | Finding | Reviewers | Severity | Outcome |
|---|---|---|---|---|
| whole file | too quiet for YouTube (-18 LUFS) | Sound | should-fix | **fixed**: +3.6 dB and a limiter on the audio only (video stream copied) -> -14.5 LUFS, TP -1.2 dBFS |
| b16 302 s | grid caption "1809: about 15 in 100" while the voice says 12.9% (1900) | Frames + Sound | should-fix (2 reviewers) | partly rejected: the card is built to animate 15 -> 13 and switch to "1900: ABOUT 13 IN 100" about 1.8 s in. But for those first 1.8 s the voice is already on 1900. **Open (next render)**: start the grid at 13 / "1900", or put the 15 -> 13 step on an 1809 line |
| e0 521.8-524.3 s | 2.5 s dead air at the "What's Left" chapter card (not a mid-roll point) | Sound | should-fix | **open (next render)**: shorten e0 or carry the act-4 music under it |
| end 586-587.6 s | ends on 1.5 s of silence after the CTA, no music tail | Sound | should-fix | **open (next render)**: a 3-5 s music tail and fade (plus end-screen padding if the owner wants one) |
| b0 3:14 | the year chip still reads "1971" (from the Eckerö recording) over the "1809" chapter card | found while checking | should-fix | **open (next render)**: clear the year chip on chapter cards |
| chapter cards | "ghosted / semi-transparent" | Frames | should-fix | rejected: chapter_3m14 shows an opaque card; the contact-sheet tiles caught the fade-in |
| recordings a9, a15, c12, c15 | static for 22-27 s, over the 5 s rule | Frames | should-fix | rejected: the owner's rule is 20-25 s per recording (2026-11-22); the card has live EQ bars and quote lines |
| d1 chart, a3, a8 | static for over 5 s | Frames | should-fix | rejected for d1: the bars already reveal one by one on the narrated years. a3/a8 are 10-11 s map beats with camera moves (nit) |
| a5 74.5 s | faint "Legendary crusade" label | Frames | should-fix | rejected: it is the previous label fading out during the transition |
| e7 | 5.1% vs 15% | Frames | should-fix | rejected: e7 is the then/now wipe, which shows both values ("1809 · 15%", "2024 · 5.1%") |
| chapter cards b0, d0 | 3.6 s for 4 words | Sound | nit | kept: these are the mid-roll points |
| e4, small credits text, closing card | minor | both | nit | logged |

## Delivered
`videos/why_sweden_ruled_finland_but_only_5_percent_swedish_v4.mp4` (192 MB, local only: over GitHub's 100 MB file limit).
