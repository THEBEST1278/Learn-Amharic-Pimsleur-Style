# Checking the Amharic: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Amharic: *እርስዎ* with strangers, *አንተ* and *አንቺ* with friends, and Ethiopian time. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*አመሰግናለሁ* → *a-me-seg-gi-nal-le-hu*). Held letters are listed in `HELD` in [app/lang.js](../app/lang.js), with a `+` after each; other exceptions go in `SAID` there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| Held letters in the guide | The biggest thing to check. The spelling does not show them, so the list `HELD` in app/lang.js was made by hand: is a letter marked that you do not hold, or missed one that you do? *አልመጣም* is one entry for both *it didn't come* and *I won't come*. |
| `nice-to-meet` | *ስለተዋወቅን ደስ ብሎኛል*: natural when meeting someone? |
| `goodbye` | *ደህና ይሁኑ* politely, *ደህና ሁን* / *ሁኚ* to a friend |
| `cheap`, `less` | *እባክዎ ይቀንሱ*: how you would ask for a lower price at a market? |
| `keep-change` | *መልሱን ይያዙት* |
| `not-spicy` | *በርበሬ አይብዛበት* |
| `allergic` | *የኦቾሎኒ አለርጂ አለብኝ* |
| `get-down` | *ወራጅ አለ!* in a minibus: still what people call out? |
| `quarter-past`, `quarter-to` | *ሁለት ሰዓት ከሩብ ነው*, *ለአራት ሩብ ጉዳይ ነው* |
| `whos-speaking` | *ማን ልበል?* on the phone |
| `cheer-up` | *አይዞህ* / *አይዞሽ*: explained rightly? |
| `love-you`, `miss-you` | The forms to a man and to a woman |
| `at-home` | *እንደ ቤትዎ ይቁጠሩት*: what a host would say? |
| `please-eat` | *እንብላ!* to someone passing by |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *እግዚአብሔር ቢፈቅድ*, *እግዚአብሔር ይባርክዎ*, *እግዚአብሔር ይመስገን*. Is it fair to Christians and Muslims? |
| `story-over` | *ተረቴን መልሱ፣ አፌን በዳቦ አብሱ*: explained rightly? |
| `meta`, `tefa`, `kebere`, `bekele`, `sette` (sound pairs) | Do the two computer voices make the difference clear? |
| Word stories | *ምናልባት*, *ዓርብ*, *ቅዳሜ*, *ላሊበላ* in app/etymology.js: any that is only a legend? |
| `eshururu`, `abebayehosh`, `hoya` (songs) | The words as people sing them? There are many versions. |
| `mezmur` | Psalm 23:1–2 was written from memory: please check it against a printed Amharic Bible. |
