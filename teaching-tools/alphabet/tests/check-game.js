const assert = require('assert');
const A = require('../public/js/alphabet.js');
const G = require('../public/js/game.js');

assert.strictEqual(G.TOTAL_STAGES, 20);
assert.deepStrictEqual([0, 1, 4, 5, 9, 10, 15, 19].map(s => {
  const i = G.stageInfo(s); return [i.wordLength, i.count, i.markMistakes];
}), [[2,3,true],[2,5,true],[2,10,true],[3,3,true],[3,10,true],[4,3,true],[5,3,false],[5,10,false]]);

for (let s = 0; s < G.TOTAL_STAGES; s++) {
  for (let t = 0; t < 200; t++) {
    const { info, words } = G.newRound(s);
    assert.strictEqual(words.length, info.count);
    assert.strictEqual(new Set(words).size, words.length);
    assert.ok(words.every(w => A.length(w) === info.wordLength));
    assert.ok(!A.isSorted(words), 'never starts sorted');
    for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++)
      assert.ok(!A.primaryEqual(words[i], words[j]));
  }
}
// check(): marks on levels 1-3, hidden on level 4
const wrong = ['fa', 'az', 'be'];
assert.deepStrictEqual(G.check(0, wrong).misplaced, [0]);
assert.deepStrictEqual(G.check(15, ['ablak', 'zebra', 'banán']).misplaced, []);
assert.strictEqual(G.check(15, ['ablak', 'zebra', 'banán']).correct, false);
// progression
assert.deepStrictEqual(G.nextStage(3, false), { stage: 4, advanced: true, finished: false });
assert.deepStrictEqual(G.nextStage(3, true), { stage: 3, advanced: false, finished: false });
assert.deepStrictEqual(G.nextStage(19, false), { stage: 19, advanced: true, finished: true });
console.log('game OK');
