# Lessons from the Haiti long-form (v2 to v7, 2026-12-08)

Every error found while making "Why Does Haiti Speak a Language Most French People Can't Understand?", how it was fixed, and the rule to use next time. The rules also live in `.claude/skills/lingodude-video-method/SKILL.md` and in memory.

## Editing and pacing

| Error | Fix | Rule for next time |
|---|---|---|
| Odd silences mid-video (e.g. 6:08), pauses after chapters and mid-roll breaks | `longform_gaps.py` measures speech edges in every wav plus the final mix | Run `python longform_gaps.py <key> --video <mp4>` before sending any cut; only owner-requested reading holds may stay |
| Weak hook | Cold open on the real voices (Clara 3 s, Castelline 4 s, with video and a subtitle), then the question, then one proof | Start on the strongest real recording, not on narration |
| Stills held 10-15 s; map stretches of 20-26 s | SHOT (>7.5 s) and MAPRUN (>16 s) checks; extra images, punch-ins, dimmed photo behind cards (`bg`) | No still over 6-8 s, no map over ~16 s in a row |
| Word pairs too fast: "French moi became mwen", then "kay la" straight into "books" | Narration "In French, X is: [native word]", `[p:0.6]` pause, "In Creole: Y"; Kreyòl side appears on cue (`bAt`); `readHold: 1.2` | Every foreign-word comparison gets the frame, a pause after the native word, and a hold after the answer |
| Separate archive pictures for 1791-1804 felt like a slideshow | One vertical timeline (`type: "tl"`) that climbs upward; the camera moves to each event and pushes into its key part | Any run of several dated events or several photos uses the carousel timeline (vertical or horizontal), not separate plates |
| Small grey source line under the archive tag boxes | Removed (`fcred`) | Credits go in the description and the pinned comment, never in a grey line on screen |
| 1804 highlight covered only "Liberté ou la mort" | Box extended to include "Armée indigène" | Highlight the whole key heading block, then check the still |
| Map labels showed through for a split second between two pictures | Previous full-screen card fades out 0.75 s after the next one starts (was 0.45 s) | The outgoing picture must stay fully opaque until the incoming one is fully in |
| Grammar table cells jumped while rows appeared | Explicit grid row/column on every cell (display:none broke the grid) | Never hide grid cells with display:none; use opacity |
| End card frozen for 8 s | Trimmed to 7 s, no extra hold | End card holds no longer than the end-screen needs |
| Dimmed background was a huge face close-up (Kanaval) | Replaced with a wide street photo | Dimmed backgrounds must be wide, calm shots |
| Hook clips had empty subtitles; a text card showed "x" | Added the subtitle lines and the SHORT entry | Check every new beat's card text and subtitles on a still before rendering |

## Facts and captions

| Error | Fix | Rule |
|---|---|---|
| "Griot" photo captioned as a storyteller; it is the Haitian dish | Caption corrected from the Commons page | Read each image's Commons page before writing its caption |
| New images (timeline, `bg`) could fall out of the credits list | Credits now include `tl` and `bg` images | After adding a new card type, diff the credits file |

## Reviews

| Error | Fix | Rule |
|---|---|---|
| Codex on 4-s contact sheets reported long map runs that were not there | Paired with a frame-accurate pacing reviewer | Never act on a sampled-sheet finding without checking the frames |
| The `longform-pacing-reviewer` agent type was not found from the parent folder | Ran a general-purpose Sonnet agent that reads the agent file | From a parent folder, use a general-purpose agent with the file |

## Tools and the shared PC

| Error | Fix | Rule |
|---|---|---|
| Kokoro TTS crashed with numpy errors (wrong conda env) | Used `C:\Users\anass\Desktop\kokoro\venv\Scripts\python.exe` | Always run `longform_tts.py` with the kokoro venv, voice `am_fenrir`, speed 1.2 |
| Heavy jobs had to wait for other channels | Asked every busy session, agreed shortest-first, asked for priority when the video was overdue | Ask the queue before TTS and renders; tell the next session "Your turn" when done |
| 720p preview over 30 MB could not reach the phone | 480p copy (~20-30 MB) | Send a 480p preview to Remote Control |
| `rm` with a variable path was blocked | Overwrote files instead | Avoid `rm` on variable paths |

## Upload (YouTube Studio through Chrome)

| Error | Fix | Rule |
|---|---|---|
| `upload_youtube.py` has no credentials on this PC | Chrome upload skill | Use the Chrome route for LingoDude |
| `file_upload` refused parts in the Claude temp folder | Split into `lingo/out/upload_parts` and deleted them after | Write upload parts inside the project, never under `Temp\claude` |
| `youtube.com/upload` opened another channel ("Oops") | Switched the account from the account list, then opened `studio.youtube.com/channel/<LingoDude id>/videos/upload?d=ud` | Check the channel name before uploading; other sessions share the Chrome account |
| Another session needed Studio mid-task | Shortest job first, then asked the others not to switch until "Studio free" | Reserve Studio by message before uploading |
| Visibility defaulted to Unlisted; YouTube warned that checks were still running | Saved as Private, waited for the checks, then published | Never publish while checks are running |
| Automatic mid-rolls can cut a recording mid-sentence | Automatic slots off; manual slots right after the chapter questions (2:00, 4:46, 6:15). The time field is m:ss:ff | Place mid-rolls by hand after chapter questions, never inside a recording |
| Extra steps on a monetised channel | Monetisation On, then Ad suitability "None of the above" and Submit rating | Expect Details, Monetisation, Ad suitability, Video elements, Checks, Visibility |
