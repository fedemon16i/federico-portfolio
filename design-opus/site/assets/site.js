/* One script for every page: the bar on all of them, and on a case the summary, the explorer and the Try it batch.
   The case comes from CASES[slug] in cases.js. Nothing here knows about a particular case. */
(function () {
  const $ = (s, e = document) => e.querySelector(s), all = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:1000px)');
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = { hand: svg('M9 12V5.500a1.500 1.500 0 013 0V11l5.500 1.200a2 2 0 011.500 2.300l-.800 4.500H11l-4.500-5a1.500 1.500 0 012.500-2z'), ok: svg('M5 12.500l4.500 4.500L19 7.500'), again: svg('M5 12a7 7 0 107-7H7M10 2L7 5l3 3'), right: svg('M9 5l7 7-7 7'), left: svg('M15 5l-7 7 7 7'), close: svg('M6 6l12 12M18 6L6 18'), search: svg('M11 5a6 6 0 100 12 6 6 0 000-12zM20 20l-4.500-4.500') };

  /* ---- theme ---- */
  const theme = $('#theme'), root = document.documentElement;
  const paintTheme = () => theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} paintTheme(); });
  paintTheme();

  /* ---- menu: a button and a list, arrows inside, Escape closes ---- */
  const btn = $('#menu-btn'), list = $('#menu-list'), items = () => all('a', list).filter(a => a.getClientRects().length);
  const setMenu = (open, back) => { btn.setAttribute('aria-expanded', open); list.hidden = !open; if (!open && back) btn.focus(); };
  btn.addEventListener('click', () => { const open = list.hidden; setMenu(open); if (open) (items().find(a => a.hasAttribute('aria-current')) || items()[0]).focus(); });
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); setMenu(true); items()[0].focus(); } });
  list.addEventListener('keydown', e => {
    const v = items(), i = v.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: v.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); v[(to + v.length) % v.length].focus(); }
  });
  $('.menu').addEventListener('focusout', e => { if (e.relatedTarget && !$('.menu').contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); setMenu(false, true); } });
  document.addEventListener('pointerdown', e => { if (!list.hidden && !e.target.closest('.menu')) setMenu(false); });
  list.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  const slug = document.body.dataset.case, C = slug && window.CASES && CASES[slug]; if (!C) return;
  const say = t => { $('#live').textContent = t; };

  /* ---- markup of the case ---- */
  const screens = C.groups.flatMap(g => g[1]), byId = id => screens.find(s => s.id === id);
  $('#skim-play').innerHTML = `<div class="scene" id="scene" role="img" aria-label="Animated summary. The four steps under it say the same in words.">${C.beats.map((b, i) => `<div class="frame${i === C.beats.length - 1 ? ' end' : ''}">${b.frame}</div>`).join('')}</div>
    <ol class="beats" aria-label="The case in four steps">${C.beats.map(b => `<li style="--d:${b.d}s"><i></i><button type="button"><small>${b.k}</small><b>${b.t}</b></button>${b.see ? `<a class="see" href="#see=${b.see[0]}">${b.see[1]}${ICON.right}</a>` : ''}</li>`).join('')}</ol>
    <div class="ctl"><button type="button" class="ds-btn second" id="toggle">Replay</button><button type="button" class="ds-btn quiet" id="jump" hidden>Skip to the result</button><p id="note" hidden>Motion is off on this device, so this is the last frame.</p></div>`;
  $('#explore-body').innerHTML = `<div class="find" role="search" aria-label="Screens"><div class="ds-field ds-search"><label for="q">Find a screen</label><input id="q" type="search" placeholder="${C.hint}" autocomplete="off">${ICON.search}</div>
      <fieldset class="chips" id="tags"><legend>${C.filter[0]}</legend><label><input type="radio" name="tag" value="" checked>All</label>${Object.entries(C.filter[1]).map(([k, v]) => `<label><input type="radio" name="tag" value="${k}">${v} <span>${screens.filter(s => s.tags.split(' ').includes(k)).length}</span></label>`).join('')}</fieldset></div>
    <p class="count"><span id="count" role="status"></span> <button type="button" class="ds-btn quiet" id="clear" hidden>Show all screens</button></p>
    <div class="show"><nav class="index" id="index" aria-label="Screens of this case">${C.groups.map(([t, ss]) => `<section><h3>${t}</h3><ol>${ss.map(s => `<li><a href="#see=${s.id}"><b>${s.t}</b><small>${s.s}</small><span class="badge" aria-hidden="true">${ICON.hand}Try it</span></a></li>`).join('')}</ol></section>`).join('')}</nav>
    <div class="stage" id="stage"><section class="panel" id="panel" aria-labelledby="p-name">
      <div class="p-head"><h3 id="p-name" tabindex="-1"></h3><p id="p-lead"></p><div class="p-nav" id="p-nav"><button type="button" id="prev" aria-label="Previous screen">${ICON.left}<span>Previous</span></button><span id="where"></span><button type="button" id="next" aria-label="Next screen"><span>Next</span>${ICON.right}</button></div></div>
      <div class="try" id="try" role="group" aria-label="Try it"></div><div class="screen" id="screen" role="group"></div>
      <p class="p-foot"><a id="why" href="#read">Why it is like this</a><a id="return" href="#read" hidden>Back to where you were reading</a><span id="src"></span></p></section></div></div>`;
  document.body.insertAdjacentHTML('beforeend', `<dialog class="ds-dialog ds-sheet sheet" id="sheet" aria-labelledby="sheet-t"><header><span id="sheet-t"></span><button type="button" class="x" id="shut" aria-label="Close screen">${ICON.close}</button></header><div class="hold" id="hold" tabindex="-1"></div><footer id="sheet-f"></footer></dialog>`);

  /* ---- 1. Skim ---- */
  const skim = $('#skim-play'), scene = $('#scene'), frames = all('.frame', scene), beats = all('.beats li'), toggle = $('#toggle'), jump = $('#jump');
  let beat = 0, state = 'idle', away = true; // idle, play, pause, end
  function paint() {
    skim.classList.toggle('paused', state === 'pause' || (state === 'play' && (away || document.hidden)));
    toggle.textContent = { idle: 'Play', play: 'Pause', pause: 'Play', end: 'Replay' }[state];
    toggle.disabled = still.matches; $('#note').hidden = !still.matches; jump.hidden = still.matches || state === 'end';
  }
  function show(n, run) {
    beat = n; frames.forEach((f, i) => f.classList.toggle('on', i === n));
    beats.forEach((li, i) => { li.toggleAttribute('data-on', i === n); const b = $('button', li); i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    skim.classList.remove('run'); if (run) { void skim.offsetWidth; skim.classList.add('run'); }
  }
  const play = n => { if (still.matches) { show(n); state = 'end'; } else { state = 'play'; show(n, true); } paint(); };
  const end = () => { show(beats.length - 1); state = 'end'; paint(); };
  skim.addEventListener('animationend', e => { if (e.animationName !== 'fill' || state !== 'play') return; if (beat < beats.length - 1) play(beat + 1); else { state = 'end'; paint(); } });
  beats.forEach((li, i) => $('button', li).addEventListener('click', () => { away = false; play(i); }));
  toggle.addEventListener('click', () => { away = false; if (state === 'play') state = 'pause'; else if (state === 'pause') state = 'play'; else return play(0); paint(); });
  jump.addEventListener('click', () => { end(); toggle.focus(); });
  document.addEventListener('visibilitychange', paint); still.addEventListener('change', end);
  if (still.matches) end();
  else { show(0); paint(); new IntersectionObserver(([e]) => { away = !e.isIntersecting; if (!away && state === 'idle') play(0); else paint(); }, { threshold: .4 }).observe(scene); }

  /* ---- 2. Explore ---- */
  const index = $('#index'), links = all('a', index), panel = $('#panel'), screen = $('#screen'), sheet = $('#sheet'), tryBox = $('#try'), tags = $('#tags'), q = $('#q'), hold = $('#hold');
  let at = -1, stop = null, n = 0, from = null;
  const shown = () => links.filter(a => !a.parentNode.hidden);
  const words = C.groups.flatMap(([t, ss]) => ss.map(s => [s.t, s.s, s.also, t].join(' ').toLowerCase()));
  function sift() {
    const t = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), w = $(':checked', tags).value;
    links.forEach((a, i) => { a.parentNode.hidden = !(t.every(x => words[i].includes(x)) && (!w || screens[i].tags.split(' ').includes(w))); });
    all('section', index).forEach(s => { s.hidden = !$('li:not([hidden])', s); });
    const k = shown().length; index.classList.toggle('asked', !!(t.length || w));
    $('#count').textContent = k === links.length ? `${k} screens` : k ? `${k} of ${links.length} screens` : 'No screen matches.'; $('#clear').hidden = k === links.length; step();
  }
  q.addEventListener('input', sift); tags.addEventListener('change', sift);
  $('#clear').addEventListener('click', () => { q.value = ''; $('input', tags).checked = true; sift(); q.focus(); });

  // Previous and next follow the order of the work, inside what the search left.
  function step() {
    const v = shown(), i = v.indexOf(links[at]);
    $('#where').textContent = i < 0 ? 'Outside this search' : `${i + 1} of ${v.length}`;
    $('#prev').setAttribute('aria-disabled', i <= 0); $('#next').setAttribute('aria-disabled', i < 0 ? !v.length : i === v.length - 1);
  }
  const move = d => { const v = shown(), i = v.indexOf(links[at]), to = i < 0 ? v[0] : v[i + d]; if (to) select(screens[links.indexOf(to)].id); };
  $('#prev').addEventListener('click', () => move(-1)); $('#next').addEventListener('click', () => move(1));

  function select(id, quiet) {
    const s = byId(id); if (!s) return; at = screens.indexOf(s); from = null; $('#return').hidden = true;
    links.forEach((x, i) => i === at ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    $('#p-name').textContent = $('#sheet-t').textContent = s.t; $('#p-lead').textContent = s.s; $('#why').href = s.why;
    $('#src').textContent = s.flow ? 'Original design file.' : 'Recreated, with mock data.';
    panel.classList.toggle('tall', !!(s.flow || s.narrow)); panel.classList.toggle('wider', !!s.narrow);
    mount(s); step(); hold.scrollTop = 0; panel.classList.remove('enter'); void panel.offsetWidth; panel.classList.add('enter');
    if (!quiet) { try { history.replaceState(history.state, '', '#see=' + id); } catch (e) {} say(`${s.t}, ${$('#where').textContent}`); }
  }
  // Three sources: a screen of the design system, markup in cases.js, or a flow over the original screens.
  function mount(s) {
    if (stop) stop(); n++; screen.className = 'screen' + (s.flow ? ' shotbox' : s.narrow ? ' narrow' : ''); delete screen.dataset.role;
    screen.dataset.ds = C.ds; screen.setAttribute('aria-label', s.t + ', live screen');
    if (s.flow) { stop = flow(s); return batch(s); }
    screen.innerHTML = (s.html || DS.S.find(x => x[0] === s.ds)[4]).replace(/\$([a-z])\b(?=["\s])/g, (m, k) => k + n);
    all('[data-i]', screen).forEach(e => { e.outerHTML = DS.I(e.dataset.i); });
    batch(s); const other = s.play(screen, did), base = s.ds ? DS.play(screen) : null; stop = () => { if (base) base(); if (other) other(); };
  }
  // A flow: each frame is an original screen with the places that can be pressed. A hold lasts one second, with Space too.
  function flow(s) {
    let timer = 0;
    const draw = (i, focus) => {
      const f = s.flow[i];
      screen.innerHTML = `<div class="shot"><img src="../assets/img/${f.img}.webp" width="375" height="812" alt="${f.alt}">${(f.hot || []).map(([l, t, w, h, label, key, to, press], k) => `<button type="button" class="spot" data-k="${key}" data-n="${k}" style="--l:${l}%;--t:${t}%;--w:${w}%;--ht:${h}%" aria-label="${label}"></button>`).join('')}</div>`;
      all('.spot', screen).forEach(b => {
        const [, , , , , key, to, press] = f.hot[b.dataset.n], go = () => { did(key); draw(to, true); };
        if (!press) return void (b.onclick = go);
        const on = () => { b.classList.add('pressing'); clearTimeout(timer); timer = setTimeout(go, 1000); }, off = () => { b.classList.remove('pressing'); clearTimeout(timer); };
        b.onpointerdown = on; b.onpointerup = b.onpointerleave = b.onpointercancel = off; b.oncontextmenu = e => e.preventDefault();
        b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) on(); } }; b.onkeyup = off;
      });
      if (focus) { const b = $('.spot', screen); if (b) b.focus({ preventScroll: true }); else $('[data-again]', tryBox).focus({ preventScroll: true }); }
      place();
    };
    draw(0); return () => clearTimeout(timer);
  }

  /* ---- 3. Try it ---- */
  let steps = [], done = new Set(), mark = null, got = '';
  function batch(s) { steps = s.try; got = s.got; done = new Set(); drawTry(); }
  function did(key) {
    const i = steps.findIndex(s => s[0] === key); if (i < 0 || done.has(key)) return;
    done.add(key); const next = steps.find(s => !done.has(s[0])); drawTry(); say(next ? `Done. Next: ${next[1]}` : got);
  }
  function drawTry() {
    const now = steps.find(s => !done.has(s[0]));
    tryBox.innerHTML = `<b>${ICON.hand}Try it</b><ol>${steps.map(s => done.has(s[0]) ? `<li class="did">${ICON.ok}${s[1]}<span class="ds-sr"> done</span></li>` : s === now ? `<li><button type="button" data-go>${s[1]}</button></li>` : `<li>${s[1]}</li>`).join('')}</ol><button type="button" class="again" data-again>${ICON.again}Reset</button>${now ? '' : `<p class="got">${got}</p>`}`;
    if (mark) mark.remove(); mark = null; if (!now) return;
    mark = Object.assign(document.createElement('span'), { className: 'mark', innerHTML: ICON.hand + 'Try it' }); mark.setAttribute('aria-hidden', 'true'); place();
  }
  const target = () => { const now = steps.find(s => !done.has(s[0])); return now && $(now[2], screen); };
  // The hint sits on the top right edge of the element that comes next, never over its text.
  function place() {
    if (!mark) return; if (!mark.isConnected) screen.append(mark);
    const t = target(); if (!t || !t.getClientRects().length) { mark.hidden = true; return; } mark.hidden = false;
    const s = screen.getBoundingClientRect(), r = t.getBoundingClientRect(), k = s.width / screen.offsetWidth || 1;
    mark.style.left = Math.max(4, Math.min((r.right - s.left) / k - mark.offsetWidth - 6, screen.clientWidth - mark.offsetWidth - 4)) + 'px';
    mark.style.top = Math.max(2, (r.top - s.top) / k - mark.offsetHeight + 5) + 'px';
  }
  new ResizeObserver(place).observe(screen); ['input', 'click'].forEach(t => screen.addEventListener(t, () => setTimeout(place))); screen.addEventListener('animationend', place);
  new MutationObserver(m => { if (m.some(x => ![...x.addedNodes, ...x.removedNodes].every(y => y === mark || (y.classList && y.classList.contains('mark'))))) place(); }).observe(screen, { childList: true, subtree: true });
  tryBox.addEventListener('click', e => {
    if (e.target.closest('[data-again]')) { mount(screens[at]); $('[data-go]', tryBox).focus(); return say('Reset. ' + steps[0][1]); }
    if (!e.target.closest('[data-go]')) return; const t = target(); if (!t) return;
    const f = 'input,button,select,textarea,summary', el = t.matches(f) ? t : $('input[type=radio]:checked', t) || all(f, t).find(x => x.getClientRects().length);
    (el || t).focus({ preventScroll: true }); t.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
  });
  screen.addEventListener('click', e => { if (e.target.closest('[data-reset]')) setTimeout(() => batch(screens[at])); });

  /* ---- one panel, two homes: beside the index, or in a sheet ---- */
  const nav = $('#p-nav');
  function home() { if (wide.matches) { if (sheet.open) sheet.close(); $('#stage').append(panel); $('.p-head', panel).append(nav); if (at < 0) select(screens[0].id, true); } else { hold.append(panel); $('#sheet-f').append(nav); } place(); }
  function open(id, origin) {
    if (!byId(id)) return; select(id, !wide.matches); from = origin && !index.contains(origin) ? origin : null;
    if (wide.matches) { $('#return').hidden = !from; if (from) { panel.scrollIntoView({ block: 'start' }); $('#p-name').focus({ preventScroll: true }); } return; }
    if (sheet.open) return; sheet.showModal(); hold.scrollTop = 0; $('#shut').focus({ preventScroll: true }); place();
    try { history.pushState({ sheet: true }, '', '#see=' + id); } catch (e) {}
  }
  // The phone's back gesture closes the sheet instead of leaving the page.
  let after = null; const leave = () => { if (after) { const h = after; after = null; location.hash = h; } };
  sheet.addEventListener('close', () => { if (!wide.matches && !after && at >= 0) (from || links[at]).focus({ preventScroll: true }); if (history.state && history.state.sheet) history.back(); else leave(); });
  addEventListener('popstate', () => { if (sheet.open && !(history.state && history.state.sheet)) sheet.close(); else setTimeout(leave); });
  $('#shut').addEventListener('click', () => sheet.close());
  $('#why').addEventListener('click', e => { if (sheet.open) { e.preventDefault(); after = e.currentTarget.hash; sheet.close(); } });
  $('#return').addEventListener('click', e => { e.preventDefault(); const f = from; $('#return').hidden = true; f.scrollIntoView({ block: 'center' }); f.focus({ preventScroll: true }); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#see="]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); open(a.hash.slice(5), a); if (wide.matches && index.contains(a) && !e.detail) $('#p-name').focus({ preventScroll: true });
  });
  index.addEventListener('keydown', e => {
    const v = shown(), i = v.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: v.length - 1 }[e.key];
    if (i < 0 || to === undefined || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); v[(to + v.length) % v.length].focus();
  });
  q.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && shown()[0]) { e.preventDefault(); shown()[0].focus(); } if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; sift(); } });
  wide.addEventListener('change', home);
  const m = location.hash.match(/^#see=([\w-]+)$/); try { history.replaceState(null, ''); } catch (e) {}
  home(); sift(); if (m && byId(m[1])) { $('#explore').scrollIntoView(); open(m[1]); }

  /* ---- which depth is on screen ---- */
  const tabs = all('.depths a'), parts = tabs.map(a => $(a.hash)); let raf = 0;
  const spy = () => { raf = 0; let k = 0; parts.forEach((p, i) => { if (p.getBoundingClientRect().top <= innerHeight * .4) k = i; }); tabs.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', () => { raf = raf || requestAnimationFrame(spy); }, { passive: true }); spy();
})();
