# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Spoken Amharic**, as in Addis Ababa, in standard spelling. With people you don't know, *እርስዎ*; with friends, *አንተ* or
  *አንቺ*. Say in the meaning which one a phrase is: `(politely)` or `(to a friend)`.
- **Marks:** `{>ነህ|ነሽ}` is the listener's form, a man's and a woman's; `{ዳዊት|ሐና}` the speaker's own name.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it. Add a new word to `HELD` if one of its letters is
  held long, with a `+` after that letter.
- **Time** is Ethiopian time, counted from sunrise: *ሶስት ሰዓት*, three o'clock, is nine in the morning. Give the western
  hour in the meaning.
- **Numbers** are written as words, and sentences end in `።`.
- **Notes:** a note can have Amharic in it, in [square brackets]; the Amharic voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
