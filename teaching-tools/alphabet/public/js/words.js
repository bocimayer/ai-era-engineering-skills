/*
 * Hungarian word bank.
 *
 * Source of truth: the word list of the workbook page "Másolás, tollbamondás –
 * Szóról szóra" (lines 1–68), in BOOK below. A word's level comes from its
 * length in alphabet letters, not characters: "egy" = e·gy has 2 letters,
 * "gyár" = gy·á·r has 3. Book words longer than 5 letters are not used.
 *
 * EXTRA words are only used to fill gaps: for each word length and each
 * alphabet letter, if the book has fewer than 4 words starting with that
 * letter, EXTRA words of that letter are added until there are 4 (or EXTRA
 * runs out). The "same first letter" stages use book words first and then
 * every EXTRA word of that letter. Hungarian has (almost) no words starting with dz, q, w, x, y.
 */
(function (root) {
  'use strict';

  var A = root.HuAlphabet || (typeof require === 'function' && require('./alphabet.js'));

  // Book words (Másolás, tollbamondás – Szóról szóra, lines 1–68), in book order.
  // Hyphenated names (Szelidi-tó, Tisza-tó, Budai-hegység) are left out.
  var BOOK = [
    /*  1 */ 'haj', 'vaj', 'gólya', 'sólyom', 'gally', 'borjú', 'súly', 'máj', 'fej', 'varjú', 'ölyv', 'fürj', 'szabály',
    /*  2 */ 'baj', 'harkály', 'lyuk', 'ujj', 'bagoly', 'szajkó', 'moly', 'cékla', 'zeller', 'borsó', 'paprika',
    /*  3 */ 'szárnyashajó', 'tutaj', 'uszály', 'vitorláshajó', 'csónak', 'kajak', 'jármű', 'kenu', 'veszély',
    /*  4 */ 'szúnyog', 'szarvasbogár', 'szöcske', 'szitakötő', 'szentjánosbogár', 'sütőtök',
    /*  5 */ 'virág', 'vitorlás', 'vidék', 'viszály', 'vihar', 'villamos', 'sziget', 'szirom', 'szikla', 'szita',
    /*  6 */ 'szivárvány', 'szilveszter', 'Kata', 'kapa', 'Karola', 'Kamilla', 'kalapács', 'kasza', 'korona',
    /*  7 */ 'korpa', 'korcsolya', 'korall', 'szerkezet', 'szervezet', 'szerencse', 'szerszám',
    /*  8 */ 'kormány', 'hajlék', 'hajnal', 'hajcsár', 'hajó', 'hajdú', 'Margit', 'Marcell', 'Martin', 'Maros',
    /*  9 */ 'Mariann', 'sarló', 'saroglya', 'sarkantyú', 'Sarolta', 'saru', 'sarj', 'sarlatán', 'strucc',
    /* 10 */ 'kút', 'szárny', 'meggy', 'sakk', 'dió', 'tea', 'piac', 'leány', 'fiók', 'csikó', 'karó', 'kapu', 'toboz',
    /* 11 */ 'cipő', 'dongó', 'mosdó', 'alku', 'ablak', 'ajtó', 'birtok', 'kendő', 'asztal', 'szekrény',
    /* 12 */ 'András', 'krumpli', 'centrum', 'Endre', 'virsli', 'ostrom', 'templom', 'hangzás', 'tartás',
    /* 13 */ 'edzés', 'lándzsa', 'bodza', 'findzsa', 'madzag', 'dodzsem', 'brindza', 'bendzsó',
    /* 14 */ 'szállás', 'csillag', 'függöny', 'bosszú', 'kotta', 'pikkely', 'ünnep', 'vessző', 'dinnye', 'szú',
    /* 15 */ 'asszony', 'faggyú', 'kesztyű', 'kalács', 'könyv',
    /* 16 */ 'könny', 'morzsa', 'maharadzsa', 'hold', 'tombola', 'barátkozás', 'cseresznye',
    /* 17 */ 'sár', 'sirály', 'halandzsa', 'komp', 'hangya', 'csepp', 'gereblye', 'madárfióka',
    /* 18 */ 'viasz', 'turistajelzés', 'liba', 'hiba', 'Rita', 'csíra', 'villa', 'Pálma', 'táska',
    /* 19 */ 'barka', 'szálka', 'fáklya', 'göröngy', 'öröm', 'Ödön', 'költő', 'öltöny', 'ököl', 'rigó',
    /* 20 */ 'kígyó', 'Miklós', 'cipó', 'manó', 'margó', 'Kató', 'csákó', 'patkó', 'néző', 'kő',
    /* 21 */ 'mező', 'erdő', 'Ernő', 'lejtő', 'Samu', 'vályú', 'daru', 'batyu', 'hamu', 'anyu', 'seprű',
    /* 22 */ 'szegfű', 'menü', 'betű', 'nedű', 'szó', 'tó', 'folyosó', 'akció', 'László', 'bogyó', 'cső',
    /* 23 */ 'edző', 'Győző', 'hüllő', 'golyó', 'korsó', 'hordó', 'folyó',
    /* 24 */ 'holló', 'ernyő', 'szellő', 'szerző', 'fenyő', 'felhő', 'tanú', 'bábu', 'fiú',
    /* 25 */ 'gyanú', 'Pityu', 'odú', 'gyalu', 'sarjú', 'búcsú',
    /* 26 */ 'hattyú', 'apu', 'kátyú', 'áru', 'gyapjú', 'gyűszű', 'hegedű', 'derű',
    /* 27 */ 'eskü', 'fű', 'dalmű', 'gyűrű', 'köszörű', 'fésű', 'mű', 'revü', 'erőmű', 'tű',
    /* 28 */ 'csengettyű', 'tetű', 'ború',
    /* 30 */ 'keselyű', 'koszorú', 'fogantyú',
    /* 32 */ 'esztendő', 'selejtező', 'esernyő',
    /* 33 */ 'sas', 'sás', 'lap', 'láp', 'bab', 'báb', 'kor', 'kór', 'kar', 'kár', 'háj', 'csap', 'csáp', 'mez', 'méz',
    /* 34 */ 'báj', 'agy', 'ágy', 'gaz', 'gáz', 'Örs', 'őrs', 'boci', 'Évi', 'mozi', 'Kati', 'póni', 'fagyi', 'maci',
    /* 35 */ 'masni', 'Sanyi', 'sámli', 'néni', 'bácsi', 'kifli', 'hiszti', 'kanári', 'zokni', 'öcsi', 'hobbi', 'puszi',
    /* 36 */ 'zsűri', 'lokni', 'Zoli', 'foci', 'Tibi', 'makk', 'csekk', 'lakk', 'csuka', 'bakancs',
    /* 37 */ 'toll', 'szél', 'küllő', 'olló', 'bál', 'pillangó', 'boly',
    /* 38 */ 'hajtás', 'agancs', 'éjjel', 'Anna', 'öccs', 'meggyfa',
    /* 39 */ 'kanna', 'poggyász', 'szalonna', 'hegy', 'macska', 'sajt', 'szánkó',
    /* 40 */ 'uzsonna', 'morgás', 'véső', 'újság', 'forrás', 'konty',
    /* 41 */ 'varrás', 'édesség', 'pötty', 'sírás', 'egészség', 'tavaly', 'ponty', 'orr', 'vadság',
    /* 42 */ 'csúszda', 'pinty', 'sorrend', 'orvosság', 'összeg', 'Mátyás', 'kancsó', 'háló', 'vetítő', 'eső',
    /* 43 */ 'evezőt', 'kaput', 'pónit', 'patkót', 'hegedűt', 'kiflit', 'csikót', 'bált', 'fagyit', 'csengőt',
    /* 44 */ 'húst', 'cipőt', 'odút', 'fésűt', 'ajtót', 'iskolát', 'repülőt', 'ecset', 'kéményt', 'vonat',
    /* 45 */ 'kabát', 'lapát', 'hát', 'asztalt', 'állat', 'gombát', 'házat', 'liszt',
    /* 46 */ 'kezet', 'épület', 'könyvet', 'széket', 'út', 'erdőt', 'rét', 'hattyút', 'kacat', 'hazát', 'rétet', 'teát',
    /* 47 */ 'boltból', 'hóból', 'dióból', 'kőből', 'kertből', 'helyből', 'holdtól', 'varjútól', 'vályútól',
    /* 48 */ 'pénztől', 'földtől', 'ködtől', 'útról', 'fiókról', 'lábról', 'kézről', 'betűről', 'ecsetről', 'házról',
    /* 49 */ 'kislány', 'kutya', 'fa', 'növény', 'ember', 'gomba', 'egér',
    /* 50 */ 'számítógép', 'tolltartó', 'táncol', 'kerékpár', 'roller', 'füzet', 'szék', 'tál',
    /* 51 */ 'illat', 'barátság', 'hang', 'szépség', 'boldogság', 'szeretet', 'butaság', 'érzés',
    /* 52 */ 'szerelem', 'lámpa', 'szín', 'harag', 'gyerek', 'tölgyfa',
    /* 53 */ 'fotel', 'pipacs', 'tányér', 'televízió', 'béke',
    /* 54 */ 'autók', 'lány', 'felhők', 'városok', 'lányok', 'férfi', 'barát',
    /* 55 */ 'uszoda', 'lámpák', 'gyerekek', 'színészek', 'tulipán', 'tudósok', 'szobor', 'paripák', 'írók',
    /* 56 */ 'bácsik', 'medve', 'képek', 'pék', 'falak', 'árok', 'házak', 'fiókok', 'tök', 'fogak',
    /* 57 */ 'fék', 'főnök', 'zsebek', 'várak', 'tyúk', 'ízek', 'pók', 'lábak', 'fánk', 'tok', 'emlék', 'ék',
    /* 58 */ 'nyak', 'állatok', 'láncok', 'zsák', 'kertek', 'lék', 'füzetek', 'illatok', 'könyvek',
    /* 59 */ 'Péter', 'Katalin', 'Cirmi', 'Rex', 'Piroska', 'Micó', 'Bodri', 'Mihály', 'Szilvia',
    /* 60 */ 'Cili', 'Bundás', 'Károly', 'Orsolya', 'Bajusz', 'Cézár', 'Emese', 'Elek', 'elefánt',
    /* 61 */ 'Eszter', 'Erzsébet', 'eper', 'ecet', 'Gyöngyi', 'Gyula', 'Gyöngyvér',
    /* 62 */ 'gyík', 'gyertya', 'György', 'kör', 'Kolos', 'Klára',
    /* 63 */ 'Ottó', 'kéz', 'Olivér', 'osztály', 'olaj', 'Olívia', 'ország', 'Olga', 'Kína',
    /* 64 */ 'Debrecen', 'Szlovákia', 'Miskolc', 'Ausztria', 'Szeged', 'Románia', 'Duna', 'Pécs', 'Bükk',
    /* 65 */ 'Mátra', 'Tisza', 'Pilis', 'Rába', 'Körös', 'Mecsek', 'Kőszeg', 'Börzsöny', 'Szerbia', 'Berettyó',
    /* 66 */ 'hegység', 'völgy', 'Bodrog', 'Bakony', 'szakadék',
    /* 67 */ 'medence', 'Cserhát', 'Fertő', 'Zsámbék',
    /* 68 */ 'dombság', 'Eger', 'patak', 'Ukrajna', 'fennsík'
  ];


  // Fill-in words, grouped by length and first letter.
  var EXTRA = {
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
      b: ['bab', 'bor', 'bot', 'bal', 'báb', 'bűn', 'bér', 'bús', 'bog', 'búb'],
      c: ['cél', 'cég', 'cet', 'cár'],
      cs: ['csók', 'csap', 'csúcs', 'csak', 'csel'],
      d: ['dal', 'dob', 'dió', 'díj'],
      dzs: ['dzsem', 'dzsip', 'dzsúsz'],
      e: ['eke', 'eső', 'erő', 'est'],
      'é': ['érc', 'érv', 'élő', 'épp'],
      f: ['fal', 'fej', 'fül', 'fog'],
      g: ['gép', 'gól', 'gát', 'gém'],
      gy: ['gyár', 'gyík', 'gyep', 'gyom'],
      h: ['hal', 'ház', 'hét', 'hús', 'hegy', 'híd', 'hab', 'hír', 'hit', 'hon'],
      i: ['ima', 'ide', 'iga', 'ing'],
      'í': ['íme', 'író'],
      j: ['jég', 'jel', 'jog', 'jön', 'juh', 'jegy'],
      k: ['kép', 'kéz', 'kar', 'kés', 'kád', 'kos', 'kék', 'köd', 'kín'],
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
      s: ['sas', 'sün', 'sor', 'sír', 'sík', 'sok', 'sín', 'sem', 'sav'],
      sz: ['szem', 'szél', 'szív', 'szál', 'szép'],
      t: ['tál', 'tej', 'tíz', 'tűz', 'tea', 'tél', 'tök', 'tag', 'tus', 'tor'],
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

  var MIN_PER_LETTER = 4;
  var cache = {};

  /**
   * Words of a given length, grouped by first letter: book words first,
   * then EXTRA words only where the book has fewer than MIN_PER_LETTER.
   * Each entry is { word, source: 'book' | 'extra' }.
   */
  function byLetter(len) {
    if (cache[len]) return cache[len];
    var groups = {}, seen = {};
    function add(w, source) {
      var key = w.toLowerCase();
      if (seen[key] || A.length(w) !== len) return;
      seen[key] = true;
      var l = A.firstLetter(w);
      (groups[l] = groups[l] || []).push({ word: w, source: source });
    }
    BOOK.forEach(function (w) { add(w, 'book'); });
    var extra = EXTRA[len] || {};
    A.LETTERS.forEach(function (l) {
      (extra[l] || []).forEach(function (w) {
        if ((groups[l] || []).length < MIN_PER_LETTER) add(w, 'extra');
      });
    });
    return (cache[len] = groups);
  }

  /**
   * For the "same first letter" stages: every word of this length starting
   * with `letter` - book words first, then all EXTRA words of that letter
   * (not capped at MIN_PER_LETTER, since these stages need 11 words).
   */
  function sameLetter(len, letter) {
    var seen = {}, out = [];
    function add(w) {
      var key = w.toLowerCase();
      if (seen[key] || A.length(w) !== len || A.firstLetter(w) !== letter) return;
      seen[key] = true;
      out.push(w);
    }
    BOOK.forEach(add);
    var bookCount = out.length;
    (((EXTRA[len] || {})[letter]) || []).forEach(add);
    return { words: out, bookCount: bookCount };
  }

  /** Flat list of the words used for a given length. */
  function pool(len) {
    var g = byLetter(len), out = [];
    A.LETTERS.forEach(function (l) {
      (g[l] || []).forEach(function (e) { out.push(e.word); });
    });
    return out;
  }

  var api = { BOOK: BOOK, EXTRA: EXTRA, MIN_PER_LETTER: MIN_PER_LETTER, byLetter: byLetter, pool: pool, sameLetter: sameLetter };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HuWords = api;
})(this);
