/* Browser UI: drag-and-drop list, Done/Next flow, saved progress. */
(function () {
  'use strict';

  var A = window.HuAlphabet, G = window.HuGame;
  var STORE = 'abc-rendezo-v1';

  var $ = function (id) { return document.getElementById(id); };
  var listEl = $('list'), msgEl = $('message'), doneBtn = $('doneBtn'), nextBtn = $('nextBtn');

  // ---------- state ----------
  function fresh() {
    return {
      v: 2,
      stage: 0,
      stars: 0,
      finished: false,
      stats: { rounds: 0, perfect: 0, mistakes: 0 },
      round: null,          // { words, hadMistake, solved, marked: [word…] }
      recent: []
    };
  }
  var state = load();

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE));
      if (s && typeof s.stage === 'number') {
        if (!s.v) {
          // v1 had 20 stages (4 levels x 5). Keep the child's level and step.
          s.stage = G.stageIndex(Math.floor(s.stage / 5), s.stage % 5);
          s.v = 2;
        }
        return s;
      }
    } catch (e) { /* ignore */ }
    return fresh();
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function startRound() {
    var r = G.newRound(state.stage, { recent: state.recent });
    state.round = { words: r.words, hadMistake: false, solved: false, marked: [] };
    state.recent = r.words.slice();
    save();
    render();
  }

  // ---------- rendering ----------
  function renderAbc() {
    $('abcStrip').innerHTML = A.LETTERS.map(function (l) {
      return '<span>' + l.charAt(0).toUpperCase() + l.slice(1) + '</span>';
    }).join('');
  }

  function renderProgress() {
    var html = '';
    var curLevel = G.stageInfo(state.stage).levelIndex;
    G.LEVELS.forEach(function (lvl, li) {
      var cur = curLevel === li && !state.finished;
      html += '<div class="lvl' + (cur ? ' current' : '') + '"><div class="name">' +
        lvl.level + '. szint · ' + lvl.wordLength + ' betűs</div><div class="dots">';
      G.STAGES.forEach(function (st, idx) {
        if (st.levelIndex !== li) return;
        var cls = (idx < state.stage || state.finished) ? 'done' : (idx === state.stage ? 'now' : '');
        if (st.sameFirst) cls += ' same';
        var title = st.sameFirst
          ? st.count + ' db ' + st.wordLength + ' betűs szó, azonos kezdőbetűvel'
          : st.count + ' szó';
        html += '<span class="dot ' + cls + '" title="' + title + '">' +
          (st.sameFirst ? 'A' + st.count : st.count) + '</span>';
      });
      html += '</div></div>';
    });
    $('levels').innerHTML = html;
    $('stars').textContent = state.stars;
  }

  function renderTask() {
    var info = G.stageInfo(state.stage);
    var step = ' (' + (info.stepInLevel + 1) + '/' + info.stepsPerLevel + ')';
    if (info.sameFirst && !state.finished) {
      // the round on screen may still be the previous, solved one
      var r = state.round, first = r && !r.solved && r.words.length ? A.firstLetter(r.words[0]) : '';
      $('title').textContent = info.level + '. szint – ráadás: ' + info.wordLength + ' betűs szavak';
      $('subtitle').textContent = (first
        ? 'Mind a ' + info.count + ' szó ' + first.toUpperCase() + ' betűvel kezdődik'
        : info.count + ' szó, mind ugyanazzal a betűvel kezdődik') +
        ' – figyeld a következő betűket!' + step;
      return;
    }
    $('title').textContent = info.level + '. szint – ' + info.wordLength + ' betűs szavak';
    $('subtitle').textContent = state.finished
      ? 'Minden szintet teljesítettél!'
      : 'Tedd ' + info.count + ' szót betűrendbe!' + step;
  }

  function cardHtml(word) {
    var cls = 'card';
    var r = state.round;
    if (r.solved) cls += ' right';
    else if (r.marked.indexOf(word) !== -1) cls += ' wrong';
    return '<li class="' + cls + '" data-word="' + word + '">' +
      '<span class="grip" aria-hidden="true">⋮⋮</span>' +
      '<span class="word">' + word + '</span>' +
      '</li>';
  }

  function renderList() {
    var w = state.round.words;
    listEl.innerHTML = w.map(function (word, i) { return cardHtml(word); }).join('');
  }

  function render() {
    renderProgress();
    renderTask();
    if (state.finished) {
      listEl.innerHTML = '<li class="finale">🏆</li>';
      setMessage('Gratulálok! Megtanultad a betűrendet! ⭐ ' + state.stars, 'good');
      doneBtn.hidden = true;
      nextBtn.hidden = false;
      nextBtn.textContent = 'Játszom még (11 szó, 5 betűs)';
      return;
    }
    renderList();
    doneBtn.hidden = state.round.solved;
    nextBtn.hidden = !state.round.solved;
    nextBtn.textContent = 'Tovább ➜';
  }

  function setMessage(text, kind) {
    msgEl.textContent = text || '';
    msgEl.className = 'message' + (kind ? ' ' + kind : '');
  }

  // ---------- moving words ----------
  function readOrder() {
    state.round.words = Array.prototype.map.call(listEl.children, function (li) {
      return li.getAttribute('data-word');
    });
  }

  function unmark(word) {
    var m = state.round.marked, k = m.indexOf(word);
    if (k !== -1) m.splice(k, 1);
  }

  // Pointer drag: the card follows the finger; neighbours swap when crossed.
  // Positions use page coordinates so the page may scroll mid-drag; holding
  // a card near the top/bottom edge of the screen scrolls the page.
  var drag = null;
  var EDGE = 70;

  function pageY(clientY) { return clientY + window.scrollY; }

  function dragUpdate() {
    var li = drag.li;
    var y = pageY(drag.clientY);
    var offset = y - drag.startY;
    if (Math.abs(offset) > 3) drag.moved = true;
    // swap past as many neighbours as the finger has crossed (fast drags)
    for (var guard = 0; guard < 50; guard++) {
      var mid = drag.baseTop + (y - drag.startY) + li.offsetHeight / 2;
      var next = li.nextElementSibling, prev = li.previousElementSibling;
      if (next && mid > next.offsetTop + next.offsetHeight / 2) {
        listEl.insertBefore(next, li);
      } else if (prev && mid < prev.offsetTop + prev.offsetHeight / 2) {
        listEl.insertBefore(li, prev);
      } else break;
      // keep the card under the finger after a swap
      var newTop = li.offsetTop;
      drag.startY += newTop - drag.baseTop;
      drag.baseTop = newTop;
    }
    li.style.transform = 'translateY(' + (y - drag.startY) + 'px)';
  }

  function autoScroll() {
    if (!drag) return;
    var h = window.innerHeight, dy = 0;
    var dir = drag.clientY - drag.downY;  // only scroll toward where the card is being moved
    if (Math.abs(dir) < 20) { drag.raf = requestAnimationFrame(autoScroll); return; }
    if (dir < 0 && drag.clientY < EDGE) dy = -Math.ceil((EDGE - drag.clientY) / 6);
    else if (dir > 0 && drag.clientY > h - EDGE) dy = Math.ceil((drag.clientY - (h - EDGE)) / 6);
    if (dy) {
      var before = window.scrollY;
      window.scrollBy(0, dy);
      if (window.scrollY !== before) dragUpdate();
    }
    drag.raf = requestAnimationFrame(autoScroll);
  }

  listEl.addEventListener('pointerdown', function (e) {
    var li = e.target.closest('li.card');
    if (!li || state.round.solved) return;
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    li.setPointerCapture(e.pointerId);
    li.classList.add('dragging');
    drag = { li: li, id: e.pointerId, clientY: e.clientY, downY: e.clientY, startY: pageY(e.clientY),
             baseTop: li.offsetTop, moved: false };
    drag.raf = requestAnimationFrame(autoScroll);
  });

  listEl.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag.clientY = e.clientY;
    dragUpdate();
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var li = drag.li;
    cancelAnimationFrame(drag.raf);
    li.classList.remove('dragging');
    li.style.transform = '';
    var before = state.round.words.join('|');
    readOrder();
    if (state.round.words.join('|') !== before) unmark(li.getAttribute('data-word'));
    drag = null;
    save();
    renderList();
  }
  listEl.addEventListener('pointerup', endDrag);
  listEl.addEventListener('pointercancel', endDrag);

  // ---------- Done / Next ----------
  doneBtn.addEventListener('click', function () {
    var r = state.round;
    var res = G.check(state.stage, r.words);
    var info = G.stageInfo(state.stage);

    if (res.correct) {
      r.solved = true;
      r.marked = [];
      state.stats.rounds++;
      var nxt = G.nextStage(state.stage, r.hadMistake);
      if (nxt.advanced) {
        state.stats.perfect++;
        state.stars++;
        celebrate();
        if (nxt.finished) {
          state.finished = true;
        } else {
          state.stage = nxt.stage;
          var ni = G.stageInfo(state.stage);
          setMessage(ni.sameFirst
            ? 'Hibátlan! Ráadás: ' + ni.count + ' db ' + ni.wordLength + ' betűs szó, mind ugyanazzal a betűvel kezdődik! 🎯'
            : ni.level !== info.level
            ? 'Hibátlan! Jöhet a ' + ni.level + '. szint: ' + ni.wordLength + ' betűs szavak! 🎉'
            : 'Hibátlan! Jöhet ' + ni.count + ' szó! ⭐', 'good');
        }
      } else {
        setMessage('Most már jó! Ezt még egyszer játsszuk, új szavakkal.', 'good');
      }
      save();
      render();
      return;
    }

    if (!r.hadMistake) state.stats.mistakes++;
    r.hadMistake = true;
    if (info.markMistakes) {
      r.marked = res.misplaced.map(function (i) { return r.words[i]; });
      setMessage(r.marked.length === 1
        ? 'A pirossal jelölt szó nincs a helyén. Tedd a jó helyre!'
        : 'A pirossal jelölt ' + r.marked.length + ' szó nincs a helyén. Tedd őket a jó helyre!', 'bad');
    } else {
      r.marked = [];
      setMessage('Valami nincs a helyén. Keresd meg, és javítsd ki!', 'bad');
    }
    save();
    renderList();
  });

  nextBtn.addEventListener('click', function () {
    if (state.finished) {
      // free play on the hardest stage; progress stays complete
      state.finished = false;
      state.stage = G.TOTAL_STAGES - 1;
    }
    setMessage('');
    startRound();
  });

  $('resetBtn').addEventListener('click', function () {
    if (!confirm('Biztosan elölről kezded? A haladás törlődik.')) return;
    state = fresh();
    setMessage('');
    startRound();
  });

  function celebrate() {
    var box = $('celebrate');
    var colors = ['#f5b700', '#2f7de1', '#2e9d57', '#d9480f', '#9b59b6'];
    var html = '';
    for (var i = 0; i < 40; i++) {
      html += '<span class="confetti" style="left:' + (Math.random() * 100) + 'vw;background:' +
        colors[i % colors.length] + ';animation-delay:' + (Math.random() * .4) + 's"></span>';
    }
    box.innerHTML = html;
    box.hidden = false;
    setTimeout(function () { box.hidden = true; box.innerHTML = ''; }, 2200);
  }

  // ---------- boot ----------
  renderAbc();
  if (!state.round && !state.finished) startRound();
  else render();
})();
