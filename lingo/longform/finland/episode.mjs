// Long-form episode (Blueprint 04, cards + narration): "Why Did Sweden Rule Finland for Over 550 Years but
// Leave Only About 5% Swedish Speakers?"   Render: node longform_finland.mjs [--still 10,200] [--thumb]
// One beat = one card (or one recording). Map state (cam, fill, icons, year, kicker) persists until a beat changes it.
// Every fact on a card is sourced in ideas/longform_finland_swedish/sources.md. *word* = highlighted.
// Recordings: incoming/longform_finland/ (Wikimedia Commons; licences in meta.json there).

const C = { kingdom: "#d9a441", sv: "#2f6fd0", fi: "#3f9a6a", ru: "#c0463c", grey: "#b9b2a3", indep: "#e8eef7" };
const BALTIC = { c: [22.5, 61.8], h: 13.5 };
const FINLAND = { c: [25.2, 64.2], h: 10.5 };
const COAST = { c: [23.0, 62.0], h: 6.6 };
const SOUTH = { c: [23.4, 61.3], h: 5.2 };
const WEST = { c: [21.8, 62.9], h: 3.6 };
const ALAND = { c: [20.1, 60.2], h: 1.5 };
const NYLAND = { c: [24.6, 60.25], h: 1.9 };
const TURKU = { c: [22.3, 60.45], h: 2.4 };
const STHLM = { c: [19.6, 60.0], h: 6.5 };
const GULF = { c: [21.3, 63.2], h: 4.2 };
const PORVOO = { c: [25.4, 60.4], h: 1.6 };
const OSTRO = { c: [21.9, 62.85], h: 2.6 };

const SVCOAST = { ostro: C.sv, nyland: C.sv, aboland: C.sv, aland: C.sv };
const ICONS_TODAY = [
  { at: [21.75, 63.15], n: 4, color: C.sv }, { at: [24.7, 60.3], n: 4, color: C.sv }, { at: [22.0, 60.2], n: 2, color: C.sv }, { at: [19.95, 60.2], n: 2, color: C.sv },
  { at: [25.5, 62.2], n: 6, color: C.fi }, { at: [26.5, 64.6], n: 4, color: C.fi }, { at: [23.8, 61.6], n: 4, color: C.fi }, { at: [27.5, 61.2], n: 3, color: C.fi }, { at: [25.6, 67.0], n: 3, color: C.fi },
];
const ICONS_WIPE = ICONS_TODAY.map((g) => (g.color === C.sv ? g : { ...g, thenN: Math.ceil(g.n / 3) }));
const ICONS_OLD = [
  { at: [21.75, 63.15], n: 3, color: C.sv }, { at: [24.4, 60.25], n: 3, color: C.sv }, { at: [22.0, 60.25], n: 3, color: C.sv }, { at: [19.95, 60.2], n: 2, color: C.sv },
  { at: [25.5, 62.2], n: 6, color: C.fi }, { at: [26.5, 64.6], n: 3, color: C.fi }, { at: [23.8, 61.6], n: 4, color: C.fi }, { at: [27.5, 61.2], n: 3, color: C.fi },
];

