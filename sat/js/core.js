// SAT Daily — core: dates, seeded RNG, storage/progress, router, UI helpers.
(function () {
  const SAT = (window.SAT = window.SAT || {});

  // ---------- Dates & seeded randomness ----------
  const EPOCH = new Date(2026, 0, 1); // local midnight, Jan 1 2026 = day 0

  function todayStr(d) {
    d = d || new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function dayIndex(d) {
    d = d || new Date();
    const local = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((local - EPOCH) / 86400000);
  }

  // mulberry32 — small deterministic PRNG so everyone gets the same daily puzzle
  function seededRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    rng = rng || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- Storage / progress ----------
  const KEY = 'satDaily.v1';

  function blankStats() {
    return {
      streak: { count: 0, lastDay: null },
      daily: {}, // dateStr -> per-game results for that day
      games: {
        vocab: { played: 0, won: 0, dist: [0, 0, 0, 0, 0, 0] },
        conn: { played: 0, won: 0, mistakes: 0 },
        mini: { played: 0, correct: 0, total: 0, bestTime: null },
        sprint: { played: 0, best: 0, totalScore: 0 },
        editor: { played: 0, best: 0, totalScore: 0 },
        drill: { played: 0, correct: 0, total: 0 },
        deepcut: { played: 0, best: 0, totalScore: 0, tiers: [0, 0, 0, 0, 0] }
      },
      skills: {}, // skill id -> { t, c, recent: [0|1, ...] (last 12) }
      seenQ: [],  // hashes of served bank questions (avoid repeats)
      comebacks: {}, // missed question key -> { due: dayIndex, n: times missed }
      comebacksCleared: 0,
      xp: { total: 0, byDay: {} }, // effort-based points: every answer earns some
      planFlags: {}, // dateStr -> { bonus: true, celebrated: true }
      // startDay: dayIndex of first play. testDate: 'yyyy-mm-dd' or null.
      plan: { startDay: null, testDate: null, welcomed: false }
    };
  }

  let state = blankStats();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = Object.assign(blankStats(), parsed);
      // Saves from before XP existed: credit past work so she doesn't restart at level 1.
      if (!parsed.xp) {
        let seed = 0;
        Object.values(parsed.skills || {}).forEach((s) => { seed += (s.c || 0) * 10 + ((s.t || 0) - (s.c || 0)) * 4; });
        state.xp = { total: seed, byDay: {} };
      }
      // Deep-merge one level so saves written before a field existed
      // (e.g. vocab.dist, sprint.totalScore) still get their defaults.
      const blankGames = blankStats().games;
      state.games = {};
      for (const k in blankGames) {
        state.games[k] = Object.assign(blankGames[k], (parsed.games || {})[k]);
      }
    }
  } catch (e) { /* corrupted or unavailable storage — start fresh */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
  }

  function daysAgoStr(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return todayStr(d);
  }

  // Every 7 days in a row earns a streak shield (max 2). Missing a single day
  // spends a shield instead of resetting the streak to zero.
  function touchStreak() {
    const today = todayStr();
    const s = state.streak;
    if (s.lastDay === today) return;
    s.shields = s.shields || 0;
    if (s.lastDay === daysAgoStr(1)) {
      s.count++;
    } else if (s.lastDay === daysAgoStr(2) && s.shields > 0) {
      s.shields--;
      s.count++;
      s.shieldUsedOn = today;
    } else {
      s.count = 1;
    }
    s.lastDay = today;
    if (s.count % 7 === 0 && s.shields < 2) {
      s.shields++;
      s.shieldEarnedOn = today;
    }
  }

  // Levels come fast at first (a hook), then settle to roughly one a week.
  const LEVELS = [
    [0, 'Curious Mind'], [100, 'Warming Up'], [250, 'On a Roll'], [450, 'Quick Study'],
    [700, 'Sharp Thinker'], [1000, 'Word Nerd'], [1400, 'Problem Solver'], [1900, 'Bookworm'],
    [2500, 'Brainiac'], [3200, 'Scholar'], [4000, 'Mastermind'], [5000, 'Valedictorian'],
    [6200, 'Genius'], [7600, 'Legend'], [9200, 'Test-Day Ready'], [11000, '1600 Club']
  ];
  function levelInfo(xp) {
    let i = 0;
    LEVELS.forEach((l, k) => { if (xp >= l[0]) i = k; });
    const next = LEVELS[i + 1];
    return {
      level: i + 1, name: LEVELS[i][1], xp, floor: LEVELS[i][0],
      next: next ? next[0] : null, nextName: next ? next[1] : null
    };
  }

  const store = {
    raw: () => state,

    // All daily read/writes accept an optional `day` (yyyy-mm-dd). Games
    // capture the day ONCE at render and pass it through, so a session that
    // crosses midnight saves under the day whose puzzle was actually played.
    dailyRecord(game, day) {
      const rec = state.daily[day || todayStr()];
      return rec ? rec[game] : undefined;
    },

    // Save a completed daily-game result (also feeds streak).
    completeDaily(game, result, day) {
      const t = day || todayStr();
      state.daily[t] = state.daily[t] || {};
      state.daily[t][game] = result;
      touchStreak();
      save();
    },

    // In-progress daily state (so a refresh doesn't lose the board).
    saveProgress(game, progress, day) {
      const t = day || todayStr();
      state.daily[t] = state.daily[t] || {};
      state.daily[t][game + '_wip'] = progress;
      save();
    },
    getProgress(game, day) {
      const rec = state.daily[day || todayStr()];
      return rec ? rec[game + '_wip'] : undefined;
    },

    recordVocab(won, guessCount) {
      const g = state.games.vocab;
      g.played++;
      if (won) { g.won++; g.dist[guessCount - 1]++; }
      save();
    },
    recordConn(won, mistakes) {
      const g = state.games.conn;
      g.played++;
      if (won) g.won++;
      g.mistakes += mistakes;
      save();
    },
    recordMini(correct, total, seconds) {
      const g = state.games.mini;
      g.played++;
      g.correct += correct;
      g.total += total;
      if (correct === total && (g.bestTime === null || seconds < g.bestTime)) g.bestTime = seconds;
      save();
    },
    recordSprint(score) {
      const g = state.games.sprint;
      g.played++;
      g.totalScore += score;
      if (score > g.best) g.best = score;
      save();
    },
    recordEditor(score) {
      const g = state.games.editor;
      g.played++;
      g.totalScore += score;
      if (score > g.best) g.best = score;
      save();
    },
    recordDrill(correct, total) {
      const g = state.games.drill;
      g.played++;
      g.correct += correct;
      g.total += total;
      save();
    },
    recordDeepCut(score, results) {
      const g = state.games.deepcut;
      g.played++;
      g.totalScore += score;
      if (score > g.best) g.best = score;
      results.forEach((r) => { if (r.tier >= 0) g.tiers[r.tier]++; });
      save();
    },

    // ---- Skill mastery ----
    recordSkill(skillId, correct) {
      if (!skillId) return;
      const s = (state.skills[skillId] = state.skills[skillId] || { t: 0, c: 0, recent: [] });
      s.t++;
      if (correct) s.c++;
      s.recent.push(correct ? 1 : 0);
      if (s.recent.length > 12) s.recent.shift();
      save();
    },
    skill(skillId) {
      return state.skills[skillId] || { t: 0, c: 0, recent: [] };
    },
    recentAcc(skillId) {
      const s = this.skill(skillId);
      if (!s.recent.length) return 0;
      return s.recent.reduce((a, b) => a + b, 0) / s.recent.length;
    },
    mastery(skillId) {
      const s = this.skill(skillId);
      if (s.t === 0) return 'new';
      const acc = this.recentAcc(skillId);
      if (s.t >= 12 && acc >= 0.85) return 'mastered';
      if (s.t >= 6 && acc >= 0.7) return 'solid';
      return 'learning';
    },

    // ---- Served-question tracking (avoid repeats until pool exhausted) ----
    isSeen(hash) { return state.seenQ.indexOf(hash) !== -1; },
    markSeen(hash) {
      if (this.isSeen(hash)) return;
      state.seenQ.push(hash);
      if (state.seenQ.length > 500) state.seenQ.splice(0, state.seenQ.length - 500);
      save();
    },

    // ---- Comebacks: missed questions return 2 days later (then 3, 3, …) until answered right ----
    scheduleComeback(key) {
      const c = state.comebacks[key];
      const n = c ? c.n + 1 : 1;
      state.comebacks[key] = { due: dayIndex() + (n === 1 ? 2 : 3), n };
      save();
    },
    clearComeback(key) {
      if (!state.comebacks[key]) return;
      delete state.comebacks[key];
      state.comebacksCleared++;
      save();
    },
    dueComebackKeys() {
      const today = dayIndex();
      return Object.keys(state.comebacks)
        .filter((k) => state.comebacks[k].due <= today)
        .sort((a, b) => state.comebacks[a].due - state.comebacks[b].due);
    },
    comebackStats() {
      return { waiting: Object.keys(state.comebacks).length, cleared: state.comebacksCleared };
    },

    // ---- Plan: start day, optional test date, first-run welcome ----
    ensurePlanStart() {
      if (state.plan.startDay == null) { state.plan.startDay = dayIndex(); save(); }
    },
    planDay() {
      if (state.plan.startDay == null) return 1;
      return dayIndex() - state.plan.startDay + 1;
    },
    testDate() { return state.plan.testDate || null; },
    setTestDate(str) {
      state.plan.testDate = /^\d{4}-\d{2}-\d{2}$/.test(str || '') ? str : null;
      save();
    },
    // Whole days from today until the test (0 = test day, negative = past).
    daysToTest() {
      const t = state.plan.testDate;
      if (!t) return null;
      const [y, m, d] = t.split('-').map(Number);
      return dayIndex(new Date(y, m - 1, d)) - dayIndex();
    },
    welcomed() { return !!state.plan.welcomed; },
    setWelcomed() { state.plan.welcomed = true; save(); },
    // True if any daily game was finished on that date.
    playedOn(dateStr) {
      const rec = state.daily[dateStr];
      return !!rec && Object.keys(rec).some((k) => k.indexOf('_wip') === -1);
    },

    streak() {
      const s = state.streak;
      if (!s.lastDay) return 0;
      // Alive if she played today or yesterday, or two days ago with a shield
      // ready to cover the gap when she plays today.
      if (s.lastDay === todayStr() || s.lastDay === daysAgoStr(1)) return s.count;
      if (s.lastDay === daysAgoStr(2) && (s.shields || 0) > 0) return s.count;
      return 0;
    },
    shields() { return state.streak.shields || 0; },
    shieldUsedToday() { return state.streak.shieldUsedOn === todayStr(); },
    shieldEarnedToday() { return state.streak.shieldEarnedOn === todayStr(); },

    // ---- XP and levels ----
    addXp(n) {
      const before = levelInfo(state.xp.total).level;
      state.xp.total += n;
      const t = todayStr();
      state.xp.byDay[t] = (state.xp.byDay[t] || 0) + n;
      save();
      const after = levelInfo(state.xp.total);
      return after.level > before ? after : null;
    },
    level() { return levelInfo(state.xp.total); },
    xpToday() { return state.xp.byDay[todayStr()] || 0; },

    planFlag(day, key) { return !!(state.planFlags[day] && state.planFlags[day][key]); },
    setPlanFlag(day, key) {
      state.planFlags[day] = state.planFlags[day] || {};
      state.planFlags[day][key] = true;
      save();
    },
    name() { return state.plan.name || ''; },
    setName(n) { state.plan.name = String(n || '').trim().slice(0, 24); save(); },

    reset() {
      state = blankStats();
      save();
    }
  };

  // ---------- Curriculum: daily focus + adaptive question selection ----------
  function qHash(str) { // djb2, for tracking served questions
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  // Stable identity for a bank question. R&W questions share standard stems
  // ("Which choice completes the text…"), so the passage must be included.
  function qKey(q) { return qHash((q.passage || '') + '|' + q.q); }

  const curriculum = {
    // The skill formally taught today (30-day rotation, defined in skills.js).
    focusSkill(offset) {
      const rot = window.SAT_SKILLS.rotation;
      const i = (((dayIndex() + (offset || 0)) % rot.length) + rot.length) % rot.length;
      return rot[i];
    },

    // Pick up to n questions for a skill, preferring never-served ones.
    // Falls back to same domain, then same section, so it always fills.
    questionsFor(skillId, n, exclude) {
      const bank = window.SAT_QUESTIONS || [];
      const SK = window.SAT_SKILLS;
      const ex = exclude || new Set();
      const pools = [
        bank.filter((q) => q.skill === skillId),
        bank.filter((q) => SK.domainOf(q.skill) === SK.domainOf(skillId)),
        bank.filter((q) => SK.sectionOf(q.skill) === SK.sectionOf(skillId))
      ];
      const picked = [];
      for (const pool of pools) {
        if (picked.length >= n) break;
        const fresh = shuffle(pool.filter((q) => !ex.has(qKey(q)) && !store.isSeen(qKey(q))));
        const rest = shuffle(pool.filter((q) => !ex.has(qKey(q))));
        for (const q of fresh.concat(rest)) {
          if (picked.length >= n) break;
          const h = qKey(q);
          if (ex.has(h)) continue;
          ex.add(h);
          picked.push(q);
        }
      }
      return picked;
    },

    // Skills the student is doing worst at (attempted, lowest recent accuracy).
    weakestSkills(n) {
      return window.SAT_SKILLS.all
        .filter((id) => store.skill(id).t > 0)
        .map((id) => ({ id, acc: store.recentAcc(id), t: store.skill(id).t }))
        .sort((a, b) => a.acc - b.acc || a.t - b.t)
        .slice(0, n)
        .map((s) => s.id);
    },

    unseenSkills() {
      return window.SAT_SKILLS.all.filter((id) => store.skill(id).t === 0);
    },

    // Up to n missed questions that are due today, oldest first, tagged so
    // the quiz shows a "Comeback" chip. `exclude` is a Set of qKeys.
    dueComebacks(n, exclude) {
      if (!byKey) {
        byKey = new Map();
        (window.SAT_QUESTIONS || []).forEach((q) => byKey.set(qKey(q), q));
      }
      const out = [];
      for (const k of store.dueComebackKeys()) {
        if (out.length >= n) break;
        const q = byKey.get(k);
        if (!q || (exclude && exclude.has(k))) continue;
        if (exclude) exclude.add(k);
        out.push(Object.assign({}, q, { comeback: true }));
      }
      return out;
    }
  };
  let byKey = null; // qKey -> bank question, built on first comeback lookup

  // ---------- UI helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (k.startsWith('on')) node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function toast(msg, ms) {
    const root = document.getElementById('toast-root');
    const t = el('div', { class: 'toast' }, [msg]);
    root.appendChild(t);
    setTimeout(() => t.remove(), ms || 1800);
  }

  function modal(contentNode, opts) {
    opts = opts || {};
    const root = document.getElementById('modal-root');
    root.innerHTML = '';
    const box = el('div', { class: 'modal' }, [
      el('button', { class: 'modal-close', 'aria-label': 'Close', onclick: close }, ['×']),
      contentNode
    ]);
    const scrim = el('div', { class: 'modal-scrim' }, [box]);
    // Scrim-click closes, but not in the first 350ms and only if the press
    // started on the scrim — the second click of a double-clicked "Finish"
    // button must not dismiss the freshly opened results modal.
    const openedAt = Date.now();
    let downOnScrim = false;
    scrim.addEventListener('mousedown', (e) => { downOnScrim = e.target === scrim; });
    scrim.addEventListener('click', (e) => {
      if (e.target === scrim && downOnScrim && Date.now() - openedAt > 350) close();
    });
    function close() {
      root.innerHTML = '';
      if (opts.onClose) opts.onClose();
    }
    root.appendChild(scrim);
    return close;
  }

  function share(title, text) {
    const payload = title + '\n' + text + '\n' + location.origin + location.pathname;
    if (navigator.share) {
      navigator.share({ text: payload }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(
        () => toast('Copied results to clipboard'),
        () => toast('Could not copy — select and copy manually')
      );
    } else {
      toast('Sharing not supported on this browser');
    }
  }

  // ---------- Celebration ----------
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // A short burst of confetti in the NYT-games palette. Skipped entirely
  // when the viewer has asked for reduced motion.
  function confetti(opts) {
    opts = opts || {};
    if (reducedMotion() || !document.body) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    ctx.scale(dpr, dpr);
    const colors = ['#f9df6d', '#a0c35a', '#b0c4ef', '#ba81c5', '#6aaa64', '#e8a33c'];
    const parts = [];
    const n = opts.count || 150;
    for (let i = 0; i < n; i++) {
      parts.push({
        x: W / 2 + (Math.random() - 0.5) * W * 0.4,
        y: H * 0.38,
        vx: (Math.random() - 0.5) * 13,
        vy: -Math.random() * 13 - 4,
        s: 6 + Math.random() * 6,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        c: colors[i % colors.length]
      });
    }
    const LIFE = 1900;
    const start = performance.now();
    function frame(t) {
      const age = t - start;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = Math.max(0, 1 - age / LIFE);
      parts.forEach((p) => {
        p.vy += 0.34;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      });
      if (age < LIFE) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  // Animate a number from 0 up to `to` (ease-out).
  function countUp(node, to, ms) {
    if (reducedMotion() || !to) { node.textContent = String(to); return; }
    const start = performance.now();
    function step(t) {
      const k = Math.min(1, (t - start) / (ms || 800));
      node.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---------- Rewards ----------
  // "+10 XP" floats up from where she just answered.
  function xpFloat(n, anchor) {
    if (!document.body) return;
    const f = el('div', { class: 'xp-float', 'aria-hidden': 'true' }, ['+' + n + ' XP']);
    const r = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : null;
    f.style.left = (r ? r.left + r.width / 2 : window.innerWidth / 2) + 'px';
    f.style.top = (r ? Math.max(70, r.top) : window.innerHeight * 0.4) + 'px';
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1300);
  }

  function levelUp(info) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const banner = el('div', { class: 'levelup', role: 'status' }, [
      el('span', { class: 'levelup-badge' }, [String(info.level)]),
      el('span', {}, [el('b', {}, ['Level up! ']), info.name])
    ]);
    root.appendChild(banner);
    confetti({ count: 120 });
    setTimeout(() => banner.remove(), 3200);
  }

  // Give XP, float it near `anchor`, and celebrate a new level.
  function award(n, anchor) {
    if (!n) return;
    const up = store.addXp(n);
    xpFloat(n, anchor);
    if (up) setTimeout(() => levelUp(up), 500);
  }

  // Encouraging lines for right and wrong answers. Wrong is never a dead end.
  const CHEERS = ['Nailed it!', 'Yes!', 'Exactly.', 'Sharp!', 'You got it.', 'Correct!', 'Big brain.'];
  const NUDGES = ['Close one! Here’s the trick:', 'Good try. Here’s the key:', 'Tricky one!', 'Almost.', 'This one fools lots of people.'];
  function cheer() { return CHEERS[Math.floor(Math.random() * CHEERS.length)]; }
  function nudge() { return NUDGES[Math.floor(Math.random() * NUDGES.length)]; }

  // ---------- Router ----------
  const routes = {};
  let teardown = null;

  function register(path, renderFn) { routes[path] = renderFn; }

  function navigate(path) {
    // Re-render even when the hash doesn't change (e.g. "practice another").
    if (location.hash === '#' + path) render();
    else location.hash = '#' + path;
  }

  function render() {
    if (teardown) { try { teardown(); } catch (e) {} teardown = null; }
    document.getElementById('modal-root').innerHTML = '';
    const path = (location.hash || '#/').slice(1) || '/';
    const fn = routes[path] || routes['/'];
    const view = document.getElementById('view');
    view.innerHTML = '';
    window.scrollTo(0, 0);
    // A route render may return a cleanup function (timers, key listeners).
    teardown = fn(view) || null;
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-home').addEventListener('click', () => navigate('/'));
    document.getElementById('btn-stats').addEventListener('click', () => navigate('/stats'));
    render();
  });

  SAT.util = {
    todayStr, dayIndex, seededRng, shuffle, el, toast, modal, share, qHash, qKey,
    confetti, countUp, reducedMotion, award, xpFloat, levelUp, cheer, nudge
  };
  SAT.store = store;
  SAT.curriculum = curriculum;
  SAT.router = { register, navigate };
})();
