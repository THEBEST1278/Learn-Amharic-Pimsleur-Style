// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Many words are built from a root and small pieces on the front and the end (ቤት a house, ባለቤት the owner of the
// house: a wife or a husband). Others come from Ge'ez, the old language of Ethiopia that is still sung in
// church, and some from Arabic, Greek and Italian.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Amharic, guide, meaning of the piece]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, with any ending after them.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "አመሰግናለሁ": { en: "thank you", parts: [["አመሰገነ", null, "he praised, he thanked"], ["-አለሁ", null, "I"]], note: "I praise. The same verb is in እግዚአብሔር ይመስገን, may God be praised." },
  "ለምን": { en: "why", parts: [["ለ", null, "for"], ["ምን", null, "what"]], note: "What for?" },
  "ከየት": { en: "from where", parts: [["ከ", null, "from"], ["የት", null, "where"]] },
  "ምናልባት": { en: "maybe", parts: [["ምን", null, "what"], ["አልባት", null, "perhaps"]] },
  "እግዚአብሔር": { en: "God", parts: [["እግዚእ", null, "Lord (Ge'ez)"], ["ብሔር", null, "a land, a people"]], note: "The Lord of the land. Ge'ez is the old language of Ethiopia, still sung in church." },
  "መጽሐፍ": { en: "a book", parts: [["መ-", null, "(a thing for)"], ["ጻፈ", null, "he wrote"]], note: "A thing for writing in." },
  "መውጫው": { en: "the exit", parts: [["መ-", null, "(a place for)"], ["ወጣ", null, "he went out"], ["-ው", null, "the"]], note: "The place for going out. መግቢያ is the place for going in." },
  "መድኃኒት": { en: "medicine", parts: [["መ-", null, "(a thing for)"], ["ዳነ", null, "he was healed"]], note: "A thing for getting well." },
  "መልእክት": { en: "a message", parts: [["መ-", null, "(a thing)"], ["ላከ", null, "he sent"]], note: "A thing that is sent." },
  "ባለቤቴ": { en: "my wife; my husband", parts: [["ባለ", null, "the owner of"], ["ቤት", null, "a house"], ["-ኤ", null, "my"]], note: "The owner of my house." },
  "ቤተሰቤ": { en: "my family", parts: [["ቤት", null, "a house"], ["ሰብ", null, "people (Ge'ez)"], ["-ኤ", null, "my"]], note: "The people of my house." },
  "ጓደኛዬ": { en: "my friend", parts: [["ጓደኛ", null, "a friend"], ["-ዬ", null, "my"]] },
  "ተማሪ": { en: "a student", parts: [["ተማረ", null, "he learned"], ["-ሪ", null, "one who"]], note: "One who learns." },
  "እሁድ": { en: "Sunday", parts: [["አሐዱ", null, "one (Ge'ez)"]], note: "Day one of the week." },
  "ሰኞ": { en: "Monday", parts: [["ሰኑይ", null, "second (Ge'ez)"]], note: "The second day." },
  "ማክሰኞ": { en: "Tuesday", parts: [["ማግስት", null, "the day after"], ["ሰኞ", null, "Monday"]], note: "The day after Monday." },
  "ረቡዕ": { en: "Wednesday", parts: [["ረቡዕ", null, "fourth (Ge'ez)"]], note: "The fourth day. አራት, four, is the same root." },
  "ሐሙስ": { en: "Thursday", parts: [["ሐሙስ", null, "fifth (Ge'ez)"]], note: "The fifth day. አምስት, five, is the same root." },
  "ዓርብ": { en: "Friday", parts: [["ዐርብ", null, "evening, eve (Ge'ez)"]], note: "The eve of the Sabbath." },
  "ቅዳሜ": { en: "Saturday", parts: [["ቀዳሚት", null, "the first, the foremost (Ge'ez)"]], note: "The foremost of days: the old Sabbath, which Ethiopian Christians kept as well as Sunday." },
  "ሰማያዊ": { en: "blue", parts: [["ሰማይ", null, "the sky"], ["-አዊ", null, "(like, of)"]], note: "Sky-like." },
  "ሃያ": { en: "twenty", parts: [["ዕሥራ", null, "twenty (Ge'ez)"]], note: "Worn down so far that nothing of the old word is left to see." },
  "ፈረንጅ": { en: "a foreigner from the west", parts: [["franj", null, "Arabic: the Franks"]], note: "From the Franks, the crusaders. Children in the countryside call it after you, and mean no harm." },
  "ማኪያቶ": { en: "a macchiato", parts: [["macchiato", null, "Italian: stained"]], note: "Coffee stained with milk, or in Addis Ababa, milk stained with coffee." },
  "ፌርማታው": { en: "the stop", parts: [["fermata", null, "Italian: a stop"], ["-ው", null, "the"]], note: "Italy held the country for five years, from 1936 to 1941, and left it coffee machines, pasta and bus stops." },
  "ቻው": { en: "bye", parts: [["ciao", null, "Italian: hi; bye"]], note: "In Ethiopia it is only bye." },
  "ፋሲካ": { en: "Easter", parts: [["pascha", null, "Greek: Passover, Easter"]], note: "Ethiopia has been Christian since the fourth century, when its first bishop came speaking Greek." },
  "ገና": { en: "Christmas; still", parts: [["genna", null, "Greek: a birth"]], note: "Two words that look the same. Christmas has a held n, genna; still and yet are gena." },
  "ጥምቀት": { en: "Timkat, Epiphany", parts: [["ተጠመቀ", null, "he was baptised"]], note: "The baptism." },
  "አበባ": { en: "a flower", parts: [["አዲስ", null, "new"], ["አበባ", null, "a flower"]], note: "አዲስ አበባ, New Flower: Empress Taytu chose the name in 1886." },
  "ባሕር": { en: "a sea, a lake", parts: [["ባሕር", null, "a sea"], ["ዳር", null, "an edge"]], note: "ባሕር ዳር is the edge of the sea. The sea is Lake Tana." },
  "ላሊበላ": { en: "Lalibela", parts: [["ላል", null, "honey (Agaw)"], ["ይበላ", null, "he eats"]], note: "A king of the twelfth century. The story says a swarm of bees settled on him as a baby, and his mother cried out that the bees knew he would be king." },
  "ክርስቲያን": { en: "a Christian", parts: [["christianos", null, "Greek: of Christ"]], note: "ቤተ ክርስቲያን, a church, is a house of Christians." },
  "ሐኪም": { en: "a doctor", parts: [["hakīm", null, "Arabic: a wise one, a doctor"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "ቤት", en: "a house", words: [["ሽንት ቤት", null, "a toilet"], ["ወጥ ቤት", null, "a kitchen: stew house"], ["ምግብ ቤት", null, "a restaurant: food house"], ["ትምህርት ቤት", null, "a school: learning house"], ["ቡና ቤት", null, "a bar: coffee house"]] },
  { root: "ባለ", en: "the owner of", words: [["ባለቤት", null, "a wife, a husband: owner of the house"], ["ባለሱቅ", null, "a shopkeeper"], ["ባለሙያ", null, "an expert: owner of a skill"]] },
  { root: "-ኛ", en: "the language, the one who", words: [["አማርኛ", null, "Amharic"], ["እንግሊዝኛ", null, "English"], ["እርግጠኛ", null, "sure: one with certainty"], ["ስፖርተኛ", null, "an athlete"]] },
  { root: "ምን", en: "what", words: [["ለምን", null, "why: for what"], ["ምንም", null, "nothing, anything"], ["ምንድን", null, "what (is it)"], ["ምናልባት", null, "maybe"]] },
  { root: "ዚህ", en: "this", words: [["እዚህ", null, "here"], ["ከዚህ", null, "from here, than this"], ["ስለዚህ", null, "so: because of this"], ["ወደዚህ", null, "to this"]] },
  { root: "መ-", en: "a thing or place for", words: [["መጽሐፍ", null, "a book"], ["መውጫ", null, "an exit"], ["መግቢያ", null, "an entrance"], ["መኝታ", null, "a bed: a place for sleeping"]] },
  { root: "-አዊ", en: "of, like", words: [["ሰማያዊ", null, "blue: of the sky"], ["ኢትዮጵያዊ", null, "Ethiopian"], ["መንፈሳዊ", null, "spiritual: of the spirit"]] },
  { root: "-ና", en: "and", words: [["እናትና አባት", null, "mother and father"], ["ጨውና በርበሬ", null, "salt and chilli"], ["ሻይና ቡና", null, "tea and coffee"]] },
  { root: "from Italian", en: "words the Italians left", words: [["ማኪያቶ", null, "a macchiato"], ["ፌርማታ", null, "a bus stop"], ["ቻው", null, "bye"], ["ፓስታ", null, "pasta"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
