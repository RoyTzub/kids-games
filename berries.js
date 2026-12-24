// =====================================================================
//  Berries – the shared score (blueberries 🫐), players and history for all games.
//  Every game loads this file and calls:
//    Berries.add(1,  { level: 'עד 10', q: '3 + 4' })  – a correct answer
//    Berries.add(-1, { level: 'עד 10', q: '3 + 4' })  – the first mistake in a question
//  The game is taken from the page's file name. Every blueberry is kept in the
//  player's history, so parents can see what it was for (stats.html) and choose
//  not to count a level that is too easy.
//  Any element with the attribute data-berries shows the current player and their
//  blueberries, and updates by itself. Everything is saved on this device only.
//  Timing: a game that calls Berries.timer.setup(() => 'its current level') gets a
//  "⏱️ זמן" button next to the score, which times 10 correct answers. Every wrong
//  tap must call Berries.timer.miss() and adds 5 seconds. The times are kept per
//  player, game and level, and stats.html shows them.
// =====================================================================
(function () {
  const KEY = 'berry_profiles';
  const OLD_KEY = 'kids_games_stars'; // the old shared stars, moved into the first player
  const MAX_LOG = 3000;               // older history is folded into the starting amount
  const AVATARS = ['🦊', '🐼', '🐰', '🦁', '🐱', '🐶', '🦄', '🐸', '🐻', '🐵', '🐧', '🐢'];

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pageName = () => decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
  const groupKey = (g, l) => g + '|' + l;

  function read() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.list)) return d;
    } catch (e) {}
    return null;
  }
  function write(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

  // Players saved before the history existed: their blueberries become the starting amount.
  function upgrade(p) {
    if (!Array.isArray(p.log)) { p.log = []; p.base = p.berries || 0; }
    if (!Array.isArray(p.skip)) p.skip = [];
    if (typeof p.base !== 'number') p.base = 0;
    if (!Array.isArray(p.times)) p.times = [];
    if (typeof p.seq !== 'number') p.seq = p.log.reduce((m, e) => Math.max(m, e.i || 0), 0);
    return p;
  }

  // The total is worked out from the history, in order, never going below 0.
  function recompute(p) {
    let run = p.base;
    for (const e of p.log) if (!e.x) run = Math.max(0, run + e.d);
    p.berries = run;
  }

  function data() {
    let d = read();
    if (!d) {
      d = { current: null, list: [] };
      let old = 0;
      try { old = Number(localStorage.getItem(OLD_KEY)) || 0; } catch (e) {}
      if (old > 0) {
        const p = { id: newId(), name: 'אני', avatar: '🦊', berries: old };
        d.list.push(p); d.current = p.id;
      }
    }
    d.list.forEach(upgrade);
    if (!d.list.some(p => p.id === d.current)) d.current = d.list.length ? d.list[0].id : null;
    return d;
  }

  const find = (d, id) => d.list.find(p => p.id === id) || null;
  function current() { const d = data(); return find(d, d.current); }

  // Make sure someone is playing: if nobody signed in yet, play as a guest.
  function ensure() {
    const d = data();
    let p = find(d, d.current);
    if (!p) {
      p = upgrade({ id: newId(), name: 'אורח', avatar: '🙂', berries: 0 });
      d.list.push(p); d.current = p.id; write(d);
    }
    return p;
  }

  function add(n, info) {
    ensure();
    const d = data();
    const p = find(d, d.current);
    const before = p.berries;
    const g = (info && info.game) || pageName();
    const l = String((info && info.level) || '');
    p.seq += 1;
    p.log.push({
      i: p.seq, t: Date.now(), g, l,
      q: String((info && info.q) || '').slice(0, 80),
      d: n,
      x: p.skip.includes(groupKey(g, l)) ? 1 : 0
    });
    if (p.log.length > MAX_LOG) {
      const old = p.log.splice(0, p.log.length - MAX_LOG);
      for (const e of old) if (!e.x) p.base = Math.max(0, p.base + e.d);
    }
    recompute(p);
    write(d);
    const delta = p.berries - before;
    render(delta);
    if (n > 0) timerCorrect();
    return delta;
  }

  function create(name, avatar) {
    const d = data();
    const p = upgrade({ id: newId(), name: String(name).trim().slice(0, 20) || 'שחקן', avatar: avatar || AVATARS[0], berries: 0 });
    // A guest's blueberries and history go to the first real player created.
    const guest = d.list.find(x => x.name === 'אורח' && x.avatar === '🙂');
    if (guest) {
      Object.assign(p, { base: guest.base, log: guest.log, skip: guest.skip, seq: guest.seq, berries: guest.berries, times: guest.times });
      d.list = d.list.filter(x => x !== guest);
    }
    d.list.push(p); d.current = p.id; write(d); render(0);
    return p;
  }
  function select(id) { const d = data(); if (find(d, id)) { d.current = id; write(d); render(0); } }
  function remove(id) { const d = data(); d.list = d.list.filter(p => p.id !== id); if (d.current === id) d.current = d.list.length ? d.list[0].id : null; write(d); render(0); }
  function reset(id) { const d = data(); const p = find(d, id); if (p) { p.base = 0; p.log = []; p.berries = 0; p.times = []; write(d); render(0); } }
  function list() { return data().list.slice(); }

  // ---------- for the statistics page ----------
  function history(id) { const p = find(data(), id); return p ? p.log.slice() : []; }
  function isSkipped(id, g, l) { const p = find(data(), id); return !!p && p.skip.includes(groupKey(g, l)); }
  // Count or don't count one answer.
  function setCounted(id, i, counted) {
    const d = data(); const p = find(d, id); if (!p) return;
    const e = p.log.find(x => x.i === i); if (!e) return;
    e.x = counted ? 0 : 1; recompute(p); write(d); render(0);
  }
  // Count or don't count a whole level, now and from now on.
  function setLevelCounted(id, g, l, counted) {
    const d = data(); const p = find(d, id); if (!p) return;
    const k = groupKey(g, l);
    p.skip = p.skip.filter(x => x !== k);
    if (!counted) p.skip.push(k);
    p.log.forEach(e => { if (e.g === g && e.l === l) e.x = counted ? 0 : 1; });
    recompute(p); write(d); render(0);
  }
  function times(id) { const p = find(data(), id); return p ? p.times.slice() : []; }
  function baseOf(id) { const p = find(data(), id); return p ? p.base : 0; }

  // ---------- showing the score ----------
  const css = document.createElement('style');
  css.textContent = `
    @keyframes berryGain { 30% { transform: scale(1.25); } }
    @keyframes berryLoss { 20% { transform: translateX(-6px); } 40% { transform: translateX(6px); } 60% { transform: translateX(-4px); } }
    .berry-gain { animation: berryGain .5s ease; }
    .berry-loss { animation: berryLoss .5s ease; background: #fee2e2 !important; color: #991b1b !important; }
    @media (prefers-reduced-motion: reduce) { .berry-gain, .berry-loss { animation: none; } }
    .bt-btn { font: inherit; font-weight: 800; font-size: 1rem; min-height: 40px; padding: 6px 14px; border-radius: 999px; border: 2px solid #7c3aed; background: #fff; color: #6d28d9; cursor: pointer; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .bt-btn.on { background: #7c3aed; color: #fff; }
    .bt-btn.stop { background: #fee2e2; border-color: #ef4444; color: #991b1b; }
    .bt-btn:focus-visible, .bt-card button:focus-visible { outline: 4px solid #facc15; outline-offset: 3px; }
    .bt-toast { position: fixed; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); left: 50%; transform: translateX(-50%); z-index: 60; width: max-content; max-width: calc(100% - 24px); background: #4c1d95; color: #fff; font-weight: 700; padding: 10px 18px; border-radius: 16px; box-shadow: 0 8px 24px rgba(0,0,0,.25); text-align: center; line-height: 1.4; }
    .bt-over { position: fixed; inset: 0; z-index: 50; background: rgba(76, 29, 149, .55); display: flex; align-items: center; justify-content: center; padding: 16px; }
    .bt-card { background: #fff; border-radius: 28px; padding: 24px 20px; width: 100%; max-width: 380px; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,.3); color: #1e293b; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
    .bt-card .big { font-size: 3.4rem; line-height: 1; }
    .bt-card h2 { color: #be185d; font-size: 1.7rem; margin: 6px 0 2px; }
    .bt-card .time { font-size: 3rem; font-weight: 800; color: #4c1d95; font-variant-numeric: tabular-nums; line-height: 1.1; margin: 6px 0; }
    .bt-card .sub { color: #64748b; font-size: .95rem; margin: 0 0 8px; }
    .bt-card .best { background: #fef3c7; color: #92400e; font-weight: 800; border-radius: 16px; padding: 10px 12px; margin: 10px 0; line-height: 1.45; }
    .bt-card .best.top { background: #dcfce7; color: #166534; font-size: 1.1rem; }
    .bt-card .lvl { color: #6d28d9; font-weight: 700; font-size: .9rem; margin: 0 0 14px; }
    .bt-card .acts { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
    .bt-card .acts button { font: inherit; font-weight: 800; font-size: 1.05rem; min-height: 48px; padding: 10px 18px; border-radius: 999px; border: 2px solid #7c3aed; background: #fff; color: #6d28d9; cursor: pointer; }
    .bt-card .acts .go { background: #16a34a; border-color: #16a34a; color: #fff; }`;
  document.head.appendChild(css);

  function render(delta) {
    const p = current();
    const text = p ? `${p.avatar} ${p.name} · 🫐 ${p.berries}` : '🫐 0';
    document.querySelectorAll('[data-berries]').forEach(el => {
      el.textContent = el.dataset.berries === 'short' ? (p ? `${p.avatar} 🫐 ${p.berries}` : '🫐 0') : text;
      el.setAttribute('aria-label', p ? `${p.name}: ${p.berries} אוכמניות` : '0 אוכמניות');
      if (delta) {
        el.classList.remove('berry-gain', 'berry-loss'); void el.offsetWidth;
        el.classList.add(delta > 0 ? 'berry-gain' : 'berry-loss');
      }
    });
  }

  // ---------- timing 10 correct answers ----------
  const GOAL = 10, PENALTY = 5000, MAX_TIMES = 500;
  const ltr = t => '\u2066' + t + '\u2069';
  const clock = ms => { const s = Math.round(ms / 1000); return ltr(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')); };
  let run = null;       // the timing in progress: { start, level, ok, miss }
  let levelOf = null, tBtn = null, tick = null, stopArmed = null, toastEl = null;

  // The time so far, with 5 seconds for every mistake.
  const total = r => Date.now() - r.start + r.miss * PENALTY;

  function timerSetup(getLevel) {
    levelOf = () => { try { return String(getLevel()); } catch (e) { return ''; } };
    const anchor = document.querySelector('[data-berries]');
    if (!anchor || tBtn) return;
    tBtn = document.createElement('button');
    tBtn.type = 'button';
    tBtn.className = 'bt-btn';
    tBtn.onclick = onTimerBtn;
    anchor.insertAdjacentElement('afterend', tBtn);
    showTimer();
  }

  function showTimer() {
    if (!tBtn) return;
    tBtn.classList.toggle('on', !!run && !stopArmed);
    tBtn.classList.toggle('stop', !!run && !!stopArmed);
    if (!run) {
      tBtn.textContent = '⏱️ זמן';
      tBtn.setAttribute('aria-label', 'מדידת זמן: כמה זמן לוקח לפתור 10 תרגילים');
    } else if (stopArmed) {
      tBtn.textContent = '✋ לעצור?';
      tBtn.setAttribute('aria-label', 'לחצו שוב כדי לעצור את המדידה');
    } else {
      tBtn.textContent = `⏱️ ${clock(total(run))} · ${ltr(run.ok + '/' + GOAL)}`;
      tBtn.setAttribute('aria-label', `מדידת זמן: ${run.ok} מתוך ${GOAL} תרגילים. לחיצה עוצרת`);
    }
  }

  function toast(text) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'bt-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastEl.t);
    toastEl.t = setTimeout(() => { toastEl.hidden = true; }, 3500);
  }

  function onTimerBtn() {
    if (!run) { startTimer(); return; }
    if (!stopArmed) { stopArmed = setTimeout(() => { stopArmed = null; showTimer(); }, 3000); showTimer(); return; }
    stopTimer('המדידה נעצרה ולא נשמרה.');
  }

  function startTimer() {
    closeResult();
    ensure();
    run = { start: Date.now(), level: levelOf(), ok: 0, miss: 0 };
    clearInterval(tick);
    tick = setInterval(onTick, 250);
    showTimer();
    toast(`⏱️ השעון התחיל! פתרו ${GOAL} תרגילים מהר ככל שאפשר. כל טעות מוסיפה 5 שניות.`);
  }

  function stopTimer(note) {
    run = null;
    clearInterval(tick);
    clearTimeout(stopArmed); stopArmed = null;
    showTimer();
    if (note) toast(note);
  }

  // A time belongs to one level, so changing the level stops the timing.
  function onTick() {
    if (!run) return;
    if (levelOf() !== run.level) { stopTimer('החלפתם רמה, אז המדידה נעצרה. אפשר להתחיל מחדש ⏱️'); return; }
    showTimer();
  }

  function timerMiss() {
    if (!run) return;
    run.miss++;
    showTimer();
    toast('טעות: נוספו 5 שניות ⏱️');
  }

  function timerCorrect() {
    if (!run) return;
    if (levelOf() !== run.level) { onTick(); return; }
    run.ok++;
    if (run.ok < GOAL) { showTimer(); return; }
    const r = run;
    stopTimer();
    const ms = Date.now() - r.start, sum = ms + r.miss * PENALTY;
    const g = pageName();
    const d = data();
    const p = find(d, d.current);
    if (!p) return;
    const prior = p.times.filter(x => x.g === g && x.l === r.level);
    const best = prior.length ? Math.min(...prior.map(x => x.s)) : null;
    p.times.push({ t: Date.now(), g, l: r.level, ms, m: r.miss, s: sum });
    if (p.times.length > MAX_TIMES) p.times.splice(0, p.times.length - MAX_TIMES);
    write(d);
    showResult({ sum, ms, miss: r.miss, best, level: r.level });
  }

  let resultEl = null;
  function closeResult() { if (resultEl) { resultEl.remove(); resultEl = null; if (tBtn) tBtn.focus(); } }

  function showResult({ sum, ms, miss, best, level }) {
    const isBest = best === null || sum < best;
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    resultEl = el('div', 'bt-over');
    const card = el('div', 'bt-card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'btTitle');
    card.appendChild(el('div', 'big', isBest ? '🏆' : '⏱️'));
    const h = el('h2', null, isBest ? 'כל הכבוד!' : `סיימתם ${GOAL} תרגילים!`);
    h.id = 'btTitle';
    card.appendChild(h);
    card.appendChild(el('div', 'time', clock(sum)));
    card.appendChild(el('p', 'sub', miss
      ? `${clock(ms)} ועוד ${miss === 1 ? 'טעות אחת' : miss + ' טעויות'} (${miss * 5} שניות)`
      : 'בלי אף טעות! 🌟'));
    if (best === null) card.appendChild(el('p', 'best top', '🥇 זו התוצאה הראשונה ברמה הזו, אז היא גם התוצאה הכי טובה עד עכשיו!'));
    else if (isBest) card.appendChild(el('p', 'best top', `🥇 זו התוצאה הכי טובה שלך עד עכשיו! השיא הקודם היה ${clock(best)}.`));
    else card.appendChild(el('p', 'best', `התוצאה הכי טובה שלך ברמה הזו: ${clock(best)}. נסו לשבור אותה!`));
    card.appendChild(el('p', 'lvl', level));
    const acts = el('div', 'acts');
    const again = el('button', 'go', '⏱️ עוד פעם'); again.type = 'button'; again.onclick = startTimer;
    const close = el('button', null, 'להמשיך לשחק'); close.type = 'button'; close.onclick = closeResult;
    acts.appendChild(again); acts.appendChild(close);
    card.appendChild(acts);
    resultEl.appendChild(card);
    resultEl.addEventListener('click', e => { if (e.target === resultEl) closeResult(); });
    resultEl.addEventListener('keydown', e => { if (e.key === 'Escape') closeResult(); e.stopPropagation(); });
    document.body.appendChild(resultEl);
    again.focus();
    fanfare(isBest);
  }

  function fanfare(big) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      (big ? [523, 659, 784, 1047] : [523, 659]).forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.14;
        o.frequency.value = f; g.gain.setValueAtTime(0.13, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3);
      });
    } catch (e) {}
  }

  // Keep tabs in step, and refresh when coming back with the Back button.
  window.addEventListener('storage', e => { if (e.key === KEY) render(0); });
  window.addEventListener('pageshow', () => render(0));
  document.addEventListener('DOMContentLoaded', () => render(0));

  // Save once now, so players from before the history keep their blueberries as a starting amount.
  write(data());

  window.Berries = {
    add, current, ensure, create, select, remove, reset, list, render, AVATARS,
    history, isSkipped, setCounted, setLevelCounted, baseOf, times,
    timer: { setup: timerSetup, miss: timerMiss, get running() { return !!run; } },
    count: () => (current() || { berries: 0 }).berries
  };
})();
