// Long-form episode (Blueprint 04, cards + narration): "Why Does Haiti Speak a Language Most French People Can't Understand?"
// Render: node longform_haiti.mjs [--still h1,a4@3] [--thumb] [--plan out/haiti_plan.tsv]   Narration: longform_tts.py haiti
// One beat = one card (or one recording). Map state (cam, fill, icons, year, kicker) persists until a beat changes it.
// Every fact is sourced in ideas/longform_haiti/sources.md. *word* = highlighted.
// Recordings and images: incoming/longform_haiti/ (Wikimedia Commons; longform/haiti/fetch_assets.py rebuilds them).

const C = { ht: "#c8322b", fr: "#2f5fb0", es: "#d9a441", af: "#6f8f3a", grey: "#b9b2a3", us: "#8fa4c8",
  fi: "#b07a4f", sv: "#ffffff" }; // fi/sv: the grid's base and highlight people (renderer names)
const ATL = { c: [-24, 30], h: 64 };
const CREOLES = { c: [-74, 22], h: 24 };       // Africa, Europe and the Caribbean in one view
const CARIB = { c: [-73.5, 20.5], h: 15 };
const HISP = { c: [-71.6, 19.0], h: 4.4 };
const HAITI = { c: [-72.6, 19.0], h: 2.8 };
const NORTH = { c: [-72.4, 19.55], h: 1.5 };
const AFRICA = { c: [4, 3], h: 30 };
const USA = { c: [-76.5, 29.5], h: 24 };

const ICONS_HT = [{ at: [-72.3, 19.6], n: 3, color: C.ht }, { at: [-72.4, 18.55], n: 4, color: C.ht }, { at: [-73.4, 18.3], n: 2, color: C.ht }, { at: [-72.1, 19.15], n: 3, color: C.ht }];

