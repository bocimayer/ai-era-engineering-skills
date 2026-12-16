const assert = require('assert');
const A = require('../public/js/alphabet.js');

assert.strictEqual(A.LETTERS.length, 44);
assert.deepStrictEqual(A.letters('dzsem'), ['dzs', 'e', 'm']);
assert.deepStrictEqual(A.letters('hosszú'), ['h', 'o', 'sz', 'sz', 'ú']);
assert.deepStrictEqual(A.letters('gyöngy'), ['gy', 'ö', 'n', 'gy']);
assert.deepStrictEqual(A.letters('hattyú'), ['h', 'a', 'ty', 'ty', 'ú']);
assert.strictEqual(A.length('egy'), 2);

const lt = (a, b) => assert.ok(A.compare(a, b) < 0, `${a} < ${b}`);
lt('cukor', 'csiga');   // c before cs
lt('cső', 'dal');
lt('dzsem', 'eke');
lt('dal', 'dzsem');     // d before dz/dzs
lt('ár', 'az');         // a = á at first pass: r < z
lt('kor', 'kór');       // tie broken: short before long
lt('olló', 'ököl');     // o before ö
lt('ős', 'öt');         // ö = ő at first pass: s < t
lt('nap', 'nyak');      // n before ny
lt('szem', 'tál');
lt('sün', 'szem');      // s before sz
lt('zab', 'zsák');
lt('ló', 'lyuk');       // l before ly
lt('az', 'azt');        // prefix first

// misplaced(): only the truly misplaced word is marked
assert.deepStrictEqual(A.misplaced(['fa', 'az', 'be', 'cső', 'de']), [0]);
assert.deepStrictEqual(A.misplaced(['az', 'be', 'cső', 'de', 'fa']), []);
assert.deepStrictEqual(A.misplaced(['az', 'de', 'be', 'cső', 'fa']), [1]);
assert.strictEqual(A.misplaced(['e', 'd', 'c', 'b', 'a'].map(x => x + 'z')).length, 4);
// fixing the marked words always yields a sorted list
for (let t = 0; t < 2000; t++) {
  const words = A.sort(require('../public/js/words.js').pool(3).sort(() => Math.random() - .5).slice(0, 10));
  const arr = words.slice().sort(() => Math.random() - .5);
  const bad = A.misplaced(arr);
  const kept = arr.filter((_, i) => !bad.includes(i));
  assert.ok(A.isSorted(kept));
  // minimality: n - LIS
  assert.ok(bad.length <= arr.length - 1);
}
console.log('alphabet OK');
