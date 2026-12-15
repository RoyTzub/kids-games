# 🍓🫐 Berry Games

Free learning games for kids, in Hebrew. No ads, no sign-up, nothing to install.

**Play:** https://roytzub.github.io/kids-games/

| Game | File | Subject | Ages |
|------|------|---------|------|
| 🦁➕🐼 חיבור וחיסור עם חיות | `animals-math.html` | Math | 4–7 |
| 🔤🍎 האות הראשונה | `first-letter.html` | Reading (Hebrew + English) | 4–7 |
| 🧮➕➖ חיבור וחיסור ארוך | `long-math.html` | Math (grade 3) | 8–9 |
| 👂🔢 איזה מספר שמעתי? | `hear-number.html` | Math (numbers to 20, spoken) | 4–5 |
| 👂🔤 איזו אות שמעתי? | `hear-letter.html` | Reading (Hebrew + English letters, spoken) | 4–6 |
| 📝✏️ חשבון כיתה ג' | `math-grade3.html` | Math (grade 3 test review: words, sequences, place value, rounding, angles) | 8–9 |

**For parents:** `stats.html` shows what each blueberry was earned or lost on, by game and level, and lets you stop counting a level that is too easy.

## How it's built

- Every game is **one HTML file** that works on its own (no build step, no server).
- `index.html` is the landing page. It reads the list of games from `games.js` and makes a card for each one, with filters by subject and age.
- The score is **blueberries 🫐**, kept per player by `berries.js`: a correct answer adds one, the first mistake in a question takes one away (never below 0).
- Every blueberry is kept in the player's history (game, level, question), shown on `stats.html`; a level marked "not counted" is taken out of the total, now and for new answers.
- Players (name + animal) and their blueberries are saved in the browser of each device (`localStorage`, key `berry_profiles`), so nothing is sent anywhere.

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
2. **Add it to the list** in `games.js`: copy one block inside `GAMES`, paste it at the end and change the details:
   ```js
   {
     file: 'colors.html',
     icon: '🎨🌈',
     title: 'משחק הצבעים',
     description: 'מתאימים כל חפץ לצבע שלו',
     subject: 'other',     // math, reading, english, logic or other
     ages: [3, 5],         // youngest and oldest age
     added: '2027-01-15'   // shows a "חדש!" badge for 30 days
   },
   ```
   A new subject? Add it to `SUBJECTS` at the top of `games.js` and a filter button appears by itself.
3. **Upload both files** to GitHub (Add file → Upload files → Commit changes).
   The site updates by itself about a minute later.

## Sharing

Send the link above. On a phone, open it and choose **Share → Add to Home Screen** to get an app icon.
