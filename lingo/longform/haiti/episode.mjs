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
  h1: "Here's how you write I don't know, in French.",
  h2: "And this is how millions of Haitians say it. Mwen pa konnen.",
  h3: "Some of the words are clearly French. Me, [fr:fr_moi] not, [fr:fr_pas] to know. [fr:fr_connaitre] But put a French speaker in a conversation in Port-au-Prince, and they get lost fast.",
  h3b: "In a few minutes, you'll hear a real French speaker and a real Haitian speaker, one after the other. See how much you can follow.",
  h4: "Haitian Creole, Kreyòl, has around twelve to thirteen million speakers. That makes it one of the biggest creole languages in the world.",
  h5: "And yet for most of the two centuries after independence, the language of its laws and its schools was French. A language that, by most estimates, only a minority of Haitians speak well.",
  h6: "I used to think Haitian Creole was basically French with an accent. It isn't. Linguists generally agree the two aren't mutually intelligible. It's its own language.",
  h6m: "And the document that founded the country? It wasn't written in the language its people spoke.",
  h7: "So how did a French colony end up speaking a language French people can't follow?",
  a0: "It starts with sugar.",
  a1: "Columbus reached the island of Hispaniola in fourteen ninety-two, and Spain claimed it. But by the sixteen-hundreds, French settlers and buccaneers had taken hold of its western part.",
  a2: "In sixteen ninety-seven, the Treaty of Ryswick ended a European war, and Spain accepted French control of the west of the island. The French called it Saint-Domingue.",
  a2m: "Within a century, it was one of the richest colonies on Earth.",
  a3: "Its main port, Cap-Français, was nicknamed the Paris of the Antilles.",
  a4: "By the seventeen-eighties, by one estimate, it produced about forty percent of the sugar and sixty percent of the coffee consumed in Europe.",
  a5: "That wealth was built on slavery.",
  a6: "In seventeen eighty-nine, roughly four hundred and fifty thousand people were enslaved in Saint-Domingue. About thirty thousand were white, and about twenty-eight thousand were free people of colour.",
  a7: "France's Code Noir, first issued in sixteen eighty-five, set the rules of slavery in its colonies.",
  a8: "The plantations worked people to death, and planters kept buying more captives from Africa to replace them. By the most recent estimate, just over half of the enslaved in seventeen eighty-nine had been born in Africa.",
  b0: "Now think about what that means for language.",
  b1: "People arrived speaking Fon, Kikongo, Igbo, Wolof, and many other languages. Often they couldn't understand each other. And the people giving orders spoke French.",
  b2: "So a new shared language took shape. Most of its words came from French, the everyday French spoken in the colony. But the way those words fit together changed.",
  b2b: "Even the word creole tells the story. It comes from Spanish criollo and Portuguese crioulo: someone born and raised in the colonies.",
  b3: "Exactly how is still debated. The linguist Claire Lefebvre argued that much of its grammar mirrors Fon, from today's Benin. Michel DeGraff and others reject that, and argue it developed the way other languages develop from their ancestors.",
  b4: "What nobody disputes is the result. Listen to what happened to the French words.",
  b4b: "Even the word for I. French [fr:fr_moi] became mwen.",
  b5: "Water. In French, some water is [fr:fr_deleau] Creole turned that into one word. Dlo.",
  b6: "School, in French: [fr:fr_ecole] The French word for the became part of the word. Lekòl.",
  b7: "Friends: [fr:fr_amis] Put the word for the in front, and a z sound links the two. Creole kept that z. Zanmi.",
  b8: "Then the grammar. In French, the verb usually changes with the person. In Creole it stays the same. Mwen manje. Ou manje. Nou manje. And time is shown by little words in front. Mwen te manje. M ap manje.",
  b9: "And the word for the goes after the noun. House, [fr:fr_maison] The house: kay la. Books, [fr:fr_livres] The books: liv yo.",
  b10: "So a French speaker hears familiar sounds, in an unfamiliar order. Now, the test I promised. Here's French first. This is Clara, a French speaker from Switzerland.",
  b12: "And this is Castelline, born and raised in Haiti.",
  c0: "Then came the revolution.",
  c1: "In seventeen ninety-one, the enslaved people of the north rose up.",
  c2: "Toussaint Louverture, who had himself been enslaved, became the revolution's most famous leader.",
  c2b: "In seventeen ninety-four, France abolished slavery in its colonies. But in eighteen-oh-two, Napoleon sent an army to take back control. Toussaint was captured, and died in a prison in France the next year.",
  c3w: "The last great battle came in November eighteen-oh-three, at Vertières, near Cap-Français. Napoleon's army was defeated.",
  c3: "On the first of January, eighteen-oh-four, at Gonaïves, Jean-Jacques Dessalines declared Haiti independent.",
  c3b: "Haiti became the first independent nation founded by people who had freed themselves from slavery.",
  c4: "Here's the twist I mentioned. Haiti's Act of Independence was written in French.",
  c4b: "It was drafted by Dessalines's secretary, Louis Boisrond-Tonnerre. But most of the people it freed spoke Creole, not French.",
  c5: "The country was free. But the language of its state was still the language of the colony.",
  c6: "For more than a century and a half, French ran the courts, the government, the schools and the newspapers. Creole was what nearly everyone spoke, at home and in the street.",
  c7: "In nineteen fifty-nine, the linguist Charles Ferguson picked Haiti as one of his four textbook cases of diglossia. One society, two languages. One for power, one for life.",
  c8: "Estimates of how many Haitians speak French well run from about five to fifteen percent, depending on who's counting.",
  c9: "So for generations, many children who spoke only Creole were taught to read in French, a language they didn't speak at home.",
  d0: "Then the balance started to shift.",
  d1: "In nineteen seventy-nine, a school reform, known as the Bernard reform, allowed Creole in the classroom, and its spelling was standardised.",
  d1b: "And Kreyòl was being written. In nineteen seventy-five, the writer Frankétienne published Dézafi, usually called the first novel in Haitian Creole.",
  d2: "In nineteen eighty-seven, a new constitution said it plainly. All Haitians are united by a common language: Creole. Creole and French are the official languages.",
  d3: "The same constitution called for an academy for the Creole language. It was finally created in twenty fourteen.",
  d3b: "And when the earthquake struck in January twenty-ten, rescue teams needed Creole fast. Within days, Microsoft added Haitian Creole to its translation tools.",
  d4: "And Creole travelled. According to US census surveys, close to a million people speak it at home in the United States, many of them in Florida and New York.",
  d5: "Castelline moved to California as a child. Listen to what happened when she went back to Haiti at seventeen.",
  d7: "Blan comes from the French word for white, [fr:fr_blanc] But in Haitian Creole it also simply means foreigner, whatever your colour.",
  e0: "So, is it French?",
  e1: "Most of its words came from French. But its grammar works its own way, and a French speaker can't simply follow along.",
  e2: "Linguists treat it as a language of its own. And it has relatives: French-based creoles in Louisiana, in Guadeloupe and Martinique, and as far away as Mauritius and the Seychelles.",
  e2b: "Even the name Haiti is said to come from the island's first people, the Taíno. Ayiti: land of high mountains. And a famous Kreyòl proverb says: Dèyè mòn, gen mòn. Behind the mountains, more mountains.",
  e3: "French gave most of the words. The people of Saint-Domingue, speaking dozens of African languages, made them into something new.",
  e4: "The colony ran on French. The people built Kreyòl. And two centuries after independence, it's the one language almost every Haitian shares.",
  e5: "So, is Haitian Creole French? Its words say French. Its grammar says a language of its own. What do you think? Tell me in the comments.",
  e6: "Thanks for watching. And if you want another language story, there's one waiting for you right here.",
};
// What the text cards show (keywords only, never the spoken sentence). *word* = red.
const SHORT = {
  h5: "Laws and schools: *French*", h6: "Not French with an accent: *its own language*",
  a1: "*1492*: Hispaniola", a2: "*1697*: Treaty of Ryswick", a4: "*~40%* of Europe’s sugar · *~60%* of its coffee (one estimate)",
  a3: "*Cap-Français*: “the Paris of the Antilles”", a5: "Built on *slavery*", a6: "*~450k* enslaved · *~30k* white · *~28k* free people of colour", a8: "Just over *half* born in *Africa* (1789)",
  b1: "*Fon* · *Kikongo* · *Igbo* · *Wolof* · and more", b2: "Words: mostly *French* · Grammar: *reshaped*",
  b2b: "*Creole* ← criollo / crioulo: “born in the colonies”", c2b: "*1794*: slavery abolished · *1802*: Napoleon’s army", c3b: "The first country born from a *slave revolt*", d1b: "*1975*: *Dézafi*, the first novel in *Kreyòl*", c3w: "*Vertières*, 1803: Napoleon’s army *defeated*", b3: "*Fon* grammar? Or *French* growing apart? *Debated*", b8: "Mwen *te* manje · M *ap* manje", b9: "La maison → kay *la* · Les livres → liv *yo*",
  c1: "*1791*: the uprising", c4b: "Most of the people it freed spoke *Creole*", c5: "Free country, *French* state", c6: "Power: *French*. Life: *Kreyòl*.",
  c7: "*1959*: Haiti, a classic case of *diglossia*", c8: "French spoken well: *~5–15%* (estimates vary)", c9: "Taught to read in a *language they didn’t speak* at home",
  d1: "*1979*: Creole in *schools*", d3: "*2014*: Akademi Kreyòl Ayisyen", d4: "*~1 million* speak it at home in the *US* (census surveys)",
  d3b: "*2010*: Haitian Creole in *Microsoft Translator* within *days*", d7: "*Blan* = white · and *foreigner*", e1: "Words: mostly *French* · Grammar: *its own*", e2: "A family of *French-based creoles*",
  e3: "Made into *something new*", e4: "The one language *almost every Haitian shares*",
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
    spain: { id: "724" }, benin: { id: "204" }, togo: { id: "768" }, nigeria: { id: "566" }, ghana: { id: "288" }, senegal: { id: "686" },
    angola: { id: "024" }, congo: { id: "178" }, drc: { id: "180" } },
  areas: {},
  places: { cap: [-72.2, 19.76], gonaives: [-72.69, 19.45], pap: [-72.34, 18.54], santo: [-69.9, 18.48], ouidah: [2.09, 6.36], luanda: [13.23, -8.84],
    loango: [11.82, -4.65], dakar: [-17.45, 14.69], miami: [-80.19, 25.76], nyc: [-74.0, 40.71], paris: [2.35, 48.86], nantes: [-1.55, 47.22] },
  rib: { x0: 1450, x1: 2030, segs: [[1492, 1697, "#d9a441", "SPAIN"], [1697, 1804, "#2f5fb0", "FRANCE"], [1804, 2024, "#c8322b", "HAITI"]],
    ticks: [1492, 1697, 1804, 1900, 1987, 2024] },
  thumb: { name: "Haitian Creole", flag: "ht", wojak: "wojaks/isl_haitian.png", tag: "", hook: ["Not", "French?!"], bubble: "Mwen pa konnen!",
    cam: { c: [-71.2, 19.0], h: 4.6 }, bubbleAt: [-73.1, 19.9], fills: { haiti: C.ht, dr: C.grey } },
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
    clara: { file: "WIKITONGUES- Clara speaking French.webm", a: 0.0, b: 16.9, name: "FRENCH", place: "Clara, Neuchâtel, Switzerland", year: "", flag: "fr",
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
    { id: "h1", act: 0, cam: ATL, fill: { france: C.fr }, year: null, labels: [["FRANCE", [2.5, 46.5]]],
      card: { text: "*Je ne sais pas.* (French: “I don’t know.”)" }, readHold: 2.5 },
    { id: "h2", fill: { haiti: C.ht }, labels: [["FRANCE", [2.5, 46.5]], ["HAITI", [-72.5, 21.5]]],
      card: { text: "*Mwen pa konnen.* (Haitian Creole: “I don’t know.”)" }, readHold: 2.5 },
    { id: "h3", cam: HISP, labels: [["HAITI", [-72.6, 19.2]], ["Port-au-Prince", "pap"]], card: { type: "table", caption: "FAMILIAR WORDS · A DIFFERENT LANGUAGE", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["I / me", "moi", "mwen", "fr_moi"], ["not", "pas", "pa", "fr_pas"], ["know", "connaître", "konnen", "fr_connaitre"]] } },
    { id: "h3b", card: { text: "Coming up: *real* French and *real* Kreyòl speakers" } },
    { id: "h4", year: "today", card: { type: "number", from: 0, to: 13, dec: 0, prefix: "~", suffix: "M", caption: "Haitian Creole speakers (est. 12–13 million)" } },
    { id: "h5", icons: ICONS_HT, card: { text: "x" } },
    { id: "h6", card: { text: "x" } },
    { id: "h6m", icons: [], card: { type: "portrait", mystery: true, name: "Which language?", role: "*More on it soon*" } },
    { id: "h7", card: { type: "title" }, readHold: 2.0 },

    // ───────── 1. THE RICHEST COLONY ─────────
    { id: "a0", act: 1, kicker: "THE SUGAR COLONY", fill: { haiti: null, france: null }, labels: [], card: { type: "chapter", num: 1, title: "The Sugar Colony" } },
    { id: "a1", cam: CARIB, year: "1492", fill: { haiti: C.es, dr: C.es }, labels: [["HISPANIOLA", [-71.2, 20.3]], ["CUBA", [-78.5, 22.2]], ["JAMAICA", [-77.4, 18.6]]], card: { text: "x" } },
    { id: "a2", cam: HISP, year: "1697", fill: { haiti: C.fr }, labels: [["SAINT-DOMINGUE", [-72.6, 19.15]], ["SANTO DOMINGO", [-70.3, 19.1]]],
      line: { pts: [[-71.75, 19.9], [-71.7, 19.2], [-71.95, 18.6], [-71.7, 18.0]], label: "Border (approx.)" }, card: { text: "x" } },
    { id: "a2m", card: { type: "plate", frame: true, tag: "ARCHIVE · FRENCH MAP, 1722", img: "map_delisle.jpg", pos: "50% 55%", cap: "Saint-Domingue on a French map · Guillaume Delisle, 1722" } },
    { id: "a3", line: null, labels: [["Cap-Français", "cap"]], card: { type: "plate", frame: true, tag: "ARCHIVE · CAP-FRANÇAIS, 1791", img: "pl_cap.jpg", pos: "50% 35%", cap: "Cap-Français, the colony’s main port · engraving, 1791" } },
    { id: "a4", year: "1780s", card: { type: "plate", frame: true, tag: "ARCHIVE · WEST INDIES SUGAR MILL", img: "pl_sugar.jpg", cap: "Making sugar in the West Indies · print, Library of Congress" } },
    { id: "a5", card: { text: "x" } },
    { id: "a6", year: "1789", card: { text: "x" } },
    { id: "a7", year: "1685", card: { type: "doc3d", img: "doc_codenoir.png", hl: [0.12, 0.1, 0.88, 0.3], kicker: "LE CODE NOIR · 1685 (EDITION OF 1735)", title: "France’s rules for slavery in its colonies" } },
    { id: "a8", cam: ATL, year: "1789", fill: { benin: C.af, togo: C.af, nigeria: C.af, ghana: C.af, congo: C.af, drc: C.af, angola: C.af, senegal: C.af },
      card: { type: "plate", frame: true, tag: "ARCHIVE · SLAVE SHIP BROOKES, 1789", img: "pl_brookes.jpg", cap: "The slave ship Brookes, as drawn by abolitionists in 1789" } },

    // ───────── 2. A LANGUAGE IS BORN ─────────
    { id: "b0", act: 2, kicker: "A LANGUAGE IS BORN", year: null, line: null, card: { type: "chapter", num: 2, title: "A Language Is Born" } },
    { id: "b1", cam: AFRICA, labels: [["Fon", [2.3, 9.6]], ["Igbo", [7.6, 6.0]], ["Kikongo", [14.5, -5.5]], ["Wolof", [-15.2, 15.4]]], card: { text: "x" } },
    { id: "b2", cam: HISP, fill: { benin: null, togo: null, nigeria: null, ghana: null, congo: null, drc: null, angola: null, senegal: null, haiti: C.fr }, labels: [], card: { text: "x" },
      bubbles: [{ at: [-72.9, 19.6], a: "Kreyòl", b: "a new language" }] },
    { id: "b2b", card: { text: "x" } },
    { id: "b3", card: { text: "x" } },
    { id: "b4", fill: { haiti: C.ht }, card: { text: "*Same words*, *new shapes*" } },
    { id: "b4b", card: { type: "versus", a: ["FRENCH", "moi"], b: ["KREYÒL", "mwen"], caption: "I / ME" } },
    { id: "b5", card: { type: "versus", a: ["FRENCH", "de l’eau"], b: ["KREYÒL", "dlo"], caption: "WATER" } },
    { id: "b6", card: { type: "versus", a: ["FRENCH", "l’école"], b: ["KREYÒL", "lekòl"], caption: "SCHOOL" } },
    { id: "b7", card: { type: "versus", a: ["FRENCH", "les amis"], b: ["KREYÒL", "zanmi"], caption: "FRIEND(S)" } },
    { id: "b8", card: { type: "table", caption: "THE VERB NEVER CHANGES · LITTLE WORDS SHOW TIME", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["I eat", "je mang*e*", "mwen manje", "In French", "Mwen manje"],
      ["you eat", "tu mang*es*", "ou manje", "In French", "Ou manje"],
      ["we eat", "nous mang*eons*", "nou manje", "In French", "Nou manje"],
      ["I ate", "j’ai mangé", "mwen *te* manje", "Mwen te", "Mwen te"],
      ["I’m eating", "je mange", "m *ap* manje", "M ap", "M ap"]] } },
    { id: "b9", card: { type: "table", caption: "THE WORD FOR “THE” GOES AFTER THE NOUN", head: ["", "FRENCH", "KREYÒL"], rows: [
      ["the house", "*la* maison", "kay *la*", "House", "kay la"],
      ["the books", "*les* livres", "liv *yo*", "Books", "liv yo"]] } },
    { id: "b10", cam: ATL, fill: { france: C.fr }, labels: [["FRANCE", [2.5, 46.5]], ["Switzerland", [8.2, 46.8]]], card: { text: "*French*: Clara, from Switzerland" } },
    { id: "b11", hear: "clara" },
    { id: "b12", cam: HISP, fill: { france: null }, labels: [["HAITI", [-72.6, 19.2]]], card: { text: "*Kreyòl*: Castelline, from Haiti" } },
    { id: "b13", hear: "cas1", midroll: true },

    // ───────── 3. 1804 ─────────
    { id: "c0", act: 3, kicker: "1804", labels: [], card: { type: "chapter", num: 3, title: "Free, but in French" } },
    { id: "c1", cam: NORTH, year: "1791", fill: { haiti: C.fr }, labels: [["Cap-Français", "cap"]], card: { type: "plate", frame: true, tag: "ARCHIVE · CAP-FRANÇAIS, 1793", img: "pl_incendie.jpg", cap: "Cap-Français burning during the revolution (1793) · Berthault" } },
    { id: "c2", card: { type: "portrait", img: "p_toussaint.jpg", pos: "50% 30%", name: "Toussaint Louverture", role: "Leader of the *revolution*" } },
    { id: "c2b", year: "1794", card: { text: "x" } },
    { id: "c3w", year: "1803", card: { type: "plate", frame: true, tag: "ARCHIVE · NAPOLEON’S WAR, 1802–1803", img: "pl_raffet.jpg", cap: "Fighting Napoleon’s army, 1802–1803 · Auguste Raffet" } },
    { id: "c3", cam: HAITI, year: "1804", fill: { haiti: C.ht }, labels: [["Gonaïves", "gonaives"]], card: { type: "portrait", img: "p_dessalines.jpg", pos: "50% 45%", name: "Jean-Jacques Dessalines", role: "Declared *independence*, 1804" } },
    { id: "c3b", card: { text: "x" } },
    { id: "c4", card: { type: "doc3d", img: "doc_1804.jpg", hl: [0.04, 0.0, 0.96, 0.11], kicker: "1 JANUARY 1804 · ACT OF INDEPENDENCE", title: "“Liberté ou la mort”: written in French" } },
    { id: "c4b", card: { text: "x" } },
    { id: "c5", card: { type: "plate", img: "pl_citadelle.jpg", cap: "Citadelle Laferrière, built after independence, northern Haiti" } },
    { id: "c6", year: "1804–1970s", card: { type: "plate", img: "pl_papstreet.jpg", cap: "Port-au-Prince · Alex Proimos, CC BY 2.0" } },
    { id: "c7", year: "1959", card: { type: "plate", frame: true, tag: "ARCHIVE · PORT-AU-PRINCE, EARLY 1900S", img: "pl_market_old.jpg", cap: "Central Market, Port-au-Prince, early 1900s" } },
    { id: "c8", year: "today", card: { type: "plate", img: "pl_taptap.jpg", cap: "Tap-tap bus, Port-au-Prince · Doron, CC BY-SA 3.0" } },
    { id: "c9", card: { type: "plate", img: "pl_class.jpg", cap: "Haitian children in class, 2010" }, midroll: true },

    // ───────── 4. KREYÒL TAKES ITS PLACE ─────────
    { id: "d0", act: 4, kicker: "KREYÒL TAKES ITS PLACE", year: null, card: { type: "chapter", num: 4, title: "Kreyòl Takes Its Place" } },
    { id: "d1", cam: HISP, year: "1979", card: { type: "plate", img: "pl_school.jpg", cap: "Haitian students at their school, 2009" } },
    { id: "d1b", year: "1975", card: { text: "x" } },
    { id: "d2", year: "1987", card: { type: "plate", img: "pl_papstreet.jpg", quote: "All Haitians are united by a common language: *Creole*. Creole and French are the official languages.", by: "Constitution of Haiti, 1987 · Article 5", cap: "Port-au-Prince · Alex Proimos, CC BY 2.0" } },
    { id: "d3", year: "2014", card: { text: "x" } },
    { id: "d3b", year: "2010", card: { type: "plate", img: "pl_palace.jpg", cap: "The National Palace after the earthquake · Logan Abassi/UNDP, CC BY 2.0" } },
    { id: "d4", year: "today", card: { type: "plate", img: "pl_littlehaiti.jpg", cap: "Little Haiti, Miami · Averette, CC BY 3.0" } },
    { id: "d5", cam: USA, fill: { usa: C.us }, labels: [["Miami", "miami"], ["New York", "nyc"]],
      walk: [{ from: "pap", to: "miami", n: 3, color: C.ht }, { from: "pap", to: "nyc", n: 3, color: C.ht }], card: { text: "*Castelline* goes back to *Haiti*" } },
    { id: "d6", hear: "cas2" },
    { id: "d7", cam: HISP, fill: { usa: null }, labels: [], card: { text: "x" } },

    // ───────── 5. SO, IS IT FRENCH? ─────────
    { id: "e0", act: 5, kicker: "SO, IS IT FRENCH?", year: null, card: { type: "chapter", num: 5, title: "So, Is It French?" } },
    { id: "e1", cam: ATL, fill: { france: C.fr, haiti: C.ht }, labels: [["FRANCE", [2.5, 46.5]], ["HAITI", [-72.5, 21.5]]], card: { text: "x" } },
    { id: "e2", cam: CREOLES, fill: { haiti: C.ht, france: null }, labels: [["Louisiana", [-91.5, 29.2]], ["Guadeloupe · Martinique", [-66.5, 15.2]], ["HAITI", [-72.6, 20.1]]],
      card: { text: "x" } },
    { id: "e2b", card: { type: "plate", img: "pl_citadelle.jpg", quote: "*Dèyè mòn, gen mòn.*", by: "“Behind the mountains, more mountains” · Haitian proverb", cap: "Northern Haiti’s mountains, from the Citadelle" } },
    { id: "e3", cam: HISP, fill: { france: null }, labels: [], card: { type: "plate", img: "pl_caphaitien.jpg", cap: "Cap-Haïtien today, once Cap-Français · Rémi Kaupp, CC BY-SA 3.0" } },
    { id: "e4", card: { type: "plate", img: "pl_jacmel.jpg", cap: "Kanaval in Jacmel · HOPE Art, CC BY 2.0" } },
    { id: "e5", card: { type: "plate", img: "pl_pap.jpg", cap: "Port-au-Prince" } },
    { id: "e6", year: null, kicker: null, icons: [], card: { type: "end" } },
  ]),
};
