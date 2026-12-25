// The Amharic script (ፊደል fidel), for the Letters tab. It is written left to right. Each sign is a consonant with
// its vowel: one letter has seven shapes, one for each vowel (በ be, ቡ bu, ቢ bee, ባ ba, ቤ bé, ብ b, ቦ bo), and the
// changes are much the same from letter to letter. So the first group teaches the seven shapes on one letter,
// and the rest one letter a card. On a card for a letter, all its shapes light up in the example (app/lang.js: part).
//
// Each item is one letter.
//   th      – the letter, shown big on screen (two letters said the same are shown together: ሰ ሠ)
//   name    – what the Amharic voice says for it: the letter in its first shape (በ)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel' (one of the seven shapes), 'cons', 'pop' (an ejective), 'extra' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "shapes", title: "Letters 1 · One letter, seven shapes",
        items: [
          S("vowel", "በ", "በ", "e", "Every Amharic letter is a consonant and a vowel together. This is be, the plain first shape: its e is quick and flat, between the e of bet and the a of about", ex("በግ", "a sheep")),
          S("vowel", "ቡ", "ቡ", "u", "A little stroke on the right side, in the middle, makes the second shape: bu, as in boot", ex("ቡና", "coffee")),
          S("vowel", "ቢ", "ቢ", "ee", "The stroke at the foot of the right leg makes the third shape: bee", ex("ቢራ", "beer")),
          S("vowel", "ባ", "ባ", "a", "One leg grows longer, or the others get shorter: the fourth shape, ba, as in father", ex("ባንክ", "a bank")),
          S("vowel", "ቤ", "ቤ", "é", "A small ring at the foot makes the fifth shape: bé, the e of café", ex("ቤት", "a house")),
          S("vowel", "ብ", "ብ", "–, i", "The sixth shape has a kink in it, a different one for every letter. It is b with no vowel at all, or with a very quick i when the word needs one", ex("ብር", "birr; silver")),
          S("vowel", "ቦ", "ቦ", "o", "The left leg grows longer, or a ring sits on top: the seventh shape, bo, as in go", ex("ቦታ", "a place")),
        ],
      },
      {
        key: "first", title: "Letters 2 · First letters",
        items: [
          S("cons", "አ ዐ", "አ", "a", "አ has no consonant of its own: it only carries a vowel. Its first shape is already a. ዐ is an old letter now said the same", ex("አባት", "father")),
          S("cons", "ለ", "ለ", "l", "ለ is l, as in leaf: two legs like an upside-down V. le, lu, lee, la, lé, l, lo", ex("ልጅ", "a child")),
          S("cons", "መ", "መ", "m", "መ is m: two circles, like a pair of glasses. me, mu, mee, ma, mé, m, mo", ex("ምን", "what")),
          S("cons", "ሰ ሠ", "ሰ", "s", "ሰ is s. ሠ is a second s, said the same: spelling keeps both, as in ሥራ, work", ex("ሰው", "a person")),
          S("cons", "ነ", "ነ", "n", "ነ is n", ex("ነገ", "tomorrow")),
          S("cons", "ተ", "ተ", "t", "ተ is t, a cross", ex("ተራራ", "a mountain")),
          S("cons", "ረ", "ረ", "r", "ረ is r, tapped with the tip of the tongue, as in Spanish pero", ex("ሩቅ", "far")),
        ],
      },
      {
        key: "second", title: "Letters 3 · More letters",
        items: [
          S("cons", "ከ", "ከ", "k", "ከ is k, with a little air after it, as in kite", ex("ከተማ", "a town")),
          S("cons", "የ", "የ", "y", "የ is y, as in yes. On the front of a word it is of", ex("የት", "where")),
          S("cons", "ወ", "ወ", "w", "ወ is w: a circle on a circle", ex("ውሃ", "water")),
          S("cons", "ደ", "ደ", "d", "ደ is d", ex("ደህና", "well")),
          S("cons", "ገ", "ገ", "g", "ገ is g, as in go", ex("ገበያ", "a market")),
          S("cons", "ሀ ሐ ኀ", "ሀ", "h", "Three letters for one sound, h. Long ago they were three sounds. Their first shape is said ha, not he", ex("ሁለት", "two")),
          S("cons", "ዘ", "ዘ", "z", "ዘ is z", ex("ዛሬ", "today")),
          S("cons", "ፈ", "ፈ", "f", "ፈ is f", ex("ፊልም", "a film")),
        ],
      },
      {
        key: "third", title: "Letters 4 · sh, ch, j, ny",
        items: [
          S("cons", "ሸ", "ሸ", "sh", "ሸ is sh: the letter ሰ with a line on its head. Lines on the head soften a letter", ex("ሻይ", "tea")),
          S("cons", "ቸ", "ቸ", "ch", "ቸ is ch, as in church: ተ with a line on its head", ex("ችግር", "a problem")),
          S("cons", "ጀ", "ጀ", "j", "ጀ is j, as in jam: ደ with a line on its head", ex("ጀበና", "a coffee pot")),
          S("cons", "ኘ", "ኘ", "ny", "ኘ is ny, as in canyon: ነ with a line on its head. It is in the name of the language, አማርኛ", ex("ሰኞ", "Monday")),
          S("cons", "ዠ", "ዠ", "zh", "ዠ is the s of pleasure: ዘ with a line on its head. It is rare", ex("ቴሌቪዥን", "a television")),
          S("cons", "ቨ", "ቨ", "v", "ቨ is v: በ with a line on its head. It is only in borrowed words", ex("ቪዛ", "a visa")),
          S("cons", "ፐ", "ፐ", "p", "ፐ is p. It is only in borrowed words, too", ex("ፖሊስ", "police")),
        ],
      },
      {
        key: "pop", title: "Letters 5 · The letters that pop",
        items: [
          S("pop", "ቀ", "ቀ", "q", "ቀ is a k that pops. Hold your breath, say k, and let it burst from your throat with no air after it. The guide writes q", ex("ቀን", "a day")),
          S("pop", "ጠ", "ጠ", "t'", "ጠ is a t that pops: hold your breath and spit it out. The guide writes t'", ex("ጥሩ", "good")),
          S("pop", "ጨ", "ጨ", "ch'", "ጨ is a ch that pops: ch'", ex("ጫማ", "shoes")),
          S("pop", "ጸ ፀ", "ጸ", "ts'", "ጸ is ts with a pop, in one go: ts'. ፀ is said the same", ex("ፀሐይ", "the sun")),
          S("pop", "ጰ", "ጰ", "p'", "ጰ is a p that pops. It is in a few old words from Greek", ex("ጳጳስ", "a bishop")),
        ],
      },
      {
        key: "extra", title: "Letters 6 · Extra shapes, and dots",
        items: [
          S("extra", "ቋ", "ቋ", "qwa", "Some letters have an eighth shape, with a w inside: ቋ is qwa", ex("ቋንቋ", "a language")),
          S("extra", "ኳ", "ኳ", "kwa", "ኳ is kwa: ከ with a foot", ex("ኳስ", "a ball")),
          S("extra", "ጓ", "ጓ", "gwa", "ጓ is gwa", ex("ጓደኛ", "a friend")),
          S("extra", "ሷ", "ሷ", "swa", "ሷ is swa. Several others have the same foot: ሏ lwa, ሟ mwa, ቷ twa, ሯ rwa", ex("እሷ", "she")),
          S("mark", "።", "አራት ነጥብ", ".", "Four dots end a sentence. The name means just that: four dots", ex("አራት ነጥብ", "four dots")),
          S("mark", "፣", "ነጠላ ሰረዝ", ",", "Two dots with a line on top are a comma", ex("ነጠላ ሰረዝ", "a comma")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
