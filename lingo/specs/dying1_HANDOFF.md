# Handoff: "Dying Languages be like… (Part 1)" (spec ready, nothing built yet) — 2026-12-06

Owner asked for a video like "The Last Recordings of Dying Languages" (youtube.com/watch?v=sPvCXJ6QBPI, Language Wojack),
with different languages. The cloud session could not read that video (YouTube blocks the cloud IP), so first run on the PC:
  yt-dlp --skip-download --print "%(description)s" --print "%(chapters)s" "https://www.youtube.com/watch?v=sPvCXJ6QBPI"
and swap out any language in the lineup that also appears there.

Spec: `lingo/specs/dying1.json` (series "extinct", so step 1 checks against Nearly Extinct Parts 1-2). Build with the
`lingodude-auto-video` skill: `python -X utf8 tools/run_story.py dying1 --to 8`, then check the sheets, then `--from 10`.

## Lineup (all 8 recordings: Wikitongues on Commons, CC BY-SA 4.0; none used before on the channel)
| # | Language | File | Voice | Note |
|---|---|---|---|---|
| 1 | Wyandot | WIKITONGUES- Richard speaking Waⁿdat.webm (288 s) | m | last native speaker died 1972; revival classes in Oklahoma |
| 2 | Paipai | WIKITONGUES- Armandina speaking Paipai.webm (423 s) | f | ~231 speakers; Commons says "recorded in Oaxaca" (odd, keep off screen) |
| 3 | Chukchi | WIKITONGUES- Evgenii speaking Chukchi.webm (104 s) | m | 2,607 speakers (2020 census) |
| 4 | Ishir (Chamacoco) | WIKITONGUES- Andrés speaking Yshyr.webm (340 s) | m | ~1,500-2,000 (Commons description) |
| 5 | Jek (Kryts) | WIKITONGUES- Tarkhan speaking Jek.webm (47 s only: start ~8 s) | m | Kryts ~6,000 in 1975; UNESCO severely endangered |
| 6 | Lo-Toga | WIKITONGUES- Kami speaking Lo-Toga.webm (123 s) | m | ~580 speakers |
| 7 | Crimean Tatar | WIKITONGUES- Neceadin speaking Crimean Tatar.webm (157 s) | m | UNESCO severely endangered; deported 1944 |
| 8 | Transylvanian Saxon | WIKITONGUES- Thomas speaking Transylvanian Saxon.webm (148 s) | m | 11,400 left in Transylvania (2011) |
Voices for Richard, Evgenii, Tarkhan, Neceadin and Thomas come from the names only: confirm with step 7 / the speaker sheet.
Clip starts are first guesses: steps 2-3 tell you where to move them.

## Every card is from Wikipedia (articles: Wyandot language, Paipai language, Chukchi language, Ishir language,
## Kryts language, Lo-Toga language, Crimean Tatar language, Transylvanian Saxon dialect). Supporting quotes:
- Wyandot: "died out as a spoken language with the death of the last native speaker in 1972"; "the only one with a phonemic voicing distinction" (d vs t among Iroquoian); classes "in the Wyandotte Public Schools grades K-4".
- Paipai: "dwindled to around 231 people ... most speakers are over the age of 50"; "some observers have suggested that Paipai and Yavapai are mutually intelligible ... others ... not" (card is hedged); "reduced to Ensenada".
- Chukchi: "2,607 of the 16,200 Chukchi people speak Chukchi"; script "invented by a man named Tenevil" ("Chukchi herdsman Tenevil"); Chukchi and Koryaks "refer to themselves ... the real people".
- Ishir: "the language is tenseless"; "Ishir(o) ahwoso ... the words, the language of the Chamacoco people"; "generally speak Spanish or Guarani as second and third languages".
- Kryts/Jek: "6,000 people in 1975"; dialects "Kryts, Jek, Khaput, Yergyudzh, and Alyk ... only partial mutual intelligibility"; "severely endangered" (UNESCO).
- Lo-Toga: "spoken by about 580 people on the islands of Lo and Toga"; "18 such pairs of verbs"; "three numbers (singular, dual, plural)".
- Crimean Tatar: UNESCO "severely endangered"; "deported in 1944 ... mostly the older generations"; Arabic, Latin (1928), Cyrillic (1938).
- Transylvanian Saxon: "only 11,400 Transylvanian Saxons still lived in Transylvania" (2011); "very close to Luxembourgish"; "native dialect of the former President of Romania, Klaus Iohannis".

## Still to do (step 5 needs these): photos
Only Crimean Tatar has one: "Baydar Valley, Crimea.jpg" (Vyacheslav Argenberg, CC BY 4.0). Pick landscape photos
(CC BY / BY-SA / CC0 / PD, no NC, >=1600 px wide, not maps) for: Wyandotte Oklahoma, Baja California (Valle de Guadalupe /
Santa Catarina), Chukotka tundra, Paraguayan Chaco (Alto Paraguay), Quba District Azerbaijan, Torres Islands Vanuatu,
Transylvania (Viscri / Biertan), and the thumbnail photo (spec `thumb.photo_file`). Commons rate-limited the cloud IP.

## Title
Working title "Dying Languages be like… (Part 1)". Thumbnail hook ["Last", "Speakers?!"] (red, channel rule). Owner may want another title.
