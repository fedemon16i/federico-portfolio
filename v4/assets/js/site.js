/* The page: theme, dock, the five stories, their pieces and the live screens inside. Words come from content.js. */
(() => {
  const $ = (s, e = document) => e.querySelector(s), all = (s, e = document) => [...e.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)'), root = document.documentElement, say = t => { $('#live').textContent = t; };
  const make = (tag, cls, html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });

  /* ---- theme: the device decides until someone presses the button ---- */
  const theme = $('#theme'), night = matchMedia('(prefers-color-scheme:dark)'), dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;
  const paintTheme = () => { theme.innerHTML = ico(dark() ? 'sun' : 'moon'); theme.setAttribute('aria-label', dark() ? 'Use light theme' : 'Use dark theme'); };
  theme.addEventListener('click', () => { root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('v4-theme', root.dataset.theme); } catch (e) {} });
  new MutationObserver(paintTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] }); night.addEventListener('change', paintTheme); paintTheme();

  const go = id => { const s = $('#' + id); s.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); $('h2', s).focus({ preventScroll: true }); };

  /* ---- live screens. One player per open piece ---- */
  let n = 0;
  function player(host, key, ids, list) {
    const C = CASES[key], screens = ids.map(id => C.groups.flatMap(g => g[1]).find(s => s.id === id));
    host.innerHTML = `${list ? `<div class="shelf" role="group" aria-label="Screens">${C.groups.map(([t, ss]) => `<div><b>${t}</b>${ss.map(s => `<button type="button" data-id="${s.id}">${s.t}</button>`).join('')}</div>`).join('')}</div>` : ''}<div class="play-box"><p class="p-lead"></p><div class="try" role="group" aria-label="Try it"></div><div class="screen" role="group"></div><p class="src"></p></div>`;
    const screen = $('.screen', host), tryBox = $('.try', host); let at = 0, stop = null, steps = [], done = new Set(), mark = null, got = '';
    const target = () => { const now = steps.find(s => !done.has(s[0])); return now && $(now[2], screen); };
    function place() {
      if (!mark) return; if (!mark.isConnected) screen.append(mark);
      const t = target(); if (!t || !t.getClientRects().length) { mark.hidden = true; return; } mark.hidden = false;
      const s = screen.getBoundingClientRect(), r = t.getBoundingClientRect(), k = s.width / screen.offsetWidth || 1;
      mark.style.left = Math.max(4, Math.min((r.right - s.left) / k - mark.offsetWidth - 6, screen.clientWidth - mark.offsetWidth - 4)) + 'px'; mark.style.top = Math.max(2, (r.top - s.top) / k - mark.offsetHeight + 5) + 'px';
    }
    function drawTry() {
      const now = steps.find(s => !done.has(s[0]));
      tryBox.innerHTML = `<b>${ico('hand-tap')}Try it</b><ol>${steps.map(s => `<li class="${done.has(s[0]) ? 'did' : ''}">${done.has(s[0]) ? `${ico('check')}${s[1]}<span class="ds-sr"> done</span>` : s === now ? `<button type="button" data-go>${s[1]}</button>` : s[1]}</li>`).join('')}</ol><button type="button" class="again" data-again aria-label="Reset the screen">${ico('arrow-counter-clockwise')}</button>${now ? '' : `<p class="got">${got}</p>`}`;
      if (mark) mark.remove(); mark = null; if (now) { mark = make('span', 'mark', ico('hand-tap') + 'Try it'); mark.setAttribute('aria-hidden', 'true'); place(); }
    }
    const batch = s => { steps = s.try; got = s.got; done = new Set(); drawTry(); };
    function did(k) { if (done.has(k) || !steps.some(s => s[0] === k)) return; done.add(k); const next = steps.find(s => !done.has(s[0])); drawTry(); say(next ? `Done. Next: ${next[1]}` : got); }
    // Original screens with places to press. A hold takes one second, with the keyboard too.
    function flow(s) {
      let timer = 0;
      const draw = (i, focus) => {
        const f = s.flow[i];
        screen.innerHTML = `<div class="shot"><img src="assets/img/${f.img}.webp" width="375" height="812" alt="${f.alt}">${(f.hot || []).map(([l, t, w, h, label], k) => `<button type="button" class="spot" data-k="${f.hot[k][5]}" data-n="${k}" style="--l:${l}%;--t:${t}%;--w:${w}%;--ht:${h}%" aria-label="${label}"></button>`).join('')}</div>`;
        all('.spot', screen).forEach(b => {
          const [, , , , , k, to, press] = f.hot[b.dataset.n], next = () => { did(k); draw(to, true); }; if (!press) { b.onclick = next; return; }
          const on = () => { b.classList.add('pressing'); clearTimeout(timer); timer = setTimeout(next, 1000); }, off = () => { b.classList.remove('pressing'); clearTimeout(timer); };
          b.onpointerdown = on; b.onpointerup = b.onpointerleave = b.onpointercancel = off; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) on(); } }; b.onkeyup = off;
        });
        if (focus) ($('.spot', screen) || $('[data-again]', tryBox)).focus({ preventScroll: true }); place();
      };
      draw(0); return () => clearTimeout(timer);
    }
    function mount(i) {
      if (stop) stop(); n++; at = i; const s = screens[i]; screen.className = 'screen' + (s.flow ? ' shotbox' : s.narrow ? ' narrow' : ''); delete screen.dataset.role; screen.dataset.ds = C.ds; screen.setAttribute('aria-label', s.t + ', live screen');
      $('.p-lead', host).innerHTML = `<b>${s.t}.</b> ${s.s}`; $('.src', host).textContent = s.src || (s.flow ? 'Original design files.' : 'Recreated screen, with mock data.');
      all('[data-id]', host).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === s.id));
      if (s.flow) stop = flow(s);
      else { screen.innerHTML = (s.html || DS.S.find(x => x[0] === s.ds)[4]).replace(/\$([a-z])\b(?=["\s])/g, (m, k) => k + n); all('[data-i]', screen).forEach(e => { e.outerHTML = DS.I(e.dataset.i); }); const other = s.play(screen, did), base = s.ds ? DS.play(screen) : null; stop = () => { if (base) base(); if (other) other(); }; }
      batch(s);
    }
    const ro = new ResizeObserver(place); ro.observe(screen); ['input', 'click'].forEach(t => screen.addEventListener(t, () => setTimeout(place))); screen.addEventListener('animationend', place);
    const mo = new MutationObserver(m => { if (m.some(x => ![...x.addedNodes, ...x.removedNodes].every(y => y === mark || (y.classList && y.classList.contains('mark'))))) place(); }); mo.observe(screen, { childList: true, subtree: true });
    screen.addEventListener('click', e => { if (e.target.closest('[data-reset]')) setTimeout(() => batch(screens[at])); });
    tryBox.addEventListener('click', e => {
      if (e.target.closest('[data-again]')) { mount(at); $('[data-go]', tryBox).focus({ preventScroll: true }); return say('Reset. ' + steps[0][1]); }
      const t = e.target.closest('[data-go]') && target(); if (!t) return; const f = 'input,button,select,textarea,summary', el = t.matches(f) ? t : $('input[type=radio]:checked', t) || all(f, t).find(x => x.getClientRects().length);
      (el || t).focus({ preventScroll: true }); t.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
    });
    host.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) { mount(screens.findIndex(s => s.id === b.dataset.id)); if (host.clientWidth < 720) $('.play-box', host).scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' }); } });
    mount(0); return () => { if (stop) stop(); ro.disconnect(); mo.disconnect(); host.innerHTML = ''; };
  }

  /* ---- a story: stage, line of narration, five steps ---- */
  function story(sec, S) {
    const stage = $('.stage', sec), show = $('.show', sec), line = $('.line', sec), steps = all('.steps button', sec), toggle = $('.toggle', sec), last = S.beats.length - 1;
    let beat = -1, state = 'idle', away = true, set, run = () => {};
    if (S.id === 'blockchain') {
      stage.classList.add('world'); stage.innerHTML = `<div class="veil" aria-hidden="true"></div><div class="devices" aria-hidden="true"><div class="win"><i></i><i></i><i></i></div><img src="assets/img/bc-updated.webp" alt="" loading="lazy"></div><div class="tools"><button type="button" data-turn="0.35" aria-label="Turn the view left">${ico('arrow-counter-clockwise')}</button><button type="button" data-turn="-0.35" class="flip" aria-label="Turn the view right">${ico('arrow-counter-clockwise')}</button><button type="button" data-plant>${ico('map-pin')}Plant a place</button></div>`;
      stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', '3D scene: a map on a desk becomes a city, and a place on it opens into another world.');
      let W = null; const pics = ['bc-space', 'bc-map', 'bc-spot', 'bc-place', 'bc-updated'];
      const flat = () => { stage.classList.add('flat'); set = b => { stage.style.setProperty('--pic', `url("../img/${pics[b]}.webp")`); stage.dataset.beat = b; }; };
      const start = () => { try { W = WORLD && WORLD.world(stage, 'assets/img/'); } catch (e) { W = null; } if (!W) return flat(); set = (b, cut) => { stage.dataset.beat = b; W.beat(b, cut); }; run = v => W.play(v); };
      set = b => { stage.dataset.beat = b; }; // the 3D scene is built when the case comes near
      const near = new IntersectionObserver(e => { if (!e.some(x => x.isIntersecting)) return; near.disconnect(); start(); set(Math.max(0, beat), true); }, { rootMargin: '900px' }); near.observe(stage);
      const spots = [[2.4, -.4], [.1, 1.8], [3.7, 1.1], [-1, -1.6], [1.3, -2.8], [4.8, 2.3]]; let sp = 0;
      stage.addEventListener('click', e => { const t = e.target.closest('[data-turn]'), p = e.target.closest('[data-plant]'); if (!W) return; if (t) W.turn(+t.dataset.turn); if (p) { hold(); if (W.beatNow !== 2) { paint(2); setTimeout(() => W.plant(...spots[sp++ % 6]), still.matches ? 0 : 900); } else W.plant(...spots[sp++ % 6]); say('A new place is on the map.'); } });
      stage.addEventListener('planted', () => { hold(); say('A new place is on the map.'); }); stage.addEventListener('pointerdown', () => { if (state === 'play') hold(); });
    } else {
      stage.innerHTML = ART[S.id]; const ks = all('.k', stage), ms = all('.m', stage).map(e => [e, JSON.parse(e.dataset.pos)]);
      set = (b, cut) => { stage.classList.toggle('cut', !!cut); ks.forEach(e => e.classList.toggle('on', b >= +e.dataset.in && b <= +e.dataset.out)); ms.forEach(([e, p]) => { e.style.transform = p[Math.max(...Object.keys(p).filter(x => x <= b))] || ''; }); };
    }
    const status = () => { const go = state === 'play' && !away && !document.hidden; show.classList.toggle('running', go); stage.classList.toggle('playing', !still.matches && !away); run(!away); toggle.innerHTML = ico({ idle: 'play', play: 'pause', pause: 'play', end: 'arrow-counter-clockwise' }[state]) + `<span>${{ idle: 'Play', play: 'Pause', pause: 'Play', end: 'Replay' }[state]}</span>`; };
    function paint(b, cut) { beat = b; set(b, cut); line.textContent = S.beats[b]; line.classList.remove('in'); void line.offsetWidth; line.classList.add('in'); steps.forEach((x, i) => { i === b ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); x.classList.toggle('past', i < b); }); }
    const play = b => { state = still.matches ? 'end' : 'play'; paint(b); status(); }, hold = () => { state = beat === last ? 'end' : 'pause'; status(); };
    show.addEventListener('animationend', e => { if (e.animationName !== 'fill' || state !== 'play') return; if (beat < last) play(beat + 1); else { state = 'end'; status(); } });
    steps.forEach((b, i) => { b.addEventListener('click', () => { paint(i); hold(); }); });
    toggle.addEventListener('click', () => { if (state === 'play') hold(); else if (state === 'pause') { state = 'play'; status(); } else play(0); });
    document.addEventListener('visibilitychange', status);
    const sync = () => { toggle.hidden = still.matches; if (still.matches) { if (state === 'play') state = 'end'; } status(); }; still.addEventListener('change', sync);
    paint(0, true); requestAnimationFrame(() => stage.classList.remove('cut')); sync();
    new IntersectionObserver(([e]) => { away = e.intersectionRatio < .35; if (!away && state === 'idle' && !still.matches) play(0); else status(); }, { threshold: [0, .35, .5] }).observe(stage);
  }

  /* ---- build the five cases ---- */
  const cases = $('#cases'), dock = $('#dock ul');
  STORY.forEach(S => {
    const C = CASES[S.key], every = C.groups.flatMap(g => g[1]).map(s => s.id), P = [...S.pieces, { icon: 'browsers', t: 'All the screens', s: `${every.length} to try`, all: true }];
    const sec = make('section', 'case', `<div class="wrap"><div class="tell"><p class="name">${ico(S.icon)}${S.name}</p><h2 id="${S.id}-t" tabindex="-1">${S.title}</h2><dl>${S.rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      <div class="show"><div class="stage"></div><p class="line"></p><ol class="steps" aria-label="The story in ${S.beats.length} steps">${S.beats.map(b => `<li><button type="button" aria-label="${b.replace(/"/g, '&quot;')}"><i></i><span aria-hidden="true">${b}</span></button></li>`).join('')}</ol><button type="button" class="toggle"></button></div>
      <p class="plate${/\d/.test(S.plate[0]) ? '' : ' word'}"><b>${S.plate[0]}</b><span>${S.plate[1]}</span></p><p class="facts">${S.facts}</p>
      <div class="pieces">${P.map((p, i) => `<button type="button" class="piece" id="${S.id}-b${i}" aria-expanded="false" aria-controls="${S.id}-p${i}">${ico(p.icon)}<b>${p.t}</b><small>${p.s}</small>${ico('plus')}</button><div class="panel" id="${S.id}-p${i}" role="region" aria-labelledby="${S.id}-b${i}" hidden><div class="inner"></div></div>`).join('')}</div></div>`);
    sec.id = S.id; sec.setAttribute('aria-labelledby', S.id + '-t'); cases.append(sec); story(sec, S);
    dock.append(make('li', '', `<a href="#${S.id}" class="k-${S.id}" aria-label="${S.name}">${ico(S.icon)}<span aria-hidden="true">${S.name}</span></a>`));
    let off = null, cur = -1; const btn = all('.piece', sec), pan = all('.panel', sec);
    const shut = () => { if (cur < 0) return; if (off) off(); off = null; btn[cur].setAttribute('aria-expanded', 'false'); pan[cur].hidden = true; $('.inner', pan[cur]).innerHTML = ''; cur = -1; };
    btn.forEach((b, i) => {
      let t = 0; b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); b.classList.add('hot'); } }); b.addEventListener('pointerleave', () => { t = setTimeout(() => b.classList.remove('hot'), 70); });
      b.addEventListener('click', () => {
        const same = i === cur, y = b.getBoundingClientRect().top; shut(); if (same) return; cur = i; const p = P[i], box = $('.inner', pan[i]); b.setAttribute('aria-expanded', 'true'); pan[i].hidden = false;
        box.className = 'inner' + (p.all ? ' whole' : ''); box.innerHTML = p.all ? '<div class="slot"></div>' : `<div class="say"><h3>${p.h}</h3>${p.p.map(x => `<p>${x}</p>`).join('')}${p.pics ? `<div class="pics">${p.pics.map(([f, a]) => `<img src="assets/img/${f}.webp" alt="${a}" width="470" height="966" loading="lazy">`).join('')}</div>` : ''}</div><div class="slot"></div>`;
        off = player($('.slot', box), S.key, p.all ? every : [p.see], p.all); const d = b.getBoundingClientRect().top - y; if (Math.abs(d) > 2) scrollBy({ top: d, behavior: 'instant' });
      });
    });
  });

  /* ---- dock: where you are ---- */
  const links = all('a', dock), secs = STORY.map(s => $('#' + s.id)), bar = $('#dock'), seen = new Map();
  const spy = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target.id, e.isIntersecting)); const now = (secs.find(x => seen.get(x.id)) || {}).id; links.forEach(l => l.hash === '#' + now ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); }, { rootMargin: '-45% 0px -50%' }); secs.forEach(s => spy.observe(s));
  new IntersectionObserver(([e]) => bar.classList.toggle('up', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('#picks'));
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && STORY.some(s => '#' + s.id === a.hash)) { e.preventDefault(); try { history.replaceState(null, '', a.hash); } catch (x) {} go(a.hash.slice(1)); } });

  /* ---- opening board ---- */
  const host = $('#board'); let B = null; try { B = window.WORLD && WORLD.board(host, go); } catch (e) {} if (B) host.classList.add('live');
  all('#picks a').forEach(a => { const id = a.hash.slice(1); ['pointerenter', 'focus'].forEach(t => a.addEventListener(t, () => B && B.hover(id))); ['pointerleave', 'blur'].forEach(t => a.addEventListener(t, () => setTimeout(() => B && B.hover(null), 70))); });

  $('#me').innerHTML = ART.wrap('Illustration. Federico works at a laptop with a small robot next to him.', ART.agents);
  const cp = $('#copy'); cp.innerHTML = ico('copy') + '<span>Copy</span>'; cp.addEventListener('click', () => { const done = t => { $('span', cp).textContent = t; say(t); setTimeout(() => { $('span', cp).textContent = 'Copy'; }, 2000); }, sel = () => { const r = document.createRange(); r.selectNodeContents($('#mail')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Selected'); }; try { navigator.clipboard.writeText($('#mail').textContent).then(() => done('Copied'), sel); } catch (e) { sel(); } });
  if (location.hash.length > 1) { const s = secs.find(x => '#' + x.id === location.hash); if (s) requestAnimationFrame(() => s.scrollIntoView()); }
})();
