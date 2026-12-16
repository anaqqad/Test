// Scripts for the four videos. Facts are kept conservative (ranges, "fewer than") where sources disagree.
// audio: {file, start?} one Commons recording (start "auto" = first stretch that is not English),
//        {ll: iso639-3, words?: [...], n?} Lingua Libre word recordings, {seq: [File names]} short clips in a row.
// flag: ISO 3166 code from flag-icons, or a custom key from FLAGS in render.mjs, or null.

export const CHANNEL = "LingoDude";

const F = (o) => ({ fem: true, ...o });

export const VIDEOS = {
  // ------------------------------------------------------------------ 1
  extinct: {
    title: "Nearly Extinct Languages be like…",
    part: "",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Wymysorys", flag: "pl", speakers: "~20", scene: "village", loc: [49.9, 19.15, "Wilamowice, Poland"],
        char: F({ skin: "pale", hair: "braids", hairColor: "blonde", hat: { type: "headscarf", color: "#b5302a", color2: "#f1d36b" }, outfit: { type: "dress", color: "#1f4e8c", color2: "#f2c94c", trim: "#c0392b", pattern: "stripes" }, expression: "smile" }),
        cards: [
          "Wymysorys is a Germanic language spoken in one small town in southern Poland, Wilamowice. It is thought to come from settlers who arrived in the Middle Ages.",
          "After World War II the communist authorities banned it. Speakers were punished, and families stopped passing it on to their children.",
          "Only around 20 elderly native speakers remain, but a revival led by young locals like Tymoteusz Król means kids are learning it again.",
        ],
        audio: { file: "Helka 20120104 Wym.webm", start: "auto", voice: "f" },
      },
      {
        name: "Kusunda", flag: "np", speakers: "~1", scene: "himalaya", loc: [28.2, 82.6, "Western Nepal"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", hat: { type: "headscarf", color: "#9b2335", color2: "#f2c94c" }, outfit: { type: "wrap", color: "#7a2e2e", color2: "#c8553d", trim: "#f2c94c" }, earrings: "#e9c46a", expression: "neutral" }),
        cards: [
          "Kusunda is a language isolate from Nepal: it is not related to any other language on Earth. Its speakers were once forest hunter-gatherers.",
          "Gyani Maiya Sen is one of the very last people who speak it fluently. You are listening to her right now.",
          "In recent years she has helped teach classes so younger Kusunda people can learn the words of their ancestors.",
        ],
        audio: { file: "Gyani Maiya Sen Kusunda - how Mihaq (Kusunda) language should be brought to the next generation.webm", start: "auto", search: "Gyani Maiya Sen Kusunda", voice: "f" },
      },
      {
        name: "Nuxalk", flag: "ca", speakers: "<20", scene: "bella", loc: [52.37, -126.75, "Bella Coola, Canada"],
        char: { skin: "brown", hair: "long", hairColor: "black", hat: { type: "headband", color: "#b5302a", color2: "#1d1d1d" }, outfit: { type: "wrap", color: "#1d1d1d", color2: "#b5302a", trim: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "Nuxalk is a Salishan language from Bella Coola in British Columbia, Canada. Fewer than 20 fluent speakers are left.",
          "It is famous for very long words with no vowels at all, like xłp̓x̣ʷłtłpłłskʷc̓, which means 'he had had a bunchberry plant'. That's the word you just heard.",
          "A local school teaches Nuxalk to children, giving the language a real chance of survival.",
        ],
        audio: { seq: ["Xłp̓x̣ʷłtłpłłskʷc̓.ogg"], repeat: 3, voice: "keep" },
      },
      {
        name: "Cherokee", flag: "us", speakers: "~2,000", scene: "forest", loc: [35.9, -94.97, "Oklahoma & North Carolina"],
        char: { skin: "tan", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#8c2b2b", vest: "#2b2b2b" }, hat: { type: "widehat", color: "#2b2b2b", color2: "#c0392b" }, expression: "smile" },
        cards: [
          "Cherokee is an Iroquoian language of the Cherokee people, spoken today mainly in Oklahoma and North Carolina.",
          "In the 1820s a Cherokee man named Sequoyah, who couldn't read any language, invented a complete writing system for it on his own.",
          "Only around 2,000 fluent speakers remain, most of them elderly, and the Cherokee Nation has declared a language emergency.",
        ],
        audio: { file: "Wikitongues Jerry speaking Cherokee.mp3", start: "auto", voice: "m" },
      },
      {
        name: "Vepsian", flag: "ru", speakers: "~1,600", scene: "dalarna", loc: [61.0, 35.5, "Lake Onega, Russia"],
        char: F({ skin: "pale", hair: "braids", hairColor: "blonde", hat: { type: "headscarf", color: "#c0392b", color2: "#f4f1e8" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#c0392b", trim: "#c0392b" }, expression: "smile" }),
        cards: [
          "Vepsian is a Finnic language, a relative of Finnish and Estonian, spoken in villages between Lake Ladoga and Lake Onega in Russia.",
          "In the Soviet era Vepsian schools were closed and families switched to Russian. Today only around 1,600 people speak it.",
          "In the 1990s Vepsian got a new Latin alphabet, schoolbooks and even a newspaper, as activists fought to keep it alive.",
        ],
        audio: { file: "Eniisi Lisika Vep.webm", start: "auto", avoid: ["en", "ru"] },
      },
      {
        name: "Lakota", flag: "us", speakers: "~2,000", scene: "oklahoma", loc: [43.5, -101.5, "South & North Dakota"],
        char: { skin: "brown", hair: "braids", hairColor: "black", hat: { type: "headband", color: "#1f4e8c", color2: "#f4f1e8" }, outfit: { type: "shirt", color: "#f4f1e8", vest: "#7a4a2a" }, expression: "neutral" },
        cards: [
          "Lakota is a Siouan language of the Great Plains. It was the language of famous leaders like Sitting Bull and Crazy Horse.",
          "The English word 'tipi' comes from Lakota, where 'thípi' means a house or dwelling.",
          "Only around 2,000 fluent speakers are left, but immersion schools on the reservations are raising a new generation of speakers.",
        ],
        audio: { file: "WIKITONGUES- Junior speaking Lakota.webm", start: "auto", voice: "m" },
      },
      {
        name: "Yugambeh", flag: "au", speakers: "revival", scene: "hawaii", loc: [-28.0, 153.2, "Gold Coast, Australia"],
        char: { skin: "deep", hair: "curly", hairColor: "black", beard: true, outfit: { type: "tunic", color: "#c8553d", trim: "#f2c94c" }, facepaint: "lines", paintColor: "#f4f1e8", expression: "smile" },
        cards: [
          "Yugambeh is an Aboriginal language from the area around today's Gold Coast and Logan in Queensland, Australia.",
          "After colonisation it was nearly wiped out, and for decades almost no one spoke it fluently.",
          "Today the Yugambeh community is bringing it back with classes, songs and dictionaries, and many local place names still come from it.",
        ],
        audio: { file: "Wikitongues - Shaun speaking Yugambeh Aboriginal Australians and Torres Strait Islanders .webm", ranges: [[0, 6.6], [10.8, 20.1], [26.2, 36.0]], voice: "m" },
      },
      {
        name: "Ladino", flag: null, speakers: "<100,000", scene: "istanbul", loc: [41.0, 28.97, "Turkey, Israel, Balkans"],
        char: { skin: "light", hair: "short", hairColor: "grey", beard: true, beardColor: "grey", hat: { type: "fez", color: "#9b1c1c", color2: "#1d1d1d" }, outfit: { type: "coat", color: "#2b2f45", inner: "#f4f1e8" }, glasses: true, expression: "smile" },
        cards: [
          "Ladino, or Judeo-Spanish, is the language of the Sephardic Jews who were expelled from Spain in 1492 and settled across the Ottoman Empire.",
          "It is basically old Spanish mixed with Hebrew, Turkish and Greek, and was traditionally written in Hebrew letters.",
          "The Holocaust destroyed many Ladino-speaking communities. Today most speakers are elderly and live in Israel and Turkey.",
        ],
        audio: { file: "Isaac 20210219 Lad.webm", start: "auto", voice: "m" },
      },
      {
        name: "Boruca", flag: "cr", speakers: "<10", scene: "amazon", loc: [9.0, -83.3, "Southern Costa Rica"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#7a2e2e" }, hat: { type: "widehat", color: "#d9b26f", color2: "#7a2e2e" }, expression: "smile" },
        cards: [
          "Boruca is a Chibchan language of the Brunca people in southern Costa Rica. Only a handful of elders can still speak it.",
          "The Boruca are famous for the Fiesta de los Diablitos, where carved balsa-wood masks re-enact their ancestors' resistance to the Spanish.",
          "Community members are now working to teach the language, and its songs, to younger generations.",
        ],
        audio: { file: "Anonymous speaking Boruca.webm", start: "auto" },
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  niche: {
    title: "Insanely Niche Languages be like…",
    part: "",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Romansh", flag: "ch", speakers: "~40,000", scene: "alps", loc: [46.7, 9.6, "Graubünden, Switzerland"],
        char: F({ skin: "pale", hair: "bun", hairColor: "brown", outfit: { type: "dress", color: "#1d1d1d", color2: "#c0392b", trim: "#c0392b" }, hat: { type: "flower", color: "#f4f1e8", color2: "#f2c94c" }, expression: "smile" }),
        cards: [
          "Romansh is Switzerland's fourth national language, after German, French and Italian. It descends from the Latin spoken by Roman soldiers in the Alps.",
          "It has five main written varieties, so in 1982 a common standard called Rumantsch Grischun was created.",
          "Around 40,000 people call it their main language, mostly in the canton of Graubünden.",
        ],
        audio: { file: "Romansh (Wikitongues).ogg", start: "auto" },
      },
      {
        name: "Faroese", flag: "fo", speakers: "~70,000", scene: "faroe", loc: [62.0, -6.8, "Faroe Islands"],
        char: { skin: "pale", hair: "short", hairColor: "red", beard: true, beardColor: "red", outfit: { type: "tunic", color: "#2c3e66", trim: "#c0392b", pattern: "diamonds", color2: "#3d5288" }, hat: { type: "beanie", color: "#8c2b2b", color2: "#f4f1e8" }, expression: "grin" },
        cards: [
          "Faroese is spoken on the Faroe Islands, between Scotland and Iceland. Like Icelandic, it comes from the Old Norse of the Vikings.",
          "For centuries Danish was the official language, and Faroese was not written down at all until the 1800s.",
          "Around 70,000 people speak it. In 2016 the islands even strapped cameras to sheep to get onto Google Street View: 'Sheep View 360'.",
        ],
        audio: { seq: ["Fo-Foroyar.ogg", "Fo-Torshavn.ogg", "Fo-Eiði.oga"], repeat: 2 },
      },
      {
        name: "North Frisian", flag: "nfris", speakers: "~10,000", scene: "moorland", loc: [54.7, 8.6, "North Frisian islands, Germany"],
        char: F({ skin: "pale", hair: "long", hairColor: "blonde", hat: { type: "headscarf", color: "#1d1d1d", color2: "#c0a060" }, outfit: { type: "dress", color: "#7a1f1f", color2: "#e9c46a", trim: "#e9c46a" }, necklace: "#d9d9d9", expression: "smile" }),
        cards: [
          "North Frisian is spoken on the islands and coast of northern Germany, near Denmark. It is one of the closest relatives of English.",
          "Around 10,000 people speak it, yet it has about ten dialects, and speakers from different islands can struggle to understand each other.",
          "You are hearing a song in North Frisian. On islands like Föhr and Amrum, it is still taught in schools.",
        ],
        audio: { file: "Andreas singing in Northern Frisian.webm", start: "auto", voice: "m" },
      },
      {
        name: "Siwi", flag: "eg", speakers: "~30,000", scene: "arabia", loc: [29.2, 25.5, "Siwa Oasis, Egypt"],
        char: { skin: "olive", hair: "short", hairColor: "black", hat: { type: "turban", color: "#f4f1e8", color2: "#c0a060" }, outfit: { type: "robe", color: "#e8dcc4", trim: "#a0522d" }, mustache: true, expression: "smile" },
        cards: [
          "Siwi is a Berber language spoken in the Siwa Oasis in Egypt's Western Desert, close to the border with Libya.",
          "It is the easternmost Berber language in the world, an island of Berber surrounded by Arabic.",
          "Siwa is also home to the ancient oracle that Alexander the Great famously travelled across the desert to visit.",
        ],
        audio: { file: "A young man from Siwa offers his greetings in the Siwan language.webm", start: 0, voice: "m" },
      },
      {
        name: "Mingrelian", flag: "ge", speakers: "~340,000", scene: "caucasus", loc: [42.5, 41.9, "Samegrelo, Georgia"],
        char: { skin: "light", hair: "short", hairColor: "black", mustache: true, outfit: { type: "coat", color: "#2b2b2b", inner: "#1d1d1d" }, hat: { type: "furhat", fur: "#3a3a3a" }, expression: "smug" },
        cards: [
          "Mingrelian is a Kartvelian language from western Georgia. It is related to Georgian, but the two are not mutually intelligible.",
          "It has no official status and is mostly spoken at home. When written, it uses the Georgian alphabet.",
          "Most Mingrelians are bilingual: Mingrelian at home, Georgian at school and work, which is why the language is slowly losing ground.",
        ],
        audio: { file: "WIKITONGUES- Valerian speaking Mingrelian.webm", start: "auto", voice: "m" },
      },
      {
        name: "Tuvan", flag: "ru", speakers: "~280,000", scene: "steppe", loc: [51.7, 94.4, "Tuva, Siberia"],
        char: { skin: "tan", hair: "short", hairColor: "black", hat: { type: "furhat", fur: "#7a5a3a" }, outfit: { type: "robe", color: "#1f5aa6", trim: "#e9c46a" }, sash: "#e9c46a", expression: "smile" },
        cards: [
          "Tuvan is a Turkic language spoken in the Republic of Tuva, in southern Siberia on the border with Mongolia.",
          "Tuva is famous for throat singing, where one singer produces two or more notes at the same time.",
          "Unlike many Siberian languages, Tuvan is still spoken by most Tuvans, and it is written in the Cyrillic alphabet.",
        ],
        audio: { file: "WIKITONGUES- Aydyn speaking Tuvan.webm", start: "auto", voice: "m" },
      },
      {
        name: "Gagauz", flag: "gag", speakers: "~150,000", scene: "grassland", loc: [46.3, 28.65, "Gagauzia, Moldova"],
        char: F({ skin: "light", hair: "braids", hairColor: "black", hat: { type: "headscarf", color: "#f4f1e8", color2: "#c0392b" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#c0392b", trim: "#c0392b" }, expression: "smile" }),
        cards: [
          "Gagauz is a Turkic language, close to Turkish, spoken in Gagauzia, an autonomous region in southern Moldova.",
          "Unusually for Turkic peoples, the Gagauz are Orthodox Christians. Their origins are still debated by historians.",
          "In the Soviet era it was written in Cyrillic, but since the 1990s it has used a Latin alphabet very similar to Turkish.",
        ],
        audio: { file: "Gagauzskaia pesnia 01.ogg", start: 42 },
      },
      {
        name: "Jèrriais", flag: "je", speakers: "<3,000", scene: "jersey", loc: [49.2, -2.13, "Jersey, Channel Islands"],
        char: { skin: "pale", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#2c3e50", vest: "#7a5a3a" }, hat: { type: "flatcap", color: "#5a4a3a" }, expression: "smile" },
        cards: [
          "Jèrriais is the Norman language of Jersey, an island between England and France. It is related to French but is its own language.",
          "Many English words came over from Norman after 1066, so Jèrriais can feel familiar to both English and French speakers.",
          "Fewer than 3,000 people speak it, mostly older islanders, but it is taught in Jersey's schools.",
        ],
        audio: { file: "Ben Spink speaks Jèrriais and recites \"Man Bieau P'tit Jèrri\".ogg", start: 0, voice: "m" },
      },
      {
        name: "Mirandese", flag: "pt", speakers: "~15,000", scene: "grassland", loc: [41.5, -6.27, "Miranda do Douro, Portugal"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "coat", color: "#3a2a1f", inner: "#f4f1e8" }, hat: { type: "widehat", color: "#2b2b2b", color2: "#2b2b2b" }, expression: "smile" },
        cards: [
          "Mirandese is spoken in a corner of north-eastern Portugal. It is not a dialect of Portuguese but a separate Astur-Leonese language.",
          "In 1999 Portugal officially recognised it, yet most Portuguese people have never heard it spoken.",
          "Around 15,000 people use it, and the famous dance of the Pauliteiros, with sticks, comes from this region.",
        ],
        audio: { file: "Lhiçon de Giografie.wav", start: 0 },
      },
      {
        name: "Greenlandic", flag: "gl", speakers: "~57,000", scene: "greenland", loc: [64.2, -51.7, "Greenland"],
        char: F({ skin: "tan", hair: "bun", hairColor: "black", outfit: { type: "parka", color: "#c0392b", fur: "#f4f1e8", trim: "#1d1d1d" }, necklace: "#2a6fa5", expression: "grin" }),
        cards: [
          "Greenlandic is an Inuit language, and since 2009 the only official language of Greenland.",
          "It is polysynthetic: whole sentences can be packed into one enormous word by stacking suffixes.",
          "For example, 'Nalunaarasuartaatilioqateeraliorfinnialikkersaatiginngitsoq' was once cited as a single Greenlandic word.",
        ],
        audio: { file: "WIKITONGUES- Mark speaking Greenlandic.webm", start: "auto", voice: "m" },
      },
      {
        name: "Luxembourgish", flag: "lu", speakers: "~400,000", scene: "forest", loc: [49.6, 6.13, "Luxembourg"],
        char: { skin: "pale", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#1f3a5f", tie: "#c0392b", vest: "#2b2b2b" }, glasses: true, expression: "smug" },
        cards: [
          "Luxembourgish is a Germanic language that only became Luxembourg's national language by law in 1984.",
          "Most Luxembourgers also speak German and French, and often switch between all three in the same day.",
          "It says 'Moien' for hello, and the national motto, 'Mir wëlle bleiwe wat mir sinn', means 'We want to remain what we are'.",
        ],
        audio: { file: "WIKITONGUES- Mark speaking Luxembourgish.webm", start: "auto", voice: "m" },
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  hardest: {
    title: "Ranking languages by how hard they are",
    part: "for English speakers",
    layout: "ranking",
    scoreLabel: "difficulty",
    items: [
      { name: "Norwegian", flag: "no", score: 2, weeks: 24, char: { skin: "pale", hair: "short", hairColor: "blonde", beard: true, beardColor: "blonde", outfit: { type: "tunic", color: "#1f3a6b", pattern: "diamonds", color2: "#f4f1e8", trim: "#f4f1e8" }, hat: { type: "beanie", color: "#c0392b", color2: "#f4f1e8" }, expression: "grin" }, cards: ["Very close to English in grammar and word order. Verbs don't even change for 'I', 'you' or 'she'. The trickiest part is its sing-song pitch accent."], audio: { seq: ["LL-Q9043 (nor)-Telaneo-takk.wav", "LL-Q9043 (nor)-EdoAug-vann.wav", "LL-Q9043 (nor)-EdoAug-venn.wav"] } },
      { name: "Spanish", flag: "es", score: 2.5, weeks: 24, char: F({ skin: "olive", hair: "bun", hairColor: "black", hat: { type: "flower", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#c0392b", color2: "#1d1d1d", trim: "#1d1d1d" }, earrings: "#e9c46a", expression: "smile" }), cards: ["Spelled almost exactly how it sounds, with thousands of words shared with English. Verb endings and the subjunctive take practice, but most learners get going quickly."], audio: { seq: ["LL-Q1321 (spa)-CaroEspinoza-HOLA.wav", "LL-Q1321 (spa)-Rdrg109-gracias.wav", "LL-Q1321 (spa)-Precision27-agua.wav"] } },
      { name: "Dutch", flag: "nl", score: 3, weeks: 24, char: { skin: "pale", hair: "short", hairColor: "blonde", outfit: { type: "shirt", color: "#e67e22", vest: "#1f3a6b" }, glasses: true, expression: "smile" }, cards: ["Sits between English and German. Lots of words look familiar, but the throaty 'g' and word order in longer sentences trip people up."], audio: { seq: ["LL-Q7411 (nld)-Mélody Xu YANG WMFr-dank je.wav", "LL-Q7411 (nld)-Robin van der Vliet-hallo.wav", "LL-Q7411 (nld)-Robin van der Vliet-water.wav"] } },
      { name: "Italian", flag: "it", score: 3, weeks: 24, char: { skin: "light", hair: "short", hairColor: "black", mustache: true, outfit: { type: "shirt", color: "#f4f1e8", vest: "#2c3e50", tie: "#27ae60" }, expression: "grin" }, cards: ["Phonetic spelling, lots of Latin vocabulary English already uses, and very clear vowels. Verb conjugations are the main hurdle."], audio: { seq: ["LL-Q652 (ita)-XANA000-ciao.wav", "LL-Q652 (ita)-XANA000-grazie.wav", "LL-Q652 (ita)-XANA000-acqua.wav"] } },
      { name: "French", flag: "fr", score: 3.5, weeks: 30, char: F({ skin: "pale", hair: "bob", hairColor: "brown", hat: { type: "beret", color: "#1d1d1d" }, outfit: { type: "tunic", color: "#f4f1e8", pattern: "stripes", color2: "#1f3a6b", trim: "#1f3a6b" }, expression: "smug" }), cards: ["A third of English vocabulary comes from French, but the spelling is full of silent letters and the pronunciation is famously hard to get right."], audio: { seq: ["LL-Q150 (fra)-Poslovitch-bonjour.wav", "LL-Q150 (fra)-XANA000-merci.wav", "LL-Q150 (fra)-Mecanautes-eau.wav"] } },
      { name: "Swahili", flag: "tz", score: 4.5, weeks: 36, char: F({ skin: "dark", hair: "bun", hairColor: "black", hat: { type: "headscarf", color: "#f2a541", color2: "#2a9d8f" }, outfit: { type: "wrap", color: "#2a9d8f", color2: "#f2a541", trim: "#c0392b" }, earrings: "#e9c46a", expression: "grin" }), cards: ["Easy pronunciation and no tones, but nouns fall into many 'noun classes', and the prefixes on every word must agree with them."], audio: { file: "WIKITONGUES- Iddy speaking Swahili.webm", start: "auto" } },
      { name: "Indonesian", flag: "id", score: 4.5, weeks: 36, char: { skin: "tan", hair: "short", hairColor: "black", hat: { type: "fez", color: "#1d1d1d", color2: "#1d1d1d" }, outfit: { type: "shirt", color: "#8e5a2b", vest: "#5a3a1f" }, expression: "smile" }, cards: ["No verb tenses, no gender and no plurals (you just say the word twice). The hard part is the vocabulary and its many prefixes and suffixes."], audio: { seq: ["LL-Q9240 (ind)-Xbypass-terima kasih.wav", "LL-Q9240 (ind)-Akbar Soepadhi-halo.wav", "LL-Q9240 (ind)-Xbypass-air.wav"] } },
      { name: "German", flag: "de", score: 5, weeks: 36, char: { skin: "pale", hair: "short", hairColor: "blonde", mustache: true, hat: { type: "widehat", color: "#2f4a2f", color2: "#7a5a3a" }, outfit: { type: "shirt", color: "#f4f1e8", vest: "#3a5a2f" }, expression: "neutral" }, cards: ["English's close cousin, but with three genders, four cases, and verbs that jump to the end of the sentence. Spelling, at least, is very regular."], audio: { seq: ["LL-Q188 (deu)-Sebastian Wallroth-Danke.wav", "LL-Q188 (deu)-Natschoba-hallo.wav", "LL-Q188 (deu)-Ionenlaser-Wasser.wav"] } },
      { name: "Russian", flag: "ru", score: 6.5, weeks: 44, char: F({ skin: "pale", hair: "braids", hairColor: "blonde", hat: { type: "kokoshnik", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#c0392b", color2: "#f2c94c", trim: "#f2c94c" }, expression: "neutral" }), cards: ["A new alphabet (easier than it looks), six grammatical cases, and verbs that come in pairs depending on whether an action is finished."], audio: { seq: ["LL-Q7737 (rus)-Butko-спасибо.wav", "LL-Q7737 (rus)-Tatiana Kerbush-привет.wav", "LL-Q7737 (rus)-Lvova-вода.wav"] } },
      { name: "Hindi", flag: "in", score: 6.5, weeks: 44, char: F({ skin: "brown", hair: "long", hairColor: "black", outfit: { type: "wrap", color: "#d35400", color2: "#f1c40f", trim: "#8e44ad" }, earrings: "#e9c46a", necklace: "#e9c46a", expression: "smile" }), cards: ["Written in the Devanagari script, with sounds English doesn't separate, like four different kinds of 't'. Grammar is fairly regular once you're used to it."], audio: { seq: ["LL-Q1568 (hin)-QueerEcofeminist-नमस्ते.wav", "LL-Q1568 (hin)-Sriveenkat-धन्यवाद.wav", "LL-Q1568 (hin)-EditorFX-पानी.wav"] } },
      { name: "Polish", flag: "pl", score: 7, weeks: 44, char: { skin: "pale", hair: "short", hairColor: "brown", mustache: true, outfit: { type: "coat", color: "#7a1f1f", inner: "#f4f1e8" }, hat: { type: "flatcap", color: "#3a3a3a" }, expression: "smug" }, cards: ["Seven cases, three genders and consonant clusters like 'szcz' in words like 'Szczebrzeszyn'. Thankfully, the spelling is consistent."], audio: { seq: ["LL-Q809 (pol)-Olaf-dziękuję.wav", "LL-Q809 (pol)-Olaf-przyjaciel.wav", "LL-Q809 (pol)-Olaf-chrząszcz.wav"] } },
      { name: "Finnish", flag: "fi", score: 7, weeks: 44, char: F({ skin: "pale", hair: "long", hairColor: "blonde", hat: { type: "beanie", color: "#1f4e8c", color2: "#f4f1e8" }, outfit: { type: "parka", color: "#1f4e8c", fur: "#f4f1e8", trim: "#f4f1e8" }, expression: "neutral" }), cards: ["Not related to English at all. It has around 15 cases and very long words, but it's spelled exactly as it's pronounced."], audio: { seq: ["LL-Q1412 (fin)-Uranus123451-vesi.ogg", "LL-Q1412 (fin)-Nurtsio-sauna.wav", "LL-Q1412 (fin)-Seqv-kuin.wav"] } },
      { name: "Hungarian", flag: "hu", score: 7.5, weeks: 44, char: { skin: "light", hair: "short", hairColor: "black", mustache: true, outfit: { type: "shirt", color: "#f4f1e8", vest: "#1d1d1d" }, hat: { type: "widehat", color: "#1d1d1d", color2: "#c0392b" }, expression: "neutral" }, cards: ["Another language with no link to English: around 18 cases, vowel harmony and verbs that change depending on whether the object is definite."], audio: { seq: ["LL-Q9067 (hun)-Procrastineur49-ötödik.wav", "LL-Q9067 (hun)-Beaudine Wilson-citrom.wav", "LL-Q9067 (hun)-Beaudine Wilson-születésnap.wav"] } },
      { name: "Vietnamese", flag: "vn", score: 7.5, weeks: 44, char: F({ skin: "light", hair: "long", hairColor: "black", hat: { type: "conical", color: "#e9d8a6" }, outfit: { type: "robe", color: "#f4f1e8", trim: "#e9c46a" }, expression: "smile" }), cards: ["Uses the Latin alphabet and has simple grammar, but six tones mean 'ma' can be 'ghost', 'mother', 'horse' or 'rice seedling'."], audio: { seq: ["LL-Q9199 (vie)-Jessica Nguyen (Pamputt)-cảm ơn.wav", "LL-Q9199 (vie)-Jessica Nguyen (Pamputt)-nước.wav", "LL-Q9199 (vie)-Penn Zero MSSJ-phở.wav"] } },
      { name: "Korean", flag: "kr", score: 8.5, weeks: 88, char: F({ skin: "pale", hair: "bun", hairColor: "black", outfit: { type: "robe", color: "#e84393", trim: "#fdcb6e" }, expression: "smile" }), cards: ["Hangul can be learned in a day, but grammar is very different from English and speech levels change depending on who you're talking to."], audio: { seq: ["LL-Q9176 (kor)-Gaillon27-안녕하세요.wav", "LL-Q9176 (kor)-CHK2605-감사합니다.wav", "LL-Q9176 (kor)-HappyMidnight-사랑.wav"] } },
      { name: "Arabic", flag: "sa", score: 9, weeks: 88, char: { skin: "olive", hair: "short", hairColor: "black", beard: true, hat: { type: "headscarf", color: "#f4f1e8", color2: "#c0392b" }, outfit: { type: "robe", color: "#f4f1e8", trim: "#d9cbb0" }, expression: "neutral" }, cards: ["Right-to-left script, sounds made deep in the throat, and a big gap between Modern Standard Arabic and the dialects people actually speak at home."], audio: { seq: ["LL-Q13955 (ara)-Zinou2go-مرحبا.wav", "LL-Q13955 (ara)-Zinou2go-شكرا.wav", "LL-Q13955 (ara)-Annisa Tiara Ramadhani-ماء.wav"] } },
      { name: "Mandarin", flag: "cn", score: 9.5, weeks: 88, char: F({ skin: "light", hair: "bun", hairColor: "black", outfit: { type: "robe", color: "#c0392b", trim: "#f2c94c" }, earrings: "#e9c46a", expression: "neutral" }), cards: ["Grammar is surprisingly simple, but you need thousands of characters to read a newspaper, and four tones to be understood."], audio: { seq: ["LL-Q9192 (cmn)-Bakerkobe-你好.wav", "LL-Q9192 (cmn)-Luilui6666-谢谢.wav", "LL-Q9192 (cmn)-雲角-水.wav"] } },
      { name: "Japanese", flag: "jp", score: 10, weeks: 88, char: { skin: "light", hair: "spiky", hairColor: "black", outfit: { type: "robe", color: "#1f2a44", trim: "#c0392b" }, hat: { type: "headband", color: "#f4f1e8", color2: "#c0392b" }, expression: "angry" }, cards: ["Three writing systems at once (hiragana, katakana and kanji), verbs at the end, and different politeness levels. The FSI marks it as usually harder than others in its group."], audio: { seq: ["LL-Q5287 (jpn)-葵心-友達.wav", "LL-Q5287 (jpn)-葵心-猫.wav", "LL-Q5287 (jpn)-Zsrtrgh-言う.wav"] } },
    ],
  },

  // ------------------------------------------------------------------ 4
  sounds: {
    title: "Languages with the weirdest sounds be like…",
    part: "",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Xhosa", flag: "za", speakers: "~8M", scene: "savanna", loc: [-32.0, 27.5, "Eastern Cape, South Africa"],
        char: F({ skin: "dark", hair: "short", hairColor: "black", hat: { type: "headscarf", color: "#1d1d1d", color2: "#f4f1e8" }, outfit: { type: "wrap", color: "#f4f1e8", color2: "#1d1d1d", trim: "#c0392b" }, necklace: "#c0392b", earrings: "#f4f1e8", expression: "grin" }),
        cards: [
          "Xhosa is one of South Africa's official languages, with around 8 million native speakers. It was Nelson Mandela's mother tongue.",
          "It has 15 click consonants, written with the letters c, q and x. The 'X' in Xhosa itself is a click.",
          "Singer Miriam Makeba made Xhosa clicks world famous with her song known in English as 'The Click Song'.",
        ],
        audio: { file: "Sisters remember xhosa songs and games.ogg", start: "auto", voice: "f" },
      },
      {
        name: "Taa (!Xóõ)", flag: "bw", speakers: "~2,500", scene: "kalahari", loc: [-24.0, 21.5, "Kalahari, Botswana"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "wrap", color: "#a0673f", color2: "#c8955a", trim: "#f4f1e8" }, necklace: "#f4f1e8", expression: "smile" },
        cards: [
          "Taa, also called !Xóõ, is spoken by around 2,500 people in the Kalahari Desert of Botswana and Namibia.",
          "It may have more distinct sounds than any other language. By some counts it has over 100 consonants, most of them clicks.",
          "Linguists still argue over exactly how many sounds it has, because many clicks can combine with other sounds.",
        ],
        audio: { file: "TWa040429-0101 2 (1).wav", start: 170 },
      },
      {
        name: "Silbo Gomero", flag: "es", speakers: "1,000s", scene: "canary", loc: [28.1, -17.2, "La Gomera, Canary Islands"],
        char: { skin: "olive", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#f4f1e8", vest: "#7a2e2e" }, hat: { type: "widehat", color: "#d9b26f", color2: "#7a2e2e" }, expression: "open" },
        cards: [
          "Silbo Gomero is Spanish, but whistled. Shepherds on La Gomera used it to talk across deep ravines.",
          "A strong whistle can carry for kilometres, much further than a shout. That's what you're hearing right now.",
          "It is a UNESCO Intangible Cultural Heritage, and since 1999 every child on the island learns it at school.",
        ],
        audio: { file: "Silbo.ogg", start: 0, voice: "keep" },
      },
      {
        name: "Hmong", flag: "la", speakers: "millions", scene: "himalaya", loc: [20.0, 103.0, "Laos, Vietnam, China"],
        char: F({ skin: "light", hair: "long", hairColor: "black", hat: { type: "headband", color: "#1d1d1d", color2: "#e84393" }, outfit: { type: "dress", color: "#1d1d1d", color2: "#e84393", trim: "#e84393", pattern: "zigzag" }, necklace: "#d9d9d9", expression: "smile" }),
        cards: [
          "Hmong is spoken in the mountains of southern China, Laos, Vietnam and Thailand, and by large communities in the USA.",
          "It has around seven or eight tones. In its Latin alphabet, the last letter of a word shows the tone, so 'Hmoob' ends in 'b' for a high tone.",
          "Its tones are so important that the qeej, a bamboo pipe instrument, can 'speak' Hmong phrases by playing their tone melodies.",
        ],
        audio: { file: "May speaking Hmong Don.webm", start: "auto", voice: "f" },
      },
      {
        name: "Yoruba", flag: "ng", speakers: "~45M", scene: "savanna", loc: [7.4, 3.9, "Nigeria & Benin"],
        char: { skin: "dark", hair: "short", hairColor: "black", hat: { type: "fez", color: "#2a6fa5", color2: "#2a6fa5" }, outfit: { type: "robe", color: "#2a6fa5", trim: "#f2c94c" }, expression: "grin" },
        cards: [
          "Yoruba is spoken by tens of millions of people in Nigeria and Benin. It has three tones: high, mid and low.",
          "Tone changes meaning completely: 'ọkọ' can mean husband, hoe or vehicle depending on the pitch of each syllable.",
          "Because words have melodies, the 'talking drum' (dùndún) can imitate speech, and listeners can understand the messages.",
        ],
        audio: { file: "Dorcas speaking Yoruba.webm", start: "auto", voice: "f" },
      },
      {
        name: "Pirahã", flag: "br", speakers: "~400", scene: "amazon", loc: [-7.3, -62.0, "Maici River, Brazil"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "bare" }, necklace: "#c0392b", facepaint: "lines", paintColor: "#c0392b", expression: "smile" },
        cards: [
          "Pirahã is spoken by about 400 people along the Maici River in the Amazon. It has one of the smallest sets of sounds of any language.",
          "It can be hummed, sung or whistled instead of spoken, and it uses rare sounds like a trill made by vibrating the lips.",
          "Linguist Daniel Everett argued it has no words for exact numbers, a claim other researchers still debate.",
        ],
        audio: { seq: ["ʔíʙogi.wav"], repeat: 4 },
      },
      {
        name: "Cantonese", flag: "hk", speakers: "~85M", scene: "hongkong", loc: [22.3, 114.17, "Hong Kong, Guangdong"],
        char: F({ skin: "light", hair: "bob", hairColor: "black", outfit: { type: "robe", color: "#1f6f5a", trim: "#f2c94c" }, earrings: "#2a9d8f", expression: "smug" }),
        cards: [
          "Cantonese is spoken in Hong Kong, Macau and Guangdong, by around 85 million people.",
          "It has six tones (nine by the traditional count), so the syllable 'si' can mean poem, history, try, time, market or yes.",
          "You're hearing someone count from zero to ten in Cantonese. Listen to how much the pitch moves.",
        ],
        audio: { file: "Zero to ten in Cantonese Chinese.ogg", start: 0 },
      },
      {
        name: "Georgian", flag: "ge", speakers: "~3.7M", scene: "tbilisi", loc: [41.7, 44.8, "Georgia"],
        char: { skin: "light", hair: "short", hairColor: "black", beard: true, outfit: { type: "coat", color: "#1d1d1d", inner: "#7a1f1f" }, hat: { type: "furhat", fur: "#1d1d1d" }, expression: "smug" },
        cards: [
          "Georgian has its own unique alphabet with 33 letters and no capital letters at all.",
          "It loves stacking consonants: 'gvprtskvni', meaning 'you peel us', starts with eight consonants in a row.",
          "It also has 'ejective' sounds, popped out with a burst of air from the throat, which English doesn't have.",
        ],
        audio: { file: "WIKITONGUES- Mariam speaking Georgian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Czech", flag: "cz", speakers: "~10M", scene: "prague", loc: [50.08, 14.43, "Czech Republic"],
        char: F({ skin: "pale", hair: "braids", hairColor: "brown", hat: { type: "flower", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#c0392b", trim: "#1f3a6b" }, expression: "smile" }),
        cards: [
          "Czech has the letter ř, a sound found in almost no other language: a rolled 'r' and a 'zh' at the same time.",
          "It is often one of the last sounds Czech children learn. You can hear it in the name of the composer Dvořák.",
          "Czech can also build sentences with no vowels at all, like 'Strč prst skrz krk', meaning 'stick your finger through your throat'.",
        ],
        audio: { ll: "ces", words: ["řeka", "tři", "moře", "řeč", "Dvořák", "keř", "dobře", "příroda", "krk", "prst"], n: 4, voice: "m" },
      },
      {
        name: "Danish", flag: "dk", speakers: "~6M", scene: "copenhagen", loc: [55.68, 12.57, "Denmark"],
        char: { skin: "pale", hair: "short", hairColor: "blonde", outfit: { type: "tunic", color: "#c0392b", pattern: "stripes", color2: "#f4f1e8", trim: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "Danish is famous for swallowing its consonants. Written words often look nothing like how they sound.",
          "It has the 'stød', a tiny catch in the throat that can change the meaning of a word.",
          "Its tongue-twister 'rødgrød med fløde' (red berry pudding with cream) is a classic test for foreigners.",
        ],
        audio: { ll: "dan", n: 4 },
      },
      {
        name: "Welsh", flag: "gb-wls", speakers: "~540,000", scene: "wales", loc: [52.4, -3.8, "Wales"],
        char: F({ skin: "pale", hair: "long", hairColor: "brown", hat: { type: "tophat", color: "#1d1d1d", color2: "#1d1d1d" }, outfit: { type: "coat", color: "#7a1f1f", inner: "#f4f1e8", pattern: "check", color2: "#5a1515" }, expression: "smile" }),
        cards: [
          "Welsh has the 'll' sound: put your tongue where you'd say 'l', then blow air around its sides.",
          "It is home to one of the longest place names in Europe: Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch.",
          "In Welsh, 'w' and 'y' are also vowels, which is why 'cwtch', a hug, is a perfectly normal word.",
        ],
        audio: { file: "WIKITONGUES- Sandra speaking Welsh.webm", start: "auto", voice: "f" },
      },
      {
        name: "Hawaiian", flag: "us", speakers: "~24,000", scene: "hawaii", loc: [20.8, -156.3, "Hawaiʻi"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", hat: { type: "flower", color: "#ff7eb6", color2: "#f2c94c" }, outfit: { type: "dress", color: "#2a9d8f", color2: "#ff7eb6", trim: "#ff7eb6", pattern: "dots" }, necklace: "#ff7eb6", expression: "grin" }),
        cards: [
          "Hawaiian has one of the smallest alphabets in the world: just 13 letters, five vowels, seven consonants and the ʻokina, a glottal stop.",
          "That means lots of vowels and long words like humuhumunukunukuāpuaʻa, Hawaiʻi's state fish.",
          "After being banned in schools in 1896 it nearly vanished, but immersion schools since the 1980s have brought it back.",
        ],
        audio: { ll: "haw", n: 4 },
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  isolates: {
    title: "Language Isolates be like…", // YouTube: "... (Part 1)"; languages with no known relatives, none in an earlier video
    part: "Part 1",
    layout: "story",
    counterLabel: "speakers",
    accent: "#00a8a8",
    items: [
      {
        name: "Burushaski", wojak: "i_bsk", flag: "pk", speakers: "~100,000", scene: "himalaya", loc: null,
        char: { skin: "tan", hair: "short", hairColor: "black", beard: true, outfit: { type: "coat", color: "#6b4a2b", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Burushaski is spoken by around 100,000 people in the Hunza, Nagar and Yasin valleys of northern Pakistan, among the highest mountains on Earth.",
          "Linguists have tried to link it to the languages of the Caucasus, to Siberia's Yeniseian languages, even to Indo-European. Nothing has been proven.",
          "It sorts every noun into four classes: men, women, animals and countable things, and everything else. The voice is Izhar Hunzai, telling how he survived COVID-19.",
        ],
        audio: { file: "cache/isolates/src/burushaski.m4a", start: 112.0 }, // built by build_isolates.py
      },
      {
        name: "Mapudungun", wojak: "i_arn", flag: "cl", speakers: "100,000s", scene: "patagonia", loc: null,
        char: { skin: "tan", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#3a2a2a", inner: "#b22222" }, expression: "smile" },
        cards: [
          "Mapudungun is the language of the Mapuche people of Chile and Argentina. Its name means 'the speech of the land'.",
          "The Mapuche held off both the Inca and the Spanish Empire for centuries, and their language has no proven relative anywhere.",
          "Its verbs can stack many endings into one long word to say who did what, how and when. The voice is Victor, recorded by Wikitongues.",
        ],
        audio: { file: "cache/isolates/src/mapudungun.m4a", start: 12.0 },
      },
      {
        name: "Sandawe", wojak: "i_sad", flag: "tz", speakers: "~60,000", scene: "savanna", loc: null,
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#7fb2d9", vest: "#7fb2d9" }, expression: "smile" },
        cards: [
          "Sandawe is spoken by about 60,000 people in central Tanzania.",
          "It uses click sounds, like the languages of the Kalahari more than 2,000 km away. For a long time they were grouped together, but no family link has ever been proven.",
          "It is also a tonal language, so the pitch of a syllable changes its meaning. These are real recordings of Sandawe words, made in 1991.",
        ],
        audio: { file: "cache/isolates/src/sandawe.m4a", start: 194.0 },
      },
      {
        name: "Warao", wojak: "i_wba", flag: "ve", speakers: "~30,000", scene: "tropical", loc: null,
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Warao is spoken by about 30,000 people in the Orinoco river delta of Venezuela, and in Guyana and Suriname. Its name is often translated as 'the canoe people'.",
          "It is one of the very few languages whose usual word order is object, subject, verb: 'the fish the man caught'.",
          "No relative has ever been found for it. What you are hearing is a reading of the Book of Genesis in Warao.",
        ],
        audio: { file: "cache/isolates/src/warao.m4a", start: 36.0 },
      },
      {
        name: "Tiwi", wojak: "i_tiw", flag: "au", speakers: "~2,000", scene: "andaman", loc: null,
        char: { skin: "dark", hair: "short", hairColor: "grey", beard: true, outfit: { type: "shirt", color: "#2f5d3a", vest: "#2f5d3a" }, expression: "smile" },
        cards: [
          "Tiwi is spoken on the Tiwi Islands, off the coast of northern Australia, by about 2,000 people. It is not related to any language on the Australian mainland.",
          "Its verbs can pack a whole sentence into one word. Young people today speak 'New Tiwi', a simpler form mixed with English.",
          "The voice is Marius Puruntatameri, reading Tiwi words in 1976.",
        ],
        audio: { file: "cache/isolates/src/tiwi.webm", start: 29.0 },
      },
    ],
  },
  isolates2: {
    title: "Language Isolates be like…", // YouTube: "... (Part 2)"; Part 1 = isolates
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    accent: "#00a8a8",
    items: [
      {
        name: "Purépecha", wojak: "i2_tsz_f", flag: "mx", speakers: "~140,000", scene: "sierra", loc: null,
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#b22222", vest: "#b22222" }, expression: "smile" },
        cards: [
          "Purépecha is spoken by about 140,000 people in Michoacán, western Mexico, around Lake Pátzcuaro.",
          "Its speakers built the Tarascan state, which the Aztecs tried to conquer and never could. Their language has no known relative.",
          "It has a different greeting for morning, afternoon and night. The voice is from Michoacán Intercultural, which teaches Purépecha online.",
        ],
        audio: { file: "cache/isolates2/src/purepecha.m4a", start: 341.2 }, // built by build_isolates2.py
      },
      {
        name: "Ticuna", wojak: "i2_tca", flag: "br", speakers: "~50,000", scene: "amazon", loc: null,
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#2f5d3a", vest: "#2f5d3a" }, expression: "smile" },
        cards: [
          "Ticuna is spoken by about 50,000 people along the Amazon River, where Brazil, Peru and Colombia meet.",
          "It is one of the most tonal languages of the Americas: the pitch of each syllable changes what a word means.",
          "No relative has ever been proven. The voice is Abel Antonio Santos, a Ticuna speaker from Colombia, recorded by Rising Voices.",
        ],
        audio: { file: "cache/isolates2/src/ticuna.webm", start: 8.3 },
      },
      {
        name: "Hadza", wojak: "i2_hts", flag: "tz", speakers: "~1,000", scene: "savanna", loc: null,
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#a0673f", vest: "#a0673f" }, expression: "smile" },
        cards: [
          "Hadza is spoken by about 1,000 people near Lake Eyasi in Tanzania, some of the last hunter-gatherers in Africa.",
          "Like Sandawe from Part 1, it uses click sounds, yet the two are not related to each other or to any other language.",
          "Most Hadza children still learn it at home. This is a story told in Hadza, recorded in 1991.",
        ],
        audio: { file: "cache/isolates2/src/hadza.mp4", start: 2.0 },
      },
      {
        name: "Haida", wojak: "i2_hai", flag: "ca", speakers: "a few dozen", scene: "alaska", loc: null,
        char: { skin: "tan", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#1f3a5a", inner: "#b22222" }, expression: "smile" },
        cards: [
          "Haida is spoken on Haida Gwaii, islands off the coast of British Columbia, Canada, and in southern Alaska.",
          "It was once grouped with the Na-Dene languages, like Navajo, but most linguists now see it as an isolate. Only a few elders speak it as a first language.",
          "Learners are bringing it back. This is a clapping chant: 'Sán uu áayaad sangée g̱íidang?' means 'How is the weather today?'",
        ],
        audio: { file: "cache/isolates2/src/haida.mp4", start: 0.4 },
      },
      {
        name: "Karuk", wojak: "i2_kyh", flag: "us", speakers: "a few fluent", scene: "forest", loc: null,
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#4a5a2a", vest: "#4a5a2a" }, expression: "smile" },
        cards: [
          "Karuk is spoken along the Klamath River in northern California, USA.",
          "Its neighbours, Yurok and Hupa, speak languages from completely different families. Karuk has no proven relative at all.",
          "Only a handful of elders spoke it fluently, so learners now study recordings like this one: a conversation lesson by Julian Lang.",
        ],
        audio: { file: "cache/isolates2/src/karuk.webm", start: 32.0 },
      },
    ],
  },
  french_understand: {
    title: "Languages French Speakers Can Almost Understand", // same format as spanish/arabic_understand; audio: build_french.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#0055a4",
    items: [
      {
        name: "J\u00e8rriais", wojak: "fr_jer", flag: "je", speakers: "~2,000", scene: "beach", loc: null,
        cards: [
          "J\u00e8rriais is the Norman language of Jersey, a British Crown island only about 22 km from the French coast.",
          "Like French, it is a 'langue d’o\u00efl': a sister of French that grew from the same Latin, not a broken French.",
          "He said: 'But what is Jersey? Jersey is an island. And where is Jersey? In the Channel, between France and England. Jersey is not part of the United Kingdom: it is an island that governs itself.' 'J\u00e8rri est une \u00eele'.",
        ],
        audio: { file: "cache/audio/french_understand/jèrriais.wav", start: 0, voice: "m" },
      },
      {
        name: "Norman", wojak: "fr_nrm", flag: "fr", speakers: "~20,000", scene: "village", loc: null,
        cards: [
          "Norman is spoken in Normandy, in northern France. It is the same language family as J\u00e8rriais across the water.",
          "After 1066 it gave English many words: 'garden' and 'catch' come from Norman forms, where French says 'jardin' and 'chasser'.",
          "He is reading a funny village story: the priest went off for a stroll, and the churchgoing ladies knew why, because it wasn’t the first time Hector, the 'garde champ\u00eatre', had brought him home 'in the town car'.",
        ],
        audio: { file: "cache/audio/french_understand/norman.wav", start: 0, voice: "m" },
      },
      {
        name: "Picard", wojak: "fr_pcd", flag: "fr", speakers: "~700,000", scene: "grassland", loc: null,
        cards: [
          "Picard is spoken in northern France and in part of Belgium. Around Lille it is called Ch’ti, as in the comedy 'Bienvenue chez les Ch’tis'.",
          "Picard says 'cat' where French says 'chat', and 'ichi' where French says 'ici'.",
          "He said: 'Hello everyone! In this video I’d like to talk about the Picard language, spoken in the north of France and in part of Belgium. It has lots of names: Ch’ti, Rouchi, or simply patois.'",
        ],
        audio: { file: "cache/audio/french_understand/picard.wav", start: 0, voice: "m" },
      },
      {
        name: "Louisiana Creole", wojak: "fr_lou", flag: "us", speakers: "<10,000", scene: "forest", loc: null,
        cards: [
          "Louisiana Creole, or Kouri-Vini, is spoken in southern Louisiana, USA. Most of its words come from French.",
          "It grew in French colonial Louisiana, and today fewer than 10,000 people speak it.",
          "He said: 'That’s because French and Creole sit on a continuum in Louisiana. I can be right in the middle, so I can start a sentence in French and finish it in Creole.'",
        ],
        audio: { file: "cache/audio/french_understand/louisiana_creole.wav", start: 0, voice: "m" },
      },
      {
        name: "Haitian Creole", wojak: "fr_hat_f", flag: "ht", speakers: "~13 million", scene: "tropical", loc: null,
        cards: [
          "Haitian Creole is the most spoken French-based creole, with about 13 million speakers in Haiti and abroad.",
          "Its words are mostly French, but the grammar is its own: 'mwen te kontan' is 'j'\u00e9tais content'.",
          "She said: 'I thought it was just a two-week trip. I said: OK Dad, I agree. I packed my suitcase, I was so happy... Dad, let’s go, let’s go!' 'Mwen dak\u00f2' is 'je suis d’accord'.",
        ],
        audio: { file: "cache/audio/french_understand/haitian_creole.wav", start: 0, voice: "f" },
      },
      {
        name: "R\u00e9union Creole", wojak: "fr_reu_f", flag: "re", speakers: "~600,000", scene: "tropical", loc: null,
        cards: [
          "R\u00e9union Creole is spoken on R\u00e9union, an island in the Indian Ocean that is part of France.",
          "'Mi koz kr\u00e9ol' means 'je parle cr\u00e9ole': 'koz' comes from the French verb 'causer', to chat.",
          "She said: 'Yes, Judith Profil, that’s my name. I’m from R\u00e9union, of course I speak Creole, and French too. I’ve spoken Creole since I was little: with my mum, my dad, my grandmother, my whole family... and my sweetheart too.'",
        ],
        audio: { file: "cache/audio/french_understand/r\u00e9union_creole.wav", start: 0, voice: "f" },
      },
      {
        name: "Occitan", wojak: "fr_gsc_f", flag: "fr", speakers: "~600,000", scene: "hills", loc: null,
        cards: [
          "Occitan is the old language of southern France. She speaks Gascon, the Occitan of the Pyrenees.",
          "Its name comes from 'oc', its word for yes, while northern French said 'o\u00efl', today 'oui'.",
          "She said: 'Hello everyone, today I’m going to talk to you about the language of the Rib\u00e8ra Baisha: the language of the heart, the language of my family, spoken in the plains next to the Pyrenees.' 'Lenga' is 'langue', 'familha' is 'famille'.",
        ],
        audio: { file: "cache/audio/french_understand/occitan.wav", start: 0, voice: "f" },
      },
      {
        name: "Catalan", wojak: "fr_cat", flag: "es-ct", speakers: "~10 million", scene: "adriatic", loc: null,
        cards: [
          "Catalan is spoken in Catalonia, Valencia, the Balearic Islands and Andorra, and in France too, around Perpignan.",
          "Many words are close to French: 'nit' is 'nuit', 'llet' is 'lait', 'finestra' is 'fen\u00eatre'.",
          "He said: 'Hello, good morning. My name is Guillem and I come from Catalonia, from Girona actually, in the north. But now I’m studying a master’s here in Holland, at the University of Groningen.' 'Bon dia' is 'bonjour'.",
        ],
        audio: { file: "cache/audio/french_understand/catalan.wav", start: 0, voice: "m" },
      },
    ],
  },
  chinese_dialects: {
    title: "How Different Do Chinese Dialects Sound", // reference @elchuro (Chinese cities); audio: build_chinese.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#de2910",
    items: [
      {
        name: "Standard Mandarin", wojak: "zh_cmn", flag: "cn", speakers: "~1 billion", scene: "abstract", loc: null,
        cards: [
          "Standard Mandarin, or Putonghua, is based on the speech of Beijing. Every school in China teaches it.",
          "It has four tones: 'mā' is mother, 'má' is hemp, 'mǎ' is horse and 'mà' is to scold.",
          "He is reading the Chinese Wikipedia article on the Taz language: 'The Taz language. From Wikipedia, the free encyclopedia. Taz is a language of the Russian Far East that is dying out. Its speakers, the Taz people, formed from a mix of Han Chinese, Manchu, Nanai and Udege people.'",
        ],
        audio: { file: "cache/audio/chinese_dialects/standard_mandarin.wav", start: 0, voice: "m" },
      },
      {
        name: "Henan Dialect", wojak: "zh_hen_f", flag: "cn", speakers: "~170 million", scene: "grassland", loc: null,
        cards: [
          "Henan, in central China, speaks Central Plains Mandarin. It sounds close to standard Mandarin, but many words are different.",
          "Its most famous word is 'zhōng': it means 'OK'. A Henan person asks 'Zhōng bù zhōng?', 'OK or not?'",
          "She said: 'The most typical word in Henan dialect is \"zhong\": \"zhong\" means OK, \"bu zhong\" means not OK. Another one: on a hot day, sitting in an air-conditioned room is so \"dai jin\": \"dai jin\" means comfy. And \"What are you doing?\" in Henan dialect is…'",
        ],
        audio: { file: "cache/audio/chinese_dialects/henan_dialect.wav", start: 0, voice: "f" },
      },
      {
        name: "Guiyang Dialect", wojak: "zh_gui_f", flag: "cn", speakers: "~260 million", scene: "hills", loc: null,
        cards: [
          "Guiyang is the capital of Guizhou, in the mountains of south-west China. It speaks Southwestern Mandarin, the biggest branch of Mandarin.",
          "Some everyday words differ: in Guiyang, a daughter is called 'guniang', which means 'girl' in standard Chinese.",
          "She said: 'We're from Guiyang, Guizhou Province, China. My name is Huang Chaofen. His name is Wang Changjiu. We came to Canada with our daughter's family. In Guiyangese, we call our daughter \"guniang\".'",
        ],
        audio: { file: "cache/audio/chinese_dialects/guiyang_dialect.wav", start: 0, voice: "f" },
      },
      {
        name: "Yunnan Dialect", wojak: "zh_yun", flag: "cn", speakers: "~260 million", scene: "forest", loc: null,
        cards: [
          "Yunnan, on China's borders with Myanmar, Laos and Vietnam, also speaks Southwestern Mandarin.",
          "Many Yunnan families moved south into Myanmar and Thailand. He was born in Chiang Mai, Thailand, and now lives in Taiwan.",
          "He said: 'Hello everyone, now I'm going to speak Yunnan dialect for you. I was born in Chiang Mai, Thailand, so I'm ethnically Chinese. My parents both came from Yunnan, through Burma, and later to Thailand…'",
        ],
        audio: { file: "cache/audio/chinese_dialects/yunnan_dialect.wav", start: 0, voice: "m" },
      },
      {
        name: "Shanghainese", wojak: "zh_sha_f", flag: "cn", speakers: "~14 million", scene: "hongkong", loc: null,
        cards: [
          "Shanghainese is a Wu dialect, spoken in and around Shanghai. A Mandarin speaker cannot understand it.",
          "'We' is 'ala' (阿拉) in Shanghainese, but 'wǒmen' in Mandarin.",
          "She said: 'Hello everyone, I'm a Shanghai native. I grew up here and have lots of childhood memories here. At home I spoke Shanghainese with my parents, but at school and at work we speak Putonghua, because from childhood our schools required us to speak Putonghua.'",
        ],
        audio: { file: "cache/audio/chinese_dialects/shanghainese.wav", start: 0, voice: "f" },
      },
      {
        name: "Linhai Dialect", wojak: "zh_lin", flag: "cn", speakers: "~80 million", scene: "village", loc: null,
        cards: [
          "Linhai is a city in Zhejiang, south of Shanghai. Its speech belongs to the southern branch of Wu (about 80 million speakers in all), quite different from Shanghainese.",
          "His subtitles write 'my name' as 我个名字, with the Wu word 个 where Mandarin says 的.",
          "He said: 'Hello everyone, my name is Cai… I come from Linhai, in Zhejiang. Linhai is a place…', and he goes on to talk about his hometown.",
        ],
        audio: { file: "cache/audio/chinese_dialects/linhai_dialect.wav", start: 0, voice: "m" },
      },
      {
        name: "Siyi Yue", wojak: "zh_yue", flag: "cn", speakers: "~4 million", scene: "tropical", loc: null,
        cards: [
          "Siyi Yue is spoken in four counties of Guangdong, south-west of Guangzhou. It is a cousin of Cantonese with different tones.",
          "Many of the first Chinese in America, from the 1850s gold rush on, came from these four counties, so this was their Cantonese.",
          "He said: 'Hello everyone, I'm Joseph Ho. I'm about 25 this year. I'm recording this in my hometown, Sunwui, and what I'm speaking now is Sunwui speech: it's actually a kind of Cantonese.'",
        ],
        audio: { file: "cache/audio/chinese_dialects/siyi_yue.wav", start: 0, voice: "m" },
      },
      {
        name: "Penang Hokkien", wojak: "zh_hok", flag: "my", speakers: "~28 million", scene: "beach", loc: null,
        cards: [
          "Hokkien is a Min language from Fujian, in south-east China, with about 28 million speakers. Emigrants carried it to Taiwan, Singapore and Malaysia.",
          "Timothy says Penang Hokkien is over 300 years old: older than the city of Penang itself, and full of Malay words.",
          "He said: 'Hello and greetings. My name is Timothy. I live in Penang, in Malaysia. My father is Sinning Chinese. My mother is Hokkien Chinese. As we live in Penang, we speak Penang Hokkien.'",
        ],
        audio: { file: "cache/audio/chinese_dialects/penang_hokkien.wav", start: 0, voice: "m" },
      },
    ],
  },
  portuguese_understand: {
    title: "Languages Portuguese Speakers Can Almost Understand", // same format as french/spanish_understand; audio: build_portuguese.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#046a38",
    items: [
      {
        name: "Fala", wojak: "pt_fax_f", flag: "es", speakers: "~10,000", scene: "sierra", loc: null,
        cards: [
          "Fala is spoken in just three villages of western Spain, in the Xálima valley right next to the Portuguese border.",
          "It is Galician-Portuguese, not Spanish: it says 'coisa' and 'muita', like Portuguese, where Spanish says 'cosa' and 'mucha'.",
          "She said: 'It is only here in the Xálima valley: only Valverde, San Martín and Eljas, only in those three places. Fala is one name for all of them, but in reality there are three varieties: lagarteiro, valverdeiro and mañego, with tiny differences between them.'",
        ],
        audio: { file: "cache/audio/portuguese_understand/fala.wav", start: 0, voice: "f" },
      },
      {
        name: "Mirandese", wojak: "pt_mwl", flag: "pt", speakers: "~3,500", scene: "hills", loc: null,
        cards: [
          "Mirandese is spoken around Miranda do Douro, in north-east Portugal. In 1999 Portugal officially recognised it: the only language of Portugal besides Portuguese.",
          "It is not a Portuguese dialect: it belongs to the Astur-Leonese family of Spain. 'Lhiçon' is Portuguese 'lição', a lesson.",
          "He is reading a poem, 'Geography Lesson' by Amadeu Ferreira: 'Sometimes I get such a longing for bells that I have to close my eyes and let them come, with their deep, long sound, to lull me at night... before the evening prayer bells.' Portuguese says 'sinos' for bells; Mirandese says 'campanas'.",
        ],
        audio: { file: "cache/audio/portuguese_understand/mirandese.wav", start: 0, voice: "m" },
      },
      {
        name: "Leonese", wojak: "pt_lnd", flag: "es", speakers: "up to ~50,000", scene: "village", loc: null,
        cards: [
          "Leonese is spoken in the old Kingdom of León, in north-west Spain. Mirandese, across the border, is its sister.",
          "The Kingdom of León once ruled the lands that became Portugal, before Portugal became independent in the 1100s.",
          "He said: 'Hello, I'm José Benito Mateos Pascual. I come from Peñaparda, in the Rebollal area of Salamanca, and there we have a way of speaking, the palra of Rebollal, one of the Leonese ones.' 'Palra' is speech, like Portuguese 'palrar', to chatter.",
        ],
        audio: { file: "cache/audio/portuguese_understand/leonese.wav", start: 0, voice: "m" },
      },
      {
        name: "Spanish", wojak: "pt_spa_f", flag: "hn", speakers: "~500 million", scene: "tropical", loc: null,
        cards: [
          "Spanish is Portuguese's biggest neighbour: about 500 million native speakers, from Spain to the Americas. She is from Honduras.",
          "Many words are almost the same: 'gente' is 'gente', 'mucho' is 'muito'. Portuguese speakers usually understand Spanish better than Spanish speakers understand Portuguese.",
          "She said: 'Hello, nice to meet you. My name is Azariah Amador, my first name is Azariah, and I'm speaking Spanish. I'm from Honduras, for those who don't know Honduras, because I travel a lot and people ask me: where are you from? And I say: I'm from Honduras.'",
        ],
        audio: { file: "cache/audio/portuguese_understand/spanish.wav", start: 0, voice: "f" },
      },
      {
        name: "Papiamento", wojak: "pt_pap", flag: "aw", speakers: "~340,000", scene: "beach", loc: null,
        cards: [
          "Papiamento is spoken on Aruba, Curaçao and Bonaire, in the Caribbean. Its name comes from 'papia', to talk.",
          "Many of its words come from Portuguese and Spanish, with Dutch too. 'Bon dia' is 'bom dia', and 'riba' (on) comes from 'arriba'.",
          "He said: 'Welcome to the first video of the Wikipedia Riba Aruba channel. This channel is a space to learn how to use Wikipedia, contribute to Wikimedia and take part in the Wikipedia Riba Aruba project: a movement to make knowledge about our islands more visible and accessible.'",
        ],
        audio: { file: "cache/audio/portuguese_understand/papiamento.wav", start: 0, voice: "m" },
      },
      {
        name: "Galician", wojak: "es_glg", flag: "es-ga", speakers: "~2.4 million", scene: "hills", loc: null,
        cards: [
          "Galician is spoken in Galicia, in north-west Spain, just north of Portugal. It is Portuguese's closest relative.",
          "In the Middle Ages they were one language, Galician-Portuguese: King Alfonso X of Castile wrote his famous songs in it.",
          "He played the lead in the Galician film 'O que arde' and says: 'Since it came out... I knew it would change, and it does: everything changes, your life changes. Now it's all hugs, greetings and affection, isn't it?' 'A vida', life, is the same word in both languages.",
        ],
        audio: { file: "cache/audio/portuguese_understand/galician.wav", start: 0, voice: "m" },
      },
    ],
  },
  italian_understand: {
    title: "Languages Italian Speakers Can Almost Understand", // same format as finnish/dutch_understand; audio: build_italian.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#008c45",
    items: [
      {
        name: "Neapolitan", wojak: "sl2_nap", flag: "it", speakers: "~5.7 million", scene: "hills", loc: null, photo: "it_neapolitan", place: "Vomero, Naples", photoPos: "50% 50%",
        cards: [
          "Neapolitan is spoken in Naples and across southern Italy. It has about 5.7 million speakers.",
          "Many Italians from the north find it hard to follow, because its vowels and words differ from standard Italian.",
          "He said: 'I'm from Naples, I'm from the Spanish Quarters. I live in the Quarters, one of the most beautiful neighbourhoods in the city. You can see Mount Vesuvius from there, and you feel great in Naples. My friends, come and visit!'",
        ],
        audio: { file: "cache/audio/italian_understand/neapolitan.wav", start: 0, voice: "m" },
      },
      {
        name: "Spanish", wojak: "pt_spa_f", flag: "es", speakers: "~520 million", scene: "tropical", loc: null, photo: "it_spanish", place: "Madrid, Spain", photoPos: "50% 50%",
        cards: [
          "Spanish has about 520 million native speakers. Italians can read it easily, because so many words are close.",
          "'Amico' is 'amigo', 'bocca' is 'boca', and 'chiave' is 'llave'.",
          "She said: 'Hello, nice to meet you. My name is Azariah Amador, and I'm speaking Spanish. I'm from Honduras, because I travel a lot, and people ask me where I'm from. And I say: I'm from Honduras.'",
        ],
        audio: { file: "cache/audio/italian_understand/spanish.wav", start: 0, voice: "f" },
      },
      {
        name: "Sicilian", wojak: "it_sic_m", flag: "it", speakers: "~4.7 million", scene: "beach", loc: null, photo: "it_sicilian", place: "Palermo, Sicily", photoPos: "50% 50%",
        cards: [
          "Sicilian is spoken on the island of Sicily and parts of southern Italy, by about 4.7 million people. It has been a literary language since the 12th century, when Emperor Frederick II encouraged poets to write in it.",
          "The Italian state does not recognise Sicilian as a language, so it is not taught in schools. Its speakers still use it every day at home.",
          "Sicilian is also spoken by emigrant communities, including in Louisiana in the United States.",
        ],
        audio: { file: "cache/audio/italian_understand/sicilian.wav", start: 0, voice: "m" },
      },
      {
        name: "Catalan", wojak: "es_cat_f", flag: "es-ct", speakers: "~9 million", scene: "adriatic", loc: null, photo: "it_catalan", place: "Barcelona, Catalonia", photoPos: "50% 50%",
        cards: [
          "Catalan is spoken in Catalonia, Valencia, the Balearic Islands and Andorra, by about 9 million people in total.",
          "Italians catch some of it: 'bon dia' is 'buongiorno', 'molt' is 'molto'.",
          "She said: 'Well, I'm Ona, I'm from Mallorca, and for me it's very hard to explain where I'm from.' 'Sóc' is 'sono', 'molt difícil explicar' is 'molto difficile da spiegare'.",
        ],
        audio: { file: "cache/audio/italian_understand/catalan.wav", start: 0, voice: "f" },
      },
      {
        name: "Lombard", wojak: "it_lom_young", flag: "it", speakers: "~3.8 million", scene: "alps", loc: null, photo: "it_lombard", place: "Lake Como, Lombardy", photoPos: "50% 50%",
        cards: [
          "Lombard is spoken across Lombardy, eastern Piedmont, Trentino and Italian-speaking Switzerland, by about 3.8 million people.",
          "The speaker says it is a language, not a dialect, and that it is disappearing because parents no longer teach it to their children.",
          "He said: 'Hello everyone. My name is Peder, Pietro in Italian, and I am speaking in Lombard. Lombard is a Western Neo-Latin language, similar to French, Spanish, Portuguese, Catalan, which is spoken in a big part of Northern Italy.'",
        ],
        audio: { file: "cache/audio/italian_understand/lombard.wav", start: 2.3, voice: "m" },
      },
      {
        name: "French", wojak: "it_fra_f", flag: "fr", speakers: "~312 million", scene: "tuscany", loc: null, photo: "it_french", place: "Paris, France", photoPos: "50% 50%",
        cards: [
          "French has about 312 million speakers in total, and about 74 million native speakers.",
          "Italian and French share many words, and many are close: 'amore' is 'amour'.",
          "She said: 'Hello, my name is Clara. I am 19 years old, and I am originally from Zaragoza in Spain, but now I live in Switzerland, in Neuchâtel, which is a small town in the French-speaking part of Switzerland.' At home her family speaks both Spanish and French.",
        ],
        audio: { file: "cache/audio/italian_understand/french.wav", start: 0, voice: "f" },
      },
      {
        name: "Sardinian", wojak: "es_srd", flag: "it", speakers: "~1 million", scene: "beach", loc: null, photo: "it_sardinian", place: "Near Nuoro, Sardinia", photoPos: "50% 50%",
        cards: [
          "Sardinian has about 1 million speakers, and many linguists see it as the Romance language that kept the most of Latin.",
          "There is no single Sardinian: this speaker uses a dialect from Siniscola, and he also learned the one from Nuoro.",
          "He said: 'Hi everyone, my name is Riccardo, and today I'll speak Sardinian. I'll make this video very short, because honestly I don't have much to say. But I can still talk a bit about the language, and about the dialect I'm speaking.'",
        ],
        audio: { file: "cache/audio/italian_understand/sardinian.wav", start: 0, voice: "m" },
      },
      {
        name: "Portuguese", wojak: "es_por_f", flag: "pt", speakers: "~265 million", scene: "beach", loc: null, photo: "it_portuguese", place: "Alfama, Lisbon", photoPos: "50% 50%",
        cards: [
          "Portuguese has about 265 million speakers in total, and most of them live in Brazil, not Portugal.",
          "Italians read it easily, but European Portuguese swallows its vowels, so it is harder to hear: 'amore' is 'amor', 'lingua' is 'língua'.",
          "She said: 'Hello, my name is Sara, I'm 23, I'm from Lisbon, the capital of Portugal, but right now I'm studying in the Netherlands.' 'Tenho' is 'tengo', 'estou a estudar' is 'estoy estudiando'.",
        ],
        audio: { file: "cache/audio/italian_understand/portuguese.wav", start: 0, voice: "f" },
      },
      {
        name: "Friulian", wojak: "it_fri_m", flag: "it", speakers: "~600,000", scene: "hills", loc: null, photo: "it_friulian", place: "Fella valley, Friuli", photoPos: "50% 50%",
        cards: [
          "Friulian is spoken in Friuli, in north-east Italy, by about 600,000 people in total, and about 420,000 regular speakers.",
          "Italy protects Friulian as a minority language by law.",
          "Friulian belongs to the Rhaeto-Romance family, together with Romansh and Ladin, which are spoken in the Alps.",
        ],
        audio: { file: "cache/audio/italian_understand/friulian.wav", start: 0, voice: "m" },
      },
      {
        name: "Romanian", wojak: "es_ron_f", flag: "ro", speakers: "~22 million", scene: "alps", loc: null, photo: "it_romanian", place: "Palace of the Parliament, Bucharest", photoPos: "50% 50%",
        cards: [
          "Romanian has about 22 million speakers, and it is the only big Romance language in Eastern Europe, surrounded by Slavic and Hungarian neighbours.",
          "Its word order is a surprise: it puts 'the' at the end of the word. 'Lup' is Italian 'lupo', and 'lupul' is 'il lupo'.",
          "She said: 'My home town is Cluj-Napoca, in the heart of Transylvania. You probably know Transylvania for its Count Dracula. But I'm not a vampire, so relax.' 'Conte' is 'conde', 'probabil' is 'probablemente'.",
        ],
        audio: { file: "cache/audio/italian_understand/romanian.wav", start: 0, voice: "f" },
      },
      {
        name: "Romansh", wojak: "rm_roman_m", flag: "ch", speakers: "~40,000", scene: "alps", loc: null, photo: "it_romansh", place: "Upper Engadin, Switzerland", photoPos: "50% 50%",
        cards: [
          "Romansh has about 40,000 main-language speakers, mostly in Graubünden, eastern Switzerland, where it is co-official with German.",
          "It is one of Switzerland's four national languages, alongside German, French and Italian, and it is the smallest of the four.",
          "Romansh has five main regional varieties. Rumantsch Grischun is the standard written form, used across Graubünden.",
        ],
        audio: { file: "cache/audio/italian_understand/romansh.wav", start: 0, voice: "m" },
      },
      {
        name: "Occitan", wojak: "fr_gsc_f", flag: "fr", speakers: "~200,000", scene: "hills", loc: null, photo: "it_occitan", place: "Gavarnie, Hautes-Pyrénées", photoPos: "50% 50%",
        cards: [
          "Occitan is the old language of southern France and parts of Italy and Spain. Estimates of its speakers vary widely, from about 200,000 to nearly 800,000.",
          "Its name comes from 'oc', its word for yes, while northern French said 'oïl', today 'oui'. In Italian, 'oc' is 'sì'.",
          "She said: 'Hello everyone, today I'm going to talk to you about the language of the Ribèra Baisha: the language of the heart, the language of my family, spoken in the plains next to the Pyrenees.' 'Lenga' is 'langue', 'familha' is 'famille'.",
        ],
        audio: { file: "cache/audio/italian_understand/occitan.wav", start: 0, voice: "f" },
      },
    ],
  },
  us_accents: {
    title: "American Accents be like (Part 1)", // real speeches; audio: build_us_accents.py
    layout: "story",
    reveal: true, // the quote card appears after the speech
    counterLabel: "accent",
    accent: "#3c3b6e",
    items: [
      {
        name: "New York", wojak: "us_trump", flag: "us", speakers: "New York", scene: "alps", loc: null, photo: "us_newyork", place: "Queens, New York", photoPos: "50% 50%",
        cards: [
          "New York City English drops the 'r' in words like 'car' and 'floor', unless a vowel follows it.",
          "The vowel in 'talk' and 'coffee' is often long and open in New York English.",
          "He said: 'To every family across our nation, the First Lady and I want to wish you all a very, very Merry Christmas.'",
        ],
        audio: { file: "cache/audio/us_accents/new_york.wav", start: 0.5, voice: "m" },
      },
      {
        name: "Georgia", wojak: "us_warnock", flag: "us", speakers: "Georgia", scene: "tropical", loc: null, photo: "us_georgia", place: "Savannah, Georgia", photoPos: "50% 50%",
        cards: [
          "Southern American English often makes the 'i' in 'time' into one long vowel, closer to 'tahm'.",
          "Southern speech often stretches vowels and slows down, a pattern many people call a drawl.",
          "He said: 'Mr. President, I rise today to express my joy in voting to confirm Judge Ketanji Brown Jackson to the United States Supreme Court.'",
        ],
        audio: { file: "cache/audio/us_accents/georgia.wav", start: 0, voice: "m" },
      },
      {
        name: "Illinois", wojak: "us_obama", flag: "us", speakers: "Illinois", scene: "village", loc: null, photo: "us_illinois", place: "Chicago, Illinois", photoPos: "50% 50%",
        cards: [
          "Chicago is part of the Northern Cities Vowel Shift: the vowel in 'cat' and 'bad' moves upward and forward.",
          "The shift affects much of the Great Lakes region, from Chicago to Detroit and Buffalo.",
          "He said: 'Mr. Speaker, Mr. Vice President, members of Congress, distinguished guests, and fellow Americans. Tonight, I want to begin by congratulating the men and women of the 112th Congress.'",
        ],
        audio: { file: "cache/audio/us_accents/illinois.wav", start: 0, voice: "m" },
      },
      {
        name: "Pennsylvania", wojak: "us_biden", flag: "us", speakers: "Pennsylvania", scene: "hills", loc: null, photo: "us_pennsylvania", place: "Scranton, Pennsylvania", photoPos: "50% 50%",
        cards: [
          "Most of Pennsylvania pronounces the 'r' after vowels, so 'car' and 'floor' keep their 'r'.",
          "Scranton is in northeastern Pennsylvania, where speech blends features from New York and the Midwest.",
          "He said: 'Simply put, the bill will lower health care costs for millions of Americans, and it will be the most important investment we have ever made in our energy security.'",
        ],
        audio: { file: "cache/audio/us_accents/pennsylvania.wav", start: 0, voice: "m" },
      },
      {
        name: "California", wojak: "us_harris", flag: "us", speakers: "California", scene: "beach", loc: null, photo: "us_california", place: "Oakland, California", photoPos: "50% 50%",
        cards: [
          "In the Bay Area around Oakland, vowels in words like 'goose' and 'food' move forward in the mouth.",
          "The Bay Area is one of the most mixed accent areas in the United States, with speakers from many backgrounds.",
          "She said: 'Three years ago, I spoke from your pulpit. I was there in the pews last year when I joined Congressman John Lewis on his annual civil rights pilgrimage.'",
        ],
        audio: { file: "cache/audio/us_accents/california.wav", start: 1.0, voice: "f" },
      },
    ],
  },
  french_part2: {
    title: "Languages French Speakers Can Almost Understand (Part 2)", // facts only, no translations; audio: build_french_part2.py
    layout: "story",
    reveal: true, // the cards appear after each clip ends; facts only, no translations
    counterLabel: "speakers",
    accent: "#0055a4",
    items: [
      {
        name: "Breton", wojak: "p2_breton", flag: "fr", speakers: "~107,000", scene: "beach", loc: null, photo: "p2_breton", place: "Brittany, France", photoPos: "50% 50%",
        cards: [
          "Breton is a Celtic language, closest to Welsh and Cornish, spoken in Brittany in western France.",
          "About 107,000 people speak Breton, all of them in Brittany.",
          "Breton has three main dialects: Léon, Trégor and Vannetais.",
        ],
        audio: { file: "cache/audio/french_part2/breton.wav", start: 0, voice: "m" },
      },
      {
        name: "Corsican", wojak: "p2_corsican", flag: "fr", speakers: "~105,000", scene: "hills", loc: null, photo: "p2_corsican", place: "Calvi, Corsica", photoPos: "50% 50%",
        cards: [
          "Corsican is a Romance language, closest to Tuscan Italian, spoken on the island of Corsica.",
          "About 105,000 people speak Corsican, mostly on the island.",
          "Corsican has several dialects, and it is taught in some schools on the island.",
        ],
        audio: { file: "cache/audio/french_part2/corsican.wav", start: 0, voice: "m" },
      },
      {
        name: "Walloon", wojak: "p2_walloon", flag: "be", speakers: "~600,000", scene: "hills", loc: null, photo: "p2_walloon", place: "Liège, Wallonia", photoPos: "50% 50%",
        cards: [
          "Walloon is a langue d'oïl, a Romance language close to French, spoken in Wallonia in southern Belgium.",
          "About 600,000 people have some knowledge of Walloon, and perhaps 300,000 use it actively, mostly in rural areas.",
          "Walloon is taught at university level, at the Haute École in Liège.",
        ],
        audio: { file: "cache/audio/french_part2/walloon.wav", start: 0, voice: "m" },
      },
      {
        name: "Alsatian", wojak: "p2_alsatian", flag: "fr", speakers: "~548,000", scene: "village", loc: null, photo: "p2_alsatian", place: "Colmar, Alsace", photoPos: "50% 50%",
        cards: [
          "Alsatian is an Alemannic and Franconian dialect group, closer to German than to French, spoken in Alsace in eastern France.",
          "A 1999 survey counted about 548,000 adult speakers in France, the second most spoken regional language after Occitan.",
          "In 2023, French public schools began offering Alsatian immersion for the first time.",
        ],
        audio: { file: "cache/audio/french_part2/alsatian.wav", start: 0, voice: "m" },
      },
      {
        name: "Franco-Provençal", wojak: "p2_cornetta_f", flag: "fr", speakers: "endangered", scene: "alps", loc: null, photo: "p2_franco", place: "Nus, Aosta Valley", photoPos: "50% 50%",
        cards: [
          "Franco-Provençal is a Gallo-Romance language, spoken in eastern France, western Switzerland and north-west Italy.",
          "Ethnologue classifies it as nearly extinct, and UNESCO lists it as endangered in France and Switzerland.",
          "Today it is mainly spoken as a native language in the Aosta Valley in Italy.",
        ],
        audio: { file: "cache/audio/french_part2/franco_provençal.wav", start: 0, voice: "f" },
      },
    ],
  },
  finnish_understand: {
    title: "Languages Finnish Speakers Can Almost Understand", // same format as dutch_understand; audio: build_finnish.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#002f6c",
    items: [
      {
        name: "Estonian", wojak: "fi_est_f", flag: "ee", speakers: "~1.2 million", scene: "baltic", loc: null, photo: "bg_fi_tallinn", place: "Old Town, Tallinn", photoPos: "50% 60%",
        cards: [
          "Estonian is Finnish's closest big cousin: about 1.2 million speakers, just 80 km across the sea from Helsinki.",
          "Watch out for false friends: 'hallitus' means the government in Finnish, but mould in Estonian.",
          "She said: 'Hi, I'm Liisi, I'm from Estonia. We're in Kosovo right now, in front of the National Library, which, it turns out, is one of the ugliest buildings in the world. But we don't think so: we think it's at least memorable, and that's pretty great in itself. We're on our second day here, looking around the Balkans.'",
        ],
        audio: { file: "cache/audio/finnish_understand/estonian.wav", start: 0, voice: "f" },
      },
      {
        name: "Siberian Ingrian Finnish", wojak: "fi_ing_f", flag: "ru", speakers: "~15 native", scene: "village", loc: null, photo: "bg_fi_ryzhkovo", place: "Ryzhkovo, Omsk Oblast, Siberia", photoPos: "50% 55%",
        cards: [
          "In 1802, villagers near St Petersburg disobeyed their landowners and were exiled to Siberia, more than 2,000 km east. Their Finnish went with them.",
          "In the village of Ryzhkovo it became a mixed language of its own, from Ingrian Finnish and Izhorian. At least 15 people still speak it natively.",
          "She was born in 1949. She said: 'And in the book there was a page from an ABC book. On the page there was a picture: a girl and a dog. [...] The dog stole the bread and brought it to the girl. They called the dog Veikko.'",
        ],
        audio: { file: "cache/audio/finnish_understand/siberian_ingrian_finnish.wav", start: 0, voice: "f" },
      },
      {
        name: "Livvi Karelian", wojak: "fi_liv_f", flag: "karelia", speakers: "~14,000-25,000", scene: "baltic", loc: null, photo: "bg_fi_olonets", place: "Smolensk Cathedral, Olonets", photoPos: "50% 55%",
        cards: [
          "Livvi, or Olonets Karelian, is spoken just across the border, in Russian Karelia, around the town of Olonets: 'Anuksenlinnu' in Livvi.",
          "She opens with 'Hyvää päiviä!', Finnish 'Hyvää päivää!' (good day). Livvi is written in Latin letters, with extra ones like č, š and ž.",
          "She said: 'Good afternoon! I'm Tatiana Boiko, a researcher of the Karelian language. I work at the Institute of Language, Literature and History. Karelian has three main dialects: Livvi, Karelian Proper and Ludic. In this short talk I'll speak about Livvi.'",
        ],
        audio: { file: "cache/audio/finnish_understand/livvi_karelian.wav", start: 0, voice: "f" },
      },
      {
        name: "Võro", wojak: "fi_vro", flag: "ee", speakers: "~75,000", scene: "baltic", loc: null, photo: "bg_fi_voru", place: "Lake Kavadi, Võru County", photoPos: "50% 50%",
        cards: [
          "Võro is spoken in south-east Estonia, in old Võru County, by about 75,000 people. It grew from the old South Estonian language, not from the Estonian of Tallinn.",
          "Like Finnish, and unlike standard Estonian, it kept vowel harmony. In 2004 Estonia sent a song in Võro to Eurovision.",
          "He said: 'My name is Toomas Kaun; around here they call me Kauna-Toomas. I'll tell my story, then. As far back as I can remember, I've spoken Võro. I'm from the countryside, from Võrumaa: I was born in Antsla. We have a big family.'",
        ],
        audio: { file: "cache/audio/finnish_understand/võro.wav", start: 0, voice: "m" },
      },
      {
        name: "Ludic", wojak: "fi_lud_f", flag: "karelia", speakers: "~300", scene: "baltic", loc: null, photo: "bg_fi_svyatozero", place: "Svyatozero village, Karelia", photoPos: "50% 55%",
        cards: [
          "Ludic sits between Karelian and Veps, near the western shore of Lake Onega. About 300 people speak it, a few children among them.",
          "Some call it a dialect of Karelian, some a language of its own. 'Head' is 'piä' (Finnish 'pää') and 'swamp' is 'suo', just like Finnish.",
          "She said: 'Hello! Ludic speakers live in the Olonets, Pryazha and Kondopoga districts of the Republic of Karelia, in places like Svyatozero, Pryazha, Konchezero, Lahte, Tivdiya and Kujärvi. Now Ludic is dying out. It's hard to say how many Ludians are left.'",
        ],
        audio: { file: "cache/audio/finnish_understand/ludic.wav", start: 0, voice: "f" },
      },
      {
        name: "Veps", wojak: "fi_vep", flag: "ru", speakers: "~1,300", scene: "baltic", loc: null, photo: "bg_fi_ladva", place: "Ladva, a Veps village", photoPos: "50% 55%",
        cards: [
          "Veps is the easternmost Finnic language still spoken, between lakes Ladoga and Onega in Russia. The 2020 census counted about 1,300 speakers.",
          "Cut off for centuries, it lost things Finnish kept: no consonant gradation, so no 'katu, kadun' switching. He is a learner, not a native speaker.",
          "He said: 'Hello everyone! My name is Eniisi. I live in Petrozavodsk, and I'm learning Veps. [...] I'm learning many languages, German among them. But Veps is the hardest of them all.'",
        ],
        audio: { file: "cache/audio/finnish_understand/veps.wav", start: 0, voice: "m" },
      },
      {
        name: "Hungarian", wojak: "fi_hun_f", flag: "hu", speakers: "~13 million", scene: "village", loc: null, photo: "bg_fi_budapest", place: "Parliament, Budapest", photoPos: "50% 50%",
        cards: [
          "The final boss: Hungarian is Finnish's distant relative. Both are Uralic languages, but they split thousands of years ago.",
          "A few old words survived: Finnish 'käsi' and Hungarian 'kéz' (hand), 'veri' and 'vér' (blood), 'kala' and 'hal' (fish).",
          "She said: 'I'm Orsi, I'm 23, I came from Hungary, from Budapest, and right now I live in Pristina, the capital of Kosovo. I've been living and working here for three months: I'm an intern at an international organisation.'",
        ],
        audio: { file: "cache/audio/finnish_understand/hungarian.wav", start: 0, voice: "f" },
      },
    ],
  },
  dutch_understand: {
    title: "Languages Dutch Speakers Can Almost Understand", // same format as swedish_understand; audio: build_dutch.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#ae1c28",
    items: [
      {
        name: "Brabantian", wojak: "nl_bra", flag: "nl", speakers: "~5 million", scene: "village", loc: null, photo: "bg_nl_helmond", place: "Helmond Castle, North Brabant", photoPos: "50% 55%",
        cards: [
          "Over 5 million people live where Brabantian is the everyday speech: the southern Netherlands and northern Belgium.",
          "Every town has its own version. He speaks Helmonds, from Helmond, in North Brabant.",
          "He said: 'Helmonds: are there still many people in Helmond who speak Helmonds? Not really. I still have a few friends I can talk Helmonds with now and then, but it's changing. Most parents don't speak Helmonds to their kids anymore.'",
        ],
        audio: { file: "cache/audio/dutch_understand/brabantian.wav", start: 0, voice: "m" },
      },
      {
        name: "Bildts", wojak: "nl_bil_f", flag: "nl", speakers: "~6,000", scene: "grassland", loc: null, photo: "bg_nl_bildt", place: "Sint Annaparochie, Het Bildt", photoPos: "60% 50%",
        cards: [
          "Het Bildt is land won from the sea in Friesland in 1505. Workers from Holland settled there and mixed their Dutch with the local Frisian.",
          "About 6,000 people speak Bildts as their mother tongue. They call themselves 'Bilkerts'.",
          "She said: 'I'm Anna Leijstra. I'm here today in the language pavilion Mem to give a Bildts lesson. I do that in winter: I teach Bildts to learners. I'm from Ouwe Dyk, I'm a real Bilkert. It's a beautiful language, and I'll read a little piece in that beautiful language.'",
        ],
        audio: { file: "cache/audio/dutch_understand/bildts.wav", start: 0, voice: "f" },
      },
      {
        name: "Afrikaans", wojak: "nl_afr", flag: "za", speakers: "~7 million", scene: "savanna", loc: null, photo: "bg_nl_afrikaans", place: "Afrikaans Language Monument, Paarl", photoPos: "60% 50%",
        cards: [
          "Afrikaans grew from the Dutch of 17th-century settlers at the Cape, in South Africa. About 7 million people speak it as their first language.",
          "It dropped most verb endings: 'ek is' for 'ik ben', 'jy is' for 'jij bent', 'hulle is' for 'zij zijn'.",
          "He said: 'Pleased to meet you. My name is Alaric Naudé, and I'm a professor of linguistics at the University of Suwon, in South Korea. Today I'm going to talk about Afrikaans and the difference between Afrikaans and Dutch: the kinds of words that are used, and where the words come from.'",
        ],
        audio: { file: "cache/audio/dutch_understand/afrikaans.wav", start: 0, voice: "m" },
      },
      {
        name: "Gronings", wojak: "nl_gro", flag: "nl", speakers: "~590,000", scene: "moorland", loc: null, photo: "bg_nl_groningen", place: "Martini Tower, Groningen", photoPos: "40% 50%",
        cards: [
          "Gronings is spoken in Groningen, in the north-east of the Netherlands. Linguists count it as Low Saxon, the Low German family, not Dutch.",
          "Some of its speakers call it a language of its own: 'Grunnegs'.",
          "He said: 'Yes, nice. I'm Theo de Groot. I'm a theatre maker: I'm a director, a writer, and I also act. And besides that, I'm a teacher of Gronings language and literature.'",
        ],
        audio: { file: "cache/audio/dutch_understand/gronings.wav", start: 0, voice: "m" },
      },
      {
        name: "West Frisian", wojak: "u_fry_f", flag: "nl", speakers: "~470,000", scene: "baltic", loc: null, photo: "bg_nl_leeuwarden", place: "Leeuwarden, Friesland", photoPos: "55% 50%",
        cards: [
          "Frisian is spoken in Friesland, in the north of the Netherlands, where it is an official language next to Dutch.",
          "It sounds close, but many words are not: cheese is 'tsiis', not 'kaas', and church is 'tsjerke', not 'kerk'.",
          "She said: 'I work for Afûk in Leeuwarden, and Afûk works to promote the Frisian language and culture in the broadest sense of the word. We have a specialised language bookshop, or gift shop, in Leeuwarden, and we are a publisher. We run promotional campaigns about the Frisian language.'",
        ],
        audio: { file: "cache/audio/dutch_understand/west_frisian.wav", start: 0, voice: "f" },
      },
      {
        name: "Sranan Tongo", wojak: "nl_srn", flag: "sr", speakers: "~500,000", scene: "amazon", loc: null, photo: "bg_nl_paramaribo", place: "Waterkant, Paramaribo", photoPos: "50% 50%",
        cards: [
          "Sranan Tongo is the common language of Suriname, a Dutch colony until 1975. It is based on English, with many Dutch words.",
          "Dutch street slang took words from it: 'mattie' (friend) comes from Sranan 'mati'. He is Dutch and learned Sranan in Amsterdam.",
          "He said: 'Good evening, brothers and sisters. My name is Hans. For five years now I've been speaking Sranan Tongo here in Amsterdam, in the Netherlands. The reason I learned this language: if you grow up in Amsterdam, you hear people speaking Sranan Tongo everywhere.'",
        ],
        audio: { file: "cache/audio/dutch_understand/sranan_tongo.wav", start: 0, voice: "m" },
      },
    ],
  },
  swedish_understand: {
    title: "Languages Swedish Speakers Can Almost Understand", // same format as portuguese_understand; audio: build_swedish.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#006aa7",
    items: [
      {
        name: "Norwegian", wojak: "sv_nor", flag: "no", speakers: "~5 million", scene: "alaska", loc: null,
        cards: [
          "Norway and Sweden shared one king from 1814 to 1905. Of all their neighbours, Swedes understand Norwegians best.",
          "Norway has no official spoken standard: people speak their local dialect, even on TV. He is from Kristiansund, on the west coast.",
          "He said: 'I've chosen to talk a little about being a grandfather. I'm grandfather to three grandchildren, and I'm lucky that they live near me, so I see them quite often. I've decided that my role is to be the world's best grandfather.' He says 'farfar', father's father, exactly like Swedish.",
        ],
        audio: { file: "cache/audio/swedish_understand/norwegian.wav", start: 0, voice: "m" },
      },
      {
        name: "Åland Swedish", wojak: "sv_ala", flag: "ax", speakers: "~26,000", scene: "baltic", loc: null,
        cards: [
          "Åland is a group of islands between Sweden and Finland. It belongs to Finland, but Swedish is its only official language.",
          "He was born in 1896 in Eckerö, at Åland's western tip, and was recorded in 1971 by the Society of Swedish Literature in Finland.",
          "He said: 'Yes, here in this village there were ten farmers. And each farmer had his crofter, who lived a little way off, up on the hill there, and they had a potato field from the farm.' A crofter, 'torpare', rented a small plot and paid with days of work.",
        ],
        audio: { file: "cache/audio/swedish_understand/åland_swedish.wav", start: 0, voice: "m" },
      },
      {
        name: "Danish", wojak: "sv_dan_f", flag: "dk", speakers: "~6 million", scene: "copenhagen", loc: null,
        cards: [
          "Written Danish is easy for Swedes, but spoken Danish is not: Danish swallows many of its consonants.",
          "Denmark ruled southern Sweden, Skåne, until 1658. Swedes near Copenhagen still understand Danish better than other Swedes.",
          "She is reading the Danish Wikipedia article on the Sun: 'The Sun, in Latin Sol, in Greek Helios, is the star that, with its planets, makes up the Solar System. The Earth and other matter, including other planets, asteroids, meteoroids, comets and dust, orbit the Sun, which holds about 99.8% of the Solar System's mass.'",
        ],
        audio: { file: "cache/audio/swedish_understand/danish.wav", start: 0, voice: "f" },
      },
      {
        name: "Närpes Dialect", wojak: "sv_nar", flag: "fi", speakers: "~7,000", scene: "forest", loc: null,
        cards: [
          "Närpes is a town on Finland's west coast where most people speak Swedish. Other Swedish speakers find its dialect hard to follow.",
          "It keeps very old forms: 'he' means 'det' (it), and 'he va ju' is 'det var ju'.",
          "Asked where they used to go swimming, he said: 'We were out here at Sundfjärden, down at Sundet as we call it, and Österfjärden. But mostly we were down at Sundet. It used to be a fishing spot down there, but it's dead now: it has become too shallow, and the water is bad.'",
        ],
        audio: { file: "cache/audio/swedish_understand/närpes_dialect.wav", start: 0, voice: "m" },
      },
      {
        name: "Icelandic", wojak: "sv_isl", flag: "is", speakers: "~330,000", scene: "greenland", loc: null,
        cards: [
          "Icelandic has changed so little that Icelanders can still read the sagas written about 800 years ago.",
          "Swedish lost most of its noun cases centuries ago. Icelandic kept all four: one word for fjord, 'fjörður', has 16 forms.",
          "He said: 'Good morning. Today I'm going to speak Icelandic, and about Icelandic. Icelandic is hard and complicated, and a lot in it confuses Icelanders and foreigners. There are difficult words like tálkn (gills): it's quite hard to say if you're not born and raised in Iceland.'",
        ],
        audio: { file: "cache/audio/swedish_understand/icelandic.wav", start: 0, voice: "m" },
      },
      {
        name: "Runic Swedish", wojak: "sv_run_f", flag: "se", speakers: "none today", scene: "dalarna", loc: null,
        cards: [
          "This is how Swedish may have sounded about 1,000 years ago: a runologist reads a Gotland runestone (G 134, Sjonhem) in reconstructed Runic Swedish.",
          "Two parents raised stones for their three sons. One was killed on a journey by 'Blakumen', most likely Vlachs, in south-eastern Europe.",
          "She read: 'Hróðvísl and Hróðelfr had the stones raised after their three sons. This one after Hróðfoss: the Vlachs betrayed him on a journey. God help Hróðfoss's soul. God betray those who betrayed him.' 'Gud hjälp' is still Swedish.",
        ],
        audio: { file: "cache/audio/swedish_understand/runic_swedish.wav", start: 0, voice: "f" },
      },
      {
        name: "Old Norse", wojak: "sv_non", flag: "is", speakers: "none today", scene: "moorland", loc: null,
        cards: [
          "Old Norse was the language of the Vikings. Swedish, Norwegian, Danish, Icelandic and Faroese all come from it.",
          "He is linguist Jackson Crawford, reading the Edda poem Reginsmál with a reconstructed pronunciation of the early 1200s.",
          "He read: Loki: 'What is this fish that runs in the flood and cannot guard itself from harm? Ransom your head from Hel: find me the flame of the water (gold).' Andvari: 'Andvari is my name, Óinn was my father; many a waterfall have I passed.' 'Ek heiti' is 'jag heter'.",
        ],
        audio: { file: "cache/audio/swedish_understand/old_norse.wav", start: 0, voice: "m" },
      },
    ],
  },
  spanish_understand: {
    title: "Languages Spanish Speakers Can Almost Understand", // same format as german/arabic_understand; audio: build_spanish.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#c60b1e",
    items: [
      {
        name: "Romanian", wojak: "es_ron_f", flag: "ro", speakers: "~24 million", scene: "alps", loc: null,
        cards: [
          "Romanian is the only big Romance language in Eastern Europe, surrounded by Slavic and Hungarian neighbours.",
          "It puts 'the' at the end of the word: 'lup' is a wolf, 'lupul' is the wolf.",
          "She said: 'My home town is Cluj-Napoca, in the heart of Transylvania. You probably know Transylvania for its Count Dracula. But I'm not a vampire, so relax.' 'Conte' is 'conde', 'probabil' is 'probablemente'.",
        ],
        audio: { file: "cache/audio/spanish_understand/romanian.wav", start: 0, voice: "f" },
      },
      {
        name: "Sardinian", wojak: "es_srd", flag: "it", speakers: "~1 million", scene: "beach", loc: null,
        cards: [
          "Sardinian is spoken on the island of Sardinia, and it is often called the living language closest to Latin.",
          "'Domo' means house, straight from Latin 'domus', where Spanish says 'casa'.",
          "Fun fact: our AI speech tool listened to this clip and guessed it was Latin!",
        ],
        audio: { file: "cache/audio/spanish_understand/sardinian.wav", start: 0, voice: "m" },
      },
      {
        name: "Catalan", wojak: "es_cat_f", flag: "es", speakers: "~10 million", scene: "adriatic", loc: null,
        cards: [
          "Catalan is spoken in Catalonia, Valencia, the Balearic Islands and Andorra, where it is the only official language.",
          "It sits between Spanish and French: 'bon dia' is 'buenos d\u00edas', 'molt' is 'muy'.",
          "She said: 'Well, I'm Ona, I'm from Mallorca, and for me it's very hard to explain where I'm from.' 'S\u00f3c' is 'soy', 'molt dif\u00edcil explicar' is 'muy dif\u00edcil explicar'.",
        ],
        audio: { file: "cache/audio/spanish_understand/catalan.wav", start: 0, voice: "f" },
      },
      {
        name: "Italian", wojak: "es_ita_f", flag: "it", speakers: "~65 million", scene: "tuscany", loc: null,
        cards: [
          "Italian and Spanish share about 82% of their vocabulary, so many sentences are easy to follow.",
          "But beware: Italian 'burro' is butter, and Spanish 'burro' is a donkey!",
          "She is explaining a Sicilian word in Italian: it describes someone who stands still and doesn't move, like a little nativity statue. 'Non si muove' is 'no se mueve'.",
        ],
        audio: { file: "cache/audio/spanish_understand/italian.wav", start: 0, voice: "f" },
      },
      {
        name: "Portuguese", wojak: "es_por_f", flag: "pt", speakers: "~260 million", scene: "beach", loc: null,
        cards: [
          "Portuguese has over 260 million speakers, and most of them live in Brazil, not Portugal.",
          "Spanish speakers read it easily, but European Portuguese swallows its vowels, so it is harder to hear.",
          "She said: 'Hello, my name is Sara, I'm 23, I'm from Lisbon, the capital of Portugal, but right now I'm studying in the Netherlands.' 'Tenho' is 'tengo', 'estou a estudar' is 'estoy estudiando'.",
        ],
        audio: { file: "cache/audio/spanish_understand/portuguese.wav", start: 0, voice: "f" },
      },
      {
        name: "Galician", wojak: "es_glg", flag: "es", speakers: "~2.4 million", scene: "hills", loc: null,
        cards: [
          "Galician is spoken in Galicia, in northwest Spain, and in the Middle Ages it was the same language as Portuguese.",
          "Galician is co-official with Spanish in Galicia, and most Galicians switch between them every day.",
          "He said: 'We're going to Galicia, to Fonsagrada, to talk to a man who, without wanting or knowing it, became the star of a film.' 'Home' is 'hombre', 'sen' is 'sin', 'chegou' is 'lleg\u00f3'.",
        ],
        audio: { file: "cache/audio/spanish_understand/galician.wav", start: 0, voice: "m" },
      },
      {
        name: "Extremaduran", wojak: "es_ext", flag: "es", speakers: "~200,000", scene: "sierra", loc: null,
        cards: [
          "Extremaduran is spoken in the north of Extremadura, in western Spain, and it is not officially recognised.",
          "It comes from the same old roots as Asturian and Leonese, not from Spanish.",
          "He said: 'We're in a conference room at the University of... no, of Amsterdam, which today closes the International Congress of Minority Languages of Europe.' 'Arremata' is 'termina'.",
        ],
        audio: { file: "cache/audio/spanish_understand/extremaduran.wav", start: 0, voice: "m" },
      },
      {
        name: "Asturian", wojak: "es_ast", flag: "es", speakers: "~100,000", scene: "hills", loc: null,
        cards: [
          "Asturian is spoken in Asturias, on Spain\u2019s north coast, by about 100,000 native speakers and many more learners.",
          "It is protected by law but still not an official language of Spain.",
          "He said: 'My name's V\u00edctor, I come from Oviedo, I speak Asturian, a minority language in the north of Spain.' 'Uvi\u00e9u' is 'Oviedo', 'falante' is 'hablante', 'ye' is 'es'.",
        ],
        audio: { file: "cache/audio/spanish_understand/asturian.wav", start: 0, voice: "m" },
      },
    ],
  },
  arabic_understand: {
    title: "Languages Arabic Speakers Can Almost Understand", // same format as german/slavic/turkic; audio: build_arabic.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#007a3d",
    items: [
      {
        name: "Hausa", wojak: "ar_hau", flag: "ng", speakers: "~80 million", scene: "savanna", loc: null,
        cards: [
          "Hausa is spoken across West Africa, mostly in Nigeria and Niger, and for centuries it was written in Arabic letters.",
          "Many Hausa words came with Islam and trade across the Sahara.",
          "He is talking about where the Hausa people come from: 'asali' is \u0623\u0635\u0644 (origin), 'kabila' is \u0642\u0628\u064a\u0644\u0629 (tribe), and 'bayani' is \u0628\u064a\u0627\u0646 (explanation).",
        ],
        audio: { file: "cache/audio/arabic_understand/hausa.wav", start: 0, voice: "m" },
      },
      {
        name: "Swahili", wojak: "sc_swh", flag: "tz", speakers: "~200 million", scene: "savanna", loc: null,
        cards: [
          "Swahili\u2019s very name comes from Arabic \u0633\u0648\u0627\u062d\u0644, 'coasts': it was the language of the East African coast.",
          "It is a Bantu language, but centuries of trade with Arab sailors filled it with Arabic words.",
          "He said: 'I learned through education, at school. I love culture, I love to travel.' 'Elimu' is \u0639\u0644\u0645, 'utamaduni' is \u062a\u0645\u062f\u0651\u0646, and 'kusafiri' is \u0633\u0641\u0631.",
        ],
        audio: { file: "cache/audio/arabic_understand/swahili.wav", start: 0, voice: "m" },
      },
      {
        name: "Turkish", wojak: "cs_tur_f", flag: "tr", speakers: "~85 million", scene: "istanbul", loc: null,
        cards: [
          "Turkish was written in Arabic letters until 1928, when it switched to the Latin alphabet.",
          "It is not related to Arabic at all, but it borrowed thousands of Arabic words.",
          "She said: 'Hello, I'm Ela Kasap, born in 1986 in Prishtina, Kosovo. I work here as a journalist.' 'Merhaba' is \u0645\u0631\u062d\u0628\u0627, and her surname 'Kasap' is \u0642\u0635\u0651\u0627\u0628, a butcher!",
        ],
        audio: { file: "cache/audio/arabic_understand/turkish.wav", start: 0, voice: "f" },
      },
      {
        name: "Persian", wojak: "ar_fas", flag: "ir", speakers: "~80 million", scene: "zagros", loc: null,
        cards: [
          "Persian is a cousin of English, not of Arabic, but it is written in Arabic letters.",
          "After the 7th century, Persian took in so many Arabic words that a large part of its vocabulary is Arabic.",
          "He said: 'There are different languages and religions in Iran: Zoroastrianism, Judaism, Christianity, Islam and others.' 'Din' is \u062f\u064a\u0646, 'mokhtalef' is \u0645\u062e\u062a\u0644\u0641, 'nazar' is \u0646\u0638\u0631.",
        ],
        audio: { file: "cache/audio/arabic_understand/persian.wav", start: 0, voice: "m" },
      },
      {
        name: "Urdu", wojak: "ar_urd_f", flag: "pk", speakers: "~230 million", scene: "village", loc: null,
        cards: [
          "Urdu is the national language of Pakistan, written in a Persian style of the Arabic script.",
          "Spoken Urdu is almost the same as Hindi, but Urdu keeps more Arabic and Persian words.",
          "She said: 'I left my old traditions behind. Not on purpose, but I think it was the effect of my environment.' 'Rivayat' is \u0631\u0648\u0627\u064a\u0629, 'zaroori' is \u0636\u0631\u0648\u0631\u064a, 'khayal' is \u062e\u064a\u0627\u0644, 'asar' is \u0623\u062b\u0631.",
        ],
        audio: { file: "cache/audio/arabic_understand/urdu.wav", start: 0, voice: "f" },
      },
      {
        name: "Hebrew", wojak: "ar_heb", flag: "il", speakers: "~9 million", scene: "arabia", loc: null,
        cards: [
          "Hebrew is a Semitic language like Arabic, so many words share the same three-letter roots.",
          "It stopped being spoken at home for centuries and was revived as a daily language about 150 years ago.",
          "He said: 'Now I'll speak Hebrew. I started learning it when I was 10, and moved to Israel at 11.' 'Ani' is \u0623\u0646\u0627, and 'ben 10' (age 10) is like Arabic 'ibn 10'.",
        ],
        audio: { file: "cache/audio/arabic_understand/hebrew.wav", start: 0, voice: "m" },
      },
      {
        name: "Aramaic", wojak: "ar_arc", flag: "sy", speakers: "~1 million", scene: "arabia", loc: null,
        cards: [
          "Aramaic was the everyday language of the Middle East for over 1,000 years, and the language Jesus spoke.",
          "This is the Lord\u2019s Prayer in Syriac, a form of Aramaic still used in church today.",
          "'Abun d-bashmayo, nethqadash shmokh, tithe malkuthokh' sounds like '\u0623\u0628\u0627\u0646\u0627 \u0627\u0644\u0630\u064a \u0641\u064a \u0627\u0644\u0633\u0645\u0627\u0648\u0627\u062a\u060c \u0644\u064a\u062a\u0642\u062f\u0651\u0633 \u0627\u0633\u0645\u0643\u060c \u0644\u064a\u0623\u062a\u0650 \u0645\u0644\u0643\u0648\u062a\u0643'.",
        ],
        audio: { file: "cache/audio/arabic_understand/aramaic.wav", start: 0, voice: "m" },
      },
      {
        name: "Maltese", wojak: "ar_mlt", flag: "mt", speakers: "~520,000", scene: "adriatic", loc: null,
        cards: [
          "Maltese is the only Semitic language that is official in the European Union, and it is written in Latin letters.",
          "It grew out of the Arabic of Sicily and North Africa, then took many Italian and English words.",
          "These are everyday Maltese words: 'a\u0127na' is \u0646\u062d\u0646, 'ktieb' is \u0643\u062a\u0627\u0628, 'g\u017cira' is \u062c\u0632\u064a\u0631\u0629, 'belt' is \u0628\u0644\u062f, '\u0127ob\u017ca' is \u062e\u0628\u0632\u0629, 'a\u0127mar' is \u0623\u062d\u0645\u0631, 'mill-\u0121did' is \u0645\u0646 \u062c\u062f\u064a\u062f, 'llejla' is \u0627\u0644\u0644\u064a\u0644\u0629.",
        ],
        audio: { file: "cache/audio/arabic_understand/maltese.wav", start: 0, voice: "m" },
      },
    ],
  },
  german: {
    title: "Languages German Speakers Can Almost Understand", // same format as slavic/turkic; audio: build_german.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#dd0000",
    items: [
      {
        name: "Luxembourgish", wojak: "s_nld", flag: "lu", speakers: "~400,000", scene: "hills", loc: null,
        cards: [
          "Luxembourgish is the national language of Luxembourg, where people also use French and German every day.",
          "It grew out of a Moselle Franconian dialect of German and became an official language only in 1984.",
          "He said: 'My name is Mark Schroeder, I come originally from Luxembourg, I am Luxembourgish.' 'M\u00e4in Numm ass' is German 'Mein Name ist'.",
        ],
        audio: { file: "WIKITONGUES- Mark speaking Luxembourgish.webm", start: 0.0 },
      },
      {
        name: "Alsatian", wojak: "e_bildts", flag: "fr", speakers: "~500,000", scene: "village", loc: null,
        cards: [
          "Alsatian is spoken in Alsace, in eastern France, a region that switched between France and Germany four times between 1871 and 1945.",
          "Most young people in Alsace now grow up speaking French, so the language is kept alive mostly by older speakers.",
          "He said: 'My name is Dominique Lang. I'm from here, I live in a small town about 25 kilometres from Strasbourg.' 'Ich heiss' is German 'Ich hei\u00dfe'.",
        ],
        audio: { file: "WIKITONGUES- Dominique speaking Alsatian.webm", start: 0.0 },
      },
      {
        name: "Swiss German", wojak: "s_pol_f", flag: "ch", speakers: "~5 million", scene: "alps", loc: null,
        cards: [
          "Swiss German is what most people in German-speaking Switzerland speak every day, but they write in Standard German.",
          "Every region has its own words: in Zurich an apple core is a 'B\u00fctschgi', and other cantons call it something else.",
          "She said: 'Hello everyone, I'm Fabia, and this is my workplace at the Swiss Federation of the Deaf. I've only worked here a short time.' 'Gr\u00fcezi mitenand' means 'Gr\u00fc\u00df euch alle'.",
        ],
        audio: { file: "WIKITONGUES- Fabia speaking Swiss German.webm", start: 0.2 },
      },
      {
        name: "Yiddish", wojak: "s_ces_f", flag: "us", speakers: "~600,000", scene: "prague", loc: null,
        cards: [
          "Yiddish grew out of medieval German about 1,000 years ago, but it is written in the Hebrew alphabet.",
          "Today most native speakers live in Hasidic communities in places like New York, Israel and London.",
          "Suri said: 'My first language is Yiddish. I still speak Yiddish with my mom, my dad, my sister. No, not my sister, my brother.' 'Bruder' is the same word in German.",
        ],
        audio: { file: "WIKITONGUES- Suri speaking Yiddish.webm", start: 2.0, voice: "f" },
      },
      {
        name: "Limburgish", wojak: "s_slk_f", flag: "nl", speakers: "~1.3 million", scene: "village", loc: null,
        cards: [
          "Limburgish is spoken in the south of the Netherlands and in Belgium, right next to the German border.",
          "It is tonal: like Swedish and Norwegian, some Limburgish words differ only in their melody.",
          "She said: 'Hi, my name is Carolien. I come from Roermond, in the middle of Limburg in the Netherlands. I actually speak dialect, it's the first language I learned.'",
        ],
        audio: { file: "WIKITONGUES- Carolien speaking Limburgish.webm", start: 3.4 },
      },
      {
        name: "Dutch", wojak: "s_nld_f", flag: "nl", speakers: "~25 million", scene: "copenhagen", loc: null,
        cards: [
          "Dutch is spoken in the Netherlands, Belgium and Suriname, and it sits right between German and English.",
          "A false friend: Dutch 'bellen' means 'to phone', but German 'bellen' means 'to bark'.",
          "She said: 'Hi, I'm Eva, I'm from the Netherlands. I've been here in America for about a month. And the funny thing is, before I came here I didn't really think the Netherlands had a culture.'",
        ],
        audio: { file: "WIKITONGUES- Eva speaking Dutch.webm", start: 0.0 },
      },
      {
        name: "Afrikaans", wojak: "sl2_isl", flag: "za", speakers: "~7 million", scene: "savanna", loc: null,
        cards: [
          "Afrikaans grew out of the Dutch of settlers who came to the Cape from 1652, so it is a daughter of Dutch.",
          "It dropped almost all verb endings: 'ek is, jy is, hy is', where German says 'ich bin, du bist, er ist'.",
          "He said: 'Hello, I'm Roussow. I'm here in Cape Town, at Wikimania in 2018. I was originally born and raised in Windhoek', in Namibia. 'Gebore' is German 'geboren'.",
        ],
        audio: { file: "WIKITONGUES- Roussow speaking Afrikaans.webm", start: 4.0 },
      },
      {
        name: "West Frisian", wojak: "u_fry_f", flag: "nl", speakers: "~470,000", scene: "moorland", loc: null,
        cards: [
          "West Frisian is spoken in Friesland, in the north of the Netherlands, and it is one of English\u2019s closest relatives.",
          "An old rhyme, 'b\u00fbter, brea en griene tsiis', sounds almost like English 'butter, bread and green cheese'.",
          "She said: 'Hello, I'm Sjoukje, I live in Friesland, one of the northern provinces of the Netherlands. In Friesland we speak Frisian. I work at the Af\u00fbk in Leeuwarden.'",
        ],
        audio: { file: "WIKITONGUES- Sjoukje speaking West Frisian.webm", start: 0.2 },
      },
    ],
  },
  slavic: {
    title: "Languages Russian Speakers Can Almost Understand", // viewer request (@arpetr3458); audio: build_slavic.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#0039a6",
    items: [
      {
        name: "Czech", wojak: "s_ces", flag: "cz", speakers: "~10 million", scene: "prague", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", glasses: true, outfit: { type: "shirt", color: "#c8b48a", vest: "#c8b48a" }, expression: "smile" },
        cards: [
          "Czech is spoken in the Czech Republic. Its famous 'ř' sound is so hard that Czech children are often the last to learn it.",
          "Czech and Russian have false friends: Czech 'čerstvý' means 'fresh', but Russian 'чёрствый' means 'stale'.",
          "He read: 'He was a Czech prince, son of Vratislav I and Drahomíra, the younger brother of Saint Wenceslas.' 'Mladší bratr svatého Václava' is Russian 'младший брат святого Вацлава'.",
        ],
        audio: { file: "incoming/slavic/Boleslav I.ogg", start: 10.0 },
      },
      {
        name: "Polish", wojak: "s_pol_f", flag: "pl", speakers: "~40 million", scene: "village", loc: null,
        char: { skin: "light", hair: "long", hairColor: "brown", outfit: { type: "shirt", color: "#c0392b", vest: "#c0392b" }, expression: "smile" },
        cards: [
          "Polish is the most spoken West Slavic language, with about 40 million speakers. It is written in the Latin alphabet, not Cyrillic.",
          "A famous false friend: Polish 'uroda' means 'beauty', but Russian 'урод' means an ugly person.",
          "She said: 'Hi, my name is Marta and I come from Poland. I have always loved Polish, mainly because it is very difficult and complicated.' 'Język' is Russian 'язык', and 'trudny' is 'трудный'.",
        ],
        audio: { file: "incoming/slavic/WIKITONGUES- Marta speaking Polish.wav", start: 0.0 },
      },
      {
        name: "Serbian", wojak: "s_srp_f", flag: "rs", speakers: "~10 million", scene: "hills", loc: null,
        char: { skin: "light", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#1f3a68", vest: "#1f3a68" }, expression: "smile" },
        cards: [
          "Serbian is the only European language that uses two alphabets every day: Cyrillic and Latin.",
          "Serbian kept some old Slavic words with no vowel at all: 'krv' is Russian 'кровь', and 'prst' is the old Russian 'перст' (finger).",
          "She read: 'A sound is the smallest unit of speech. In everyday language, it is the smallest unit written with a letter.' 'Glas' is the old Russian 'глас', but careful: Serbian 'slovo' means 'letter', not 'word'.",
        ],
        audio: { file: "incoming/slavic/Glas-.ogg", start: 0.0 },
      },
      {
        name: "Bulgarian", wojak: "s_bul", flag: "bg", speakers: "~8 million", scene: "grassland", loc: null,
        char: { skin: "light", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#555b63", vest: "#555b63" }, expression: "smile" },
        cards: [
          "The Cyrillic alphabet that Russian uses today was created in the First Bulgarian Empire, more than 1,000 years ago.",
          "Bulgarian lost almost all its noun cases and puts 'the' at the end of the word: 'град' is a city, 'градът' is the city.",
          "He said: 'The word dobrovolets comes from good will: a person who, of their own free will, takes on some work.' Russian has the same word: 'доброволец', from 'добрая воля'.",
        ],
        audio: { file: "incoming/slavic/Dobrovolets.ogg", start: 0.6 },
      },
      {
        name: "Ukrainian", wojak: "s_ukr_f", flag: "ua", speakers: "~35 million", scene: "grassland", loc: null,
        char: { skin: "light", hair: "long", hairColor: "blonde", outfit: { type: "shirt", color: "#e0a526", vest: "#e0a526" }, expression: "smile" },
        cards: [
          "Ukrainian shares a lot of grammar with Russian, but many everyday words differ: 'thank you' is 'дякую', not 'спасибо'.",
          "In vocabulary, Ukrainian is closer to Belarusian and Polish than to Russian.",
          "She said: 'My name is Vira. I really love translating Wikipedia articles. I think the more information there is in Ukrainian, the better for everyone.' 'Дуже люблю перекладати' is Russian 'очень люблю переводить'.",
        ],
        audio: { file: "incoming/slavic/WIKITONGUES- Vira speaking Ukrainian.wav", start: 0.0 },
      },
      {
        name: "Belarusian", wojak: "s_bel", flag: "by", speakers: "~5 million", scene: "forest", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#f4f1e8", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Belarusian is spoken in Belarus, although most people there use Russian in daily life.",
          "Belarusian spells words the way Russians actually pronounce them: Russian 'молоко' (milk) is Belarusian 'малако'.",
          "He recited a poem: 'Трэба дома бываць часцей, трэба дома бываць не госцем.' In Russian: 'Надо дома бывать чаще, надо дома бывать не гостем.' You should come home more often, and not as a guest.",
        ],
        audio: { file: "incoming/slavic/WIKITONGUES- Uladzislau speaking Belarusian.wav", start: 0.0 },
      },
    ],
  },
  turkic: {
    title: "Languages Turkish Speakers Can Almost Understand", // viewer request (@arpetr3458); audio: build_turkic.py
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#e30a17",
    items: [
      {
        name: "Kyrgyz", wojak: "t_kir", flag: "kg", speakers: "~5 million", scene: "himalaya", loc: null,
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#8a8f98", vest: "#8a8f98" }, expression: "smile" },
        cards: [
          "Kyrgyz is spoken in Kyrgyzstan, in the mountains of Central Asia. Its national epic, Manas, is one of the longest poems ever recorded.",
          "Turkish and Kyrgyz split into different branches of the Turkic family long ago, so many everyday words no longer match.",
          "Two friends wish each other good grades on their exams. 'Jakshy' (good) survives in Turkish only as the rare old word 'yahşi'.",
        ],
        audio: { file: "incoming/turkic/An example of a dialogue in Kyrgyz. Two friends are communicating.wav", start: 0.0 },
      },
      {
        name: "Kazakh", wojak: "t_kaz", flag: "kz", speakers: "~13 million", scene: "steppe", loc: null,
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f3a68", vest: "#1f3a68" }, expression: "smile" },
        cards: [
          "Kazakh is spoken across the steppe of Kazakhstan, the biggest landlocked country in the world.",
          "Kazakh is switching from the Cyrillic alphabet to the Latin one, the same move Turkey made in 1928.",
          "He said: 'The time it takes the Earth to go once around the Sun is called a year. The year has twelve months.' 'Jyl' and 'on eki ai' are Turkish 'yıl' and 'on iki ay'.",
        ],
        audio: { file: "incoming/turkic/Qazaqsha zhyl sanau.ogg", start: 0.0 },
      },
      {
        name: "Uzbek", wojak: "t_uzb_f", flag: "uz", speakers: "~35 million", scene: "dunes", loc: null,
        char: { skin: "light", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#3a6fd8", vest: "#3a6fd8" }, expression: "smile" },
        cards: [
          "Uzbek is the most spoken Turkic language after Turkish, with about 35 million speakers, mostly in Uzbekistan.",
          "Centuries next to Persian wore away most of its vowel harmony, the rule that makes Turkish words sound so smooth.",
          "She said: 'In one of the battles of World War Two, Captain Farhod Abbasov is taken prisoner by the fascists.' 'Ikkinchi' and 'asir tushadi' are Turkish 'ikinci' and 'esir düşer'.",
        ],
        audio: { file: "incoming/turkic/Farhodning jasorati.ogg", start: 13.4 },
      },
      {
        name: "Tatar", wojak: "t_tat", flag: "ru", speakers: "~4 million", scene: "forest", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, outfit: { type: "shirt", color: "#2f5d3a", vest: "#2f5d3a" }, expression: "smile" },
        cards: [
          "Tatar is spoken in Tatarstan, a republic inside Russia, around the city of Kazan on the Volga river.",
          "Tatar shifted its vowels: Turkish 'göz' (eye) became 'küz', and 'kol' (arm) became 'kul'.",
          "He read the first line of the Declaration of Human Rights: 'All human beings are born free and equal in dignity and rights.' 'Tualar' is Turkish 'doğarlar': 'they are born'.",
        ],
        audio: { file: "incoming/turkic/Article 1 in Tatar.flac", start: 0.0 },
      },
      {
        name: "Azerbaijani", wojak: "t_aze", flag: "az", speakers: "~30 million", scene: "caucasus", loc: null,
        char: { skin: "light", hair: "short", hairColor: "grey", beard: true, outfit: { type: "shirt", color: "#7a5230", vest: "#7a5230" }, expression: "smile" },
        cards: [
          "Azerbaijani is spoken in Azerbaijan and in north-west Iran, where even more Azerbaijanis live than in Azerbaijan itself.",
          "It is so close to Turkish that the two countries call themselves 'one nation, two states'.",
          "He began a fairy tale: 'Biri var imiş, biri yox imiş. Bir padşah var imiş.' In Turkish: 'Bir varmış, bir yokmuş. Bir padişah varmış.' Once upon a time, there was a king.",
        ],
        audio: { file: "incoming/turkic/Qazax ləhcəsində nağıl.ogg", start: 2.0 },
      },
    ],
  },
  oldvoices: {
    title: "What English Sounded Like in the 1800s", // real wax cylinders 1888-1890; audio: build_oldvoices.py
    introNote: "Real recordings from 1888 to 1890",
    introDur: 4.0,
    layout: "story",
    reveal: true, // what they said appears after the clip
    // voices set by hand: wax cylinders raise the pitch (shouting into the horn, playback speed), so the pitch check fails
    counterLabel: "born",
    accent: "#8a5a2b",
    items: [
      {
        name: "Alfred Tennyson", wojak: "o_tennyson", flag: "gb", speakers: "1809", scene: "moorland", loc: null,
        char: { skin: "light", hair: "long", hairColor: "grey", beard: true, outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "neutral" },
        cards: [
          "Alfred Tennyson, born in 1809, was Queen Victoria’s Poet Laureate.",
          "In 1890 he recorded his most famous poem, about a doomed cavalry charge in the Crimean War.",
          "He read: 'Half a league, half a league, half a league onward, all in the valley of Death rode the six hundred.' A league is about 3 miles.",
        ],
        audio: { file: "incoming/oldvoices/LightBrigade-Tennyson.ogg", start: 0.0, voice: "m" },
      },
      {
        name: "P. T. Barnum", wojak: "o_barnum", flag: "us", speakers: "1810", scene: "village", loc: null,
        char: { skin: "light", hair: "short", hairColor: "white", outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "smile" },
        cards: [
          "P. T. Barnum, born in 1810, was the American showman behind 'The Greatest Show on Earth'.",
          "He recorded this in London in 1890, the year before he died.",
          "He said: '…so that my voice, like my great show, will reach future generations and be heard centuries after I have joined the great, and as I believe, happy majority.' 'The great majority' meant the dead.",
        ],
        audio: { file: "incoming/oldvoices/PT Barnum Phonograph.wav", start: 20.2, voice: "m" },
      },
      {
        name: "Robert Browning", wojak: "o_browning", flag: "gb", speakers: "1812", scene: "adriatic", loc: null,
        char: { skin: "light", hair: "short", hairColor: "white", beard: true, outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "smile" },
        cards: [
          "Robert Browning, born in 1812, was one of the great Victorian poets.",
          "At a dinner party in 1889 he tried to recite one of his own poems for Edison’s new phonograph.",
          "He forgot it halfway! 'I’m terribly sorry, but I can’t remember me own verses.' He died eight months later, and this became one of the first voices heard after the speaker’s death.",
        ],
        audio: { file: "incoming/oldvoices/Robert Browning recites \"How They Brought The Good News From Ghent To Aix\".ogg", start: 0.0, voice: "m" },
      },
      {
        name: "Walt Whitman", wojak: "o_whitman", flag: "us", speakers: "1819", scene: "forest", loc: null,
        char: { skin: "light", hair: "long", hairColor: "white", beard: true, outfit: { type: "shirt", color: "#8a8f98", vest: "#8a8f98" }, expression: "neutral" },
        cards: [
          "Walt Whitman, born in 1819, is often called the father of American free verse.",
          "This 1890 cylinder is thought to be his voice, although historians still debate it.",
          "He read the start of his poem 'America': 'Centre of equal daughters, equal sons, all, all alike endear’d, grown, ungrown, young or old…'",
        ],
        audio: { file: "incoming/oldvoices/Walt Whitman - America.ogg", start: 0.0, voice: "m" },
      },
      {
        name: "Florence Nightingale", wojak: "o_nightingale_f", flag: "gb", speakers: "1820", scene: "hills", loc: null,
        char: { skin: "light", hair: "bun", hairColor: "grey", outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "smile" },
        cards: [
          "Florence Nightingale, born in 1820, founded modern nursing during the Crimean War.",
          "She recorded this in 1890 to raise money for old soldiers of the Light Brigade, the same charge as Tennyson’s poem.",
          "She said: 'When I am no longer even a memory, just a name, I hope my voice may perpetuate the great work of my life.'",
        ],
        audio: { file: "incoming/oldvoices/Florence Nightingale voice - 1576A 2nd Rendition.ogg", start: 13.8, voice: "f" },
      },
      {
        name: "Benjamin Harrison", wojak: "o_harrison", flag: "us", speakers: "1833", scene: "grassland", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "neutral" },
        cards: [
          "Benjamin Harrison, born in 1833, was the 23rd President of the United States.",
          "Recorded around 1889, it is the oldest known recording of a US president’s voice.",
          "He said: 'As President of the United States, I was present at the first Pan-American Congress in Washington, D.C. … with God’s help, our two countries shall continue to live side by side in peace and prosperity.'",
        ],
        audio: { file: "incoming/oldvoices/Benjamin Harrison Voice (1889).ogg", start: 0.0, voice: "m" },
      },
      {
        name: "Arthur Sullivan", wojak: "o_sullivan", flag: "gb", speakers: "1842", scene: "copenhagen", loc: null,
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#222222", vest: "#222222" }, expression: "smile" },
        cards: [
          "Arthur Sullivan, born in 1842, wrote the music of Gilbert and Sullivan’s comic operas.",
          "He heard Edison’s phonograph at a party in London in October 1888, and recorded a message for Edison.",
          "He said he was 'astonished and somewhat terrified … at the thought that so much hideous and bad music may be put on record forever.'",
        ],
        audio: { file: "incoming/oldvoices/Arthur Sullivan - wax cylinder recording.ogg", start: 38.7, voice: "m" },
      },
    ],
  },
  arabic: {
    title: "Why Arabs Can’t Understand Each Other", // owner's idea 2026-11-10; audio: build_arabic.py; thumbnail: thumb_arabic.mjs
    introNote: "The answer is at the end!", // owner: say at the start that the answer comes at the end
    introDur: 4.0,
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#007a3d",
    items: [
      {
        name: "Egyptian Arabic", wojak: "a_egy_f", flag: "eg", speakers: "~120 million", scene: "dunes", loc: null,
        char: { skin: "brown", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#c8b48a", vest: "#c8b48a" }, expression: "smile" },
        cards: [
          "Egyptian Arabic is the most spoken Arabic dialect, with about 120 million speakers.",
          "For decades Egypt made most of the Arab world’s films and TV, so almost every Arab understands Egyptian.",
          "She said: 'Hi, I just moved to New York last year because I’m doing a master’s degree.' 'ashan' means 'because'.",
        ],
        audio: { file: "incoming/arabic/Anonymous 20200622 arz.ogg", start: 0.0 },
      },
      {
        name: "Syrian Arabic", wojak: "a_syr", flag: "sy", speakers: "~60 million", scene: "hills", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#8a8f98", vest: "#8a8f98" }, expression: "smile" },
        cards: [
          "Syrian Arabic belongs to Levantine Arabic, spoken by about 60 million people in Syria, Lebanon, Jordan and Palestine.",
          "Syrian TV series are watched all over the Arab world, so Levantine is easy for most Arabs too.",
          "He said: 'Hello, my name is David, I’m 22. I was born in New York State and I’ve lived in Texas since I was 6.' 'khle’et' means 'I was born'.",
        ],
        audio: { file: "incoming/arabic/WIKITONGUES- David speaking Syrian Arabic.wav", start: 0.0 },
      },
      {
        name: "Iraqi Arabic", wojak: "a_irq", flag: "iq", speakers: "~32 million", scene: "village", loc: null,
        char: { skin: "brown", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#5a3e2b", vest: "#5a3e2b" }, expression: "smile" },
        cards: [
          "Iraqi Arabic is spoken by about 32 million people along the Tigris and Euphrates rivers.",
          "Iraqis greet each other with 'shaku maku?', which means 'what’s up?'",
          "He said: 'I’m Mahmoud al-Rawi from Baghdad. I was born in Baghdad in 1983, and I went to school in Baghdad.'",
        ],
        audio: { file: "incoming/arabic/WIKITONGUES- Mahmoud speaking Iraqi Arabic.wav", start: 0.0 },
      },
      {
        name: "Tunisian Arabic", wojak: "a_tun", flag: "tn", speakers: "~13 million", scene: "beach", loc: null,
        char: { skin: "brown", hair: "short", hairColor: "black", beard: true, outfit: { type: "shirt", color: "#7fb3d5", vest: "#7fb3d5" }, expression: "smile" },
        cards: [
          "Tunisian Arabic is spoken by about 13 million people in Tunisia.",
          "It mixes Arabic with Amazigh (Berber), French and Italian words.",
          "He said: 'I’m originally from Metlaoui, a small town in the south of Tunisia, and right now I work in Tunis, the capital.' 'nekhdem' means 'I work': in the Maghreb, verbs for 'I' start with n.",
        ],
        audio: { file: "incoming/arabic/WIKITONGUES- Mounir speaking Tunisian Arabic.wav", start: 8.6 },
      },
      {
        name: "Algerian Arabic", wojak: "th_alg", flag: "dz", speakers: "~42 million", scene: "mesa", loc: null,
        char: { skin: "brown", hair: "curly", hairColor: "black", outfit: { type: "shirt", color: "#2f6b3a", vest: "#2f6b3a" }, expression: "smile" },
        cards: [
          "Algerian Arabic is spoken by about 42 million people.",
          "It is full of French: a car is a 'tomobil', and a phone is a 'portable'.",
          "He said: 'Hello, I’m Fayçal from Oran. … we started a photo club with my friends Amar and Abdou.' 'derna' means 'we made', and 'club photo' is straight from French.",
        ],
        audio: { file: "incoming/arabic/WIKITONGUEs- Fayçal speaking Algerian Arabic.wav", start: 0.0 },
      },
      {
        name: "Moroccan Darija", wojak: "a_mar_f", flag: "ma", speakers: "~40 million", scene: "sierra", loc: null,
        char: { skin: "brown", hair: "long", hairColor: "brown", outfit: { type: "shirt", color: "#8e2b2b", vest: "#8e2b2b" }, expression: "smile" },
        cards: [
          "Moroccan Arabic, or Darija, is spoken by about 40 million people.",
          "Darija drops many short vowels, so words become clusters of consonants: 'ktab' instead of 'kitab' (book).",
          "She said: 'Peace be upon you, my name is Nawal. I work as a teacher. I teach Darija and Standard Arabic to students from all over the world.' 'kanqrri' means 'I teach': Moroccans start verbs with ka.",
        ],
        audio: { file: "incoming/arabic/WIKITONGUES- Nawal speaking Moroccan Arabic.wav", start: 0.0 },
      },
      {
        name: "Standard Arabic", wojak: "a_msa", flag: "arab", speakers: "~335 million", scene: "abstract", loc: null,
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f2a44", vest: "#1f2a44" }, expression: "smile" },
        cards: [
          "So why do Moroccans and Algerians understand other Arabs, but not the other way round? Every Arab learns Standard Arabic at school, the Arabic of books and the news.",
          "Reason 1: exposure goes one way. Maghrebis grow up with Egyptian films, Syrian and Gulf series and Lebanese songs, but other Arabs almost never hear Darija.",
          "Reason 2: Darija moved furthest from Standard Arabic, with dropped vowels, Amazigh (Berber) words and grammar, French and Spanish loans, and verbs for 'I' that start with n.",
        ],
        audio: { file: "incoming/arabic/Internet In Algeria Arabic Wikipedia spoken article.ogg", start: 68.5 },
      },
    ],
  },
  understand2: {
    title: "Languages English Speakers Can Almost Understand", // YouTube: "... (Part 2)"; audio: build_understand2.py
    part: "Part 2",
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#2e86de",
    items: [
      {
        name: "Bislama", wojak: "u2_bis_f", flag: "vu", speakers: "~200,000", scene: "bougainville", loc: null,
        char: { skin: "dark", hair: "curly", hairColor: "black", outfit: { type: "shirt", color: "#e84393", vest: "#e84393" }, expression: "smile" },
        cards: [
          "Bislama is the national language of Vanuatu, a Pacific country of 300,000 people and more than 100 languages.",
          "Its name comes from 'bêche-de-mer', the sea cucumbers that traders collected on the islands in the 1800s.",
          "She introduced herself: 'Nem blong mi…' means 'My name is…', word for word 'name belong me', just like Tok Pisin in Part 1.",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Toukala speaking Bislama.wav", start: 2.3 },
      },
      {
        name: "Afrikaans", wojak: "u2_afr_f", flag: "za", speakers: "~7 million", scene: "savanna", loc: null,
        char: { skin: "light", hair: "long", hairColor: "brown", outfit: { type: "shirt", color: "#d98c9a", vest: "#d98c9a" }, expression: "smile" },
        cards: [
          "Afrikaans grew out of the Dutch spoken by settlers in South Africa, and became a language of its own about 100 years ago.",
          "It dropped almost all verb endings: 'I am, you are, he is' are simply 'ek is, jy is, hy is'.",
          "She said: 'Only later did I realise this is one of the most heartbreaking things in life. We try too hard to make other people happy.' 'Ons probeer te hard' is 'we try too hard'.",
        ],
        audio: { file: "incoming/understand/Farren speaking Afrikaans.wav", start: 39.3 },
      },
      {
        name: "Shetlandic", wojak: "u2_she_f", flag: "gb-sct", speakers: "~10,000", scene: "faroe", loc: null,
        char: { skin: "light", hair: "bob", hairColor: "white", outfit: { type: "shirt", color: "#3d5a80", vest: "#3d5a80" }, expression: "smile" },
        cards: [
          "Shetlandic is the Scots of the Shetland Islands, in the far north of Scotland, closer to Norway than to London.",
          "It is full of old Norse words, because Shetland belonged to Norway until 1469.",
          "She read her own poem: '…a fault line vimmerin through you, this side or that. Only the sea can greet and sing at the same time.' 'Greet' means 'cry', and 'vimmerin' means 'trembling'.",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Christine speaking Shetlandic.wav", start: 528.3 },
      },
      {
        name: "Nigerian Pidgin", wojak: "u2_pcm_f", flag: "ng", speakers: "~120 million", scene: "village", loc: null,
        char: { skin: "dark", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#f08a24", vest: "#f08a24" }, expression: "smile" },
        cards: [
          "About 120 million Nigerians use Pidgin, mostly as a second language, to talk across a country with more than 500 languages.",
          "'Chop' means 'eat', 'wahala' means 'trouble', and 'How far?' means 'How are you?'",
          "She said: 'I come from Nigeria. In Nigeria we are good people. We have plenty of food, we welcome others, and we are very friendly.' 'We get' means 'we have'.",
        ],
        audio: { file: "incoming/understand/Tochi speaking Nigerian Pidgin.wav", start: 43.3 },
      },
      {
        name: "Gullah", wojak: "u2_gul_f", flag: "us", speakers: "~5,000", scene: "beach", loc: null,
        char: { skin: "dark", hair: "short", hairColor: "grey", glasses: true, outfit: { type: "shirt", color: "#c9a227", vest: "#c9a227" }, expression: "smile" },
        cards: [
          "Gullah is spoken on the Sea Islands of South Carolina and Georgia, by descendants of enslaved West Africans.",
          "It was born on the rice plantations of the Carolina coast, where enslaved Africans grew the famous 'Carolina Gold' rice.",
          "She said: 'Get ready, go into the field, because it’s almost day clean. Come on, girl, we’ve got to go into the field now.' In Gullah, 'day clean' means dawn.",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Caroline speaking Gullah and English.wav", start: 519.3 },
      },
    ],
  },
  understand: {
    title: "Languages English Speakers Can Almost Understand", // YouTube: "... (Part 1)"; Part 2 is understand2. Part 3 candidates: Sranan (noisy clip), Jamaican Patois, Krio, Singlish
    part: "Part 1",
    layout: "story",
    reveal: true, // translation card only after the clip ends
    counterLabel: "speakers",
    accent: "#2e86de",
    items: [
      {
        name: "Guyanese Creole", wojak: "u_gcr_f", flag: "gy", speakers: "~800,000", scene: "andaman", loc: null,
        char: { skin: "dark", hair: "bob", hairColor: "black", outfit: { type: "shirt", color: "#e84393", vest: "#e84393" }, expression: "smile" },
        cards: [
          "Guyanese Creole is spoken in Guyana, the only country in South America where English is the official language.",
          "It grew out of English and the African languages of people forced to work on the sugar plantations. Listen first: how much did you get?",
          "She said: 'When we were little, we always wanted to fly in a plane to come to America or go to a different country, and it came true.'",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Sandra speaking English and Guyanese Creole.wav", start: 17.0 }, // built by build_understand.py
      },
      {
        name: "Afro-Seminole Creole", wojak: "u_afs_f", flag: "us", speakers: "100s", scene: "oklahoma", loc: null,
        char: { skin: "brown", hair: "long", hairColor: "grey", outfit: { type: "shirt", color: "#2e5fd8", vest: "#2e5fd8" }, expression: "smile" },
        cards: [
          "Afro-Seminole Creole is spoken by a few hundred people in Texas, Oklahoma and northern Mexico.",
          "Its speakers descend from Black Seminoles who escaped to Mexico in the 1850s. Its closest relative is Gullah, from the Carolina coast.",
          "She said: 'Every summer my family went to the little ranch at the foot of the hills. My grandma kept the ranch going.'",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Bertha speaking Seminole Creole.wav", start: 67.3 },
      },
      {
        name: "Doric Scots", wojak: "u_sco", flag: "gb-sct", speakers: "1.5 million (Scots)", scene: "moorland", loc: null,
        char: { skin: "light", hair: "long", hairColor: "grey", beard: true, outfit: { type: "shirt", color: "#4a6fa5", vest: "#4a6fa5" }, expression: "smile" },
        cards: [
          "Doric is the Scots of north-east Scotland, around Aberdeen. About 1.5 million people in Scotland say they can speak Scots.",
          "Scots and English grew from the same old language, but Doric has its own words: 'fit' means 'what' and 'loon' means 'boy'.",
          "In David’s story a skipper is hiring his crew, and a young man says: 'I’d never touch a drink. That’s the devil’s thing!'",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- David speaking Doric Scots and English.wav", start: 59.6 },
      },
      {
        name: "Tok Pisin", wojak: "u_tpi_f", flag: "pg", speakers: "~4 million", scene: "bougainville", loc: null,
        char: { skin: "dark", hair: "curly", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Tok Pisin is an official language of Papua New Guinea, a country with more than 800 languages. It lets all of them talk to each other.",
          "Its name comes from 'talk pidgin'. 'Nem bilong mi' means 'my name', word for word 'name belong me'.",
          "She said: 'My name is Priscilla. I study at university. I study international affairs and diplomacy.'",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Priscilla speaking Tok Pisin.wav", start: 0.0 },
      },
      {
        name: "West Frisian", wojak: "u_fry_f", flag: "nl", speakers: "~400,000", scene: "baltic", loc: null,
        char: { skin: "light", hair: "bun", hairColor: "blonde", outfit: { type: "shirt", color: "#2f5d3a", vest: "#2f5d3a" }, expression: "smile" },
        cards: [
          "West Frisian is spoken in Friesland, in the north of the Netherlands. The Frisian languages are English’s closest living relatives on the continent.",
          "A famous test: 'bûter, brea en griene tsiis' means 'butter, bread and green cheese'. Sounds close, right?",
          "She said: 'Hi, I’m Sjoukje. I live in Friesland, one of the northern provinces of the Netherlands. In Friesland we speak Frisian.'",
        ],
        audio: { file: "incoming/understand/WIKITONGUES- Sjoukje speaking West Frisian.wav", start: 0.0 },
      },
    ],
  },
  conlangs3: {
    title: "People Actually Speak These Made-Up Languages", // YouTube: "... (Part 3)"
    part: "Part 3",
    layout: "story",
    counterLabel: "speakers",
    accent: "#6c5ce7",
    items: [
      {
        name: "Kunyotóri'an", wojak: "c_kun_f", flag: null, speakers: "a handful", scene: "village", loc: null,
        char: { skin: "light", hair: "long", hairColor: "brown", outfit: { type: "shirt", color: "#c97b4a", vest: "#c97b4a" }, expression: "smile" },
        cards: [
          "Modern Latin Kunyotóri’an, in its own words Kunyotóri’an Laónn Motóryo, was sent to us by one of our subscribers. Thank you, catlover82!",
          "What you are hearing is a local song about eight cats: 'Tenyo ítho navos ne me caal' means 'I have eight cats in my house'.",
          "The cats are black, white, orange, striped, non-striped and grey-striped. 'Who knows where they came from, but they are mine!'",
        ],
        audio: { file: "cache/conlangs3/src/kunyotorian_catlover82.mp3", start: 0.8 }, // catlover82 (@orion_cat823), used with permission; built by build_conlangs3.py
      },
      {
        name: "Occidental", wojak: "c_ile_f", flag: null, speakers: "100s", scene: "abstract", loc: null,
        char: { skin: "light", hair: "bob", hairColor: "brown", outfit: { type: "shirt", color: "#1f8a8a", vest: "#1f8a8a" }, expression: "smile" },
        cards: [
          "Occidental was published in 1922 by Edgar de Wahl, a teacher in Tallinn, Estonia. In 1949 it was renamed Interlingue.",
          "It was built to look natural, so Europeans can often read it at first sight: 'Salute, mi nómine es…' means 'Hello, my name is…'.",
          "The voice you are hearing is Dorlota, an avatar in the virtual world Second Life, introducing herself in Occidental.",
        ],
        audio: { file: "cache/conlangs3/src/occidental_paulineauster.weba", start: 1.6 },
      },
      {
        name: "Interslavic", wojak: "c_isv", flag: null, speakers: "1,000s", scene: "forest", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#2f5d3a", vest: "#2f5d3a" }, expression: "smile" },
        cards: [
          "Interslavic is built from what Russian, Polish, Czech, Serbian and the other Slavic languages share, so Slavs can understand it without studying it.",
          "The man you are hearing had discovered it only the day before. He reads it using the Slavic languages he already speaks.",
          "It is written in both Latin and Cyrillic letters, so every Slav can read it in their own alphabet.",
        ],
        audio: { file: "cache/conlangs3/src/interslavic_thecandle.m4a", start: 87.0 },
      },
      {
        name: "Kotava", wojak: "c_avk_f", flag: null, speakers: "dozens", scene: "hills", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "grey", glasses: true, outfit: { type: "coat", color: "#5b3a7a", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Kotava was created in 1978 by Staren Fetcey in France, as a language that belongs to no people at all.",
          "Its words are not borrowed from any existing language, so nobody gets a head start when learning it.",
          "The voice you are hearing is Luce Vergneaux, who has also recorded thousands of Kotava words for Wikimedia Commons.",
        ],
        audio: { file: "cache/conlangs3/src/kotava_lucekotavusik.m4a", start: 8.0 },
      },
      {
        name: "Pandunia", wojak: "c_pan", flag: null, speakers: "a handful", scene: "grassland", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "blond", beard: true, outfit: { type: "coat", color: "#2b4a8a", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Pandunia was created by Risto Kupsala from Finland, as a world language that takes its words from every continent.",
          "Its name says it: 'pan' means all and 'dunia' means world, a word shared by Arabic, Persian, Hindi, Malay and Swahili.",
          "The voice you are hearing is Risto Kupsala himself, saying hello in his own language: 'Salam!'",
        ],
        audio: { file: "cache/conlangs3/src/pandunia_ristokupsala.m4a", start: 2.3 },
      },
      {
        name: "Solresol", wojak: "c_sol_f", flag: null, speakers: "a handful", scene: "dusk", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "grey", glasses: true, outfit: { type: "coat", color: "#8a2b2b", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Solresol was invented by the French musician François Sudre, starting in 1817. Every word is built from the seven notes do, re, mi, fa, sol, la, si.",
          "So it can be spoken, sung, played on an instrument, or even written with seven colours.",
          "Turn a word around and you get its opposite: fala means good, lafa means bad. The voice is Luce Vergneaux, the same speaker as in Kotava.",
        ],
        audio: { file: "cache/conlangs3/src/solresol.wav", start: 0.0 },
      },
    ],
  },
  conlangs2: {
    title: "People Actually Speak These Made-Up Languages", // Part 1's YouTube title (owner); YouTube: "... (Part 2)"
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    accent: "#6c5ce7",
    items: [
      {
        name: "Interlingua", wojak: "c_ina", flag: null, speakers: "1,000s", scene: "village", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "shirt", color: "#4a6fa5", vest: "#4a6fa5" }, expression: "smile" },
        cards: [
          "Interlingua was published in 1951 in New York by the International Auxiliary Language Association, after more than 25 years of work.",
          "Its words were not invented. They were taken from what English, French, Italian, Spanish and Portuguese already share, so millions can read it without a lesson.",
          "Medical journals once printed their summaries in Interlingua, because doctors across Europe could understand it at first sight.",
        ],
        audio: { file: "cache/conlangs2/src/interlingua_yt.m4a", start: 8.0 }, // mithradates (YouTube), used with permission; built by build_conlangs2.py
      },
      {
        name: "Lingua Franca Nova", wojak: "c_lfn", flag: null, speakers: "100s", scene: "forest", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "grey", beard: true, beardColor: "grey", outfit: { type: "coat", color: "#7a5a3a", inner: "#9bc4e2" }, expression: "smile" },
        cards: [
          "Lingua Franca Nova was created in 1998 by C. George Boeree, an American psychology professor. Its fans call it Elefen, after the letters L, F, N.",
          "Its words come from French, Italian, Spanish, Portuguese and Catalan, but its grammar copies creole languages: verbs never change, whoever does the action.",
          "What you are hearing is Lingua Franca Nova describing itself: a simple, regular language that sounds like Italian or Spanish. It even has its own Wikipedia.",
        ],
        audio: { file: "cache/conlangs2/src/lfn2.mp3", start: 0.0 },
      },
      {
        name: "Uropi", wojak: "c_uro", flag: null, speakers: "a handful", scene: "tuscany", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "white", glasses: true, outfit: { type: "coat", color: "#1f2a44", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Uropi was started in 1986 by Joël Landais, a teacher in France, who wanted one language that every European would find familiar.",
          "He rebuilt its words from the ancient roots that most European languages grew from, so a Uropi word often looks like a distant cousin of the one you know.",
          "The voice you are hearing is Landais himself, reciting the French poem Le Pont Mirabeau translated into Uropi.",
        ],
        audio: { file: "cache/conlangs2/src/uropi.mp3", start: 0.0 },
      },
      {
        name: "Láadan", wojak: "c_ldn", flag: null, speakers: "a handful", scene: "grassland", loc: null,
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, outfit: { type: "coat", color: "#5b2a6e", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "Láadan was invented in 1982 by linguist Suzette Haden Elgin for her science-fiction novel Native Tongue, to give women words other languages lack.",
          "Every sentence opens with a word saying what it is, a statement, question or command, and closes with one saying how you know it: you saw it, dreamed it or were told.",
          "It has separate verbs for menstruating in pain, with joy and for the first time. Only a handful of people speak it, and these are real recordings of its words.",
        ],
        audio: { file: "cache/conlangs2/src/laadan.wav", start: 0.0 },
      },
    ],
  },
  conlangs: {
    title: "Constructed Languages be like…",
    part: "",
    layout: "story",
    counterLabel: "speakers",
    accent: "#6c5ce7",
    items: [
      {
        name: "Esperanto", flag: "eo", speakers: "100k–2M?", scene: "village", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "grey", beard: true, beardColor: "grey", glasses: true, outfit: { type: "coat", color: "#2b2b2b", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Esperanto was published in 1887 by L. L. Zamenhof, an eye doctor in Warsaw who dreamed of one easy second language for the whole world.",
          "Its grammar has almost no exceptions: every noun ends in -o and every adjective in -a. 'Esperanto' itself means 'one who hopes'.",
          "Estimates of speakers range from 100,000 to 2 million, and around a thousand people grew up speaking it, including billionaire George Soros.",
        ],
        audio: { file: "Stela Speaks Esperanto.webm", start: "auto", voice: "f" },
      },
      {
        name: "Toki Pona", flag: null, speakers: "1,000s", scene: "abstract", loc: null,
        char: F({ skin: "light", hair: "bob", hairColor: "#6c5ce7", outfit: { type: "tunic", color: "#00b894", trim: "#fdcb6e" }, glasses: true, expression: "grin" }),
        cards: [
          "Toki Pona was invented by Sonja Lang in 2001. Its name means 'good language' or 'simple language'.",
          "It has only around 120 core words. Everything else is built from them: a 'friend' is 'jan pona', literally 'good person'.",
          "Its tiny vocabulary makes it one of the fastest languages to learn, and fans have written whole books in it.",
        ],
        audio: { file: "WIKITONGUES- Koishi speaking Toki Pona.webm", start: "auto" },
      },
      {
        name: "Klingon", flag: null, speakers: "a few dozen", scene: "abstract", loc: null,
        char: { skin: "olive", hair: "long", hairColor: "black", beard: true, outfit: { type: "coat", color: "#3a2a22", inner: "#7a1f1f" }, expression: "angry" },
        cards: [
          "Klingon was created by linguist Marc Okrand for the Star Trek films, and it has a full grammar and dictionary.",
          "It puts the object first and the subject last, a word order that almost no natural language uses. 'Qapla'' means 'success!'.",
          "Fans have translated Shakespeare's Hamlet into Klingon, but only a few dozen people are thought to speak it fluently.",
        ],
        audio: { seq: ["Tlh-Qapla'.oga", "Tlh-Qu'vatlh.oga", "NukneH 01.ogg"], repeat: 2 },
      },
      {
        name: "Volapük", flag: null, speakers: "a handful", scene: "forest", loc: null,
        char: { skin: "pale", hair: "bald", hairColor: "white", beard: true, beardColor: "white", outfit: { type: "robe", color: "#1d1d1d", trim: "#1d1d1d" }, glasses: true, expression: "smug" },
        cards: [
          "Volapük was created around 1880 by Johann Martin Schleyer, a German Catholic priest who said the idea came to him in a dream.",
          "Its name means 'world speech', from English 'world' and 'speak', squeezed until they're barely recognisable.",
          "It briefly had hundreds of thousands of learners, then collapsed when Schleyer refused any changes. In Dutch, 'Volapük' now means gibberish.",
        ],
        audio: { seq: ["Vo-Volapük.ogg", "Vo-binön.ogg", "Vo-falajelöm.ogg", "Vo-gudükumön.ogg", "Vo-dilamamalül.ogg"], repeat: 2 },
      },
      {
        name: "Lojban", flag: null, speakers: "a few dozen", scene: "abstract", loc: null,
        char: { skin: "light", hair: "spiky", hairColor: "brown", glasses: true, outfit: { type: "shirt", color: "#2d3436", tie: "#00b894" }, expression: "smug" },
        cards: [
          "Lojban, launched in 1987, is built on formal logic, and its grammar is designed so that a sentence can only be parsed one way.",
          "Its root words were blended from six big languages: Mandarin, English, Hindi, Spanish, Russian and Arabic.",
          "It's used for experiments in logic and computing, and only a few dozen people speak it conversationally.",
        ],
        audio: { file: "WIKITONGUES- John speaking Lojban.webm", start: 346, voice: "m" },
      },
      {
        name: "Ido", flag: null, speakers: "a few hundred", scene: "grassland", loc: null,
        char: { skin: "pale", hair: "short", hairColor: "brown", mustache: true, outfit: { type: "shirt", color: "#f4f1e8", vest: "#1d1d1d", tie: "#1d1d1d" }, hat: { type: "tophat", color: "#1d1d1d", color2: "#1d1d1d" }, expression: "neutral" },
        cards: [
          "Ido is a reformed Esperanto from 1907. Its name means 'offspring' in Esperanto.",
          "It dropped Esperanto's accented letters like ĉ and ĝ, and tried to look more familiar to speakers of European languages.",
          "The split caused a bitter feud between the two movements. Ido is still spoken today, by a few hundred enthusiasts.",
        ],
        audio: { file: "Ido pronunciation Beaufront Jespersen La maxim bona.wav", start: 0 },
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  revived: {
    title: "Revived Languages be like…",
    part: "Back from the dead",
    layout: "story",
    counterLabel: "speakers",
    accent: "#2a9d8f",
    items: [
      {
        name: "Hebrew", flag: "il", speakers: "~9M", scene: "arabia", loc: [31.8, 35.2, "Israel"],
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, outfit: { type: "shirt", color: "#f4f1e8", vest: "#1f3a6b" }, glasses: true, expression: "smile" },
        cards: [
          "For around 1,700 years, Hebrew was used for prayer and writing, but nobody spoke it as their everyday mother tongue.",
          "In the late 1800s Eliezer Ben-Yehuda insisted on speaking only Hebrew at home, and his son became the first native speaker in modern times.",
          "Today around 9 million people speak it, the only known case of a language revived all the way to a national language.",
        ],
        audio: { ll: "heb", n: 4, voice: "m" },
      },
      {
        name: "Cornish", flag: "kernow", speakers: "~600", scene: "jersey", loc: [50.3, -5.0, "Cornwall, England"],
        char: F({ skin: "pale", hair: "long", hairColor: "auburn", outfit: { type: "dress", color: "#1d1d1d", color2: "#f4f1e8", trim: "#f2c94c" }, expression: "smile" }),
        cards: [
          "Cornish, a Celtic cousin of Welsh and Breton, stopped being spoken as a community language around 1800.",
          "In 1904 Henry Jenner published a handbook to bring it back, and enthusiasts slowly started speaking it again.",
          "In 2010 UNESCO changed its status from 'extinct' to 'critically endangered', and today there are even children raised in Cornish.",
        ],
        audio: { file: "WIKITONGUES- Elizabeth speaking Cornish.webm", start: "auto", voice: "f" },
      },
      {
        name: "Manx", flag: "im", speakers: "~2,000", scene: "faroe", loc: [54.2, -4.5, "Isle of Man"],
        char: { skin: "pale", hair: "short", hairColor: "red", beard: true, beardColor: "red", outfit: { type: "tunic", color: "#2e6b4f", trim: "#f2c94c" }, hat: { type: "flatcap", color: "#3a3a3a" }, expression: "grin" },
        cards: [
          "Manx is the Gaelic language of the Isle of Man. Its last native speaker, Ned Maddrell, died in 1974.",
          "Luckily he and other elders had been recorded, and learners used those tapes to rebuild the language.",
          "Today there is a Manx-medium primary school, and a new generation of children speaks Manx again.",
        ],
        audio: { file: "WIKITONGUES- Owen speaking Manx.webm", start: "auto", voice: "m" },
      },
      {
        name: "Māori", flag: "nz", speakers: "~185,000", scene: "bougainville", loc: [-38.5, 176.0, "Aotearoa New Zealand"],
        char: { skin: "tan", hair: "bun", hairColor: "black", tattoo: true, outfit: { type: "wrap", color: "#7a4a2a", color2: "#c8955a", trim: "#1d1d1d" }, necklace: "#2a9d8f", expression: "smile" },
        cards: [
          "By the 1970s Māori was in serious trouble: children had been punished for speaking it at school, and few young people could.",
          "In 1982 the first 'kōhanga reo' (language nests) opened, preschools where elders spoke only Māori with the children.",
          "Māori became an official language in 1987, and today it's heard everywhere, from the news to the national anthem.",
        ],
        audio: { file: "Māori waiata from Waiheke Island.ogg", start: "auto" },
      },
      {
        name: "Latin", flag: "va", speakers: "0 native", scene: "tuscany", loc: [41.9, 12.45, "Vatican City"],
        char: { skin: "light", hair: "short", hairColor: "grey", outfit: { type: "wrap", color: "#f4f1e8", color2: "#8c2b2b", trim: "#e9c46a" }, hat: { type: "crown", color: "#2e6b4f", color2: "#7a9a3a" }, expression: "smug" },
        cards: [
          "Latin has had no native speakers for over a thousand years, but it never fully went away.",
          "It's still an official language of the Vatican, which even had cash machines with instructions in Latin.",
          "A 'living Latin' movement now holds courses and summer camps where people speak it fluently, like the speaker you're hearing.",
        ],
        audio: { file: "WIKITONGUES- Titus speaking Latin.webm", start: "auto", voice: "m" },
      },
      {
        name: "Sanskrit", flag: "in", speakers: "~25,000", scene: "himalaya", loc: [13.9, 75.6, "Mattur, India"],
        char: { skin: "brown", hair: "bald", hairColor: "black", outfit: { type: "wrap", color: "#f4f1e8", color2: "#e67e22", trim: "#c0392b" }, facepaint: "brow", paintColor: "#c0392b", expression: "smile" },
        cards: [
          "Sanskrit is over 3,000 years old, the classical language of Hinduism, Buddhism and Jainism and a cousin of Latin and Greek.",
          "For centuries it was mostly used for scripture and scholarship, not for chatting at home.",
          "In India's 2011 census about 25,000 people listed it as their mother tongue, and in villages like Mattur it's used in everyday life.",
        ],
        audio: { ll: "san", n: 4 },
      },
    ],
  },
  // ------------------------------------------------------------------ 7
  soundlike: {
    title: "Languages That Sound Like a Different Language",
    part: "Part 1",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Maltese", flag: "mt", speakers: "~520,000", like: "Arabic", verdict: ["SORT OF", "#ff9500"], scene: "adriatic", loc: [35.9, 14.51, "Valletta, Malta"],
        char: { skin: "olive", hair: "short", hairColor: "black", beard: true, outfit: { type: "shirt", color: "#c0392b", vest: "#f4f1e8" }, expression: "grin" },
        cards: [
          "Maltese grew out of Arabic, but it's the only Semitic language written in the Latin alphabet, and an official EU language.",
          "Centuries of Sicilian, Italian and English mixed in, so 'grazzi' means thank you and 'karozza' means car.",
        ],
        audio: { file: "WIKITONGUES- Keith speaking Maltese.webm", start: "auto", voice: "m" },
      },
      {
        name: "European Portuguese", flag: "pt", speakers: "~10M", like: "Russian", verdict: ["NOPE", "#ff3b30"], scene: "adriatic", loc: [38.72, -9.14, "Portugal"],
        char: F({ skin: "light", hair: "long", hairColor: "brown", outfit: { type: "dress", color: "#1f4e8c", color2: "#f4f1e8", trim: "#c0392b" }, earrings: "#e9c46a", expression: "smile" }),
        cards: [
          "In Portugal, Portuguese swallows its unstressed vowels and turns many s sounds into a 'sh', so it can sound Slavic to outsiders.",
          "It is a Romance language from Latin, like Spanish. Many Brazilians say the Portugal accent is the hard one to follow.",
        ],
        audio: { file: "WIKITONGUES- Sara speaking Portuguese.webm", start: "auto", voice: "f" },
      },
      {
        name: "Romanian", flag: "ro", speakers: "~24M", like: "Italian on shuffle", verdict: ["SAME FAMILY", "#34c759"], scene: "hills", loc: [46.77, 23.6, "Cluj-Napoca, Romania"],
        char: F({ skin: "light", hair: "braids", hairColor: "brown", hat: { type: "headscarf", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#c0392b", trim: "#1f4e8c" }, expression: "smile" }),
        cards: [
          "Romanian comes from Latin, just like Italian, but it grew up surrounded by Slavic languages and Hungarian and borrowed many of their words.",
          "It's the only major Romance language that still has noun cases, a leftover from Latin.",
        ],
        audio: { file: "WIKITONGUES- Raluca speaking Romanian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Dutch", flag: "nl", speakers: "~24M", like: "English after 3 drinks", verdict: ["CLOSE COUSIN", "#34c759"], scene: "copenhagen", loc: [52.37, 4.9, "Netherlands"],
        char: F({ skin: "pale", hair: "ponytail", hairColor: "blonde", outfit: { type: "tunic", color: "#e67e22", trim: "#f4f1e8" }, expression: "grin" }),
        cards: [
          "Dutch and English are close Germanic cousins: 'appel', 'water', 'boek' and 'huis' are apple, water, book and house.",
          "The throaty Dutch g sound comes from the back of the mouth, so 'Gouda' starts a bit like clearing your throat.",
        ],
        audio: { file: "WIKITONGUES- Eva speaking Dutch.webm", start: "auto", voice: "f" },
      },
      {
        name: "West Frisian", flag: "nl", speakers: "~470,000", like: "Old English", verdict: ["CLOSEST COUSIN", "#34c759"], scene: "baltic", loc: [53.2, 5.8, "Friesland, Netherlands"],
        char: F({ skin: "pale", hair: "bob", hairColor: "blonde", outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, glasses: true, expression: "smile" }),
        cards: [
          "The Frisian languages are usually called English's closest relatives on the mainland of Europe.",
          "An old rhyme says bread, butter and green cheese is good English and good Frisian. In Frisian: 'Brea, bûter en griene tsiis'.",
        ],
        audio: { file: "WIKITONGUES- Sjoukje speaking West Frisian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Afrikaans", flag: "za", speakers: "~7M", like: "Dutch", verdict: ["ITS CHILD", "#34c759"], scene: "kalahari", loc: [-33.92, 18.42, "Cape Town, South Africa"],
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, beardColor: "brown", outfit: { type: "shirt", color: "#2e6b4f", vest: "#c8a165" }, hat: { type: "widehat", color: "#8a6a3b", color2: "#3b2a16" }, expression: "grin" },
        cards: [
          "Afrikaans grew out of the Dutch brought to the Cape in the 1600s. Dutch and Afrikaans speakers can mostly understand each other.",
          "Its grammar got simpler: 'ek is, jy is, hy is' means I am, you are, he is. One verb form for everyone.",
        ],
        audio: { file: "WIKITONGUES- Roussow speaking Afrikaans.webm", start: "auto", voice: "m" },
      },
      {
        name: "Luxembourgish", flag: "lu", speakers: "~400,000", like: "German, but in France", verdict: ["ACCURATE", "#34c759"], scene: "forest", loc: [49.6, 6.13, "Luxembourg"],
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "coat", color: "#1f3a5f", inner: "#f4f1e8" }, glasses: true, expression: "smile" },
        cards: [
          "Luxembourgish is a Germanic language, close to German, but it is full of French: thank you is simply 'merci'.",
          "Most Luxembourgers also speak German and French, and many switch between all three in a single day.",
        ],
        audio: { file: "WIKITONGUES- Mark speaking Luxembourgish.webm", start: "auto", voice: "m" },
      },
      {
        name: "Esperanto", flag: "eo", speakers: "100k–2M?", like: "Spanish? Italian? Polish?", verdict: ["ALL OF THEM", "#ff9500"], scene: "village", loc: null,
        char: F({ skin: "light", hair: "long", hairColor: "auburn", outfit: { type: "tunic", color: "#2e8b57", trim: "#f2c94c" }, expression: "grin" }),
        cards: [
          "Esperanto was invented in 1887 from mostly Romance, Germanic and Slavic roots, so it sounds a little like all of them at once.",
          "Every noun ends in -o and every adjective in -a: 'bela knabo' is a handsome boy.",
        ],
        audio: { file: "Stela Speaks Esperanto.webm", start: "auto", voice: "f" },
      },
      {
        name: "Hungarian", flag: "hu", speakers: "~13M", like: "Finnish", verdict: ["DISTANT COUSIN", "#ff9500"], scene: "grassland", loc: [47.5, 19.04, "Hungary"],
        char: F({ skin: "light", hair: "long", hairColor: "brown", outfit: { type: "dress", color: "#c0392b", color2: "#f4f1e8", trim: "#2e6b4f", pattern: "stripes" }, expression: "smile" }),
        cards: [
          "Hungarian really is a distant relative of Finnish and Estonian, but they split thousands of years ago and can't understand each other.",
          "Every word is stressed on its first syllable, which gives Hungarian its rolling rhythm.",
        ],
        audio: { file: "WIKITONGUES- Orsolya speaking Hungarian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Persian", flag: "ir", speakers: "~110M", like: "Arabic", verdict: ["NOPE", "#ff3b30"], scene: "zagros", loc: [35.7, 51.4, "Iran"],
        char: { skin: "olive", hair: "short", hairColor: "black", beard: true, outfit: { type: "shirt", color: "#1d1d1d", vest: "#3a3a3a" }, expression: "neutral" },
        cards: [
          "Persian is written in an Arabic-based script and borrowed many Arabic words, but it's Indo-European: closer to English than to Arabic.",
          "'Mâdar' (mother) and 'barâdar' (brother) are distant cousins of the English words.",
        ],
        audio: { file: "WIKITONGUES- Daniel speaking Farsi.webm", start: "auto", voice: "m" },
      },
      {
        name: "Korean", flag: "kr", speakers: "~80M", like: "Japanese", verdict: ["NOPE", "#ff3b30"], scene: "hongkong", loc: [37.56, 126.98, "South Korea"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "coat", color: "#2b2b2b", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Korean and Japanese have similar grammar, with the verb at the end, but most linguists treat them as unrelated.",
          "Korean has its own alphabet, Hangul, created in the 1440s under King Sejong so ordinary people could learn to read.",
        ],
        audio: { file: "WIKITONGUES- Hanbid speaking Korean.webm", start: "auto" },
      },
      {
        name: "Welsh", flag: "gb-wls", speakers: "~540,000", like: "Elvish", verdict: ["KINDA!", "#34c759"], scene: "wales", loc: [52.4, -3.8, "Wales"],
        char: F({ skin: "pale", hair: "long", hairColor: "brown", hat: { type: "tophat", color: "#1d1d1d", color2: "#1d1d1d" }, outfit: { type: "coat", color: "#7a1f1f", inner: "#f4f1e8", pattern: "check", color2: "#5a1515" }, expression: "smile" }),
        cards: [
          "Tolkien loved Welsh, and it inspired the sound of Sindarin, one of the Elvish languages in The Lord of the Rings.",
          "Its famous 'll' sound: put your tongue up as for an L, then blow air out the sides, as in 'Llanelli'.",
        ],
        audio: { file: "WIKITONGUES- Sandra speaking Welsh.webm", start: "auto", voice: "f" },
      },
    ],
  },
  // ------------------------------------------------------------------ 7b
  soundlike2: {
    title: "Languages That Sound Like a Different Language",
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Finnish", wojak: "sl2_fin", flag: "fi", speakers: "~5.5M", like: "Japanese", verdict: ["NOPE", "#ff3b30"], scene: "dalarna", loc: [60.17, 24.94, "Helsinki, Finland"],
        char: F({ skin: "pale", hair: "long", hairColor: "blonde", outfit: { type: "coat", color: "#1f4e8c", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Both love vowels and care about length: Finnish 'tuli' is fire but 'tuuli' is wind, like Japanese 'obasan' (aunt) and 'obaasan' (grandma).",
          "Finnish is Uralic, related to Estonian and distantly to Hungarian. Tolkien used it to build Quenya, the High-Elvish language.",
        ],
        audio: { file: "WIKITONGUES- Jenni speaking Finnish.webm", start: "auto", voice: "f" },
      },
      {
        name: "Sardinian", wojak: "sl2_srd", flag: "it", speakers: "~1M", like: "Latin", verdict: ["CLOSEST THING", "#34c759"], scene: "canary", loc: [40.32, 9.33, "Sardinia, Italy"],
        char: { skin: "olive", hair: "short", hairColor: "black", beard: true, outfit: { type: "shirt", color: "#f4f1e8", vest: "#1d1d1d" }, hat: { type: "flatcap", color: "#1d1d1d" }, expression: "grin" },
        cards: [
          "Sardinian is often called the living Romance language closest to Latin: 'domo' is house, from Latin 'domus'.",
          "It isn't an Italian dialect but a language of its own, officially recognised by Italy in 1999.",
        ],
        audio: { file: "WIKITONGUES- Ricardo speaking Sardinian.webm", start: "auto", voice: "m" },
      },
      {
        name: "Tagalog", wojak: "sl2_tgl", flag: "ph", speakers: "~28M", like: "Spanish", verdict: ["BORROWED A LOT", "#ff9500"], scene: "andaman", loc: [14.6, 120.98, "Manila, Philippines"],
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#e9dcc4" }, expression: "grin" },
        cards: [
          "After 300+ years of Spanish rule, Tagalog took thousands of Spanish words: 'kumusta' (how are you), 'mesa' (table), 'sapatos' (shoes).",
          "But it is Austronesian, related to Malay, Hawaiian and Malagasy. Two o'clock is often 'alas dos', straight from Spanish.",
        ],
        audio: { file: "WIKITONGUES- Josh speaking Tagalog.webm", start: "auto", voice: "m" },
      },
      {
        name: "Greek", wojak: "sl2_ell", flag: "gr", speakers: "~13M", like: "Spanish", verdict: ["NOPE", "#ff3b30"], scene: "adriatic", loc: [37.97, 23.72, "Athens, Greece"],
        char: F({ skin: "olive", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#1f6fb5", color2: "#f4f1e8", trim: "#f4f1e8" }, earrings: "#e9c46a", expression: "smile" }),
        cards: [
          "Greek and Spanish both have just five vowels, a, e, i, o, u, and a similar rhythm, so to outsiders they can sound alike.",
          "Greek is its own branch of Indo-European and the oldest one still spoken, with texts from about 1400 BC.",
        ],
        audio: { file: "WIKITONGUES- Ioanna speaking Greek.webm", start: "auto", voice: "f" },
      },
      {
        name: "Scottish Gaelic", wojak: "sl2_gla", flag: "gb-sct", speakers: "~60,000", like: "Russian", verdict: ["NOPE", "#ff3b30"], scene: "moorland", loc: [57.3, -6.2, "Isle of Skye, Scotland"],
        char: F({ skin: "pale", hair: "bob", hairColor: "auburn", outfit: { type: "coat", color: "#2e6b4f", inner: "#f4f1e8", pattern: "check", color2: "#7a1f1f" }, expression: "smile" }),
        cards: [
          "Gaelic consonants come in 'broad' and 'slender' pairs, a bit like the hard and soft consonants of Russian, so it can sound Slavic.",
          "It came over from Ireland about 1,500 years ago. 'Whisky' comes from Gaelic 'uisge beatha', water of life.",
        ],
        audio: { file: "WIKITONGUES- Rosemary speaking Scottish Gaelic.webm", start: "auto", voice: "f" },
      },
      {
        name: "Kazakh", wojak: "sl2_kaz", flag: "kz", speakers: "~13M", like: "Russian", verdict: ["NOPE", "#ff3b30"], scene: "steppe", loc: [43.24, 76.89, "Almaty, Kazakhstan"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "coat", color: "#1f5f8b", inner: "#f2c94c" }, expression: "smile" },
        cards: [
          "Kazakh is written in Cyrillic and full of Russian loanwords, but it is a Turkic language, a cousin of Turkish and Uzbek.",
          "Kazakhstan is moving Kazakh to the Latin alphabet, with the switch planned to finish by 2031.",
        ],
        audio: { file: "WIKITONGUES- Yernur speaking Kazakh.webm", start: "auto", voice: "m" },
      },
      {
        name: "Lithuanian", wojak: "sl2_lit", flag: "lt", speakers: "~3M", like: "Sanskrit", verdict: ["DISTANT COUSIN", "#ff9500"], scene: "baltic", loc: [54.69, 25.28, "Vilnius, Lithuania"],
        char: F({ skin: "pale", hair: "braids", hairColor: "blonde", outfit: { type: "dress", color: "#2e6b4f", color2: "#f4f1e8", trim: "#c0392b" }, expression: "smile" }),
        cards: [
          "Lithuanian kept many very old Indo-European features, so linguists love comparing it with Sanskrit: 'sūnus' (son) is Sanskrit 'sūnu'.",
          "It still has seven noun cases and a pitch accent, which very few European languages keep today.",
        ],
        audio: { file: "WIKITONGUES- Erika speaking Lithuanian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Icelandic", wojak: "sl2_isl", flag: "is", speakers: "~350,000", like: "Vikings", verdict: ["PRETTY MUCH", "#34c759"], scene: "faroe", loc: [64.15, -21.94, "Reykjavík, Iceland"],
        char: { skin: "pale", hair: "short", hairColor: "blonde", beard: true, beardColor: "#9a6b2f", outfit: { type: "coat", color: "#3a3a3a", inner: "#f4f1e8" }, hat: { type: "beanie", color: "#1f4e8c", color2: "#f4f1e8" }, expression: "grin" },
        cards: [
          "Icelandic changed so little that Icelanders can still read sagas written down over 700 years ago.",
          "Instead of borrowing words it builds them: computer is 'tölva', from 'tala' (number) and 'völva' (prophetess).",
        ],
        audio: { file: "WIKITONGUES- Ljóni speaking Icelandic.webm", start: "auto" },
      },
      {
        name: "Estonian", wojak: "sl2_est", flag: "ee", speakers: "~1.1M", like: "Finnish", verdict: ["CLOSE COUSIN", "#34c759"], scene: "forest", loc: [59.44, 24.75, "Tallinn, Estonia"],
        char: F({ skin: "pale", hair: "ponytail", hairColor: "brown", outfit: { type: "tunic", color: "#1f5f8b", trim: "#f4f1e8" }, glasses: true, expression: "smile" }),
        cards: [
          "Estonian and Finnish are close Finnic relatives and share many basic words: fish is 'kala' in both.",
          "It has 14 noun cases, and vowel pileups like 'jäääär', the edge of the ice, with four ä in a row.",
        ],
        audio: { file: "WIKITONGUES- Liisi speaking Estonian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Georgian", wojak: "sl2_kat", flag: "ge", speakers: "~4M", like: "an alien language", verdict: ["VERY REAL", "#34c759"], scene: "tbilisi", loc: [41.72, 44.79, "Tbilisi, Georgia"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#7a1f1f", color2: "#f4f1e8", trim: "#e9c46a" }, expression: "grin" }),
        cards: [
          "Georgian loves consonant pileups: 'gvprtskvni' means 'you peel us', with eight consonant sounds in a row.",
          "It isn't related to Russian, Turkish or Armenian, and has its own alphabet. The oldest Georgian inscriptions are from the 400s AD.",
        ],
        audio: { file: "WIKITONGUES- Mariam speaking Georgian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Neapolitan", wojak: "sl2_nap", flag: "it", speakers: "~5M", like: "Italian", verdict: ["OWN LANGUAGE", "#ff9500"], scene: "adriatic", loc: [40.85, 14.27, "Naples, Italy"],
        char: { skin: "olive", hair: "curly", hairColor: "black", beard: true, outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, expression: "grin" },
        cards: [
          "Neapolitan grew out of Latin alongside Italian, so it isn't just Italian with an accent. It blurs final vowels into a soft 'uh'.",
          "Many famous songs are in Neapolitan, like ’O sole mio and Funiculì, Funiculà.",
        ],
        audio: { file: "WIKITONGUES- Foffo speaking Neapolitan.webm", start: "auto", voice: "m" },
      },
      {
        name: "Polish", wojak: "sl2_pol", flag: "pl", speakers: "~40M", like: "Russian", verdict: ["SAME FAMILY", "#34c759"], scene: "prague", loc: [52.23, 21.01, "Warsaw, Poland"],
        char: F({ skin: "pale", hair: "long", hairColor: "brown", outfit: { type: "coat", color: "#c0392b", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Polish and Russian are both Slavic, but Polish uses the Latin alphabet, and its sz, cz and rz give it a shushing sound.",
          "Famous tongue twister: 'W Szczebrzeszynie chrząszcz brzmi w trzcinie', a beetle buzzes in the reeds in Szczebrzeszyn.",
        ],
        audio: { file: "WIKITONGUES- Marta speaking Polish.webm", start: "auto", voice: "f" },
      },
    ],
  },
  // ------------------------------------------------------------------ US audience
  native3: {
    title: "Native American Languages be like…", // YouTube: "... (Part 3)"; Mexico, Central and South America
    part: "Part 3",
    layout: "story",
    counterLabel: "speakers",
    accent: "#b5452f",
    items: [
      {
        name: "Nahuatl", wojak: "r_nah", flag: "mx", speakers: "~1.7M", scene: "mesa", loc: [19.43, -99.13, "Central Mexico"],
        cards: [
          "Nahuatl was the language of the 'Aztec Empire', and it is still spoken by over a million people in Mexico.",
          "English got 'chocolate', 'tomato', 'avocado' and 'chili' from Nahuatl words.",
        ],
        audio: { file: "Jorge speaking Nahuatl del Norte de Puebla (ncj).ogg", start: 195, voice: "m" },
      },
      {
        name: "Otomi", wojak: "sl2_kaz", flag: "mx", speakers: "~300,000", scene: "hills", loc: [20.3, -99.2, "Mezquital Valley, Mexico"],
        cards: [
          "Otomi is a 'tonal' language: the pitch of a syllable can change the meaning of a word.",
          "In the Mezquital Valley it is called 'Hñähñu', and it has nasal vowels as well as plain ones.",
        ],
        audio: { file: "WIKITONGUES- Evan speaking Hñähñu.webm", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "Zapotec", wojak: "r_chr", flag: "mx", speakers: "~490,000", scene: "mesa", loc: [16.9, -96.8, "Oaxaca, Mexico"],
        cards: [
          "Zapotec is not one language but around '50', and many of them can’t understand each other.",
          "This speaker uses 'Zaachila Zapotec', a variety near Oaxaca City with very few speakers left.",
        ],
        audio: { file: "Raul Speaking Zaachila Zapotec And Spanish.webm", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "Mixtec", wojak: "i_wba", flag: "mx", speakers: "~530,000", scene: "sierra", loc: [17.3, -97.7, "Oaxaca, Mexico"],
        cards: [
          "Mixtec is 'tonal' too: the same syllables with a different melody can be a different word.",
          "The Mixtecs painted folding picture books called 'codices', and a few survived the Spanish conquest.",
        ],
        audio: { file: "Baldemar speaking Mixtepec Mixtec.webm", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "Lacandon", wojak: "r_lkt", flag: "mx", speakers: "~770", scene: "amazon", loc: [16.9, -91.3, "Lacandon Jungle, Chiapas"],
        cards: [
          "Lacandon is a Maya language, a cousin of Yucatec Maya, spoken deep in the 'rainforest' of Chiapas, near the border with Guatemala.",
          "Only about '770' people spoke it in Mexico’s 2020 census, making it one of the smallest Maya languages.",
        ],
        audio: { file: "WIKITONGUES- Ross speaking Lacandon.webm", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "K’iche’", wojak: "i2_tca", flag: "gt", speakers: "~1M", scene: "sierra", loc: [14.9, -91.4, "Guatemalan Highlands"],
        cards: [
          "K’iche’ is the biggest Maya language today, with about a million speakers in Guatemala.",
          "The 'Popol Vuh', the Maya story of creation, was written down in K’iche’.",
        ],
        audio: { file: "WIKITONGUES- Lorenzo speaking K'iche' Mayan.webm", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "Garifuna", wojak: "t3_kpe", flag: "hn", speakers: "~120,000", scene: "beach", loc: [15.78, -86.8, "Caribbean coast of Honduras"],
        cards: [
          "Garifuna began on the Caribbean island of 'St. Vincent', until the British deported its speakers to Honduras in the 1790s.",
          "It is an 'Arawakan' language, whose relatives are in South America, now spoken from Belize to Nicaragua.",
        ],
        audio: { file: "Wikitongues Pablo speaking Garifuna.mp3", start: "auto", avoid: ["en", "es"], voice: "m" },
      },
      {
        name: "Guarani", wojak: "sc_myp_f", flag: "py", speakers: "~6.5M", scene: "tropical", loc: [-25.3, -57.6, "Paraguay"],
        cards: [
          "Guarani is an 'official language' of Paraguay, and most Paraguayans speak it, not just Indigenous people.",
          "English words like 'jaguar' come from the Tupi–Guarani languages.",
        ],
        audio: { file: "WIKITONGUES- María speaking Guarani.webm", start: "auto", avoid: ["en", "es"], voice: "f" },
      },
    ],
  },
  native2: {
    title: "Native American Languages be like…", // YouTube: "... (Part 2)"; languages not in Part 1, US and Canada
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    accent: "#b5452f",
    items: [
      {
        name: "Tlingit", wojak: "r_kal", flag: "us", speakers: "under 200", scene: "alaska", loc: [58.3, -134.42, "Southeast Alaska"],
        cards: [
          "Tlingit has an almost full set of 'ejective' consonants, popped out with a closed throat.",
          "It has no 'p', 'b' or 'm' sounds at all, except in a few English loanwords.",
        ],
        audio: { file: "WIKITONGUES- Lgeik'i and Naakil.aan speaking Lingít.webm", start: 30, voice: "m" },
      },
      {
        name: "Tłı̨chǫ", wojak: "t3_trc", flag: "ca", speakers: "~1,700", scene: "arctic", loc: [62.8, -116.05, "Northwest Territories, Canada"],
        cards: [
          "Tłı̨chǫ is a tonal 'Dene' language: low tones get an accent mark, and high tones are not written.",
          "It is one of 'nine' official Indigenous languages of Canada’s Northwest Territories.",
        ],
        audio: { file: "Tlicho Lesson.webm", start: 195, voice: "m" },
      },
      {
        name: "Innu", wojak: "i2_hai", flag: "ca", speakers: "~10,000", scene: "dalarna", loc: [50.2, -66.4, "Quebec & Labrador, Canada"],
        cards: [
          "Innu is a close cousin of 'Cree', spoken in the forests of Quebec and Labrador.",
          "The rock band 'Kashtin' sang in Innu and made the language famous across Canada.",
        ],
        audio: { file: "Innu Aitun Culture à l'école Uashat mak Mani Utenam (Innu).webm", start: 30, voice: "m" },
      },
      {
        name: "Okanagan Salish", wojak: "i2_tsz_f", flag: "us", speakers: "~50 fluent", scene: "hills", loc: [48.4, -119.5, "Washington & British Columbia"],
        cards: [
          "This clip is a traditional story, 'Coyote and Dog', told in the language.",
          "Its word for dog is 'kəkw̓ápaʔ', and the little marks stand for popped and throat-closing sounds.",
        ],
        audio: { file: "Sn̓k̓lip naʔł kəkw̓ápaʔ (Coyote and Dog in Colville-Okanagan Salish).webm", start: 103.5, voice: "f" },
      },
      {
        name: "Karuk", wojak: "i2_kyh", flag: "us", speakers: "~12 fluent", scene: "forest", loc: [41.4, -123.5, "Klamath River, California"],
        cards: [
          "Karuk is a 'language isolate': it has no known relatives, not even among its neighbours.",
          "Only about '12' native speakers were left in 2007, plus around 30 people who learned it later.",
        ],
        audio: { file: "Conversational Karuk Language Part 1.webm", start: 155.5, voice: "m" },
      },
      {
        name: "Kumeyaay", wojak: "t3_mix", flag: "us", speakers: "~50", scene: "mesa", loc: [32.7, -116.5, "San Diego & Baja California"],
        cards: [
          "Kumeyaay is spoken on both sides of the 'US–Mexico border', in San Diego County and Baja California.",
          "It was long lumped with its neighbours as one 'Diegueño' language, but it is really several languages.",
        ],
        audio: { file: "Agustín Speaking Kumeyaay And Spanish.webm", start: 180, voice: "m" },
      },
      {
        name: "Comanche", wojak: "p4_massachusett", flag: "us", speakers: "fewer than 10", scene: "grassland", loc: [34.6, -98.4, "Oklahoma"],
        cards: [
          "In World War II, '17 Comanche Code Talkers' sent army messages in Comanche that the enemy could not break.",
          "In this lesson, 'papi' is head and 'pui' is eye. Fewer than ten fluent native speakers were left in 2022.",
        ],
        audio: { file: "I Can Learn Comanche- My Body.webm", start: 15, voice: "f" },
      },
    ],
  },
  native: {
    title: "Native American Languages be like…", // YouTube: "... (Part 1)" since Part 2 (native2) exists
    part: "Part 1",
    layout: "story",
    counterLabel: "speakers",
    accent: "#b5452f",
    items: [
      {
        name: "Navajo", wojak: "n_nav", flag: "us", speakers: "~170,000", scene: "sierra", loc: [35.67, -109.05, "Navajo Nation, Arizona"],
        char: F({ skin: "brown", hair: "bun", hairColor: "black", outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, earrings: "#3fb8af", expression: "smile" }),
        cards: [
          "Navajo has more speakers than any other Native language in the US, and it’s tonal: a high or low pitch can change a word’s meaning.",
          "In World War II, Navajo Code Talkers sent US Marine messages in a code built on Navajo. The enemy never broke it.",
        ],
        audio: { file: "US Department of Labor - A message in Navajo about workers' compensation benefits (2023).opus", start: 7.5, voice: "f" },
      },
      {
        name: "Cherokee", wojak: "n_chr", flag: "us", speakers: "~2,000", scene: "forest", loc: [35.9, -94.97, "Oklahoma & North Carolina"],
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#7a1f1f", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Speakers call the language Tsalagi, and 'osiyo' means hello.",
          "Cherokee is Iroquoian, a cousin of Mohawk and Seneca far to the north. It is the only Iroquoian language of the South still spoken.",
        ],
        audio: { file: "WIKITONGUES- Hassan speaking Cherokee.webm", start: "auto", voice: "m" },
      },
      {
        name: "Ojibwe", wojak: "n_oji", flag: "us", speakers: "~20,000", scene: "dalarna", loc: [47.5, -92.5, "Great Lakes, US & Canada"],
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "coat", color: "#2e6b4f", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "English got words from Ojibwe: 'Mississippi' is 'misi-ziibi', great river, and 'Michigan' comes from 'mishigami', great water.",
          "Every Ojibwe noun is either animate or inanimate, and some things you might not expect count as 'alive', like a rock: 'asin'.",
        ],
        audio: { file: "Casey speaking Ojibwe.webm", start: 18, voice: "m" },
      },
      {
        name: "Lakota", wojak: "n_lkt", flag: "us", speakers: "~2,000", scene: "grassland", loc: [43.5, -101.5, "South & North Dakota"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Lakota, Dakota and Nakota are close varieties of one Sioux language. 'Dakota' is usually said to mean friends or allies.",
          "Lakota has sounds English lacks, like k’, said with a little pop of air from the throat.",
        ],
        audio: { file: "Kimberly speaking Lakota.webm", start: "auto", voice: "f" },
      },
      {
        name: "Crow", wojak: "n_cro", flag: "us", speakers: "~3,000", scene: "patagonia", loc: [45.6, -107.5, "Crow Reservation, Montana"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#1f5f8b", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "The Crow call themselves Apsáalooke, 'children of the large-beaked bird'. English speakers turned that into 'Crow'.",
          "Crow is a Siouan language, and its closest relative is Hidatsa, spoken in North Dakota.",
        ],
        audio: { file: "WIKITONGUES- Roanne speaking Crow.webm", start: "auto", voice: "f" },
      },
      {
        name: "Gwich’in", wojak: "n_gwi", flag: "us", speakers: "a few hundred", scene: "alaska", loc: [66.56, -145.27, "Alaska & northern Canada"],
        char: { skin: "light", hair: "short", hairColor: "grey", outfit: { type: "coat", color: "#3a3a3a", inner: "#c0392b" }, expression: "smile" },
        cards: [
          "Gwich’in is spoken around the Arctic Circle in Alaska and northern Canada, where caribou have fed its people for thousands of years.",
          "It is Athabaskan, a relative of Navajo, even though the two are thousands of kilometres apart.",
        ],
        audio: { file: "WIKITONGUES- Allan speaking Gwich'in.webm", start: "auto", voice: "m" },
      },
    ],
  },
  // ------------------------------------------------------------------ tonal series (plan in ideas/TODO.md item 13)
  tonal: {
    title: "Tonal Languages be like…", // YouTube: "... (Part 1)"
    part: "Part 1",
    layout: "story",
    counterLabel: "speakers",
    accent: "#8e44ad",
    items: [
      {
        name: "Mandarin", wojak: "t_cmn", flag: "cn", speakers: "~1.1B", scene: "hongkong", loc: [39.9, 116.4, "China"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Mandarin has four tones. Mǎi with a dipping tone means buy, mài with a falling tone means sell. Listen to both.",
          "Linguist Chao Yuen Ren wrote a whole poem, the Lion-Eating Poet, using only the syllable 'shi' in different tones.",
        ],
        audio: { seq: ["File:LL-Q9192 (cmn)-Luilui6666-买.wav", "File:LL-Q9192 (cmn)-Luilui6666-卖.wav"], repeat: 5, voice: "f" },
      },
      {
        name: "Vietnamese", wojak: "t_vie", flag: "vn", speakers: "~85M", scene: "andaman", loc: [21.03, 105.85, "Vietnam"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#f4f1e8", color2: "#c0392b", trim: "#f2c94c" }, expression: "smile" }),
        cards: [
          "Vietnamese has six tones, marked on the vowels: 'má' is mom in the South, 'mà' means but, and 'mạ' is a rice seedling.",
          "It’s written in a Latin alphabet made by missionaries in the 1600s. Before that, Vietnamese used Chinese-based characters.",
        ],
        audio: { seq: ["File:LL-Q9199 (vie)-Jessica Nguyen (Pamputt)-má.wav", "File:LL-Q9199 (vie)-Jessica Nguyen (Pamputt)-mà.wav", "File:LL-Q9199 (vie)-Jessica Nguyen (Pamputt)-mạ.wav"], repeat: 3, voice: "f" },
      },
      {
        name: "Thai", wojak: "t_tha", flag: "th", speakers: "~60M", scene: "andaman", loc: [13.75, 100.5, "Thailand"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, expression: "grin" }),
        cards: [
          "Thai has five tones. A famous sentence: 'mái mài mâi mâi mǎi', does new wood not burn?",
          "Thai writing uses four little tone marks above the letters, and puts no spaces between words.",
        ],
        audio: { file: "WIKITONGUES- Dang speaking Thai.webm", start: "auto", voice: "f" },
      },
      {
        name: "Lao", wojak: "t_lao", flag: "la", speakers: "~7.5M", scene: "andaman", loc: [17.97, 102.6, "Vientiane, Laos"],
        char: F({ skin: "tan", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#2e6b4f", color2: "#f4f1e8", trim: "#d9b13b" }, expression: "smile" }),
        cards: [
          "Lao and Thai are close relatives, and many Lao and Thai speakers can understand each other.",
          "Vientiane Lao has six tones, and the tones change from province to province.",
        ],
        audio: { file: "WIKITONGUES- La speaking Lao.webm", start: "auto", voice: "f" },
      },
      {
        name: "Burmese", wojak: "t_mya", flag: "mm", speakers: "~33M", scene: "andaman", loc: [16.8, 96.15, "Myanmar"],
        char: F({ skin: "tan", hair: "bun", hairColor: "black", outfit: { type: "dress", color: "#d9b13b", color2: "#f4f1e8", trim: "#7a1f1f" }, expression: "smile" }),
        cards: [
          "Burmese has a 'creaky' tone, said with a tight, crackly voice: in tone languages it isn’t only about pitch.",
          "Its round letters are often said to come from writing on palm leaves, where straight lines would tear the leaf.",
        ],
        audio: { file: "WIKITONGUES- Naw speaking Burmese.webm", start: "auto", voice: "f" },
      },
      {
        name: "Hmong", wojak: "t_hmn", flag: "la", speakers: "~4M", scene: "himalaya", loc: [19.9, 102.1, "Laos, Vietnam, China & USA"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#1d1d1d", color2: "#c0392b", trim: "#2e8b57", pattern: "zigzag" }, expression: "smile" }),
        cards: [
          "In written Hmong the last letter of a word is its tone, not a sound: in 'Hmoob' (Hmong) the b just means high tone.",
          "Hmong has about seven tones, and the qeej, a bamboo mouth organ, can 'speak' by playing the tones of words.",
        ],
        audio: { file: "May speaking Hmong Don.webm", start: "auto", voice: "f" },
      },
      {
        name: "Yoruba", wojak: "t_yor", flag: "ng", speakers: "~45M", scene: "savanna", loc: [7.38, 3.9, "Nigeria & Benin"],
        char: F({ skin: "dark", hair: "bun", hairColor: "black", outfit: { type: "dress", color: "#2e8b57", color2: "#f2c94c", trim: "#f4f1e8" }, hat: { type: "headscarf", color: "#2e8b57", color2: "#f2c94c" }, expression: "grin" }),
        cards: [
          "Three tones, marked with accents: 'ọkọ' is husband, 'ọkọ́' is hoe, and 'ọkọ̀' is a vehicle.",
          "Yoruba talking drums copy the tones of speech so closely that drummers can send real messages.",
        ],
        audio: { file: "WIKITONGUES- Olaniyan speaking Yoruba.webm", start: "auto", voice: "f" },
      },
      {
        name: "Igbo", wojak: "t_ibo", flag: "ng", speakers: "~30M", scene: "savanna", loc: [6.0, 7.5, "Southeastern Nigeria"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#7a1f1f", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Same letters, four meanings: 'ákwá' cry, 'àkwà' bed, 'àkwá' egg and 'ákwà' cloth. Only the tones change.",
          "Chinua Achebe’s novel Things Fall Apart is full of Igbo words and proverbs.",
        ],
        audio: { file: "WIKITONGUES- Valentine speaking Igbo.webm", start: "auto", voice: "m" },
      },
    ],
  },
  tonal2: {
    title: "Tonal Languages be like…", // YouTube: "... (Part 2)"; on-screen pitch line (viewer: "all the tones sound the same")
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    accent: "#8e44ad",
    pitchLine: true,
    items: [
      {
        name: "Cantonese", wojak: "t2_yue", flag: "hk", speakers: "~85M", scene: "hongkong", loc: [22.3, 114.17, "Hong Kong & Guangdong"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Cantonese has six tones. Just counting to ten uses most of them: watch the pitch line jump around.",
          "It keeps old sounds Mandarin lost, which is why Tang dynasty poems are often said to rhyme better in Cantonese.",
        ],
        audio: { file: "Zero to ten in Cantonese Chinese.ogg", start: 0, voice: "m" },
      },
      {
        name: "Hakka", wojak: "t2_hak", flag: "cn", speakers: "~45M", scene: "hills", loc: [24.3, 116.1, "Guangdong, Taiwan & beyond"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#2e6b4f", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Hakka means ‘guest families’: their ancestors moved south from northern China over many centuries.",
          "It has six tones, and since 2018 it’s one of Taiwan’s national languages.",
        ],
        audio: { file: "WIKITONGUES- Sanda speaking Hakka.webm", start: "auto", voice: "f" },
      },
      {
        name: "Shanghainese", wojak: "t2_wuu", flag: "cn", speakers: "~14M", scene: "hongkong", loc: [31.23, 121.47, "Shanghai, China"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#7a1f1f", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "In Shanghainese the first syllable’s tone spreads over the whole word, so it can sound almost like Japanese.",
          "It’s a Wu language, and Mandarin speakers can’t understand it without learning it.",
        ],
        audio: { file: "WIKITONGUES- Ivy speaking Shanghainese.webm", start: "auto", voice: "f" },
      },
      {
        name: "Hokkien", wojak: "t2_nan", flag: "my", speakers: "~28M", scene: "andaman", loc: [5.41, 100.33, "Penang, Malaysia"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#f4f1e8" }, expression: "grin" },
        cards: [
          "English ‘tea’ comes from Hokkien ‘tê’. Mandarin says ‘chá’, which became ‘chai’.",
          "Hokkien has seven or eight tones, and a word’s tone changes when another word comes after it.",
        ],
        audio: { file: "WIKITONGUES- Timothy speaking Penang Hokkien.webm", start: "auto", voice: "m" },
      },
      {
        name: "Taishanese", wojak: "t2_tai", flag: "cn", speakers: "a few million", scene: "village", loc: [22.25, 112.79, "Taishan, Guangdong"],
        char: { skin: "light", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#d9b13b", vest: "#1d1d1d" }, expression: "smile" },
        cards: [
          "Taishanese was the main language of the first Chinatowns in America, like San Francisco’s.",
          "It’s a cousin of Cantonese, but Cantonese speakers often find it hard to follow.",
        ],
        audio: { file: "WIKITONGUES- Joseph speaking Siyi Yue.webm", start: "auto", voice: "m" },
      },
      {
        name: "Henan Chinese", wojak: "t2_hen", flag: "cn", speakers: "~100M", scene: "steppe", loc: [34.75, 113.62, "Henan, China"],
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#3a3a3a", inner: "#f4f1e8" }, expression: "smile" }),
        cards: [
          "Henan Chinese is a kind of Mandarin from the old heart of China, around the ancient capitals Luoyang and Kaifeng.",
          "Its tones sit in different places than Beijing Mandarin: same words, different melody.",
        ],
        audio: { file: "WIKITONGUES- Ying speaking Henan Chinese.webm", start: "auto", voice: "f" },
      },
      {
        name: "Tày", wojak: "t2_tay", flag: "vn", speakers: "~1.8M", scene: "himalaya", loc: [22.0, 105.8, "Northern Vietnam"],
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f3a5f", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Tày is the biggest minority language of Vietnam, and a cousin of Thai and Lao.",
          "It has six tones, and was once written with Chinese-style characters adapted for Tày.",
        ],
        audio: { file: "Ming speaking Tày.webm", start: "auto", voice: "m" },
      },
      {
        name: "Twi", wojak: "t2_twi", flag: "gh", speakers: "~9M native", scene: "savanna", loc: [6.69, -1.62, "Kumasi, Ghana"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#d9b13b", vest: "#2e8b57" }, expression: "grin" },
        cards: [
          "Twi has high and low tones, and Akan ‘talking drums’ copy them to send messages.",
          "Ghana’s famous welcome, ‘akwaaba’, is Twi.",
        ],
        audio: { file: "WIKITONGUES- Raphael speaking Twi.webm", start: "auto", voice: "m" },
      },
      {
        name: "Hausa", wojak: "t2_hau", flag: "ng", speakers: "~80M", scene: "savanna", loc: [12.0, 8.52, "Kano, Nigeria & Niger"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "robe", color: "#f4f1e8", trim: "#2e8b57" }, hat: { type: "fez", color: "#f4f1e8", color2: "#2e8b57" }, expression: "smile" },
        cards: [
          "Hausa has tones, but they usually aren’t written, so readers work them out from context.",
          "It’s spoken by tens of millions across West Africa, and it’s a distant cousin of Arabic and Hebrew.",
        ],
        audio: { file: "WIKITONGUES- Abubakar speaking Hausa.webm", start: "auto", voice: "m" },
      },
    ],
  },
  tonal3: {
    title: "Tonal Languages be like…", // YouTube: "... (Part 3)"; Africa and the Americas, with the pitch line
    part: "Part 3",
    layout: "story",
    counterLabel: "speakers",
    accent: "#8e44ad",
    pitchLine: true,
    items: [
      {
        name: "Kpelle", wojak: "t3_kpe", flag: "lr", speakers: "~1.3M", scene: "forest", loc: [7.0, -9.5, "Liberia & Guinea"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f4e8c", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Kpelle is the biggest language of Liberia, spoken by about one person in five.",
          "In the 1930s a Kpelle chief named Gbili invented a script just for it, one of several created in West Africa.",
        ],
        audio: { file: "WIKITONGUES- Jerry speaking Kpelle.webm", start: "auto" },
      },
      {
        name: "Vai", wojak: "t3_vai", flag: "lr", speakers: "~120,000", scene: "andaman", loc: [6.9, -11.2, "Liberia & Sierra Leone"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "robe", color: "#f4f1e8", trim: "#1f4e8c" }, expression: "smile" },
        cards: [
          "Around 1833 Momolu Duwalu Bukele created the Vai syllabary, one of the few scripts invented in Africa in modern times.",
          "Vai has high and low tones, and its script has its own block in Unicode, so you can type it on a phone.",
        ],
        audio: { file: "WIKITONGUES- Varney and Omoru speaking Vai.webm", start: "auto" },
      },
      {
        name: "Dagbani", wojak: "t3_dag", flag: "gh", speakers: "~1.2M", scene: "savanna", loc: [9.4, -0.85, "Northern Ghana"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "robe", color: "#c0392b", trim: "#f2c94c" }, expression: "smile" },
        cards: [
          "Dagbani is the language of the Dagbon kingdom in northern Ghana, from a different branch than Twi.",
          "Dagbon's drummers keep its history, reciting the names of past kings on talking drums.",
        ],
        audio: { file: "WIKITONGUES- Mohammed speaking Dagbani.webm", start: "auto" },
      },
      {
        name: "Ibibio", wojak: "t3_ibb", flag: "ng", speakers: "~2M", scene: "amazon", loc: [5.0, 7.9, "Akwa Ibom, Nigeria"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#2e8b57", vest: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Ibibio is spoken in Akwa Ibom in southeastern Nigeria, and it's a close relative of Efik.",
          "Nsibidi, an old sign system of the Cross River region, was used by Ibibio, Efik and Ejagham peoples.",
        ],
        audio: { file: "Itoro speaking Ibibio.webm", start: "auto" },
      },
      {
        name: "Venda", wojak: "t3_ven", flag: "za", speakers: "~1.3M", scene: "savanna", loc: [-22.9, 30.5, "Limpopo, South Africa"],
        char: F({ skin: "dark", hair: "bun", hairColor: "black", outfit: { type: "dress", color: "#d9b13b", color2: "#1f4e8c", trim: "#c0392b" }, expression: "smile" }),
        cards: [
          "Tshivenda is one of South Africa's 12 official languages, also spoken across the border in Zimbabwe.",
          "It has high and low tones, and Venda is home to Lake Fundudzi, a sacred lake in Venda tradition.",
        ],
        audio: { file: "Edna speaking TshiVenda.webm", start: "auto", voice: "f" },
      },
      {
        name: "Tsonga", wojak: "t3_tso", flag: "mz", speakers: "~3.7M", scene: "kalahari", loc: [-24.0, 32.5, "Mozambique & South Africa"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#f2c94c" }, expression: "grin" },
        cards: [
          "Xitsonga is spoken in southern Mozambique and South Africa. Good morning is 'avuxeni'.",
          "Besides tones, it has whistled s sounds, a rare kind of consonant also found in Shona.",
        ],
        audio: { file: "WIKITONGUES- Lourenço speaking Tsonga.webm", start: "auto" },
      },
      {
        name: "Nuyoo Mixtec", wojak: "t3_mix", flag: "mx", speakers: "a few thousand", scene: "sierra", loc: [16.9, -97.6, "Oaxaca, Mexico"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#8a6a3b" }, expression: "smile" },
        cards: [
          "Mixtec is a family of tonal languages from Oaxaca, with dozens of varieties that often can't understand each other.",
          "Before the Spanish arrived, the Mixtec painted their history in picture books called codices, some still in museums today.",
        ],
        audio: { file: "WIKITONGUES- Nezahualcoyotl speaking Nuyoo Mixtec.webm", start: "auto" },
      },
      {
        name: "Triqui", wojak: "t3_trc", flag: "mx", speakers: "a few thousand", scene: "sierra", loc: [17.1, -97.9, "Chicahuaxtla, Oaxaca"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#1d1d1d" }, expression: "smile" },
        cards: [
          "Triqui is one of the most tonal languages on Earth: some varieties have about eight different tones.",
          "Tones are written with little numbers on the words, because the alphabet alone isn't enough.",
        ],
        audio: { file: "WIKITONGUES- José Manuel speaking Chicahuaxtla Triqui.webm", start: "auto" },
      },
    ],
  },
  // ------------------------------------------------------------------ 8
  // Simulated: the owner asked for AI voices here. Each phrase is a published scholarly reconstruction, written in IPA
  // and read by a Piper voice (ipa_say.py / sim_audio.py). The video labels every clip as an AI simulation.
  tonal4: {
    title: "Tonal Languages be like…", // YouTube: "... (Part 4)"; "You didn't know these were tonal": pitch accents of Europe, plus Punjabi, Dzongkha, Navajo
    part: "Part 4",
    layout: "story",
    counterLabel: "speakers",
    accent: "#8e44ad",
    pitchLine: true,
    items: [
      {
        name: "Swedish", wojak: "t4_swe", flag: "se", speakers: "~10M", scene: "dalarna", loc: [56.7, 12.9, "Halland, Sweden"],
        cards: [
          "Most Swedes use two word melodies, so 'anden' with one tune is 'the duck', and with the other it’s 'the spirit'.",
          "This speaker uses the Halland dialect of the southwest. Most Swedish speakers in Finland have no word melodies at all.",
        ],
        audio: { file: "WIKITONGUES- Alexandra speaking Halländska Swedish.webm", start: "auto", voice: "f" },
      },
      {
        name: "Norwegian", wojak: "t4_nor", flag: "no", speakers: "~5M", scene: "faroe", loc: [60.4, 8.5, "Norway"],
        cards: [
          "Norwegian has two tones too: 'bønder' means farmers and 'bønner' means beans, and in speech they differ only by the melody.",
          "Norwegians even use the melody to tell where someone is from, since every dialect sings it differently.",
        ],
        audio: { file: "WIKITONGUES- Emily speaking Norwegian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Lithuanian", wojak: "t4_lit", flag: "lt", speakers: "~2.8M", scene: "baltic", loc: [54.7, 25.3, "Lithuania"],
        cards: [
          "Lithuanian has a pitch accent: a long stressed syllable is either rising or falling, and that can change the meaning.",
          "It kept many very old features, so linguists use it to work out how Proto-Indo-European sounded.",
        ],
        audio: { file: "WIKITONGUES- Erika speaking Lithuanian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Latvian", wojak: "t4_lav", flag: "lv", speakers: "~1.5M", scene: "baltic", loc: [56.95, 24.1, "Latvia"],
        cards: [
          "Standard Latvian has up to three syllable tones, called level, falling and broken.",
          "The tones are not written in normal spelling, so learners have to hear them.",
        ],
        audio: { file: "WIKITONGUES- Jānis speaking Latvian.webm", start: 0, voice: "m" },
      },
      {
        name: "Bosnian", wojak: "t4_bos", flag: "ba", speakers: "~2.5M", scene: "adriatic", loc: [43.86, 18.41, "Bosnia and Herzegovina"],
        cards: [
          "Like Serbian and Croatian, standard Bosnian has four word accents: short or long, rising or falling.",
          "The accent marks appear only in dictionaries and textbooks, never in normal writing.",
        ],
        audio: { file: "WIKITONGUES- Mirela speaking Bosnian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Punjabi", wojak: "t4_pan", flag: "in", speakers: "~150M", scene: "village", loc: [30.7, 76.7, "Powadh, Punjab, India"],
        cards: [
          "Punjabi is one of the few Indo-European languages with real tones that tell words apart.",
          "Its tones came from lost breathy sounds: horse is spelled 'ghoṛā' but said like 'kòṛā', with a falling tone.",
        ],
        audio: { file: "WIKITONGUES- Randeep speaking Powadhi Punjabi.webm", start: "auto", voice: "m" },
      },
      {
        name: "Dzongkha", wojak: "t4_dzo", flag: "bt", speakers: "~170,000", scene: "himalaya", loc: [27.47, 89.64, "Thimphu, Bhutan"],
        cards: [
          "Dzongkha is Bhutan’s national language, a cousin of Tibetan written in the same script.",
          "It has a high and a low tone, mostly set by the first consonant of the syllable, like Lhasa Tibetan.",
        ],
        audio: { file: "Kinley speaking Dzongkha.webm", start: "auto", voice: "m" },
      },
      {
        name: "Navajo", wojak: "t4_nav", flag: "us", speakers: "~170,000", scene: "mesa", loc: [36.15, -109.55, "Navajo Nation, Arizona"],
        cards: [
          "Navajo has high and low tones, and its spelling marks the high tone with an accent, as in 'Diné bizaad', the Navajo language.",
          "In World War II, Navajo Code Talkers used it for a code that was never broken.",
        ],
        audio: { file: "US Department of Labor - A message in Navajo about workers' compensation benefits (2023).opus", start: 7.5, voice: "f" },
      },
    ],
  },
  agglut: {
    title: "Agglutinative Languages be like…", // languages that glue endings onto one word; one word built piece by piece per language
    layout: "story",
    counterLabel: "speakers",
    accent: "#16a085",
    items: [
      {
        name: "Turkish", wojak: "cs_tur_f", flag: "tr", speakers: "~90M", scene: "istanbul", loc: [41.01, 28.98, "Istanbul, Türkiye"],
        cards: [
          "Turkish glues endings on one by one: 'ev-ler-im-de' is house + plural + my + in, so 'in my houses'.",
          "That’s how you get 'Çekoslovakyalılaştıramadıklarımızdanmışsınız': 'you are apparently one of those we couldn’t make Czechoslovakian'.",
        ],
        audio: { file: "WIKITONGUES- Ela speaking Turkish.webm", start: "auto", voice: "f" },
      },
      {
        name: "Hungarian", wojak: "cs_hun_f", flag: "hu", speakers: "~13M", scene: "prague", loc: [47.5, 19.04, "Budapest, Hungary"],
        cards: [
          "'Házaimban' is ház + a-i + m + ban: house + plural + my + in, so 'in my houses', all in one word.",
          "Its famous long word 'megszentségteleníthetetlenségeskedéseitekért' means 'for your continued behaviour as if you could not be desecrated'.",
        ],
        audio: { file: "WIKITONGUES- Orsolya speaking Hungarian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Finnish", wojak: "sl2_fin", flag: "fi", speakers: "~5.8M", scene: "dalarna", loc: [60.17, 24.94, "Helsinki, Finland"],
        cards: [
          "'Juoksentelisinkohan' is run + around + would + I + question + I wonder: 'I wonder if I should run around aimlessly'.",
          "Finnish nouns have 15 cases, so one noun can take well over a hundred different forms.",
        ],
        audio: { file: "WIKITONGUES- Jenni speaking Finnish.webm", start: "auto", voice: "f" },
      },
      {
        name: "Estonian", wojak: "sl2_est", flag: "ee", speakers: "~1.1M", scene: "baltic", loc: [59.44, 24.75, "Tallinn, Estonia"],
        cards: [
          "Finnish’s cousin has 14 cases: 'raamatu-te-ga' is book + plural + with, so 'with the books'.",
          "It also stacks whole words: 'sünnipäevanädalalõpupeopärastlõunaväsimatus' is the 'afternoon untiredness of a weekend birthday party'.",
        ],
        audio: { file: "WIKITONGUES- Liisi speaking Estonian.webm", start: "auto", voice: "f" },
      },
      {
        name: "Kazakh", wojak: "sl2_kaz", flag: "kz", speakers: "~13M", scene: "steppe", loc: [43.24, 76.95, "Almaty, Kazakhstan"],
        cards: [
          "Like Turkish, Kazakh adds one ending per meaning: 'üi-ler-imiz-de' is house + plural + our + in, so 'in our houses'.",
          "The endings change their vowels to match the word, so the same ending can look different on every word.",
        ],
        audio: { file: "WIKITONGUES- Yernur speaking Kazakh.webm", start: "auto", voice: "m" },
      },
      {
        name: "Japanese", wojak: "s_jpn_f", flag: "jp", speakers: "~123M", scene: "hongkong", loc: [35.68, 139.69, "Tokyo, Japan"],
        cards: [
          "Japanese verbs pile up endings: 'tabe-sase-rare-taku-nakatta' is eat + make + be + want + didn’t.",
          "Together that’s 'I didn’t want to be made to eat', in one verb, and it never changes for I, you or they.",
        ],
        audio: { file: "Spoken Wikinews - Japanese 001 170103 Hakone Ekiden.webm", start: "auto", voice: "f" },
      },
      {
        name: "Korean", wojak: "ag_kor_f", flag: "kr", speakers: "~81M", scene: "hongkong", loc: [37.57, 126.98, "Seoul, South Korea"],
        cards: [
          "'Ga-syeo-sseum-ni-kka' is go + respect + past + formal + question: a very polite 'did you go?'.",
          "Korean verbs carry the politeness level too, so the ending shows who you are talking to.",
        ],
        audio: { file: "WIKITONGUES- Hanbid speaking Korean.webm", start: "auto" },
      },
      {
        name: "Tamil", wojak: "cs_tam", flag: "in", speakers: "~80M", scene: "tropical", loc: [13.08, 80.27, "Chennai, India"],
        cards: [
          "'Vīṭu-kaḷ-il-iruntu' is house + plural + in + from, so 'from the houses', written as one word.",
          "Tamil has a written history of over 2,000 years and still uses the same building-block grammar.",
        ],
        audio: { file: "WIKITONGUES- Sai speaking Tamil.webm", start: "auto", voice: "m" },
      },
      {
        name: "Basque", wojak: "r_eus", flag: "es", speakers: "~750,000", scene: "hills", loc: [43.26, -2.93, "Basque Country"],
        cards: [
          "'Etxe-eta-tik' is house + plural + from, so 'from the houses'.",
          "One Basque verb can show the subject and two objects at once: 'dizkiot' means 'I have them to him'.",
        ],
        audio: { file: "WIKITONGUES- Jon speaking Basque.webm", start: "auto", voice: "m" },
      },
      {
        name: "Swahili", wojak: "sc_swh", flag: "tz", speakers: "~200M", scene: "savanna", loc: [-6.8, 39.28, "Dar es Salaam, Tanzania"],
        cards: [
          "Swahili glues at the front: 'ha-tu-ku-m-pend-a' is not + we + past + him + love, so 'we did not love him'.",
          "'Ni-ta-ku-penda' is I + will + you + love: a full sentence, 'I will love you', in one word.",
        ],
        audio: { file: "WIKITONGUES- Iddy speaking Swahili.webm", start: "auto", voice: "m" },
      },
      {
        name: "Quechua", wojak: "r_que", flag: "pe", speakers: "~8M", scene: "sierra", loc: [-13.53, -71.97, "Cusco, Peru"],
        cards: [
          "'Wasi-y-kuna-pi' is house + my + plural + in, so 'in my houses'.",
          "Quechua was the language of the Inca Empire, and endings even show if you saw something yourself or only heard it.",
        ],
        audio: { file: "WIKITONGUES- Casiano speaking Quechua.webm", start: "auto", voice: "m" },
      },
      {
        name: "Greenlandic", wojak: "r_kal", flag: "gl", speakers: "~57,000", scene: "greenland", loc: [64.18, -51.72, "Nuuk, Greenland"],
        cards: [
          "Greenlandic goes furthest: 'angerlar-niar-aluar-punga' is go home + plan + though + I: 'I was planning to go home, though'.",
          "Its dictionary’s longest word, 'inuussutissarsiorsinnaajunnaarnersiutilik', has 41 letters.",
        ],
        audio: { file: "WIKITONGUES- Mark speaking Greenlandic.webm", start: "auto", voice: "m" },
      },
    ],
  },
  ancient: {
    title: "Extinct Languages Simulated by AI (Part 1)",
    simVoices: "Arabic for Egyptian, Hebrew for Akkadian, Icelandic for Old Norse and Gothic, Italian for Latin, Greek for Ancient Greek, Turkish for Hittite, Dutch for Old English, Persian for Sumerian, German for Proto-Indo-European",
    simLimits: "Ancient Greek's musical pitch accent is not reproduced, and some details (Egyptian vowels, the laryngeal sounds of Proto-Indo-European) are educated guesses even among experts",
    simTexts: "Hávamál 76, Beowulf 1-2, Gothic Bible (Matthew 6:9), Caesar, Homer's Iliad 1.1, Hrozný's Hittite sentence, Code of Hammurabi law 1, the Egyptian royal formula ankh wedja seneb, the Sumerian King List, and Schleicher's fable in the version by Andrew Byrd",
    part: "",
    layout: "story",
    counterLabel: "spoken around",
    sim: true,
    items: [
      {
        name: "Old Norse", flag: null, speakers: "~1000 AD", scene: "faroe", loc: [62.0, 8.0, "Scandinavia & Iceland"],
        script: "Deyr fé, deyja frændr, deyr sjalfr it sama",
        char: { skin: "pale", hair: "short", hairColor: "auburn", beard: true, beardColor: "#7a3b1c", outfit: { type: "tunic", color: "#5b3a29", trim: "#c8a165" }, hat: { type: "beanie", color: "#4a4a4a", color2: "#4a4a4a" }, expression: "grin" },
        cards: [
          "The language of the Vikings. 'Cattle die, kinsmen die, you yourself will die the same' is from the Hávamál, poems written down in Iceland around 1270.",
          "Icelandic changed so little that Icelanders today can still read the old sagas.",
        ],
        audio: { sim: { model: "is_IS-steinn-medium", scale: 1.1, words: [["Deyr", "dœyr"], ["fé,", "feː,"], ["deyja", "ˈdœyjɑ"], ["frændr,", "ˈfrɛːndr,"], ["deyr", "dœyr"], ["sjalfr", "ˈsjɑlvr"], ["it", "it"], ["sama.", "ˈsɑmɑ."]] } },
      },
      {
        name: "Old English", flag: null, speakers: "~1000 AD", scene: "moorland", loc: [52.5, -1.5, "England"],
        script: "Hwæt! Wē Gār-Dena in ġēar-dagum, þēod-cyninga þrym ġefrūnon",
        char: { skin: "pale", hair: "short", hairColor: "brown", beard: true, beardColor: "brown", outfit: { type: "tunic", color: "#2f5d3a", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The first line of Beowulf: 'Listen! We have heard of the glory of the kings of the Spear-Danes in days of old.'",
          "This is the ancestor of English, yet today it has to be studied like a foreign language.",
        ],
        audio: { sim: { model: "nl_NL-ronnie-medium", scale: 1.1, words: [["Hwæt!", "ʍæt!"], ["Wē", "weː"], ["Gār-Dena", "ˈɡɑːrdenɑ"], ["in", "in"], ["ġēar-dagum,", "ˈjæːɑrdɑɣum,"], ["þēod-cyninga", "ˈθeːodkyniŋɡɑ"], ["þrym", "θrym"], ["ġefrūnon.", "jeˈfruːnon."]] } },
      },
      {
        name: "Gothic", flag: null, speakers: "~350 AD", scene: "steppe", loc: [44.5, 27.0, "Lower Danube"],
        script: "𐌰𐍄𐍄𐌰 𐌿𐌽𐍃𐌰𐍂 𐌸𐌿 𐌹𐌽 𐌷𐌹𐌼𐌹𐌽𐌰𐌼",
        scriptFont: "Noto Sans Gothic",
        char: { skin: "light", hair: "short", hairColor: "blonde", beard: true, beardColor: "#9a6b2f", outfit: { type: "coat", color: "#3a2f5b", inner: "#f4f1e8" }, expression: "grin" },
        cards: [
          "Around 350 AD bishop Wulfila invented the Gothic alphabet to translate the Bible. This is the Lord's Prayer: Our Father in heaven, holy be your name.",
          "The last known Gothic speakers lived in Crimea. A Flemish diplomat wrote down a list of their words in the 1560s.",
        ],
        audio: { sim: { model: "is_IS-bui-medium", scale: 1.1, words: [["Atta", "ˈatta"], ["unsar", "ˈunsar"], ["þu", "θuː"], ["in", "in"], ["himinam,", "ˈhiminam,"], ["weihnai", "ˈwiːhnɛː"], ["namo", "ˈnamoː"], ["þein.", "θiːn."]] } },
      },
      {
        name: "Classical Latin", flag: null, speakers: "~50 BC", scene: "tuscany", loc: [41.9, 12.5, "Rome"],
        script: "VENI · VIDI · VICI",
        char: F({ skin: "olive", hair: "bun", hairColor: "black", outfit: { type: "dress", color: "#f4f1e8", color2: "#7a1f1f", trim: "#c8a165" }, earrings: "#e9c46a", expression: "smile" }),
        cards: [
          "Romans said v like w and c always like k. So Caesar said 'weenee, weedee, weekee', and his own name sounded like 'Kaisar'.",
          "The second line is from Caesar's Gallic War: all Gaul is divided into three parts.",
        ],
        audio: { sim: { model: "it_IT-paola-medium", scale: 1.05, words: [["Vēnī,", "ˈweːniː,"], ["vīdī,", "ˈwiːdiː,"], ["vīcī.", "ˈwiːkiː."], ["Gallia", "ˈɡallia"], ["est", "ɛst"], ["omnis", "ˈɔmnɪs"], ["dīvīsa", "diːˈwiːsa"], ["in", "ɪn"], ["partēs", "ˈparteːs"], ["trēs.", "treːs."]] } },
      },
      {
        name: "Ancient Greek", flag: null, speakers: "~700 BC", scene: "adriatic", loc: [37.97, 23.72, "Greece"],
        script: "μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος",
        scriptFont: "Noto Serif",
        char: F({ skin: "olive", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#f4f1e8", color2: "#1f4e8c", trim: "#c8a165" }, expression: "neutral" }),
        cards: [
          "The first line of the Iliad by Homer: 'Sing, goddess, the rage of Achilles, son of Peleus.'",
          "Ancient Greek had a pitch accent: the little marks over the letters showed where the voice went up and down, almost like singing.",
        ],
        audio: { sim: { model: "el_GR-rapunzelina-medium", scale: 1.1, words: [["mênin", "ˈmɛːnin"], ["áeide", "aˈeːde"], ["theà", "tʰeˈa"], ["Pēlēïádeō", "pɛːlɛːiˈadeɔː"], ["Akhilêos.", "akʰiˈlɛːos."]] } },
      },
      {
        name: "Hittite", flag: null, speakers: "~1600 BC", scene: "steppe", loc: [40.02, 34.61, "Hattusa, Turkey"],
        script: "nu NINDA-an ezzateni, wātar-ma ekutteni", scriptLabel: "CUNEIFORM, IN LATIN LETTERS",
        char: { skin: "tan", hair: "long", hairColor: "black", beard: true, outfit: { type: "wrap", color: "#8c2b2b", color2: "#c8a165", trim: "#f2c94c" }, expression: "neutral" },
        cards: [
          "Hittite was the language of an empire in today's Turkey, written in cuneiform on clay tablets. This sentence means: now you will eat bread and drink water.",
          "In 1915 Bedřich Hrozný spotted 'wātar' (water) and 'ezza' (eat) here and realised Hittite was a distant relative of English.",
        ],
        audio: { sim: { model: "tr_TR-dfki-medium", scale: 1.1, words: [["nu", "nu"], ["NINDA-an", "ˈnindaan"], ["ezzateni,", "edzˈzateni,"], ["wātar-ma", "ˈwaːtarma"], ["ekutteni.", "eˈkutteni."]] } },
      },
      {
        name: "Akkadian", flag: null, speakers: "~1750 BC", scene: "arabia", loc: [32.54, 44.42, "Babylon, Iraq"],
        scriptLabel: "CUNEIFORM, IN LATIN LETTERS", script: "šumma awīlum awīlam ubbirma nērtam elīšu iddīma lā uktīnšu, mubbiršu iddâk",
        char: { skin: "tan", hair: "long", hairColor: "black", beard: true, outfit: { type: "wrap", color: "#1f3a5f", color2: "#c8a165", trim: "#f2c94c" }, hat: { type: "headband", color: "#c8a165", color2: "#1f3a5f" }, expression: "neutral" },
        cards: [
          "Akkadian was the language of Babylon. This is law number 1 of the Code of Hammurabi: whoever accuses a man of murder without proof shall be put to death.",
          "It is the oldest known Semitic language, a distant relative of Arabic and Hebrew.",
        ],
        audio: { sim: { model: "he_IL-saspeech-medium", scale: 1.0, words: [["šumma", "ˈʃumma"], ["awīlum", "aˈwiːlum"], ["awīlam", "aˈwiːlam"], ["ubbirma", "ubˈbirma"], ["nērtam", "ˈneːrtam"], ["elīšu", "eˈliːʃu"], ["iddīma", "idˈdiːma"], ["lā", "laː"], ["uktīnšu,", "ukˈtiːnʃu,"], ["mubbiršu", "mubˈbirʃu"], ["iddâk.", "idˈdaːk."]] } },
      },
      {
        name: "Ancient Egyptian", flag: null, speakers: "~2000 BC", scene: "arabia", loc: [25.7, 32.6, "Thebes, Egypt"],
        script: "𓋹𓍑𓋴",
        scriptFont: "Noto Sans Egyptian Hieroglyphs", scriptSize: 110,
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "wrap", color: "#f4f1e8", color2: "#c8a165", trim: "#1f6fb0" }, necklace: "#c8a165", expression: "neutral" },
        cards: [
          "'Life, prosperity, health!' Egyptians wrote these three signs after the name of the pharaoh.",
          "Hieroglyphs wrote no vowels. Scholars rebuild them from Coptic, the last stage of Egyptian, and from foreign spellings of Egyptian names.",
        ],
        audio: { sim: { model: "ar_JO-kareem-medium", scale: 1.15, words: [["ꜥnḫ", "ˈʕaːnax,"], ["wḏꜣ", "ˈwaːdʒaʔ,"], ["snb!", "ˈsaːnib!"]] } },
      },
      {
        name: "Sumerian", flag: null, speakers: "~2100 BC", scene: "arabia", loc: [31.32, 45.64, "Uruk, Iraq"],
        scriptLabel: "CUNEIFORM, IN LATIN LETTERS", script: "nam-lugal an-ta e₁₁-de₃-a-ba, nam-lugal eriduᵏⁱ-ga",
        char: { skin: "tan", hair: "bald", hairColor: "black", outfit: { type: "wrap", color: "#f4f1e8", color2: "#8a6a3b", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "Sumerian is one of the two oldest written languages, in cuneiform from about 3200 BC. This is the start of the Sumerian King List: when kingship came down from heaven, the kingship was in Eridu.",
          "It has no known relatives. Babylonian scribes kept copying it for centuries after people stopped speaking it, like Latin in Europe.",
        ],
        audio: { sim: { model: "fa_IR-amir-medium", scale: 1.15, words: [["nam-lugal", "namˈluɡal"], ["an-ta", "ˈanta"], ["e-de-a-ba,", "edeˈaba,"], ["nam-lugal", "namˈluɡal"], ["eridu-ga", "eriˈduɡa."]] } },
      },
      {
        name: "Proto-Indo-European", flag: null, speakers: "~4000 BC", scene: "steppe", loc: [48.0, 40.0, "Pontic steppe (one theory)"],
        script: "h₂áwis h₁éḱwōs-kʷe", scriptLabel: "NEVER WRITTEN · MODERN RECONSTRUCTION",
        char: { skin: "light", hair: "short", hairColor: "brown", beard: true, beardColor: "#3b2a16", outfit: { type: "wrap", color: "#6b4a2b", color2: "#3b2a16", trim: "#c8a165" }, expression: "smile" },
        cards: [
          "Never written down. Linguists rebuilt it by comparing its descendants: English, Hindi, Persian, Russian, Greek, Latin and hundreds more.",
          "This is 'The Sheep and the Horses', a short story linguists write in it: a sheep that had no wool saw horses.",
        ],
        audio: { sim: { model: "de_DE-thorsten-medium", scale: 1.1, words: [["h₂áwis", "ˈxawis"], ["h₁éḱwōs-kʷe.", "ˈʔekʷoːskʷe."], ["h₂áwis,", "ˈxawis,"], ["yésmin", "ˈjesmin"], ["h₂wl̥h₁néh₂", "xʷl̩ˈneːx"], ["ne", "ne"], ["h₁ést,", "ˈʔest,"], ["dédorḱe", "ˈdedorke"], ["h₁éḱwons.", "ˈʔekʷons."]] } },
      },
    ],
  },
  // ------------------------------------------------------------------ 9
  ancient2: {
    title: "Extinct Languages Simulated by AI (Part 2)",
    simVoices: "Mexican Spanish for Maya, Russian for Tocharian, Swahili for Meroitic, Welsh for Gaulish, Persian for Old Persian, Hebrew for Aramaic, Romanian for Etruscan, Mandarin for Old Chinese, Arabic for Phoenician, Greek for Mycenaean Greek",
    simLimits: "some details are educated guesses even among experts: the vowels of Phoenician and Old Chinese, and the sounds of Etruscan and Meroitic, two languages we can read aloud but still barely understand",
    simTexts: "the royal title of Pakal of Palenque, Tocharian B kinship words, the Meroitic words for king and queen, the Gaulish dedication from Vaison-la-Romaine, Darius's Behistun inscription, Daniel 5:25, the numbers on Etruscan dice, the first poem of the Shijing (Old Chinese after Baxter and Sagart), the Ahiram sarcophagus, and Linear B words from Pylos",
    part: "",
    layout: "story",
    counterLabel: "spoken around",
    sim: true,
    items: [
      {
        name: "Classical Maya", flag: null, speakers: "~700 AD", scene: "amazon", loc: [17.48, -92.05, "Palenque, Mexico"],
        script: "k'uhul baakal ajaw, K'inich Janaab Pakal", scriptLabel: "MAYA GLYPHS, IN LATIN LETTERS",
        char: { skin: "brown", hair: "long", hairColor: "black", hat: { type: "feathers", color: "#1f8a5b", color2: "#f2c94c" }, outfit: { type: "wrap", color: "#f4f1e8", color2: "#1f8a5b", trim: "#c0392b" }, necklace: "#1f8a5b", expression: "neutral" },
        cards: [
          "The royal title of Pakal the Great, who ruled the city of Palenque for 68 years: holy lord of Baakal, K'inich Janaab Pakal.",
          "Maya glyphs were only cracked in the late 1900s, after Yuri Knorozov showed in the 1950s that many signs stand for syllables. Mayan languages are still spoken by millions today.",
        ],
        audio: { sim: { model: "es_MX-ald-medium", scale: 1.1, words: [["k'uhul", "kuˈhul"], ["baakal", "baːˈkal"], ["ajaw,", "aˈxaw,"], ["K'inich", "kiˈnitʃ"], ["Janaab", "xaˈnaːb"], ["Pakal.", "paˈkal."]] } },
      },
      {
        name: "Tocharian", flag: null, speakers: "~600 AD", scene: "arabia", loc: [41.72, 82.94, "Kucha, western China"],
        script: "pācer · mācer · procer · kante", scriptLabel: "TOCHARIAN B, IN LATIN LETTERS",
        char: { skin: "light", hair: "long", hairColor: "auburn", outfit: { type: "coat", color: "#7a2e2e", inner: "#f2c94c" }, expression: "neutral" },
        cards: [
          "Found in 1,000-year-old manuscripts in the deserts of western China, yet it's Indo-European like English: pācer, mācer, procer mean father, mother, brother.",
          "Its word for hundred, kante, starts with k like Latin centum, not with s like its Indian and Persian neighbours, Sanskrit śata and Persian sad.",
        ],
        audio: { sim: { model: "ru_RU-denis-medium", scale: 1.15, words: [["pācer,", "ˈpaːtɕer,"], ["mācer,", "ˈmaːtɕer,"], ["procer,", "ˈprotɕer,"], ["kante.", "ˈkante."]] } },
      },
      {
        name: "Meroitic", flag: null, speakers: "~100 BC", scene: "savanna", loc: [16.94, 33.75, "Meroë, Sudan"],
        script: "qore · kdke", scriptLabel: "MEROITIC, IN LATIN LETTERS",
        char: F({ skin: "dark", hair: "short", hairColor: "black", hat: { type: "crown", color: "#d9b13b", color2: "#c0392b" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#d9b13b", trim: "#c0392b" }, necklace: "#d9b13b", earrings: "#d9b13b", expression: "neutral" }),
        cards: [
          "The language of the Kingdom of Kush in today's Sudan, land of more pyramids than Egypt. We can read its letters aloud, but we understand only a small part of it.",
          "Two words we do know: qore, king, and kdke, queen. Through Greek and the Bible, kdke became the name Candace.",
        ],
        audio: { sim: { model: "sw_CD-lanfrica-medium", scale: 1.15, words: [["qore,", "ˈkore,"], ["kdke.", "kanˈdake."]] } },
      },
      {
        name: "Gaulish", flag: null, speakers: "~50 BC", scene: "forest", loc: [44.24, 5.07, "Vaison-la-Romaine, France"],
        script: "ΣΕΓΟΜΑΡΟΣ ΟΥΙΛΛΟΝΕΟΣ ΤΟΟΥΤΙΟΥΣ ΝΑΜΑΥΣΑΤΙΣ ΕΙΩΡΟΥ ΒΗΛΗΣΑΜΙ ΣΟΣΙΝ ΝΕΜΗΤΟΝ", scriptLabel: "GAULISH, WRITTEN IN GREEK LETTERS",
        char: { skin: "pale", hair: "long", hairColor: "blonde", mustache: true, beardColor: "#9a6b2f", outfit: { type: "tunic", color: "#2e6b4f", trim: "#c0392b", pattern: "check", color2: "#1f4e3a" }, expression: "grin" },
        cards: [
          "Asterix's language! A Gaul named Segomaros, citizen of Nîmes, dedicated a sacred grove, a nemeton, to the goddess Belesama, writing Gaulish in Greek letters.",
          "Gaulish died out under Roman rule, but French kept around 150 of its words, like chêne (oak) and mouton (sheep).",
        ],
        audio: { sim: { model: "cy_GB-gwryw_gogleddol-medium", scale: 1.1, words: [["Segomaros", "seɡoˈmaros"], ["Uilloneos", "wilˈloneos"], ["toutius", "ˈtoutius"], ["Namausatis", "namauˈsatis"], ["eiōrū", "ˈejoːruː"], ["Bēlēsami", "beːleːˈsami"], ["sosin", "ˈsosin"], ["nemeton.", "ˈnemeton."]] } },
      },
      {
        name: "Old Persian", flag: null, speakers: "~520 BC", scene: "zagros", loc: [34.39, 47.44, "Behistun, Iran"],
        script: "𐎠𐎭𐎶𐏐𐎭𐎠𐎼𐎹𐎺𐎢𐏁𐏐𐎧𐏁𐎠𐎹𐎰𐎡𐎹", scriptFont: "Noto Sans Old Persian", scriptSize: 64,
        char: { skin: "olive", hair: "long", hairColor: "black", beard: true, hat: { type: "crown", color: "#d9b13b", color2: "#1f4e8c" }, outfit: { type: "coat", color: "#5b2a6b", inner: "#d9b13b" }, expression: "neutral" },
        cards: [
          "King Darius carved this on a cliff at Behistun: I am Darius, the great king, king of kings. The same text in three languages later helped scholars crack cuneiform.",
          "His word for king, xšāyaθiya, slowly turned into the Persian word shah.",
        ],
        audio: { sim: { model: "fa_IR-amir-medium", scale: 1.1, words: [["adam", "aˈdam"], ["Dārayavauš,", "daːraˈjavauʃ,"], ["xšāyaθiya", "xʃaːˈjaθija"], ["vazraka,", "vazˈraka,"], ["xšāyaθiya", "xʃaːˈjaθija"], ["xšāyaθiyānām.", "xʃaːjaθiˈjaːnaːm."]] } },
      },
      {
        name: "Ancient Aramaic", flag: null, speakers: "~500 BC", scene: "arabia", loc: [32.5, 44.4, "Babylon, Iraq"],
        script: "מנא מנא תקל ופרסין", scriptFont: "Noto Serif Hebrew", scriptSize: 60, scriptLabel: "ARAMAIC, IN THE SQUARE SCRIPT",
        char: { skin: "tan", hair: "short", hairColor: "black", beard: true, hat: { type: "turban", color: "#f4f1e8", color2: "#1f4e8c" }, outfit: { type: "wrap", color: "#8a6a3b", color2: "#f4f1e8", trim: "#1f4e8c" }, expression: "neutral" },
        cards: [
          "Mene, mene, tekel, upharsin: the writing on the wall in the Book of Daniel, in Aramaic. Counted, counted, weighed, divided.",
          "Aramaic was the shared language of the Persian Empire and the everyday language of Jesus. Small communities still speak modern forms of it.",
        ],
        audio: { sim: { model: "he_IL-saspeech-medium", scale: 1.15, words: [["mənē", "məˈneː"], ["mənē", "məˈneː"], ["təqēl", "təˈkeːl"], ["ūp̄arsīn.", "ufarˈsiːn."]] } },
      },
      {
        name: "Etruscan", flag: null, speakers: "~500 BC", scene: "tuscany", loc: [42.5, 11.8, "Etruria, Italy"],
        script: "θu · zal · ci · huθ · maχ · śa", scriptLabel: "THE NUMBERS ON ETRUSCAN DICE",
        char: F({ skin: "olive", hair: "braids", hairColor: "black", outfit: { type: "dress", color: "#b5452f", color2: "#f4f1e8", trim: "#1d1d1d" }, earrings: "#d9b13b", expression: "smile" }),
        cards: [
          "The language of Italy before Rome. We can read every letter, since the Romans took their alphabet from the Etruscans, but we barely understand it.",
          "Even the numbers one to six on Etruscan dice, θu, zal, ci, huθ, maχ, śa, are still argued over.",
        ],
        audio: { sim: { model: "ro_RO-mihai-medium", scale: 1.2, words: [["θu,", "tʰu,"], ["zal,", "tsal,"], ["ci,", "ki,"], ["huθ,", "hutʰ,"], ["maχ,", "makʰ,"], ["śa.", "ʃa."]] } },
      },
      {
        name: "Old Chinese", flag: null, speakers: "~800 BC", scene: "hills", loc: [34.6, 112.4, "Yellow River, China"],
        script: "關關雎鳩 在河之洲", scriptFont: "Noto Serif TC", scriptSize: 60,
        char: F({ skin: "light", hair: "bun", hairColor: "black", outfit: { type: "coat", color: "#9b1d1d", inner: "#f2c94c" }, expression: "smile" }),
        cards: [
          "The first poem in the Book of Songs, about 3,000 years old: guan guan cry the ospreys, on the island in the river.",
          "Characters don't show sound, so linguists rebuild it from ancient rhymes and old Chinese words in Vietnamese, Korean and Japanese. Many think it had no tones yet.",
        ],
        audio: { sim: { model: "zh_CN-huayan-medium", scale: 1.15, words: [["kʷˤra[n]", "kʷraːn"], ["kʷˤra[n]", "kʷraːn"], ["tsʰa", "tsʰa"], ["ku,", "ku,"], ["dzˤəʔ", "dzəʔ"], ["ɡˤaj", "ɡaj"], ["tə", "tə"], ["tu.", "tu."]] } },
      },
      {
        name: "Phoenician", flag: null, speakers: "~1000 BC", scene: "adriatic", loc: [34.12, 35.65, "Byblos, Lebanon"],
        script: "𐤀𐤓𐤍 𐤆 𐤐𐤏𐤋 𐤀𐤕𐤁𐤏𐤋 𐤁𐤍 𐤀𐤇𐤓𐤌 𐤌𐤋𐤊 𐤂𐤁𐤋", scriptFont: "Noto Sans Phoenician", scriptSize: 56,
        char: { skin: "olive", hair: "short", hairColor: "black", beard: true, outfit: { type: "tunic", color: "#6b1f5b", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "From King Ahiram's coffin in Byblos: this coffin Ittobaal, son of Ahiram, king of Byblos, made for his father.",
          "Phoenician sailors spread this 22-letter alphabet around the Mediterranean. It is the ancestor of the Greek, Latin, Hebrew and Arabic alphabets.",
        ],
        audio: { sim: { model: "ar_JO-kareem-medium", scale: 1.1, words: [["ʾrn", "ʔaˈroːn"], ["z", "zeː"], ["pʿl", "paˈʕal"], ["ʾtbʿl", "ʔittobaˈʕal"], ["bn", "bin"], ["ʾḥrm,", "ʔaħiːˈrom,"], ["mlk", "milk"], ["gbl.", "ˈɡubl."]] } },
      },
      {
        name: "Mycenaean Greek", flag: null, speakers: "~1400 BC", scene: "adriatic", loc: [37.03, 21.7, "Pylos, Greece"],
        script: "wa-na-ka · po-ti-ni-ja · ti-ri-po · di-pa", scriptLabel: "LINEAR B, IN LATIN LETTERS",
        char: F({ skin: "olive", hair: "long", hairColor: "black", outfit: { type: "dress", color: "#1f4e8c", color2: "#f4f1e8", trim: "#d9b13b", pattern: "stripes" }, expression: "neutral" }),
        cards: [
          "Written in Linear B on clay tablets around 1400 BC, the oldest Greek we have: wanax (king), potnia (lady), tripod, cup.",
          "In 1952 architect Michael Ventris cracked Linear B. A tablet that spelled ti-ri-po next to a drawing of a tripod soon proved him right.",
        ],
        audio: { sim: { model: "el_GR-rapunzelina-medium", scale: 1.15, words: [["wanaks,", "ˈwanaks,"], ["potnija,", "ˈpotnija,"], ["tripos,", "ˈtripos,"], ["dipas.", "ˈdipas."]] } },
      },
    ],
  },
  // ------------------------------------------------------------------ 10
  // One voice (Piper en_GB-alan) reads English through the centuries from reconstructed pronunciations.
  english: {
    title: "How English Sounded Through Time (AI Simulation)",
    part: "",
    layout: "story",
    counterLabel: "year",
    sim: true,
    simVoices: "one British English voice for every era, so only the language changes",
    simMethod: [
      "Nobody alive has heard English before the age of recordings, so the voice in this video is an AI simulation, not a recording. The method:",
      "1. Real texts: every line is a real text from its time, and the Lord's Prayer appears in several eras so you can compare the same words.",
      "2. Reconstructed pronunciation: linguists rebuild older English from spelling (Old and Middle English were written much closer to how they sounded), from rhymes and poetic meter, from spelling mistakes, from descriptions by early grammarians, and from how English is spoken in different places today.",
      "3. One AI voice for every era: an open-source Piper text-to-speech voice was fed the reconstructed sounds directly, written in the International Phonetic Alphabet (IPA), so it says exactly what the reconstruction says. Using the same voice throughout means only the language changes, not the speaker.",
      "Limits: the voice is a modern British speaker, so his accent comes through. Older stages are less certain: Old English vowels and Chaucer's final e are rebuilt from spelling, rhyme and meter, and the 1600s accent follows David Crystal's Original Pronunciation work. Think of it as a best guess built on real scholarship.",
    ],
    simLimits: "older stages are more uncertain: Old English vowels and Chaucer's final e are rebuilt from spelling, rhyme and meter, and the 1600s accent follows David Crystal's Original Pronunciation work",
    simTexts: "Cædmon's Hymn, the Lord's Prayer from the West Saxon Gospels, Chaucer's General Prologue, the Wycliffe Bible, Tyndale's New Testament, Hamlet, the King James Bible, the Declaration of Independence, and a modern translation of the Lord's Prayer",
    items: [
      {
        name: "Earliest English", flag: null, speakers: "~670 AD", scene: "moorland", loc: [54.49, -0.61, "Whitby, England"],
        script: "Nū sculon heriġean heofonrīċes weard, meotodes meahte ond his mōdġeþanc", scriptLabel: "OLD ENGLISH · CÆDMON'S HYMN",
        char: { skin: "pale", hair: "short", hairColor: "brown", outfit: { type: "wrap", color: "#6b4a2b", color2: "#3b2a16", trim: "#c8a165" }, expression: "smile" },
        cards: [
          "The oldest English poem we know. A cowherd named Cædmon is said to have sung it after a dream: now we must praise the guardian of heaven's kingdom.",
          "Old English had sounds we lost, like the throaty x in meahte (might), still heard in Scottish loch and German Nacht.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Nū", "nuː"], ["sculon", "ˈʃulon"], ["heriġean", "ˈherijən"], ["heofonrīċes", "ˈheovonriːtʃəs"], ["weard,", "wæɑrd,"], ["meotodes", "ˈmeotodəs"], ["meahte", "ˈmæɑxte"], ["ond", "ond"], ["his", "his"], ["mōdġeþanc.", "ˈmoːdjəθɑnk."]] } },
      },
      {
        name: "Old English", flag: null, speakers: "~1000 AD", scene: "village", loc: [51.06, -1.31, "Winchester, England"],
        script: "Fæder ūre þū þe eart on heofonum, sī þīn nama ġehālgod", scriptLabel: "THE LORD'S PRAYER · WEST SAXON GOSPELS",
        char: { skin: "pale", hair: "short", hairColor: "auburn", beard: true, beardColor: "#7a3b1c", outfit: { type: "tunic", color: "#2f5d3a", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The Lord's Prayer around 1000 AD. Word for word: father our, thou that art in heavens, be thy name hallowed.",
          "Nouns had case endings like German today, so word order was freer. Fæder (father) and nama (name) are still easy to spot.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Fæder", "ˈfæder"], ["ūre", "ˈuːre"], ["þū", "θuː"], ["þe", "θe"], ["eart", "æɑrt"], ["on", "on"], ["heofonum,", "ˈheovonum,"], ["sī", "siː"], ["þīn", "θiːn"], ["nama", "ˈnɑmɑ"], ["ġehālgod.", "jeˈhɑːlɣod."]] } },
      },
      {
        name: "Chaucer's English", flag: null, speakers: "~1390", scene: "village", loc: [51.28, 1.08, "Canterbury, England"],
        script: "Whan that Aprille with his shoures soote / The droghte of March hath perced to the roote", scriptLabel: "MIDDLE ENGLISH · THE CANTERBURY TALES",
        char: { skin: "pale", hair: "short", hairColor: "grey", beard: true, beardColor: "#8a8a8a", hat: { type: "beret", color: "#7a1f1f" }, outfit: { type: "coat", color: "#7a1f1f", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "The opening of Chaucer's Canterbury Tales: when April with its sweet showers has pierced the drought of March to the root.",
          "Letters we now ignore were spoken: the k in knight, the gh in night (like loch), and often the final e, as in soote.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Whan", "ʍan"], ["that", "θat"], ["Aprille", "ˈaːpril"], ["with", "wiθ"], ["his", "his"], ["shoures", "ˈʃuːrəs"], ["soote,", "ˈsoːtə,"], ["the", "θə"], ["droghte", "druxt"], ["of", "ɔf"], ["March", "martʃ"], ["hath", "haθ"], ["perced", "ˈpeːrsəd"], ["to", "toː"], ["the", "θə"], ["roote.", "ˈroːtə."]] } },
      },
      {
        name: "Middle English", flag: null, speakers: "~1390", scene: "moorland", loc: [52.48, -1.2, "Lutterworth, England"],
        script: "Oure fadir that art in heuenes, halewid be thi name", scriptLabel: "THE LORD'S PRAYER · WYCLIFFE BIBLE",
        char: { skin: "pale", hair: "bald", hairColor: "brown", beard: true, beardColor: "#5a3b22", outfit: { type: "wrap", color: "#3a3a3a", color2: "#1d1d1d", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The same prayer in the Wycliffe Bible, the first complete Bible in English. Suddenly it's almost readable!",
          "But the vowels were still old: name sounded like nah-muh and thi like thee. The big vowel changes hadn't happened yet.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Oure", "ˈuːrə"], ["fadir", "ˈfaːdir"], ["that", "θat"], ["art", "art"], ["in", "in"], ["heuenes,", "ˈhɛvənəs,"], ["halewid", "ˈhaːləwid"], ["be", "beː"], ["thi", "θiː"], ["name.", "ˈnaːmə."]] } },
      },
      {
        name: "Tyndale's English", flag: null, speakers: "1526", scene: "village", loc: [50.94, 6.96, "printed in Germany"],
        script: "O oure father which arte in heven, halowed be thy name", scriptLabel: "THE LORD'S PRAYER · TYNDALE'S NEW TESTAMENT",
        char: { skin: "pale", hair: "short", hairColor: "brown", beard: true, beardColor: "#4a3020", hat: { type: "flatcap", color: "#1d1d1d" }, outfit: { type: "coat", color: "#1d1d1d", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "William Tyndale translated the New Testament from Greek in 1526. It was printed in Germany and smuggled into England, and he was later executed for it.",
          "English was in the middle of the Great Vowel Shift: long vowels were moving, so name was heading from nah-muh towards naym.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["O", "oː"], ["oure", "uːr"], ["father", "ˈfaːðər"], ["which", "hwɪtʃ"], ["arte", "art"], ["in", "ɪn"], ["heven,", "ˈhɛvən,"], ["halowed", "ˈhaloːd"], ["be", "beː"], ["thy", "ðəi"], ["name.", "neːm."]] } },
      },
      {
        name: "Shakespeare's English", flag: null, speakers: "~1600", scene: "village", loc: [51.5, -0.1, "London, England"],
        script: "To be, or not to be, that is the question", scriptLabel: "HAMLET",
        char: { skin: "pale", hair: "bald", hairColor: "brown", mustache: true, beard: true, beardColor: "#5a3b22", earrings: "#d9b13b", outfit: { type: "coat", color: "#1d1d1d", inner: "#f4f1e8" }, expression: "smile" },
        cards: [
          "Hamlet, around 1600, in Original Pronunciation, the accent linguists like David Crystal have rebuilt for Shakespeare's plays.",
          "Every r was pronounced, and some of his rhymes only work in this accent, like love and prove.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["To", "tə"], ["be,", "biː,"], ["or", "ɔɹ"], ["not", "nɔt"], ["to", "tə"], ["be,", "biː,"], ["that", "ðat"], ["is", "ɪz"], ["the", "ðə"], ["question.", "ˈkwɛsjən."]] } },
      },
      {
        name: "King James English", flag: null, speakers: "1611", scene: "village", loc: [51.5, -0.1, "London, England"],
        script: "Our Father which art in heaven, Hallowed be thy name", scriptLabel: "THE LORD'S PRAYER · KING JAMES BIBLE",
        char: { skin: "pale", hair: "long", hairColor: "brown", mustache: true, beardColor: "#4a3020", hat: { type: "tophat", color: "#1d1d1d" }, outfit: { type: "coat", color: "#2b2b4a", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "The King James Bible of 1611, the version most English speakers still recognise today.",
          "Thou, thee and thy were already going out of everyday speech, but the Bible kept them, which is partly why they sound holy to us.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Our", "ɐʊɹ"], ["Father", "ˈfaːðəɹ"], ["which", "ʍɪtʃ"], ["art", "aɹt"], ["in", "ɪn"], ["heaven,", "ˈhɛvən,"], ["Hallowed", "ˈhaləd"], ["be", "biː"], ["thy", "ðəɪ"], ["name.", "neːm."]] } },
      },
      {
        name: "1776 American English", flag: null, speakers: "1776", scene: "forest", loc: [39.95, -75.15, "Philadelphia, USA"],
        script: "When in the Course of human events, it becomes necessary for one people to dissolve the political bands", scriptLabel: "DECLARATION OF INDEPENDENCE",
        char: { skin: "pale", hair: "short", hairColor: "grey", hat: { type: "tophat", color: "#1d1d1d" }, outfit: { type: "coat", color: "#1f3a5f", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "The Declaration of Independence, 1776. American and British English still sounded very close: most English people pronounced their r's too.",
          "Dropping the r after vowels spread in southern England after this time, a big reason Americans and Brits sound different today.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["When", "ʍɛn"], ["in", "ɪn"], ["the", "ðə"], ["Course", "koːɹs"], ["of", "əv"], ["human", "ˈhjuːmən"], ["events,", "ɪˈvɛnts,"], ["it", "ɪt"], ["becomes", "bɪˈkʌmz"], ["necessary", "ˈnɛsəsɛɹi"], ["for", "fɔɹ"], ["one", "wʌn"], ["people", "ˈpiːpəl"], ["to", "tə"], ["dissolve", "dɪˈzɑlv"], ["the", "ðə"], ["political", "pəˈlɪtɪkəl"], ["bands.", "bændz."]] } },
      },
      {
        name: "Modern English", flag: null, speakers: "today", scene: "hongkong", loc: null,
        script: "Our Father in heaven, hallowed be your name", scriptLabel: "THE LORD'S PRAYER · TODAY",
        char: { skin: "light", hair: "short", hairColor: "brown", outfit: { type: "tunic", color: "#2f6fb0", trim: "#f2c94c" }, glasses: true, expression: "grin" },
        cards: [
          "The same prayer today. In about 1,000 years, every word has changed its sound, and most changed their spelling too.",
          "English now has around 1.5 billion speakers, and most of them learned it as a second language.",
        ],
        audio: { sim: { model: "en_GB-alan-medium", scale: 1.05, words: [["Our", "ˈaʊə"], ["Father", "ˈfɑːðə"], ["in", "ɪn"], ["heaven,", "ˈhɛvən,"], ["hallowed", "ˈhæləʊd"], ["be", "biː"], ["your", "jɔː"], ["name.", "neɪm."]] } },
      },
    ],
  },
  // ------------------------------------------------------------------ 11
  ancient3: {
    title: "Extinct Languages Simulated by AI (Part 3)",
    part: "",
    layout: "story",
    counterLabel: "spoken around",
    sim: true,
    simVoices: "Latvian for Old Prussian, Catalan for Old Occitan, French for Old French, Spanish for Mozarabic, Italian for Early Japanese, Russian for Old Church Slavonic, German for Old High German, Welsh for Old Irish, Mandarin for Middle Chinese, Arabic for Coptic",
    simLimits: "some details are educated guesses even among experts: the exact vowels of Middle Chinese, the stress of Old Prussian, and how the Arabic-script Mozarabic verses were really pronounced",
    simTexts: "the Lord's Prayer from the 1561 Old Prussian Enchiridion, Bernart de Ventadorn's Can vei la lauzeta mover, the Song of Roland, a Mozarabic kharja, the Iroha poem, the Lord's Prayer in Old Church Slavonic, the Hildebrandslied, Pangur Bán, Li Bai's Quiet Night Thought (Middle Chinese after Baxter), and the Lord's Prayer in Bohairic Coptic",
    items: [
      {
        name: "Old Prussian", wojak: "p3_prussian", flag: null, speakers: "1561", scene: "baltic", loc: [54.7, 20.5, "Prussia (today Poland & Russia)"],
        script: "Tawe nūson kas tu essei en dangon", scriptLabel: "THE LORD'S PRAYER · 1561 CATECHISM",
        char: { skin: "pale", hair: "short", hairColor: "blonde", beard: true, beardColor: "#9a6b2f", outfit: { type: "coat", color: "#3a4a2a", inner: "#f4f1e8" }, hat: { type: "furhat", color: "#5b3a29" }, expression: "neutral" },
        cards: [
          "The Lord's Prayer from a Lutheran catechism of 1561, one of the very few texts in Old Prussian. Tawe, father, is related to Lithuanian tėvas.",
          "A Baltic language, cousin of Lithuanian and Latvian. It died out around 1700, but the name Prussia lived on for centuries.",
        ],
        audio: { sim: { model: "lv_LV-aivars-medium", scale: 1.1, words: [["Tawe", "ˈtaːwe"], ["nūson", "ˈnuːson"], ["kas", "kas"], ["tu", "tu"], ["essei", "ˈesej"], ["en", "en"], ["dangon,", "ˈdaŋɡon,"], ["swintints", "ˈswintints"], ["wirst", "wirst"], ["twais", "twajs"], ["emmens.", "ˈemmens."]] } },
      },
      {
        name: "Old Occitan", wojak: "p3_occitan", flag: null, speakers: "~1170", scene: "tuscany", loc: [44.0, 2.0, "Southern France"],
        script: "Can vei la lauzeta mover de joi sas alas contra·l rai", scriptLabel: "TROUBADOUR SONG · BERNART DE VENTADORN",
        char: F({ skin: "light", hair: "long", hairColor: "auburn", hat: { type: "flower", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#2e6b4f", color2: "#f2c94c", trim: "#c0392b" }, expression: "smile" }),
        cards: [
          "Troubadours sang love songs in Old Occitan across southern France. Bernart de Ventadorn: when I see the lark beat its wings for joy against the sun's rays.",
          "European love poetry as we know it started with them. Occitan is still spoken in southern France, but by far fewer people.",
        ],
        audio: { sim: { model: "ca_ES-upc_ona-medium", scale: 1.1, words: [["Can", "kan"], ["vei", "vej"], ["la", "la"], ["lauzeta", "lawˈzeta"], ["mover", "muˈver"], ["de", "de"], ["joi", "dʒɔj"], ["sas", "sas"], ["alas", "ˈalas"], ["contra·l", "ˈkontral"], ["rai.", "raj."]] } },
      },
      {
        name: "Old French", wojak: "p3_french", flag: null, speakers: "~1100", scene: "village", loc: [48.85, 2.35, "Northern France"],
        script: "Carles li reis, nostre emperere magnes, set anz tuz pleins ad estet en Espaigne", scriptLabel: "THE SONG OF ROLAND",
        char: { skin: "pale", hair: "short", hairColor: "brown", beard: true, beardColor: "#4a3020", hat: { type: "crown", color: "#d9b13b", color2: "#1f4e8c" }, outfit: { type: "coat", color: "#1f3a7a", inner: "#d9b13b" }, expression: "neutral" },
        cards: [
          "The Song of Roland, around 1100: Charles the king, our great emperor, has been in Spain for seven full years.",
          "French still sounded its final consonants: tuz was said like 'toots'. English borrowed thousands of words from this French after 1066.",
        ],
        audio: { sim: { model: "fr_FR-tom-medium", scale: 1.1, words: [["Carles", "ˈtʃarləs"], ["li", "li"], ["reis,", "rejs,"], ["nostre", "ˈnɔstrə"], ["emperere", "empəˈrɛrə"], ["magnes,", "ˈmaɲəs,"], ["set", "sɛt"], ["anz", "ants"], ["tuz", "tuts"], ["pleins", "plejns"], ["ad", "að"], ["estet", "esˈteθ"], ["en", "en"], ["Espaigne.", "esˈpaɲə."]] } },
      },
      {
        name: "Mozarabic", wojak: "p3_mozarabic", flag: null, speakers: "~1050", scene: "arabia", loc: [37.88, -4.78, "Al-Andalus, Spain"],
        script: "Garid boš, ay yermanellaš, kom kontenir a meu male", scriptLabel: "A KHARJA, WRITTEN IN ARABIC LETTERS",
        char: F({ skin: "olive", hair: "long", hairColor: "black", hat: { type: "headscarf", color: "#1f6f8b", color2: "#f2c94c" }, outfit: { type: "dress", color: "#1f6f8b", color2: "#f2c94c", trim: "#c0392b" }, earrings: "#d9b13b", expression: "neutral" }),
        cards: [
          "A Romance language spoken by Christians in Muslim Spain and written in Arabic letters. This verse ends a love poem: tell me, little sisters, how can I hold back my pain?",
          "These verses, called kharjas, are some of the oldest lines in any Spanish-like language.",
        ],
        audio: { sim: { model: "es_ES-davefx-medium", scale: 1.1, words: [["Garid", "ɡaˈrid"], ["boš,", "boʃ,"], ["ay", "aj"], ["yermanellaš,", "jermaˈneʎaʃ,"], ["kom", "kom"], ["kontenir", "konteˈnir"], ["a", "a"], ["meu", "mew"], ["male?", "ˈmale?"]] } },
      },
      {
        name: "Early Japanese", wojak: "p3_japanese", flag: null, speakers: "~1000 AD", scene: "hills", loc: [35.0, 135.77, "Kyoto, Japan"],
        script: "いろはにほへと ちりぬるを", scriptFont: "IPAPGothic", scriptSize: 54,
        char: F({ skin: "light", hair: "long", hairColor: "black", outfit: { type: "coat", color: "#9b1d4a", inner: "#f2c94c" }, expression: "neutral" }),
        cards: [
          "The Iroha, a poem from around 1000 AD that uses every kana sign exactly once: even the brightest blossoms scatter in the end.",
          "Back then h was said like a soft f, and even earlier like p. That is why the sign for pa is just ha with a little circle.",
        ],
        audio: { sim: { model: "it_IT-paola-medium", scale: 1.6, words: [["iro", "ˈiro"], ["fa", "ɸa"], ["nifofeto", "niɸoˈɸeto"], ["tirinuru", "tiriˈnuru"], ["wo.", "wo."]] } },
      },
      {
        name: "Old Church Slavonic", wojak: "p3_slavonic", flag: null, speakers: "~863", scene: "caucasus", loc: [41.1, 23.0, "Thessaloniki & Moravia"],
        script: "Отьче нашь, иже ѥси на небесехъ", scriptLabel: "THE LORD'S PRAYER",
        char: { skin: "light", hair: "bald", hairColor: "grey", beard: true, beardColor: "#8a8a8a", outfit: { type: "wrap", color: "#1d1d1d", color2: "#3a3a3a", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "Written down in the 860s by the brothers Cyril and Methodius, missionaries to the Slavs. Our Father, who art in heaven.",
          "Their followers created the Cyrillic alphabet, named after Cyril, now used for Russian, Ukrainian, Bulgarian, Serbian and more.",
        ],
        audio: { sim: { model: "ru_RU-denis-medium", scale: 1.1, words: [["Otĭče", "ˈotʲtʃe"], ["našĭ,", "naʃʲ,"], ["iže", "ˈiʒe"], ["jesi", "ˈjesi"], ["na", "na"], ["nebesechŭ.", "nebeˈsexu."]] } },
      },
      {
        name: "Old High German", wojak: "p3_german", flag: null, speakers: "~830", scene: "forest", loc: [50.55, 9.68, "Fulda, Germany"],
        script: "Ik gihorta ðat seggen, ðat sih urhettun ænon muotin", scriptLabel: "THE HILDEBRANDSLIED",
        char: { skin: "pale", hair: "long", hairColor: "brown", beard: true, beardColor: "#5a3b22", outfit: { type: "tunic", color: "#5b3a29", trim: "#9a9a9a" }, expression: "neutral" },
        cards: [
          "The Hildebrandslied, the oldest heroic poem in German: I heard it told that two warriors met in single combat.",
          "German was splitting from English through a sound shift: English water, that and pipe became German Wasser, das and Pfeife.",
        ],
        audio: { sim: { model: "de_DE-thorsten-medium", scale: 1.1, words: [["Ik", "ik"], ["gihorta", "ɡiˈhoːrta"], ["ðat", "θat"], ["seggen,", "ˈseɡɡen,"], ["ðat", "θat"], ["sih", "sih"], ["urhettun", "urˈhettun"], ["ænon", "ˈeːnon"], ["muotin.", "ˈmuotin."]] } },
      },
      {
        name: "Old Irish", wojak: "ancient3", flag: null, speakers: "~800", scene: "moorland", loc: [53.3, -7.5, "Ireland"],
        script: "Messe ocus Pangur Bán, cechtar nathar fria shaindán", scriptLabel: "PANGUR BÁN",
        char: { skin: "pale", hair: "short", hairColor: "auburn", outfit: { type: "wrap", color: "#6b4a2b", color2: "#3b2a16", trim: "#c8a165" }, expression: "smile" },
        cards: [
          "Pangur Bán, written by an Irish monk in the 800s about his cat: I and Pangur Bán, each of us two at his special task.",
          "Old Irish is the ancestor of Irish, Scottish Gaelic and Manx, and the Celtic language with the oldest large written literature.",
        ],
        audio: { sim: { model: "cy_GB-gwryw_gogleddol-medium", scale: 1.1, words: [["Messe", "ˈmʲesʲe"], ["ocus", "ˈoɡus"], ["Pangur", "ˈpaŋɡur"], ["Bán,", "baːn,"], ["cechtar", "ˈkʲeχtar"], ["nathar", "ˈnaθar"], ["fria", "ˈfʲrʲiə"], ["shaindán.", "ˈhanʲdaːn."]] } },
      },
      {
        name: "Middle Chinese", wojak: "p3_chinese", flag: null, speakers: "~750", scene: "hills", loc: [34.27, 108.95, "Chang'an, China"],
        script: "床前明月光 疑是地上霜", scriptFont: "Noto Serif TC", scriptSize: 60,
        char: F({ skin: "light", hair: "bun", hairColor: "black", outfit: { type: "coat", color: "#f4f1e8", inner: "#1f4e8c" }, expression: "smile" }),
        cards: [
          "Li Bai's Quiet Night Thought, about 750 AD, the poem every Chinese child learns: before my bed, bright moonlight, like frost upon the ground.",
          "Cantonese kept old sounds Mandarin lost, like the t at the end of 月 (moon): Cantonese jyut, Mandarin yuè.",
        ],
        audio: { sim: { model: "zh_CN-huayan-medium", scale: 1.7, words: [["dʐjaŋ", "dʐjaŋ"], ["dzen", "dzen"], ["mjæŋ", "mjæŋ"], ["ŋjwɔt", "ŋjwɔt"], ["kwaŋ,", "kwaŋ,"], ["ŋi", "ŋi"], ["dʑje", "dʑje"], ["di", "di"], ["dʑjaŋ", "dʑjaŋ"], ["ʂjaŋ.", "ʂjaŋ."]] } },
      },
      {
        name: "Coptic", wojak: "p3_coptic", flag: null, speakers: "~400 AD", scene: "arabia", loc: [30.05, 31.23, "Egypt"],
        script: "Ⲡⲉⲛⲓⲱⲧ ⲉⲧϧⲉⲛ ⲛⲓⲫⲏⲟⲩⲓ", scriptFont: "Noto Sans Coptic", scriptSize: 54,
        char: { skin: "brown", hair: "short", hairColor: "black", beard: true, outfit: { type: "wrap", color: "#f4f1e8", color2: "#8a6a3b", trim: "#1f4e8c" }, expression: "neutral" },
        cards: [
          "The last stage of the language of the pharaohs, written with Greek letters plus a few from Egyptian. The Lord's Prayer: our Father who art in heaven.",
          "It stopped being spoken day to day around the 1600s, but Egyptian Christians still use it in church, and it helped Champollion read hieroglyphs.",
        ],
        audio: { sim: { model: "ar_JO-kareem-medium", scale: 1.1, words: [["Peniōt", "peniˈoːt"], ["etḫen", "etˈxen"], ["niphēoui.", "nipʰeˈwi."]] } },
      },
    ],
  },
  // ------------------------------------------------------------------ 12
  ancient4: {
    title: "Extinct Languages Simulated by AI (Part 4)",
    part: "",
    layout: "story",
    counterLabel: "last heard",
    sim: true,
    simVoices: "Finnish for Livonian, Romanian for Dalmatian, Icelandic for Norn, English for Cornish and Massachusett, Welsh for Cumbric, Brazilian Portuguese for Old Tupi, German for Crimean Gothic, Spanish for Taíno",
    simLimits: "some details are educated guesses even among experts: Taíno and Crimean Gothic survive only as words written down by Europeans, Massachusett is known from 1600s spellings, and the Cumbric link to the sheep-counting numbers is a popular theory, not a certainty",
    simTexts: "the Livonian anthem, the Lord's Prayer in Dalmatian as recorded from Tuone Udaina, the Orkney Norn Lord's Prayer (about 1700), Dolly Pentreath's famous words, the Lord's Prayer in John Eliot's 1663 Massachusett Bible, the Lord's Prayer in Old Tupi by José de Anchieta, Busbecq's Crimean Gothic word list, Taíno words borrowed into English, and the northern English sheep-counting numbers",
    items: [
      {
        name: "Livonian", wojak: "p4_livonian", flag: null, speakers: "2013", scene: "baltic", loc: [57.6, 22.0, "Courland coast, Latvia"],
        script: "Min izāmō, min sindimō", scriptLabel: "THE LIVONIAN ANTHEM",
        char: F({ skin: "pale", hair: "braids", hairColor: "blonde", hat: { type: "headscarf", color: "#1f4e8c", color2: "#f4f1e8" }, outfit: { type: "dress", color: "#f4f1e8", color2: "#1f4e8c", trim: "#1f6f3f" }, expression: "neutral" }),
        cards: [
          "A Finnic language of Latvia's coast, cousin of Finnish and Estonian. Its last native speaker, Grizelda Kristiņa, died in 2013 aged 103.",
          "This line is from the Livonian anthem: my fatherland, my birthplace. A few hundred people are learning it again today.",
        ],
        audio: { sim: { model: "fi_FI-harri-medium", scale: 1.2, words: [["Min", "min"], ["izāmō,", "ˈizaːmoː,"], ["min", "min"], ["sindimō.", "ˈsindimoː."]] } },
      },
      {
        name: "Dalmatian", wojak: "p4_dalmatian", flag: null, speakers: "1898", scene: "adriatic", loc: [45.03, 14.57, "Krk, Croatia"],
        script: "Tuota nuester, che te sante intel cil, sait santificuot el naun tuo", scriptLabel: "THE LORD'S PRAYER",
        char: { skin: "olive", hair: "short", hairColor: "grey", mustache: true, beardColor: "#9a9a9a", outfit: { type: "coat", color: "#3a3a3a", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "A Romance language of Croatia's coast, somewhere between Latin and Italian. Our Father, who art in heaven, hallowed be thy name.",
          "Its last speaker, Tuone Udaina, died in 1898 in a road-building explosion. A linguist had written down his words just in time.",
        ],
        audio: { sim: { model: "ro_RO-mihai-medium", scale: 1.1, words: [["Tuota", "ˈtwɔta"], ["nuester,", "ˈnwɛster,"], ["che", "ke"], ["te", "te"], ["sante", "ˈsante"], ["intel", "ˈintel"], ["cil,", "tʃil,"], ["sait", "sajt"], ["santificuot", "santifiˈkwɔt"], ["el", "el"], ["naun", "nawn"], ["tuo.", "ˈtuo."]] } },
      },
      {
        name: "Norn", wojak: "p4_norn", flag: null, speakers: "~1800", scene: "faroe", loc: [60.3, -1.3, "Shetland & Orkney"],
        script: "Favor i ir i chimrie, Helleur ir i nam thite", scriptLabel: "THE LORD'S PRAYER · ORKNEY, ABOUT 1700",
        char: { skin: "pale", hair: "short", hairColor: "auburn", beard: true, beardColor: "#7a3b1c", outfit: { type: "tunic", color: "#3a4a6b", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The Norse language of Orkney and Shetland, left by the Vikings. Written down around 1700: Father ours who art in heaven, hallowed be thy name.",
          "It faded out by about 1850, but Shetland dialect still keeps hundreds of Norn words, like peerie, small.",
        ],
        audio: { sim: { model: "is_IS-bui-medium", scale: 1.1, words: [["Favor", "ˈfavor"], ["i", "i"], ["ir", "ir"], ["i", "i"], ["chimrie,", "ˈçimri,"], ["Helleur", "ˈhɛlør"], ["ir", "ir"], ["i", "i"], ["nam", "nam"], ["thite.", "ˈtite."]] } },
      },
      {
        name: "Cornish", wojak: "p4_cornish", flag: null, speakers: "1777", scene: "wales", loc: [50.1, -5.53, "Mousehole, Cornwall"],
        script: "Me ne vidn cewsel Sawznek!", scriptLabel: "DOLLY PENTREATH",
        char: F({ skin: "pale", hair: "bun", hairColor: "grey", hat: { type: "bonnet", color: "#f4f1e8" }, outfit: { type: "dress", color: "#3a3a3a", color2: "#f4f1e8", trim: "#7a1f1f" }, expression: "neutral" }),
        cards: [
          "Dolly Pentreath, often called the last native speaker of Cornish, died in 1777. Her famous words: I will not speak English!",
          "She probably wasn't truly the last, and Cornish has since been revived: a few thousand people speak it again.",
        ],
        audio: { sim: { model: "en_US-amy-medium", scale: 1.15, words: [["Me", "meː"], ["ne", "nə"], ["vidn", "vɪdn"], ["cewsel", "ˈkɛʊzəl"], ["Sawznek!", "ˈsawznek!"]] } },
      },
      {
        name: "Massachusett", wojak: "p4_massachusett", flag: null, speakers: "~1800", scene: "forest", loc: [42.3, -71.1, "Massachusetts, USA"],
        script: "Nooshun kesukqut, quttianatamunach koowesuonk", scriptLabel: "THE LORD'S PRAYER · ELIOT BIBLE, 1663",
        char: { skin: "brown", hair: "long", hairColor: "black", outfit: { type: "wrap", color: "#8a5a2b", color2: "#3b2a16", trim: "#c0392b" }, expression: "neutral" },
        cards: [
          "In 1663 the first Bible printed in the Americas was in Massachusett, an Algonquian language. Our Father in heaven, hallowed be thy name.",
          "It stopped being spoken in the 1800s, but the Wampanoag people reawakened it in the 1990s, and children speak it again.",
        ],
        audio: { sim: { model: "en_US-lessac-high", scale: 1.1, words: [["Nooshun", "ˈnuːʃən"], ["kesukqut,", "kəˈsəkʷət,"], ["quttianatamunach", "kʷətiˌanataˈmənatʃ"], ["koowesuonk.", "kuːˈwesuənk."]] } },
      },
      {
        name: "Old Tupi", wojak: "p4_tupi", flag: null, speakers: "~1700", scene: "amazon", loc: [-23.0, -45.0, "Coast of Brazil"],
        script: "Oré rub, ybakype tekoar, imoeté pyramo nde rera toikó", scriptLabel: "THE LORD'S PRAYER · ANCHIETA",
        char: { skin: "tan", hair: "long", hairColor: "black", hat: { type: "feathers", color: "#c0392b", color2: "#f2c94c" }, outfit: { type: "bare" }, necklace: "#f4f1e8", expression: "neutral" },
        cards: [
          "Old Tupi was spoken along the coast of Brazil. Jesuits wrote its grammar and this Lord's Prayer in the 1500s: our Father in heaven, hallowed be thy name.",
          "English got jaguar, piranha and tapioca from it, through Portuguese. A descendant, Nheengatu, is still spoken in the Amazon.",
        ],
        audio: { sim: { model: "pt_BR-faber-medium", scale: 1.1, words: [["Oré", "oˈɾe"], ["rub,", "ɾub,"], ["ybakype", "ɨβaˈkɨpe"], ["tekoar,", "tekoˈaɾ,"], ["imoeté", "imoeˈte"], ["pyramo", "pɨˈɾamo"], ["nde", "ne"], ["rera", "ˈɾeɾa"], ["toikó.", "tojˈko."]] } },
      },
      {
        name: "Crimean Gothic", wojak: "p4_crimean", flag: null, speakers: "~1560", scene: "caucasus", loc: [44.6, 34.0, "Crimea"],
        script: "broe · plut · schuuester · stul · hus · brunna", scriptLabel: "WRITTEN DOWN BY BUSBECQ",
        char: { skin: "light", hair: "long", hairColor: "blonde", beard: true, beardColor: "#9a6b2f", outfit: { type: "tunic", color: "#6b3a2a", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "In the 1560s the diplomat Ogier de Busbecq met two men from Crimea and wrote down about 80 words of their Germanic language.",
          "Bread, blood, sister, seat, house, spring: broe, plut, schuuester, stul, hus, brunna. Sound familiar?",
        ],
        audio: { sim: { model: "de_DE-thorsten-medium", scale: 1.15, words: [["broe,", "broː,"], ["plut,", "plut,"], ["schuuester,", "ˈʃwester,"], ["stul,", "stuːl,"], ["hus,", "huːs,"], ["brunna.", "ˈbruna."]] } },
      },
      {
        name: "Taíno", wojak: "p4_taino", flag: null, speakers: "~1550", scene: "hawaii", loc: [18.7, -70.2, "Hispaniola"],
        script: "hurakán · kanoa · hamaka · barbakoa · tabako", scriptLabel: "TAÍNO WORDS",
        char: { skin: "brown", hair: "long", hairColor: "black", outfit: { type: "bare" }, necklace: "#f2c94c", facepaint: "lines", paintColor: "#c0392b", expression: "neutral" },
        cards: [
          "Taíno was spoken across the Caribbean when Columbus arrived in 1492. Within a few generations it was gone.",
          "But you speak it every day: hurricane, canoe, hammock, barbecue and probably tobacco all come from Taíno.",
        ],
        audio: { sim: { model: "es_ES-davefx-medium", scale: 1.15, words: [["hurakán,", "uɾaˈkan,"], ["kanoa,", "kaˈnoa,"], ["hamaka,", "aˈmaka,"], ["barbakoa,", "baɾbaˈkoa,"], ["tabako.", "taˈbako."]] } },
      },
      {
        name: "Cumbric", wojak: "p4_cumbric", flag: null, speakers: "~1100", scene: "moorland", loc: [54.6, -3.0, "Cumbria, England"],
        script: "yan · tan · tethera · methera · pimp", scriptLabel: "SHEEP-COUNTING NUMBERS",
        char: { skin: "pale", hair: "short", hairColor: "brown", beard: true, beardColor: "#5a3b22", outfit: { type: "wrap", color: "#6b6b4a", color2: "#3b3b2a", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "A Celtic language of northern England and southern Scotland, close to Welsh. It died out around 1100.",
          "Shepherds there kept counting sheep with yan, tan, tethera, methera, pimp: one to five. Many think these are its last echo.",
        ],
        audio: { sim: { model: "cy_GB-gwryw_gogleddol-medium", scale: 1.15, words: [["yan,", "jan,"], ["tan,", "tan,"], ["tethera,", "ˈtɛθəra,"], ["methera,", "ˈmɛθəra,"], ["pimp.", "pɪmp."]] } },
      },
    ],
  },
  ancient5: {
    title: "Extinct Languages Simulated by AI (Part 5)",
    part: "",
    layout: "story",
    counterLabel: "dated to",
    sim: true,
    simVoices: "Spanish for Charrúa, American English for Beothuk, German for Polabian, Indonesian for Kenaboi, Icelandic for Old English, Dutch for Old Saxon, Persian for Avestan, Hindi for Vedic Sanskrit, Arabic for Ugaritic, Turkish for Sumerian",
    simLimits: "Beothuk, Charrúa and Kenaboi survive only as word lists written down by outsiders, with no full sentences, so even experts can only guess how they sounded; Polabian is read from its German-style spelling; Khitan and Xianbei, also requested, are left out because nobody can read Khitan aloud yet and almost nothing of Xianbei survives",
    simTexts: "Charrúa numbers recorded by Teodoro Vilardebó, Beothuk numbers from W. E. Cormack's list (from Shanawdithit), the Polabian Lord's Prayer as written down by Christian Hennig von Jessen, two Kenaboi words from the word lists published by Skeat and Blagden in 1906, the opening of King Alfred's preface to Pastoral Care, the opening of the Heliand, the Ashem Vohu prayer, the first verse of the Rigveda, a line from the Baal Cycle, and the opening of the Instructions of Shuruppak",
    items: [
      {
        name: "Charrúa", wojak: "p5_charrua", flag: null, speakers: "1800s", scene: "grassland", loc: [-32.5, -56.0, "Uruguay"],
        script: "yú · sam · detí · bétum · guaroj", scriptLabel: "ONE, TWO, THREE, FOUR … TEN",
        char: { skin: "brown", hair: "long", hairColor: "black", hat: { type: "headband", color: "#c0392b" }, outfit: { type: "wrap", color: "#8a5a2b", color2: "#3b2a16", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "You asked for it! The Charrúa people lived on the plains of Uruguay. Only a few word lists of their language were ever written down.",
          "One, two, three, four: yú, sam, detí, bétum. Ten is guaroj, from guar, hand. It died out in the 1800s, with scattered reports of speakers much later.",
        ],
        audio: { sim: { model: "es_ES-davefx-medium", scale: 1.15, words: [["yú,", "ˈʝu,"], ["sam,", "sam,"], ["detí,", "deˈti,"], ["bétum,", "ˈbetum,"], ["guaroj.", "ɡwaˈɾox."]] } },
      },
      {
        name: "Beothuk", wojak: "p5_beothuk", flag: null, speakers: "1829", scene: "forest", loc: [49.0, -56.0, "Newfoundland, Canada"],
        script: "yaseek · adzeich · shendeek · dabseek · ninezeek", scriptLabel: "ONE TO FIVE · CORMACK'S LIST",
        char: F({ skin: "tan", hair: "long", hairColor: "black", facepaint: "lines", paintColor: "#b5432a", outfit: { type: "wrap", color: "#b5432a", color2: "#7a2a1a", trim: "#f4f1e8" }, expression: "neutral" }),
        cards: [
          "The Beothuk of Newfoundland painted themselves with red ochre. Shanawdithit, the last known Beothuk, died in 1829.",
          "About 400 words were written down, but not one full sentence. One to five: yaseek, adzeich, shendeek, dabseek, ninezeek.",
        ],
        audio: { sim: { model: "en_US-amy-medium", scale: 1.15, words: [["yaseek,", "jəˈsiːk,"], ["adzeich,", "ˈadzeɪtʃ,"], ["shendeek,", "ʃɛnˈdiːk,"], ["dabseek,", "dabˈsiːk,"], ["ninezeek.", "ˈnɪnəziːk."]] } },
      },
      {
        name: "Polabian", wojak: "p5_polabian", flag: null, speakers: "~1700", scene: "village", loc: [52.97, 11.15, "Wendland, Germany"],
        script: "Nôße Wader, ta toy giß wa Nebisgáy, Sjungta woarda Tügí Geima", scriptLabel: "THE LORD'S PRAYER · HENNIG",
        char: { skin: "pale", hair: "short", hairColor: "brown", hat: { type: "flatcap", color: "#3a3a3a" }, outfit: { type: "coat", color: "#4a3a2a", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "A Slavic language spoken in northern Germany, cousin of Polish. Around 1700 a pastor wrote down its Lord's Prayer: our Father in heaven, holy be thy name.",
          "Its last native speaker, Emerentz Schultze, died in 1756. Only a few hundred words and a few short texts survive.",
        ],
        audio: { sim: { model: "de_DE-thorsten-medium", scale: 1.1, words: [["Nôße", "ˈnoːsə"], ["Wader,", "ˈvadɐ,"], ["ta", "ta"], ["toy", "tɔɪ"], ["giß", "jɪs"], ["wa", "va"], ["Nebisgáy,", "ˈneːbɪsjaɪ,"], ["Sjungta", "ˈsjʊŋta"], ["woarda", "ˈvoːarda"], ["Tügí", "ˈtyːji"], ["Geima.", "ˈjaɪma."]] } },
      },
      {
        name: "Kenaboi", wojak: "p5_kenaboi", flag: null, speakers: "1800s", scene: "andaman", loc: [2.6, 102.1, "Negeri Sembilan, Malaysia"],
        script: "mambu · par", scriptLabel: "WHITE · WATER",
        char: { skin: "brown", hair: "curly", hairColor: "black", outfit: { type: "wrap", color: "#2f6b3a", color2: "#1d4426", trim: "#f2c94c" }, expression: "neutral" },
        cards: [
          "A mystery language of the Malaysian jungle. All we have are about 250 words in three short lists, two of them collected by a British official in the 1800s.",
          "White was mambu and water was par. Nobody knows where these words came from, or what family the language belonged to.",
        ],
        audio: { sim: { model: "id_ID-news_tts-medium", scale: 1.2, words: [["mambu,", "ˈmambu,"], ["par.", "par."]] } },
      },
      {
        name: "Old English", wojak: "p5_oldenglish", flag: null, speakers: "~890", scene: "moorland", loc: [51.06, -1.31, "Winchester, England"],
        script: "Ælfred kyning hāteð grētan Wǣrferð biscep his wordum luflīce ond frēondlīce", scriptLabel: "KING ALFRED'S LETTER",
        char: { skin: "pale", hair: "long", hairColor: "auburn", mustache: true, beardColor: "#7a3b1c", hat: { type: "crown", color: "#d9b13b", color2: "#7a1f1f" }, outfit: { type: "tunic", color: "#7a1f1f", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "King Alfred the Great opens a letter to his bishops: King Alfred sends greetings to Bishop Wærferth, with loving and friendly words.",
          "In the same letter he complains that hardly anyone in England can still read Latin, so he has books translated into English.",
        ],
        audio: { sim: { model: "is_IS-steinn-medium", scale: 1.1, words: [["Ælfred", "ˈælfred"], ["kyning", "ˈkyniŋɡ"], ["hāteð", "ˈhaːteθ"], ["grētan", "ˈɡreːtan"], ["Wǣrferð", "ˈwæːrferθ"], ["biscep", "ˈbiʃop"], ["his", "his"], ["wordum", "ˈwordum"], ["luflīce", "ˈluvliːtʃe"], ["ond", "ond"], ["frēondlīce.", "ˈfreːondliːtʃe."]] } },
      },
      {
        name: "Old Saxon", wojak: "p5_oldsaxon", flag: null, speakers: "~830", scene: "hills", loc: [52.0, 8.5, "Saxony, Germany"],
        script: "Manega uuârun, thea sia iro môd gespuon, that sia bigunnun uuord godes", scriptLabel: "THE HELIAND",
        char: { skin: "light", hair: "long", hairColor: "blonde", mustache: true, beardColor: "#9a6b2f", outfit: { type: "tunic", color: "#2f5a35", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The Heliand is a 6,000-line poem telling the life of Jesus as if he were a Saxon warlord. There were many whose minds urged them to begin telling the word of God.",
          "Old Saxon is the ancestor of Low German, still spoken in northern Germany, but this form of it has been gone for nearly a thousand years.",
        ],
        audio: { sim: { model: "nl_NL-ronnie-medium", scale: 1.1, words: [["Manega", "ˈmaneɣa"], ["uuârun,", "ˈwaːrun,"], ["thea", "θea"], ["sia", "sia"], ["iro", "iro"], ["môd", "moːd"], ["gespuon,", "ɣeˈspuon,"], ["that", "θat"], ["sia", "sia"], ["bigunnun", "biˈɣunnun"], ["uuord", "word"], ["godes.", "ˈɣodes."]] } },
      },
      {
        name: "Avestan", wojak: "p5_avestan", flag: null, speakers: "~1000 BC", scene: "zagros", loc: [36.0, 62.0, "Greater Iran"],
        script: "ašəm vohū vahištəm astī, uštā astī, uštā ahmāi, hyat ašāi vahištāi ašəm", scriptLabel: "THE ASHEM VOHU PRAYER",
        char: { skin: "olive", hair: "long", hairColor: "black", beard: true, beardColor: "#2a2a2a", hat: { type: "turban", color: "#f4f1e8", color2: "#e8e2d0" }, outfit: { type: "robe", color: "#f4f1e8", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The language of the Zoroastrian scriptures, passed down by memory for centuries before it was written. Truth is the best good. It is happiness.",
          "Nobody has spoken it for well over two thousand years, but Zoroastrian priests in Iran and India still recite this prayer every day.",
        ],
        audio: { sim: { model: "fa_IR-amir-medium", scale: 1.1, words: [["ašəm", "ˈaʃəm"], ["vohū", "voˈhuː"], ["vahištəm", "vaˈhiʃtəm"], ["astī,", "ˈastiː,"], ["uštā", "ˈuʃtaː"], ["astī,", "ˈastiː,"], ["uštā", "ˈuʃtaː"], ["ahmāi,", "ahˈmaːi,"], ["hyat", "hjat"], ["ašāi", "aˈʃaːi"], ["vahištāi", "vaˈhiʃtaːi"], ["ašəm.", "ˈaʃəm."]] } },
      },
      {
        name: "Vedic Sanskrit", wojak: "p5_vedic", flag: null, speakers: "~1200 BC", scene: "himalaya", loc: [31.0, 75.0, "Punjab"],
        script: "अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम्", scriptFont: "Noto Serif Devanagari", scriptSize: 54, scriptLabel: "THE RIGVEDA, VERSE ONE",
        char: { skin: "brown", hair: "bun", hairColor: "black", beard: true, beardColor: "#2a2a2a", outfit: { type: "wrap", color: "#e8892b", color2: "#f4f1e8", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "The first line of the Rigveda, more than 3,000 years old: I praise Agni, the household priest, the god of the sacrifice.",
          "Its 10,000 verses were passed down by memory, sound by sound. It is older than Classical Sanskrit, which grew out of it.",
        ],
        audio: { sim: { model: "hi_IN-rohan-medium", scale: 1.15, words: [["agnim", "ˈaɡnim"], ["īḷe", "ˈiːɭeː"], ["purohitaṃ", "puroːˈhitam"], ["yajñasya", "jadʒˈɲasja"], ["devam", "ˈdeːvam"], ["ṛtvijam.", "ˈritvidʒam."]] } },
      },
      {
        name: "Ugaritic", wojak: "p5_ugaritic", flag: null, speakers: "~1300 BC", scene: "arabia", loc: [35.6, 35.78, "Ugarit, Syria"],
        script: "𐎚𐎈𐎎𐎟𐎀𐎍𐎛𐎊𐎐𐎟𐎁𐎓𐎍", scriptFont: "Noto Sans Ugaritic", scriptSize: 64, scriptLabel: "THE BAAL CYCLE",
        char: { skin: "tan", hair: "long", hairColor: "black", beard: true, beardColor: "#1d1d1d", hat: { type: "headband", color: "#7a1f1f" }, outfit: { type: "robe", color: "#1f4e8c", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "The port city of Ugarit wrote with an alphabet of just 30 letters, pressed into clay. Its myths tell of the storm god Baal.",
          "Message of mightiest Baal, word of the mightiest of heroes. The city was destroyed around 1185 BC, and its tablets were found in 1928.",
        ],
        audio: { sim: { model: "ar_JO-kareem-medium", scale: 1.15, words: [["taḥmu", "ˈtaħmu"], ["ʾalʾiyāni", "ʔalʔiˈjaːni"], ["baʿli,", "ˈbaʕli,"], ["hawatu", "ˈhawatu"], ["ʾaliyi", "ʔaˈlijji"], ["qarradīma.", "qarraˈdiːma."]] } },
      },
      {
        name: "Sumerian", wojak: "p5_sumerian", flag: null, speakers: "~2500 BC", scene: "arabia", loc: [31.78, 45.5, "Shuruppak, Iraq"],
        script: "ud re-a ud sud-ra re-a, gi re-a gi bad-ra re-a, mu re-a mu sud-ra re-a", scriptLabel: "INSTRUCTIONS OF SHURUPPAK",
        char: { skin: "tan", hair: "bald", hairColor: "black", beard: true, beardColor: "#1d1d1d", outfit: { type: "wrap", color: "#f4f1e8", color2: "#8a6a3b", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "One of the oldest pieces of literature in the world: a father giving advice to his son. In those days, in those far-off days.",
          "In those nights, in those distant nights, in those years, in those far-off years. Sumerian was written for 3,000 years but has no known relatives at all.",
        ],
        audio: { sim: { model: "tr_TR-dfki-medium", scale: 1.15, words: [["ud", "ud"], ["re-a", "ˈrea"], ["ud", "ud"], ["sud-ra", "ˈsudra"], ["re-a,", "ˈrea,"], ["gi", "ɡi"], ["re-a", "ˈrea"], ["gi", "ɡi"], ["bad-ra", "ˈbadra"], ["re-a,", "ˈrea,"], ["mu", "mu"], ["re-a", "ˈrea"], ["mu", "mu"], ["sud-ra", "ˈsudra"], ["re-a.", "ˈrea."]] } },
      },
    ],
  },
  ancient6: {
    title: "Extinct Languages Simulated by AI (Part 6)",
    part: "",
    layout: "story",
    counterLabel: "written around",
    sim: true,
    simVoices: "Mexican Spanish for Classical Nahuatl, Indonesian for Old Javanese, European Portuguese for Galician-Portuguese, Kazakh for Middle Mongolian, German for Middle High German, Spanish for Old Spanish, Hungarian for Old Hungarian, Ukrainian for Old East Slavic, Georgian for Classical Armenian, Hindi for Pali",
    simLimits: "these are older forms of languages that are still alive today in a changed form, so nobody speaks them like this anymore; details such as the vowels of Middle Mongolian and the old Slavic short vowels are educated guesses",
    simTexts: "the opening of the Nican Mopohua (1649), the motto line from Mpu Tantular's Sutasoma, Martin Codax's Ondas do mar de Vigo, the opening of the Secret History of the Mongols, the opening of the Nibelungenlied, a line from the Cantar de mio Cid, the Funeral Sermon and Prayer, the opening of the Primary Chronicle, the first sentence written in the Armenian alphabet (Proverbs 1:2), and the first verse of the Dhammapada",
    items: [
      {
        name: "Classical Nahuatl", wojak: "p6_nahuatl", flag: null, speakers: "1649", scene: "sierra", loc: [19.43, -99.13, "Mexico City"],
        script: "Nican mopohua, motecpana, in quenin yancuican huey tlamahuiçoltica monexiti", scriptLabel: "NICAN MOPOHUA, 1649",
        char: { skin: "brown", hair: "long", hairColor: "black", hat: { type: "feathers", color: "#1f8a5a", color2: "#d9b13b" }, outfit: { type: "wrap", color: "#f4f1e8", color2: "#c0392b", trim: "#1f8a5a" }, expression: "neutral" },
        cards: [
          "The language of the Aztec capital. After the Spanish conquest it was written in Latin letters, and thousands of documents survive. Here it is told and set in order how, by a great miracle, she appeared.",
          "About 1.7 million people speak Nahuatl today. English got chocolate, tomato and avocado from it.",
        ],
        audio: { sim: { model: "es_MX-ald-medium", scale: 1.1, words: [["Nican", "ˈnikan"], ["mopohua,", "moˈpowa,"], ["motecpana,", "moˈtekpana,"], ["in", "in"], ["quenin", "ˈkenin"], ["yancuican", "jaŋˈkwikan"], ["huey", "wej"], ["tlamahuiçoltica", "tlamawisolˈtika"], ["monexiti.", "moˈneʃiti."]] } },
      },
      {
        name: "Old Javanese", wojak: "p6_javanese", flag: null, speakers: "~1365", scene: "bougainville", loc: [-7.55, 112.38, "Majapahit, Java"],
        script: "Bhinnêka tunggal ika, tan hana dharma mangrwa", scriptLabel: "SUTASOMA · MPU TANTULAR",
        char: { skin: "tan", hair: "bun", hairColor: "black", mustache: true, beardColor: "#1d1d1d", hat: { type: "headband", color: "#d9b13b" }, outfit: { type: "wrap", color: "#7a1f1f", color2: "#3b1a1a", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "The literary language of the Majapahit empire, full of Sanskrit words. Written by the poet Mpu Tantular: different, yet one. There is no duality in truth.",
          "Those first words, Bhinneka Tunggal Ika, are the national motto of Indonesia, printed on its coat of arms.",
        ],
        audio: { sim: { model: "id_ID-news_tts-medium", scale: 1.15, words: [["Bhinnêka", "binˈneka"], ["tunggal", "ˈtuŋɡal"], ["ika,", "ˈika,"], ["tan", "tan"], ["hana", "ˈhana"], ["dharma", "ˈdarma"], ["mangrwa.", "ˈmaŋrwa."]] } },
      },
      {
        name: "Galician-Portuguese", wojak: "p6_galician", flag: null, speakers: "~1250", scene: "adriatic", loc: [42.24, -8.72, "Vigo, Galicia"],
        script: "Ondas do mar de Vigo, se vistes meu amigo! E ai Deus, se verrá cedo!", scriptLabel: "MARTIN CODAX",
        char: F({ skin: "light", hair: "long", hairColor: "brown", outfit: { type: "dress", color: "#1f4e8c", color2: "#f4f1e8", trim: "#d9b13b" }, expression: "neutral" }),
        cards: [
          "The language of medieval love songs, sung even at the court of Castile. Waves of the sea of Vigo, have you seen my love? Oh God, will he come soon?",
          "It later split into two languages that are still alive: Galician and Portuguese.",
        ],
        audio: { sim: { model: "pt_PT-tugão-medium", scale: 1.1, words: [["Ondas", "ˈondas"], ["do", "du"], ["mar", "maɾ"], ["de", "de"], ["Vigo,", "ˈviɡo,"], ["se", "se"], ["vistes", "ˈvistes"], ["meu", "mew"], ["amigo!", "aˈmiɡo!"], ["E", "e"], ["ai", "aj"], ["Deus,", "dews,"], ["se", "se"], ["verrá", "veˈra"], ["cedo!", "ˈtsedo!"]] } },
      },
      {
        name: "Middle Mongolian", wojak: "p6_mongolian", flag: null, speakers: "~1240", scene: "steppe", loc: [47.2, 102.8, "Karakorum, Mongolia"],
        script: "Činggis qahan-u huǰa'ur de'ere tenggeri-eče ǰaya'atu töreksen Börte Čino aǰu'u", scriptLabel: "THE SECRET HISTORY OF THE MONGOLS",
        char: { skin: "light", hair: "braids", hairColor: "black", mustache: true, beardColor: "#1d1d1d", hat: { type: "furhat", color: "#7a1f1f", color2: "#8a6a3b" }, outfit: { type: "coat", color: "#1f4e8c", inner: "#d9b13b" }, expression: "neutral" },
        cards: [
          "The Secret History of the Mongols tells the life of Genghis Khan. The origin of Genghis Khan: there was a blue-grey wolf, born with his destiny from Heaven above.",
          "The Mongol original was lost. It survives only because someone spelled every word out in Chinese characters.",
        ],
        audio: { sim: { model: "kk_KZ-issai-high", scale: 1.15, words: [["Činggis", "ˈtʃiŋɡis"], ["qahan-u", "qaˈhanu"], ["huǰa'ur", "huˈdʒaur"], ["de'ere", "deˈere"], ["tenggeri-eče", "teŋɡeriˈetʃe"], ["ǰaya'atu", "dʒaˈjaːtu"], ["töreksen", "ˈtøreksen"], ["Börte", "ˈbørte"], ["Čino", "ˈtʃino"], ["aǰu'u.", "aˈdʒuː."]] } },
      },
      {
        name: "Middle High German", wojak: "p6_mhg", flag: null, speakers: "~1200", scene: "alps", loc: [48.2, 16.37, "Austria"],
        script: "Uns ist in alten mæren wunders vil geseit von helden lobebæren, von grôzer arebeit", scriptLabel: "THE NIBELUNGENLIED",
        char: { skin: "pale", hair: "long", hairColor: "blonde", outfit: { type: "tunic", color: "#3a4a6b", trim: "#c8a165" }, expression: "neutral" },
        cards: [
          "The Nibelungenlied, a tale of dragon-slaying Siegfried and bloody revenge. In old tales we are told many wonders, of praiseworthy heroes, of great hardship.",
          "Nobody speaks German like this anymore. Over the centuries it turned into modern German.",
        ],
        audio: { sim: { model: "de_DE-thorsten-medium", scale: 1.1, words: [["Uns", "uns"], ["ist", "ɪst"], ["in", "ɪn"], ["alten", "ˈaltən"], ["mæren", "ˈmɛːrən"], ["wunders", "ˈvʊndərs"], ["vil", "fɪl"], ["geseit", "ɡəˈseɪt"], ["von", "fɔn"], ["helden", "ˈhɛldən"], ["lobebæren,", "ˈloːbəbɛːrən,"], ["von", "fɔn"], ["grôzer", "ˈɡroːsər"], ["arebeit.", "ˈarəbeɪt."]] } },
      },
      {
        name: "Old Spanish", wojak: "p6_oldspanish", flag: null, speakers: "~1200", scene: "tuscany", loc: [41.65, -3.69, "Burgos, Spain"],
        script: "De los sos oios tan fuertemientre llorando, tornava la cabeça e estávalos catando", scriptLabel: "CANTAR DE MIO CID",
        char: { skin: "olive", hair: "short", hairColor: "black", mustache: true, beardColor: "#1d1d1d", outfit: { type: "tunic", color: "#8a8a8a", trim: "#7a1f1f" }, expression: "neutral" },
        cards: [
          "The Song of my Cid, the oldest surviving epic in Spanish. Weeping so hard from his eyes, he turned his head and stood looking at them.",
          "Back then the c with a tail was said ts, and j was said like the s in pleasure. Those sounds are gone from modern Spanish.",
        ],
        audio: { sim: { model: "es_ES-davefx-medium", scale: 1.1, words: [["De", "de"], ["los", "los"], ["sos", "sos"], ["oios", "ˈoʒos"], ["tan", "tan"], ["fuertemientre", "fweɾteˈmjentɾe"], ["llorando,", "ʎoˈɾando,"], ["tornava", "toɾˈnaβa"], ["la", "la"], ["cabeça", "kaˈbetsa"], ["e", "e"], ["estávalos", "esˈtaβalos"], ["catando.", "kaˈtando."]] } },
      },
      {
        name: "Old Hungarian", wojak: "p6_hungarian", flag: null, speakers: "~1192", scene: "grassland", loc: [47.5, 19.0, "Hungary"],
        script: "Latiatuc feleym zumtuchel, mic vogmuc. Isa, pur es chomuv uogmuc.", scriptLabel: "THE FUNERAL SERMON",
        char: { skin: "light", hair: "bald", hairColor: "brown", outfit: { type: "robe", color: "#1d1d1d", trim: "#8a8a8a" }, expression: "neutral" },
        cards: [
          "The oldest surviving text in Hungarian, a sermon read at a funeral. Do you see with your own eyes, my brothers, what we are? Behold, we are dust and ashes.",
          "Hungarian is still alive, but every Hungarian student has to study this text, because nobody speaks like this anymore.",
        ],
        audio: { sim: { model: "hu_HU-imre-medium", scale: 1.1, words: [["Latiatuc", "ˈlaːcaːtuk"], ["feleym", "ˈfɛlɛim"], ["zumtuchel,", "ˈsymtykhɛl,"], ["mic", "mik"], ["vogmuc.", "ˈvoɟmuk."], ["Isa,", "ˈiʃa,"], ["pur", "pur"], ["es", "ɛʃ"], ["chomuv", "ˈxomuv"], ["uogmuc.", "ˈvoɟmuk."]] } },
      },
      {
        name: "Old East Slavic", wojak: "p6_eastslavic", flag: null, speakers: "~1113", scene: "village", loc: [50.45, 30.52, "Kyiv"],
        script: "Се повѣсти времяньныхъ лѣтъ, откуду есть пошла руская земля", scriptLabel: "THE PRIMARY CHRONICLE",
        char: { skin: "pale", hair: "long", hairColor: "grey", beard: true, beardColor: "#9a9a9a", outfit: { type: "robe", color: "#1d1d1d", trim: "#d9b13b" }, expression: "neutral" },
        cards: [
          "Written by monks in Kyiv about 900 years ago. These are the tales of bygone years: where the land of the Rus came from.",
          "It is the common ancestor of Ukrainian, Russian and Belarusian, which all grew apart from it.",
        ],
        audio: { sim: { model: "uk_UA-oleksa-high", scale: 1.1, words: [["Се", "se"], ["повѣсти", "poˈvʲesti"], ["времяньныхъ", "vreˈmʲanʲnɪxə"], ["лѣтъ,", "ˈlʲetə,"], ["откуду", "ˈotkudu"], ["есть", "ˈjestʲ"], ["пошла", "poʃˈla"], ["руская", "ˈruskaja"], ["земля.", "zemˈlʲa."]] } },
      },
      {
        name: "Classical Armenian", wojak: "p6_armenian", flag: null, speakers: "405", scene: "caucasus", loc: [40.16, 44.29, "Vagharshapat, Armenia"],
        script: "Ճանաչել զիմաստութիւն եւ զխրատ, իմանալ զբանս հանճարոյ", scriptFont: "Noto Serif Armenian", scriptSize: 50, scriptLabel: "THE FIRST SENTENCE IN THE ARMENIAN ALPHABET",
        char: F({ skin: "olive", hair: "long", hairColor: "black", hat: { type: "headscarf", color: "#7a1f1f", color2: "#d9b13b" }, outfit: { type: "dress", color: "#7a1f1f", color2: "#f4f1e8", trim: "#d9b13b" }, expression: "neutral" }),
        cards: [
          "In 405 the monk Mesrop Mashtots invented the Armenian alphabet. The first sentence he wrote with it was from the Bible: to know wisdom and instruction, to understand words of insight.",
          "Nobody speaks Classical Armenian at home anymore, but the Armenian Church still uses it, and modern Armenian grew out of it.",
        ],
        audio: { sim: { model: "ka_GE-natia-medium", scale: 1.1, words: [["Čanačʿel", "tʃanaˈtʃel"], ["zimastutʿiwn", "zimastuˈtiwn"], ["ew", "ew"], ["zxrat,", "ˈzxrat,"], ["imanal", "imaˈnal"], ["zbans", "zbans"], ["hančaroy.", "hantʃaˈroj."]] } },
      },
      {
        name: "Pali", wojak: "p6_pali", flag: null, speakers: "~29 BC", scene: "andaman", loc: [7.87, 80.65, "Sri Lanka"],
        script: "Manopubbaṅgamā dhammā, manoseṭṭhā manomayā", scriptLabel: "THE DHAMMAPADA, VERSE ONE",
        char: F({ skin: "brown", hair: "bald", hairColor: "black", outfit: { type: "wrap", color: "#e8892b", color2: "#c0661b", trim: "#d9b13b" }, expression: "neutral" }),
        cards: [
          "The language of the oldest Buddhist scriptures, first written down in Sri Lanka around 29 BC. Mind comes before all things. Mind is their chief, they are made by mind.",
          "Nobody grows up speaking Pali, but monks in Sri Lanka, Thailand and Myanmar still chant it every day.",
        ],
        audio: { sim: { model: "hi_IN-priyamvada-medium", scale: 1.15, words: [["Manopubbaṅgamā", "manoːpubbaŋˈɡamaː"], ["dhammā,", "ˈdʰammaː,"], ["manoseṭṭhā", "manoːˈseʈʈʰaː"], ["manomayā.", "manoːˈmajaː."]] } },
      },
    ],
  },
  whistled: {
    title: "Whistled Languages be like",
    part: "",
    layout: "story",
    counterLabel: "whistled",
    items: [
      {
        name: "Whistled Yoruba", wojak: "w_yoruba", flag: "ng", speakers: "Yoruba", scene: "savanna", loc: [7.4, 3.9, "South-west Nigeria"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1f6f3f", vest: "#f2c94c" }, expression: "open" },
        cards: [
          "Yoruba is a tonal language: every syllable has a high, mid or low pitch. A whistle can copy those pitches, so words survive without a voice.",
          "This whistler is greeting people working ahead of him: ará iwájú, ẹ kú iṣẹ́ o, well done with the work.",
        ],
        noCaptions: true,
        audio: { seq: ["File:Yoruba-whistle-language-slow.ogg", "File:Yoruba-whistle-language-fast.ogg"], repeat: 2, voice: "keep" },
      },
      {
        name: "Sfyria", wojak: "w_sfyria", flag: "gr", speakers: "Greek", scene: "hills", loc: [38.0, 24.5, "Antia, Euboea, Greece"],
        char: { skin: "olive", hair: "short", hairColor: "grey", mustache: true, beardColor: "#8a8a8a", outfit: { type: "shirt", color: "#f4f1e8", vest: "#3a3a3a" }, expression: "open" },
        cards: [
          "In the village of Antia in Greece, shepherds whistled Greek to each other across the hills.",
          "It is called Sfyria, from the Greek word for whistle. Only a handful of whistlers are left.",
        ],
        audio: { file: "Sfiria Antia.wav", ranges: [[0, 5.9], [8.0, 14.8]], voice: "keep" }, // whistling only; the low-pitched parts are speech
      },
      {
        name: "Whistled Occitan", wojak: "w_aas", flag: "fr", speakers: "Occitan", scene: "alps", loc: [42.97, -0.4, "Aas, French Pyrenees"],
        char: { skin: "pale", hair: "short", hairColor: "brown", hat: { type: "beret", color: "#1d1d1d" }, outfit: { type: "shirt", color: "#f4f1e8", vest: "#6b3a2a" }, expression: "open" },
        cards: [
          "In the Pyrenees village of Aas, shepherds whistled Occitan across the valley. By the 1950s almost nobody could do it anymore.",
          "Today it is being revived and taught again. Hello is adishatz, here whistled by Philippe Biu.",
        ],
        audio: { seq: ["File:Occitan whistle-adishatz.ogv", "File:LL-Q117707514 (oci-whistled)-Philippe (Yug)-adiu.wav", "File:Occitan whistle-petit.ogv", "File:LL-Q117707514 (oci-whistled)-Philippe (Yug)-Aas.wav"], repeat: 2, voice: "keep" },
      },
      {
        name: "Bird Language", wojak: "w_kuskoy", flag: "tr", speakers: "Turkish", scene: "caucasus", loc: [40.73, 38.6, "Kuşköy, Turkey"],
        char: { skin: "light", hair: "short", hairColor: "black", mustache: true, beardColor: "#1d1d1d", hat: { type: "flatcap", color: "#3a3a3a" }, outfit: { type: "coat", color: "#4a3a2a", inner: "#f4f1e8" }, expression: "open" },
        cards: [
          "In Kuşköy, a village in Turkey's Black Sea mountains, people whistle whole conversations in Turkish. They call it kuş dili, bird language.",
          "UNESCO put it on its list of heritage in urgent need of protection in 2017, because mobile phones are replacing it.",
        ],
        noCaptions: true,
        audio: { seq: ["File:VOA Learning English - UN- Technology Threatens Whistled Language in Turkey (crop).ogg"], repeat: 2, voice: "keep" },
      },
      {
        name: "Silbo Gomero", wojak: "w_silbo", flag: "es", speakers: "Spanish", scene: "canary", loc: [28.1, -17.2, "La Gomera, Canary Islands"],
        char: { skin: "olive", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#f4f1e8", vest: "#7a2e2e" }, hat: { type: "widehat", color: "#d9b26f", color2: "#7a2e2e" }, expression: "open" },
        cards: [
          "On the Spanish island of La Gomera, a whole island can talk in whistles. Silbo Gomero turns Spanish into just two whistled vowels and four consonants.",
          "A strong whistle carries for kilometres across the ravines. Since 1999 every child on the island learns it at school.",
        ],
        audio: { file: "Silbo.ogg", start: 0, voice: "keep" },
      },
    ],
  },

  // ------------------------------------------------------------------ whistled, part 2 (clips from YouTube, used with the uploaders' permission; build_whistled2.py)
  whistled2: {
    title: "Whistled Languages be like",
    part: "Part 2",
    layout: "story",
    counterLabel: "whistled",
    items: [
      {
        name: "Chinantec", wojak: "w_chinantec", flag: "mx", speakers: "Chinantec", scene: "overcast", loc: [17.9, -96.6, "Sierra Norte, Oaxaca, Mexico"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f4f1e8", vest: "#2f6b3f" }, expression: "open" },
        cards: [
          "In the mountains of Oaxaca, Mexico, Chinantec men whistle whole conversations through the fog. Chinantec has seven tones, and the whistle copies them.",
          "A real exchange between two neighbours: 'What are you going to do tomorrow, at noon?' 'Nothing, I will take a nap.' Then a man on a mountain road calls his neighbour to fetch his brother.",
          "Linguist Mark Sicoli recorded both. Young Chinantecs now reach each other by phone, and the whistle is fading.",
        ],
        audio: { file: "cache/whistled2/src/mazatec_2_part3_1.mp4", ranges: [[76.3, 88.8], [0.2, 4.2]], voice: "keep" },
      },
      {
        name: "Hmong", wojak: "w_hmong", flag: "la", speakers: "Hmong", scene: "tropical", loc: [20.4, 104.0, "Houaphan, northern Laos"],
        char: { skin: "tan", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#1d1d1d", vest: "#c0392b" }, expression: "open" },
        cards: [
          "In the forests of northern Laos, Hmong farmers whistle to each other across the valleys. Hmong has up to eight tones, so a whistle can carry the words.",
          "Boys used to whistle love poems to girls at night. The parents heard a bird; the girl heard a proposal.",
          "What you hear: 'I am going to the farm.' 'Going to the farm, why do you ask?' 'I am going to wander around my rice fields.' Only a few older men still do it.",
        ],
        audio: { file: "cache/whistled2/src/hmong.mp4", ranges: [[429.0, 445.5]], voice: "keep" },
      },
      {
        name: "Pirahã", wojak: "w_piraha", flag: "br", speakers: "Pirahã", scene: "amazon", loc: [-7.3, -62.3, "Maici River, Amazonas, Brazil"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#f2c94c", vest: "#f2c94c" }, expression: "open" },
        cards: [
          "The Pirahã of the Amazon are famous for having no words for numbers. They can also say one sentence five ways: spoken, hummed, shouted, sung, or whistled.",
          "Whistling is for the hunt: both hands stay on the bow, and the monkeys do not run from a whistle. This hunter tells his companion: 'There is a monkey, right above us.' 'I see him.' 'He will be very fast.'",
          "Only eight consonants and three vowels, fewer than 800 speakers, and one of the most argued-about languages on Earth. Its tones carry so much that a whistle keeps the meaning.",
        ],
        audio: { file: "cache/whistled2/src/piraha.mp4", ranges: [[10.8, 27.3]], voice: "keep" },
      },
      {
        name: "Wayãpi", wojak: "w_wayapi", flag: "gf", speakers: "Wayãpi", scene: "amazon", loc: [3.2, -52.3, "Camopi, French Guiana"],
        char: { skin: "brown", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#c0392b", vest: "#c0392b" }, expression: "open" },
        cards: [
          "The Wayãpi of French Guiana can imitate every animal in the forest, and they whistle their own language too. Here two hunters plan a trip.",
          "'oloota ole ia lupi' means: let us leave together by canoe. 'elapa alaa' means: I take my rifle. The whistle keeps the melody of the spoken words.",
          "The clip comes from the work of Julien Meyer, the linguist who has recorded more whistled languages than anyone, together with the Wayãpi themselves.",
        ],
        audio: { file: "cache/whistled2/src/wayapi_2.mp4", ranges: [[21.0, 35.5]], voice: "keep" },
      },
    ],
  },

  // ------------------------------------------------------------------ nearly extinct, part 2 (Wikitongues videos on Commons; build_extinct2.py)
  extinct2: {
    title: "Hear These Languages Before They Disappear",
    part: "Part 2",
    layout: "story",
    counterLabel: "speakers",
    items: [
      {
        name: "Ainu", wojak: "e_ainu", flag: "jp", speakers: "a handful", scene: "forest", loc: [43.1, 142.5, "Hokkaido, Japan"],
        char: F({ skin: "light", hair: "long", hairColor: "grey", outfit: { type: "robe", color: "#1f2a44", trim: "#f4f1e8" }, expression: "neutral" }),
        cards: [
          "Ainu is the language of the indigenous people of Hokkaido, in northern Japan. It is related to nothing else on Earth, not even Japanese.",
          "For a century Japan banned it in schools and pushed the Ainu to assimilate. Today only a handful of elderly native speakers are left.",
          "Japan recognised the Ainu as an indigenous people only in 2019. Night classes and radio lessons are trying to bring the language back.",
        ],
        audio: { file: "cache/extinct2/src/ainu.webm", start: 2.0, voice: "f" },
      },
      {
        name: "Miyako", wojak: "e_miyako", flag: "jp", speakers: "elderly only", scene: "tropical", loc: [24.8, 125.3, "Miyako Islands, Okinawa"],
        char: { skin: "tan", hair: "short", hairColor: "grey", outfit: { type: "shirt", color: "#9bc4e2", vest: "#9bc4e2" }, expression: "smile" },
        cards: [
          "Miyako is spoken on a few small islands south of Okinawa. Tokyo called it a dialect for a century, but a Japanese speaker cannot understand a word of it.",
          "It has sounds no other Japanese-family language has, like syllables made of nothing but a long 'ss' or 'ff'.",
          "Almost every fluent speaker is over sixty. The children of the islands grew up with standard Japanese on TV and in school.",
        ],
        audio: { file: "cache/extinct2/src/miyako.webm", start: 2.0, voice: "m" },
      },
      {
        name: "Mendriq", wojak: "e_mendriq", flag: "my", speakers: "~250", scene: "tropical", loc: [5.2, 101.8, "Kelantan, Malaysia"],
        char: F({ skin: "brown", hair: "long", hairColor: "black", outfit: { type: "wrap", color: "#8e5a2b", color2: "#f2c94c", trim: "#c0392b" }, expression: "neutral" }),
        cards: [
          "Mendriq is spoken by a few hundred Orang Asli, the first peoples of the Malay peninsula, deep in the forests of Kelantan.",
          "It belongs to the Aslian family, cousins of Khmer and Vietnamese, and it was there thousands of years before Malay arrived.",
          "Resettlement villages and Malay schools mean the children answer their grandparents in Malay. Linguists only started recording it properly in the 2010s.",
        ],
        audio: { file: "cache/extinct2/src/mendriq.webm", start: 1.0, voice: "f" },
      },
      {
        name: "Lehali", wojak: "e_lehali", flag: "vu", speakers: "~200", scene: "hawaii", loc: [-13.55, 167.3, "Ureparapara, Vanuatu"],
        char: F({ skin: "dark", hair: "bun", hairColor: "black", outfit: { type: "dress", color: "#2a9d8f", color2: "#f2a541", trim: "#f2a541" }, expression: "smile" }),
        cards: [
          "Vanuatu has more languages per person than any country on Earth: over a hundred for three hundred thousand people.",
          "Lehali is one of them, spoken on a single volcanic island in the north by around two hundred people.",
          "Its neighbours speak different languages a few kilometres away. Bislama, the national creole, is slowly replacing all of them.",
        ],
        audio: { file: "cache/extinct2/src/lehali.webm", start: 2.0, voice: "f" },
      },
      {
        name: "Kensiu", wojak: "e_kensiu", flag: "my", speakers: "~300", scene: "tropical", loc: [5.8, 100.9, "Baling, Kedah, Malaysia"],
        char: { skin: "dark", hair: "short", hairColor: "black", outfit: { type: "shirt", color: "#2f6b3f", vest: "#2f6b3f" }, expression: "neutral" },
        cards: [
          "Kensiu is spoken in one village in northern Malaysia and a few across the Thai border, by about three hundred people.",
          "Its speakers were nomadic forest foragers within living memory. The language has words for forest life that Malay simply does not have.",
          "Like Mendriq, it is Aslian: the sound of the peninsula before the Malay kingdoms, still alive in one village.",
        ],
        audio: { file: "cache/extinct2/src/kensiu.webm", start: 1.0, voice: "m" },
      },
      {
        name: "Laz", wojak: "e_laz", flag: "tr", speakers: "~20,000", scene: "caucasus", loc: [41.2, 41.5, "Rize and Artvin, Turkey"],
        char: { skin: "olive", hair: "short", hairColor: "black", mustache: true, hat: { type: "headscarf", color: "#1d1d1d", color2: "#1d1d1d" }, outfit: { type: "coat", color: "#3a3a3a", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "Laz is spoken on the Black Sea coast of Turkey. It is a cousin of Georgian, not of Turkish, with consonant clusters that make Turkish speakers give up.",
          "It has never been taught in a Turkish state school and has no official status. UNESCO lists it as definitely endangered.",
          "Most speakers are over fifty. A Laz newspaper, a few singers and an alphabet designed in the 1980s are what keeps it visible.",
        ],
        audio: { file: "cache/extinct2/src/laz.webm", start: 2.0, voice: "m" },
      },
      {
        name: "Northern Sami", wojak: "e_sami", flag: "no", speakers: "~20,000", scene: "arctic", loc: [69.0, 23.0, "Kautokeino, Norway"],
        char: F({ skin: "pale", hair: "braids", hairColor: "brown", hat: { type: "beanie", color: "#1f4e8c", color2: "#c0392b" }, outfit: { type: "tunic", color: "#1f4e8c", color2: "#c0392b", trim: "#f2c94c" }, expression: "neutral" }),
        cards: [
          "The Sámi are the indigenous people of the Arctic north of Norway, Sweden and Finland. Northern Sami is the biggest of their nine languages, with about twenty thousand speakers.",
          "It has hundreds of words for snow, ice and reindeer, and it is related to Finnish, not to Norwegian.",
          "Norway banned it in schools until the 1960s. Today there are Sámi schools, a Sámi parliament and a TV channel, but most of the smaller Sámi languages are nearly gone.",
        ],
        audio: { file: "cache/extinct2/src/sami.webm", start: 2.0, voice: "f" },
      },
      {
        name: "Bildts", wojak: "e_bildts", flag: "nl", speakers: "~6,000", scene: "moorland", loc: [53.3, 5.7, "Het Bildt, Netherlands"],
        char: { skin: "pale", hair: "short", hairColor: "grey", hat: { type: "flatcap", color: "#3a3a3a" }, outfit: { type: "coat", color: "#2c3e50", inner: "#f4f1e8" }, expression: "neutral" },
        cards: [
          "Bildts is spoken on a patch of land in the north of the Netherlands that did not exist five hundred years ago: it was reclaimed from the sea in 1505.",
          "The dyke builders came from Holland, the neighbours spoke Frisian, and their children mixed the two into a language of its own.",
          "About six thousand people still speak it. In 2018 the Dutch government refused to recognise it as a language, which only made the locals prouder of it.",
        ],
        audio: { file: "cache/extinct2/src/bildts.webm", start: 2.0, voice: "m" },
      },
    ],
  },
  islands: {
    title: "Island Languages be like…", // audio: build_islands.py (Wikitongues on Commons, 25 s each); photos: cache/islands/photo_credits.json
    part: "Part 1",
    layout: "story",
    fullClip: true, // each 25 s recording plays to the end
    counterLabel: "speakers",
    accent: "#0077b6",
    items: [
      {
        name: "Malagasy", wojak: "isl_malagasy", flag: "mg", speakers: "~25M", scene: "tropical", loc: null, photo: "isl_malagasy", place: "Morondava, Madagascar", photoPos: "50% 60%",
        cards: [
          "Madagascar sits right next to Africa, but Malagasy is not an African language: its roots are in 'Borneo', about 7,000 km away.",
          "Its closest relative is 'Ma’anyan', spoken in southern Borneo. The first settlers sailed across the Indian Ocean more than a thousand years ago.",
          "The capital 'Antananarivo' means 'City of the Thousand', after a thousand warriors who guarded it.",
        ],
        audio: { file: "cache/audio/islands/malagasy.wav", start: 0, voice: "f" },
      },
      {
        name: "Fijian", wojak: "isl_fijian", flag: "fj", speakers: "~350,000", scene: "tropical", loc: null, photo: "isl_fijian", place: "Yasawa Islands, Fiji", photoPos: "50% 50%",
        cards: [
          "Fijian is one of Fiji’s 'three official languages', next to English and Fiji Hindi.",
          "In Fijian, 'c' is said like 'th', 'b' like 'mb' and 'd' like 'nd'.",
          "That’s why the town of Nadi is pronounced 'Nandi', and the greeting 'bula' sounds like 'mbula'.",
        ],
        audio: { file: "cache/audio/islands/fijian.wav", start: 0, voice: "f" },
      },
      {
        name: "Greenlandic", wojak: "r_kal", flag: "gl", speakers: "~57,000", scene: "greenland", loc: null, photo: "isl_greenlandic", place: "Nuuk, Greenland", photoPos: "50% 50%",
        cards: [
          "Greenland is the 'world’s biggest island', and since 2009 Greenlandic, an Inuit language, has been its only official language.",
          "Almost everyone lives on the coast: the inside of the island is an 'ice sheet' up to 3 km thick.",
          "With about 57,000 speakers, Greenlandic has 'more speakers' than any other Inuit language.",
        ],
        audio: { file: "cache/audio/islands/greenlandic.wav", start: 0, voice: "m" },
      },
      {
        name: "Tuvaluan", wojak: "isl_tuvaluan", flag: "tv", speakers: "~11,000", scene: "tropical", loc: null, photo: "isl_tuvaluan", place: "Funafuti, Tuvalu", photoPos: "50% 50%",
        cards: [
          "Tuvalu is the 'fourth-smallest country' on Earth: nine tiny islands and atolls with about 11,000 people.",
          "Its highest point is only about '4.6 metres' above the sea, so rising seas threaten the language’s whole homeland.",
          "Tuvalu’s internet ending is '.tv', and renting it to TV websites earns the country millions every year.",
        ],
        audio: { file: "cache/audio/islands/tuvaluan.wav", start: 0, voice: "m" },
      },
      {
        name: "Nauruan", wojak: "isl_nauruan", flag: "nr", speakers: "~6,000", scene: "tropical", loc: null, photo: "isl_nauruan", place: "Nauru", photoPos: "50% 50%",
        cards: [
          "Nauru is the world’s 'third-smallest country': one island of 21 km² that you can drive around in about half an hour.",
          "Nauruan is a Micronesian language, but linguists still 'don’t fully understand' how it fits with its relatives.",
          "Nauru has 'no official capital', and the last census to count them found only about 6,000 Nauruan speakers.",
        ],
        audio: { file: "cache/audio/islands/nauruan.wav", start: 0, voice: "m" },
      },
      {
        name: "Miyako", wojak: "e_miyako", flag: "jp", speakers: "mostly elderly", scene: "tropical", loc: null, photo: "isl_miyako", place: "Miyako Islands, Okinawa, Japan", photoPos: "50% 50%",
        cards: [
          "Miyako is one of the Ryukyuan languages of Okinawa: a 'sister of Japanese', not a dialect of it.",
          "Schoolchildren caught speaking it once had to wear a 'dialect tag' around their neck as punishment.",
          "UNESCO lists Miyako as 'severely endangered': almost all fluent speakers are now elderly.",
        ],
        audio: { file: "cache/audio/islands/miyako.wav", start: 0, voice: "m" },
      },
      {
        name: "Niuafo'ou", wojak: "isl_niuafoou", flag: "to", speakers: "~500", scene: "tropical", loc: null, photo: "isl_niuafoou", place: "Niuafo’ou, Tonga (from space)", photoPos: "50% 50%",
        cards: [
          "Niuafo’ou is a 'volcanic ring island' in the far north of Tonga, with a huge crater lake in the middle.",
          "It was nicknamed 'Tin Can Island': with no harbour, mail arrived in sealed tins that swimmers carried to shore.",
          "After an eruption in 1946 the whole island was evacuated, and today 'Tongan' is slowly replacing the island’s own language.",
        ],
        audio: { file: "cache/audio/islands/niuafo_ou.wav", start: 0, voice: "m" },
      },
      {
        name: "Ainu", wojak: "e_ainu", flag: "jp", speakers: "a handful", scene: "forest", loc: null, photo: "isl_ainu", place: "Lake Mashū, Hokkaido, Japan", photoPos: "50% 50%",
        cards: [
          "Ainu is the language of the indigenous people of Hokkaido. It is an 'isolate': it has no proven relatives anywhere.",
          "Many Hokkaido place names are Ainu: 'Sapporo' is usually explained as 'big dry river'.",
          "Japan’s parliament recognised the Ainu as an indigenous people in '2008'; a law followed in 2019.",
        ],
        audio: { file: "cache/audio/islands/ainu.wav", start: 0, voice: "f" },
      },
    ],
  },
  islands2: {
    title: "Island Languages be like…", // audio: build_islands2.py (Wikitongues on Commons, 25 s each); photos: cache/islands/photo_credits.json
    part: "Part 2",
    layout: "story",
    fullClip: true,
    counterLabel: "speakers",
    accent: "#0077b6",
    items: [
      {
        name: "Icelandic", wojak: "sv_isl", flag: "is", speakers: "~350,000", scene: "faroe", loc: null, photo: "isl_icelandic", place: "Kirkjufell, Iceland", photoPos: "50% 50%",
        cards: [
          "Icelandic has changed so little that Icelanders can still read the 'sagas' written about 800 years ago.",
          "Instead of borrowing words, Iceland builds new ones: a computer is a 'tölva', a mix of 'number' and 'prophetess'.",
          "Most Icelanders have 'no family name': they are the 'son' or 'dóttir' of their father’s or mother’s first name.",
        ],
        audio: { file: "cache/audio/islands2/icelandic.wav", start: 0, voice: "m" },
      },
      {
        name: "Maltese", wojak: "ar_mlt", flag: "mt", speakers: "~520,000", scene: "faroe", loc: null, photo: "isl_maltese", place: "Grand Harbour, Valletta, Malta", photoPos: "50% 50%",
        cards: [
          "Maltese is the only 'Semitic language' that is official in the European Union, and it is written in the Latin alphabet.",
          "Its grammar and core words come from 'Arabic', but roughly half of its vocabulary comes from Italian and Sicilian.",
          "Malta is deeply Catholic, yet in church people call God 'Alla', the same word as in Arabic.",
        ],
        audio: { file: "cache/audio/islands2/maltese.wav", start: 0, voice: "m" },
      },
      {
        name: "Sicilian", wojak: "it_sic_m", flag: "it", speakers: "~4.7 million", scene: "faroe", loc: null, photo: "it_sicilian", place: "Palermo, Sicily", photoPos: "50% 50%",
        cards: [
          "Linguists count Sicilian as a 'separate Romance language', with words from Greek, Arabic, Norman French and Spanish.",
          "Poets at the Sicilian court in the 1200s wrote some of the first Italian poetry, and one of them invented the 'sonnet'.",
          "This speaker’s grandparents came from Sicily to America. He learned Sicilian 'as an adult', after it died out in his family.",
        ],
        audio: { file: "cache/audio/islands2/sicilian.wav", start: 0, voice: "m" },
      },
      {
        name: "Sardinian", wojak: "es_srd", flag: "it", speakers: "~1 million", scene: "faroe", loc: null, photo: "it_sardinian", place: "Near Nuoro, Sardinia", photoPos: "50% 50%",
        cards: [
          "Sardinian is often called the Romance language 'closest to Latin': 'house' is still 'domo', from Latin 'domus'.",
          "Sardinia is the 'second-largest island' in the Mediterranean, after Sicily.",
          "Since 1999 Italy has recognised Sardinian by law as a 'separate language', not an Italian dialect.",
        ],
        audio: { file: "cache/audio/islands2/sardinian.wav", start: 0, voice: "m" },
      },
      {
        name: "Manx", wojak: "isl_manx", flag: "im", speakers: "~2,000", scene: "faroe", loc: null, photo: "isl_manx", place: "Peel Castle, Isle of Man", photoPos: "50% 50%",
        cards: [
          "The last native speaker of Manx, 'Ned Maddrell', died in 1974.",
          "Learners brought it back: today children can go to a 'Manx-language primary school' on the island.",
          "Manx is written with 'English-style spelling', so it looks nothing like its cousins, Irish and Scottish Gaelic.",
        ],
        audio: { file: "cache/audio/islands2/manx.wav", start: 0, voice: "m" },
      },
      {
        name: "Scottish Gaelic", wojak: "sl2_gla", flag: "gb-sct", speakers: "~60,000", scene: "faroe", loc: null, photo: "isl_gaelic", place: "Isle of Skye, Scotland", photoPos: "50% 50%",
        cards: [
          "Gaelic came to Scotland from 'Ireland'. The name Scotland itself comes from the Scoti, Gaelic speakers from Ireland.",
          "Its strongest home is the 'Outer Hebrides', islands where about half the people can still speak it.",
          "The word 'whisky' comes from Gaelic 'uisge beatha': 'water of life'.",
        ],
        audio: { file: "cache/audio/islands2/scottish_gaelic.wav", start: 0, voice: "f" },
      },
      {
        name: "Shetlandic", wojak: "u2_she_f", flag: "gb-sct", speakers: "~10,000", scene: "faroe", loc: null, photo: "isl_shetlandic", place: "Lerwick, Shetland", photoPos: "50% 50%",
        cards: [
          "Shetland is closer to 'Norway' than to Edinburgh, and it belonged to Norway and Denmark until 1469.",
          "Shetlandic is Scots full of words from 'Norn', the Norse language the islands spoke until about the 1700s.",
          "You are hearing the poet 'Christine De Luca' reading her poem 'Discontinuity' in Shetlandic.",
        ],
        audio: { file: "cache/audio/islands2/shetlandic.wav", start: 0, voice: "f" },
      },
      {
        name: "Penang Hokkien", wojak: "isl_hokkien", flag: "my", speakers: "~400,000", scene: "faroe", loc: null, photo: "isl_hokkien", place: "George Town, Penang, Malaysia", photoPos: "50% 50%",
        cards: [
          "Penang is an island off Malaysia. Its Chinese community speaks its own Hokkien, brought from 'Fujian', China.",
          "It is full of 'Malay words': soap is 'sabun' and a policeman is a 'mata', from Malay 'mata-mata'.",
          "Many young Penangites now grow up with 'Mandarin' or English, so local groups campaign to keep it alive.",
        ],
        audio: { file: "cache/audio/islands2/penang_hokkien.wav", start: 0, voice: "m" },
      },
    ],
  },
  islands3: {
    title: "Island Languages be like…", // audio: build_islands3.py (Commons: Wikitongues, LibriVox, France 3 Corse; 25 s each); photos: cache/islands/photo_credits.json
    part: "Part 3",
    layout: "story",
    fullClip: true,
    counterLabel: "speakers",
    accent: "#0077b6",
    items: [
      {
        name: "Faroese", wojak: "isl_faroese", flag: "fo", speakers: "~70,000", scene: "faroe", loc: null, photo: "isl_faroese", place: "Gásadalur, Faroe Islands", photoPos: "50% 50%",
        cards: [
          "The Faroe Islands are '18 islands' between Iceland and Norway, and their name probably means 'Sheep Islands'.",
          "For centuries 'Danish' was the language of church and school. Faroese only got its written standard in 1846.",
          "You are hearing the 'Universal Declaration of Human Rights', read in Faroese.",
        ],
        audio: { file: "cache/audio/islands3/faroese.wav", start: 0, voice: "m" },
      },
      {
        name: "Jèrriais", wojak: "isl_jerriais", flag: "je", speakers: "<3,000", scene: "faroe", loc: null, photo: "isl_jerriais", place: "Mont Orgueil, Gorey, Jersey", photoPos: "50% 50%",
        cards: [
          "Jèrriais is the 'Norman French' of Jersey, an island much closer to France than to England.",
          "Jersey is a leftover of the 'Duchy of Normandy': it stayed with the English Crown when Normandy became French in 1204.",
          "You are hearing 'Ben Spink', a Jèrriais teacher. Today the language is taught in Jersey’s schools again.",
        ],
        audio: { file: "cache/audio/islands3/jèrriais.wav", start: 0, voice: "m" },
      },
      {
        name: "Corsican", wojak: "p2_corsican", flag: "fr", speakers: "~105,000", scene: "faroe", loc: null, photo: "isl_corsican", place: "Corte, Corsica", photoPos: "50% 50%",
        cards: [
          "Corsican is much closer to 'Tuscan Italian' than to French, even though Corsica has been French since 1768.",
          "'Napoleon' was born in Corsica the year after France took it, and he grew up speaking Corsican.",
          "You are hearing a villager from 'Antisanti', talking about his village post office in a Corsican TV report.",
        ],
        audio: { file: "cache/audio/islands3/corsican.wav", start: 0, voice: "m" },
      },
      {
        name: "Tagalog", wojak: "isl_tagalog", flag: "ph", speakers: "~30 million", scene: "faroe", loc: null, photo: "isl_tagalog", place: "Manila Bay, Philippines", photoPos: "50% 50%",
        cards: [
          "Tagalog is the base of 'Filipino', the national language of the Philippines, a country of over 7,000 islands.",
          "It took thousands of 'Spanish' words: a table is a 'mesa', and 'kumusta' comes from '¿cómo está?'.",
          "Many Filipinos mix it with English in everyday talk, a style known as 'Taglish'.",
        ],
        audio: { file: "cache/audio/islands3/tagalog.wav", start: 0, voice: "m" },
      },
      {
        name: "Ilocano", wojak: "isl_ilocano", flag: "ph", speakers: "~8 million", scene: "faroe", loc: null, photo: "isl_ilocano", place: "Calle Crisologo, Vigan, Philippines", photoPos: "50% 50%",
        cards: [
          "Ilocano comes from the northwest of 'Luzon', the biggest island of the Philippines.",
          "Most Filipino families in 'Hawaii' have Ilocano roots, from plantation workers who came in the 1900s.",
          "This speaker, 'June', tells how he moved to New York and found his first jobs there.",
        ],
        audio: { file: "cache/audio/islands3/ilocano.wav", start: 0, voice: "m" },
      },
      {
        name: "Balinese", wojak: "isl_balinese", flag: "id", speakers: "~3 million", scene: "faroe", loc: null, photo: "isl_balinese", place: "Tegallalang rice terraces, Bali", photoPos: "50% 50%",
        cards: [
          "Bali is a 'Hindu' island in mostly Muslim Indonesia, and Balinese is its own language, not Indonesian.",
          "Balinese has 'speech levels': you choose different words when you talk to a priest than to a friend.",
          "She opens with 'Om Swastiastu', the Hindu greeting used all over Bali.",
        ],
        audio: { file: "cache/audio/islands3/balinese.wav", start: 0, voice: "f" },
      },
      {
        name: "Minangkabau", wojak: "isl_minang", flag: "id", speakers: "~5.5 million", scene: "faroe", loc: null, photo: "isl_minang", place: "Pagaruyung Palace, West Sumatra", photoPos: "50% 50%",
        cards: [
          "The Minangkabau of 'Sumatra' are the world’s largest 'matrilineal' society: land and family names pass through the mother.",
          "Their houses have roofs that curve up like 'buffalo horns', and 'Padang food' from here is sold all over Indonesia.",
          "Young Minang men traditionally leave home to work and learn elsewhere: a custom called 'merantau'.",
        ],
        audio: { file: "cache/audio/islands3/minangkabau.wav", start: 0, voice: "m" },
      },
      {
        name: "Iban", wojak: "isl_iban", flag: "my", speakers: "~800,000", scene: "faroe", loc: null, photo: "isl_iban", place: "Iban longhouse, Sarawak, Borneo", photoPos: "50% 50%",
        cards: [
          "Iban is spoken on 'Borneo', the world’s third-largest island, mostly in Sarawak, Malaysia.",
          "The Iban traditionally live in 'longhouses': a whole village under one long roof.",
          "Iban is a close relative of 'Malay': 'aku' means 'I' in both.",
        ],
        audio: { file: "cache/audio/islands3/iban.wav", start: 0, voice: "f" },
      },
    ],
  },
  islands4: {
    title: "Island Languages be like…", // audio: build_islands4.py (Commons: Wikitongues; 25 s each); photos: cache/islands/photo_credits.json
    part: "Part 4",
    layout: "story",
    fullClip: true,
    counterLabel: "speakers",
    accent: "#0077b6",
    items: [
      {
        name: "Javanese", wojak: "isl_javanese", flag: "id", speakers: "~68 million", scene: "faroe", loc: null, photo: "isl_javanese", place: "Borobudur, Java, Indonesia", photoPos: "50% 50%",
        cards: [
          "Java is the world’s 'most populous island': over 150 million people live on it.",
          "Javanese has 'speech levels': 'ngoko' for friends, 'krama' for elders and strangers.",
          "He came to 'Wikimania', the Wikipedia conference, for the Javanese Wikipedia community.",
        ],
        audio: { file: "cache/audio/islands4/javanese.wav", start: 0, voice: "m" },
      },
      {
        name: "Sundanese", wojak: "isl_sundanese", flag: "id", speakers: "~40 million", scene: "faroe", loc: null, photo: "isl_sundanese", place: "Tangkuban Perahu crater, West Java", photoPos: "50% 50%",
        cards: [
          "Sundanese is spoken in 'West Java': the same island as Javanese, but a different language.",
          "It has its own old script, 'Aksara Sunda', which is being brought back today.",
          "In this clip he explains where Sundanese is spoken and its 'dialects'.",
        ],
        audio: { file: "cache/audio/islands4/sundanese.wav", start: 0, voice: "m" },
      },
      {
        name: "Batak Toba", wojak: "isl_batak", flag: "id", speakers: "~2 million", scene: "faroe", loc: null, photo: "isl_batak", place: "Lake Toba, Sumatra", photoPos: "50% 50%",
        cards: [
          "Batak Toba is spoken around 'Lake Toba' in Sumatra, the crater lake of a 'supervolcano'.",
          "In the middle of the lake is 'Samosir': an island inside an island, almost as big as Singapore.",
          "This speaker, 'Andi', studies in 'Taiwan' and compares its seasons with home.",
        ],
        audio: { file: "cache/audio/islands4/batak_toba.wav", start: 0, voice: "m" },
      },
      {
        name: "Haitian Creole", wojak: "isl_haitian", flag: "ht", speakers: "~13 million", scene: "faroe", loc: null, photo: "isl_haitian", place: "Citadelle Laferrière, Haiti", photoPos: "50% 50%",
        cards: [
          "Haitian Creole grew from 'French' and West African languages on the island of 'Hispaniola'.",
          "In 1804 Haiti became the first country born from a successful 'slave revolt'.",
          "Creole only became an 'official language' of Haiti in 1987, next to French.",
        ],
        audio: { file: "cache/audio/islands4/haitian_creole.wav", start: 0, voice: "f" },
      },
      {
        name: "Tok Pisin", wojak: "isl_tokpisin", flag: "pg", speakers: "~4 million", scene: "faroe", loc: null, photo: "isl_tokpisin", place: "Ela Beach, Port Moresby, Papua New Guinea", photoPos: "50% 50%",
        cards: [
          "Tok Pisin grew from English used for trade on 'New Guinea', the world’s second-largest island.",
          "Its name means 'talk pidgin', and 'my house' is 'haus bilong mi'.",
          "Papua New Guinea has over '800 languages', more than any other country.",
        ],
        audio: { file: "cache/audio/islands4/tok_pisin.wav", start: 0, voice: "f" },
      },
      {
        name: "Bislama", wojak: "isl_bislama", flag: "vu", speakers: "~300,000", scene: "faroe", loc: null, photo: "isl_bislama", place: "Erakor Beach, Efate, Vanuatu", photoPos: "50% 50%",
        cards: [
          "Bislama is the national language of 'Vanuatu', and nearly everyone there speaks it.",
          "Its name comes from 'bêche-de-mer', the sea cucumbers traders came for in the 1800s.",
          "Vanuatu has over '100 languages' for about 300,000 people: the most per person on Earth.",
        ],
        audio: { file: "cache/audio/islands4/bislama.wav", start: 0, voice: "f" },
      },
      {
        name: "Lemerig", wojak: "isl_lemerig", flag: "vu", speakers: "2", scene: "faroe", loc: null, photo: "isl_lemerig", place: "Vanua Lava, Vanuatu, seen from space", photoPos: "50% 50%",
        cards: [
          "Lemerig is spoken on 'Vanua Lava' in Vanuatu, and this man, 'Isso', is one of its 'last two speakers'.",
          "Its people have switched to the neighbouring languages 'Mwotlap' and 'Vera’a'.",
          "When its last speakers are gone, recordings like this one may be all that is left.",
        ],
        audio: { file: "cache/audio/islands4/lemerig.wav", start: 0, voice: "m" },
      },
      {
        name: "Natügu", wojak: "isl_natqgu", flag: "sb", speakers: "<6,000", scene: "faroe", loc: null, photo: "isl_natqgu", place: "Nea, Temotu, Solomon Islands", photoPos: "50% 50%",
        cards: [
          "Natügu is spoken on 'Nendö', in the remote 'Santa Cruz Islands' of the Solomon Islands.",
          "Linguists argued for decades whether it was 'Austronesian' or 'Papuan'. Most now say Austronesian.",
          "She was recorded in 'Honiara', the capital, far from her home island.",
        ],
        audio: { file: "cache/audio/islands4/natügu.wav", start: 0, voice: "f" },
      },
    ],
  },
};
// AUTO dying1 start (tools/run_story.py, specs/dying1.json)
VIDEOS["dying1"] = {
 "title": "Dying Languages be like…",
 "part": "Part 1",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Wyandot",
   "wojak": "dy_wyandot",
   "flag": "us",
   "speakers": "revival",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_wyandot",
   "place": "Wyandot Mission, Upper Sandusky, Ohio",
   "photoPos": "50% 50%",
   "cards": [
    "Wyandot lost its 'last native speaker' in 1972.",
    "It is the only 'Iroquoian' language that tells d from t.",
    "Today 'schools' in Oklahoma teach Wyandot again, grades K–4."
   ],
   "audio": {
    "file": "cache/audio/dying1/wyandot.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Paipai",
   "wojak": "dy_paipai",
   "flag": "mx",
   "speakers": "~231",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_paipai",
   "place": "Near Ensenada, Baja California",
   "photoPos": "50% 50%",
   "cards": [
    "Only about '231' people still speak Paipai, most over 50.",
    "Some say Paipai and 'Yavapai' in Arizona can understand each other.",
    "Today Paipai survives only around 'Ensenada', Baja California."
   ],
   "audio": {
    "file": "cache/audio/dying1/paipai.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Chukchi",
   "wojak": "dy_chukchi",
   "flag": "ru",
   "speakers": "~2,600",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_chukchi",
   "place": "Wrangel Island, Chukotka",
   "photoPos": "50% 50%",
   "cards": [
    "Only '2,607' of 16,200 Chukchi people speak Chukchi (2020 census).",
    "A reindeer herder, 'Tenevil', invented his own Chukchi writing.",
    "Chukchi and Koryaks call themselves 'the real people'."
   ],
   "audio": {
    "file": "cache/audio/dying1/chukchi.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Ishir",
   "wojak": "dy_ishir",
   "flag": "py",
   "speakers": "~1,500–2,000",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_ishir",
   "place": "Chaco Boreal, Paraguay",
   "photoPos": "50% 50%",
   "cards": [
    "Ishir has 'no tense': verbs only change with person prefixes.",
    "'Ishir' means 'the words of the Chamacoco people'.",
    "Its speakers also speak 'Spanish' and 'Guarani'."
   ],
   "audio": {
    "file": "cache/audio/dying1/ishir.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Jek",
   "wojak": "dy_jek",
   "flag": "az",
   "speakers": "a few thousand",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_jek",
   "place": "Kryz village, Azerbaijan",
   "photoPos": "50% 50%",
   "cards": [
    "Jek is a dialect of 'Kryts', spoken by about '6,000' people in 1975.",
    "Kryts has 'five' dialects, only partly understandable to each other.",
    "UNESCO lists Kryts as 'severely endangered'."
   ],
   "audio": {
    "file": "cache/audio/dying1/jek.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Lo-Toga",
   "wojak": "dy_lotoga",
   "flag": "vu",
   "speakers": "~580",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_lotoga",
   "place": "Torres Islands from space, Vanuatu",
   "photoPos": "50% 50%",
   "cards": [
    "Only about '580' people speak Lo-Toga, in northern Vanuatu.",
    "Lo-Toga has '18' verbs that change with how many people act.",
    "Its pronouns count 'three' ways: one, two, or many."
   ],
   "audio": {
    "file": "cache/audio/dying1/lo_toga.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Niuafo'ou",
   "wojak": "dy_niuafoou",
   "flag": "to",
   "speakers": "~500",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_niuafoou",
   "place": "Niuafoʻou from space, Tonga",
   "photoPos": "50% 50%",
   "cards": [
    "Only about '500' native speakers were left in 2015.",
    "In 1946 a volcano forced the 'whole island' to be evacuated.",
    "Its nickname is 'Tin Can Island': mail came in tins thrown into the sea."
   ],
   "audio": {
    "file": "cache/audio/dying1/niuafo_ou.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Transylvanian Saxon",
   "wojak": "dy_saxon",
   "flag": "ro",
   "speakers": "~200,000",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_saxon",
   "place": "Biertan, Transylvania",
   "photoPos": "50% 50%",
   "cards": [
    "Only '11,400' Transylvanian Saxons still lived in Transylvania in 2011.",
    "It is very close to 'Luxembourgish': many settlers came from there.",
    "Ex-president 'Klaus Iohannis' grew up speaking it."
   ],
   "audio": {
    "file": "cache/audio/dying1/transylvanian_saxon.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO dying1 end
// AUTO dying2 start (tools/run_story.py, specs/dying2.json)
VIDEOS["dying2"] = {
 "title": "Dying Languages be like…",
 "part": "Part 2",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Tlingit",
   "wojak": "dy_tlingit",
   "flag": "us",
   "speakers": "~100–200",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_tlingit",
   "place": "Juneau, Alaska",
   "photoPos": "50% 50%",
   "cards": [
    "Tlingit has 'ejective' sounds for almost every consonant.",
    "Russian missionaries first wrote Tlingit in 'Cyrillic'.",
    "Alaska made Tlingit an 'official' language in '2014'."
   ],
   "audio": {
    "file": "cache/audio/dying2/tlingit.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Gwich’in",
   "wojak": "dy_gwichin",
   "flag": "us",
   "speakers": "~560",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_gwichin",
   "place": "Richardson Mountains, Yukon",
   "photoPos": "50% 50%",
   "cards": [
    "Older books call it 'Kutchin' or 'Loucheux'.",
    "A Gwich’in 'Bible' and hymn book date to '1898'.",
    "Since '1988' it is official in the Northwest Territories."
   ],
   "audio": {
    "file": "cache/audio/dying2/gwich_in.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Afro-Seminole Creole",
   "wojak": "dy_afroseminole",
   "flag": "us",
   "speakers": "~200",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_afroseminole",
   "place": "Fort Clark, Brackettville, Texas",
   "photoPos": "50% 50%",
   "cards": [
    "Outsiders didn’t know it existed until '1976'.",
    "Black Seminoles in Mexico became known as 'Mascogos'.",
    "It is a close relative of 'Gullah'."
   ],
   "audio": {
    "file": "cache/audio/dying2/afro_seminole_creole.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Lacandon",
   "wojak": "dy_lacandon",
   "flag": "mx",
   "speakers": "~770",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_lacandon",
   "place": "Nahá, Lacandon Jungle, Chiapas",
   "photoPos": "50% 50%",
   "cards": [
    "Their name for their language means 'Real Language'.",
    "The Lacandon were 'almost extinct' in '1943'.",
    "Their god of foreigners has a son named 'Hesuklistos'."
   ],
   "audio": {
    "file": "cache/audio/dying2/lacandon.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Chipileño",
   "wojak": "dy_chipileno",
   "flag": "mx",
   "speakers": "~2,500",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_chipileno",
   "place": "Chipilo, Puebla",
   "photoPos": "50% 50%",
   "cards": [
    "It is the only 'Venetian' dialect spoken in Mexico.",
    "Its Venetian has been 'barely altered' by Spanish.",
    "'Chipilo' means 'place of the whiner' in Nahuatl."
   ],
   "audio": {
    "file": "cache/audio/dying2/chipileño.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Khoibu",
   "wojak": "dy_khoibu",
   "flag": "in",
   "speakers": "~2,000",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_khoibu",
   "place": "Manipur hills, India",
   "photoPos": "50% 50%",
   "cards": [
    "'Khoibu' is an outsider’s name: speakers say 'Uipo'.",
    "Just under '2,000' speakers, around the village of 'Kangshim'.",
    "In 2020 a Uipo activist won a US linguistics 'award'."
   ],
   "audio": {
    "file": "cache/audio/dying2/khoibu.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Syriac",
   "wojak": "dy_syriac",
   "flag": "jo",
   "speakers": "Aramaic family",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_syriac",
   "place": "Jerash, Jordan",
   "photoPos": "50% 50%",
   "cards": [
    "Syriac is an 'Aramaic' dialect from the city of Edessa.",
    "Most scholars say 'Jesus' spoke 'Aramaic' every day.",
    "Aramaic has been spoken for over '3,000' years."
   ],
   "audio": {
    "file": "cache/audio/dying2/syriac.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "New England French",
   "wojak": "dy_nefrench",
   "flag": "us",
   "speakers": "fading",
   "scene": "faroe",
   "loc": null,
   "photo": "dy_nefrench",
   "place": "Berlin, New Hampshire",
   "photoPos": "50% 50%",
   "cards": [
    "Berlin, New Hampshire had its own French and 'Franglais'.",
    "A '2009' Berlin Dictionary had over 'seventy' contributors.",
    "School inspection days meant 'silent playgrounds' in Maine."
   ],
   "audio": {
    "file": "cache/audio/dying2/new_england_french.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO dying2 end
// AUTO dying3 start (tools/run_story.py, specs/dying3.json)
VIDEOS["dying3"] = {
 "title": "Dying Languages be like…",
 "part": "Part 3",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Mohawk",
   "wojak": "rv3_mohawk",
   "flag": "ca",
   "speakers": "~3,500",
   "scene": "faroe",
   "loc": null,
   "photo": "rv3_mohawk",
   "place": "Kahnawake across the St. Lawrence, Quebec",
   "photoPos": "50% 50%",
   "cards": [
    "Mohawk, or 'Kanien’kéha', has about '3,500' speakers in Quebec, Ontario and New York.",
    "Few 'first-language' speakers are left, and most of them are 'elders'.",
    "Since '1979' the 'Akwesasne Freedom School' has fought to keep it alive."
   ],
   "audio": {
    "file": "cache/audio/dying3/mohawk.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Michif",
   "wojak": "rv3_michif",
   "flag": "ca",
   "speakers": "~1,500",
   "scene": "faroe",
   "loc": null,
   "photo": "rv3_michif2",
   "place": "Batoche, the Métis heartland, Saskatchewan",
   "photoPos": "50% 50%",
   "cards": [
    "Michif mixes 'French' nouns with 'Cree' verbs in the same sentence.",
    "It grew among the 'Métis', families of French fur traders and Cree and Ojibwe women.",
    "Only '1,485' people in Canada can hold a conversation in it, most as a 'second language'."
   ],
   "audio": {
    "file": "cache/audio/dying3/michif.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Kashubian",
   "wojak": "rv3_kashubian",
   "flag": "pl",
   "speakers": "~88,000",
   "scene": "faroe",
   "loc": null,
   "photo": "rv3_kashubian",
   "place": "Lake Ostrzyckie from Wieżyca, Kashubia",
   "photoPos": "50% 50%",
   "cards": [
    "Kashubian is spoken near 'Gdańsk', on Poland’s Baltic coast.",
    "People using it at home fell from '108,000' in 2011 to '87,600' in 2021.",
    "Under communist rule it was kept out of 'schools'; it became a 'regional language' only in 2005."
   ],
   "audio": {
    "file": "cache/audio/dying3/kashubian.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Lushootseed",
   "wojak": "rv3_lushootseed",
   "flag": "us",
   "speakers": "0 native",
   "scene": "faroe",
   "loc": null,
   "photo": "rv3_lushootseed",
   "place": "Puget Sound and the Olympic Mountains, Seattle",
   "photoPos": "50% 50%",
   "cards": [
    "Lushootseed is the language of 'Puget Sound', where Seattle stands today.",
    "Its last fully fluent heritage speaker, 'Vi Hilbert', died in '2008'.",
    "Today it lives mostly in 'ceremonies', with about '470' second-language speakers."
   ],
   "audio": {
    "file": "cache/audio/dying3/lushootseed.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO dying3 end
// AUTO understand3 start (tools/run_story.py, specs/understand3.json)
VIDEOS["understand3"] = {
 "title": "Languages English Speakers Can Almost Understand",
 "part": "Part 3",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#2e86de",
 "items": [
  {
   "name": "Yorkshire Dialect",
   "wojak": "u3_yorks",
   "flag": "gb-eng",
   "speakers": "~5 million",
   "scene": "faroe",
   "loc": null,
   "photo": "u3_yorkshire",
   "place": "Arncliffe, Yorkshire Dales, England",
   "photoPos": "50% 50%",
   "cards": [
    "Yorkshire dialect, or 'Tyke', is spoken in Yorkshire, in the north of England. James is from 'Sheffield'.",
    "'Tha' means 'you', just like the old 'thou', and 'me mam' means 'my mum'.",
    "He said: 'We’re coming to the end of the semester. I need to think about Christmas presents now. I was just texting my mum, and she says: what do you want for Christmas?'"
   ],
   "audio": {
    "file": "cache/audio/understand3/yorkshire_dialect.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Singlish",
   "wojak": "u3_singlish",
   "flag": "sg",
   "speakers": "~4 million",
   "scene": "faroe",
   "loc": null,
   "photo": "u3_singapore",
   "place": "Toa Payoh, Singapore",
   "photoPos": "50% 50%",
   "cards": [
    "Singlish is the everyday English of 'Singapore', mixed with 'Malay' and Chinese languages like 'Hokkien'.",
    "In 2000 the government even launched a campaign against it: the 'Speak Good English Movement'.",
    "He said: 'We jumped over the gate and went to the shopping mall, but the mall is like 1 or 2 km from our school. While we were walking, our DM was having his lunch there.' The 'DM' is the school’s discipline master."
   ],
   "audio": {
    "file": "cache/audio/understand3/singlish.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Krio",
   "wojak": "u3_krio",
   "flag": "sl",
   "speakers": "~8 million",
   "scene": "faroe",
   "loc": null,
   "photo": "u3_freetown",
   "place": "Freetown, Sierra Leone",
   "photoPos": "50% 50%",
   "cards": [
    "Krio is spoken by '96%' of people in Sierra Leone, but only about '100,000' have it as their first language.",
    "Its first speakers were freed slaves from the 'West Indies', the 'United States' and Britain who settled in 'Freetown'.",
    "Francis survived Ebola. He said: 'That was the day I told my wife I was not feeling well. After two days I decided to go to the camp. That very day, my wife told me she was not well.'"
   ],
   "audio": {
    "file": "cache/audio/understand3/krio.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "East Frisian Low Saxon",
   "wojak": "u3_tido",
   "flag": "de",
   "speakers": "~200,000",
   "scene": "faroe",
   "loc": null,
   "photo": "u3_greetsiel",
   "place": "Greetsiel, East Frisia, Germany",
   "photoPos": "50% 50%",
   "cards": [
    "East Frisian Low Saxon is the 'Low German' of East Frisia, on Germany’s 'North Sea' coast.",
    "It grew on top of an old 'Frisian' language, the family that is English’s closest relative on the continent.",
    "He said: 'My name is Tido, I’m 20 years old and I come from East Frisia.' Numbers like 'twintig' (twenty) sound almost English."
   ],
   "audio": {
    "file": "cache/audio/understand3/east_frisian_low_saxon.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Plautdietsch",
   "wojak": "u3_plaut_f",
   "flag": "mx",
   "speakers": "~400,000",
   "scene": "faroe",
   "loc": null,
   "photo": "u3_mennonite",
   "place": "A Mennonite colony in Mexico",
   "photoPos": "50% 50%",
   "cards": [
    "Plautdietsch is the Low German of the 'Mennonites': about '400,000' people speak it, mostly in the Americas.",
    "It reached North America in '1873', and today it is heard from 'Kansas' and Manitoba to Mexico, Belize and Bolivia.",
    "This girl lives in a Mennonite colony in Mexico. She said: 'Second, I have very cute animals.' Then she introduces her two pets, 'Bella' and 'Bambi'."
   ],
   "audio": {
    "file": "cache/audio/understand3/plautdietsch.wav",
    "start": 0,
    "voice": "f"
   }
  }
 ],
 "reveal": true
};
// AUTO understand3 end

VIDEOS["easiest1"] = {
 "title": "Easiest Languages be like…",
 "part": "Part 1",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#27ae60",
 "items": [
  {
   "name": "Spanish",
   "wojak": "e1_es",
   "flag": "es",
   "speakers": "~600 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_spain",
   "place": "Toledo, Spain",
   "photoPos": "50% 50%",
   "cards": [
    "Spanish is spelled the way it sounds: it has just '5' vowel sounds, English has more than '12'.",
    "The US Foreign Service Institute puts it in its easiest group for English speakers: about '24 weeks' of study.",
    "Andrea is from Guatemala. She said: 'My name is Andrea Ixchiu. I am a Maya K’iche’ woman from Totonicapán, Guatemala, a human rights activist and a community reporter.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/spanish.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Norwegian",
   "wojak": "e1_no",
   "flag": "no",
   "speakers": "~5 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_norway",
   "place": "Geirangerfjord, Norway",
   "photoPos": "50% 50%",
   "cards": [
    "Norwegian verbs never change for the person: 'jeg er, du er, han er' means 'I am, you are, he is'.",
    "Thousands of words are shared with English through Old Norse: 'egg', 'sky' and 'window' came from the Vikings.",
    "Emily is from the US. She said: 'It was hard to talk to my family, because they don’t speak perfect English. But I thought I would learn Norwegian, so my aunt helped me.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/norwegian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Swahili",
   "wojak": "e1_sw",
   "flag": "tz",
   "speakers": "~100 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_tanzania",
   "place": "Stone Town, Zanzibar, Tanzania",
   "photoPos": "50% 50%",
   "cards": [
    "Swahili is read exactly as it is written, and the stress almost always falls on the 'second-to-last' syllable.",
    "Its verbs are built like Lego: 'ni-li-soma' is 'I-past-read', so 'I read'.",
    "Iddy is from Tanzania. He said: 'Tanzania is a country I love. We love people, and we love being with our friends.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/swahili.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Indonesian",
   "wojak": "e1_id",
   "flag": "id",
   "speakers": "~250 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_indonesia",
   "place": "Tegallalang rice terraces, Bali, Indonesia",
   "photoPos": "50% 50%",
   "cards": [
    "Indonesian has no verb tenses: 'saya makan' can mean 'I eat', 'I ate' or 'I will eat'.",
    "To make a plural you just say the word twice: 'buku' is book, 'buku-buku' is books.",
    "She said: 'Hello, how are you? My name is Nila, I’m from Indonesia and now I live in the Netherlands. Indonesia is very rich in cultures, languages and peoples.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/indonesian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Afrikaans",
   "wojak": "e1_af",
   "flag": "za",
   "speakers": "~7 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_southafrica",
   "place": "Table Mountain, Cape Town, South Africa",
   "photoPos": "50% 50%",
   "cards": [
    "Afrikaans verbs never change: 'ek is, jy is, hy is' means 'I am, you are, he is'.",
    "It has no grammatical gender: every 'the' is just 'die'.",
    "Alaric teaches linguistics in 'South Korea'. He said: 'Today I’m going to talk about the difference between Afrikaans and Dutch, and where the words come from.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/afrikaans.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Esperanto",
   "wojak": "e1_eo",
   "flag": null,
   "speakers": "~100,000",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_esperanto",
   "place": "Zamenhof monument, Białystok, Poland",
   "photoPos": "50% 50%",
   "cards": [
    "Esperanto was invented in '1887' to be easy: it has no irregular verbs at all.",
    "Every noun ends in '-o' and every adjective in '-a': 'bona amiko' is 'good friend'.",
    "Joshi lives in California: 'I learned Esperanto when I was 14, so I’ve been speaking it for almost nine years.'"
   ],
   "audio": {
    "file": "cache/audio/easiest1/esperanto.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Toki Pona",
   "wojak": "e1_tp",
   "flag": null,
   "speakers": "a few thousand",
   "scene": "faroe",
   "loc": null,
   "photo": "e1_tokipona",
   "place": "Toronto, Canada",
   "photoPos": "50% 50%",
   "cards": [
    "Toki Pona was created in '2001' by Sonja Lang and has only about '137' words.",
    "It uses just '14' letters, so 'jan' means person and 'jan pona' means friend: a 'good person'.",
    "'toki, mi jan Lakuse' means 'hi, I’m Lakuse'. They are in 'ma Kalipolinia', California, looking at a fish pond."
   ],
   "audio": {
    "file": "cache/audio/easiest1/toki_pona.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO easiest1 end
// AUTO easiest1b start (tools/run_story.py, specs/easiest1b.json)
VIDEOS["easiest1b"] = {
 "title": "Easiest Languages be like…",
 "part": "Part 1",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#27ae60",
 "items": [
  {
   "name": "Cumbrian",
   "wojak": "e1b_cu",
   "flag": "gb-eng",
   "speakers": "no official count",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_cumbria",
   "place": "Ullswater, Lake District, England",
   "photoPos": "50% 50%",
   "cards": [
    "Shepherds still count sheep 'yan, tyan, tethera'.",
    "'Aa’s gān yam' means 'I’m going home'.",
    "Its biggest influence came from 'Old Norse' settlers."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/cumbrian.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Haalterts",
   "wojak": "e1b_ha",
   "flag": "be",
   "speakers": "one village",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_haaltert",
   "place": "Haaltert, Belgium",
   "photoPos": "50% 50%",
   "cards": [
    "It is a kind of 'Brabantian' Dutch, spoken in the Belgian village of Haaltert.",
    "'Pertang' means 'nevertheless'.",
    "A vet is a 'pèjeremiejester'."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/haalterts.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Chiac",
   "wojak": "e1b_ch",
   "flag": "ca",
   "speakers": "no official count",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_shediac",
   "place": "Shediac, New Brunswick, Canada",
   "photoPos": "50% 50%",
   "cards": [
    "It mixes 'French' and 'English', even inside one sentence.",
    "Its name likely comes from the town of 'Shediac'.",
    "It even has its own cartoon superhero: 'Acadieman'."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/chiac.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Triestine",
   "wojak": "e1b_tr",
   "flag": "it",
   "speakers": "no official count",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_trieste",
   "place": "Piazza Unità d’Italia, Trieste, Italy",
   "photoPos": "50% 50%",
   "cards": [
    "It replaced the old 'Tergestine' language of Trieste by the 1800s.",
    "'Piròn', the word for fork, comes from 'Greek'.",
    "Trieste flew 'six different flags' in the 20th century."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/triestine.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Aromanian",
   "wojak": "e1b_ar",
   "flag": "mk",
   "speakers": "~250,000",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_krusevo",
   "place": "Kruševo, North Macedonia",
   "photoPos": "50% 50%",
   "cards": [
    "It is a cousin of Romanian spoken across the Balkans, also called 'Vlach'.",
    "Like Greek and Albanian, it has 'no infinitive' verb form.",
    "It has been an official language in 'Kruševo' since 2006."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/aromanian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Chavacano",
   "wojak": "e1b_cv",
   "flag": "ph",
   "speakers": "~600,000",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_zamboanga",
   "place": "Paseo del Mar, Zamboanga City, Philippines",
   "photoPos": "50% 50%",
   "cards": [
    "It is the only 'Spanish-based creole' in Asia.",
    "Its words come mostly from 'Spanish', its grammar from Philippine languages.",
    "Its name comes from a Spanish word for 'poor taste'."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/chavacano.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Banjar",
   "wojak": "e1b_bj",
   "flag": "id",
   "speakers": "~4 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e1b_banjarmasin",
   "place": "Lok Baintan floating market, South Kalimantan, Indonesia",
   "photoPos": "50% 50%",
   "cards": [
    "It is the everyday 'common language' of South Kalimantan, on Borneo.",
    "Like Malay, it has 'no verb tenses' to learn.",
    "It has no 'e' or 'o' sounds: kréték becomes 'karitik'."
   ],
   "audio": {
    "file": "cache/audio/easiest1b/banjar.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO easiest1b end
// AUTO easiest2 start (tools/run_story.py, specs/easiest2.json)
VIDEOS["easiest2"] = {
 "title": "Easiest Languages be like…",
 "part": "Part 2",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#27ae60",
 "items": [
  {
   "name": "Bavarian",
   "wojak": "e2_ba",
   "flag": "de",
   "speakers": "~14 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_konigssee",
   "place": "Königssee, Bavaria, Germany",
   "photoPos": "50% 50%",
   "cards": [
    "'Servus' means both 'hello' and 'goodbye'.",
    "People greet each other with 'Grüß Gott', 'greet God'.",
    "It is also spoken in most of 'Austria' and in South Tyrol."
   ],
   "audio": {
    "file": "cache/audio/easiest2/bavarian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Swabian",
   "wojak": "e2_sw",
   "flag": "hu",
   "speakers": "~800,000",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_perbal2",
   "place": "Perbál, Hungary",
   "photoPos": "50% 50%",
   "cards": [
    "Her family are 'Danube Swabians', Germans who settled Hungary in the 1700s.",
    "In Hungary it is simply called 'Sváb'.",
    "Swabian makes things small with '-le': a little house is a 'Häusle'."
   ],
   "audio": {
    "file": "cache/audio/easiest2/swabian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Silesian",
   "wojak": "e2_si",
   "flag": "pl",
   "speakers": "~500,000",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_nikiszowiec",
   "place": "Nikiszowiec, Katowice, Poland",
   "photoPos": "50% 50%",
   "cards": [
    "It is a 'West Slavic' language, close to Polish.",
    "It borrowed many 'German' words: 'ajnfach' means 'simply'.",
    "In 2024 Poland’s parliament voted to recognise it, but the president 'vetoed' it."
   ],
   "audio": {
    "file": "cache/audio/easiest2/silesian.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Abruzzese",
   "wojak": "e2_ab",
   "flag": "it",
   "speakers": "~1.3 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_crecchio",
   "place": "Crecchio, Abruzzo, Italy",
   "photoPos": "50% 50%",
   "cards": [
    "It is a kind of 'Neapolitan', the language of southern Italy.",
    "It has been written down since at least the '16th century'.",
    "Vowels at the ends of words fade to a soft 'uh' sound."
   ],
   "audio": {
    "file": "cache/audio/easiest2/abruzzese.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Bicolano",
   "wojak": "e2_bi",
   "flag": "ph",
   "speakers": "~2.5 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_cagsawa",
   "place": "Cagsawa Ruins and Mayon Volcano, Albay, Philippines",
   "photoPos": "50% 50%",
   "cards": [
    "It is spoken on the 'Bicol Peninsula', home of Mayon Volcano.",
    "'Dios mabalos', from Spanish 'Dios', means 'thank you'.",
    "It sits in a chain of related languages called 'Bisakol'."
   ],
   "audio": {
    "file": "cache/audio/easiest2/bicolano.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Palembangnese",
   "wojak": "e2_pa",
   "flag": "id",
   "speakers": "~3 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_palembang3",
   "place": "Ampera Bridge, Palembang, Indonesia",
   "photoPos": "50% 50%",
   "cards": [
    "It is a kind of 'Malay', also called Palembang Malay.",
    "Its polite style, 'Bebaso', borrowed many 'Javanese' words.",
    "Palembang was the heart of the old 'Srivijaya' empire."
   ],
   "audio": {
    "file": "cache/audio/easiest2/palembangnese.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Haryanvi",
   "wojak": "e2_ha",
   "flag": "in",
   "speakers": "~13 million",
   "scene": "faroe",
   "loc": null,
   "photo": "e2_haryana",
   "place": "Rural Haryana, India",
   "photoPos": "50% 50%",
   "cards": [
    "It is a close cousin of 'Hindi', spoken all around Delhi.",
    "Where Hindi says 'hai' (is), Haryanvi often says 'se'.",
    "It has no official status, even in its home state of 'Haryana'."
   ],
   "audio": {
    "file": "cache/audio/easiest2/haryanvi.wav",
    "start": 0,
    "voice": "f"
   }
  }
 ]
};
// AUTO easiest2 end
// AUTO dying4 start (tools/run_story.py, specs/dying4.json)
VIDEOS["dying4"] = {
 "title": "Dying Languages be like…",
 "part": "Part 4",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Emilian",
   "wojak": "d4_emilian",
   "flag": "it",
   "speakers": "~460,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_modena",
   "place": "Modena, Emilia-Romagna, Italy",
   "photoPos": "50% 50%",
   "cards": [
    "Since '2015', UNESCO lists Emilian as 'definitely endangered'.",
    "Bologna’s dialect has '16' stressed vowels.",
    "It was mostly 'unwritten' until the late 20th century."
   ],
   "audio": {
    "file": "cache/audio/dying4/emilian.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Ossetian",
   "wojak": "d4_ossetian",
   "flag": "ru",
   "speakers": "~490,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_dargavs",
   "place": "Dargavs Valley, North Ossetia, Russia",
   "photoPos": "50% 50%",
   "cards": [
    "Ossetian is the last living 'Scythian' language.",
    "Its alphabet has a letter found nowhere else in Cyrillic: 'Æ'.",
    "UNESCO lists Ossetian as 'vulnerable'."
   ],
   "audio": {
    "file": "cache/audio/dying4/ossetian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Karbi",
   "wojak": "d4_karbi",
   "flag": "in",
   "speakers": "~500,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_karbi",
   "place": "Karbi Anglong, Assam, India",
   "photoPos": "50% 50%",
   "cards": [
    "UNESCO lists Karbi as 'vulnerable'.",
    "It was first written down in '1878', by a missionary.",
    "Karbi has 'tones': one syllable can carry three meanings."
   ],
   "audio": {
    "file": "cache/audio/dying4/karbi.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Sakapulteko",
   "wojak": "d4_sakapulteko",
   "flag": "gt",
   "speakers": "~6,500",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_sacapulas",
   "place": "Río Negro near Sacapulas, Guatemala",
   "photoPos": "50% 50%",
   "cards": [
    "Only about '6,500' people speak Sakapulteko.",
    "It is a close cousin of Kʼicheʼ, a 'Mayan' language.",
    "Many young parents speak it, but most kids grow up speaking only 'Spanish'."
   ],
   "audio": {
    "file": "cache/audio/dying4/sakapulteko.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Kumaoni",
   "wojak": "d4_kumaoni",
   "flag": "in",
   "speakers": "~2 million",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_ranikhet",
   "place": "Ranikhet, Kumaon, India",
   "photoPos": "50% 50%",
   "cards": [
    "UNESCO lists Kumaoni as 'unsafe', its lowest endangered level.",
    "A copper plate from '989 CE' already has Kumaoni words.",
    "The first Kumaoni film, 'Megha Aa', came out in 1987."
   ],
   "audio": {
    "file": "cache/audio/dying4/kumaoni.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Bazigar",
   "wojak": "d4_bazigar",
   "flag": "in",
   "speakers": "~58,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_punjab3",
   "place": "Village in Punjab, India",
   "photoPos": "50% 50%",
   "cards": [
    "The Bazigars were once 'nomadic' acrobats and performers.",
    "Linguists still can’t agree which 'family' it belongs to.",
    "Younger Bazigars switch to 'Punjabi' and Hindi."
   ],
   "audio": {
    "file": "cache/audio/dying4/bazigar.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Ju|’hoan",
   "wojak": "d4_juhoan",
   "flag": "na",
   "speakers": "~4,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d4_nyaenyae",
   "place": "Nyae Nyae, Namibia",
   "photoPos": "50% 50%",
   "cards": [
    "Ju|’hoan has '48' click consonants.",
    "It has '4' tones, from very high to very low.",
    "In about 50 years it has had '3' different alphabets."
   ],
   "audio": {
    "file": "cache/audio/dying4/ju_hoan.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO dying4 end
// AUTO lastrec start (tools/run_story.py, specs/lastrec.json)
VIDEOS["lastrec"] = {
 "title": "The Last Recordings of Dying Languages",
 "part": "",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "last speaker died",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Yahi",
   "wojak": "lr_ishi",
   "flag": "us",
   "speakers": "1916",
   "scene": "faroe",
   "loc": null,
   "photo": "lr_deercreek",
   "place": "Deer Creek, Ishi's homeland, California",
   "photoPos": "50% 55%",
   "cards": [
    "This is 'Ishi', the last speaker of Yahi, recorded around '1911'.",
    "'Ishi' means 'man': Yahi custom forbade saying your own name.",
    "He spent his last '5' years living at a museum in San Francisco."
   ],
   "audio": {
    "file": "cache/audio/lastrec/yahi.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Tasmanian",
   "wojak": "lr_fanny",
   "flag": "au",
   "speakers": "1905",
   "scene": "faroe",
   "loc": null,
   "photo": "lr_huon",
   "place": "Huon Valley, Tasmania, Australia",
   "photoPos": "50% 50%",
   "cards": [
    "'Fanny Cochrane Smith' is called the last fluent speaker of a 'Tasmanian' language.",
    "She sang these songs into an Edison phonograph in '1903'.",
    "In '2017' her recordings joined Australia’s 'Memory of the World' register."
   ],
   "audio": {
    "file": "cache/audio/lastrec/tasmanian.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Rumsen",
   "wojak": "lr_soto",
   "flag": "us",
   "speakers": "1939",
   "scene": "faroe",
   "loc": null,
   "photo": "lr_carmel",
   "place": "Carmel Mission, Monterey Bay, California",
   "photoPos": "50% 50%",
   "cards": [
    "'Maria Viviena Soto', born in '1823', tells a coyote myth.",
    "Alfred Kroeber recorded her on a wax cylinder in '1902'.",
    "The last fluent speaker, 'Isabel Meadows', died in '1939'."
   ],
   "audio": {
    "file": "cache/audio/lastrec/rumsen.wav",
    "start": 0,
    "voice": "f"
   }
  },
  {
   "name": "Salinan",
   "wojak": "lr_pedro",
   "flag": "us",
   "speakers": "1958",
   "scene": "faroe",
   "loc": null,
   "photo": "lr_sanantonio",
   "place": "Mission San Antonio de Padua, California",
   "photoPos": "50% 50%",
   "cards": [
    "This is 'Pedro Encinales', one of the last Salinan speakers.",
    "J. Alden Mason recorded him in December '1910'.",
    "Salinan has had no native speakers since '1958'."
   ],
   "audio": {
    "file": "cache/audio/lastrec/salinan.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Nicoleño",
   "wojak": "lr_fernando",
   "flag": "us",
   "speakers": "1853",
   "scene": "faroe",
   "loc": null,
   "photo": "lr_sannicolas",
   "place": "San Nicolas Island, California",
   "photoPos": "50% 50%",
   "cards": [
    "'Juana Maria' lived alone on San Nicolas Island for '18' years.",
    "She died in '1853', and nobody could understand her language.",
    "'Fernando Librado' sings her song here, recorded in '1913'."
   ],
   "audio": {
    "file": "cache/audio/lastrec/nicoleño.wav",
    "start": 0,
    "voice": "m"
   }
  }
 ]
};
// AUTO lastrec end
// AUTO dying5 start (tools/run_story.py, specs/dying5.json)
VIDEOS["dying5"] = {
 "title": "Dying Languages be like…",
 "part": "Part 5",
 "layout": "story",
 "fullClip": true,
 "counterLabel": "speakers",
 "accent": "#7a1f2b",
 "items": [
  {
   "name": "Tének",
   "wojak": "d5_tenek",
   "flag": "mx",
   "speakers": "~200,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_tamul",
   "place": "Cascada de Tamul, Huasteca, Mexico",
   "photoPos": "50% 50%",
   "cards": [
    "Tének is cut off from every other 'Mayan' language, far to the south.",
    "Its only close relative, 'Chicomuceltec', died out by the 1980s.",
    "It is spoken in the 'Huasteca', across San Luis Potosí and Veracruz."
   ],
   "audio": {
    "file": "cache/audio/dying5/tének.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Barwe",
   "wojak": "d5_barwe",
   "flag": "mz",
   "speakers": "~17,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_zambezi",
   "place": "Zambezi Valley, Mozambique",
   "photoPos": "50% 50%",
   "cards": [
    "Barwe is spoken in central Mozambique, near the 'Zimbabwe' border.",
    "Zimbabwe’s 2013 constitution lists it among '16' official languages.",
    "It belongs to the 'Sena' group of languages along the Zambezi valley."
   ],
   "audio": {
    "file": "cache/audio/dying5/barwe.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Subiya",
   "wojak": "d5_subiya",
   "flag": "na",
   "speakers": "~31,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_katima",
   "place": "Zambezi River, Katima Mulilo, Namibia",
   "photoPos": "50% 50%",
   "cards": [
    "Subiya is spoken where 'Namibia', Botswana and Zambia meet.",
    "It is a Bantu language closely related to 'Tonga' of Zambia.",
    "Many young speakers switch to 'Lozi', the language taught in schools."
   ],
   "audio": {
    "file": "cache/audio/dying5/subiya.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Zom",
   "wojak": "d5_zom",
   "flag": "mm",
   "speakers": "~82,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_tedim",
   "place": "Tedim, Chin State, Myanmar",
   "photoPos": "50% 50%",
   "cards": [
    "'Zomi' means 'Zo people': in Zom, 'mi' is the word for people.",
    "Myanmar officially counts it as just one dialect of 'Chin'.",
    "It is also spoken across the border in India’s 'Manipur' state."
   ],
   "audio": {
    "file": "cache/audio/dying5/zom.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Twents",
   "wojak": "d5_twents",
   "flag": "nl",
   "speakers": "~62,000",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_twente",
   "place": "Twente, Netherlands",
   "photoPos": "50% 50%",
   "cards": [
    "Twents is spoken in 'Twente', in the far east of the Netherlands.",
    "It is a 'Low Saxon' language, closer to northern German than to Dutch.",
    "The Netherlands recognised Low Saxon under a European 'charter' in 1996."
   ],
   "audio": {
    "file": "cache/audio/dying5/twents.wav",
    "start": 0,
    "voice": "m"
   }
  },
  {
   "name": "Mwotlap",
   "wojak": "d5_mwotlap",
   "flag": "vu",
   "speakers": "~2,100",
   "scene": "faroe",
   "loc": null,
   "photo": "d5_gaua",
   "place": "Banks Islands, Vanuatu",
   "photoPos": "50% 50%",
   "cards": [
    "Mwotlap is spoken on 'Motalava' and nearby isles of the Banks Islands.",
    "Vanuatu has over '100' languages, the most per person on Earth.",
    "Its sister language 'Volow' has almost no speakers left."
   ],
   "audio": {
    "file": "cache/audio/dying5/mwotlap.wav",
    "start": 0,
    "voice": "f"
   }
  }
 ]
};
// AUTO dying5 end
