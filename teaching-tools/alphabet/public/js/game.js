/*
 * Game rules (no DOM): progression, round generation, checking an answer.
 *
 * Levels: 1 = 2-letter words, 2 = 3-letter, 3 = 4-letter, 4 = 5-letter.
 * Each level has stages with 3, 5, 7, 9 and 11 words. Levels 1 and 2 end
 * with a bonus stage: 11 words one letter longer that all start with the
 * SAME letter (11 three-letter words after level 1, 11 four-letter words
 * after level 2), so the child really orders by the letters after the first.
 * 22 stages in total.
 *
 * A round solved with no mistake moves to the next stage. A round with a
 * mistake must still be fixed, then the same stage is played again with
 * new words. Levels 1–3 mark the misplaced words; level 4 does not.
 */
(function (root) {
  'use strict';

  var A = root.HuAlphabet || (typeof require === 'function' && require('./alphabet.js'));
  var W = root.HuWords || (typeof require === 'function' && require('./words.js'));

  var LEVELS = [
    { level: 1, wordLength: 2, markMistakes: true, sameFirstAfter: 3 },
    { level: 2, wordLength: 3, markMistakes: true, sameFirstAfter: 4 },
    { level: 3, wordLength: 4, markMistakes: true },
    { level: 4, wordLength: 5, markMistakes: false }
  ];
  var COUNTS = [3, 5, 7, 9, 11];
  var SAME_FIRST_COUNT = 11;

  var STAGES = [];
  LEVELS.forEach(function (lvl, li) {
    var start = STAGES.length;
    COUNTS.forEach(function (c) {
      STAGES.push({ levelIndex: li, level: lvl.level, wordLength: lvl.wordLength,
                    markMistakes: lvl.markMistakes, count: c, sameFirst: false });
    });
    if (lvl.sameFirstAfter) {
      STAGES.push({ levelIndex: li, level: lvl.level, wordLength: lvl.sameFirstAfter,
                    markMistakes: lvl.markMistakes, count: SAME_FIRST_COUNT, sameFirst: true });
    }
    for (var i = start; i < STAGES.length; i++) {
      STAGES[i].stepInLevel = i - start;
      STAGES[i].stepsPerLevel = STAGES.length - start;
    }
  });
  var TOTAL_STAGES = STAGES.length;

  function stageInfo(stage) {
    var s = Math.max(0, Math.min(stage, TOTAL_STAGES - 1));
    var info = {};
    for (var k in STAGES[s]) info[k] = STAGES[s][k];
    info.stage = s;
    return info;
  }

  /** Stage index of the n-th step (0-based) of a level (0-based). */
  function stageIndex(levelIndex, step) {
    for (var i = 0; i < TOTAL_STAGES; i++) {
      if (STAGES[i].levelIndex === levelIndex && STAGES[i].stepInLevel === step) return i;
    }
    return 0;
  }

  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** Pick up to `count` words from `candidates` (in order), skipping kor/kór-style clashes. */
  function pick(candidates, count) {
    var picked = [];
    for (var i = 0; i < candidates.length && picked.length < count; i++) {
      var w = candidates[i];
      if (!picked.some(function (p) { return A.primaryEqual(p, w); })) picked.push(w);
    }
    return picked;
  }

  /**
   * Letters that can fill a same-first-letter round of this length.
   * Book words come first; extra words only top up.
   */
  function sameFirstLetters(len, count) {
    return A.LETTERS.filter(function (l) {
      return pick(W.sameLetter(len, l).words, count).length >= count;
    });
  }

  /**
   * Pick the words for a round. No two words may differ only in vowel
   * length (kor/kór), and recently used words are avoided when the pool
   * allows. Returned in a shuffled order that is never already sorted.
   */
  function newRound(stage, opts) {
    opts = opts || {};
    var rnd = opts.random || Math.random;
    var avoid = {};
    (opts.recent || []).forEach(function (w) { avoid[w] = true; });
    var info = stageInfo(stage);
    var picked;

    if (info.sameFirst) {
      var letters = sameFirstLetters(info.wordLength, info.count);
      // prefer a different letter than last time
      var lastLetter = opts.recent && opts.recent.length ? A.firstLetter(opts.recent[0]) : null;
      var choices = letters.length > 1 ? letters.filter(function (l) { return l !== lastLetter; }) : letters;
      var letter = choices[Math.floor(rnd() * choices.length)];
      info.letter = letter;
      var sl = W.sameLetter(info.wordLength, letter);
      // book words (shuffled) first, then extra words (shuffled) only as needed
      var ordered = shuffle(sl.words.slice(0, sl.bookCount), rnd)
        .concat(shuffle(sl.words.slice(sl.bookCount), rnd));
      picked = pick(ordered, info.count);
    } else {
      var all = W.pool(info.wordLength);
      var fresh = all.filter(function (w) { return !avoid[w]; });
      picked = pick(shuffle(fresh.length >= info.count * 2 ? fresh : all, rnd), info.count);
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
    STAGES: STAGES,
    TOTAL_STAGES: TOTAL_STAGES,
    stageInfo: stageInfo,
    stageIndex: stageIndex,
    sameFirstLetters: sameFirstLetters,
    newRound: newRound,
    check: check,
    nextStage: nextStage
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HuGame = api;
})(typeof window !== 'undefined' ? window : this);
