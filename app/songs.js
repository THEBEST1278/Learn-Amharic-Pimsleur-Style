// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Amharic), en (meaning), gloss: [English, Amharic] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "fidel",
    title: "በ ቡ ቢ ባ ቤ ብ ቦ",
    titleEn: "The seven shapes",
    artist: "A chant · the way every Ethiopian child learns to read",
    source: '',
    video: '',
    about: "In Ethiopia children learn the letters by chanting them, row by row, often out loud and all together. This is one row: b with each of the seven vowels, then a word with it.",
    sections: [
      { name: "The row", lines: [
        { th: "በ ቡ ቢ ባ", en: "be, bu, bee, ba,", gloss: [["be", "በ"], ["bu", "ቡ"], ["bee", "ቢ"], ["ba", "ባ"]] },
        { th: "ቤ ብ ቦ", en: "bé, b, bo.", gloss: [["bé", "ቤ"], ["b", "ብ"], ["bo", "ቦ"]] },
        { th: "ቡና፣ ቤት፣ ብር", en: "coffee, a house, birr", gloss: [["coffee", "ቡና"], ["a house", "ቤት"], ["birr", "ብር"]] },
      ] },
    ],
    words: [
      { id: "song-beg", en: "a sheep", th: "በግ።" },
      { id: "song-bota", en: "a place", th: "ቦታ።" },
    ],
  },
  {
    id: "eshururu",
    title: "እሹሩሩ",
    titleEn: "Hush, baby",
    artist: "Lullaby · traditional",
    source: yt("እሹሩሩ የልጆች መዝሙር"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Every Ethiopian mother sings it with a baby tied on her back, swaying from foot to foot. The first word is only a sound: hush, hush.",
    sections: [
      { name: "Verse", lines: [
        { th: "እሹሩሩ፣ እሹሩሩ", en: "hush, hush,", gloss: [["hush", "እሹሩሩ"]] },
        { th: "እሹሩሩ ልጄ", en: "hush, my child,", gloss: [["hush", "እሹሩሩ"], ["my child", "ልጄ"]] },
        { th: "እናትህ መጣች", en: "your mother has come", gloss: [["your mother", "እናትህ"], ["has come", "መጣች"]] },
        { th: "ዳቦ ይዛ መጣች", en: "she has come bringing bread", gloss: [["bread", "ዳቦ"], ["bringing", "ይዛ"], ["has come", "መጣች"]] },
      ] },
    ],
    words: [
      { id: "song-my-child", en: "my child", th: "ልጄ።" },
      { id: "song-bread", en: "bread", th: "ዳቦ።" },
    ],
  },
  {
    id: "abebayehosh",
    title: "አበባየሆሽ",
    titleEn: "I have seen flowers",
    artist: "New Year song · traditional",
    source: yt("አበባየሆሽ እንቁጣጣሽ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "On New Year's Day in September, girls in white go from house to house with yellow flowers, singing and clapping. One calls, and the others answer ለምለም, green and fresh.",
    sections: [
      { name: "Verse", lines: [
        { th: "አበባየሆሽ፣ ለምለም", en: "oh flowers! Fresh and green!", gloss: [["oh flowers", "አበባየሆሽ"], ["Fresh and green", "ለምለም"]] },
        { th: "ባልንጀሮቼ፣ ለምለም", en: "my companions! Fresh and green!", gloss: [["my companions", "ባልንጀሮቼ"], ["Fresh and green", "ለምለም"]] },
        { th: "ግቡ በተራ፣ ለምለም", en: "come in one by one! Fresh and green!", gloss: [["come in", "ግቡ"], ["one by one", "በተራ"], ["Fresh and green", "ለምለም"]] },
      ] },
    ],
    words: [
      { id: "song-flower", en: "a flower", th: "አበባ።" },
      { id: "song-green", en: "fresh and green", th: "ለምለም።" },
    ],
  },
  {
    id: "hoya",
    title: "ሆያ ሆዬ",
    titleEn: "Hoya hoye",
    artist: "Boys' song for the feast of Buhe · traditional",
    source: yt("ሆያ ሆዬ ቡሄ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "In August boys go from door to door with sticks, beating the ground and singing until someone gives them bread. The leader sings a line, and everyone shouts ሆ, ho!",
    sections: [
      { name: "Verse", lines: [
        { th: "ሆያ ሆዬ፣ ሆ!", en: "hoya hoye, ho!", gloss: [["hoya", "ሆያ"], ["hoye", "ሆዬ"], ["ho", "ሆ"]] },
        { th: "እዚያ ማዶ ጭስ ይጨሳል", en: "over there across the valley, smoke is rising", gloss: [["over there", "እዚያ"], ["across the valley", "ማዶ"], ["smoke", "ጭስ"], ["is rising", "ይጨሳል"]] },
        { th: "አጋፋሪ ይደግሳል", en: "the master of the feast is giving a feast", gloss: [["the master of the feast", "አጋፋሪ"], ["is giving a feast", "ይደግሳል"]] },
      ] },
    ],
    words: [
      { id: "song-smoke", en: "smoke", th: "ጭስ።" },
      { id: "song-feast", en: "a feast", th: "ድግስ።" },
    ],
  },
  {
    id: "mezmur",
    title: "እግዚአብሔር እረኛዬ ነው",
    titleEn: "The Lord is my shepherd (Psalm 23)",
    artist: "Psalm 23 · from the old Amharic Bible",
    source: yt("መዝሙረ ዳዊት 23 እግዚአብሔር እረኛዬ ነው"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first two verses of the Psalm, in the solemn Amharic of church. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "እግዚአብሔር እረኛዬ ነው", en: "the Lord is my shepherd,", gloss: [["the Lord", "እግዚአብሔር"], ["my shepherd", "እረኛዬ"], ["is", "ነው"]] },
        { th: "የሚያሳጣኝም የለም", en: "I shall want for nothing.", gloss: [["want", "የሚያሳጣኝም"], ["nothing", "የለም"]] },
        { th: "በለመለመ መስክ ያሳድረኛል", en: "He makes me rest in green pastures,", gloss: [["green", "በለመለመ"], ["pastures", "መስክ"], ["makes me rest", "ያሳድረኛል"]] },
        { th: "በዕረፍት ውኃ ዘንድ ይመራኛል", en: "he leads me beside still waters.", gloss: [["still", "በዕረፍት"], ["waters", "ውኃ"], ["beside", "ዘንድ"], ["leads me", "ይመራኛል"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "እረኛ።" },
      { id: "song-field", en: "a green field", th: "መስክ።" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
