# ABC-rendező – Hungarian alphabetical-order game for kids

*Teaching Tools › Alphabet*

## Goal

A game that teaches a child to put Hungarian words into **alphabetical order**
(betűrend), using the full, official Hungarian alphabet. Difficulty grows with
word length and with the number of words per round. It runs in the browser
(phone, tablet, desktop) and is hosted on Google Cloud (GCP).

## The Hungarian alphabet (44 letters, official order)

a á b c **cs** d **dz** **dzs** e é f g **gy** h i í j k l **ly** m n **ny** o ó ö ő
p q r s **sz** t **ty** u ú ü ű v w x y z **zs**

* Double and triple letters (cs, dz, dzs, gy, ly, ny, sz, ty, zs) are **one letter**.
* Accented vowels are separate letters in the alphabet.

### Ordering rules used (AkH. 12th edition, rules 15–17)

1. Words are compared letter by letter, where a letter is an alphabet letter,
   not a character: *gyár* = gy·á·r, *dzsem* = dzs·e·m.
2. A multi-character letter comes after its single-character start:
   *cukor* < *csiga* (c before cs), *sün* < *szem*, *nap* < *nyak*, *zab* < *zsák*.
3. A doubled long consonant is two letters: *hosszú* = h·o·sz·sz·ú,
   *hattyú* = h·a·ty·ty·ú.
4. Short and long vowel pairs **a–á, e–é, i–í, o–ó, ö–ő, u–ú, ü–ű** count as the
   same letter on the first pass (*ár* < *az*, because r < z). Only when two
   words are otherwise identical does the short one come first (*kor* < *kór*).
   o/ó and ö/ő are *different* letters (*olló* < *ököl*).
5. A shorter word that is the start of a longer one comes first (*az* < *azt*).

The game never puts two words in a round that differ only in vowel length
(kor/kór), so the child never needs rule 4's tie-break.

## Word length = number of alphabet letters

"2-letter word" means 2 alphabet letters: *egy* (e·gy), *sző* (sz·ő), *ágy* (á·gy)
are 2-letter words. This is how Hungarian children count letters.

## Levels and stages

| Level | Words used     | Stages (words per round) | Mistakes marked? |
|-------|----------------|--------------------------|------------------|
| 1     | 2-letter words | 3 → 5 → 7 → 9 → 11 → **bonus: 11 three-letter words, same first letter** | yes |
| 2     | 3-letter words | 3 → 5 → 7 → 9 → 11 → **bonus: 11 four-letter words, same first letter** | yes |
| 3     | 4-letter words | 3 → 5 → 7 → 9 → 11       | yes              |
| 4     | 5-letter words | 3 → 5 → 7 → 9 → 11       | **no**           |

22 stages in total. The game starts at level 1 with 3 words.

**Bonus stages ("ráadás"):** after 11 two-letter words, the child gets 11
*three*-letter words that all start with the same letter (e.g. kép, kos, kor,
kád, kék, kéz, kút, kín, köd, kar, kör), so in practice they again order by two
letters. After 11 three-letter words come 11 *four*-letter words with one
shared first letter. The letter changes from round to round. The screen
says which letter they all start with, and the progress bar shows these
stages as a purple "A11" dot.

## How a round works

1. The child gets N shuffled words (never already in order).
2. They drag and drop the words into alphabetical order (no buttons), then press **Kész!** (Done).
   Word cards are not full width: on a phone the free strip beside them is for
   scrolling the page (e.g. down to the Done button); dragging a card near the
   top/bottom edge of the screen scrolls too.
3. **Correct on the first try** → star ⭐, move to the next stage
   (e.g. 3 → 5 words; after 11 words → next level with 3 words).
4. **Wrong** →
   * **Levels 1–3:** the words that are in the wrong *order* are coloured.
     It is about **order, not position**: if one word is misplaced, everything
     after it is also shifted, but only that one word is marked. Technically:
     the marked words are the smallest set whose moving makes the list
     correct (all words outside a longest increasing subsequence).
   * **Level 4:** nothing is marked; the message just says something is out
     of place. The child has to find it.
   * The child **must fix** the order and press Done again; they cannot skip.
   * Once fixed, the **same stage is played again** with new words (e.g. a
     mistake on 7 four-letter words → fix it → another 7 four-letter words;
     if that one is right first time → 9 four-letter words).
