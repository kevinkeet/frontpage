// SAT Daily — Deep Cut: a rarity word game. Five open prompts, 30 seconds
// each. Any valid answer scores, but the rarer and more SAT-level the answer,
// the more it scores. The reveal after each prompt (the best answers you
// didn't give, with definitions) is where the learning happens.
(function () {
  const { el, modal, share, dayIndex, seededRng, shuffle } = SAT.util;
  const store = SAT.store;
  const SECONDS = 30;

  const TIERS = [
    { name: 'Everyday', pts: 10, emoji: '⬜' },
    { name: 'Solid', pts: 30, emoji: '🟨' },
    { name: 'Sharp', pts: 60, emoji: '🟩' },
    { name: 'Deep Cut', pts: 85, emoji: '🟦' },
    { name: '800 Club', pts: 100, emoji: '🟪' }
  ];
  const MISS_EMOJI = '⬛';
  const RANKS = [
    { min: 0, name: 'Warming up' },
    { min: 50, name: 'On the board' },
    { min: 150, name: 'Solid' },
    { min: 250, name: 'Sharp' },
    { min: 350, name: 'Deep Thinker' },
    { min: 450, name: '800 Club' }
  ];

  // One prompt per slot keeps each day's five varied.
  const SLOTS = [['syn', 'ant'], ['tone', 'rhet'], ['root'], ['trans', 'gram'], ['math']];
  const FAMILY_LABEL = {
    syn: 'Vocabulary', ant: 'Opposites', tone: 'Tone words', rhet: 'Reading & rhetoric',
    root: 'Word roots', trans: 'Transitions', gram: 'Grammar', math: 'Math talk'
  };

  function family(p) { return p.id.split('-')[0]; }
  function rankFor(score) {
    let r = RANKS[0];
    RANKS.forEach((x) => { if (score >= x.min) r = x; });
    return r;
  }
  function total(results) {
    return results.reduce((s, r) => s + (r.tier >= 0 ? TIERS[r.tier].pts : 0), 0);
  }
  function byId(id) { return (window.SAT_DEEPCUT || []).find((p) => p.id === id); }

  // ---------- Answer matching ----------
  // A lone punctuation mark typed as the answer means its name.
  const SYMBOL_NAMES = {
    ';': 'semicolon', ':': 'colon', ',': 'comma', '.': 'period', '—': 'em dash',
    '–': 'en dash', '-': 'dash', '(': 'parentheses', ')': 'parentheses', '()': 'parentheses', '!': 'exclamation point', '?': 'question mark'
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
  // leftover slots. The player's own word and spelling variants
  // ("em dash" / "em-dash") are skipped.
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
  function slotPools() {
    const all = window.SAT_DEEPCUT || [];
    return SLOTS.map((fams) => all.filter((p) => fams.indexOf(family(p)) !== -1));
  }

  function fillToFive(picks, rng) {
    const all = window.SAT_DEEPCUT || [];
    shuffle(all, rng).forEach((p) => {
      if (picks.length < 5 && picks.indexOf(p) === -1) picks.push(p);
    });
    return picks;
  }

  // Each slot walks its own fixed shuffled order, so a prompt repeats only
  // after its whole family has come around.
  function dailyPrompts() {
    const di = dayIndex();
    const picks = slotPools().map((pool, si) => {
      if (!pool.length) return null;
      const order = shuffle(pool, seededRng(9973 + si * 131));
      return order[((di % order.length) + order.length) % order.length];
    }).filter(Boolean);
    return shuffle(fillToFive(picks, seededRng(di * 7 + 3)), seededRng(di * 31 + 7));
  }

  function practicePrompts() {
    const picks = slotPools().map((pool) => (pool.length ? pool[Math.floor(Math.random() * pool.length)] : null)).filter(Boolean);
    return shuffle(fillToFive(picks));
  }

  // ---------- Small UI pieces ----------
  function tierLegend() {
    return el('div', { class: 'dc-legend' }, TIERS.map((t, i) =>
      el('span', { class: 'dc-chip t' + i }, [t.name + ' ' + t.pts])
    ));
  }

  function emojiRow(results) {
    return results.map((r) => (r.tier >= 0 ? TIERS[r.tier].emoji : MISS_EMOJI)).join('');
  }

  function timerRing() {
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
    const bg = mk('dc-ring-bg');
    const fg = mk('dc-ring-fg');
    fg.setAttribute('stroke-dasharray', String(C));
    fg.setAttribute('transform', 'rotate(-90 32 32)');
    svg.appendChild(bg);
    svg.appendChild(fg);
    const num = el('span', { class: 'dc-ring-num' }, [String(SECONDS)]);
    const wrap = el('div', { class: 'dc-ring-wrap', role: 'timer', 'aria-label': SECONDS + ' seconds left' }, [svg, num]);
    return {
      node: wrap,
      set(s) {
        fg.style.strokeDashoffset = String(C * (1 - s / SECONDS));
        num.textContent = String(s);
        wrap.setAttribute('aria-label', s + ' seconds left');
        wrap.classList.toggle('hot', s <= 10);
      }
    };
  }

  function rankLadder(score) {
    const max = 500;
    const track = el('div', { class: 'dc-ladder-track' }, [
      el('div', { class: 'dc-ladder-fill', style: 'width:' + Math.min(100, (score / max) * 100) + '%' })
    ]);
    RANKS.forEach((r) => {
      track.appendChild(el('span', {
        class: 'dc-ladder-dot' + (score >= r.min ? ' on' : ''),
        style: 'left:' + (r.min / max) * 100 + '%',
        title: r.name + ' (' + r.min + ')'
      }));
    });
    return el('div', { class: 'dc-ladder' }, [track]);
  }

  // ---------- The game ----------
  function render(view, practice) {
    const day = SAT.util.todayStr(); // pin: a session crossing midnight stays on this day
    const prompts = practice ? practicePrompts() : dailyPrompts();
    const done = !practice && store.dailyRecord('deepcut', day);
    let results = [];
    let interval = null;
    const timeouts = [];

    if (!practice && !done) {
      const wip = store.getProgress('deepcut', day);
      if (wip && wip.results) results = wip.results.slice(0, prompts.length);
    }

    view.appendChild(el('div', { class: 'game-head' }, [
      el('h1', { class: 'page-title' }, ['Deep Cut']),
      practice ? el('span', { class: 'practice-tag' }, ['Practice']) : null
    ]));
    view.appendChild(el('p', { class: 'page-sub' }, ['Name the rarest right answer. SAT-level words cut deepest.']));

    const body = el('div', { class: 'dc' });
    view.appendChild(body);

    function cleanup() {
      if (interval) clearInterval(interval);
      timeouts.forEach(clearTimeout);
    }

    function meta() {
      const pips = el('div', { class: 'dc-pips' });
      prompts.forEach((_, i) => {
        const r = results[i];
        let cls = 'dc-pip';
        if (r) cls += r.tier >= 0 ? ' t' + r.tier : ' miss';
        else if (i === results.length) cls += ' cur';
        pips.appendChild(el('span', { class: cls }));
      });
      return el('div', { class: 'dc-meta' }, [
        pips,
        el('span', { class: 'dc-score' }, [total(results) + ' pts'])
      ]);
    }

    function intro() {
      body.innerHTML = '';
      const resuming = results.length > 0;
      const allIn = results.length >= prompts.length;
      body.appendChild(el('div', { class: 'dc-intro' }, [
        el('div', { class: 'dc-intro-rows' }, [
          el('p', {}, [el('b', {}, ['5 prompts, 30 seconds each.']), ' Type any answer that fits.']),
          el('p', {}, [el('b', {}, ['Rarer cuts deeper.']), ' “Happy” scores 10. “Jubilant” scores 85.']),
          el('p', {}, [el('b', {}, ['Wrong or not on the list?']), ' No penalty. Keep trying until the clock runs out.'])
        ]),
        tierLegend(),
        el('div', { class: 'btn-row' }, [
          el('button', { class: 'btn', onclick: allIn ? finish : startRound }, [
            allIn ? 'See my score →' : resuming ? 'Resume: prompt ' + (results.length + 1) + ' of ' + prompts.length : 'Start'
          ])
        ])
      ]));
    }

    function startRound() {
      if (results.length >= prompts.length) return finish();
      const p = prompts[results.length];
      const map = indexPrompt(p);
      let left = SECONDS;
      let locked = false;

      body.innerHTML = '';
      body.appendChild(meta());
      const ring = timerRing();
      body.appendChild(el('div', { class: 'dc-stage' }, [
        el('div', { class: 'dc-stage-text' }, [
          el('div', { class: 'dc-family' }, [(FAMILY_LABEL[family(p)] || 'Prompt') + ' · ' + (results.length + 1) + ' of ' + prompts.length]),
          el('h2', { class: 'dc-prompt' }, [p.prompt])
        ]),
        ring.node
      ]));

      const input = el('input', {
        class: 'dc-input', type: 'text', autocomplete: 'off', autocapitalize: 'off',
        autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go',
        placeholder: 'Type an answer…', 'aria-label': 'Your answer'
      });
      const go = el('button', { class: 'btn dc-go', type: 'submit' }, ['Lock in']);
      const form = el('form', { class: 'dc-form', onsubmit: (e) => { e.preventDefault(); submit(input.value); } }, [input, go]);
      const feedback = el('div', { class: 'dc-feedback', 'aria-live': 'polite' });
      body.appendChild(form);
      body.appendChild(feedback);
      timeouts.push(setTimeout(() => input.focus(), 30));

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
        } else {
          feedback.appendChild(el('span', {}, ['“' + val.trim() + '” isn’t on the list. Try another!']));
        }
        input.select();
      }

      function lockIn(hit, typed) {
        if (locked) return;
        locked = true;
        if (interval) { clearInterval(interval); interval = null; }
        const res = hit
          ? { id: p.id, input: typed, word: hit.word, tier: hit.tier }
          : { id: p.id, input: '', word: null, tier: -1 };
        results.push(res);
        store.recordSkill(p.skill, !!hit);
        if (!practice) store.saveProgress('deepcut', { results }, day);

        body.querySelector('.dc-meta').replaceWith(meta());
        form.remove();
        feedback.remove();
        const card = reveal(p, res);
        body.appendChild(card);
        const next = card.querySelector('.btn');
        if (next) timeouts.push(setTimeout(() => next.focus(), 30));
        if (hit && hit.tier === 4) SAT.util.confetti({ count: 70 });
      }
    }

    function reveal(p, res) {
      const better = deepest(p, res.word, 3);
      const gloss = p.gloss || {};
      const badge = res.tier >= 0
        ? el('div', { class: 'dc-badge t' + res.tier }, [
            el('span', { class: 'dc-badge-word' }, [res.word.toUpperCase()]),
            el('span', { class: 'dc-badge-tier' }, [TIERS[res.tier].name + ' · +' + TIERS[res.tier].pts])
          ])
        : el('div', { class: 'dc-badge miss' }, [
            el('span', { class: 'dc-badge-word' }, ['TIME!']),
            el('span', { class: 'dc-badge-tier' }, ['+0'])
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
          el('button', { class: 'btn', onclick: last ? finish : startRound }, [last ? 'See my score →' : 'Next prompt →'])
        ])
      ]);
    }

    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      const score = total(results);
      const rank = rankFor(score);
      if (!practice) store.completeDaily('deepcut', { results, score, rank: rank.name }, day);
      store.recordDeepCut(score, results);
      summary(results, false);
    }

    function summary(res, revisit) {
      body.innerHTML = '';
      const score = total(res);
      const rank = rankFor(score);
      const scoreEl = el('div', { class: 'dc-total' }, [revisit ? String(score) : '0']);
      body.appendChild(el('div', { class: 'dc-summary' }, [
        el('div', { class: 'dc-rank-name' }, [rank.name]),
        scoreEl,
        el('div', { class: 'dc-total-sub' }, ['points out of 500']),
        rankLadder(score),
        el('div', { class: 'share-grid' }, [emojiRow(res)])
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
              r.tier >= 0 ? r.word + ' · ' + TIERS[r.tier].pts : 'no answer'
            ]),
            better.length ? el('span', { class: 'dc-recap-best' }, ['Power words: ' + better.map((b) => b.word).join(', ')]) : null
          ])
        ]));
      });
      body.appendChild(recap);

      const num = dayIndex() + 1;
      body.appendChild(el('div', { class: 'btn-row' }, [
        practice ? null : el('button', {
          class: 'btn',
          onclick: () => share('SAT Daily Deep Cut #' + num + ': ' + score + ' pts, ' + rank.name, emojiRow(res))
        }, ['Share']),
        el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/deepcut/practice') }, ['Practice round']),
        el('button', { class: 'btn secondary', onclick: () => SAT.router.navigate('/') }, ['Home'])
      ]));

      if (!revisit) {
        SAT.util.countUp(scoreEl, score, 900);
        if (score >= 350) timeouts.push(setTimeout(() => SAT.util.confetti(), 500));
      }
    }

    if (done) summary(done.results, true);
    else intro();
    return cleanup;
  }

  SAT.deepCut = { norm, variants, lookup, indexPrompt, suggest, dailyPrompts, rankFor, TIERS };
  SAT.router.register('/deepcut', (view) => render(view, false));
  SAT.router.register('/deepcut/practice', (view) => render(view, true));
})();
