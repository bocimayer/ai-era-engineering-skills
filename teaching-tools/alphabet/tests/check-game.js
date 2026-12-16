const assert = require('assert');
const A = require('../public/js/alphabet.js');
const W = require('../public/js/words.js');
const G = require('../public/js/game.js');

assert.strictEqual(G.TOTAL_STAGES, 22);
const shape = G.STAGES.map(s => `${s.level}:${s.wordLength}x${s.count}${s.sameFirst ? 'S' : ''}`).join(' ');
assert.strictEqual(shape,
  '1:2x3 1:2x5 1:2x7 1:2x9 1:2x11 1:3x11S ' +
  '2:3x3 2:3x5 2:3x7 2:3x9 2:3x11 2:4x11S ' +
  '3:4x3 3:4x5 3:4x7 3:4x9 3:4x11 ' +
  '4:5x3 4:5x5 4:5x7 4:5x9 4:5x11');
assert.ok(G.STAGES.slice(0, 17).every(s => s.markMistakes));
assert.ok(G.STAGES.slice(17).every(s => !s.markMistakes));
// v1 -> v2 index mapping (level, step)
assert.strictEqual(G.stageIndex(0, 4), 4);
assert.strictEqual(G.stageIndex(1, 0), 6);
assert.strictEqual(G.stageIndex(2, 0), 12);
assert.strictEqual(G.stageIndex(3, 4), 21);

const l3 = G.sameFirstLetters(3, 11), l4 = G.sameFirstLetters(4, 11);
console.log('same-first letters: 3-letter', l3.join(' '), '| 4-letter', l4.join(' '));
assert.ok(l3.length >= 3 && l4.length >= 3);
// 4-letter same-first rounds can be filled from the book alone for these letters
for (const l of l4) {
  const s = W.sameLetter(4, l);
  if (s.bookCount >= 11) console.log(`  4-letter ${l}: book only (${s.bookCount} book words)`);
}

for (let s = 0; s < G.TOTAL_STAGES; s++) {
  for (let t = 0; t < 200; t++) {
    const { info, words } = G.newRound(s);
    assert.strictEqual(words.length, info.count, `stage ${s}`);
    assert.strictEqual(new Set(words).size, words.length);
    assert.ok(words.every(w => A.length(w) === info.wordLength));
    assert.ok(!A.isSorted(words), 'never starts sorted');
    for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++)
      assert.ok(!A.primaryEqual(words[i], words[j]));
    if (info.sameFirst) {
      assert.ok(words.every(w => A.firstLetter(w) === info.letter), 'same first letter');
      // book words are used before any extra word
      const sl = W.sameLetter(info.wordLength, info.letter);
      const book = new Set(sl.words.slice(0, sl.bookCount));
      const usedExtra = words.some(w => !book.has(w));
      const usedBook = words.filter(w => book.has(w)).length;
      if (usedExtra) assert.ok(usedBook >= G.STAGES[s].count - 11 && usedBook >= Math.min(sl.bookCount, 11) - 2,
        'extras only when book words run out');
    }
  }
}
const wrong = ['fa', 'az', 'be'];
assert.deepStrictEqual(G.check(0, wrong).misplaced, [0]);
assert.deepStrictEqual(G.check(17, ['ablak', 'zebra', 'banán']).misplaced, []);
assert.strictEqual(G.check(17, ['ablak', 'zebra', 'banán']).correct, false);
assert.deepStrictEqual(G.nextStage(4, false), { stage: 5, advanced: true, finished: false });
assert.deepStrictEqual(G.nextStage(5, true), { stage: 5, advanced: false, finished: false });
assert.deepStrictEqual(G.nextStage(21, false), { stage: 21, advanced: true, finished: true });
console.log('game OK');