// Narration v2 (owner, 2026-11-29: "too slow, he's just reading cards"): story-told in the reference style (blueprint 04 §2.1):
// pattern + the viewer's assumption overturned, a planted mystery paid off in act 2, punch lines, first person at the
// surprises, about 178 wpm with short breath gaps. Cards show only the keyword or number (SHORT), never the sentence.
// Kokoro am_fenrir (the voice of the final Malta videos), speed 1.1. Facts only from sources.md.
const SAY = {
  b15p: "By nineteen hundred, the capital was mostly Finnish-speaking.",
  h1: "Sweden ruled Finland for more than five hundred and fifty years.",
  h2: "For most of that time, Swedish was the language of the courts, the government and the universities.",
  h3: "And yet today, only about five percent of Finland speaks Swedish as a first language.",
  h4: "Line up a hundred people in Finland, and about five of them grew up speaking Swedish.",
  h5: "I'd always assumed the Swedes left in eighteen-oh-nine and took their language with them. But that's not really what happened.",
  h6: "Even under Swedish rule, most people in Finland spoke Finnish. Swedish lived on the coast and on the islands. And it still does.",
  h6m: "And the people who fought hardest to replace Swedish with Finnish? Many of them spoke Swedish at home.",
  h7: "So how did five centuries of Swedish rule end up as five percent?",
  a0: "Let's start at the beginning.",
  a1: "The traditional story starts with a Swedish crusade to south-west Finland in the eleven-fifties.",
  a2: "The problem is, historians think it most likely never happened.",
  a3: "The written evidence of Swedish rule only starts in the middle of the twelve-hundreds. Erik's Chronicle describes a second crusade around twelve fifty, and a third in twelve ninety-three.",
  a4: "Then in thirteen twenty-three, the Treaty of Nöteborg drew the first border between Sweden and Novgorod.",
  a4d: "Sweden's eastern border, on paper, for the first time.",
  a5: "Swedish settlers came by sea, thousands of them. And they didn't spread across the country. They stayed on the archipelago and parts of the coast.",
  a6: "In those coastal strips, Finnish speakers became the minority.",
  a7: "But away from the sea, people kept speaking Finnish.",
  a8: "And Finnish isn't some cousin of Swedish. It's Uralic, related to Estonian and Karelian, and very distantly to Hungarian. Swedish is Germanic, like English. Here's how different it sounds. This is Jenni.",
  a10: "From the fifteen-hundreds, Swedish ran the courts, the administration and higher education. But most people inland still spoke Finnish every day. The language of power and the language of home were never the same.",
  a11: "Finnish soaked up about eleven hundred Swedish loanwords, many of them Latin or Greek to begin with. Words crossed over. People mostly didn't.",
  a12: "But the state still needed ordinary people to understand it. Sweden's new law code of seventeen thirty-four was translated into Finnish.",
  a13: "In the seventeen-hundreds, almost one in five people spoke Swedish. And that's without counting Karelia, in the east.",
  a14: "To hear Swedish from the islands, go to Åland, between Sweden and Finland. Its dialects sound close to the Swedish just across the water. This is Gustav, born in eighteen ninety-six and recorded in nineteen seventy-one, talking about day wages.",
  b0: "Then came eighteen-oh-nine.",
  b1: "Russia had already taken Finland's south-east, in seventeen twenty-one and seventeen forty-three. Then in eighteen-oh-eight, Russia and Sweden went to war again. Sweden lost.",
  b2: "On the seventeenth of September, eighteen-oh-nine, Sweden signed Finland over to the Russian Empire.",
  b3: "Finland became a Grand Duchy, autonomous, with the Russian tsar as its ruler.",
  b4: "This is where I expected Russia to push Swedish out. It didn't. Swedish stayed the only language of the administration.",
  b5: "About fifteen percent of the population spoke it.",
  b6: "On the eighth of April, eighteen-twelve, the capital moved from Turku to Helsinki, closer to Saint Petersburg and further from Swedish influence.",
  b7: "The funny part? Helsinki itself was a mostly Swedish-speaking town, called Helsingfors. And it stayed that way until late in the eighteen-hundreds.",
  b8p: "The real change came from inside, from people like Elias Lönnrot.",
  b8: "In eighteen thirty-five, he published the Kalevala, an epic built from Finnish folk poetry.",
  b9: "In eighteen forty-four, Johan Vilhelm Snellman launched a newspaper called Saima.",
  b10: "His argument: Finnish, not Swedish, should be the language of schools and government.",
  b11: "And here's the twist I mentioned. Snellman's own mother tongue was Swedish. So was that of many early Finnish-language activists. Swedish speakers helped put Finnish in charge.",
  b12: "In eighteen sixty-three, a decree of Tsar Alexander the Second raised Finnish to equal status with Swedish. Snellman helped bring it about, and it set a deadline for Finnish to become a language of the administration.",
  b13: "From eighteen sixty-five, state offices had to answer people in Finnish when asked. More and more secondary schools switched to Finnish.",
  b14: "More and more secondary schools switched to Finnish.",
  b15: "Finnish-speaking workers and students poured into Helsinki.",
  b16: "Swedish speakers were down to twelve point nine percent, out of two point six million people.",
  b17: "In nineteen-oh-two, a second decree made Finnish an official language of the administration.",
  b18: "And in nineteen seventeen, Finland became independent.",
  c0: "So where did Swedish survive?",
  c1: "Pretty much where it started. On the coast, in four areas.",
  c2: "Ostrobothnia, on the west coast. Nyland, the south coast around Helsinki. Åboland, the archipelago off Turku. And Åland, out in the Baltic. Everywhere else, Finnish is the everyday language.",
  c3: "Nyland, the south coast around Helsinki.",
  c4: "Åboland, the archipelago off Turku.",
  c5: "And Åland, out in the Baltic.",
  c6: "Everywhere else, Finnish is the everyday language.",
  c7: "Åland nearly left altogether. In nineteen nineteen, ninety-six point four percent of its voters signed a petition to join Sweden.",
  c8: "Finland kept it. But in nineteen twenty-one, the League of Nations confirmed Åland's autonomy.",
  c9: "Today, Swedish is its only official language. Eighty-five point two percent speak it first, the highest share anywhere in Finland.",
  c10: "On the mainland, Närpes in Ostrobothnia was the last Swedish-only municipality, until twenty sixteen.",
  c11: "Its dialect is known for being hard to follow, even for other Swedish speakers. This is Edvin, born in Nämpnäs in nineteen thirty-seven, remembering the years when Finnish buyers came for the herring.",
  c13: "And in Helsinki, about five and a half percent are native Swedish speakers.",
  c14: "Many of them are bilingual. You can see it on the street signs. Here's a young woman from Helsinki, recorded in two thousand six, on children who never stop asking why.",
  c16: "If you know Swedish from Sweden, you might notice something. Most Finland Swedish has no tonal word accent. The one exception is around Snappertuna, on the south coast.",
  d0: "Now, about that five percent.",
  d1: "The share kept falling. Almost twenty percent in the seventeen-hundreds. Fifteen in eighteen-oh-nine. Twelve point nine in nineteen hundred. Eight point six in nineteen fifty, out of four million people. Five point nine in nineteen ninety, out of five million. And five point one today.",
  d2: "But that's the share. Count the people instead.",
  d3: "But that's the share. Count the people instead. In nineteen eighty, about three hundred thousand. In twenty twenty-one, about two hundred and eighty-eight thousand. For forty years, the number barely moved.",
  d4: "The Swedish speakers barely shrank. The Finnish speakers just grew much faster. Today Finnish is the first language of about eighty-four percent.",
  d5: "Emigration hit them harder, too. Of the many Finns who moved to Sweden in the second half of the nineteen-hundreds, an estimated thirty to fifty percent spoke Swedish.",
  d6: "And Finland registers only one language per person. Finnish or Swedish. Never both.",
  d7: "In bilingual families, about seventy percent register their kids as Swedish speakers. That's a two thousand seven estimate.",
  d8: "But a first language isn't the whole story.",
  d9: "But a first language isn't the whole story. Every Finnish school teaches Swedish as a compulsory subject, by sixth grade at the latest.",
  d10: "In twenty twelve, forty-four percent of other Finns could hold a conversation in it.",
  e0: "So what's left?",
  e1: "Quite a lot, actually. The constitution says it plainly: the national languages of Finland are Finnish and Swedish. Authorities have to serve both, on an equal basis.",
  e2: "Authorities have to serve both, on an equal basis.",
  e3: "Thirty-three of three hundred and eight municipalities are officially bilingual. That happens when Swedish speakers make up eight percent, or three thousand people.",
  e4: "There's Swedish public broadcasting, Svenska Yle, and Hufvudstadsbladet, the only national Swedish-language daily.",
  e5: "Even the national anthem, Vårt land, was written in Swedish, by Runeberg.",
  e6: "And the Moomins? Tove Jansson wrote them in Swedish.",
  e7: "So: fifteen percent in eighteen-oh-nine. Five point one today. The Swedish speakers are still there. There are just far more Finnish speakers around them.",
  e8: "Swedish was the language of the rulers. But at home, most of Finland always spoke Finnish.",
  e9: "When the rulers left, the Swedish speakers on the coast stayed. That's what surprised me most. Swedish never really spread. It just stayed where it landed.",
  e10: "So, is five percent a small number, or a survival of more than seven centuries? Tell me in the comments.",
};
// What the text cards show (keywords only, never the spoken sentence). *word* = red.
const SHORT = {
  h1: "*550+ years* of Swedish rule", h2: "Swedish: *courts*, *government*, *universities*",
  h5: "Did Swedish just *leave in 1809*?", h6: "Finnish *inland*. Swedish on the *coast*.",
  a1: "A crusade in the *1150s*?", a2: "*Most likely never happened*", a3: "Written evidence: *mid-1200s*",
  a4: "*1323*: Treaty of Nöteborg", a5: "Settlers came *by sea*", a6: "On the coast: Finnish a *minority*",
  a7: "Inland: *Finnish*", a8: "Finnish: *Uralic*. Swedish: *Germanic*.", a10: "*1500s*: Swedish runs the state",
  a11: "*~1,100* Swedish loanwords", a12: "*1734* law code: also in *Finnish*", a14: "*Åland*",
  b1: "*1808–09*: the Finnish War", b2: "Treaty of Hamina: *to Russia*", b3: "*Grand Duchy* of Finland",
  b4: "Swedish *stays*", b6: "*1812*: capital to *Helsinki*", b7: "Helsinki = *Helsingfors*",
  b8: "*1835*: the *Kalevala*", b9: "*1844*: Snellman’s *Saima*", b10: "*Finnish* in schools and government",
  b11: "His mother tongue: *Swedish*", b13: "*1865*: service *in Finnish*", b14: "*Finnish* secondary schools",
  b15: "*1900*: Helsinki mostly *Finnish*", b17: "*1902*: Finnish *official*", b18: "*1917*: *independence*",
  c1: "*Four* coastal areas", c2: "*Four* coastal areas", c3: "*Nyland* (Uusimaa)", c4: "*Åboland*", c5: "*Åland* · areas approximate",
  c6: "Elsewhere: *Finnish*", c8: "*1921*: League of Nations: *autonomy*", c9: "Swedish *only* · *85%* first language",
  c10: "*Närpes*: Swedish-only until *2016*", c11: "Hard even for *other Swedes*", c14: "*Bilingual* Helsinki",
  c16: "*No tonal* word accent", d2: "Count *people*, not percent", d4: "*Barely shrank*",
  d5: "Emigrants to Sweden: *30–50%* Swedish speakers", d6: "*One* language per person", d7: "*~70%* register as Swedish",
  d8: "First language ≠ *speaking*", d9: "Swedish: *compulsory* in school", e2: "*Equal* service",
  e3: "*33* of *308* bilingual", e4: "*Svenska Yle* · *Hufvudstadsbladet*", e5: "*Vårt land*: written in *Swedish*",
  e6: "The Moomins: written in *Swedish*", e8: "Rulers: *Swedish*. Homes: *Finnish*.", e9: "The coast *never left*",
};
const withSay = (beats) => beats.map((b) => {
  const o = SAY[b.id] ? { ...b, say: SAY[b.id] } : { ...b };
  if (SHORT[b.id] && o.card && !o.card.type) o.card = { ...o.card, text: SHORT[b.id] };
  return o;
});

