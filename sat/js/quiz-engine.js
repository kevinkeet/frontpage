// SAT Daily — shared one-question-at-a-time quiz runner (used by The Mini and Focus).
// Renders question -> answer -> feedback + explanation -> next, records skill
// mastery per answer, schedules misses to come back later, and reports
// {correct, total, seconds, marks} when done.
//
// Two question shapes:
//   multiple choice:  { c: [4 choices], a: index }
//   typed answer:     { type: 'spr', ans: ['7/2', ...] }  (SAT "student-produced response")
(function () {
  const { el } = SAT.util;
  const store = SAT.store;

  function fmtTime(s) {
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  // Parse "7/2", "-3.5", ".75", "1,200" into a number (NaN if it isn't one).
  function parseNum(s) {
    const t = String(s).trim().replace(/,/g, '').replace(/−/g, '-');
    const frac = t.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/);
    if (frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  }

  // SAT-style grading: any equivalent form counts (7/2 = 3.5), and a decimal
  // that is a truncation or rounding of a repeating answer is accepted.
  function sprCorrect(q, input) {
    const v = parseNum(input);
    if (isNaN(v)) return false;
    return (q.ans || []).some((a) => {
      const target = parseNum(a);
      const tol = Math.max(0.001, Math.abs(target) * 1e-4);
      return Math.abs(v - target) <= tol;
    });
  }

  // opts: { onDone(result), markSeen: bool, showTimer: bool (default true) }
  // Returns a teardown function (clears the timer).
  function run(container, questions, opts) {
    opts = opts || {};
    const total = questions.length;
    let idx = 0;
    const marks = [];
    let answered = false;
    let finished = false;
    const startAt = Date.now();
    let seconds = 0;

    const meta = el('div', { class: 'quiz-meta' });
    const dots = el('div', { class: 'progress-dots' });
    const timerEl = el('span', { class: 'quiz-timer' }, ['0:00']);
    meta.appendChild(dots);
    if (opts.showTimer !== false) meta.appendChild(timerEl);
    let xpEarned = 0;
    const qWrap = el('div');
    container.appendChild(meta);
    container.appendChild(qWrap);

    const timer = setInterval(() => {
      if (finished) return;
      seconds = Math.floor((Date.now() - startAt) / 1000);
      timerEl.textContent = fmtTime(seconds);
    }, 250);

    function drawDots() {
      dots.innerHTML = '';
      for (let i = 0; i < total; i++) {
        let cls = 'pdot';
        if (i < marks.length) cls += marks[i] ? ' right' : ' miss';
        else if (i === idx) cls += ' cur';
        dots.appendChild(el('span', { class: cls }));
      }
    }

    function drawQuestion() {
      answered = false;
      drawDots();
      qWrap.innerHTML = '';
      const q = questions[idx];
      const skillName = window.SAT_SKILLS ? window.SAT_SKILLS.name(q.skill) : q.skill;
      qWrap.appendChild(el('div', { class: 'chip-row' }, [
        q.comeback ? el('span', { class: 'topic-chip comeback-chip' }, ['🔁 Comeback']) : null,
        el('span', { class: 'topic-chip' }, [skillName]),
        q.type === 'spr' ? el('span', { class: 'topic-chip' }, ['Type your answer']) : null
      ]));
      if (q.passage) qWrap.appendChild(el('p', { class: 'q-passage' }, [q.passage]));
      qWrap.appendChild(el('p', { class: 'q-text' }, [q.q]));

      if (q.type === 'spr') drawTyped(q);
      else drawChoices(q);
    }

    function drawChoices(q) {
      const choices = el('div', { class: 'choices' });
      const letters = ['A', 'B', 'C', 'D'];
      q.c.forEach((choiceText, ci) => {
        choices.appendChild(el('button', {
          class: 'choice',
          onclick: () => {
            if (answered) return;
            const correct = ci === q.a;
            choices.querySelectorAll('.choice').forEach((btn, bi) => {
              btn.disabled = true;
              if (bi === q.a) btn.classList.add('correct');
              else if (bi === ci) btn.classList.add('wrong');
            });
            resolve(q, correct, null);
          }
        }, [el('span', { class: 'letter' }, [letters[ci]]), choiceText]));
      });
      qWrap.appendChild(choices);
    }

    function drawTyped(q) {
      const input = el('input', {
        class: 'spr-input', type: 'text', inputmode: 'decimal', autocomplete: 'off',
        autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done',
        placeholder: 'e.g. 12, -3.5, 7/2', 'aria-label': 'Your answer'
      });
      const check = el('button', { class: 'btn', type: 'submit' }, ['Check']);
      const hint = el('div', { class: 'spr-hint' }, ['Fractions and decimals both work. No units.']);
      const form = el('form', {
        class: 'spr-form',
        onsubmit: (e) => {
          e.preventDefault();
          if (answered) return;
          if (isNaN(parseNum(input.value))) {
            hint.textContent = 'Enter a number, like 12, -3.5, or 7/2.';
            hint.classList.add('warn');
            return;
          }
          const correct = sprCorrect(q, input.value);
          input.disabled = true;
          check.disabled = true;
          input.classList.add(correct ? 'right' : 'wrong');
          hint.remove();
          resolve(q, correct, q.ans[0]);
        }
      }, [input, check]);
      qWrap.appendChild(form);
      qWrap.appendChild(hint);
      setTimeout(() => input.focus(), 30);
    }

    function resolve(q, correct, typedAnswer) {
      answered = true;
      marks.push(correct);
      store.recordSkill(q.skill, correct);
      const key = SAT.util.qKey(q);
      if (opts.markSeen !== false) store.markSeen(key);
      // Every answer earns XP; right answers (and cleared comebacks) earn more.
      const xp = correct ? (q.comeback ? 15 : 10) : 4;
      xpEarned += xp;
      if (correct) store.clearComeback(key);
      else store.scheduleComeback(key);
      drawDots();

      const box = el('div', { class: 'explain ' + (correct ? 'is-right' : 'is-wrong') }, [
        el('b', { class: correct ? 'good' : 'bad' }, [(correct ? SAT.util.cheer() : SAT.util.nudge()) + ' ']),
        typedAnswer !== null && !correct ? el('b', {}, ['Answer: ' + typedAnswer + '. ']) : null,
        q.exp,
        !correct ? el('div', { class: 'comeback-note' }, ['🔁 You’ll get another shot at this one in a couple of days.']) : null
      ]);
      qWrap.appendChild(box);
      // On a phone the explanation often lands below the fold; bring it up.
      setTimeout(() => {
        (qWrap.querySelector('.btn-row') || box).scrollIntoView({ block: 'nearest', behavior: SAT.util.reducedMotion() ? 'auto' : 'smooth' });
        SAT.util.award(xp, box);
      }, 60);
      const nextBtn = el('button', { class: 'btn', onclick: next }, [idx === total - 1 ? 'Finish' : 'Next']);
      qWrap.appendChild(el('div', { class: 'btn-row' }, [nextBtn]));
      if (q.type === 'spr') setTimeout(() => nextBtn.focus(), 30);
    }

    function next() {
      idx++;
      if (idx < total) { drawQuestion(); return; }
      finished = true;
      clearInterval(timer);
      seconds = Math.floor((Date.now() - startAt) / 1000);
      const correct = marks.filter(Boolean).length;
      if (opts.onDone) opts.onDone({ correct, total, seconds, marks, xp: xpEarned });
    }

    drawQuestion();
    return () => clearInterval(timer);
  }

  SAT.quizEngine = { run, fmtTime, parseNum, sprCorrect };
})();
