/* Reading system: the skim clock, the explorer and the Try it batch. Needs ds/catalog.js, ds/ds.js, ds/screens.js.
   Reading({ id: { try: [[key, text, target]], got: 'what it showed', play(el, did) { return stop } } }) */
window.Reading = function (SCREENS) {
  const $ = id => document.getElementById(id), all = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:1000px)');
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const HAND = svg('M9 12V5.500a1.500 1.500 0 013 0V11l5.500 1.200a2 2 0 011.500 2.300l-.800 4.500H11l-4.500-5a1.500 1.500 0 012.500-2z'), OK = svg('M5 12.500l4.500 4.500L19 7.500'), AGAIN = svg('M5 12a7 7 0 107-7H7M10 2L7 5l3 3');
  const say = t => { $('live').textContent = t; };

  /* ---- 1. Skim ---- */
  const skim = $('skim-play'), scene = $('scene'), beats = all('.beats li'), toggle = $('toggle'), jump = $('jump'), note = $('note');
  let beat = 0, state = 'idle', away = true; // idle, play, pause, end
  function paint() {
    skim.classList.toggle('paused', state === 'pause' || (state === 'play' && (away || document.hidden)));
    toggle.textContent = { idle: 'Play', play: 'Pause', pause: 'Play', end: 'Replay' }[state];
    toggle.disabled = still.matches; note.hidden = !still.matches;
    jump.hidden = still.matches || state === 'end';
  }
  function show(n, run) {
    beat = n; scene.dataset.beat = n + 1;
    beats.forEach((li, i) => { li.toggleAttribute('data-on', i === n); const b = li.querySelector('button'); i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    skim.classList.remove('run'); if (run) { void skim.offsetWidth; skim.classList.add('run'); }
  }
  function play(n) { if (still.matches) { show(n); state = 'end'; } else { state = 'play'; show(n, true); } paint(); }
  const end = () => { show(beats.length - 1); state = 'end'; paint(); };
  skim.addEventListener('animationend', e => { if (e.animationName !== 'fill' || !e.target.matches('.beats i') || state !== 'play') return; if (beat < beats.length - 1) play(beat + 1); else { state = 'end'; paint(); } });
  beats.forEach((li, i) => li.querySelector('button').addEventListener('click', () => play(i)));
  toggle.addEventListener('click', () => { if (state === 'play') state = 'pause'; else if (state === 'pause') state = 'play'; else return play(0); paint(); });
  jump.addEventListener('click', () => { end(); toggle.focus(); });
  document.addEventListener('visibilitychange', paint);
  still.addEventListener('change', end);
  if (still.matches) end();
  else { show(0); paint(); new IntersectionObserver(([e]) => { away = !e.isIntersecting; if (!away && state === 'idle') play(0); else paint(); }, { threshold: .45 }).observe(scene); }

  /* ---- 2. Explore ---- */
  const index = $('index'), links = all('a', index), ids = links.map(a => a.hash.slice(5)), panel = $('panel'), screen = $('screen'), sheet = $('sheet'), tryBox = $('try');
  let at = -1, stop = null, n = 0, from = null;
  const link = id => links[ids.indexOf(id)], shown = () => links.filter(a => !a.parentNode.hidden);

  // Search looks at the name, the description, the group and extra words. The chips filter by the wait a screen is about.
  const words = links.map(a => [a.textContent, a.dataset.also || '', a.closest('section').querySelector('h3').textContent].join(' ').toLowerCase());
  const waits = $('waits'), q = $('q');
  all('input', waits).forEach(r => { if (r.value) r.parentNode.insertAdjacentHTML('beforeend', ` <span>${links.filter(a => a.dataset.wait.includes(r.value)).length}</span>`); });
  function sift() {
    const t = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), w = waits.querySelector(':checked').value;
    links.forEach((a, i) => { a.parentNode.hidden = !(t.every(x => words[i].includes(x)) && (!w || a.dataset.wait.split(' ').includes(w))); });
    all('section', index).forEach(s => { s.hidden = !s.querySelector('li:not([hidden])'); });
    const k = shown().length; index.classList.toggle('asked', !!(t.length || w));
    $('count').textContent = k === links.length ? `${k} screens` : k ? `${k} of ${links.length} screens` : 'No screen matches.'; $('clear').hidden = k > 0;
    step();
  }
  q.addEventListener('input', sift); waits.addEventListener('change', sift);
  $('clear').addEventListener('click', () => { q.value = ''; waits.querySelector('input').checked = true; sift(); q.focus(); });

  // Previous and next follow the order of the flow, inside what the search left.
  function step() {
    const v = shown(), i = v.indexOf(links[at]);
    $('where').textContent = i < 0 ? 'Outside this search' : `${i + 1} of ${v.length}`;
    $('prev').setAttribute('aria-disabled', i <= 0); $('next').setAttribute('aria-disabled', i < 0 ? !v.length : i === v.length - 1);
  }
  const move = d => { const v = shown(), i = v.indexOf(links[at]), to = i < 0 ? v[0] : v[i + d]; if (to) select(ids[links.indexOf(to)]); };
  $('prev').addEventListener('click', () => move(-1)); $('next').addEventListener('click', () => move(1));

  function select(id, quiet) {
    const a = link(id); if (!a) return; at = links.indexOf(a); from = null; $('return').hidden = true;
    links.forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    $('p-name').textContent = $('sheet-t').textContent = a.querySelector('b').textContent;
    $('p-lead').textContent = a.querySelector('small').textContent; $('why').href = a.dataset.why;
    mount(id); step(); $('hold').scrollTop = 0;
    panel.classList.remove('enter'); void panel.offsetWidth; panel.classList.add('enter');
    if (!quiet) { try { history.replaceState(history.state, '', '#see=' + id); } catch (e) {} say(`${$('p-name').textContent}, ${$('where').textContent}`); }
  }
  // Markup comes from the design system when the screen exists there, or from a <template id="s-…"> in the page.
  function mount(id) {
    if (stop) stop(); n++; const c = SCREENS[id], t = $('s-' + id);
    screen.className = 'screen' + (c.narrow ? ' narrow' : ''); screen.setAttribute('aria-label', $('p-name').textContent + ', live screen');
    screen.innerHTML = (t ? t.innerHTML : DS.S.find(s => s[0] === c.ds)[4]).replace(/\$([a-z])\b(?=["\s])/g, (m, k) => k + n).replace(/<!--[\s\S]*?-->/g, '');
    screen.querySelectorAll('[data-i]').forEach(e => { e.outerHTML = DS.I(e.dataset.i); });
    const other = c.play(screen, did), base = t ? null : DS.play(screen); stop = () => { if (base) base(); if (other) other(); };
    batch(c);
  }

  /* ---- 3. Try it ---- */
  let steps = [], done = new Set(), mark = null, got = '';
  function batch(c) { steps = c.try; got = c.got; done = new Set(); draw(); }
  function did(key) {
    const i = steps.findIndex(s => s[0] === key); if (i < 0 || done.has(key)) return;
    done.add(key); const next = steps.find(s => !done.has(s[0])); draw();
    say(next ? `Done. Next: ${next[1]}` : got);
  }
  function draw() {
    const now = steps.find(s => !done.has(s[0]));
    tryBox.innerHTML = `<b>${HAND}Try it</b><ol>${steps.map(s => done.has(s[0]) ? `<li class="did">${OK}${s[1]}<span class="ds-sr"> done</span></li>` : s === now ? `<li><button type="button" data-go>${s[1]}</button></li>` : `<li>${s[1]}</li>`).join('')}</ol><button type="button" class="again" data-again>${AGAIN}Reset</button>${now ? '' : `<p class="got">${got}</p>`}`;
    if (mark) mark.remove(); mark = null;
    if (now) { mark = Object.assign(document.createElement('span'), { className: 'mark', innerHTML: HAND + 'Try it' }); mark.setAttribute('aria-hidden', 'true'); screen.append(mark); place(); }
  }
  const target = () => { const now = steps.find(s => !done.has(s[0])); return now && screen.querySelector(now[2]); };
  // The hint sits on the top right edge of the element, over the gap, never over its text.
  function place() {
    if (!mark) return; const t = target(); if (!t || !t.getClientRects().length) { mark.hidden = true; return; } mark.hidden = false;
    const s = screen.getBoundingClientRect(), r = t.getBoundingClientRect(), k = s.width / screen.offsetWidth || 1;
    mark.style.left = Math.max(4, Math.min((r.right - s.left) / k - mark.offsetWidth - 6, screen.clientWidth - mark.offsetWidth - 4)) + 'px';
    mark.style.top = Math.max(2, (r.top - s.top) / k - mark.offsetHeight + 5) + 'px';
  }
  new ResizeObserver(place).observe(screen); screen.addEventListener('input', () => setTimeout(place)); screen.addEventListener('click', () => setTimeout(place));
  new MutationObserver(m => { if (m.some(x => x.target !== mark && ![...x.addedNodes, ...x.removedNodes].every(y => y.classList && y.classList.contains('mark')))) place(); }).observe(screen, { childList: true, subtree: true });
  screen.addEventListener('animationend', place);
  tryBox.addEventListener('click', e => {
    if (e.target.closest('[data-again]')) { mount(ids[at]); tryBox.querySelector('[data-go]').focus(); return say('Reset. ' + steps[0][1]); }
    if (!e.target.closest('[data-go]')) return; const t = target(); if (!t) return;
    const f = 'input,button,select,textarea,summary', el = t.matches(f) ? t : t.querySelector('input[type=radio]:checked') || all(f, t).find(x => x.getClientRects().length);
    (el || t).focus({ preventScroll: true }); t.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
  });
  // A screen from the design system can restart itself: the batch starts over with it.
  screen.addEventListener('click', e => { if (e.target.closest('[data-reset]')) setTimeout(() => batch(SCREENS[ids[at]])); });

  /* ---- one panel, two homes: beside the index, or in a sheet ---- */
  const nav = $('p-nav');
  function home() { if (wide.matches) { if (sheet.open) sheet.close(); $('stage').append(panel); panel.querySelector('.p-head').append(nav); if (at < 0) select(ids[0], true); } else { $('hold').append(panel); $('sheet-f').append(nav); } place(); }
  function open(id, origin) {
    select(id, !wide.matches); from = origin && !index.contains(origin) ? origin : null;
    if (wide.matches) {
      $('return').hidden = !from;
      if (from) { panel.scrollIntoView({ block: 'start' }); $('p-name').focus({ preventScroll: true }); }
      return;
    }
    sheet.showModal(); $('hold').scrollTop = 0; $('shut').focus({ preventScroll: true }); place();
    try { history.pushState({ sheet: true }, '', '#see=' + id); } catch (e) {}
  }
  // The phone's back gesture closes the sheet instead of leaving the page.
  let after = null; const leave = () => { if (after) { const h = after; after = null; location.hash = h; } };
  sheet.addEventListener('close', () => {
    if (!wide.matches && !after) (from || links[at]).focus({ preventScroll: true });
    if (history.state && history.state.sheet) history.back(); else leave();
  });
  addEventListener('popstate', () => { if (sheet.open && !(history.state && history.state.sheet)) sheet.close(); else setTimeout(leave); });
  $('shut').addEventListener('click', () => sheet.close());
  $('why').addEventListener('click', e => { if (sheet.open) { e.preventDefault(); after = e.currentTarget.hash; sheet.close(); } });
  $('return').addEventListener('click', e => { e.preventDefault(); const f = from; $('return').hidden = true; f.scrollIntoView({ block: 'center' }); f.focus({ preventScroll: true }); });

  // Any link to #see=… on the page opens that screen.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#see="]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); open(a.hash.slice(5), a);
    if (wide.matches && index.contains(a) && !e.detail) $('p-name').focus({ preventScroll: true });
  });
  index.addEventListener('keydown', e => {
    const v = shown(), i = v.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: v.length - 1 }[e.key];
    if (i < 0 || to === undefined || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); v[(to + v.length) % v.length].focus();
  });
  q.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && shown()[0]) { e.preventDefault(); shown()[0].focus(); } if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; sift(); } });
  wide.addEventListener('change', home);

  const m = location.hash.match(/^#see=([\w-]+)$/); try { history.replaceState(null, ''); } catch (e) {}
  panel.hidden = false; home(); sift(); if (m && link(m[1])) { $('explore').scrollIntoView(); open(m[1]); }

  // The bar says which depth is on screen.
  const tabs = all('#depths a'), parts = tabs.map(a => document.querySelector(a.hash)); let raf = 0;
  const spy = () => { raf = 0; let k = 0; parts.forEach((p, i) => { if (p.getBoundingClientRect().top <= innerHeight * .4) k = i; }); tabs.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', () => { raf = raf || requestAnimationFrame(spy); }, { passive: true }); spy();
};