export default {
  key: "finland",
  title: "Why Did Sweden Rule Finland for Over 550 Years but Leave Only About 5% Swedish Speakers?",
  cardTitle: ["Sweden ruled Finland", "for over 550 years.", "Why do only about 5%", "speak Swedish?"],
  colors: C,
  regions: { sweden: { id: "752" }, finland: { id: "246" }, aland: { id: "248" }, russia: { id: "643" }, estonia: { id: "233" }, norway: { id: "578" } },
  // Approximate Swedish-speaking coastal areas (hand-drawn after the bilingual-municipality map, clipped to Finland's land).
  areas: {
    ostro: [[20.9, 62.15], [21.75, 62.15], [21.85, 62.55], [22.0, 62.85], [22.35, 63.1], [22.95, 63.45], [23.35, 63.75], [23.5, 63.95], [22.9, 64.05], [22.2, 63.75], [21.3, 63.35], [20.9, 62.9]],
    nyland: [[22.85, 59.7], [24.0, 59.85], [25.3, 60.0], [26.7, 60.2], [26.7, 60.5], [25.6, 60.48], [24.6, 60.38], [23.6, 60.3], [22.95, 60.2]],
    aboland: [[21.0, 59.7], [22.9, 59.7], [23.0, 60.1], [22.6, 60.3], [22.35, 60.38], [22.1, 60.5], [21.5, 60.6], [21.0, 60.4]],
  },
  places: {
    stockholm: [18.07, 59.33], turku: [22.27, 60.45], helsinki: [24.94, 60.17], stpete: [30.32, 59.94], mariehamn: [19.94, 60.1],
    eckero: [19.6, 60.21], narpes: [21.33, 62.47], vaasa: [21.62, 63.1], hamina: [27.2, 60.57], noteborg: [31.04, 59.95],
    oulu: [25.47, 65.01], tampere: [23.76, 61.5], kuopio: [27.68, 62.89], porvoo: [25.66, 60.39],
  },
  thumb: { name: "Finland Swedish", flag: "fi", wojak: "wojaks/sv_ala.png", tag: "SWEDISH RULE: 1200s–1809", hook: ["Only", "5%?!"], bubble: "Hej!" },
  // hook options (owner 2026-11-30: "better hook"): node longform_finland.mjs --thumb --alts -> out/brand/thumbL_finland_<k>.png
  thumbAlt: {
    a: { tag: "RULED BY SWEDEN 550+ YEARS", hook: ["Why Not", "Swedish?!"], pill: "5%" },
    b: { hook: ["550 Years", "Wasted?!"], tag: "ONLY 5% STILL SPEAK SWEDISH" },
    c: { tag: "SWEDEN RULED FOR 550+ YEARS", hook: ["So Why", "Finnish?!"], pill: "5%" },
  },
  music: { // Kevin MacLeod (incompetech.com), CC BY 3.0, via Wikimedia Commons; one quiet bed per act, silent under recordings
    dir: "incoming/malta3/score",
    acts: { 0: "Long Note Two (ISRC USUAN1100420).mp3", 1: "Teller of the Tales (ISRC USUAN1400020).mp3", 2: "Echoes of Time (ISRC USUAN1300029).mp3",
      3: "Ossuary 6 - Air (ISRC USUAN1500048).mp3", 4: "Mesmerize (ISRC USUAN1500005).mp3", 5: "Long Note Two (ISRC USUAN1100420).mp3" },
  },
  clips: {
    jenni: { file: "WIKITONGUES- Jenni speaking Finnish.audio.ogg", a: 0.7, b: 21.5, name: "FINNISH", place: "Jenni, Finnish speaker", year: "", flag: "fi", wojak: "wojaks/sl2_fin.png",
      credit: "Wikitongues · CC BY 3.0", lines: [[0.2, "Hi, my name is Jenni. I’m Finnish,"], [3.0, "but I’ve lived in the States for quite a while."], [6.6, "I’ve noticed how different people are in Finland and elsewhere."], [14.0, "Finns are pretty quiet people."], [16.6, "We don’t really like small talk."]] },
    aland: { file: "Finland Swedish Eckerö Åland dialect 1971.ogg", a: 188.9, b: 210.55, name: "ÅLAND SWEDISH", place: "Eckerö, Åland · recorded 1971", year: "Gustav Adolf Mattsson, born 1896", flag: "ax", wojak: "wojaks/sv_ala.png",
      credit: "SLS 2269 1971:30 · CC BY 4.0", lines: [[0.1, "– How much?"], [3.1, "– The difference was 25 penni a day."], [7.1, "A day’s pay was 1.75, two marks at most."], [15.1, "Mostly 1.75 for a man, and 1.50 for a woman."]] },
    narpes: { file: "Finland Swedish Närpes Österbotten dialect 1982.ogg", a: 134.9, b: 160.4, name: "NÄRPES SWEDISH", place: "Närpes, Ostrobothnia · recorded 1982", year: "Edvin Nixhoim, born 1937", flag: "fi", wojak: "wojaks/sv_nar.png",
      credit: "SLS 2269 1982:68 · CC BY 4.0", lines: [[0.2, "I wasn’t there from the very start…"], [5.0, "…it was around 1948, 1950."], [14.2, "I remember a lot from back then."], [18.2, "The Finns came down and bought the herring, with horses."], [23.1, "I still remember that well today."]] },
    helsinki: { file: "Finland Swedish Helsingfors Nyland dialect young woman SLS 2098 2006 5.oga", a: 143.6, b: 166.6, name: "HELSINKI SWEDISH", place: "Helsinki, Nyland · recorded 2006", year: "a woman aged 27", flag: "fi", wojak: "wojaks/s_swe_f.png",
      credit: "SLS 2098 2006:5 · CC BY 4.0", lines: [[0.2, "…even if you get really mad"], [2.8, "when the child asks for the seventeenth time:"], [7.1, "“Why, why, why, why, why?”"], [9.4, "You try. Okay, it’s really hard."], [12.4, "It’s easy when you can hand the children back"], [16.4, "and mum and dad come to get them."], [18.4, "“Finally! I’ve heard 777 whys in three hours.”"]] },
  },
  beats: withSay([
    // ───────── 0. HOOK ─────────
    { id: "h1", act: 0, cam: BALTIC, fill: { sweden: C.kingdom, finland: C.kingdom, aland: C.kingdom }, year: "1200s–1809",
      labels: [["SWEDEN", [15.5, 62.5]], ["FINLAND", [26.5, 63.5]], ["Stockholm", "stockholm"]],
      card: { text: "For *over 550 years*, Finland was part of the *Kingdom of Sweden*." } },
    { id: "h2", cam: STHLM, card: { type: "pin", img: "pl_stockholm.jpg", at: "stockholm", cap: "Stockholm, capital of the kingdom · engraving, about 1690" } },
    { id: "h3", cam: FINLAND, fill: { sweden: null, finland: null, aland: null }, year: "2024",
      card: { type: "number", from: 0, to: 5.1, dec: 1, suffix: "%", caption: "OF FINLAND SPEAKS SWEDISH AS A FIRST LANGUAGE (2024)" } },
    { id: "h4", card: { type: "grid", n: 100, blue: 5, caption: "100 people in Finland: about 5 have Swedish as their first language" } },
    { id: "h5", icons: ICONS_TODAY, fill: { finland: C.fi },
      card: { text: "And the twist: during all those centuries, *most people in Finland spoke Finnish*." } },
    { id: "h6", fill: SVCOAST, card: { text: "x" },
      bubbles: [{ at: [21.6, 63.3], a: "Hej!", b: "Hi! (Swedish)" }, { at: [26.2, 63.6], a: "Hei!", b: "Hi! (Finnish)" }] },
    { id: "h6m", card: { type: "portrait", mystery: true, name: "Who were they?", role: "*More on them soon*" } },
    { id: "h7", card: { type: "title" } },

    // ───────── 1. HOW SWEDISH CAME ─────────
    { id: "a0", act: 1, kicker: "HOW SWEDISH CAME TO FINLAND", fill: { finland: null, ostro: null, nyland: null, aboland: null, aland: null }, icons: [], year: null,
      card: { type: "chapter", num: 1, title: "How Swedish Came to Finland" } },
    { id: "a1", cam: BALTIC, year: "1150s", labels: [["Legend: a crusade", "turku"]],
      card: { text: "The traditional story: a *Swedish crusade* to south-west Finland in the *1150s*." } },
    { id: "a2", card: { text: "Historians think that crusade *most likely never happened*." } },
    { id: "a3", year: "mid-1200s", fill: { finland: C.kingdom, aland: C.kingdom, sweden: C.kingdom },
      card: { text: "Written evidence of Swedish rule in Finland starts in the *mid-1200s*." } },
    { id: "a4", year: "1323", line: { pts: [[29.9, 60.1], [28.6, 61.0], [27.6, 62.3], [26.3, 63.4], [24.6, 64.6]], label: "Border of 1323 (approx.)" },
      card: { text: "x" } },
    { id: "a4d", card: { type: "dochand", img: "doc_1323.jpg", hl: [0.0, 0.0, 0.34, 0.065], kicker: "1323 · TREATY OF NÖTEBORG", title: "A later Russian copy of the treaty" } },
    { id: "a5", cam: SOUTH, line: null, fill: { finland: C.fi, aland: C.sv, ostro: C.sv, nyland: C.sv, aboland: C.sv }, year: "1100s–1300s", icons: ICONS_OLD,
      labels: [["Archipelago", [21.6, 60.05]], ["Åland", "mariehamn"]], walk: [{ from: [18.9, 59.6], to: [21.9, 60.0], n: 3, color: C.sv, sea: true }],
      card: { text: "x" } },
    { id: "a6", card: { text: "In the colonised coastal areas, the Finnish population became a *minority*." } },
    { id: "a7", cam: FINLAND, card: { text: "x" }, bubbles: [{ at: [26.6, 63.0], a: "Hei!", b: "Hi! (Finnish)" }] },
    { id: "a8", card: { text: "Finnish is *Uralic*: related to *Estonian* and *Karelian*, and distantly to *Hungarian*. Swedish is *Germanic*." } },
    { id: "a9", hear: "jenni" },
    { id: "a10", year: "1500s", cam: TURKU, labels: [["Turku|Åbo", "turku"]], card: { type: "pin", img: "pl_turku.jpg", at: "turku", cap: "Turku Castle · engraving, 1870s" } },
    { id: "a11", cam: FINLAND, labels: [], card: { text: "Finnish took in about *1,100 Swedish loanwords*, many of them originally Latin or Greek." } },
    { id: "a12", cam: BALTIC, year: "1734", card: { text: "Sweden’s new law code of *1734* was also *translated into Finnish*, so Finnish speakers could understand it." } },
    { id: "a13", year: "1700s", card: { type: "number", from: 0, to: 20, dec: 0, prefix: "~", suffix: "%", caption: "ALMOST 20% SPOKE SWEDISH IN THE 1700s (FIGURES WITHOUT KARELIA)" } },
    { id: "a14", cam: ALAND, labels: [["Eckerö", "eckero"], ["Mariehamn", "mariehamn"]], year: "1971",
      card: { type: "pin", img: "pl_eckero.jpg", at: "eckero", cap: "Eckerö, Åland" } },
    { id: "a15", hear: "aland", midroll: true },

    // ───────── 2. THE RULE CHANGES ─────────
    { id: "b0", act: 2, kicker: "THE RULE CHANGES", year: null, card: { type: "chapter", num: 2, title: "1809: The Rule Changes" } },
    { id: "b1", cam: BALTIC, year: "1808", labels: [["SWEDEN", [15.5, 62.5]], ["RUSSIAN EMPIRE", [33, 63.5]]], fill: { sweden: C.kingdom, finland: C.kingdom, aland: C.kingdom, russia: C.ru, ostro: null, nyland: null, aboland: null }, icons: [],
      card: { text: "*1808–1809*: the *Finnish War* between Sweden and Russia." } },
    { id: "b2", year: "1809", card: { type: "doc3d", img: "doc_1809.jpg", hl: [0.06, 0.5, 0.96, 0.9], kicker: "17 SEPTEMBER 1809 · TREATY OF HAMINA", title: "The last page: signatures and seals" } },
    { id: "b3", fill: { finland: C.ru, aland: C.ru }, labels: [["Hamina", "hamina"]], card: { text: "x" } },
    { id: "b4", card: { text: "But Swedish stays the *only language of administration*." } },
    { id: "b5", card: { type: "grid", n: 100, blue: 15, caption: "1809: ABOUT 15 IN 100 SPOKE SWEDISH" } },
    { id: "b6", year: "1812", cam: SOUTH, labels: [["Turku|Åbo", "turku"], ["Helsinki|Helsingfors", "helsinki"], ["St Petersburg", "stpete"]],
      route: { from: "turku", to: "helsinki" },
      card: { text: "x" } },
    { id: "b7", card: { type: "plate", img: "pl_helsingfors.jpg", cap: "Helsingfors harbour · engraving, 1870s" } },
    { id: "b8p", cam: FINLAND, year: "1835", fill: { finland: C.fi, aland: C.fi }, icons: ICONS_OLD, labels: [],
      card: { type: "portrait", img: "p_lonnrot.jpg", pos: "50% 30%", name: "Elias Lönnrot", role: "Compiled the *Kalevala*" } },
    { id: "b8", card: { type: "docflat", img: "doc_kalevala.jpg", hl: [0.06, 0.0, 0.94, 0.1], kicker: "1835 · THE KALEVALA", title: "Finnish folk poetry, in print" } },
    { id: "b9", cam: SOUTH, year: "1844", card: { type: "portrait", img: "p_snellman.jpg", pos: "45% 22%", name: "J. V. Snellman", role: "Started *Saima*, 1844" } },
    { id: "b10", card: { type: "docflat", img: "doc_saima.jpg", hl: [0.22, 0.0, 0.78, 0.08], kicker: "SAIMA · 4 JANUARY 1844", title: "Snellman’s newspaper" } },
    { id: "b11", cam: FINLAND, card: { type: "portrait", img: "p_snellman.jpg", pos: "45% 22%", name: "J. V. Snellman", role: "Mother tongue: *Swedish*" } },
    { id: "b12", year: "1863", card: { type: "dochand", img: "doc_1863.jpg", hl: [0.06, 0.36, 0.94, 0.47], kicker: "30 JULY 1863 · LANGUAGE DECREE", title: "Finnish raised to equal status with Swedish" } },
    { id: "b13", year: "1865", card: { text: "*1865*: state offices must serve the public *in Finnish* when asked." } },
    { id: "b15", cam: NYLAND, labels: [["Helsinki|Helsingfors", "helsinki"]], year: "1900", walk: [{ from: [25.0, 61.1], to: "helsinki", n: 4, color: C.fi }],
      card: { text: "x" } },
    { id: "b15p", card: { type: "plate", img: "pl_helsinki1900.jpg", cap: "Helsinki in the 1890s · photochrom print" } },
    { id: "b16", cam: FINLAND, labels: [], year: "1900", card: { type: "grid", n: 100, blue: 13, caption: "1900: ABOUT 13 IN 100 SPOKE SWEDISH" } },
    { id: "b17", year: "1902", card: { text: "*1902*: a second language decree. *Finnish* is now an *official* language of the administration." } },
    { id: "b18", year: "1917", fill: { finland: C.indep, aland: C.indep, russia: C.grey }, card: { text: "*1917*: the Grand Duchy ends. Finland becomes *independent*." } },

    // ───────── 3. WHERE SWEDISH SURVIVED ─────────
    { id: "c0", act: 3, kicker: "WHERE SWEDISH SURVIVED", year: null, card: { type: "chapter", num: 3, title: "Where Swedish Survived" } },
    { id: "c1", cam: COAST, fill: { finland: null, russia: null, aland: null, sweden: null }, icons: [], year: "today",
      card: { text: "Today, Finland’s Swedish speakers live mostly in *four coastal areas*." } },
    { id: "c2", fillSeq: [{ at: 0.0, fill: { ostro: C.sv } }, { at: 0.22, fill: { nyland: C.sv } }, { at: 0.47, fill: { aboland: C.sv } }, { at: 0.66, fill: { aland: C.sv } }, { at: 0.8, fill: { finland: C.fi } }],
      labels: [["OSTROBOTHNIA", [22.3, 63.9]], ["NYLAND|UUSIMAA", [26.5, 61.15]], ["ÅBOLAND", [21.9, 59.55]], ["ÅLAND", [19.3, 60.75]]], icons: ICONS_TODAY,
      card: { text: "x" } },
    { id: "c7", cam: ALAND, labels: [["ÅLAND", [19.9, 60.45]]], year: "1919",
      card: { type: "number", from: 0, to: 96.4, dec: 1, suffix: "%", caption: "OF ÅLAND’S VOTERS SIGNED A 1919 PETITION TO JOIN SWEDEN" } },
    { id: "c8", year: "1921", card: { text: "Finland kept Åland. In *1921* the *League of Nations* confirmed its *autonomy*." } },
    { id: "c9", year: "today", card: { text: "*Swedish* is Åland’s *only official language*. *85%* of its people speak it as their first language." } },
    { id: "c10", cam: OSTRO, labels: [["Närpes", "narpes"]], year: "2016",
      card: { type: "pin", img: "pl_narpes.jpg", at: "narpes", cap: "Närpes church" } },
    { id: "c11", year: "1982", card: { text: "Its dialect is known to be *hard to understand* even for other Swedish speakers." } },
    { id: "c12", hear: "narpes" },
    { id: "c13", cam: NYLAND, labels: [["Helsinki", "helsinki"], ["Porvoo", "porvoo"]], year: "today",
      card: { type: "number", from: 0, to: 5.5, dec: 1, suffix: "%", caption: "OF HELSINKI’S PEOPLE ARE NATIVE SWEDISH SPEAKERS" } },
    { id: "c14", year: "2006", card: { type: "photo", img: "sign_docksgatan.jpg", caption: "HELSINKI TODAY: STREET SIGNS IN FINNISH AND SWEDISH" },
      bubbles: [{ at: "helsinki", a: "Hej! · Moi!", b: "Swedish · Finnish" }] },
    { id: "c15", hear: "helsinki" },
    { id: "c16", cam: SOUTH, card: { text: "Most Finland Swedish has *no tonal word accent*, unlike most Swedish in Sweden." }, midroll: true },

    // ───────── 4. THE NUMBER ─────────
    { id: "d0", act: 4, kicker: "THE NUMBER", year: null, card: { type: "chapter", num: 4, title: "The Number" } },
    { id: "d1", cam: FINLAND, labels: [], card: { type: "chart", caption: "SHARE OF SWEDISH SPEAKERS IN FINLAND", bars: [["1700s", 20, "≈20%"], ["1809", 15, "15%"], ["1900", 12.9, "12.9%"], ["1950", 8.6, "8.6%"], ["1990", 5.9, "5.9%"], ["2024", 5.1, "5.1%"]] } },
    { id: "d3", card: { type: "versus", a: ["1980", "300,482"], b: ["2021", "287,933"], caption: "SWEDISH SPEAKERS IN FINLAND (STATISTICS FINLAND)" } },
    { id: "d4", year: "2021", card: { type: "race", caption: "SWEDISH SPEAKERS VS EVERYONE ELSE", x0: 1890, x1: 2030, max: 5600, years: [1900, 1950, 1990, 2021],
      series: [{ label: "Everyone else", color: "#3f9a6a", pts: [[1900, 2265], [1950, 3656], [1990, 4705], [2021, 5260]], fmt: (v) => (v / 1000).toFixed(1) + "M" }, { label: "Swedish speakers", color: "#2f6fd0", pts: [[1900, 335], [1950, 344], [1990, 295], [2021, 288]], fmt: (v) => v + "k" }],
      yticks: [[1000, "1 million"], [3000, "3 million"], [5000, "5 million"]], note: "PEOPLE, ROUNDED · FROM STATISTICS FINLAND SHARES AND POPULATION" } },
    { id: "d5", year: "1950–2000", cam: GULF, card: { text: "x" }, walk: [{ from: "vaasa", to: [20.4, 63.75], n: 3, color: C.sv, sea: true }, { from: "helsinki", to: [19.3, 59.6], n: 3, color: C.sv, sea: true }] },
    { id: "d6", year: "today", cam: FINLAND, card: { text: "In Finland you register *one* language: *Finnish or Swedish*, not both." } },
    { id: "d7", cam: NYLAND, card: { text: "About *70%* of bilingual families register their children as *Swedish-speaking* (2007 estimate)." } },
    { id: "d9", cam: COAST, card: { text: "Swedish is a *compulsory subject* in all Finnish schools, starting by *6th grade* at the latest." } },
    { id: "d10", cam: FINLAND, year: "2012", card: { type: "number", from: 0, to: 44, dec: 0, suffix: "%", caption: "OF OTHER FINNISH CITIZENS COULD HOLD A CONVERSATION IN SWEDISH (2012)" } },

    // ───────── 5. WHAT'S LEFT ─────────
    { id: "e0", act: 5, kicker: "WHAT’S LEFT", year: null, card: { type: "chapter", num: 5, title: "What’s Left" } },
    { id: "e1", cam: FINLAND, fill: SVCOAST, year: "1999", card: { type: "quote", kicker: "CONSTITUTION OF FINLAND, SECTION 17", text: "The national languages of Finland are Finnish and Swedish." } },
    { id: "e3", cam: COAST, card: { text: "*33* of Finland’s *308* municipalities are officially *bilingual* with Swedish." } },
    { id: "e4", cam: NYLAND, card: { type: "docflat", img: "doc_hbl.jpg", hl: [0.12, 0.0, 0.88, 0.07], kicker: "HUFVUDSTADSBLADET · No 1, 1864", title: "The national Swedish-language daily" } },
    { id: "e5", year: "", cam: PORVOO, card: { type: "portrait", img: "p_runeberg.jpg", pos: "50% 18%", name: "J. L. Runeberg", role: "Wrote *Vårt land* in *Swedish*" } },
    { id: "e6", year: "", cam: COAST, card: { type: "portrait", img: "p_jansson_face.jpg", pos: "50% 40%", name: "Tove Jansson", role: "Wrote the Moomins in *Swedish*" } },
    { id: "e7", cam: FINLAND, fill: { finland: C.fi }, icons: ICONS_WIPE, year: "1809 → 2024", wipe: { now: "2024 · 5.1%", then: "1809 · 15%" } },
    { id: "e8", card: { text: "Swedish ruled Finland’s *courts and schools*, but most people at home always spoke *Finnish*." } },
    { id: "e9", fill: { finland: null }, icons: ICONS_TODAY.slice(0, 4), card: { text: "The Swedish speakers on the *coast* never left. Their *language* is still there." } },
    { id: "e10", year: null, kicker: null, card: { type: "end" } },
  ]),
};
