// Validates the word bank: every word has the length of its level and starts
// with the letter it is filed under. Prints per-level coverage.
const A = require('../public/js/alphabet.js');
const { WORDS } = require('../public/js/words.js');
let bad = 0;
for (const len of Object.keys(WORDS)) {
  const counts = {};
  for (const [letter, list] of Object.entries(WORDS[len])) {
    for (const w of list) {
      const ls = A.letters(w);
      if (ls.length !== +len) { console.log(`LEN  level ${len}: ${w} = ${ls.join('·')}`); bad++; }
      if (ls[0] !== letter) { console.log(`FIRST ${w} filed under ${letter}, starts with ${ls[0]}`); bad++; }
    }
    counts[letter] = list.length;
  }
  const missing = A.LETTERS.filter(l => !counts[l]);
  const few = A.LETTERS.filter(l => counts[l] && counts[l] < 4).map(l => `${l}:${counts[l]}`);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`${len}-letter words: ${total}; <4: ${few.join(' ')}; none: ${missing.join(' ')}`);
}
if (bad) { console.error(`${bad} problems`); process.exit(1); }
console.log('word bank OK');
