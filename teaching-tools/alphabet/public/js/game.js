/*
 * Game rules (no DOM): progression, round generation, checking an answer.
 *
 * Levels: 1 = 2-letter words, 2 = 3-letter, 3 = 4-letter, 4 = 5-letter.
 * Each level has stages with 3, 5, 7, 9 and 10 words: 20 stages in total.
 * A round solved with no mistake moves to the next stage. A round with a
 * mistake must still be fixed, then the same stage is played again with
 * new words. Levels 1–3 mark the misplaced words; level 4 does not.
 */
(function (root) {
  'use strict';

  var A = root.HuAlphabet || (typeof require === 'function' && require('./alphabet.js'));
  var W = root.HuWords || (typeof require === 'function' && require('./words.js'));

  var LEVELS = [
    { level: 1, wordLength: 2, markMistakes: true },
    { level: 2, wordLength: 3, markMistakes: true },
    { level: 3, wordLength: 4, markMistakes: true },
    { level: 4, wordLength: 5, markMistakes: false }
  ];
  var COUNTS = [3, 5, 7, 9, 10];
  var TOTAL_STAGES = LEVELS.length * COUNTS.length;

  function stageInfo(stage) {
    var s = Math.max(0, Math.min(stage, TOTAL_STAGES - 1));
    var lvl = LEVELS[Math.floor(s / COUNTS.length)];
    return {
      stage: s,
      level: lvl.level,
      wordLength: lvl.wordLength,
      markMistakes: lvl.markMistakes,
      count: COUNTS[s % COUNTS.length],
      stepInLevel: s % COUNTS.length,
      stepsPerLevel: COUNTS.length
    };
  }

  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /**
   * Pick `count` words of the stage's length. No two words may differ only
   * in vowel length (kor/kór), and recently used words are avoided when the
   * pool allows. Returned in a shuffled order that is never already sorted.
   */
  function newRound(stage, opts) {
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var avoid = {};
    (opts.recent || []).forEach(function (w) { avoid[w] = true; });
    var info = stageInfo(stage);
    var all = W.pool(info.wordLength);
    var fresh = all.filter(function (w) { return !avoid[w]; });
    var candidates = shuffle(fresh.length >= info.count * 2 ? fresh : all, rnd);

    var picked = [];
    for (var i = 0; i < candidates.length && picked.length < info.count; i++) {
      var w = candidates[i];
      var clash = picked.some(function (p) { return A.primaryEqual(p, w); });
      if (!clash) picked.push(w);
    }

    var order = shuffle(picked, rnd);
    for (var tries = 0; A.isSorted(order) && order.length > 1 && tries < 20; tries++) {
      order = shuffle(picked, rnd);
    }
    if (A.isSorted(order) && order.length > 1) order.reverse();
    return { info: info, words: order };
  }

  /**
   * Check the player's order. Returns { correct, misplaced }, where
   * `misplaced` lists indices to colour — empty when the level hides them.
   */
  function check(stage, arranged) {
    var info = stageInfo(stage);
    var correct = A.isSorted(arranged);
    return {
      correct: correct,
      misplaced: correct || !info.markMistakes ? [] : A.misplaced(arranged),
      wrongCount: correct ? 0 : A.misplaced(arranged).length
    };
  }

  /**
   * After a correct answer: where to go next.
   * hadMistake = a wrong "Done" happened earlier in this round.
   */
  function nextStage(stage, hadMistake) {
    if (hadMistake) return { stage: stage, advanced: false, finished: false };
    if (stage + 1 >= TOTAL_STAGES) return { stage: stage, advanced: true, finished: true };
    return { stage: stage + 1, advanced: true, finished: false };
  }

  var api = {
    LEVELS: LEVELS,
    COUNTS: COUNTS,
    TOTAL_STAGES: TOTAL_STAGES,
    stageInfo: stageInfo,
    newRound: newRound,
    check: check,
    nextStage: nextStage
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HuGame = api;
})(typeof window !== 'undefined' ? window : this);
