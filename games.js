// =====================================================================
//  רשימת המשחקים – The list of games
//  To add a game: put its .html file in this folder, then copy one
//  block below, paste it at the end of the list and change the details.
//  The landing page (index.html) builds a card for every entry.
// =====================================================================
//  file        – the game's file name, e.g. "my-game.html"
//  icon        – one or more emojis for the card
//  title       – the game's name
//  description – one short sentence about the game
//  subject     – one of the keys in SUBJECTS below
//  ages        – [youngest, oldest] age the game suits
//  added       – the date you added it ("YYYY-MM-DD")
// =====================================================================

// The site's version, shown at the bottom of the main page.
// Raise it with every update you publish: 1.4 → 1.5 → 1.6 …
const VERSION = '2.1';

const SUBJECTS = {
  math:    { label: 'חשבון',  icon: '🔢' },
  reading: { label: 'שפה',    icon: '🔤' },
  english: { label: 'אנגלית', icon: '🇬🇧' },
  logic:   { label: 'חשיבה',  icon: '🧩' },
  other:   { label: 'כללי',   icon: '🎨' }
};

const GAMES = [
  {
    file: 'animals-math.html',
    icon: '🦁➕🐼',
    title: 'חיבור וחיסור עם חיות',
    description: 'תרגול חשבון מהנה עם חיות חמודות',
    subject: 'math',
    ages: [4, 7],
    added: '2026-12-05'
  },
  {
    file: 'first-letter.html',
    icon: '🔤🍎',
    title: 'האות הראשונה',
    description: 'זהו את האות החסרה בתחילת המילה – עם חיות, פירות וטבע',
    subject: 'reading',
    ages: [4, 7],
    added: '2026-12-11'
  },
  {
    file: 'long-math.html',
    icon: '🧮➕➖',
    title: 'חיבור וחיסור ארוך',
    description: 'מבנה עשרוני, השוואה ועיגול, חיבור וחיסור במאונך, חשבון באלפים ובעיות מילוליות – לכיתה ג\'',
    subject: 'math',
    ages: [8, 9],
    added: '2026-12-12'
  },
  {
    file: 'hear-number.html',
    icon: '👂🔢',
    title: 'איזה מספר שמעתי?',
    description: 'בוחרים טווח (מ-1 עד 5 ועד 100), שומעים מספר בקול ולוחצים על המספר הנכון',
    subject: 'math',
    ages: [4, 5],
    added: '2026-12-12'
  },
  {
    file: 'hear-letter.html',
    icon: '👂🔤',
    title: 'איזו אות שמעתי?',
    description: 'שומעים אות בעברית או באנגלית ולוחצים על האות הנכונה',
    subject: 'reading',
    ages: [4, 6],
    added: '2026-12-12'
  },
  {
    file: 'math-grade3.html',
    icon: '📝✏️',
    title: 'חשבון כיתה ג\'',
    description: 'חזרה למבחן: מספרים במילים, סדרות, מבנה עשרוני, קודם ועוקב, חיבור וחיסור במאונך, עיגול למאות, בעיות דו־שלביות וזוויות',
    subject: 'math',
    ages: [8, 9],
    added: '2026-12-15'
  },
  {
    file: 'english-words.html',
    icon: '🇬🇧🍎',
    title: 'מילים באנגלית',
    description: 'יותר מ-1,000 מילים ב-3 רמות: האות הראשונה, האות החסרה ובחירת המילה הנכונה',
    subject: 'english',
    ages: [6, 9],
    added: '2026-12-18'
  },
  {
    file: 'math-grade5.html',
    icon: '🎓📐',
    title: 'חשבון כיתה ה\'',
    description: 'חזרה למבחן: מספרים גדולים, ארבע הפעולות במאונך, שברים פשוטים ומרובעים',
    subject: 'math',
    ages: [10, 11],
    added: '2026-12-23'
  },
  {
    file: 'hear-word.html',
    icon: '👂🖼️',
    title: 'איזו מילה שמעתי?',
    description: 'שומעים מילה באנגלית ולוחצים על התמונה הנכונה – יותר מ-400 מילים, בלי צורך לקרוא',
    subject: 'english',
    ages: [4, 9],
    added: '2026-12-24'
  },
  {
    file: 'english-grade3.html',
    icon: '📝🦁',
    title: 'אנגלית כיתה ג\'',
    description: 'מבחן עם ציון ותרגול לפי נושא: אותיות וצלילים, חיות, מספרים, צבעים, מילות יחס וקריאת משפטים',
    subject: 'english',
    ages: [8, 9],
    added: '2026-12-27'
  }
];
