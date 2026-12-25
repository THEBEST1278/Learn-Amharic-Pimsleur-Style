// How Amharic builds its words, for Letters › Word building, and pairs for Listen › Tricky sounds.
//
// Amharic has no tones and no strong stress, so the engine's tone tools (from the Thai course) stay switched
// off: check() never finds one. What is used here:
//   CHANGES      how small pieces on the front and the end of a word do the work of my, you, the, not, for and
//                because, and what the spelling doesn't show: one card each on the Word building page
//   SOUNDS       pairs of words one sound apart, for Listen › Tricky sounds: above all the letters that pop
//                (ጠ ቀ ጨ) against the plain ones (ተ ከ ቸ)
//   KINDS        their labels on the Listen page
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];

  // Ways the spelling is not said letter by letter. Each card: the rule, and words to hear it in.
  const CHANGES = [
    { key: 'my', title: 'My, your', note: 'A small ending says whose it is: ስም is a name, ስሜ my name. Your has three: ስምህ to a man, ስምሽ to a woman, ስምዎ politely.',
      words: [W('ስም', 'a name'), W('ስሜ', 'my name'), W('ስምህ', 'your name (to a man)'), W('ስምሽ', 'your name (to a woman)'), W('ስምዎ', 'your name (politely)')] },
    { key: 'you', title: 'Three yous', note: 'The end of the verb says who you are talking to: -ህ, a breath of h, to a man; -ሽ to a woman; the polite one is longer.',
      words: [W('ደህና ነህ?', 'are you well? (to a man)'), W('ደህና ነሽ?', 'are you well? (to a woman)'), W('ደህና ነዎት?', 'are you well? (politely)')] },
    { key: 'the', title: 'The', note: 'The is an ending too: -u after a consonant, -w after a vowel. ሱቅ is a shop, ሱቁ the shop.',
      words: [W('ሱቅ', 'a shop'), W('ሱቁ', 'the shop'), W('ቤት', 'a house'), W('ቤቱ', 'the house'), W('ቡናው', 'the coffee')] },
    { key: 'for', title: 'To, from, in, of', note: 'The small words of English sit on the front: ወደ, to, stays apart; ከ is from, በ in or by, ለ for, የ of.',
      words: [W('ከአሜሪካ', 'from America'), W('በስልክ', 'by phone'), W('ለምን', 'for what: why'), W('የት', 'where')] },
    { key: 'not', title: 'Not', note: 'Not wraps round the verb: al in front, m at the end. እፈልጋለሁ is I want, አልፈልግም I don\'t want.',
      words: [W('እፈልጋለሁ', 'I want'), W('አልፈልግም', 'I don\'t want'), W('እችላለሁ', 'I can'), W('አልችልም', 'I can\'t')] },
    { key: 'there', title: 'There is to me', note: 'To have is said: there is to me. አለ is there is, አለኝ I have; የለም there isn\'t, የለኝም I don\'t have.',
      words: [W('አለ', 'there is'), W('አለኝ', 'I have'), W('የለም', 'there isn\'t'), W('የለኝም', 'I don\'t have')] },
    { key: 'body', title: 'It hungers me', note: 'Hunger, tiredness and pain do something to you: the ending -ኛል is me. ርቦኛል, it has hungered me.',
      words: [W('ርቦኛል', 'I\'m hungry'), W('ደክሞኛል', 'I\'m tired'), W('ጠምቶኛል', 'I\'m thirsty'), W('ያመኛል', 'it hurts me')] },
    { key: 'ing', title: 'Doing it now', note: 'እየ on the front and ነው after it: doing it now. መጣሁ is I came, እየመጣሁ ነው I\'m coming.',
      words: [W('እየበላሁ ነው', 'I\'m eating'), W('እየመጣሁ ነው', 'I\'m coming'), W('እየዘነበ ነው', 'it\'s raining')] },
    { key: 'and', title: 'And', note: 'And is a little ና on the end of the first word: ሻይና ቡና, tea and coffee. And what about? is ስ: እርስዎስ?',
      words: [W('ሻይና ቡና', 'tea and coffee'), W('እናትና አባት', 'mother and father'), W('እርስዎስ?', 'and you?'), W('ሌላስ?', 'anything else?')] },
    { key: 'hold', title: 'Letters that are held', note: 'Many consonants are held long, and the spelling doesn\'t show it. The pronunciation guide does: tt, ll, bb. Stay on the letter before you go on.',
      words: [W('እሺ', 'OK'), W('አምስት', 'five'), W('ስድስት', 'six'), W('ልጆች', 'children'), W('አለ', 'there is')] },
    { key: 'six', title: 'The sixth shape', note: 'The sixth shape of a letter has no vowel, ቤት is bét, or a very quick i where the word needs one: ስም is sim, ብር birr.',
      words: [W('ቤት', 'a house'), W('ስም', 'a name'), W('ብር', 'birr'), W('ወንድም', 'a brother')] },
    { key: 'pop', title: 'The letters that pop', note: 'ቀ ጠ ጨ ጸ (q, t\', ch\', ts\') are made with your breath held, and burst out with no air after them. Practise by whispering k, t, ch hard without breathing out.',
      words: [W('ቀን', 'a day'), W('ጥሩ', 'good'), W('ጫማ', 'shoes'), W('ፀሐይ', 'the sun'), W('በጣም', 'very')] },
  ];

  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'tera', kind: 'pop', title: 'ተራ or ጠራ', words: [W('ተራ', 'a turn, a row'), W('ጠራ', 'he called')] },
    { key: 'meta', kind: 'pop', title: 'መታ or መጣ', words: [W('መታ', 'he hit'), W('መጣ', 'he came')] },
    { key: 'tefa', kind: 'pop', title: 'ተፋ or ጠፋ', words: [W('ተፋ', 'he spat'), W('ጠፋ', 'it got lost')] },
    { key: 'kebere', kind: 'pop', title: 'ከበረ or ቀበረ', words: [W('ከበረ', 'he was honoured'), W('ቀበረ', 'he buried')] },
    { key: 'bekele', kind: 'pop', title: 'በከለ or በቀለ', words: [W('በከለ', 'it polluted'), W('በቀለ', 'it grew')] },
    { key: 'keseke', kind: 'pop', title: 'ከሰከሰ or ቀሰቀሰ', words: [W('ከሰከሰ', 'he smashed'), W('ቀሰቀሰ', 'he woke someone')] },
    { key: 'chaw', kind: 'pop', title: 'ቻው or ጨው', words: [W('ቻው', 'bye'), W('ጨው', 'salt')] },
    { key: 'sette', kind: 'sh', title: 'ሰጠ or ሸጠ', words: [W('ሰጠ', 'he gave'), W('ሸጠ', 'he sold')] },
    { key: 'neh', kind: 'sh', title: 'ነህ or ነሽ', words: [W('ነህ', 'you are (to a man)'), W('ነሽ', 'you are (to a woman)')] },
    { key: 'inna', kind: 'ny', title: 'እና or እኛ', words: [W('እና', 'and'), W('እኛ', 'we')] },
    { key: 'sem', kind: 'vowel', title: 'ሰም or ስም', words: [W('ሰም', 'wax'), W('ስም', 'a name')] },
    { key: 'ber', kind: 'vowel', title: 'በር or ብር', words: [W('በር', 'a door'), W('ብር', 'birr; silver')] },
    { key: 'sema', kind: 'vowel', title: 'ሰማ or ሳማ', words: [W('ሰማ', 'he heard'), W('ሳማ', 'a nettle')] },
  ];
  const KINDS = { pop: 'plain or with a pop', sh: 's or sh, h or sh', ny: 'n or ny', vowel: 'e, a or i' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
