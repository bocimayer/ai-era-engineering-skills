/*
 * Hungarian alphabet + official alphabetical ordering (AkH. 12, §§ 15–17).
 *
 * The 44 letters, in order:
 *   a á b c cs d dz dzs e é f g gy h i í j k l ly m n ny o ó ö ő
 *   p q r s sz t ty u ú ü ű v w x y z zs
 *
 * Word ordering rules implemented here:
 *  1. Words are split into letters, not characters: "gyár" = gy·á·r,
 *     "dzsem" = dzs·e·m, "hosszú" = h·o·sz·sz·ú (a doubled digraph such as
 *     "ssz", "ggy", "tty", "ccs", "ddzs" is two letters).
 *  2. Multi-character letters are single letters: "cukor" < "csiga"
 *     because c comes before cs, whatever follows.
 *  3. Short/long vowel pairs (a–á, e–é, i–í, o–ó, ö–ő, u–ú, ü–ű) count as
 *     the SAME letter at first; o/ó and ö/ő are different letters.
 *     Only if two words are otherwise identical does the short vowel come
 *     first (kor < kór).
 */
(function (root) {
  'use strict';

  var LETTERS = [
    'a', 'á', 'b', 'c', 'cs', 'd', 'dz', 'dzs', 'e', 'é', 'f', 'g', 'gy', 'h',
    'i', 'í', 'j', 'k', 'l', 'ly', 'm', 'n', 'ny', 'o', 'ó', 'ö', 'ő', 'p',
    'q', 'r', 's', 'sz', 't', 'ty', 'u', 'ú', 'ü', 'ű', 'v', 'w', 'x', 'y',
    'z', 'zs'
  ];

  // Long vowel -> its short pair (they share a primary sort weight).
  var LONG_TO_SHORT = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ő': 'ö', 'ú': 'u', 'ű': 'ü' };

  var INDEX = {};
  LETTERS.forEach(function (l, i) { INDEX[l] = i; });

  // Primary weight: long vowels map onto their short pair.
  function primary(letter) {
    return INDEX[LONG_TO_SHORT[letter] || letter];
  }
  // Secondary weight: 0 = short (or not a vowel), 1 = long vowel.
  function secondary(letter) {
    return LONG_TO_SHORT[letter] ? 1 : 0;
  }

  var MULTI = ['dzs', 'cs', 'dz', 'gy', 'ly', 'ny', 'sz', 'ty', 'zs'];
  // Doubled long consonant spellings: "ssz" = sz+sz, "ddzs" = dzs+dzs …
  var DOUBLED = { 'ddzs': 'dzs', 'ccs': 'cs', 'ddz': 'dz', 'ggy': 'gy', 'lly': 'ly',
                  'nny': 'ny', 'ssz': 'sz', 'tty': 'ty', 'zzs': 'zs' };

  /** Split a (lower-case) Hungarian word into its alphabet letters. */
  function letters(word) {
    var w = String(word).toLowerCase().normalize('NFC');
    var out = [];
    var i = 0;
    outer: while (i < w.length) {
      var d;
      for (d in DOUBLED) {
        if (w.substr(i, d.length) === d) {
          out.push(DOUBLED[d], DOUBLED[d]);
          i += d.length;
          continue outer;
        }
      }
      for (var k = 0; k < MULTI.length; k++) {
        if (w.substr(i, MULTI[k].length) === MULTI[k]) {
          out.push(MULTI[k]);
          i += MULTI[k].length;
          continue outer;
        }
      }
      out.push(w[i]);
      i += 1;
    }
    return out;
  }

  /** Comparator implementing the official Hungarian word order. */
  function compare(a, b) {
    var la = letters(a), lb = letters(b);
    var n = Math.min(la.length, lb.length), i, d;
    for (i = 0; i < n; i++) {
      d = primary(la[i]) - primary(lb[i]);
      if (d) return d;
    }
    if (la.length !== lb.length) return la.length - lb.length;
    for (i = 0; i < n; i++) {
      d = secondary(la[i]) - secondary(lb[i]);
      if (d) return d;
    }
    return 0;
  }

  /** True when two words are equal apart from vowel length (e.g. kor / kór). */
  function primaryEqual(a, b) {
    var la = letters(a), lb = letters(b);
    if (la.length !== lb.length) return false;
    for (var i = 0; i < la.length; i++) if (primary(la[i]) !== primary(lb[i])) return false;
    return true;
  }

  function sort(words) {
    return words.slice().sort(compare);
  }

  /**
   * Given the order the player built, return the indices (into `arranged`)
   * of the words that are out of order. This is the smallest set of words
   * that, once moved, makes the list correct — i.e. everything NOT in a
   * longest increasing subsequence. So if only one word is misplaced, only
   * that one word is marked, even though every word after it has shifted.
   */
  function misplaced(arranged) {
    var n = arranged.length;
    if (n === 0) return [];
    // LIS (non-decreasing, by comparator) with predecessor links, O(n log n).
    var tails = [];      // tails[k] = index of the smallest tail of an increasing run of length k+1
    var prev = new Array(n);
    for (var i = 0; i < n; i++) {
      var lo = 0, hi = tails.length;
      while (lo < hi) {
        var mid = (lo + hi) >> 1;
        if (compare(arranged[tails[mid]], arranged[i]) <= 0) lo = mid + 1; else hi = mid;
      }
      prev[i] = lo > 0 ? tails[lo - 1] : -1;
      tails[lo] = i;
    }
    var keep = {};
    for (var j = tails[tails.length - 1]; j !== -1; j = prev[j]) keep[j] = true;
    var wrong = [];
    for (var x = 0; x < n; x++) if (!keep[x]) wrong.push(x);
    return wrong;
  }

  function isSorted(arranged) {
    for (var i = 1; i < arranged.length; i++) {
      if (compare(arranged[i - 1], arranged[i]) > 0) return false;
    }
    return true;
  }

  /** The alphabet letter a word starts with (e.g. "dzsem" -> "dzs"). */
  function firstLetter(word) {
    return letters(word)[0];
  }

  var api = {
    LETTERS: LETTERS,
    letters: letters,
    length: function (w) { return letters(w).length; },
    firstLetter: firstLetter,
    compare: compare,
    primaryEqual: primaryEqual,
    sort: sort,
    misplaced: misplaced,
    isSorted: isSorted
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HuAlphabet = api;
})(this);
