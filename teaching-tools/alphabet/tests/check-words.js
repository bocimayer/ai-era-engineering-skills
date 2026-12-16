// Validates the word bank and prints, per level, how many words come from
// the book and how many fill-in words were needed (and for which letters).
const A = require('../public/js/alphabet.js');
const W = require('../public/js/words.js');
let bad = 0;
const known = new Set(A.LETTERS);
for (const w of W.BOOK) {
  if (!A.letters(w).every(l => known.has(l.toLowerCase()))) { console.log('BAD BOOK WORD', w); bad++; }
}
for (const len of Object.keys(W.EXTRA)) {
  for (const [letter, list] of Object.entries(W.EXTRA[len])) {
    for (const w of list) {
      const ls = A.letters(w);
      if (ls.length !== +len) { console.log(`LEN extra ${len}: ${w} = ${ls.join('·')}`); bad++; }
      if (ls[0] !== letter) { console.log(`FIRST ${w} filed under ${letter}`); bad++; }
    }
  }
}
for (const len of [2, 3, 4, 5]) {
  const g = W.byLetter(len);
  let book = 0, extra = 0;
  const filled = [], thin = [], none = [];
  for (const l of A.LETTERS) {
    const e = g[l] || [];
    const b = e.filter(x => x.source === 'book').length, x = e.length - b;
    book += b; extra += x;
    if (x) filled.push(`${l}+${x}`);
    if (!e.length) none.push(l); else if (e.length < W.MIN_PER_LETTER) thin.push(`${l}:${e.length}`);
  }
  console.log(`${len}-letter: ${book} book + ${extra} extra | filled: ${filled.join(' ')} | still <4: ${thin.join(' ')} | none: ${none.join(' ')}`);
}
if (bad) { console.error(`${bad} problems`); process.exit(1); }
console.log('word bank OK');
