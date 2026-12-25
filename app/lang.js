// The language this app teaches: Amharic. Everything the engine (app.js) needs to know about Amharic is here.
//
// Amharic is written in fidel: each sign is a consonant with its vowel, in one of seven shapes (በ be, ቡ bu,
// ቢ bee, ባ ba, ቤ bé, ብ b, ቦ bo). The pronunciation guide is made here from the spelling, one syllable per
// hyphen, but fidel leaves two things out:
//   - the sixth shape has no vowel, or a very quick i where the word needs one: ስም is sim, ቤት is bét. The
//     rules below put the i in: after the first of two consonants that start a word, before the last of
//     three in the middle, and between two at the end that don't run together;
//   - many consonants are held long, and nothing shows it. HELD lists those words, with a + after each letter
//     that is held: አመሰግ+ናለ+ሁ is a-me-seg-gi-nal-le-hu.
// q, t', ch', ts' and p' are the letters that pop (ejectives); ee is the vowel of see, é the e of café, and a
// plain e is quick and flat, between the e of bet and the a of about. SAID has the few words the rules miss.
(function () {
  const HELD = `
    ሀሳ+ብ ሁሉ+ም ለሁሉ+ ልጁ+ ልጄ+ ልጆ+ቹ ልጆ+ች መል+ሱ መሞ+ከር መቀየ+ር መታ+ መቼ+ መዋ+ኘት መጀመ+ሪያ መጡ+ መጣ+ መጣ+ሁ መጣ+ች መጨረ+ሻው
    ማና+ገር ማኪ+ያቶ ማክሰኞ+ ሠራ+ሁ ረሳ+ሁ ረጅ+ም ርቦኛ+ል ሰልችቶኛ+ል ሰማ+ ሰኞ+ ሰጠ+ ስለተዋወ+ቅን ስም+ንት ስኳ+ር ስድ+ስት ስፖርተኛ+ ሸጠ+ ቀላ+ል
    ቀሰቀ+ሰ ቀበ+ረ ቀዩ+ን ቀጥ+ታ ቅዱ+ስ በላ+ሁ በላ+ህ በላ+ሽ በላ+ን በልቻለ+ሁ በመጨረ+ሻ በሚቀጥ+ለው በረ+ደ በር+ በቀ+ለ በአማርኛ+ በአም+ስት
    በአስ+ር በከ+ለ በዛ+ በዝቶብ+ኛ+ል በዳቦ+ ቡና+ ቡና+ው ባለ+ፈው ብሎኛ+ል ብር+ ብቻ+ ተሰረ+ቀ ተናድ+ጃለ+ሁ ተኛ+ሁ ተዋወ+ቅኩ ተጠመ+ቀ ተፋ+
    ታምናለ+ህ ታምናለ+ች ታምኛለ+ሽ ታንሳለ+ች ታደርጊያለ+ሽ ታደርጋለ+ህ ትሄዳለ+ህ ትሄጃለ+ሽ ትል+ቁ ትል+ቅ ትመጣለ+ህ ትመጣለ+ች ትመጫለ+ሽ ትረዝማለ+ች
    ትበላለ+ህ ትበያለ+ሽ ትችላለ+ህ ትችያለ+ሽ ትን+ሹ ትን+ሹስ ትን+ሽ ትኩ+ሳት ትክክ+ል ትወዳ+ለ+ህ ትወጃ+ለ+ሽ ትገቢያለ+ሽ ትገባለ+ህ ትፈል+ጊያለ+ሽ
    ትፈል+ጋለ+ህ ችግ+ር ነበ+ር ነበ+ርሽ ነበ+ርኩ ነበ+ርክ ናቸ+ው ናፍቀሽኛ+ል ናፍቀኸኛ+ል ናፍቃኛ+ለ+ች አለ+ አለ+ሁ አለ+ህ አለ+ሽ አለ+ብ+ኝ አለ+ኝ
    አለ+ው አለ+ዎት አለቃ+ዬ አሉ+ኝ አሉ+ዎት አላ+ህ አላገባ+ሁም አልመጣ+ሁም አልወደ+ውም አልወደ+ድኩትም አልወድ+ም አልገባ+ኝም አልፈል+ግም አመሰገ+ነ
    አመሰግ+ናለ+ሁ አማርኛ+ አም+ስት አምናለ+ሁ አሞ+ኛ+ል አርፋለ+ሁ አስ+ር አበ+በ አባ+ቴ አባ+ት አነበ+ብኩ አውቃለ+ሁ አዝኛ+ለ+ሁ አየ+ሁ አየ+ሩ አያለ+ሁ
    አያስፈል+ገኝም አይሰ+ማ+ኝም አይብዛበ+ት አይቻ+ልም አይደለ+ሁም አይደለ+ም አይደሉ+ም አይጨነ+ቁ አደ+ባባይ አደረ+ጉ አደረ+ግህ አደረ+ግሽ አዲ+ስ
    አገ+ኘ+ሁ አገባለ+ሁ አግብቻለ+ሁ አጠናለ+ሁ አጭ+ር እሄዳለ+ሁ እሆናለ+ሁ እልካለ+ሁ እመርጣለ+ሁ እመጣለ+ሁ እማ+ራለ+ሁ እሠራለ+ሁ እረኛ+ እረኛ+ዬ
    እርግጠኛ+ እሰማለ+ሁ እሱ+ እሷ+ እሹ+ሩሩ እሺ+ እችላለ+ሁ እነ+ሱም እና+ እና+ቴ እና+ትህ እና+ትና እና+ውራ እን+ሂድ እን+ስማ እን+ብላ እን+ገ+ናኛለ+ን
    እን+ገ+ናኝ እን+ጠጣ+ እን+ጨፍ+ር እን+ጫ+ወት እንደዚ+ያ እንግሊዝኛ+ እኖራለ+ሁ እኛ+ እወስደዋለ+ሁ እወስዳለ+ሁ እወደ+ዋለ+ሁ እወዳ+ለ+ሁ እወዳ+ታለ+ሁ
    እወድ+ሃለ+ሁ እወድ+ሻለ+ሁ እዚ+ህ እዚ+ያ እየመጣ+ሁ እየሠራ+ሁ እየሠራ+ች እየሰማ+ሁ እየበላ+ሁ እየተጫወ+ቱ እየነዳ+ እየዘነ+በ እየዘፈ+ነች እየጠበ+ቅኩህ
    እየጠበ+ቅኩሽ እየጠበ+ቅኩዎት እየፈለ+ግኩ እያነበ+ብኩ እያደረ+ገች እያደረ+ጉ እያደረ+ግህ እያደረ+ግሽ እደው+ላለ+ሁ እገባለ+ሁ እጸል+ያለ+ሁ እፈል+ጋለ+ሁ
    ከሁሉ+ም ከሰከ+ሰ ከበ+ረ ከባ+ድ ከአዲ+ስ ከዘነ+በ ካለ+ ካለ+ኝ ካለ+ዎት ካመ+መህ ካመ+መሽ ወንድሜ+ ወደ+ድኩት ወድ+ጄዋለ+ሁ ወጣ+ ውድ+ ዘነ+በ ዝም+
    የለ+ም የለ+ችም የለ+ኝም የለ+ውም የልጆ+ች የመጀመ+ሪያዬ የመጣ+ሁት የመጨረ+ሻ የሚቀጥ+ለው የትል+ቁ የትኛ+ው የአማርኛ+ የእኛ+ ያለ+ህ ያለ+ሽ ያለ+ው
    ያመኛ+ል ያርፋሉ+ ያሳድረኛ+ል ያነሱኛ+ል ያኛ+ው ያኛ+ውን ያውቃሉ+ ይሄዳሉ+ ይህኛ+ው ይለ+ያ+ል ይመ+ስገን ይመራኛ+ል ይመስለኛ+ል ይመጣሉ+ ይማ+ራሉ+
    ይሠራሉ+ ይሻ+ላል ይቀ+መጡ ይቀን+ሱ ይባ+ላል ይታ+ጠፉ ይቻ+ላል ይችላሉ+ ይነ+ሳ+ል ይና+ገሩ ይኖራሉ+ ይወዱ+ታል ይወዳ+ሉ+ ይዞኛ+ል ይዣለ+ሁ ይደግ+ሳል
    ይጀም+ራል ይጠ+ጣ+ል ይጠብ+ቁ ይጣፍ+ጣል ይጨም+ሩ ይፈል+ጋሉ+ ደመ+ና ደክሞኛ+ል ዳቦ+ ገባ+ሁ ገባ+ኝ ገባ+ዎት ጓደ+ኛ+ ጓደ+ኛ+ዋ ጓደ+ኛ+ዬ ጠምቶኛ+ል
    ጠረጴ+ዛ ጠራ+ ጠፋ+ ጠፍቶብ+ኛ+ል ጣፋ+ጭ ጨንቆኛ+ል ጫማ+ ጳጳ+ስ ፈርቻለ+ሁ`;
  const SAID = {
    ስምሽ: "si-mish",
    እርስዎስ: "irs-wos",
    እርስዎ: "irs-wo",
    ለእርስዎ: "le-irs-wo",
    ይቅርታ: "yi-qir-ta",
    ቁጥርዎ: "qu-t'ir-wo",
    በስልክ: "be-silk",
    በስንት: "be-sint",
    ከብዙ: "ke-bi-zu",
    በግራ: "be-gi-ra",
    ለሥራ: "le-si-ra",
    በስምንት: "be-sim-mint",
    በድንገት: "be-din-get",
    ሺህ: "shee",
    ክርስቲያን: "ki-ris-tee-yan",
    ክርስቲያኑ: "ki-ris-tee-ya-nu",
    ክርስቶስ: "ki-ris-tos",
    ሳምንት: "sa-mint",
    ተይዟል: "te-yi-zwal",
    ተኝቷል: "te-nyi-twal",
    ተሽሎኛል: "te-shi-lon-nyal",
    ፊልም: "feelm",
    እንይ: "in-niy",
    ደውልልኝ: "dew-wi-lil-liny",
    ደውዪልኝ: "dew-wi-yil-liny",
    ደውልላት: "dew-wi-lil-lat",
    ደውዪላት: "dew-wi-yil-lat",
    መልእክት: "mel-ikt",
    ይባርክዎ: "yi-bark-wo",
    ወይስ: "we-yis",
    የምወደው: "ye-mi-wed-dew",
    ከእኔ: "ke-i-né",
    ሶስትና: "sost-na",
    ባልንጀሮቼ: "ba-lin-je-ro-ché",
    በዕረፍት: "be-i-reft",
    በእርግጥ: "be-ir-git'",
    በእግር: "be-i-gir",
    በእግዚአብሔር: "be-ig-zee-ab-hér",
    የኢትዮጵያ: "ye-ee-tyop'-ya",
    ኢትዮጵያዊ: "ee-tyop'-ya-wee",
    ማግስት: "ma-gist",
  };
  const NFC = s => String(s).normalize('NFC');
  const HELD_AT = {}; // word -> the places of its held letters
  for (const w of HELD.trim().split(/\s+/)) {
    const at = []; let bare = '';
    for (const c of w) { if (c === '+') at.push(bare.length - 1); else bare += c; }
    HELD_AT[bare] = at;
  }
  // The consonant of each row of eight signs in Unicode, from U+1200.
  const ROWS = ['h', 'l', 'h', 'm', 's', 'r', 's', 'sh', 'q', 'qw', 'q', 'qw', 'b', 'v', 't', 'ch', 'h', 'hw', 'n', 'ny', '', 'k', 'kw',
    'h', 'hw', 'w', '', 'z', 'zh', 'y', 'd', 'd', 'j', 'g', 'gw', 'g', "t'", "ch'", "p'", "ts'", "ts'", 'f', 'p'];
  const VOWELS = ['e', 'u', 'ee', 'a', 'é', '', 'o', 'wa'];
  // A sign: its consonant and its vowel ('' for the sixth shape). ሀ ሐ ኀ and አ ዐ are said with a in the first shape.
  function sign(c) {
    const n = c.codePointAt(0) - 0x1200;
    if (n < 0 || n > 0x157) return null;
    const row = ROWS[n >> 3], k = n & 7;
    if (k === 7 && row) return { c: row + 'w', v: 'a' };
    if (!row) return { c: '', v: ['a', 'u', 'ee', 'a', 'é', 'i', 'o', 'e'][k] };
    return { c: row, v: k === 0 && row === 'h' && n >> 3 !== 23 ? 'a' : VOWELS[k] };
  }
  const FIRST = { sh: 's', ch: 't', ny: 'n', "ch'": 't', "ts'": 't', "t'": 't', "p'": 'p', zh: 'z' }; // the first half of a held letter
  const SMOOTH = /^(r|l|n|m|w|y|s|sh|f|b|q)$/, HARD = /^(t|d|k|g|q|b|s|sh|f|z|ch|j|t'|ts'|ch'|p)$/;
  // The syllables of a word: [{ ch, text, stressed: false }], ch the signs written, text in the guide.
  function syllables(word) {
    const w = NFC(word);
    if (SAID[w]) return SAID[w].split('-').map(text => ({ ch: '', text, stressed: false }));
    const held = HELD_AT[w] || [], seg = []; // seg: consonants { c } and vowels { v }
    [...w].forEach((ch, i) => {
      const x = sign(ch);
      if (!x) return;
      if (x.c) {
        if (held.includes(i)) seg.push({ c: FIRST[x.c] || x.c.replace(/(.)w$/, '$1'), half: true });
        seg.push({ c: x.c, long: held.includes(i) });
      }
      // a sixth-shape እ or ዕ inside a word is not said (ረቡዕ re-bu)
      if (x.v && !(x.v === 'i' && i > 0)) seg.push({ v: x.v });
      if (!x.c && x.v === 'i' && i > 0 && i < w.length - 1 && seg.length && seg[seg.length - 1].c) seg.push({ v: 'i' });
    });
    // a word that ends in a consonant and m has the i before the m: አልፈልግም al-fel-li-gim
    const z = seg.length - 1;
    if (z > 1 && seg[z].c === 'm' && seg[z - 1].c && !seg[z - 1].half) seg.splice(z, 0, { v: 'i', quick: true });
    // the quick i
    const out = [];
    let run = [], start = true;
    const V = { v: 'i', quick: true };
    const flush = end => {
      const n = run.length;
      const at = new Set(); // put an i after run[k]
      if (start && !out.length && n > 1) at.add(0);
      else if (start && !out.length && n === 1 && end) at.add(0);
      const from = at.size ? 1 : 0, m = n - from;
      if (m === 2 && end && !run[from].half && !(SMOOTH.test(run[from].c) && HARD.test(run[from + 1].c) && !/^[bq]$/.test(run[from].c))) at.add(from);
      if (m >= 3) {
        if (run[from + 1].half) { at.add(from); if (m > 3) at.add(from + 2); }
        else at.add(from + 1);
      }
      run.forEach((x, k) => { out.push(x); if (at.has(k)) out.push(V); });
      run = [];
    };
    for (const x of seg) { if (x.c) run.push(x); else { flush(false); out.push(x); start = false; } }
    flush(true);
    // syllables: a consonant goes with the vowel after it
    const syl = [];
    out.forEach((x, k) => {
      const next = out[k + 1], prev = out[k - 1];
      if (x.v) {
        const v = x.quick && prev && prev.c === 'w' ? 'u' : x.v;
        if (!prev || prev.v) syl.push(v); else syl[syl.length - 1] += v;
      } else if (next && next.v) syl.push(x.c);
      else {
        // two halves at the end of a word: one held letter (ወንድም wen-dimm)
        if (!syl.length) syl.push('');
        syl[syl.length - 1] += x.c;
      }
    });
    return syl.map(text => ({ ch: '', text, stressed: false }));
  }
  const wordRom = w => syllables(w).map(x => x.text).join('-');

  const LET = '\\u1200-\\u135A\\u1380-\\u138F'; // the signs, not the punctuation ። ፣

  const api = {
    code: 'am',
    bcp47: 'am-ET',
    name: 'Amharic',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Ameha and Mekdes, until native
    // recordings replace them).
    speakers: { male: 'Dawit', female: 'Hanna' },
    testPhrase: 'ሰላም! እንኳን ደህና መጡ!',
    // Anything that is not part of a word: the signs of fidel are.
    notLetters: new RegExp(`[^${LET}]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower: s => String(s),
    upper: s => String(s),
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => String(s).normalize('NFC').replace(/[\s.,!?…'’"“”:;()~—–\u1361-\u1368-]/g, ''),
    syncUrl: 'https://learn-amharic-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` hold the letter of the card `it`: any shape of a consonant
    // (for በ, also ቡ ቢ ባ ቤ ብ ቦ); on the first cards, which teach the shapes, that shape alone.
    part(it, text) {
      const row = c => (c.codePointAt(0) - 0x1200) >> 3;
      const signs = it.th.split(' ');
      return [...text].map(c => (it.kind === 'cons' || it.kind === 'pop') && sign(c) ? signs.some(s => row(s) === row(c)) : signs.includes(c));
    },

    // The Letters tab: fidel.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'shape', cons: 'letter', pop: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => (it.kind === 'mark' ? 'What does this sign do?' : 'How is this said?'),
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Amharic letters.',
    },

    // The pronunciation guide: one unit per word, its syllables joined with hyphens.
    romanize(text) {
      // ገና alone is gena, still; anywhere else in the course it is genna, Christmas.
      const alone = String(text || '').replace(/[^\u1200-\u135a]/g, '') === 'ገና';
      return NFC(text || '').replace(new RegExp(`[${LET}]+`, 'g'), w => (w === 'ገና' && !alone ? 'gen-na' : wordRom(w)))
        .replace(/ ?፣/g, ',').replace(/።/g, '.').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (fidel has no capitals).
    wordKey(text, from, to) {
      return text.slice(from, to).normalize('NFC').replace(api.notLetters, '');
    },
    syllables: w => syllables(w),
    word: w => wordRom(w),

    // Amharic changes for who is spoken to: እንዴት ነህ? (how are you, to a man), እንዴት ነሽ? (to a woman). What people
    // say about themselves is the same for both, so {m|f} is only for the speaker's own name.
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
