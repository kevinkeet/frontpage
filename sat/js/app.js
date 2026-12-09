// SAT Daily — home + progress pages.
(function () {
  const { el, dayIndex, modal } = SAT.util;
  const store = SAT.store;

  const GAMES = [
    { key: 'drill', route: '/focus', cls: 'mini', icon: '🎯', name: 'Focus',
      desc: 'Today’s skill on the 30-day syllabus: learn the card, drill 4 questions.',
      result: (r) => (window.SAT_SKILLS ? window.SAT_SKILLS.name(r.skill) : '') + ' — ' + r.correct + '/' + r.total },
    { key: 'mini', route: '/mini', cls: 'mini', icon: '🔵', name: 'The Mini',
      desc: '5 SAT questions picked for you: focus, weak spots, something new.',
      result: (r) => r.correct + '/' + r.total + ' in ' + Math.floor(r.seconds / 60) + ':' + String(r.seconds % 60).padStart(2, '0') },
    { key: 'deepcut', route: '/deepcut', cls: 'deep', icon: '🤿', name: 'Deep Cut',
      desc: 'A word dive: everyday answers keep you near the surface; SAT power words take you deep.',
      result: (r) => (SAT.deepCut ? SAT.deepCut.fmtDepth(SAT.deepCut.depthFor(r.score)) : r.score + ' pts') + ' · ' + r.rank },
    { key: 'vocab', route: '/vocab', cls: 'vocab', icon: '🟩', name: 'Vocab',
      desc: 'Guess the SAT word from its definition. Wordle rules, test-day payoff.',
      result: (r) => (r.won ? 'Solved in ' + r.guesses.length + '/6' : 'Revealed — see the word') },
    { key: 'editor', route: '/editor', cls: 'sprint', icon: '✏️', name: 'The Editor',
      desc: '90 seconds of grammar fixes — punctuation, agreement, usage.',
      result: (r) => r.score + ' fixed in 90s' },
    { key: 'conn', route: '/connections', cls: 'conn', icon: '🟪', name: 'Connections',
      desc: 'Sort 16 terms into 4 groups — math and reading mixed together.',
      result: (r) => (r.won ? 'Solved with ' + r.mistakes + ' mistake' + (r.mistakes === 1 ? '' : 's') : 'Out of guesses') },
    { key: 'sprint', route: '/sprint', cls: 'sprint', icon: '⚡', name: 'Sprint',
      desc: '60 seconds of rapid-fire SAT math — vertex spots, slopes, percents, trig.',
      result: (r) => r.score + ' correct in 60s' }
  ];

  // ---------- Daily plan: Focus + one bonus game ----------
  // Weighted toward the two most fun games (Deep Cut, Connections) with the
  // adaptive Mini still twice a week. Everything else lives under "More games".
  const BONUS_CYCLE = ['deepcut', 'conn', 'mini', 'deepcut', 'conn', 'vocab', 'mini'];

  function bonusGame() {
    const i = ((dayIndex() % BONUS_CYCLE.length) + BONUS_CYCLE.length) % BONUS_CYCLE.length;
    return GAMES.find((g) => g.key === BONUS_CYCLE[i]);
  }

  // Used by the Focus result modal to offer "Continue: <bonus> →".
  SAT.dailyPlan = { bonus: bonusGame };

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  // "12 days to the SAT" when a test date is set, else "Day 9".
  function countdownLabel() {
    const days = store.daysToTest();
    if (days === null || days < 0) return 'Day ' + store.planDay();
    if (days === 0) return 'Test day! You’ve got this';
    return days + (days === 1 ? ' day' : ' days') + ' to the SAT';
  }

  function testDateInput() {
    const today = SAT.util.todayStr();
    return el('input', {
      type: 'date', class: 'date-input', min: today, value: store.testDate() || '',
      'aria-label': 'SAT test date'
    });
  }

  function welcomeCard() {
    const date = testDateInput();
    return el('div', { class: 'welcome-card' }, [
      el('h2', {}, ['Hi! Here’s how this works 👋']),
      el('ul', { class: 'welcome-points' }, [
        el('li', {}, ['Every day: one short lesson, then one game. About 5 minutes.']),
        el('li', {}, ['Questions you miss come back a few days later until they stick.']),
        el('li', {}, ['Your progress saves on this device. No account needed.'])
      ]),
      el('label', { class: 'welcome-label' }, ['When’s your SAT? ', el('span', { class: 'muted' }, ['(optional)'])]),
      date,
      el('div', { class: 'btn-row' }, [
        el('button', {
          class: 'btn', onclick: () => {
            if (date.value) store.setTestDate(date.value);
            store.setWelcomed();
            SAT.router.navigate('/');
          }
        }, ['Let’s go']),
        el('button', { class: 'btn secondary', onclick: () => { store.setWelcomed(); SAT.router.navigate('/'); } }, ['Skip'])
      ]),
      isStandalone() ? null : el('p', { class: 'welcome-tip' }, [
        '📱 Tip: on your phone, tap Share → “Add to Home Screen” so this opens like an app.'
      ])
    ]);
  }

  // Last 7 days, today on the right; a check on each day she played.
  function weekStrip() {
    const row = el('div', { class: 'week-strip', role: 'list', 'aria-label': 'Days played this week' });
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const played = store.playedOn(SAT.util.todayStr(d));
      const name = d.toLocaleDateString('en-US', { weekday: 'short' });
      row.appendChild(el('div', {
        class: 'week-day' + (played ? ' played' : '') + (i === 0 ? ' today' : ''),
        role: 'listitem', 'aria-label': name + (played ? ': played' : ': not played')
      }, [
        el('span', { class: 'week-dot' }, [played ? '✓' : '']),
        el('span', { class: 'week-label' }, [name.charAt(0)])
      ]));
    }
    return row;
  }

  // ---------- Game tiles ----------
  // Each game gets a small drawing of itself. Static markup, no user content.
  const TILE_ART = {
    drill:
      '<svg viewBox="0 0 64 64" width="60" height="60">' +
      '<circle cx="29" cy="35" r="26" fill="#2f5fd0"/><circle cx="29" cy="35" r="19" fill="#fff"/>' +
      '<circle cx="29" cy="35" r="12" fill="#2f5fd0"/><circle cx="29" cy="35" r="5" fill="#f2594b"/>' +
      '<path d="M30 34 L55 9" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M48 7 h9 v9" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    deepcut:
      '<div class="art-ocean"><svg viewBox="0 0 64 64" width="64" height="64">' +
      '<path d="M0 12 q8 -6 16 0 t16 0 t16 0 t16 0" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2.5"/>' +
      '<circle cx="48" cy="26" r="3" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>' +
      '<circle cx="53" cy="36" r="2" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/>' +
      '<circle cx="45" cy="44" r="4" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/></svg>' +
      '<span class="art-diver">🤿</span><span class="art-whale">🐋</span></div>',
    conn:
      '<div class="art-conn">' +
      '<i class="y"></i><i class="y"></i><i class="y"></i><i class="y"></i>' +
      '<i></i><i class="s"></i><i></i><i></i>' +
      '<i></i><i></i><i class="s"></i><i></i>' +
      '<i></i><i></i><i></i><i class="s"></i></div>',
    vocab:
      '<div class="art-wordle"><i class="g">L</i><i class="y">U</i><i class="x">C</i><i class="g">I</i><i class="g">D</i></div>',
    mini:
      '<div class="art-mini"><i>A</i><i class="on">B ✓</i><i>C</i><i>D</i></div>',
    editor:
      '<div class="art-editor"><span class="art-struck">it’s</span><span class="art-fix">its</span></div>',
    sprint:
      '<svg viewBox="0 0 64 64" width="60" height="60">' +
      '<path d="M4 22 h11 M2 32 h9 M6 42 h9" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".45"/>' +
      '<path d="M38 4 L17 36 h14 l-6 24 L50 26 H36 Z" fill="#f4ab1f" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>'
  };

  const TILE_TAGLINE = {
    drill: 'A one-minute lesson, then 4 questions',
    deepcut: 'Dive for the rarest right word',
    conn: 'Find four groups of four',
    mini: 'Five questions picked for you',
    vocab: 'Guess the SAT word in 6 tries',
    editor: 'Fix sentences against the clock',
    sprint: 'Sixty seconds of quick math'
  };

  function gameTile(g, opts) {
    const rec = store.dailyRecord(g.key);
    return el('button', {
      class: 'gt gt-' + g.key + (opts.wide ? ' wide' : '') + (rec ? ' done' : ''),
      onclick: () => SAT.router.navigate(g.route)
    }, [
      el('div', { class: 'gt-art', 'aria-hidden': 'true', html: TILE_ART[g.key] || '' }),
      el('div', { class: 'gt-body' }, [
        opts.badge ? el('span', { class: 'gt-badge' }, [opts.badge]) : null,
        el('span', { class: 'gt-name' }, [opts.title || g.name]),
        el('span', { class: 'gt-desc' }, [TILE_TAGLINE[g.key] || g.desc]),
        el('span', { class: 'gt-status' }, [
          rec ? '✓ ' + g.result(rec) : el('span', { class: 'gt-play' }, ['Play'])
        ])
      ])
    ]);
  }

  // ---------- Home ----------
  SAT.router.register('/', (view) => {
    store.ensurePlanStart();
    const SK = window.SAT_SKILLS;
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const streak = store.streak();
    const focusId = SAT.curriculum.focusSkill(0);

    const focusG = GAMES.find((g) => g.key === 'drill');
    const bonusG = bonusGame();
    const steps = [focusG, bonusG];
    const recs = steps.map((g) => store.dailyRecord(g.key));
    const doneSteps = recs.filter(Boolean).length;

    if (!store.welcomed()) view.appendChild(welcomeCard());

    view.appendChild(el('p', { class: 'home-date' }, [dateLabel + ' · ' + countdownLabel()]));
    view.appendChild(el('h1', { class: 'home-greeting' }, [
      doneSteps === steps.length ? 'Done for today! 🎉' : 'Today’s plan'
    ]));
    view.appendChild(el('div', { class: 'home-status' }, [
      el('div', { class: 'streak-chip' }, [
        '🔥 ' + streak + '-day streak',
        doneSteps < steps.length ? ' · ~5 min' : ' · see you tomorrow'
      ]),
      weekStrip()
    ]));

    const due = store.dueComebackKeys().length;
    if (due && doneSteps < steps.length) {
      view.appendChild(el('p', { class: 'comeback-line' }, [
        '🔁 ' + due + (due === 1 ? ' question you missed is' : ' questions you missed are') + ' back for another try, mixed into today’s quizzes.'
      ]));
    }

    if (doneSteps === steps.length) {
      view.appendChild(el('div', { class: 'path-card-done' }, [
        el('div', { class: 'big' }, ['🎉']),
        el('p', {}, ['That’s the plan, and your streak is safe. Every game below is still open if you want more.'])
      ]));
    }

    // Today's two steps lead as wide tiles; the rest sit in a 2×2 grid.
    const grid = el('div', { class: 'game-tiles' });
    grid.appendChild(gameTile(focusG, {
      wide: true,
      badge: recs[0] ? 'Step 1 · Done' : 'Step 1 · Today’s lesson',
      title: 'Focus: ' + SK.name(focusId)
    }));
    grid.appendChild(gameTile(bonusG, {
      wide: true,
      badge: recs[1] ? 'Step 2 · Done' : 'Step 2 · Today’s game'
    }));
    const rest = GAMES.filter((g) => steps.indexOf(g) === -1);
    // An odd tile out stretches to full width instead of leaving a hole.
    rest.forEach((g, i) => grid.appendChild(gameTile(g, { wide: rest.length % 2 === 1 && i === rest.length - 1 })));
    view.appendChild(grid);

    view.appendChild(el('div', { class: 'home-footer' }, [
      el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/stats') }, ['📊 My syllabus & progress']),
      el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/playbook') }, ['🧭 Test-Day Playbook'])
    ]));
  });

  // ---------- Test-Day Playbook ----------
  SAT.router.register('/playbook', (view) => {
    view.appendChild(el('h1', { class: 'page-title' }, ['Test-Day Playbook']));
    view.appendChild(el('p', { class: 'page-sub' }, ['How to take the test itself — pacing, guessing, tools, and nerves. One of these joins your Focus lesson every third day.']));
    (window.SAT_STRATEGY || []).forEach((lesson) => {
      view.appendChild(el('div', { class: 'lesson-card strategy-card' }, [
        el('h3', {}, [lesson.title]),
        el('ul', {}, lesson.points.map((p) => el('li', {}, [p]))),
        lesson.tip ? el('p', { class: 'lesson-tip' }, ['💡 ' + lesson.tip]) : null
      ]));
    });
    view.appendChild(el('div', { class: 'btn-row' }, [
      el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/') }, ['Home'])
    ]));
  });

  // ---------- Progress / syllabus ----------
  const MASTERY_LABEL = { new: 'not started', learning: 'learning', solid: 'solid', mastered: 'mastered' };

  SAT.router.register('/stats', (view) => {
    const SK = window.SAT_SKILLS;
    const s = store.raw();
    const g = s.games;
    const totalPlays = g.vocab.played + g.conn.played + g.mini.played + g.sprint.played + g.editor.played + g.drill.played;
    const mastered = SK.all.filter((id) => store.mastery(id) === 'mastered').length;
    const solid = SK.all.filter((id) => store.mastery(id) === 'solid').length;

    view.appendChild(el('h1', { class: 'page-title' }, ['My syllabus']));
    view.appendChild(el('p', { class: 'page-sub' }, ['Every skill the Digital SAT tests, and where you stand. Goal: all 30 mastered.']));

    view.appendChild(el('div', { class: 'stat-hero' }, [
      el('div', { class: 'stat-box' }, [el('div', { class: 'num' }, ['🔥' + store.streak()]), el('div', { class: 'lbl' }, ['Day streak'])]),
      store.daysToTest() !== null && store.daysToTest() >= 0
        ? el('div', { class: 'stat-box' }, [el('div', { class: 'num' }, [String(store.daysToTest())]), el('div', { class: 'lbl' }, ['Days to the SAT'])])
        : el('div', { class: 'stat-box' }, [el('div', { class: 'num' }, ['Day ' + store.planDay()]), el('div', { class: 'lbl' }, ['Days in'])]),
      el('div', { class: 'stat-box' }, [el('div', { class: 'num' }, [mastered + '/' + SK.all.length]), el('div', { class: 'lbl' }, ['Skills mastered'])])
    ]));

    // coverage progress bar
    const pctSolid = Math.round(((mastered + solid) / SK.all.length) * 100);
    view.appendChild(el('div', { class: 'stats-section' }, [
      el('div', { class: 'bar-row' }, [
        el('span', { class: 'bar-label' }, ['Coverage']),
        el('div', { class: 'bar-track' }, [el('div', { class: 'bar-fill math', style: 'width:' + pctSolid + '%' })]),
        el('span', { class: 'bar-val' }, [pctSolid + '%'])
      ]),
      el('p', { class: 'empty-note' }, ['Skills at “solid” or better. Play Focus daily — it walks the whole syllabus every 30 days.'])
    ]));

    ['math', 'rw'].forEach((section) => {
      view.appendChild(el('h2', { class: 'section-title' }, [section === 'math' ? 'Math' : 'Reading & Writing']));
      SK.domains.filter((d) => d.section === section).forEach((d) => {
        const sec = el('div', { class: 'stats-section' }, [
          el('h3', {}, [d.name + ' ', el('span', { class: 'domain-weight' }, ['~' + d.weight + '% of section'])])
        ]);
        d.skills.forEach((sk) => {
          const st = store.skill(sk.id);
          const m = store.mastery(sk.id);
          const acc = Math.round(store.recentAcc(sk.id) * 100);
          sec.appendChild(el('div', { class: 'skill-row' }, [
            el('span', { class: 'skill-name' }, [sk.name]),
            el('div', { class: 'bar-track skill-bar' }, [
              el('div', { class: 'bar-fill ' + (section === 'math' ? 'math' : 'rw'), style: 'width:' + (st.t ? acc : 0) + '%' })
            ]),
            el('span', { class: 'mastery-chip m-' + m }, [MASTERY_LABEL[m]]),
            el('span', { class: 'skill-count' }, [st.t ? acc + '% · ' + st.t + ' tried' : '—'])
          ]));
        });
        view.appendChild(sec);
      });
    });

    // Game stats, condensed
    const gsec = el('div', { class: 'stats-section' }, [el('h3', {}, ['Games'])]);
    const lines = [];
    if (g.drill.played) lines.push('🎯 Focus: ' + g.drill.played + ' drills, ' + Math.round((g.drill.correct / Math.max(g.drill.total, 1)) * 100) + '% correct');
    if (g.mini.played) lines.push('🔵 Mini: ' + g.mini.played + ' quizzes, ' + Math.round((g.mini.correct / Math.max(g.mini.total, 1)) * 100) + '% accuracy' + (g.mini.bestTime !== null ? ', best perfect ' + SAT.quizEngine.fmtTime(g.mini.bestTime) : ''));
    if (g.vocab.played) lines.push('🟩 Vocab: ' + g.vocab.played + ' played, ' + Math.round((g.vocab.won / g.vocab.played) * 100) + '% solved');
    if (g.editor.played) lines.push('✏️ Editor: best ' + g.editor.best + ' fixes, avg ' + (g.editor.totalScore / g.editor.played).toFixed(1));
    if (g.deepcut.played) lines.push('🤿 Deep Cut: deepest dive ' + SAT.deepCut.fmtDepth(SAT.deepCut.depthFor(g.deepcut.best)) + ' (' + g.deepcut.best + ' pts), ' + g.deepcut.tiers[4] + ' 🐋 answers');
    if (g.conn.played) lines.push('🟪 Connections: ' + g.conn.played + ' played, ' + Math.round((g.conn.won / g.conn.played) * 100) + '% solved');
    if (g.sprint.played) lines.push('⚡ Sprint: best ' + g.sprint.best + ', avg ' + (g.sprint.totalScore / g.sprint.played).toFixed(1));
    const cb = store.comebackStats();
    if (cb.cleared || cb.waiting) lines.push('🔁 Comebacks: ' + cb.cleared + ' missed questions later answered right, ' + cb.waiting + ' still waiting');
    if (!lines.length) gsec.appendChild(el('p', { class: 'empty-note' }, ['No games played yet — start with today’s Focus.']));
    lines.forEach((l) => gsec.appendChild(el('p', { class: 'mini-stat-line' }, [l])));
    view.appendChild(gsec);

    view.appendChild(el('div', { class: 'stats-section' }, [
      el('h3', {}, ['The last mile']),
      el('p', { class: 'mini-stat-line' }, ['This app is your daily habit. Every two or three weeks, also take a full-length timed practice test in College Board’s free Bluebook app. Pacing under real conditions is the one skill games can’t teach, and the score report shows which skills to drill here next.']),
      el('div', { class: 'btn-row' }, [
        el('button', { class: 'btn secondary small', onclick: () => SAT.router.navigate('/playbook') }, ['🧭 Read the Test-Day Playbook'])
      ])
    ]));

    const dateIn = testDateInput();
    view.appendChild(el('div', { class: 'stats-section' }, [
      el('h3', {}, ['Your SAT date']),
      el('div', { class: 'date-row' }, [
        dateIn,
        el('button', {
          class: 'btn secondary small',
          onclick: () => { store.setTestDate(dateIn.value); SAT.util.toast(dateIn.value ? 'Test date saved' : 'Test date cleared'); SAT.router.navigate('/stats'); }
        }, ['Save'])
      ])
    ]));

    view.appendChild(el('div', { class: 'danger-zone' }, [
      el('button', {
        onclick: () => {
          const close = modal(el('div', {}, [
            el('h2', {}, ['Reset all progress?']),
            el('p', { class: 'sub' }, ['This clears your streak, mastery, and today’s games on this device. It can’t be undone.']),
            el('div', { class: 'btn-row' }, [
              el('button', { class: 'btn', onclick: () => { store.reset(); close(); SAT.router.navigate('/'); } }, ['Yes, reset']),
              el('button', { class: 'btn secondary', onclick: () => close() }, ['Cancel'])
            ])
          ]));
        }
      }, ['Reset all progress'])
    ]));
  });
})();
