// =====================================================================
//  Berries – the shared score (blueberries 🫐) and players for all games.
//  Every game loads this file and calls:
//    Berries.add(1)    – a correct answer
//    Berries.add(-1)   – the first mistake in a question (never below 0)
//  Any element with the attribute data-berries shows the current player
//  and their blueberries, and updates by itself.
//  Players are saved on this device only (localStorage).
// =====================================================================
(function () {
  const KEY = 'berry_profiles';
  const OLD_KEY = 'kids_games_stars'; // the old shared stars, moved into the first player
  const AVATARS = ['🦊', '🐼', '🐰', '🦁', '🐱', '🐶', '🦄', '🐸', '🐻', '🐵', '🐧', '🐢'];

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function read() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.list)) return d;
    } catch (e) {}
    return null;
  }
  function write(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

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
      write(d);
    }
    if (!d.list.some(p => p.id === d.current)) d.current = d.list.length ? d.list[0].id : null;
    return d;
  }

  function current() { const d = data(); return d.list.find(p => p.id === d.current) || null; }

  // Make sure someone is playing: if nobody signed in yet, play as a guest.
  function ensure() {
    const d = data();
    let p = d.list.find(x => x.id === d.current);
    if (!p) {
      p = { id: newId(), name: 'אורח', avatar: '🙂', berries: 0 };
      d.list.push(p); d.current = p.id; write(d);
    }
    return p;
  }

  function add(n) {
    ensure();
    const d = data();
    const p = d.list.find(x => x.id === d.current);
    const before = p.berries;
    p.berries = Math.max(0, before + n);
    write(d);
    const delta = p.berries - before;
    render(delta);
    return delta;
  }

  function create(name, avatar) {
    const d = data();
    const p = { id: newId(), name: String(name).trim().slice(0, 20) || 'שחקן', avatar: avatar || AVATARS[0], berries: 0 };
    // A guest's berries go to the first real player created.
    const guest = d.list.find(x => x.name === 'אורח' && x.avatar === '🙂');
    if (guest) { p.berries = guest.berries; d.list = d.list.filter(x => x !== guest); }
    d.list.push(p); d.current = p.id; write(d); render(0);
    return p;
  }
  function select(id) { const d = data(); if (d.list.some(p => p.id === id)) { d.current = id; write(d); render(0); } }
  function remove(id) { const d = data(); d.list = d.list.filter(p => p.id !== id); if (d.current === id) d.current = d.list.length ? d.list[0].id : null; write(d); render(0); }
  function reset(id) { const d = data(); const p = d.list.find(x => x.id === id); if (p) { p.berries = 0; write(d); render(0); } }
  function list() { return data().list.slice(); }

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

  window.Berries = { add, current, ensure, create, select, remove, reset, list, render, AVATARS, count: () => (current() || { berries: 0 }).berries };
})();
