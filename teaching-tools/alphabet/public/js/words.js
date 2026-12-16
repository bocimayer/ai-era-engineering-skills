/*
 * Hungarian word bank, grouped by word length (in alphabet letters, not
 * characters: "egy" = e·gy is a 2-letter word, "gyár" = gy·á·r has 3) and by
 * the alphabet letter the word starts with.
 *
 * Words are everyday, child-friendly, written in lower case, and avoid
 * compounds whose letter split would be ambiguous (e.g. "házsor" = ház+sor,
 * where "zs" is not the letter zs).
 *
 * Gaps are real: Hungarian has (almost) no native words starting with
 * dz, q, w, x or y, and very few 2-letter words for many letters. See
 * SPEC.md ("Word bank coverage").
 */
(function (root) {
  'use strict';

  var WORDS = {
    2: {
      a: ['az', 'ad', 'agy', 'ah'],
      'á': ['ár', 'ás', 'ász', 'ágy', 'át'],
      b: ['be', 'bú', 'bő'],
      cs: ['cső', 'csá'],
      d: ['de'],
      e: ['ez', 'eb', 'egy', 'el'],
      'é': ['én', 'ég', 'ér', 'év', 'éj', 'él', 'ész', 'ék'],
      f: ['fa', 'fű', 'fő', 'fi'],
      gy: ['gyí'],
      h: ['ha', 'hó', 'hű', 'hé'],
      i: ['is', 'ily'],
      'í': ['íz', 'ív', 'íj', 'ír', 'íny'],
      j: ['jó'],
      k: ['ki', 'kő'],
      l: ['le', 'ló', 'lé', 'lő'],
      m: ['mi', 'mű'],
      n: ['ne', 'nő', 'na', 'ni'],
      ny: ['nyű'],
      o: ['ok'],
      'ó': ['ól', 'ón', 'óv'],
      'ö': ['öl', 'ön', 'öt', 'öv', 'öcs'],
      'ő': ['ős', 'őr', 'őz', 'ősz'],
      p: ['pá'],
      r: ['rá', 'rí', 'ró'],
      s: ['se', 'só', 'sí'],
      sz: ['szó', 'sző', 'szú'],
      t: ['te', 'tó', 'tű', 'ti'],
      u: ['un'],
      'ú': ['út', 'úr', 'új', 'úgy'],
      'ü': ['üt', 'ül', 'ügy'],
      'ű': ['űz', 'űr'],
      v: ['vő']
    },

    3: {
      a: ['apa', 'anya', 'arc', 'aki', 'ami'],
      'á': ['ásó', 'áru', 'árny', 'áll'],
      b: ['bab', 'bor', 'bot', 'bal', 'báb'],
      c: ['cél', 'cég', 'cet', 'cár'],
      cs: ['csók', 'csap', 'csúcs', 'csak', 'csel'],
      d: ['dal', 'dob', 'dió', 'díj'],
      dzs: ['dzsem', 'dzsip', 'dzsúsz'],
      e: ['eke', 'eső', 'erő', 'est'],
      'é': ['érc', 'érv', 'élő', 'épp'],
      f: ['fal', 'fej', 'fül', 'fog'],
      g: ['gép', 'gól', 'gát', 'gém'],
      gy: ['gyár', 'gyík', 'gyep', 'gyom'],
      h: ['hal', 'ház', 'hét', 'hús', 'hegy', 'híd'],
      i: ['ima', 'ide', 'iga', 'ing'],
      'í': ['íme', 'író'],
      j: ['jég', 'jel', 'jog', 'jön', 'juh', 'jegy'],
      k: ['kép', 'kéz', 'kar', 'kés'],
      l: ['láb', 'lap', 'lép', 'lég'],
      ly: ['lyuk'],
      m: ['méz', 'mag', 'mák', 'mos'],
      n: ['nap', 'név', 'nád', 'nem', 'nagy'],
      ny: ['nyár', 'nyak', 'nyúl', 'nyíl'],
      o: ['oda', 'orr', 'ott'],
      'ó': ['óra', 'óda', 'óvó'],
      'ö': ['öcsi', 'övé'],
      'ő': ['őrs', 'ősi'],
      p: ['pad', 'pók', 'por', 'pár'],
      r: ['rák', 'rét', 'rés', 'rizs'],
      s: ['sas', 'sün', 'sor', 'sír'],
      sz: ['szem', 'szél', 'szív', 'szál', 'szép'],
      t: ['tál', 'tej', 'tíz', 'tűz', 'tea', 'tél', 'tök'],
      ty: ['tyúk'],
      u: ['ujj', 'ufó'],
      'ú': ['úszó', 'úti'],
      'ü': ['üst', 'üde', 'ütő'],
      v: ['vár', 'víz', 'vér', 'vad', 'vágy'],
      z: ['zab', 'zár', 'zug', 'zaj'],
      zs: ['zsák', 'zseb', 'zsír']
    },

    4: {
      a: ['alma', 'autó', 'ajtó', 'arany'],
      'á': ['ábra', 'árok', 'árva', 'ásít'],
      b: ['béka', 'baba', 'bolt', 'bors'],
      c: ['cica', 'cipő', 'cent', 'copf'],
      cs: ['csiga', 'csont', 'csepp', 'csíra', 'csésze'],
      d: ['daru', 'duda', 'derű', 'dűne'],
      dzs: ['dzsúdó', 'dzsessz', 'dzseki'],
      e: ['eper', 'egér', 'ecet', 'erdő', 'ecset', 'ernyő', 'edény'],
      'é': ['ének', 'élet', 'étel', 'édes', 'érme'],
      f: ['fóka', 'fenyő', 'film', 'fürt', 'fánk', 'fésű'],
      g: ['gólya', 'gomb', 'gida', 'gubó', 'golyó'],
      gy: ['gyöngy', 'gyufa', 'gyors', 'gyáva'],
      h: ['hajó', 'hold', 'hang', 'hiba'],
      i: ['irka', 'ital', 'iker', 'izom', 'irigy'],
      'í': ['írás', 'ízes', 'íjász', 'íves'],
      j: ['jóga', 'jobb', 'jövő'],
      k: ['kutya', 'kapu', 'kert', 'kígyó'],
      l: ['láda', 'liba', 'lufi', 'lomb'],
      m: ['mese', 'mama', 'meggy', 'mozi'],
      n: ['néni', 'nóta', 'nagyi', 'nincs'],
      ny: ['nyuszi', 'nyolc', 'nyelv', 'nyárs'],
      o: ['olaj', 'okos', 'olló', 'orca'],
      'ó': ['ólom', 'ócska', 'órás', 'ódon'],
      'ö': ['ököl', 'öröm', 'ökör', 'ötös'],
      'ő': ['őrző', 'őrök'],
      p: ['pipa', 'polc', 'pénz', 'puha'],
      r: ['róka', 'répa', 'rigó', 'ruha', 'rózsa'],
      s: ['sajt', 'sima', 'sült', 'sors'],
      sz: ['szoba', 'szőlő', 'széna', 'szita'],
      t: ['toll', 'teve', 'túra', 'taxi'],
      u: ['utca', 'ugat', 'utas'],
      'ú': ['újra', 'úszik', 'úszás', 'újév'],
      'ü': ['üveg', 'ügyes', 'üres', 'ürge'],
      v: ['vers', 'vese', 'vita', 'vonó'],
      w: ['watt'],
      z: ['zene', 'zord', 'zóna'],
      zs: ['zsűri', 'zsoké', 'zseni']
    },

    5: {
      a: ['ablak', 'alszik', 'angyal', 'asztal'],
      'á': ['állat', 'árnyék', 'ásvány', 'ábécé'],
      b: ['banán', 'bálna', 'bagoly', 'bárány'],
      c: ['cukor', 'cékla', 'cucli', 'cipész'],
      cs: ['csizma', 'csalán', 'csónak', 'csengő'],
      d: ['doboz', 'darab', 'dinnye', 'dalol'],
      e: ['ember', 'evező', 'egres'],
      'é': ['ébred', 'éjfél', 'ékszer', 'éhség'],
      f: ['fecske', 'fazék', 'füzet', 'felhő'],
      g: ['gomba', 'gitár', 'gazda', 'gödör'],
      gy: ['gyerek', 'gyertya', 'gyalog', 'gyapjú'],
      h: ['hagyma', 'hattyú', 'halász', 'huszár'],
      i: ['iroda', 'ibolya', 'illat', 'ingyen'],
      'í': ['írónő', 'ízlés', 'ívelt'],
      j: ['játék', 'juhász', 'józan', 'jármű'],
      k: ['kenyér', 'kosár', 'kecske', 'kalap'],
      l: ['labda', 'lepke', 'lámpa', 'levél'],
      ly: ['lyukas'],
      m: ['macska', 'majom', 'medve', 'madár', 'málna'],
      n: ['nulla', 'napló', 'nevet', 'nudli'],
      ny: ['nyereg', 'nyomda', 'nyakék', 'nyitva'],
      o: ['orvos', 'ostor', 'ország', 'olvas'],
      'ó': ['óvoda', 'óriás', 'óceán'],
      'ö': ['ötlet', 'öntöz', 'ösvény', 'öltöny'],
      'ő': ['őzike', 'őrült', 'őrség', 'ősszel'],
      p: ['papír', 'párna', 'pohár', 'posta'],
      r: ['retek', 'repül', 'radír', 'rokon'],
      s: ['sapka', 'sárga', 'sátor', 'sirály'],
      sz: ['szamár', 'szikla', 'szúnyog', 'szoknya'],
      t: ['tojás', 'tehén', 'tészta', 'tücsök'],
      ty: ['tyúkól'],
      u: ['udvar', 'unoka', 'ugrik', 'uszoda'],
      'ú': ['újság', 'úszkál'],
      'ü': ['ünnep', 'üzlet', 'üdítő'],
      'ű': ['űzött'],
      v: ['vonat', 'virág', 'vihar', 'vödör'],
      z: ['zebra', 'zokni', 'zápor', 'zuhany'],
      zs: ['zsiráf', 'zsemle', 'zsinór', 'zsenge']
    }
  };

  /** Flat, de-duplicated list of words of a given length. */
  function pool(len) {
    var seen = {}, out = [];
    var byLetter = WORDS[len] || {};
    Object.keys(byLetter).forEach(function (k) {
      byLetter[k].forEach(function (w) {
        if (!seen[w]) { seen[w] = true; out.push(w); }
      });
    });
    return out;
  }

  var api = { WORDS: WORDS, pool: pool };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HuWords = api;
})(this);
