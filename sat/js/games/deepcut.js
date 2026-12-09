// SAT Daily — Deep Cut: a rarity word game set on an ocean dive. Five open
// prompts a day; any valid answer scores, and rarer, more SAT-level answers
// score more. Points become depth: the water darkens as you sink through the
// real ocean zones. The reveal after each prompt (the power words you didn't
// use, with definitions) is where the learning happens.
(function () {
  const { el, share, dayIndex, seededRng, shuffle } = SAT.util;
  const store = SAT.store;

  const TIERS = [
    { name: 'Everyday', pts: 10, creature: '🦀' },
    { name: 'Solid', pts: 30, creature: '🐠' },
    { name: 'Sharp', pts: 60, creature: '🐙' },
    { name: 'Deep Cut', pts: 85, creature: '🦑' },
    { name: '800 Club', pts: 100, creature: '🐋' }
  ];
  const MISS = '🫧';

  // Score -> depth follows the real ocean zones down to the deepest point on Earth.
  const ZONES = [
    { min: 0, name: 'Sunlight Zone', note: 'plenty of light up here' },
    { min: 60, name: 'Twilight Zone', note: 'the light is fading' },
    { min: 150, name: 'Midnight Zone', note: 'no sunlight reaches this deep' },
    { min: 250, name: 'The Abyss', note: 'near freezing, crushing pressure' },
    { min: 350, name: 'The Trenches', note: 'deeper than almost anything lives' },
    { min: 450, name: 'Challenger Deep', note: 'the bottom of the world' }
  ];
  const DEPTH_CURVE = [[0, 0], [60, 200], [150, 1000], [250, 4000], [350, 6000], [450, 10000], [500, 10935]];

  function depthFor(score) {
    for (let i = 1; i < DEPTH_CURVE.length; i++) {
      const [s0, d0] = DEPTH_CURVE[i - 1];
      const [s1, d1] = DEPTH_CURVE[i];
      if (score <= s1) return Math.round(d0 + ((score - s0) / (s1 - s0)) * (d1 - d0));
    }
    return DEPTH_CURVE[DEPTH_CURVE.length - 1][1];
  }
  function zoneFor(score) {
    let z = ZONES[0];
    ZONES.forEach((x) => { if (score >= x.min) z = x; });
    return z;
  }
  function fmtDepth(m) { return Math.round(m).toLocaleString('en-US') + ' m'; }
  // 0 at the surface, 1 at the bottom; eased so the first points visibly darken the water.
  function darkness(score) { return Math.pow(Math.min(1, score / 450), 0.8); }

  const FAMILY_LABEL = {
    syn: 'Vocabulary', ant: 'Opposites', tone: 'Tone words', rhet: 'Reading & rhetoric',
    root: 'Word roots', trans: 'Transitions', gram: 'Grammar', math: 'Math talk'
  };
  // One prompt per slot keeps each day varied. A new player's first dives
  // lean on everyday vocabulary before roots, grammar and math show up.
  const SLOTS = [['syn', 'ant'], ['tone', 'rhet'], ['root'], ['trans', 'gram'], ['math']];
  const BEGINNER_SLOTS = [['syn'], ['syn', 'ant'], ['ant', 'syn'], ['trans', 'tone'], ['tone', 'syn', 'ant']];
  const BEGINNER_DIVES = 3;
  const FAMILY_EASE = { syn: 1, ant: 1.5, trans: 2, tone: 2.5, root: 3, gram: 3, rhet: 3.5, math: 3.5 };

  function family(p) { return p.id.split('-')[0]; }
  // Lower = easier: friendlier families first, and prompts with many
  // everyday answers are easier to score on.
  function difficulty(p) {
    const easyAnswers = p.tiers[0].length + p.tiers[1].length;
    return (FAMILY_EASE[family(p)] || 3) - Math.min(1, easyAnswers / 40);
  }
  function total(results) {
    return results.reduce((s, r) => s + (r.tier >= 0 ? TIERS[r.tier].pts : 0), 0);
  }
  function byId(id) { return (window.SAT_DEEPCUT || []).find((p) => p.id === id); }

  // ---------- Answer matching ----------
  // A lone punctuation mark typed as the answer means its name.
  const SYMBOL_NAMES = {
    ';': 'semicolon', ':': 'colon', ',': 'comma', '.': 'period', '—': 'em dash',
    '–': 'en dash', '-': 'dash', '(': 'parentheses', ')': 'parentheses', '()': 'parentheses',
    '!': 'exclamation point', '?': 'question mark'
  };

  function norm(s) {
    const raw = String(s).trim();
    if (SYMBOL_NAMES[raw]) return SYMBOL_NAMES[raw];
    let n = raw.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '') // "blasé" -> "blase"
      .replace(/[‘’']/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
    // Number lists ("13, 12, 5") match in any order.
    if (/^\d+( \d+)+$/.test(n)) n = n.split(' ').map(Number).sort((a, b) => a - b).join(' ');
    return n;
  }

  // Inflected forms people naturally type: plurals, -ed, -ing, -ly.
  const SUFFIX_RULES = [
    [/ies$/, 'y'], [/ied$/, 'y'], [/ily$/, 'y'], [/es$/, ''], [/s$/, ''],
    [/ed$/, ''], [/ed$/, 'e'], [/d$/, ''], [/ing$/, ''], [/ing$/, 'e'],
    [/ally$/, ''], [/ly$/, ''], [/ness$/, '']
  ];
  function variants(n) {
    const out = [n];
    SUFFIX_RULES.forEach(([re, rep]) => {
      if (re.test(n)) {
        const v = n.replace(re, rep);
        if (v.length > 1 && out.indexOf(v) === -1) out.push(v);
      }
    });
    const dbl = n.match(/([b-df-hj-np-tv-z])\1(ed|ing)$/); // "stopped" -> "stop"
    if (dbl) out.push(n.slice(0, -dbl[2].length - 1));
    return out;
  }

  function indexPrompt(p) {
    const map = new Map();
    p.tiers.forEach((words, ti) => words.forEach((w) => {
      const k = norm(w);
      if (!map.has(k) || map.get(k).tier < ti) map.set(k, { word: w, tier: ti });
    }));
    return map;
  }

  function lookup(map, input) {
    const n = norm(input);
    if (!n) return null;
    for (const v of variants(n)) if (map.has(v)) return map.get(v);
    return null;
  }

  function lev(a, b) {
    const dp = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = dp[j];
        dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = tmp;
      }
    }
    return dp[b.length];
  }

  // Close misspellings get a one-tap "Did you mean…?" instead of a rejection.
  function suggest(map, input) {
    const n = norm(input);
    if (n.length < 4 || /\d/.test(n)) return null;
    const limit = n.length <= 6 ? 1 : 2;
    let best = null;
    let bestD = Infinity;
    map.forEach((v, k) => {
      if (Math.abs(k.length - n.length) > limit) return;
      const d = lev(n, k);
      if (d < bestD || (d === bestD && best && v.tier > best.tier)) { bestD = d; best = v; }
    });
    return bestD <= limit ? best : null;
  }

  // The words the reveal teaches. Tier 3 ("Deep Cut") holds the SAT power
  // words, so it comes first; tier 4 is rarer bonus vocabulary and only fills
  // leftover slots. The player's own word and spelling variants are skipped.
  function deepest(p, exclude, n) {
    const out = [];
    const seen = new Set([exclude ? norm(exclude) : '']);
    for (const t of [3, 4]) {
      if (out.length >= n) break;
      p.tiers[t].forEach((w) => {
        const k = norm(w);
        if (out.length >= n || !k || seen.has(k)) return;
        seen.add(k);
        out.push({ word: w, tier: t });
      });
    }
    return out;
  }

  // ---------- Prompt selection ----------
  function pickPrompts(slots, rngFor, indexFor) {
    const all = window.SAT_DEEPCUT || [];
    const chosen = [];
    slots.forEach((fams, si) => {
      const pool = all.filter((p) => fams.indexOf(family(p)) !== -1);
      if (!pool.length) return;
      const order = shuffle(pool, rngFor(si));
      const start = indexFor(order.length);
      for (let k = 0; k < order.length; k++) {
        const p = order[(start + k) % order.length];
        if (chosen.indexOf(p) === -1) { chosen.push(p); break; }
      }
    });
    shuffle(all, rngFor(99)).forEach((p) => { if (chosen.length < 5 && chosen.indexOf(p) === -1) chosen.push(p); });
    // Every dive starts gentle and gets harder.
    return chosen.slice(0, 5).sort((a, b) => difficulty(a) - difficulty(b));
  }

  // Each slot walks its own fixed shuffled order, so a prompt repeats only
  // after its whole family has come around.
  function dailyPrompts(beginner) {
    const di = dayIndex();
    return pickPrompts(beginner ? BEGINNER_SLOTS : SLOTS,
      (si) => seededRng(9973 + si * 131 + (beginner ? 7 : 0)),
      (len) => ((di % len) + len) % len);
  }

  function practicePrompts(beginner) {
    return pickPrompts(beginner ? BEGINNER_SLOTS : SLOTS, () => Math.random, (len) => Math.floor(Math.random() * len));
  }

  // ---------- Small UI pieces ----------
  function creatureRow(results) {
    return results.map((r) => (r.tier >= 0 ? TIERS[r.tier].creature : MISS)).join('');
  }

  function timerRing(seconds) {
    const NS = 'http://www.w3.org/2000/svg';
    const R = 26;
    const C = 2 * Math.PI * R;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('class', 'dc-ring');
    svg.setAttribute('aria-hidden', 'true');
    const mk = (cls) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', '32'); c.setAttribute('cy', '32'); c.setAttribute('r', String(R));
      c.setAttribute('class', cls);
      return c;
    };
    const fg = mk('dc-ring-fg');
    fg.setAttribute('stroke-dasharray', String(C));
    fg.setAttribute('transform', 'rotate(-90 32 32)');
    svg.appendChild(mk('dc-ring-bg'));
    svg.appendChild(fg);
    const num = el('span', { class: 'dc-ring-num' }, [String(seconds)]);
    const wrap = el('div', { class: 'dc-ring-wrap', role: 'timer', 'aria-label': seconds + ' seconds left' }, [svg, num]);
    return {
      node: wrap,
      set(s) {
        fg.style.strokeDashoffset = String(C * (1 - s / seconds));
        num.textContent = String(s);
        wrap.setAttribute('aria-label', s + ' seconds left');
        wrap.classList.toggle('hot', s <= 10);
      }
    };
  }

  function animateNumber(node, from, to, ms, fmt) {
    if (SAT.util.reducedMotion() || from === to) { node.textContent = fmt(to); return; }
    const start = performance.now();
    function step(t) {
      const k = Math.min(1, (t - start) / ms);
      node.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1 && node.isConnected) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---------- The game ----------
  function render(view, practice) {
    const day = SAT.util.todayStr(); // pin: a session crossing midnight stays on this day
    const done = !practice && store.dailyRecord('deepcut', day);
    const wip = !practice && !done ? store.getProgress('deepcut', day) : null;
    const easyMode = wip && typeof wip.beginner === 'boolean'
      ? wip.beginner
      : store.raw().games.deepcut.played < BEGINNER_DIVES;
    // A resumed dive keeps the exact prompts it started with.
    const prompts = (wip && wip.ids ? wip.ids.map(byId).filter(Boolean) : null) ||
      (practice ? practicePrompts(easyMode) : dailyPrompts(easyMode));
    let results = wip && wip.results ? wip.results.slice(0, prompts.length) : [];
    let interval = null;
    const timeouts = [];

    view.appendChild(el('div', { class: 'game-head' }, [
      el('h1', { class: 'page-title' }, ['Deep Cut']),
      practice ? el('span', { class: 'practice-tag' }, ['Practice']) : null
    ]));
    view.appendChild(el('p', { class: 'page-sub' }, ['Dive for the rarest right answer. SAT power words take you deepest.']));

    // The ocean: water that darkens with depth, light rays near the surface,
    // drifting bubbles, and a depth gauge with a diver on it.
    const bubbles = el('div', { class: 'dc-bubbles', 'aria-hidden': 'true' });
    for (let i = 0; i < 14; i++) {
      const size = (4 + Math.random() * 9).toFixed(1);
      bubbles.appendChild(el('span', {
        style: 'left:' + (Math.random() * 90).toFixed(1) + '%;width:' + size + 'px;height:' + size + 'px;' +
          'animation-duration:' + (6 + Math.random() * 7).toFixed(1) + 's;animation-delay:-' + (Math.random() * 12).toFixed(1) + 's'
      }));
    }
    const gauge = el('div', { class: 'dc-gauge', 'aria-hidden': 'true' }, [
      ...ZONES.slice(1).map((z) => el('span', { class: 'dc-gauge-tick', style: 'top:' + (darkness(z.min) * 100).toFixed(1) + '%' })),
      el('span', { class: 'dc-diver' }, ['🤿'])
    ]);
    const content = el('div', { class: 'dc-content' });
    const panel = el('div', { class: 'dc-ocean' }, [el('div', { class: 'dc-water' }), bubbles, gauge, content]);
    const after = el('div', { class: 'dc-after' });
    // Older browsers without overflow: clip can still scroll a hidden box; pin it.
    panel.addEventListener('scroll', () => { panel.scrollLeft = 0; panel.scrollTop = 0; });
    view.appendChild(panel);
    view.appendChild(after);

    function setDepth(score) { panel.style.setProperty('--dc-t', darkness(score).toFixed(3)); }

    function later(fn, ms) { timeouts.push(setTimeout(fn, ms)); }

    function swim(creature, big) {
      if (SAT.util.reducedMotion()) return;
      const s = el('span', {
        class: 'dc-swimmer' + (big ? ' big' : ''), 'aria-hidden': 'true',
        style: 'top:' + (28 + Math.random() * 40).toFixed(0) + '%'
      }, [creature]);
      panel.appendChild(s);
      later(() => s.remove(), 3600);
    }

    function bubbleBurst() {
      if (SAT.util.reducedMotion()) return;
      for (let i = 0; i < 26; i++) {
        const size = (6 + Math.random() * 14).toFixed(0);
        const b = el('span', {
          class: 'dc-burst', 'aria-hidden': 'true',
          style: 'left:' + (20 + Math.random() * 60).toFixed(0) + '%;width:' + size + 'px;height:' + size + 'px;animation-delay:' + (Math.random() * 0.5).toFixed(2) + 's'
        });
        panel.appendChild(b);
        later(() => b.remove(), 2600);
      }
    }

    function cleanup() {
      if (interval) clearInterval(interval);
      timeouts.forEach(clearTimeout);
    }

    function saveWip() {
      if (!practice) store.saveProgress('deepcut', { ids: prompts.map((p) => p.id), results, beginner: easyMode }, day);
    }

    function meta() {
      const pips = el('div', { class: 'dc-pips' });
      prompts.forEach((_, i) => {
        const r = results[i];
        let cls = 'dc-pip';
        if (r) cls += r.tier >= 0 ? ' got' : ' miss';
        else if (i === results.length) cls += ' cur';
        pips.appendChild(el('span', { class: cls }, [r ? (r.tier >= 0 ? TIERS[r.tier].creature : MISS) : '']));
      });
      return el('div', { class: 'dc-meta' }, [
        pips,
        el('span', { class: 'dc-depth' }, ['▼ ' + fmtDepth(depthFor(total(results)))])
      ]);
    }

    function legend() {
      // Live examples from the "happy" prompt, so the ladder is always accurate.
      const happy = byId('syn-happy');
      const ex = happy ? happy.tiers.map((t) => t[0]) : ['glad', 'cheerful', 'elated', 'jubilant', 'ebullient'];
      return el('div', { class: 'dc-legend-wrap' }, [
        el('div', { class: 'dc-legend-head' }, ['For “a word meaning happy”']),
        el('div', { class: 'dc-legend' }, TIERS.map((t, i) => el('div', { class: 'dc-legend-row t' + i }, [
          el('span', { class: 'dc-legend-creature' }, [t.creature]),
          el('span', { class: 'dc-legend-name' }, [t.name]),
          el('span', { class: 'dc-legend-ex' }, [ex[i] || '']),
          el('span', { class: 'dc-legend-pts' }, ['+' + t.pts])
        ])))
      ]);
    }

    function intro() {
      content.innerHTML = '';
      after.innerHTML = '';
      setDepth(total(results));
      const resuming = results.length > 0;
      const allIn = results.length >= prompts.length;
      content.appendChild(el('div', { class: 'dc-intro' }, [
        el('div', { class: 'dc-kicker' }, [practice ? 'Practice dive' : 'Today’s dive']),
        el('h2', { class: 'dc-title' }, ['How deep can you go?']),
        el('p', { class: 'dc-lede' }, ['Five prompts. Type any answer that fits. Everyday words keep you near the surface; SAT power words take you deep.']),
        legend(),
        el('p', { class: 'dc-fine' }, [easyMode
          ? 'Your first dives are gentler: 45 seconds a prompt, easiest first. Wrong guesses cost nothing.'
          : 'Easiest prompt first. Wrong guesses cost nothing. Keep trying until the clock runs out.']),
        el('div', { class: 'btn-row' }, [
          el('button', { class: 'btn', onclick: allIn ? finish : startRound }, [
            allIn ? 'See how deep you went →' : resuming ? 'Keep diving: prompt ' + (results.length + 1) + ' of ' + prompts.length : 'Dive in'
          ])
        ])
      ]));
    }

    function startRound() {
      if (results.length >= prompts.length) return finish();
      if (results.length === 0) saveWip();
      const round = results.length;
      const p = prompts[round];
      const map = indexPrompt(p);
      const warmup = round === 0;
      const seconds = easyMode ? 45 : warmup ? 40 : 30;
      let left = seconds;
      let locked = false;
      let rejects = 0;

      content.innerHTML = '';
      content.appendChild(meta());
      const ring = timerRing(seconds);
      content.appendChild(el('div', { class: 'dc-stage' }, [
        el('div', { class: 'dc-stage-text' }, [
          el('div', { class: 'dc-family' }, [(warmup ? 'Warm-up · ' : '') + (FAMILY_LABEL[family(p)] || 'Prompt') + ' · ' + (round + 1) + ' of ' + prompts.length]),
          el('h2', { class: 'dc-prompt' }, [p.prompt])
        ]),
        ring.node
      ]));
      const example = (easyMode || warmup)
        ? el('p', { class: 'dc-example' }, ['Example: “' + p.tiers[0][0] + '” scores 10. Can you go deeper?'])
        : null;
      if (example) content.appendChild(example);

      const input = el('input', {
        class: 'dc-input', type: 'text', autocomplete: 'off', autocapitalize: 'off',
        autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go',
        placeholder: 'Type an answer…', 'aria-label': 'Your answer'
      });
      const go = el('button', { class: 'btn dc-go', type: 'submit' }, ['Lock in']);
      const form = el('form', { class: 'dc-form', onsubmit: (e) => { e.preventDefault(); submit(input.value); } }, [input, go]);
      const feedback = el('div', { class: 'dc-feedback', 'aria-live': 'polite' });
      content.appendChild(form);
      content.appendChild(feedback);
      later(() => input.focus({ preventScroll: true }), 30);

      ring.set(left);
      interval = setInterval(() => {
        left--;
        ring.set(Math.max(left, 0));
        if (left <= 0) {
          clearInterval(interval);
          interval = null;
          lockIn(null, '');
        }
      }, 1000);

      function submit(val) {
        if (locked || !norm(val)) return;
        const hit = lookup(map, val);
        if (hit) { lockIn(hit, val); return; }
        rejects++;
        const sug = suggest(map, val);
        feedback.innerHTML = '';
        input.classList.remove('shake');
        void input.offsetWidth; // restart the shake animation
        input.classList.add('shake');
        if (sug) {
          feedback.appendChild(el('span', {}, ['Did you mean ']));
          feedback.appendChild(el('button', {
            class: 'dc-suggest', type: 'button', onclick: () => lockIn(sug, sug.word)
          }, [sug.word.toUpperCase() + '?']));
        } else if (rejects >= 2) {
          // Never leave her stuck: any everyday word gets on the board.
          const nudge = p.tiers[0][1] || p.tiers[0][0];
          feedback.appendChild(el('span', {}, ['Stuck? Any everyday word counts, like “' + nudge + '.”']));
        } else {
          feedback.appendChild(el('span', {}, ['“' + val.trim() + '” isn’t on the list. Try another!']));
        }
        input.select();
      }

      function lockIn(hit, typed) {
        if (locked) return;
        locked = true;
        if (interval) { clearInterval(interval); interval = null; }
        const before = total(results);
        const res = hit
          ? { id: p.id, input: typed, word: hit.word, tier: hit.tier }
          : { id: p.id, input: '', word: null, tier: -1 };
        results.push(res);
        store.recordSkill(p.skill, !!hit);
        saveWip();

        const now = total(results);
        const newMeta = meta();
        content.querySelector('.dc-meta').replaceWith(newMeta);
        animateNumber(newMeta.querySelector('.dc-depth'), depthFor(before), depthFor(now), 1300, (m) => '▼ ' + fmtDepth(m));
        setDepth(now);
        form.remove();
        feedback.remove();
        if (example) example.remove();

        const card = reveal(p, res);
        content.appendChild(card);
        const next = card.querySelector('.btn');
        if (next) later(() => next.focus({ preventScroll: true }), 30);
        SAT.util.award(hit ? 5 + hit.tier * 2 : 2, card.querySelector('.dc-badge'));
        if (hit) swim(TIERS[hit.tier].creature, hit.tier >= 3);
        if (hit && hit.tier === 4) bubbleBurst();
      }
    }

    function reveal(p, res) {
      const better = deepest(p, res.word, 3);
      const gloss = p.gloss || {};
      const badge = res.tier >= 0
        ? el('div', { class: 'dc-badge t' + res.tier }, [
            el('span', { class: 'dc-badge-creature', 'aria-hidden': 'true' }, [TIERS[res.tier].creature]),
            el('span', { class: 'dc-badge-word' }, [res.word.toUpperCase()]),
            el('span', { class: 'dc-badge-tier' }, [TIERS[res.tier].name + ' · +' + TIERS[res.tier].pts])
          ])
        : el('div', { class: 'dc-badge miss' }, [
            el('span', { class: 'dc-badge-creature', 'aria-hidden': 'true' }, [MISS]),
            el('span', { class: 'dc-badge-word' }, ['TIME!']),
            el('span', { class: 'dc-badge-tier' }, ['+0, but here’s what was down there'])
          ]);
      const last = results.length >= prompts.length;
      return el('div', { class: 'dc-reveal' }, [
        badge,
        better.length ? el('div', { class: 'dc-deeper' }, [
          el('div', { class: 'dc-deeper-label' }, [res.tier >= 3 ? 'More power words' : 'Power words you could have used']),
          ...better.map((b) => el('div', { class: 'dc-deeper-row' }, [
            el('span', { class: 'dc-dot t' + b.tier }),
            el('b', {}, [b.word]),
            gloss[b.word] ? el('span', { class: 'dc-gloss' }, [gloss[b.word]]) : null
          ]))
        ]) : null,
        el('div', { class: 'btn-row' }, [
          el('button', { class: 'btn', onclick: last ? finish : startRound }, [last ? 'Surface and see your depth →' : 'Next prompt →'])
        ])
      ]);
    }

    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      const score = total(results);
      if (!practice) store.completeDaily('deepcut', { ids: prompts.map((p) => p.id), results, score, rank: zoneFor(score).name }, day);
      store.recordDeepCut(score, results);
      summary(results, false);
    }

    function summary(res, revisit) {
      content.innerHTML = '';
      after.innerHTML = '';
      const score = total(res);
      const depth = depthFor(score);
      const zone = zoneFor(score);
      setDepth(score);
      const depthBig = el('div', { class: 'dc-depth-big' }, [revisit ? fmtDepth(depth) : '0 m']);
      content.appendChild(el('div', { class: 'dc-summary' }, [
        el('div', { class: 'dc-kicker' }, [practice ? 'Practice dive complete' : 'Dive complete']),
        el('div', { class: 'dc-rank-name' }, [zone.name]),
        depthBig,
        el('div', { class: 'dc-total-line' }, [el('span', { class: 'dc-total' }, [String(score)]), ' points · ' + zone.note]),
        el('div', { class: 'dc-xp-line' }, ['+' + res.reduce((s, r) => s + (r.tier >= 0 ? 5 + r.tier * 2 : 2), 0) + ' XP']),
        el('div', { class: 'dc-zones' }, ZONES.map((z) => el('div', {
          class: 'dc-zone' + (score >= z.min ? ' reached' : '') + (z === zone ? ' here' : '')
        }, [
          el('span', { class: 'dc-zone-mark' }, [z === zone ? '🤿' : score >= z.min ? '●' : '○']),
          el('span', { class: 'dc-zone-name' }, [z.name]),
          el('span', { class: 'dc-zone-depth' }, [fmtDepth(depthFor(z.min))])
        ]))),
        el('div', { class: 'dc-creatures', 'aria-label': 'Your five answers as sea creatures' }, [creatureRow(res)])
      ]));

      const recap = el('div', { class: 'dc-recap' });
      res.forEach((r) => {
        const p = byId(r.id);
        if (!p) return;
        const better = deepest(p, r.word, 2);
        recap.appendChild(el('div', { class: 'dc-recap-row' }, [
          el('div', { class: 'dc-recap-prompt' }, [p.prompt]),
          el('div', { class: 'dc-recap-ans' }, [
            el('span', { class: 'dc-chip ' + (r.tier >= 0 ? 't' + r.tier : 'miss') }, [
              r.tier >= 0 ? TIERS[r.tier].creature + ' ' + r.word + ' · ' + TIERS[r.tier].pts : MISS + ' no answer'
            ]),
            better.length ? el('span', { class: 'dc-recap-best' }, ['Power words: ' + better.map((b) => b.word).join(', ')]) : null
          ])
        ]));
      });
      after.appendChild(recap);

      const num = dayIndex() + 1;
      after.appendChild(el('div', { class: 'btn-row' }, [
        practice ? null : el('button', {
          class: 'btn',
          onclick: () => share('SAT Daily Deep Cut #' + num + ' 🌊 ' + fmtDepth(depth) + ', ' + zone.name, creatureRow(res))
        }, ['Share']),
        el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/deepcut/practice') }, ['Practice dive']),
        el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/') }, ['Home'])
      ]));

      if (!revisit) {
        animateNumber(depthBig, 0, depth, 1500, fmtDepth);
        if (score >= 350) later(bubbleBurst, 400);
      }
    }

    if (done) summary(done.results, true);
    else intro();
    return cleanup;
  }

  SAT.deepCut = {
    norm, variants, lookup, indexPrompt, suggest, dailyPrompts, difficulty,
    depthFor, zoneFor, fmtDepth, rankFor: zoneFor, TIERS
  };
  SAT.router.register('/deepcut', (view) => render(view, false));
  SAT.router.register('/deepcut/practice', (view) => render(view, true));
})();