5. After the last stage (11 five-letter words) there is a finale screen;
   the child can keep playing 11-word rounds.

## Progress

* Shown at the top: the 4 levels with their 5 stages (3, 5, 7, 9, 11); done
  stages are gold, the current one blue. Stars count perfect rounds.
* Saved in the browser (localStorage), so closing the page keeps progress.
  "Újrakezdés" restarts from the beginning.
* An expandable strip shows the 44-letter alphabet as a reference.

## Word bank

* **Source:** the word list of the workbook page *Másolás, tollbamondás – Szóról
  szóra* (lines 1–68, 566 distinct words, including names such as *Évi*, *Ödön*,
  *Rex*, which keep their capital letter). Hyphenated names (*Szelidi-tó,
  Tisza-tó, Budai-hegység*) are left out. Two words that look like misprints in
  the book were also left out: *fagyú* (line 38) and *bólya* (line 40).
* A word's level follows from its length in alphabet letters; book words longer
  than 5 letters are not used by the game.
* **Fill-in rule:** extra (non-book) words are only added where the book has
  fewer than **4 words for a given letter at a given length**, and only up to 4.
* Result:

  | Length | Book words | Fill-in words | Letters still under 4 |
  |--------|-----------:|--------------:|-----------------------|
  | 2      | 13         | 75            | many (few 2-letter words exist); none at all for c, g, z, zs, ly, ty, dz, dzs, q, w, x, y |
  | 3      | 69         | 70            | dzs, í, ly, ó, ő, ty, u, ú, ü, zs; none for dz, ű, q, w, x, y |
  | 4      | 137        | 54            | dzs, j, ő, w, zs; none for dz, ly, ty, ű, q, x, y |
  | 5      | 171        | 54            | í, ly, ó, ty, ú, ü, ű; none for dz, dzs, q, w, x, y |

* Hungarian has (almost) no words starting with **dz, q, w, x, y**, so those
  gaps are real. The game draws from all words of a length, so gaps never block play.
* **Bonus stages** need 11 words with one first letter. They use the book's
  words for that letter first and extra words only to reach 11. Four-letter
  bonus rounds: b, e and k come straight from the book (12, 11 and 16 words);
  f, gy and p are topped up. Three-letter bonus rounds: no letter has 11 in
  the book, so b, h, k, s and t are topped up with extra 3-letter words
  (e.g. kád, kos, kék, köd, kín for k).
* Words live in `public/js/words.js` (`BOOK` and `EXTRA`). `npm test` checks every
  word and prints the table above.

## Technical design

* Static web app (HTML/CSS/vanilla JS, no build step, works offline once loaded).
  * `public/js/alphabet.js` – letters, splitting words into letters, comparator, "misplaced" detection.
  * `public/js/words.js` – word bank.
  * `public/js/game.js` – levels, stages (incl. bonus stages), round generation, checking, progression.
  * Saved progress from the older 20-stage version is migrated (same level and step).
  * `public/js/ui.js` – touch/mouse drag-and-drop, buttons, progress, saving.
* Interface language: Hungarian.
* Hosting on GCP: Cloud Run with the included `Dockerfile` (nginx, port 8080):

  ```bash
  gcloud run deploy abc-rendezo --source . --region europe-west1 --allow-unauthenticated
  ```

  (App Engine standard or a Cloud Storage static bucket work too — it is only static files.)
* **Live deployment:** https://abc-rendezo-144318399804.europe-west1.run.app
  * GCP project `teaching-tools-60792` ("Teaching Tools"), billing account "add-ons".
  * Cloud Run service `abc-rendezo`, region `europe-west1`, public, max 2 instances, 256 MiB.
  * Redeploy: `gcloud run deploy abc-rendezo --source . --region europe-west1 --project teaching-tools-60792`
* Tests: `npm test` (Node, no dependencies).

## Possible next steps

* Child profiles (several kids on one device) or cloud-saved progress.
* Read words aloud (speech) and pictures for words.
* More words for thin letters; teacher view with statistics.