// Narration: story-told (blueprint 04 §2.1), first person at the surprises, cards show only keywords (SHORT).
const SAY = {
  hQ: "French, then Haitian Creole. So why can't a French speaker follow Haiti's language?",
  h3: "Because it's built from French words. Me: [fr:fr_moi] [p:0.4] Not: [fr:fr_pas] [p:0.4] To know: [fr:fr_connaitre] [p:0.5] They're still in there, just reshaped.",
  h4: "Around twelve to thirteen million people speak Haitian Creole. Almost every Haitian.",
  h5: "Yet for most of the two centuries since independence, Haiti's laws and schools ran in French. A language that, by most estimates, only five to fifteen percent of Haitians speak well.",
  h6m: "Even the document that founded the country wasn't written in the language its people spoke.",
  h6t: "And later, you'll hear the rest of Castelline's story. Including the day Haiti called her a foreigner.",
  a0: "To understand why Haitians don't speak French, you first have to see how few people in the colony were French. And it starts with sugar.",
  a2: "Columbus reached Hispaniola in fourteen ninety-two. In sixteen ninety-seven, at the end of a European war, Spain accepted French control of the island's west. The French called it Saint-Domingue.",
  a2m: "Within a century, it was one of the richest colonies on Earth.",
  a3: "Its main port, Cap-Français, was nicknamed the Paris of the Antilles.",
  a4: "By the seventeen-eighties, by one estimate, it produced about forty percent of the sugar and sixty percent of the coffee consumed in Europe.",
  a5: "That wealth was built on slavery.",
  a6: "In seventeen eighty-nine, roughly four hundred and fifty thousand people were enslaved in Saint-Domingue. About thirty thousand were white, and about twenty-eight thousand were free people of colour. That's roughly fifteen enslaved people for every white colonist.",
  a8: "The plantations worked people to death, and planters kept buying more captives from Africa to replace them. By the most recent estimate, just over half of the enslaved in seventeen eighty-nine had been born in Africa. They had grown up speaking African languages, not French.",
  b0: "So what happens when hundreds of thousands of people with no shared language are forced to work for masters who speak French?",
  b1: "People arrived speaking Fon, Kikongo, Igbo, Wolof, and many other languages. Often they couldn't understand each other. And the people giving orders spoke French.",
  b2: "So a new shared language took shape. Most of its words came from French, the everyday French spoken in the colony. But the way those words fit together changed.",
  b2b: "Even the word creole tells the story. It comes from Spanish criollo and Portuguese crioulo: someone born and raised in the colonies.",
  b3: "Exactly how is still debated. Some linguists see African grammar, especially Fon, underneath. Others, like Michel DeGraff, say it grew out of French the way any language grows from its ancestor.",
  b4: "What nobody disputes is the result. Listen to what happened to the French words.",
  b4b: "Even the word for I. In French, I is: [fr:fr_moi] [p:0.6] In Creole, it became: mwen.",
  b5: "Water. In French, some water is: [fr:fr_deleau] [p:0.6] Creole turned that into one word: dlo.",
  b6: "School. In French, the school is: [fr:fr_ecole] [p:0.6] The French word for the became part of the word: lekòl.",
  b7: "Friends. In French, friends are: [fr:fr_amis] [p:0.6] Put the word for the in front, and a z sound links the two. Creole kept that z: zanmi.",
  b8: "Then the grammar. In French, the verb usually changes with the person. In Creole it stays the same. Mwen manje. [p:0.2] Ou manje. [p:0.2] Nou manje. [p:0.4] And time is shown by little words in front. Mwen te manje. [p:0.3] M ap manje.",
  b9: "And the word for the goes after the noun. House. In French, the house is: [fr:fr_maison] [p:0.5] In Creole: kay la. [p:0.6] Books. In French, the books are: [fr:fr_livres] [p:0.5] In Creole: liv yo.",
  b10: "So a French speaker hears familiar sounds, in an unfamiliar order. Remember the two voices from the start? Here's the full test. French first: this is Clara, from Switzerland.",
  b12: "And this is Castelline, born and raised in Haiti.",
  b13p: "If you speak French, you probably caught a word here and there. But following her? Most French speakers can't. Tell me in the comments how much you understood.",
  c0: "Then the enslaved rose up and defeated Napoleon's army. So why did the country they built keep running in French?",
  c1: "In seventeen ninety-one, the enslaved people of the north rose up.",
  c2: "Toussaint Louverture, who had himself been enslaved, became the revolution's most famous leader.",
  c2b: "In seventeen ninety-four, France abolished slavery in its colonies. But in eighteen-oh-two, Napoleon sent an army to take back control. Toussaint was captured, and died in a prison in France the next year.",
  c3w: "The last great battle came in November eighteen-oh-three, at Vertières, near Cap-Français. Napoleon's army was defeated.",
  c3: "On the first of January, eighteen-oh-four, at Gonaïves, Jean-Jacques Dessalines declared Haiti independent.",
  c3b: "Haiti became the first independent state created by a successful revolt of enslaved people.",
  c4: "Here's the twist I mentioned. Haiti's Act of Independence was written in French.",
  c4b: "It was drafted by Dessalines's secretary, Louis Boisrond-Tonnerre. But most of the people it freed spoke Creole, not French.",
  c6: "For more than a century and a half, French ran the courts, the government, the schools and the newspapers. Creole was what nearly everyone spoke, at home and in the street.",
  c7: "In nineteen fifty-nine, the linguist Charles Ferguson picked Haiti as one of his four textbook cases of diglossia. One society, two languages. One for power, one for life.",
  c9: "So generations of children who spoke only Creole were taught to read in a language they didn't speak at home. The MIT linguist Michel DeGraff says many ended up parroting French sounds they didn't understand.",
  d0: "For a century and a half, Creole had no place in the law. So how did it end up written into the constitution?",
  d1: "Then, in nineteen seventy-nine, a school reform, known as the Bernard reform, allowed Creole in the classroom. Soon after, its spelling was made official.",
  d1b: "Kreyòl was already being written. In nineteen seventy-five, the writer Frankétienne published Dézafi, usually called the first novel in Haitian Creole.",
  d2: "In nineteen eighty-seven, a new constitution said it plainly. All Haitians are united by a common language: Creole. Creole and French are the official languages. It also called for an academy for Creole, finally created in twenty fourteen.",
  d3b: "Then, in January twenty-ten, the whole world suddenly needed Creole. When the earthquake struck, rescue teams needed it fast. Within days, Microsoft added Haitian Creole to its translation tools.",
  d4: "And Creole travelled. According to US census surveys, close to a million people speak it at home in the United States, many of them in Florida and New York.",
  d5: "Castelline moved to California as a child. Listen to what happened when she went back to Haiti at seventeen.",
  d7: "Blan comes from the French word for white: [fr:fr_blanc] [p:0.6] But in Haitian Creole it also simply means foreigner, whatever your colour.",
  e0: "So, after all that: is Haitian Creole just French that drifted, or a language of its own?",
  e2: "Linguists treat it as a language of its own. And it has relatives: French-based creoles in Louisiana, in Guadeloupe and Martinique, and as far away as Mauritius and the Seychelles.",
  e3: "So why can't most French speakers understand Haiti's language? Because France only gave it the words. The people who built it were hundreds of thousands of Africans and their children, and they put those words together their own way.",
  e4: "Independence freed the people, but kept French on top: in the laws, the schools, the government. Creole carried on anyway, at home, in the street, in novels, and finally in the constitution.",
  e5: "Today it's the one language almost every Haitian shares. As a Haitian proverb puts it: behind the mountains, more mountains. Behind the French words, there was always another language.",
  e6: "So, is it French? Its words say yes. Its grammar and its history say no. And if you want another language story, it's waiting for you right here.",
};
// What the text cards show (keywords only, never the spoken sentence). *word* = red.
const SHORT = {
  h5: "Laws and schools: *French*", h6: "Not French with an accent: *its own language*",
  a3: "*Cap-Français*: “the Paris of the Antilles”", a5: "Built on *slavery*", a6: "*~450k* enslaved · *~30k* white · *~28k* free people of colour", a8: "Just over *half* born in *Africa* (1789)",
  b1: "*Fon* · *Kikongo* · *Igbo* · *Wolof* · and more", b2: "Words: mostly *French* · Grammar: *reshaped*",
  b2b: "*Creole* ← criollo / crioulo: “born in the colonies”", c2b: "*1794*: slavery abolished · *1802*: Napoleon’s army", c3b: "The first state created by a successful *revolt of enslaved people*", d1b: "*1975*: *Dézafi*, the first novel in *Kreyòl*", c3w: "*Vertières*, 1803: Napoleon’s army *defeated*", b3: "*Fon* grammar? Or *French* growing apart? *Debated*", b8: "Mwen *te* manje · M *ap* manje", b9: "La maison → kay *la* · Les livres → liv *yo*",
  c1: "*1791*: the uprising", c4b: "Most of the people it freed spoke *Creole*", c5: "Free country, *French* state", c6: "Power: *French*. Life: *Kreyòl*.",
  c7: "*1959*: Haiti, a classic case of *diglossia*", c8: "French spoken well: *~5–15%* (estimates vary)", c9: "Taught to read in a *language they didn’t speak* at home",
  d1: "*1979*: Creole in *schools* · then an official *spelling*", d3: "*2014*: Akademi Kreyòl Ayisyen", d4: "*~1 million* speak it at home in the *US* (census surveys)",
  a2: "*1697*: the west of the island goes to *France*",
  d3b: "*2010*: Haitian Creole in *Microsoft Translator* within *days*", d7: "*Blan* = white · and *foreigner*", e1: "Words: mostly *French* · Grammar: *its own*", e2: "A family of *French-based creoles*",
  e3: "French words + African languages + generations = *Kreyòl*", e4: "Free people, *French* state · *Kreyòl* carried on",
};
const withSay = (beats) => beats.map((b) => {
  const o = SAY[b.id] ? { ...b, say: SAY[b.id] } : { ...b };
  if (SHORT[b.id] && o.card && (!o.card.type || (o.card.type === "plate" && !o.card.text))) o.card = { ...o.card, text: SHORT[b.id] };
  return o;
});

