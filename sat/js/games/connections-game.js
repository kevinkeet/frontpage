// SAT Daily — Connections: group 16 terms into 4 categories (math + reading/writing).
(function () {
  const { el, toast, modal, share, dayIndex, seededRng, shuffle } = SAT.util;
  const store = SAT.store;
  const PUZZLES = window.SAT_CONNECTIONS;
  const COLORS = ['🟨', '🟩', '🟦', '🟪'];
  const MAX_MISTAKES = 4;

  // Long words shrink instead of breaking mid-word ("CLAMOROU / S").
  function sizeClass(item) {
    const longest = Math.max(...item.split(/[\s-]+/).map((w) => w.length));
    if (longest >= 13) return ' xxlong';
    if (longest >= 12) return ' xlong';
    if (longest >= 10) return ' long';
    if (longest >= 8) return ' mid';
    return '';
  }

  function dailyIdx() { return ((dayIndex() % PUZZLES.length) + PUZZLES.length) % PUZZLES.length; }

  function render(view, practice) {
    const day = SAT.util.todayStr(); // pin: a session crossing midnight stays on this day
    let resultTimer = null;
    const pIdx = practice
      ? (dailyIdx() + 1 + Math.floor(Math.random() * (PUZZLES.length - 1))) % PUZZLES.length
      : dailyIdx();
    const puzzle = PUZZLES[pIdx];

    const itemGroup = {}; // item -> group index (0 = easiest)
    puzzle.groups.forEach((g, gi) => g.items.forEach((it) => (itemGroup[it] = gi)));

    let solved = [];   // group indices in solve order
    let mistakes = 0;
    let history = [];  // each guess: array of 4 group indices
    let selected = [];
    let over = false;
    let gameWon = false;
    let busy = false;        // true while the submit animation plays
    let guessed = [];        // sorted item-sets already tried (NYT: "Already guessed!")
    const timeouts = [];

    const done = !practice && store.dailyRecord('conn', day);
    if (done) {
      solved = done.solved.slice();
      mistakes = done.mistakes;
      history = done.history || [];
      gameWon = !!done.won;
      over = true;
    } else if (!practice) {
      const wip = store.getProgress('conn', day);
      if (wip) {
        solved = (wip.solved || []).slice();
        mistakes = wip.mistakes || 0;
        history = (wip.history || []).slice();
        guessed = (wip.guessed || []).slice();
      }
    }

    const rng = practice ? Math.random : seededRng(dayIndex() * 7919 + 13);
    let tiles = shuffle(
      puzzle.groups.flatMap((g) => g.items).filter((it) => !solved.includes(itemGroup[it])),
      rng
    );

    view.appendChild(el('div', { class: 'game-head' }, [
      el('h1', { class: 'page-title' }, ['Connections']),
      practice ? el('span', { class: 'practice-tag' }, ['Practice']) : null
    ]));
    view.appendChild(el('p', { class: 'page-sub' }, ['Find four groups of four. Watch for red herrings — purple is always a trick.']));

    const solvedWrap = el('div');
    const grid = el('div', { class: 'conn-grid' });
    const mistakeRow = el('div', { class: 'mistake-dots' });
    const controls = el('div', { class: 'btn-row' });
    view.appendChild(solvedWrap);
    view.appendChild(grid);
    view.appendChild(mistakeRow);
    view.appendChild(controls);

    function drawSolved(animateLast) {
      solvedWrap.innerHTML = '';
      solved.forEach((gi, i) => {
        const g = puzzle.groups[gi];
        const fresh = animateLast && i === solved.length - 1;
        solvedWrap.appendChild(el('div', { class: 'solved-group c' + gi + (fresh ? ' fresh' : '') }, [
          el('h4', {}, [g.title]),
          el('p', {}, [g.items.join(', ')])
        ]));
      });
    }

    function drawGrid() {
      grid.innerHTML = '';
      tiles.forEach((it) => {
        const t = el('button', {
          class: 'conn-tile' + (selected.includes(it) ? ' sel' : '') + sizeClass(it),
          'data-item': it,
          onclick: () => {
            if (over || busy) return;
            if (selected.includes(it)) selected = selected.filter((s) => s !== it);
            else if (selected.length < 4) selected.push(it);
            drawGrid();
            drawControls();
          }
        }, [it]);
        grid.appendChild(t);
      });
    }

    function drawMistakes() {
      mistakeRow.innerHTML = '';
      mistakeRow.appendChild(el('span', {}, ['Mistakes remaining:']));
      for (let i = 0; i < MAX_MISTAKES; i++) {
        mistakeRow.appendChild(el('span', { class: 'mdot' + (i < mistakes ? ' used' : '') }));
      }
    }

    function drawControls() {
      controls.innerHTML = '';
      if (over) {
        controls.appendChild(el('button', { class: 'btn', onclick: () => showResult(gameWon) }, ['View results']));
        controls.appendChild(el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/connections/practice') }, ['Practice']));
        return;
      }
      controls.appendChild(el('button', {
        class: 'btn secondary small',
        onclick: () => { if (busy) return; tiles = shuffle(tiles); drawGrid(); }
      }, ['Shuffle']));
      controls.appendChild(el('button', {
        class: 'btn secondary small',
        onclick: () => { if (busy) return; selected = []; drawGrid(); drawControls(); }
      }, ['Deselect']));
      const submit = el('button', { class: 'btn small', onclick: submitGuess }, ['Submit']);
      if (selected.length !== 4 || busy) submit.disabled = true;
      controls.appendChild(submit);
    }

    function persist() {
      if (!practice) store.saveProgress('conn', { solved, mistakes, history, guessed }, day);
    }

    function later(fn, ms) { timeouts.push(setTimeout(fn, ms)); }

    function submitGuess() {
      if (busy || selected.length !== 4) return;
      const key = selected.slice().sort().join('|');
      if (guessed.indexOf(key) !== -1) { toast('Already guessed!'); return; }

      // NYT-style: the four tiles hop one after another, then the verdict.
      busy = true;
      drawControls();
      const selTiles = selected.map((it) => grid.querySelector('[data-item="' + CSS.escape(it) + '"]')).filter(Boolean);
      const reduce = SAT.util.reducedMotion();
      if (!reduce) selTiles.forEach((t, i) => { t.style.animationDelay = i * 90 + 'ms'; t.classList.add('hop'); });
      later(() => judge(key, selTiles), reduce ? 0 : 4 * 90 + 320);
    }

    function judge(key, selTiles) {
      busy = false;
      guessed.push(key);
      const groups = selected.map((it) => itemGroup[it]);
      history.push(groups.slice());
      const allSame = groups.every((g) => g === groups[0]);

      if (allSame) {
        solved.push(groups[0]);
        tiles = tiles.filter((it) => !selected.includes(it));
        selected = [];
        drawSolved(true);
        drawGrid();
        drawControls();
        if (solved.length === 4) return finish(true);
        persist();
        return;
      }

      const tally = {};
      groups.forEach((g) => (tally[g] = (tally[g] || 0) + 1));
      const maxSame = Math.max(...Object.values(tally));
      mistakes++;
      drawMistakes();
      drawControls();
      selTiles.forEach((t) => {
        t.classList.remove('hop');
        t.style.animationDelay = '';
        t.classList.add('shake');
        later(() => t.classList.remove('shake'), 400);
      });
      if (mistakes >= MAX_MISTAKES) return finish(false);
      toast(maxSame === 3 ? 'One away…' : 'Not a group');
      if (navigator.vibrate) navigator.vibrate(60);
      persist();
    }

    function finish(won) {
      over = true;
      gameWon = won;
      selected = [];
      store.recordConn(won, mistakes);
      SAT.util.award(won ? Math.max(10, 25 - mistakes * 3) : 10, grid);
      if (!won) {
        // Reveal the missing groups one by one, easiest first.
        const missing = puzzle.groups.map((_, gi) => gi).filter((gi) => !solved.includes(gi));
        missing.forEach((gi, i) => later(() => {
          solved.push(gi);
          tiles = tiles.filter((it) => itemGroup[it] !== gi);
          drawSolved(true);
          drawGrid();
        }, 500 + i * 650));
      }
      const finalSolved = solved.concat(puzzle.groups.map((_, gi) => gi).filter((gi) => !solved.includes(gi)));
      if (!practice) store.completeDaily('conn', { won, solved: finalSolved, mistakes, history }, day);
      drawControls();
      if (won) later(() => SAT.util.confetti({ count: mistakes === 0 ? 180 : 110 }), 350);
      const revealMs = won ? 900 : 500 + (4 - solved.length) * 650 + 500;
      resultTimer = setTimeout(() => showResult(won), revealMs);
    }

    function emojiGrid() {
      return history.map((guess) => guess.map((g) => COLORS[g]).join('')).join('\n');
    }

    // Groups she solved herself (not the ones revealed after the last miss).
    function found() { return history.filter((g) => g.every((x) => x === g[0])).length; }

    function showResult(won) {
      const num = dayIndex() + 1;
      modal(el('div', {}, [
        el('h2', {}, [won ? (mistakes === 0 ? 'Perfect! 🌟' : 'Solved it!') : 'So close!']),
        el('p', { class: 'sub' }, [won
          ? 'You found all four groups with ' + mistakes + ' mistake' + (mistakes === 1 ? '' : 's') + '.'
          : 'You found ' + found() + ' of 4 groups. The purple ones are meant to be devious. Tomorrow’s puzzle is waiting.']),
        el('div', { class: 'share-grid' }, [emojiGrid()]),
        el('div', { class: 'btn-row' }, [
          practice ? null : el('button', {
            class: 'btn',
            onclick: () => share('SAT Daily Connections #' + num + (won ? ' ✓' : ' ✗'), emojiGrid())
          }, ['Share']),
          el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/connections/practice') }, ['Practice another']),
          el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/') }, ['Home'])
        ])
      ]));
    }

    drawSolved();
    drawGrid();
    drawMistakes();
    drawControls();

    return () => {
      if (resultTimer) clearTimeout(resultTimer);
      timeouts.forEach(clearTimeout);
    };
  }

  SAT.router.register('/connections', (view) => render(view, false));
  SAT.router.register('/connections/practice', (view) => render(view, true));
})();
