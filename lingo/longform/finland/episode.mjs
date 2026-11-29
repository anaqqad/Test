// Long-form episode (Blueprint 04, cards only, no narration): "Why Did Sweden Rule Finland for Over 550 Years but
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
const OSTRO = { c: [21.9, 62.85], h: 2.6 };

const SVCOAST = { ostro: C.sv, nyland: C.sv, aboland: C.sv, aland: C.sv };
const ICONS_TODAY = [
  { at: [21.75, 63.15], n: 4, color: C.sv }, { at: [24.7, 60.3], n: 4, color: C.sv }, { at: [22.0, 60.2], n: 2, color: C.sv }, { at: [19.95, 60.2], n: 2, color: C.sv },
  { at: [25.5, 62.2], n: 6, color: C.fi }, { at: [26.5, 64.6], n: 4, color: C.fi }, { at: [23.8, 61.6], n: 4, color: C.fi }, { at: [27.5, 61.2], n: 3, color: C.fi }, { at: [25.6, 67.0], n: 3, color: C.fi },
];
const ICONS_OLD = [
  { at: [21.75, 63.15], n: 3, color: C.sv }, { at: [24.4, 60.25], n: 3, color: C.sv }, { at: [22.0, 60.25], n: 3, color: C.sv }, { at: [19.95, 60.2], n: 2, color: C.sv },
  { at: [25.5, 62.2], n: 6, color: C.fi }, { at: [26.5, 64.6], n: 3, color: C.fi }, { at: [23.8, 61.6], n: 4, color: C.fi }, { at: [27.5, 61.2], n: 3, color: C.fi },
];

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
  music: { // Kevin MacLeod (incompetech.com), CC BY 3.0, via Wikimedia Commons; one quiet bed per act, silent under recordings
    dir: "incoming/malta3/score",
    acts: { 0: "Long Note Two (ISRC USUAN1100420).mp3", 1: "Teller of the Tales (ISRC USUAN1400020).mp3", 2: "Echoes of Time (ISRC USUAN1300029).mp3",
      3: "Ossuary 6 - Air (ISRC USUAN1500048).mp3", 4: "Mesmerize (ISRC USUAN1500005).mp3", 5: "Long Note Two (ISRC USUAN1100420).mp3" },
  },
  clips: {
    jenni: { file: "WIKITONGUES- Jenni speaking Finnish.audio.ogg", a: 0.7, b: 21.5, name: "FINNISH", place: "Jenni, Finnish speaker", year: "Wikitongues", flag: "fi", wojak: "wojaks/sl2_fin.png",
      credit: "Wikitongues · CC BY 3.0", lines: [[0.2, "Hi, my name is Jenni. I’m Finnish,"], [3.0, "but I’ve lived in the States for quite a while."], [6.6, "I’ve noticed how different people are in Finland and elsewhere."], [14.0, "Finns are pretty quiet people."], [16.6, "We don’t really like small talk."]] },
    aland: { file: "Finland Swedish Eckerö Åland dialect 1971.ogg", a: 188.9, b: 210.55, name: "ÅLAND SWEDISH", place: "Eckerö, Åland · recorded 1971", year: "Gustav Adolf Mattsson, born 1896", flag: "ax", wojak: "wojaks/sv_ala.png",
      credit: "SLS 2269 1971:30 · CC BY 4.0", lines: [[0.1, "– How much?"], [3.1, "– The difference was 25 penni a day."], [7.1, "A day’s pay was 1.75, two marks at most."], [15.1, "Mostly 1.75 for a man, and 1.50 for a woman."]] },
    narpes: { file: "Finland Swedish Närpes Österbotten dialect 1982.ogg", a: 134.9, b: 160.4, name: "NÄRPES SWEDISH", place: "Närpes, Ostrobothnia · recorded 1982", year: "Edvin Nixhoim, born 1937", flag: "fi", wojak: "wojaks/sv_nar.png",
      credit: "SLS 2269 1982:68 · CC BY 4.0", lines: [[0.2, "I wasn’t there from the very start…"], [5.0, "…it was around 1948, 1950."], [14.2, "I remember a lot from back then."], [18.2, "The Finns came down and bought the herring, with horses."], [23.1, "I still remember that well today."]] },
    helsinki: { file: "Finland Swedish Helsingfors Nyland dialect young woman SLS 2098 2006 5.oga", a: 143.6, b: 166.6, name: "HELSINKI SWEDISH", place: "Helsinki, Nyland · recorded 2006", year: "a woman aged 27", flag: "fi", wojak: "wojaks/s_swe_f.png",
      credit: "SLS 2098 2006:5 · CC BY 4.0", lines: [[0.2, "…even if you get really mad"], [2.8, "when the child asks for the seventeenth time:"], [7.1, "“Why, why, why, why, why?”"], [9.4, "You try. Okay, it’s really hard."], [12.4, "It’s easy when you can hand the children back"], [16.4, "and mum and dad come to get them."], [18.4, "“Finally! I’ve heard 777 whys in three hours.”"]] },
  },
  beats: [
    // ───────── 0. HOOK ─────────
    { id: "h1", act: 0, cam: BALTIC, fill: { sweden: C.kingdom, finland: C.kingdom, aland: C.kingdom }, year: "1200s–1809",
      labels: [["SWEDEN", [15.5, 62.5]], ["FINLAND", [26.5, 63.5]], ["Stockholm", "stockholm"]],
      card: { text: "For *over 550 years*, Finland was part of the *Kingdom of Sweden*." } },
    { id: "h2", card: { text: "Swedish became the language of *courts*, *government* and *higher education*." } },
    { id: "h3", cam: FINLAND, fill: { sweden: null, finland: null, aland: null }, year: "2024",
      card: { type: "number", from: 0, to: 5.1, dec: 1, suffix: "%", caption: "OF FINLAND SPEAKS SWEDISH AS A FIRST LANGUAGE (2024)" } },
    { id: "h4", card: { type: "grid", n: 100, blue: 5, caption: "100 people in Finland: about 5 have Swedish as their first language" } },
    { id: "h5", icons: ICONS_TODAY, fill: { finland: C.fi },
      card: { text: "And the twist: during all those centuries, *most people in Finland spoke Finnish*." } },
    { id: "h6", fill: SVCOAST, card: { text: "Swedish speakers lived mostly on the *coast* and the *islands*. They still do." } },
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
      card: { text: "*1323*, Treaty of Nöteborg: the first treaty to draw Sweden’s border with *Novgorod*." } },
    { id: "a5", cam: SOUTH, line: null, fill: { finland: C.fi, aland: C.sv, ostro: C.sv, nyland: C.sv, aboland: C.sv }, year: "1100s–1300s", icons: ICONS_OLD,
      labels: [["Archipelago", [21.6, 60.05]], ["Åland", "mariehamn"]],
      card: { text: "Swedish *settlers* came by sea, to the *coast* and the *archipelago*. Estimates speak of *thousands* of colonists." } },
    { id: "a6", card: { text: "In the colonised coastal areas, the Finnish population became a *minority*." } },
    { id: "a7", cam: FINLAND, card: { text: "Inland, people kept speaking *Finnish*." } },
    { id: "a8", card: { text: "Finnish is *Uralic*: related to *Estonian* and *Karelian*, and distantly to *Hungarian*. Swedish is *Germanic*." } },
    { id: "a9", hear: "jenni" },
    { id: "a10", year: "1500s", card: { text: "From the *16th century*, Swedish was the main language of *courts*, *administration* and *higher education*." } },
    { id: "a11", card: { text: "Finnish took in about *1,100 Swedish loanwords*, many of them originally Latin or Greek." } },
    { id: "a12", year: "1734", card: { text: "Sweden’s new law code of *1734* was also *translated into Finnish*, so Finnish speakers could understand it." } },
    { id: "a13", year: "1700s", card: { type: "number", from: 0, to: 20, dec: 0, prefix: "~", suffix: "%", caption: "ALMOST 20% SPOKE SWEDISH IN THE 1700s (FIGURES WITHOUT KARELIA)" } },
    { id: "a14", cam: ALAND, labels: [["Eckerö", "eckero"], ["Mariehamn", "mariehamn"]], year: "1971",
      card: { text: "*Åland*, the islands between Sweden and Finland. Its dialects are close to the Swedish of *nearby Sweden*." } },
    { id: "a15", hear: "aland", midroll: true },

    // ───────── 2. THE RULE CHANGES ─────────
    { id: "b0", act: 2, kicker: "THE RULE CHANGES", card: { type: "chapter", num: 2, title: "1809: The Rule Changes" } },
    { id: "b1", cam: BALTIC, year: "1808", labels: [["SWEDEN", [15.5, 62.5]], ["RUSSIAN EMPIRE", [33, 63.5]]], fill: { sweden: C.kingdom, finland: C.kingdom, aland: C.kingdom, russia: C.ru, ostro: null, nyland: null, aboland: null }, icons: [],
      card: { text: "*1808–1809*: the *Finnish War* between Sweden and Russia." } },
    { id: "b2", year: "1809", fill: { finland: C.ru, aland: C.ru }, labels: [["Hamina", "hamina"]],
      card: { text: "*17 September 1809*, Treaty of Hamina: Sweden hands Finland to the *Russian Empire*." } },
    { id: "b3", card: { text: "Finland becomes the *Grand Duchy of Finland*, autonomous under the Russian tsar." } },
    { id: "b4", card: { text: "But Swedish stays the *only language of administration*." } },
    { id: "b5", card: { type: "number", from: 0, to: 15, dec: 0, suffix: "%", caption: "SPOKE SWEDISH WHEN THE GRAND DUCHY WAS SET UP" } },
    { id: "b6", year: "1812", cam: SOUTH, labels: [["Turku", "turku"], ["Helsinki", "helsinki"], ["St Petersburg", "stpete"]],
      route: { from: "turku", to: "helsinki" },
      card: { text: "*1812*: the capital moves from *Turku* to *Helsinki*, closer to St Petersburg, to reduce *Swedish influence*." } },
    { id: "b7", route: null, card: { text: "Helsinki was then a mainly *Swedish-speaking* town, called *Helsingfors*." } },
    { id: "b8", cam: FINLAND, year: "1835", fill: { finland: C.fi, aland: C.fi }, icons: ICONS_OLD, labels: [],
      card: { text: "*1835*: Elias Lönnrot publishes the *Kalevala*, an epic compiled from Finnish *folk poetry*." } },
    { id: "b9", year: "1844", card: { text: "*1844*: J. V. Snellman starts the newspaper *Saima*." } },
    { id: "b10", card: { text: "He argues that *Finnish* should take over from Swedish in *schools* and *government*." } },
    { id: "b11", card: { text: "Snellman’s own mother tongue was *Swedish*. So was that of many early Finnish-language activists." } },
    { id: "b12", year: "1863", card: { type: "doc", kicker: "30 JULY 1863", title: "Language Decree", text: "Tsar Alexander II raises *Finnish* to *equal status* with Swedish." } },
    { id: "b13", year: "1865", card: { text: "*1865*: state offices must serve the public *in Finnish* when asked." } },
    { id: "b14", card: { text: "More and more *secondary schools* teach in *Finnish*." } },
    { id: "b15", cam: NYLAND, labels: [["Helsinki", "helsinki"]], year: "1900",
      card: { text: "Finnish-speaking workers and students move to *Helsinki*. By *1900* it is mostly *Finnish-speaking*." } },
    { id: "b16", cam: FINLAND, labels: [], year: "1900", card: { type: "number", from: 15, to: 12.9, dec: 1, suffix: "%", caption: "SWEDISH SPEAKERS IN 1900, OF 2.6 MILLION PEOPLE" } },
    { id: "b17", year: "1902", card: { text: "*1902*: a second language decree. *Finnish* is now an *official* language of the administration." } },
    { id: "b18", year: "1917", fill: { finland: C.indep, aland: C.indep, russia: C.grey }, card: { text: "*1917*: the Grand Duchy ends. Finland becomes *independent*." } },

    // ───────── 3. WHERE SWEDISH SURVIVED ─────────
    { id: "c0", act: 3, kicker: "WHERE SWEDISH SURVIVED", year: null, card: { type: "chapter", num: 3, title: "Where Swedish Survived" } },
    { id: "c1", cam: COAST, fill: { finland: null, russia: null, aland: null, sweden: null }, icons: [], year: "today",
      card: { text: "Today, Finland’s Swedish speakers live mostly in *four coastal areas*." } },
    { id: "c2", fill: { ostro: C.sv }, labels: [["OSTROBOTHNIA", [22.3, 63.9]]], icons: [ICONS_TODAY[0]], card: { text: "*Ostrobothnia*, on the west coast." } },
    { id: "c3", fill: { nyland: C.sv }, labels: [["OSTROBOTHNIA", [22.3, 63.9]], ["NYLAND (UUSIMAA)", [25.9, 60.85]]], icons: ICONS_TODAY.slice(0, 2), card: { text: "*Nyland* (Uusimaa), the south coast around Helsinki." } },
    { id: "c4", fill: { aboland: C.sv }, labels: [["OSTROBOTHNIA", [22.3, 63.9]], ["NYLAND (UUSIMAA)", [25.9, 60.85]], ["ÅBOLAND", [21.9, 59.55]]], icons: ICONS_TODAY.slice(0, 3), card: { text: "*Åboland*, the archipelago around Turku." } },
    { id: "c5", fill: { aland: C.sv }, labels: [["OSTROBOTHNIA", [22.3, 63.9]], ["NYLAND (UUSIMAA)", [25.9, 60.85]], ["ÅBOLAND", [21.9, 59.55]], ["ÅLAND", [19.3, 60.75]]], icons: ICONS_TODAY.slice(0, 4),
      card: { text: "And *Åland*. Shaded areas are approximate." } },
    { id: "c6", icons: ICONS_TODAY, fill: { finland: C.fi }, labels: [], card: { text: "Everywhere else, *Finnish* is the everyday language." } },
    { id: "c7", cam: ALAND, labels: [["ÅLAND", [19.9, 60.45]]], year: "1919",
      card: { type: "number", from: 0, to: 96.4, dec: 1, suffix: "%", caption: "OF ÅLAND’S VOTERS SIGNED A 1919 PETITION TO JOIN SWEDEN" } },
    { id: "c8", year: "1921", card: { text: "Finland kept Åland. In *1921* the *League of Nations* confirmed its *autonomy*." } },
    { id: "c9", year: "today", card: { text: "*Swedish* is Åland’s *only official language*. *85%* of its people speak it as their first language." } },
    { id: "c10", cam: OSTRO, labels: [["Närpes", "narpes"]], year: "2016",
      card: { text: "*Närpes*, Ostrobothnia: the last *Swedish-only* municipality on the mainland, until *2016*." } },
    { id: "c11", year: "1982", card: { text: "Its dialect is known to be *hard to understand* even for other Swedish speakers." } },
    { id: "c12", hear: "narpes" },
    { id: "c13", cam: NYLAND, labels: [["Helsinki", "helsinki"], ["Porvoo", "porvoo"]], year: "today",
      card: { type: "number", from: 0, to: 5.5, dec: 1, suffix: "%", caption: "OF HELSINKI’S PEOPLE ARE NATIVE SWEDISH SPEAKERS" } },
    { id: "c14", year: "2006", card: { text: "In Helsinki, Swedish and Finnish *live side by side*. Many Swedish speakers are *bilingual*." } },
    { id: "c15", hear: "helsinki" },
    { id: "c16", card: { text: "Most Finland Swedish has *no tonal word accent*, unlike most Swedish in Sweden." }, midroll: true },

    // ───────── 4. THE NUMBER ─────────
    { id: "d0", act: 4, kicker: "THE NUMBER", year: null, card: { type: "chapter", num: 4, title: "The Number" } },
    { id: "d1", cam: FINLAND, labels: [], card: { type: "chart", caption: "SHARE OF SWEDISH SPEAKERS IN FINLAND", bars: [["1700s", 20, "≈20%"], ["1809", 15, "15%"], ["1900", 12.9, "12.9%"], ["1950", 8.6, "8.6%"], ["1990", 5.9, "5.9%"], ["2024", 5.1, "5.1%"]] } },
    { id: "d2", year: "1980", card: { text: "But look at the *number of people*, not the share." } },
    { id: "d3", card: { type: "versus", a: ["1980", "300,482"], b: ["2021", "287,933"], caption: "SWEDISH SPEAKERS IN FINLAND (STATISTICS FINLAND)" } },
    { id: "d4", year: "2021", card: { text: "The Swedish-speaking group *barely shrank*. The *Finnish-speaking* population *grew* much faster." } },
    { id: "d5", card: { text: "In the second half of the 1900s, many Finns moved to *Sweden*. An estimated *30–50%* of them were *Swedish speakers*." } },
    { id: "d6", card: { text: "In Finland you register *one* language: *Finnish or Swedish*, not both." } },
    { id: "d7", card: { text: "About *70%* of bilingual families register their children as *Swedish-speaking* (2007 estimate)." } },
    { id: "d8", card: { text: "*First language* is one thing. *Speaking* Swedish is another." } },
    { id: "d9", card: { text: "Swedish is a *compulsory subject* in all Finnish schools, starting by *6th grade* at the latest." } },
    { id: "d10", year: "2012", card: { type: "number", from: 0, to: 44, dec: 0, suffix: "%", caption: "OF OTHER FINNISH CITIZENS COULD HOLD A CONVERSATION IN SWEDISH (2012)" } },

    // ───────── 5. WHAT'S LEFT ─────────
    { id: "e0", act: 5, kicker: "WHAT’S LEFT", year: null, card: { type: "chapter", num: 5, title: "What’s Left" } },
    { id: "e1", cam: FINLAND, fill: SVCOAST, year: "1999", card: { type: "quote", kicker: "CONSTITUTION OF FINLAND, SECTION 17", text: "The national languages of Finland are Finnish and Swedish." } },
    { id: "e2", card: { text: "Authorities must provide for the needs of *Finnish* and *Swedish* speakers *on an equal basis*." } },
    { id: "e3", card: { text: "*33* of Finland’s *308* municipalities are officially *bilingual* with Swedish." } },
    { id: "e4", card: { text: "Public broadcaster Yle runs *Svenska Yle*. *Hufvudstadsbladet* is a national Swedish-language daily." } },
    { id: "e5", card: { text: "Finland’s national anthem, *Vårt land*, was written in *Swedish* by Runeberg, and translated into Finnish later." } },
    { id: "e6", card: { text: "*Tove Jansson*, who created the Moomins, wrote in *Swedish*." } },
    { id: "e7", fill: { finland: C.fi }, icons: ICONS_TODAY, year: "1809 → 2024", card: { type: "versus", a: ["1809", "15%"], b: ["2024", "5.1%"], caption: "SWEDISH AS A FIRST LANGUAGE IN FINLAND" } },
    { id: "e8", card: { text: "Swedish ruled Finland’s *courts and schools*, but most people at home always spoke *Finnish*." } },
    { id: "e9", fill: { finland: null }, icons: ICONS_TODAY.slice(0, 4), card: { text: "The Swedish speakers on the *coast* never left. Their *language* is still there." } },
    { id: "e10", year: null, kicker: null, card: { type: "end" } },
  ],
};
