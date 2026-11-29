# Long-form script: Why Did Sweden Rule Finland for Over 550 Years but Leave Only About 5% Swedish Speakers?

Target length: about 11 minutes (8–12 min format, with room for mid-rolls at the act breaks).
Format: map explainer in the blueprint 04 style (`lingo/blueprints/long-form-thelanguagemap.md`), person icons on the map, cards and real recordings.

Status: BUILT (2026-11-29). Every [CHECK] was resolved; sources in `sources.md`. The on-screen text is in `lingo/longform/finland/episode.mjs` (render: `node lingo/longform_finland.mjs`).

## Sources and recordings
- Åland Swedish, 1971: Society of Swedish Literature in Finland (SLS 2269 1971:30), CC BY 4.0, already used in the Swedish video (new segment needed).
- Närpes Swedish, 1982: SLS 2269 1982:68, CC BY 4.0, already used in the Swedish video (new segment needed).
- Finnish speech for contrast: CC clips to be selected (check licence and speaker per recording).
- Maps: our own, drawn from public-domain or CC data (to build).

## Acts

### Act 0: Hook (0:00–0:55)
- Map of the Baltic, Sweden and Finland, with Finnish and Swedish icons walking on Finland.
- Narration: "For about 600 years, Finland was ruled from Stockholm. Yet today, almost nobody in Finland speaks Swedish. Here is how that happened."
- [RESOLVED] Written evidence of Swedish rule starts in the mid-1200s; rule ended 17 September 1809 (Treaty of Hamina): about 560 years. "600" only counts the doubtful 1150s crusade, so the title says "Over 550 Years".

### Act 1: How Swedish came to Finland (0:55–3:00)
- Swedish colonisation of Finland during the Northern Crusades, 12th to 14th centuries, focused on the coast and the archipelago. [VERIFIED: Finland Swedish article]
- From the 16th century Swedish was the language of government, courts and higher education. [VERIFIED: Finland Swedish article]
- Recording: Åland Swedish 1971 (new segment), with the card: "This is Swedish as it still sounds on the Åland islands."
- Map: the coastline and archipelago lit up in blue; Finnish inland in green.

### Act 2: The rule changes (3:00–5:30)
- 1809: Finland passed to the Russian Empire after the Finnish War (1808–1809). [VERIFIED: Grand Duchy of Finland article]
- The Grand Duchy of Finland (1809–1917) kept Swedish as the administrative language for a long time.
- [RESOLVED] Kalevala 1835; Snellman’s Saima 1844; Language Decree 30 July 1863 (Finnish equal in status with Swedish), 1865 extension, 1902 decree; Helsinki mostly Finnish-speaking by 1900. Exact year of the first Finnish-language secondary school not used (sources differ).
- Map: the border moves east; a timeline card for each date.

### Act 3: Where Swedish survived (5:30–8:00)
- Today Swedish is spoken in coastal regions (Ostrobothnia, Nyland, Åland) and along the archipelago. [VERIFIED: Finland Swedish article lists four regions]
- Finnish is the first language of 84.1% of the population (2024). [VERIFIED: Languages of Finland article]
- Recording: Närpes Swedish 1982 (new segment), card: "Närpes, on the Ostrobothnian coast, keeps some archaic words."
- Map: person icons on the coast, one per region; the island of Åland with its own icon.

### Act 4: The number (8:00–9:30)
- [RESOLVED] Statistics Finland: 287,933 Swedish speakers, 5.2% (2021); 5.1% in 2024 (Languages of Finland, citing Statistics Finland). "About 5%" is correct.
- Card: 5.1% (2024), with the history 1700s ~20%, 1809 15%, 1900 12.9%, 1950 8.6%, 1990 5.9%.
- Explain the difference between "first language" and "second language": Swedish is also taught in all Finnish schools.

### Act 5: What's left (9:30–11:00)
- [RESOLVED] Constitution Section 17(1): "The national languages of Finland are Finnish and Swedish."
- The question at the end: is 5% a small number, or a long survival after 600 years of rule?
- Map: all regions lit together, then fading back to the coast.

## Mid-roll points
- After Act 1 (around 3:00)
- After Act 3 (around 8:00)

## Production notes
- Narrator: Kokoro am_fenrir, the AI voice of the final Malta videos (owner, 2026-11-29: the cards-only cut had no voice). Lines are the `SAY` map in `episode.mjs`; `python3.11 longform_tts.py finland --voice am_fenrir --speed 1.2`. v2 (owner: "too slow, he's just reading cards"): story-told narration in the reference style (assumption overturned, planted mystery paid off with Snellman, punch lines, first person at the surprises), cards show keywords only, ~174 wpm including breath gaps (reference 178), beats timed by the voice; 9:19. Tick YouTube's altered/synthetic box.
- Real recordings only; credit every recording in the description.
- Photos: our own drawn maps; any photo needs a free licence.
- Thumbnail: red hook, PART label not needed (one-off), Swedish speech from the Åland recording.
