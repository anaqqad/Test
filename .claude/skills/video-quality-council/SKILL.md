---
name: video-quality-council
description: Video Quality Council - merged multi-agent quality method for ANY channel's video. The main session (the "elephant") writes; fresh read-only "goldfish" reviewers, each checking one dimension in parallel with a 1-10 scorecard; two checkpoints (plan before TTS/render, frames after); a debate-judge for title/thumbnail; a fix loop capped at 2 rounds; cheap models and scripts do the mechanical work. Use when the user asks for the merged review method, the quality council, agents working together for best video quality, judges/reviewers for a video, or which model does what.
---

# Video Quality Council

Built from: Google elephant-goldfish-model (fresh-eyes reviewers), simota/jhostalek "judge" skills (parallel one-dimension reviewers, mixed engines), NeoLabHQ do-and-judge (criteria + max 2 retries), EditDuet (1-10 scorecard), FilmAgent (debate-judge), DataReel (plan gate + video gate), Kubrick (judge real rendered frames).

Copied from the owner's PC (C:\Users\anass\.claude\skills\video-quality-council) by the Restricted Files session, 2026-11-29.
Cloud notes: Codex is not available here, so the fact-checker runs on Sonnet. The PC job queue does not apply in the cloud.
To test the method, run it on the last finished LingoDude video.

## Scorecard (from editduet-scorecard, used by every reviewer)
Score each 1-10 with one line of evidence; pass = every score >= 8.
- Structure: clear hook question, chapters build, every open loop closed, ending pays off the title.
- Relevance: every shot shows what the narration says at that moment; no filler.
- Aesthetics: no empty space, text centred and filling the frame, faces visible, no text over text.
- Pacing: picture changes every 4-6 s, no shot under 3 s, animations finish before cuts.
- Variety: no repeated images, a mix of visual types.
- Sound: music under the narration, SFX matching the action, no breath noises.

## Core rules
1. The elephant writes, goldfish review. Reviewers are fresh Agent subagents (never fork). They get only the files, never the chat or the writer's intentions. Never reuse a reviewer for a second round.
2. Reviewers are read-only. Only the main session edits files.
3. One dimension per reviewer, all spawned in ONE message.
4. Mix engines where possible (Codex for facts, Sonnet for the rest). Otherwise use Sonnet.
5. Scores, not feelings: pass = every score >= 8.
6. Max 2 fix rounds per gate. If still failing, show the user the remaining issues.
7. Check before expensive steps (TTS, renders).
8. Channel rules always win over a reviewer. The user has the final say on topic, title and thumbnail.

## Pipeline
1. Research file: Sonnet subagent.
2. Script and shot plan: main session (Opus).
3. Gate 1, plan council: 3 fresh reviewers in parallel (Facts / Story / Visual plan).
4. Fix rounds (max 2): main session.
5. Title/thumbnail debate: 3 candidates, 3 advocate subagents (one each, <=120 words including its weakest point), 1 fresh judge who sees only A/B/C and picks or merges.
6. TTS / narration: script.
7. Test frames of risky shots plus a fresh frame reviewer.
8. Full render: script.
9. Gate 2, video council: fresh reviewers on the QC contact sheet, chapter-start frames and audio audit (LUFS, silence gaps, blackdetect).
10. Patch, metadata, upload: Sonnet/Haiku subagents.

## Gate 1 reviewers
- Facts: checks script vs research/sources; pass/fail per claim.
- Story: checks script and title; scores Structure and Pacing.
- Visual plan: checks shot list, timings and channel visual rules; scores Relevance, Variety and Aesthetics.

## Gate 2 reviewers
- Frames: checks QC sheet, chapter frames and shot list; scores Aesthetics, Relevance and Variety.
- Sound & timing: checks audio audit, word timings and cue list; scores Sound and Pacing.

## Reviewer brief
> You are a fresh reviewer for the YouTube channel <channel>. You have not seen how this video was made. Read only: <paths>. Your one job: <dimension>. Rules to check against: <rules>. Score each of <dimensions> from 1 to 10 with one line of evidence. Then list problems: location (paragraph / shot id / timestamp) · problem · evidence · fix · severity (blocker / should-fix / nit). Do not edit any file. Report only what a viewer would notice or a fact the sources do not support.

## Merge and log
- Put all findings in one table. A finding from 2+ reviewers goes up one severity. Fix the blockers and should-fixes that hold up, and give one line for each rejected finding.
- Save qc/council_gate1.md and qc/council_gate2.md in the episode folder.
- Tell the user 3 lines: scores, blockers fixed, anything left.
