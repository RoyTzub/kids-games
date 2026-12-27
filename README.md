# 🍓🫐 Berries - משחקי פירות יער

**Version 2.1** (the number lives in `games.js` as `VERSION` and shows at the bottom of the main page; raise it with every update).

Free learning games for kids, in Hebrew. No ads, no sign-up, nothing to install.

**Play:** https://roytzub.github.io/kids-games/

| Game | File | Subject | Ages |
|------|------|---------|------|
| 🦁➕🐼 חיבור וחיסור עם חיות | `animals-math.html` | Math | 4–7 |
| 🔤🍎 האות הראשונה | `first-letter.html` | Language (Hebrew) | 4–7 |
| 🧮➕➖ חיבור וחיסור ארוך | `long-math.html` | Math (grade 3) | 8–9 |
| 👂🔢 איזה מספר שמעתי? | `hear-number.html` | Math (spoken numbers, with a choice of range from 1–5 up to 1–100) | 4–5 |
| 👂🔤 איזו אות שמעתי? | `hear-letter.html` | Language (Hebrew + English letters, spoken) | 4–6 |
| 📝✏️ חשבון כיתה ג' | `math-grade3.html` | Math (grade 3 test review: words, sequences, place value, rounding, angles) | 8–9 |
| 🇬🇧🍎 מילים באנגלית | `english-words.html` | English (1,100+ words in 3 levels and 15 topics: first letter, missing letter, pick the word) | 6–9 |
| 🎓📐 חשבון כיתה ה' | `math-grade5.html` | Math (grade 5 test review: large numbers, column arithmetic, long division, fractions, quadrilaterals) | 10–11 |
| 👂🖼️ איזו מילה שמעתי? | `hear-word.html` | English (400+ spoken words in 3 levels and 14 topics: hear the word, tap its picture) | 4–9 |
| 📝🦁 אנגלית כיתה ג' | `english-grade3.html` | English (grade 3 test with a grade, and practice by part: first sounds, i / e, listening, reading words and sentences, There is / There are, He has, I live) | 8–9 |

**Timing:** every game has a "⏱️ זמן" button that times 10 correct answers at one level; every wrong tap adds 5 seconds. The best time per player, game and level is celebrated and kept.

**For parents:** `stats.html` ("תוצאות") shows the times, and what each blueberry was earned or lost on, by game and level, and lets you stop counting a level that is too easy.

## How it's built

- Every game is **one HTML file** that works on its own (no server needed; open it straight in a browser).
- `index.html` is the landing page. It reads the list of games from `games.js` and makes a card for each one, with two dropdown filters (subject and age) that show how many games each option has.
- The score is **blueberries 🫐**, kept per player by `berries.js`: a correct answer adds one, the first mistake in a question takes one away (never below 0).
- Every blueberry is kept in the player's history (game, level, question), shown on `stats.html`; a level marked "not counted" is taken out of the total, now and for new answers.
- Players (name + animal) and their blueberries are saved in the browser of each device (`localStorage`, key `berry_profiles`), so nothing is sent anywhere.

## How to add English words

The words of `english-words.html` are in `english-words-data.js`, one word per line (`english | עברית | picture`), under a topic and a level. The top of the file explains the format.

`hear-word.html` uses the same list: every word there that has a picture joins that game by itself. Words whose picture is
unclear on its own go in its `UNCLEAR` list, and pictures that are easy to mix up go in its `LOOK_ALIKE` list.

## How to add a new game

1. **Make the game** as a single `.html` file and put it in this folder, e.g. `colors.html`.
   Inside it, please add:
   - a link back to the menu: `<a href="index.html">🏠 לתפריט הראשי</a>`
   - `<html lang="he" dir="rtl">` and `<meta charset="UTF-8">` at the top (so the Hebrew shows correctly)
   - the blueberries: load `<script src="berries.js"></script>` before your game's script, then
     ```js
     Berries.add(1, { level: 'עד 10', q: '3 + 4' });   // correct answer
     Berries.add(-1, { level: 'עד 10', q: '3 + 4' });  // first mistake in a question
     ```
     and show the score anywhere with `<span data-berries></span>` (it updates by itself).
   - the timer: call `Berries.timer.miss()` on every wrong tap, and once at the end
     `Berries.timer.setup(() => 'the current level')`; the "⏱️ זמן" button appears next to the score.
2. **Add it to the list** in `games.js`: copy one block inside `GAMES`, paste it at the end and change the details:
   ```js
   {
     file: 'colors.html',
     icon: '🎨🌈',
     title: 'משחק הצבעים',
     description: 'מתאימים כל חפץ לצבע שלו',
     subject: 'other',     // math, reading (shown as שפה), english, logic or other
     ages: [3, 5],         // youngest and oldest age
     added: '2027-01-15'   // the date you added it
   },
   ```
   A new subject? Add it to `SUBJECTS` at the top of `games.js` and it appears in the subject filter by itself.
3. **Raise the version** in `games.js` (`VERSION = '1.6'` and so on).
4. **Upload the files** to GitHub (Add file → Upload files → Commit changes).
   The hosted site rebuilds and updates by itself a minute or two later.

## Hosting and the build step

The site is published from `dist/`, which `npm run build` (`build.mjs`) makes from the files here:
the HTML and CSS are minified and all JavaScript is obfuscated, so the code is hard to read in the browser.
The files in this folder stay readable and are the ones to edit; `dist/` is never committed.

- **Netlify:** `netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`).
- **Cloudflare Pages:** build command `npm run build`, build output directory `dist`.

Every page shows "© כל הזכויות שמורות לרועי צוברי" at the bottom; a new game should add the same line
(copy the `<p class="copyright">` line from any game).

## Sharing

Send the link above. On a phone, open it and choose **Share → Add to Home Screen** to get an app icon.