export default {
  key: "haiti",
  title: "Why Does Haiti Speak a Language Most French People Can't Understand?",
  cardTitle: ["Haiti was a French colony.", "So why can’t French", "speakers understand", "Haitian Creole?"],
  endText: "Which language should we map next?",
  colors: C,
  proj: { rotate: [34, -18], scale: 2600, clip: [[-9000, -7000], [9000, 7000]], near: [-125, 45, -30, 62] },
  clipRegion: "haiti",
  regions: { haiti: { id: "332" }, dr: { id: "214" }, cuba: { id: "192" }, jamaica: { id: "388" }, usa: { id: "840" }, france: { id: "250" },
    spain: { id: "724" }, switzerland: { id: "756" }, benin: { id: "204" }, togo: { id: "768" }, nigeria: { id: "566" }, ghana: { id: "288" }, senegal: { id: "686" },
    angola: { id: "024" }, congo: { id: "178" }, drc: { id: "180" } },
  areas: {},
  places: { cap: [-72.2, 19.76], gonaives: [-72.69, 19.45], pap: [-72.34, 18.54], santo: [-69.9, 18.48], ouidah: [2.09, 6.36], luanda: [13.23, -8.84],
    loango: [11.82, -4.65], dakar: [-17.45, 14.69], miami: [-80.19, 25.76], nyc: [-74.0, 40.71], paris: [2.35, 48.86], nantes: [-1.55, 47.22] },
  rib: { x0: 1450, x1: 2030, segs: [[1492, 1697, "#d9a441", "SPAIN"], [1697, 1804, "#2f5fb0", "FRANCE"], [1804, 2024, "#c8322b", "HAITI"]],
    ticks: [1492, 1697, 1804, 1900, 1987, 2024] },
  thumb: { name: "Haitian Creole", flag: "ht", wojak: "wojaks/isl_haitian.png", tag: "", hook: ["Not", "French?!"], bubble: "Mwen pa konnen!",
    cam: { c: [-71.2, 19.0], h: 4.6 }, bubbleAt: [-73.1, 19.9], fills: { haiti: C.ht, dr: C.grey } },
  thumbMap: { style: "map", tag: "107 YEARS OF FRANCE", hook: ["Still not", "French"], bubble: "Sak pase?", tagColor: C.ht,
    cam: { c: [-71.4, 19.3], h: 5.2 }, fx: 0.62, bubbleAt: [-73.6, 20.35], fills: { haiti: C.ht }, labels: [["HAITI", [-72.25, 19.05]]] },
  thumbAlt: {
    a: { hook: ["Not", "French?!"] },
    b: { hook: ["French", "Can’t Follow?!"] },
    c: { hook: ["So Why", "Kreyòl?!"] },
  },
  music: { // Kevin MacLeod (incompetech.com), CC BY 3.0; one quiet bed per act, silent under recordings
    dir: "incoming/malta3/score",
    acts: { 0: "Long Note Two (ISRC USUAN1100420).mp3", 1: "Teller of the Tales (ISRC USUAN1400020).mp3", 2: "Echoes of Time (ISRC USUAN1300029).mp3",
      3: "Ossuary 6 - Air (ISRC USUAN1500048).mp3", 4: "Mesmerize (ISRC USUAN1500005).mp3", 5: "Long Note Two (ISRC USUAN1100420).mp3" },
  },
  // English lines: LingoDude's translation (Whisper transcription checked by hand; Creole lines approximate).
  clips: {
    claraH: { file: "WIKITONGUES- Clara speaking French.webm", a: 0.1, b: 3.4, name: "FRENCH", place: "Clara, Switzerland", year: "", flag: "fr",
      wojak: "wojaks/it_fra_f.png", label: "French", credit: "Wikitongues · CC BY 3.0", lines: [[0.0, "Hello, my name is Clara, I’m nineteen,"]], nocredit: true },
    casH: { file: "WIKITONGUES- Castelline speaking Haitian Creole.webm", a: 1.1, b: 5.0, name: "HAITIAN CREOLE", place: "Castelline, Haiti · English: our translation", year: "",
      flag: "ht", wojak: "wojaks/isl_haitian.png", label: "Haitian Creole", by: "Wikitongues (speaker Casteline Titus)", credit: "Wikitongues · CC BY-SA 4.0", lines: [[0.0, "Hello, I’m Castelline, from Haiti."]], nocredit: true },
    clara: { file: "WIKITONGUES- Clara speaking French.webm", a: 0.0, b: 11.9, name: "FRENCH", place: "Clara, Neuchâtel, Switzerland", year: "", flag: "fr",
      wojak: "wojaks/it_fra_f.png", label: "French", credit: "Wikitongues · CC BY 3.0",
      lines: [[0.1, "Hello, my name is Clara, I’m nineteen,"], [3.0, "originally from Zaragoza in Spain,"], [6.1, "but now I live in Neuchâtel, in Switzerland,"], [9.0, "a small town in the French-speaking part."], [12.0, "I’m a third-year economics student…"]] },
    cas1: { file: "WIKITONGUES- Castelline speaking Haitian Creole.webm", a: 1.0, b: 24.4, name: "HAITIAN CREOLE", place: "Castelline, from Haiti · English: our translation", year: "",
      flag: "ht", wojak: "wojaks/isl_haitian.png", label: "Haitian Creole", by: "Wikitongues (speaker Casteline Titus)", credit: "Wikitongues · CC BY-SA 4.0",
      lines: [[0.1, "Hello, my name is Castelline, and I’m from Haiti."], [4.0, "I’m telling the story of my life,"], [8.0, "and how I got here, to California,"], [12.0, "where I study, where I live."], [15.0, "I grew up in Haiti,"], [17.0, "in a village outside the town,"], [21.0, "close to the sea."]] },
    cas2: { file: "WIKITONGUES- Castelline speaking Haitian Creole.webm", a: 132.0, b: 155.4, name: "HAITIAN CREOLE", place: "Castelline, back in Haiti at 17 · English: our translation", year: "",
      flag: "ht", wojak: "wojaks/isl_haitian.png", label: "Haitian Creole", by: "Wikitongues (speaker Casteline Titus)", credit: "Wikitongues · CC BY-SA 4.0",
      lines: [[0.1, "When I spoke Creole, I had an American accent."], [3.6, "They called me “diaspora”. They called me “blan”: foreigner."], [11.0, "That was the first time I had that problem,"], [14.0, "because all my life I’d thought I was Haitian."], [18.2, "Every day: rice and beans, fried plantains…"], [21.5, "Haitian in my blood."]] },
  },
  creditsExtra: [
    "Licences: https://creativecommons.org/licenses/by/2.0/ , https://creativecommons.org/licenses/by/3.0/ , https://creativecommons.org/licenses/by-sa/4.0/ , https://creativecommons.org/licenses/by-sa/3.0/",
    "Map data: Natural Earth (public domain) via world-atlas.",
    "English translations of the recordings by LingoDude (approximate).",
  ],
  beats: withSay([
    // ───────── 0. HOOK ─────────
    { id: "hA1", act: 0, cam: ATL, fill: { france: C.fr }, year: null, labels: [["FRANCE", [2.5, 46.5]]], hear: "claraH" },
    { id: "hA2", cam: HISP, fill: { france: null, haiti: C.ht }, labels: [["HAITI", [-72.6, 19.2]]], hear: "casH" },
    { id: "hQ", card: { type: "plate", img: "pl_pap.jpg", cap: "Port-au-Prince", text: "Why can’t French speakers follow *Kreyòl*?" }, readHold: 1.5 },
    { id: "h3", labels: [["HAITI", [-72.6, 19.2]], ["Port-au-Prince", "pap"]], card: { type: "table", caption: "FAMILIAR WORDS · A DIFFERENT LANGUAGE", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["I / me", "moi", "mwen", "fr_moi"], ["not", "pas", "pa", "fr_pas"], ["know", "connaître", "konnen", "fr_connaitre"]] } , shots: [{ at: "fr_pas", cam: { c: [-72.5, 19.0], h: 2.6 } }]},
    { id: "h4", year: "today", card: { type: "plate", img: "pl_papstreet.jpg", cap: "Port-au-Prince · Alex Proimos, CC BY 2.0", text: "*~12–13 million* speakers · almost every Haitian" } },
    { id: "h5", card: { type: "plate", frame: true, tag: "ARCHIVE · NATIONAL PALACE, C. 1900", img: "v6_palais.jpg", cap: "Haiti’s seat of government, around 1900", text: "Laws and schools: *French* · spoken well by *~5–15%*" } , shots: [{ at: "A language that", img: "pl_class.jpg", cap: "Haitian children in class, 2010" }]},
    { id: "h6m", card: { type: "doc3d", img: "doc_1804.jpg", hl: [0.03, 0.0, 0.97, 0.15], kicker: "1 JANUARY 1804 · ACT OF INDEPENDENCE", title: "Which language was it written in?" } },
    { id: "h6t", card: { type: "plate", img: "pl_caphaitien.jpg", cap: "Cap-Haïtien · Rémi Kaupp, CC BY-SA 3.0", text: "Coming up: *Castelline’s* story" } },

    // ───────── 1. THE RICHEST COLONY ─────────
    { id: "a0", bg: { img: "pl_sugar.jpg", cap: "Sugar mill, West Indies" }, act: 1, kicker: "THE SUGAR COLONY", fill: { haiti: null, france: null }, labels: [], card: { type: "chapter", num: 1, title: "The Sugar Colony" } },
    { id: "a2", cam: HISP, year: "1697",  fill: { haiti: C.fr }, labels: [["SAINT-DOMINGUE", [-72.6, 19.15]], ["SANTO DOMINGO", [-70.3, 19.1]]],
      line: { pts: [[-71.75, 19.9], [-71.7, 19.2], [-71.95, 18.6], [-71.7, 18.0]], label: "Border (approx.)" }, card: { text: "x" } , shots: [{ at: 0, img: "v6_columbus.jpg", frame: true, tag: "ARCHIVE · HISPANIOLA, 1492", cap: "Columbus landing on Hispaniola · Theodor de Bry, 1594 · Library of Congress", text: "*1492*: Columbus reaches *Hispaniola*", until: "In sixteen ninety-seven" }, { at: "In sixteen ninety-seven", img: "v6_ryswick.jpg", frame: true, tag: "ARCHIVE · PEACE OF RYSWICK, 1697", cap: "The Peace of Ryswick, 1697 · Barend Wijnveld (1835)", until: "The French called it" }]},
    { id: "a2m", card: { type: "plate", frame: true, tag: "ARCHIVE · FRENCH MAP, 1722", img: "map_delisle.jpg", pos: "50% 55%", cap: "Saint-Domingue on a French map · Guillaume Delisle, 1722" } },
    { id: "a3", line: null, labels: [["Cap-Français", "cap"]], card: { type: "plate", frame: true, tag: "ARCHIVE · CAP-FRANÇAIS, 1791", img: "pl_cap.jpg", pos: "50% 35%", cap: "Cap-Français, the colony’s main port · engraving, 1791" } },
    { id: "a4", year: "1780s", card: { type: "plate", frame: true, tag: "ARCHIVE · WEST INDIES SUGAR MILL", img: "pl_sugar.jpg", cap: "Making sugar in the West Indies · print, Library of Congress", punch: { at: "and sixty percent", x: 50, y: 50, s: 1.35 } } },
    { id: "a5", card: { text: "x" } },
    { id: "a6", year: "1789", card: { text: "x" } , shots: [{ at: "About thirty thousand", img: "v6_brunias.jpg", frame: true, tag: "ARCHIVE · CARIBBEAN MARKET, C. 1780", cap: "Linen market, Dominica, c. 1780 · Agostino Brunias", until: "That's roughly" }]},
    { id: "a8", cam: ATL, year: "1789", fill: { benin: C.af, togo: C.af, nigeria: C.af, ghana: C.af, congo: C.af, drc: C.af, angola: C.af, senegal: C.af },
      card: { type: "plate", frame: true, tag: "ARCHIVE · CUTTING SUGAR CANE", img: "v6_antigua.jpg", cap: "Cutting sugar cane on Antigua, 1823 · William Clark (British Library)" } , shots: [{ at: "By the most recent", img: "pl_brookes.jpg", frame: true, tag: "ARCHIVE · SLAVE SHIP BROOKES, 1789", cap: "The slave ship Brookes, as drawn by abolitionists in 1789", until: "They had grown" }]},

    // ───────── 2. A LANGUAGE IS BORN ─────────
    { id: "b0", act: 2, kicker: "A LANGUAGE IS BORN", year: null, line: null, card: { type: "chapter", num: 2, title: "A Language Is Born" } },
    { id: "b1", cam: AFRICA, labels: [["Fon", [2.3, 9.6]], ["Igbo", [7.6, 6.0]], ["Kikongo", [14.5, -5.5]], ["Wolof", [-15.2, 15.4]]], card: { text: "x" } , shots: [{ at: "Often they couldn", img: "v6_ouidah.jpg", frame: true, tag: "OUIDAH, BENIN", cap: "Ouidah, Benin: a slave-trade port in Fon country · DEGAN Gabin, CC BY-SA 4.0" }]},
    { id: "b2", cam: HISP, fill: { benin: null, togo: null, nigeria: null, ghana: null, congo: null, drc: null, angola: null, senegal: null, haiti: C.fr }, labels: [], card: { text: "x" },
      bubbles: [{ at: [-72.9, 19.6], a: "Kreyòl", b: "a new language" }] , shots: [{ at: "Most of its words", cam: { c: [-72.4, 19.55], h: 1.5 } }, { at: "But the way", cam: { c: [-71.6, 19.0], h: 4.4 } }]},
    { id: "b2b", card: { text: "x" } , shots: [{ at: "It comes from", img: "v6_casta.jpg", frame: true, tag: "ARCHIVE · “CRIOLLO”, 1777", cap: "A casta painting, Mexico, 1777 · Ignacio María Barreda" }]},
    { id: "b3", card: { text: "x" } , shots: [{ at: "Some linguists", cam: { c: [2.3, 9.3], h: 6 } }, { at: "Others, like", img: "v6_degraff.jpg", cap: "Michel DeGraff, MIT, 2010 · MIT OEIT, CC BY 2.0", text: "Michel *DeGraff*: it grew out of *French*" }]},
    { id: "b4", fill: { haiti: C.ht }, card: { type: "plate", img: "pl_taptap.jpg", text: "*Same words*, *new shapes*", cap: "A tap-tap bus, Port-au-Prince · Doron, CC BY-SA 3.0" } },
    { id: "b4b", bg: { img: "pl_pap.jpg", cap: "Port-au-Prince" }, card: { type: "versus", a: ["FRENCH", "moi"], b: ["KREYÒL", "mwen"], caption: "I / ME", bAt: "In Creole" }, readHold: 1.2 },
    { id: "b5", bg: { img: "pl_pap.jpg", cap: "Port-au-Prince" }, card: { type: "versus", a: ["FRENCH", "de l’eau"], b: ["KREYÒL", "dlo"], caption: "WATER", bAt: "Creole turned" }, readHold: 1.2 },
    { id: "b6", bg: { img: "pl_class.jpg", cap: "Haitian children in class, 2010" }, card: { type: "versus", a: ["FRENCH", "l’école"], b: ["KREYÒL", "lekòl"], caption: "SCHOOL", bAt: "The French word" }, readHold: 1.2, shots: [{ at: "The French word", cam: { c: [-72.4, 19.0], h: 2.2 } }] },
    { id: "b7", bg: { img: "pl_papstreet.jpg", cap: "Port-au-Prince" }, card: { type: "versus", a: ["FRENCH", "les amis"], b: ["KREYÒL", "zanmi"], caption: "FRIEND(S)", bAt: "Put the word" }, readHold: 1.2 },
    { id: "b8", bg: { img: "v6_ironmarket.jpg", cap: "Iron Market, Port-au-Prince" }, card: { type: "table", caption: "THE VERB NEVER CHANGES · LITTLE WORDS SHOW TIME", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["I eat", "je mang*e*", "mwen manje", "In French", "Mwen manje"],
      ["you eat", "tu mang*es*", "ou manje", "In French", "Ou manje"],
      ["we eat", "nous mang*eons*", "nou manje", "In French", "Nou manje"],
      ["I ate", "j’ai mangé", "mwen *te* manje", "Mwen te", "Mwen te"],
      ["I’m eating", "je mange", "m *ap* manje", "M ap", "M ap"]] }, readHold: 1.2, shots: [{ at: "Mwen te", cam: { c: [-72.3, 18.6], h: 2.0 } }]},
    { id: "b9", bg: { img: "v6_ironmarket.jpg", cap: "Iron Market, Port-au-Prince" }, card: { type: "table", caption: "THE WORD FOR “THE” GOES AFTER THE NOUN", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["the house", "*la* maison", "kay *la*", "House", "In Creole: kay"],
      ["the books", "*les* livres", "liv *yo*", "Books", "In Creole: liv"]] }, readHold: 1.2, shots: [{ at: "Books", cam: { c: [-72.6, 19.3], h: 3.0 } }]},
    { id: "b10", cam: { c: [4.5, 46.6], h: 9 }, fill: { france: C.fr, switzerland: C.fr }, labels: [["FRANCE", [1.5, 47.9]], ["Switzerland", [8.2, 46.9]]], card: { text: "*French*: Clara, from Switzerland" } , shots: [{ at: "Remember the two", cam: { c: [6.9, 47.0], h: 3 } }, { at: "French first", img: "v6_neuchatel.jpg", frame: true, tag: "NEUCHÂTEL, SWITZERLAND", cap: "Neuchâtel, Switzerland · Espirat, CC BY-SA 4.0" }]},
    { id: "b11", hear: "clara" },
    { id: "b12", cam: HISP, fill: { france: null, switzerland: null }, labels: [["HAITI", [-72.6, 19.2]]], card: { text: "*Kreyòl*: Castelline, from Haiti" } },
    { id: "b13", hear: "cas1" },
    { id: "b13p", card: { text: "How much did *you* understand?" } , shots: [{ at: "But following", cam: { c: [-72.6, 19.0], h: 2.8 } }]},

    // ───────── 3. 1804 ─────────
    { id: "c0", midroll: true, act: 3, kicker: "1804", labels: [], card: { type: "chapter", num: 3, title: "Free, but in French" } },
    { id: "c1", cam: NORTH, year: "1791", fill: { haiti: C.fr }, labels: [["Cap-Français", "cap"]], card: { type: "tl" }, tl: [{ at: 0, year: "1791", label: "The enslaved rise up · *Cap-Français* burns, 1793", img: "pl_incendie.jpg", focus: [50, 40, 1.9] }] },
    { id: "c2", card: { type: "tl" }, tl: [{ at: 0, year: "1790s", label: "*Toussaint Louverture* leads the revolution", img: "p_toussaint.jpg", focus: [50, 28, 1.45] }] },
    { id: "c2b", year: "1794", card: { type: "tl" }, tl: [{ at: 0, year: "1794", label: "France *abolishes slavery*", img: "v6_decree.jpg", focus: [50, 30, 1.7] }, { at: "But in eighteen", year: "1802", label: "*Napoleon* sends an army", img: "v6_bonaparte.jpg", focus: [50, 22, 1.6] }, { at: "Toussaint was", year: "1803", label: "Toussaint dies in a *French prison*", img: "v6_joux.jpg", focus: [50, 45, 1.3] }] },
    { id: "c3w", year: "1803", card: { type: "tl" }, tl: [{ at: 0, year: "Nov. 1803", label: "*Vertières*: Napoleon’s army defeated", img: "pl_raffet.jpg", focus: [50, 45, 1.35] }] },
    { id: "c3", cam: HAITI, year: "1804", fill: { haiti: C.ht }, labels: [["Gonaïves", "gonaives"]], card: { type: "tl" }, tl: [{ at: 0, year: "1 Jan. 1804", label: "*Dessalines* declares *independence*", img: "p_dessalines.jpg", focus: [50, 35, 1.4] }] },
    { id: "c3b", card: { text: "x" } },
    { id: "c4", card: { type: "doc3d", img: "doc_1804.jpg", hl: [0.03, 0.0, 0.97, 0.15], kicker: "1 JANUARY 1804 · ACT OF INDEPENDENCE", title: "“Liberté ou la mort”: written in French" } },
    { id: "c4b", card: { text: "x" } },
    { id: "c6", year: "1804–1970s", card: { type: "plate", frame: true, tag: "ARCHIVE · LE NOUVELLISTE", img: "v6_nouvelliste.jpg", cap: "Le Nouvelliste, a French-language Haitian newspaper (first issue)" }, shots: [{ at: "Creole was what", img: "pl_papstreet.jpg", cap: "Port-au-Prince · Alex Proimos, CC BY 2.0" }] },
    { id: "c7", year: "1959", card: { type: "plate", frame: true, tag: "ARCHIVE · PORT-AU-PRINCE, EARLY 1900S", img: "pl_market_old.jpg", cap: "Central Market, Port-au-Prince, early 1900s" }, shots: [{ at: "One society", img: "v6_ironmarket.jpg", cap: "The Iron Market, Port-au-Prince · Stefan Krasowski, CC BY 2.0" }] },
    { id: "c9", card: { type: "plate", img: "pl_class.jpg", cap: "Haitian children in class, 2010", punch: { at: "The MIT linguist", x: 35, y: 70, s: 1.5 } } },

    // ───────── 4. KREYÒL TAKES ITS PLACE ─────────
    { id: "d0", midroll: true, act: 4, kicker: "KREYÒL TAKES ITS PLACE", year: null, card: { type: "chapter", num: 4, title: "Kreyòl Takes Its Place" } },
    { id: "d1b", year: "1975", card: { text: "x" } , shots: [{ at: "In nineteen seventy-five", img: "v6_franketienne.jpg", cap: "Frankétienne in front of his painting, 2010 · Manuelcasanovafernandez, CC BY-SA 4.0" }]},
    { id: "d1", cam: HISP, year: "1979", card: { type: "plate", img: "pl_school.jpg", cap: "Haitian students at their school, 2009", punch: { at: "Soon after", x: 55, y: 60, s: 1.4 } } },
    { id: "d2", year: "1987", card: { type: "plate", img: "v6_crowd.jpg", quote: "All Haitians are united by a common language: *Creole*. Creole and French are the official languages.", by: "Constitution of Haiti, 1987 · Article 5", cap: "Port-au-Prince · Stefan Krasowski, CC BY 2.0", punch: { at: "Creole and French are", x: 50, y: 55, s: 1.3 } }, shots: [{ at: "It also called", img: "v6_crowd.jpg", pos: "30% 50%", text: "*2014*: Akademi Kreyòl Ayisyen", cap: "Port-au-Prince · Stefan Krasowski, CC BY 2.0", punch: { at: "finally created", x: 40, y: 50, s: 1.25 } }] },
    { id: "d3b", year: "2010", card: { type: "plate", img: "pl_palace.jpg", cap: "The National Palace after the earthquake · Logan Abassi/UNDP, CC BY 2.0" }, shots: [{ at: "rescue teams", img: "v6_comfort.jpg", cap: "A Haitian-born US Navy sailor speaks Creole aboard USNS Comfort, 2010 · U.S. Navy, PD" }] },
    { id: "d4", year: "today", card: { type: "plate", img: "pl_littlehaiti.jpg", cap: "Little Haiti, Miami · Averette, CC BY 3.0" } , shots: [{ at: "many of them", img: "v6_newkirk.jpg", cap: "Little Haiti, Brooklyn, New York · Kidfly182, CC BY-SA 4.0" }]},
    { id: "d5", cam: USA, fill: { usa: C.us }, labels: [["Miami", "miami"], ["New York", "nyc"]],
      walk: [{ from: "pap", to: "miami", n: 3, color: C.ht }, { from: "pap", to: "nyc", n: 3, color: C.ht }], card: { text: "*Castelline* goes back to *Haiti*" } },
    { id: "d6", hear: "cas2" },
    { id: "d7", bg: { img: "pl_caphaitien.jpg", cap: "Cap-Haïtien" }, cam: HISP, fill: { usa: null }, labels: [], card: { text: "x" }, shots: [{ at: "But in Haitian", img: "pl_caphaitien.jpg", cap: "Cap-Haïtien" }] },

    // ───────── 5. SO, IS IT FRENCH? ─────────
    { id: "e0", act: 5, kicker: "SO, IS IT FRENCH?", year: null, card: { type: "chapter", num: 5, title: "So, Is It French?" } },
    { id: "e2", cam: CREOLES, fill: { haiti: C.ht, france: null }, labels: [["Louisiana", [-91.5, 29.2]], ["Guadeloupe · Martinique", [-66.5, 15.2]], ["HAITI", [-72.6, 20.1]]],
      card: { text: "x" } , shots: [{ at: "and as far away", img: "v6_portlouis.jpg", cap: "Port Louis, Mauritius · Ifeatu Nnaobi, CC BY-SA 4.0", text: "*Mauritius*: another French-based creole" }]},
    { id: "e3", cam: HISP, fill: { france: null }, labels: [], card: { type: "plate", img: "v6_ironmarket.jpg", pos: "50% 60%", cap: "The Iron Market, Port-au-Prince · Stefan Krasowski, CC BY 2.0" }, shots: [{ at: "The people who built", img: "v6_griot.jpg", cap: "Griot, a Haitian dish · Lëa-Kim Châteauneuf, CC BY-SA 4.0" }] },
    { id: "e4", card: { type: "plate", img: "pl_jacmel.jpg", cap: "Kanaval in Jacmel · HOPE Art, CC BY 2.0" } , shots: [{ at: "Creole carried on", img: "v6_kanaval5.jpg", cap: "Kanaval in Jacmel · HOPE Art, CC BY 2.0" }]},
    { id: "e5", card: { type: "plate", img: "v6_milot.jpg", quote: "*Dèyè mòn, gen mòn.*", by: "“Behind the mountains, more mountains” · Haitian proverb", cap: "Mountains above Milot, northern Haiti · Phelony13, CC BY-SA 4.0", punch: { at: "Behind the French", x: 50, y: 45, s: 1.3 } } },
    { id: "e6", year: null, kicker: null, icons: [], card: { type: "end" } },
  ]),
};
