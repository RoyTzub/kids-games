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
    return delta;
  }

  function create(name, avatar) {
    const d = data();
    const p = upgrade({ id: newId(), name: String(name).trim().slice(0, 20) || 'שחקן', avatar: avatar || AVATARS[0], berries: 0 });
    // A guest's blueberries and history go to the first real player created.
    const guest = d.list.find(x => x.name === 'אורח' && x.avatar === '🙂');
    if (guest) {
      Object.assign(p, { base: guest.base, log: guest.log, skip: guest.skip, seq: guest.seq, berries: guest.berries });
      d.list = d.list.filter(x => x !== guest);
    }
    d.list.push(p); d.current = p.id; write(d); render(0);
    return p;
  }
  function select(id) { const d = data(); if (find(d, id)) { d.current = id; write(d); render(0); } }
  function remove(id) { const d = data(); d.list = d.list.filter(p => p.id !== id); if (d.current === id) d.current = d.list.length ? d.list[0].id : null; write(d); render(0); }
  function reset(id) { const d = data(); const p = find(d, id); if (p) { p.base = 0; p.log = []; p.berries = 0; write(d); render(0); } }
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
  function baseOf(id) { const p = find(data(), id); return p ? p.base : 0; }

  // ---------- showing the score ----------
  const css = document.createElement('style');
  css.textContent = `
    @keyframes berryGain { 30% { transform: scale(1.25); } }
    @keyframes berryLoss { 20% { transform: translateX(-6px); } 40% { transform: translateX(6px); } 60% { transform: translateX(-4px); } }
    .berry-gain { animation: berryGain .5s ease; }
    .berry-loss { animation: berryLoss .5s ease; background: #fee2e2 !important; color: #991b1b !important; }
    @media (prefers-reduced-motion: reduce) { .berry-gain, .berry-loss { animation: none; } }`;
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

  // Keep tabs in step, and refresh when coming back with the Back button.
  window.addEventListener('storage', e => { if (e.key === KEY) render(0); });
  window.addEventListener('pageshow', () => render(0));
  document.addEventListener('DOMContentLoaded', () => render(0));

  // Save once now, so players from before the history keep their blueberries as a starting amount.
  write(data());

  window.Berries = {
    add, current, ensure, create, select, remove, reset, list, render, AVATARS,
    history, isSkipped, setCounted, setLevelCounted, baseOf,
    count: () => (current() || { berries: 0 }).berries
  };
})();
