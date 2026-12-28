/* The page: routes, home, case views. Every view reads the same six apps and the content file. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), top = $('#top'), bar = $('#tabbar'), dlg = $('#dlg'), root = document.documentElement;
const VIEWS = [['', 'Story', 'path'], ['features', 'Features', 'play-circle'], ['screens', 'Screens', 'squares-four'], ['flow', 'Flow', 'tree-structure'], ['system', 'System', 'palette']];
const PAGES = [['home', 'Projects', 'squares-four'], ['work', 'How I work', 'repeat'], ['about', 'About', 'user']];
let live = [], onKey = null, small = matchMedia('(max-width:900px)');
const keep = x => (live.push(x), x), wipe = () => { live.forEach(x => x.stop ? x.stop() : x()); live = []; onKey = null; };
const an = (i, c = '') => `class="an ${c}" style="--i:${i}"`;
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;

/* The 3D engine arrives only when a Blockchain screen is really used. */
let world = null;
const need3D = id => { if (id !== 'blockchain' || window.WORLD) return Promise.resolve(false); return world ||= new Promise(r => { const s = document.createElement('script'); s.src = 'js/three.min.js'; s.onload = () => { try { window.WORLD = window.makeWorld(); } catch (e) { window.WORLD = null; } r(!!window.WORLD); }; s.onerror = () => r(false); document.head.append(s); }); };

/* ---------- schematics ---------- */
const bd = i => `<i class="bd">${I(i)}</i>`;
const ART = {
  flow: a => `<div class="flow">${a.map(([t, i, s], n) => `<div ${an(n, 'k')}>${bd(i)}<b>${t}</b><small>${s}</small></div>`).join('')}</div>`,
  path: a => `<div class="flow path">${a.map(([t, i, s], n) => `<div ${an(n, 'k')}>${bd(i)}<b>${t}</b><small>${s}</small></div>`).join('')}</div>`,
  list: (a, note) => `<div class="lst">${a.map(([i, t, s], n) => `<div ${an(n, 'k li')}>${bd(i)}<span><b>${t}</b><small>${s}</small></span></div>`).join('')}</div>${note ? `<p class="lab">${note}</p>` : ''}`,
  notes: (a, note) => `<p class="lab">${note}</p><div class="lst two2">${a.map(([i, t, s], n) => `<div ${an(n, 'k li')}>${bd(i)}<span><b>${t}</b><small>${s}</small></span></div>`).join('')}</div>`,
  quotes: (q, a) => `<div class="qs">${q.map((t, n) => `<blockquote ${an(n)}>${t}</blockquote>`).join('')}</div><div class="g3s">${a.map(([i, t, s], n) => `<div ${an(n + 2, 'k')}>${I(i)}<b style="margin-top:8px">${t}</b><small>${s}</small></div>`).join('')}</div>`,
  hypo: a => `<div class="hyps">${a.map(([x, y, z], n) => `<div ${an(n * 1.6, 'hyp')}><div class="k">${x}</div><i></i><div class="k"><b>${y}</b></div><i></i><div class="k"><small>We check</small>${z}</div></div>`).join('')}</div>`,
  versus: (l, r) => `<div class="vs">${[l, r].map(([t, a], c) => `<div class="k"><h3>${t}</h3><ul style="display:grid;gap:12px">${a.map(([i, x], n) => `<li ${an(n + c * 3)}>${I(i)}<span>${x}</span></li>`).join('')}</ul></div>`).join('')}</div>`,
  drop: (l, note) => `<div class="k dr"><div><b>${l[0]}</b><u ${an(0).replace('--i:0', '--w:100%;--i:0')}></u></div><div><b>${l[1]}</b><u ${an(4).replace('--i:4', '--w:' + (/Time/.test(l[0]) ? 50 : 38) + '%;--i:4')}></u></div></div><p class="nt">${note}</p>`,
  grid: (n, note) => `<div class="sq" style="--st:.026s" role="img" aria-label="${n} squares">${Array.from({ length: n }, (_, i) => `<i ${an(i)}></i>`).join('')}</div><p class="nt">${note}</p>`,
  events: (a, note) => `<div class="ev">${a.map((t, n) => `<span ${an(n)}>${t}</span>`).join('')}</div><p class="nt">${note}</p>`,
  loop: a => `<div class="lp"><svg class="o" viewBox="0 0 520 440" preserveAspectRatio="none" aria-hidden="true"><ellipse class="an" cx="260" cy="220" rx="172" ry="158" fill="none" stroke="var(--ink)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><i class="tk" aria-hidden="true"></i>${a.map((t, n) => { const g = -90 + n * 90; return `<div ${an(n * 2, 'k').replace('--i', `left:${50 + 33 * Math.cos(g * Math.PI / 180)}%;top:${50 + 36 * Math.sin(g * Math.PI / 180)}%;--i`)}><b>${t}</b></div>`; }).join('')}</div>`,
  hub: a => { const P = a.map((_, n) => { const g = (-90 + n * 60) * Math.PI / 180; return [50 + 36 * Math.cos(g), 50 + 41 * Math.sin(g)]; }); return `<div class="hub"><svg class="o" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${P.map(([x, y]) => `<path class="an" d="M${x} ${y}L50 50" stroke="var(--ink)" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join('')}</svg><i class="bd" style="left:50%;top:50%">${I('chat-circle-dots')}</i>${a.map(([t, i], n) => `<div ${an(n, 'k').replace('--i', `left:${P[n][0]}%;top:${P[n][1]}%;--i`)}>${I(i)}<b>${t}</b></div>`).join('')}</div>`; },
  screens: (a, st, id) => `<div class="shots" data-shots='${JSON.stringify(st)}'><div class="hst"></div><div class="chips">${a.map((s, n) => `<button type="button" class="chip ${n ? '' : 'on'}" data-shot="${s}">${APPS[id].screens[s].t}</button>`).join('')}</div></div>`,
  tools: (a, i) => `<div class="k" style="padding:clamp(18px,3vw,34px);display:grid;gap:18px;justify-items:start">${bd(i)}<div class="ev">${a.map((t, n) => `<span ${an(n)}>${t}</span>`).join('')}</div></div>`,
  meet: () => ART.versus(['The data', [['funnel', 'Where people stop'], ['monitor-play', 'What they do there'], ['chart-bar', 'How often it happens']]], ['The people', [['chats', 'What they say'], ['eye', 'What they really do'], ['question', 'What they do not understand']]]) + `<div ${an(7, 'k li')}>${bd('check')}<span><b>If both point to the same place, I decide.</b><small>When time is short, I use a mix: a few people, plus the data we already have.</small></span></div>`,
  git: a => `<svg class="git an" viewBox="0 0 640 220" role="img" aria-label="A branch leaves production, gets approved and returns"><g fill="none" stroke-width="4" stroke-linecap="round"><path class="drw" pathLength="1" d="M20 170H620" stroke="var(--mut)"/><path class="drw" pathLength="1" d="M90 170C150 170 140 70 200 70H420C480 70 470 170 530 170" stroke="var(--ink)"/></g><g fill="var(--ink)"><circle cx="90" cy="170" r="10"/><circle cx="220" cy="70" r="10"/><circle cx="310" cy="70" r="10"/><circle cx="400" cy="70" r="10"/><circle cx="530" cy="170" r="10"/></g><text x="190" y="42">My branch</text><text x="352" y="42">Approval</text><text x="20" y="206">Main</text><text x="500" y="206">Merged</text></svg>` + `<div class="ev">${a.map((t, n) => `<span ${an(n + 2)}>${t}</span>`).join('')}</div>`
};

/* ---------- a story: swipe, play, next ---------- */
function story(items, label) {
  main.innerHTML = `<section class="case" aria-label="${label}"><div class="track">${items.map((x, i) => `<button type="button" data-i="${i}" aria-label="${x.k}">${x.ic ? I(x.ic) : ""}${x.k}</button>`).join('')}</div><div class="snap" tabindex="0" role="group" aria-label="Stages, swipe to change">${items.map((x, i) => `<article class="panel" aria-label="${x.k}"><div class="tx"><span class="chip on mo" style="min-height:32px;font-size:13.5px">${i + 1}. ${x.k}</span><h2>${x.h}</h2><p>${x.p}</p>${x.meta || ''}${x.more ? `<button type="button" class="btn" data-more="${i}">${I('info')}${x.more[0]}</button>` : ''}</div><div class="art">${x.html}</div></article>`).join('')}</div><div class="ctl"><button type="button" class="ib" data-p aria-label="Previous">${I('arrow-left')}</button><button type="button" class="btn pr" data-play></button><button type="button" class="ib" data-n aria-label="Next">${I('arrow-right')}</button></div></section>`;
  const snap = $('.snap'), P = $$('.panel'), T = $$('.track button'), pl = $('[data-play]'); let i = -1, t = 0, playing = false;
  const label2 = () => pl.innerHTML = I(playing ? 'pause' : 'play') + (playing ? 'Pause' : i ? 'Continue' : 'Play the story');
  const mark = n => { if (n === i) return; i = n; P.forEach((p, k) => { p.classList.toggle('on', k === n); p.inert = k !== n; }); T.forEach((b, k) => { b.classList.toggle('was', k < n); k === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); $('[data-p]').disabled = !n; $('[data-n]').disabled = n === P.length - 1; shots(P[n]); label2(); if (playing) arm(); };
  const go = n => { n = Math.max(0, Math.min(P.length - 1, n)); snap.scrollTo({ left: n * snap.clientWidth, behavior: still.matches ? 'auto' : 'smooth' }); if (still.matches) mark(n); };
  const arm = () => { clearTimeout(t); t = setTimeout(() => { if (i < P.length - 1) go(i + 1); else { playing = false; label2(); } }, 6500); };
  const stop = () => { playing = false; clearTimeout(t); label2(); };
  snap.addEventListener('scroll', () => mark(Math.round(snap.scrollLeft / snap.clientWidth)), { passive: true });
  snap.addEventListener('pointerdown', () => playing && stop());
  const ro = new ResizeObserver(() => snap.scrollTo({ left: Math.max(0, i) * snap.clientWidth, behavior: 'instant' })); ro.observe(snap);
  $('.case').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.i) { stop(); go(+d.i); } if ('p' in d) { stop(); go(i - 1); } if ('n' in d) { stop(); go(i + 1); } if ('play' in d) { playing ? stop() : (playing = true, i === P.length - 1 ? go(0) : go(i + 1), arm(), label2()); } if (d.more) more(items[d.more].more); });
  onKey = k => { if (k === 'ArrowRight') { stop(); go(i + 1); return true; } if (k === 'ArrowLeft') { stop(); go(i - 1); return true; } };
  keep(() => { clearTimeout(t); ro.disconnect(); }); mark(0);
}
function shots(p) {
  const w = $('[data-shots]', p); if (!w || w.done) return; w.done = 1; const id = w.dataset.id || cur.id, st = JSON.parse(w.dataset.shots), B = $$('[data-shot]', w);
  const show = s => { const m = w.m; const n = { ...APPS[id].screens[s].st, ...st, screen: s }; m ? m.set(n) : w.m = keep(Engine.mount($('.hst', w), id, { state: n })); B.forEach(b => b.classList.toggle('on', b.dataset.shot === s)); };
  w.addEventListener('click', e => { const b = e.target.closest('[data-shot]'); if (b) show(b.dataset.shot); }); show(B[0].dataset.shot);
}
const more = ([t, a]) => { dlg.innerHTML = `<button type="button" class="ib" aria-label="Close" data-x>${I('x')}</button><h2 id="dlgt">${t}</h2><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`; dlg.showModal(); };
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });

/* ---------- features ---------- */
function features(c) {
  const F = APPS[c.id].feats; let sc = null, f = 0, try_ = null;
  main.innerHTML = `<section class="case" aria-label="${c.name}, features"><div class="ft"><div class="fl">${F.map((x, i) => `<button type="button" data-f="${i}"><b>${x.t}</b><ul class="does">${x.does.map(d => `<li>${I('check')}<span>${d}</span></li>`).join('')}</ul></button>`).join('')}</div><div class="pl"><div class="hst"></div><p class="say" aria-live="polite"></p><div class="seg"></div><div class="ctl"><button type="button" class="ib mo" data-d aria-label="What it does">${I('info')}</button><button type="button" class="ib" data-p aria-label="Previous step">${I('arrow-left')}</button><button type="button" class="btn pr" data-play></button><button type="button" class="ib" data-n aria-label="Next step">${I('arrow-right')}</button><button type="button" class="ib" data-t aria-label="Try it yourself">${I('hand-tap')}</button></div></div></div></section>`;
  const host = $('.hst'), say = $('.say'), seg = $('.seg'), pl = $('[data-play]');
  const paint = (i, x, on, end) => { say.textContent = x.say; $$('i', seg).forEach((s, k) => s.className = k < i ? 'was' : k === i ? 'now' : ''); pl.innerHTML = I(on ? 'pause' : 'play') + (on ? 'Pause' : end ? 'Replay' : 'Play'); };
  function open(n) {
    f = n; try_?.stop(); try_ = null; sc?.stop(); $$('[data-f]').forEach((b, k) => { b.classList.toggle('on', k === n); b.setAttribute('aria-pressed', k === n); });
    const b = $(`[data-f="${n}"]`); if (small.matches) b.parentNode.scrollTo({ left: b.offsetLeft - 40, behavior: still.matches ? 'auto' : 'smooth' });
    seg.innerHTML = F[n].show.map(() => '<i></i>').join('');
    sc = Engine.showcase(host, c.id, F[n].show, { onStep: paint }); paint(0, F[n].show[0], false); if (!still.matches) sc.play();
  }
  $('.case').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; const d = b.dataset;
    if (d.f) return open(+d.f); if ('d' in d) return more([F[f].t, F[f].does]);
    if ('t' in d) { const s = sc.m.state; sc.stop(); try_ = Engine.mount(host, c.id, { live: true, state: s }); host.classList.add('live'); say.textContent = 'Your turn. Tap anything on the screen.'; seg.innerHTML = ''; pl.innerHTML = I('play') + 'Watch'; return; }
    if (try_) { host.classList.remove('live'); return open(f); }
    if ('play' in d) sc.playing ? sc.pause() : sc.play(); if ('p' in d) sc.to(sc.i - 1); if ('n' in d) sc.to(sc.i + 1);
  });
  keep(() => { sc?.stop(); try_?.stop(); }); open(0);
  need3D(c.id).then(ok => { if (ok && host.isConnected) open(f); });
}

/* ---------- every screen ---------- */
const groups = app => { const G = new Map(); for (const [id, s] of Object.entries(app.screens)) { G.has(s.g) || G.set(s.g, []); G.get(s.g).push(id); } return G; };
let jump = null;
function screens(c) {
  const app = APPS[c.id], G = groups(app), ids = [...G.values()].flat(), first = jump || app.start.screen; jump = null;
  const list = on => [...G].map(([g, a]) => `<div><h3>${g}</h3>${a.map(s => `<button type="button" data-s="${s}" class="${s === on ? 'on' : ''}">${app.screens[s].t}</button>`).join('')}</div>`).join('');
  main.innerHTML = `<section class="case" aria-label="${c.name}, all screens"><div class="sx"><div class="ix"></div><div class="pl"><div class="hst live"></div><div class="bar2"><button type="button" class="ib" data-p aria-label="Previous screen">${I('arrow-left')}</button><button type="button" class="btn mo" data-l></button><span class="dk" data-c></span><button type="button" class="ib" data-n aria-label="Next screen">${I('arrow-right')}</button></div></div></div></section>`;
  const st = s => ({ ...app.screens[s].st, screen: s }); let at = first;
  const paint = s => { at = s.screen; $('.ix').innerHTML = list(at); const n = `${ids.indexOf(at) + 1} of ${ids.length}`; $('[data-c]').textContent = `${app.screens[at].t}, ${n}`; $('[data-l]').innerHTML = `${I('list')}${app.screens[at].t}`; $('.ix .on')?.scrollIntoView({ block: 'nearest' }); };
  let m = keep(Engine.mount($('.hst'), c.id, { live: true, state: st(first), onChange: s => paint(s) }));
  const step = k => m.set(st(ids[(ids.indexOf(at) + k + ids.length) % ids.length]), k < 0);
  $('.case').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; if (b.dataset.s) m.set(st(b.dataset.s)); if ('p' in b.dataset) step(-1); if ('n' in b.dataset) step(1); if ('l' in b.dataset) { dlg.innerHTML = `<button type="button" class="ib" aria-label="Close" data-x>${I('x')}</button><h2 id="dlgt">${ids.length} screens</h2><div class="ix" style="display:grid;max-height:62dvh">${list(at)}</div>`; dlg.showModal(); dlg.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { m.set(st(b.dataset.s)); dlg.close(); } }; } });
  need3D(c.id).then(ok => { if (ok && $('.hst')?.isConnected && m.host.isConnected) m.set(m.state); });
}

/* ---------- the flow, read from the prototype itself ---------- */
function links(app) {
  const E = {}; for (const [id, s] of Object.entries(app.screens)) {
    const set = new Set(), scan = t => { for (const m of t.matchAll(/\bgo ([a-z0-9]+)/g)) if (app.screens[m[1]] && m[1] !== id) set.add(m[1]); };
    scan(s.v.toString()); s.auto && scan(s.auto[1]);
    const d = document.createElement('div'); d.innerHTML = s.v({ ...app.start, ...s.st, screen: id }); $$('[data-a]', d).forEach(b => b.closest('nav,.sidebar,.dock,.tabs') || b.classList.contains('back') || scan(b.dataset.a));
    $$('.back', d).forEach(b => { const x = b.dataset.a.slice(3); set.delete(x); }); E[id] = [...set];
  } return E;
}
function flow(c) {
  const app = APPS[c.id], G = groups(app), E = links(app); let on = app.start.screen, m = null;
  main.innerHTML = `<section class="case" aria-label="${c.name}, full flow"><div class="fw"><div class="lanes"><div class="in"><svg class="e" aria-hidden="true"></svg>${[...G].map(([g, a]) => `<div class="lane"><h3>${g}</h3>${a.map(s => `<button type="button" class="nd" data-s="${s}">${app.screens[s].t}</button>`).join('')}</div>`).join('')}</div></div><aside class="dt"><h2 aria-live="polite"></h2><div class="hst"></div><dl></dl><button type="button" class="btn pr" data-o>${I('hand-tap')}Open this screen</button></aside></div></section>`;
  const box = $('.lanes .in'), svg = $('svg.e');
  const wire = () => { const r = e => ({ x: e.offsetLeft + e.offsetParent.offsetLeft * (e.offsetParent !== box), y: e.offsetTop + e.offsetParent.offsetTop * (e.offsetParent !== box), w: e.offsetWidth, h: e.offsetHeight }); let cold = '', hot = ''; const many = small.matches && Object.keys(E).reduce((n, a) => n + E[a].filter(b => a === on || b === on).length, 0) > 4;
    svg.setAttribute('width', box.scrollWidth); svg.setAttribute('height', box.scrollHeight);
    for (const a in E) for (const b of E[a]) { const p = r($(`.nd[data-s="${a}"]`, box)), q = r($(`.nd[data-s="${b}"]`, box)), h = a === on || b === on; if (small.matches && (!h || many)) continue; let d;
      const same = Math.abs(p.x - q.x) < 20;
      if (same) { const dn = q.y > p.y, gap = dn ? q.y - p.y - p.h : p.y - q.y - q.h; if (gap < 40) { const x = p.x + p.w / 2; d = `M${x} ${dn ? p.y + p.h : p.y}V${dn ? q.y : q.y + q.h}`; } else { const x = p.x + p.w, k = Math.min(28, 10 + gap * .06); d = `M${x} ${p.y + p.h / 2}C${x + k} ${p.y + p.h / 2} ${x + k} ${q.y + q.h / 2} ${x} ${q.y + q.h / 2}`; } }
      else { const R = q.x > p.x, x = R ? p.x + p.w : p.x, X = R ? q.x : q.x + q.w, k = (X - x) / 2; d = `M${x} ${p.y + p.h / 2}C${x + k} ${p.y + p.h / 2} ${X - k} ${q.y + q.h / 2} ${X} ${q.y + q.h / 2}`; }
      h ? hot += `<path class="hot" marker-end="url(#ah)" d="${d}"/>` : cold += `<path d="${d}"/>`; }
    svg.innerHTML = '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1l6 3-6 3" style="stroke:var(--ink);stroke-width:1.6"/></marker></defs>' + cold + hot; };
  const pick = (s, move) => { on = s; const to = E[s], fr = Object.keys(E).filter(k => E[k].includes(s)); $$('.nd').forEach(b => { const k = b.dataset.s; b.className = 'nd' + (k === s ? ' on' : to.includes(k) ? ' to' : fr.includes(k) ? ' fr' : ''); b.setAttribute('aria-pressed', k === s); }); $('.dt h2').textContent = app.screens[s].t; const ch = a => a.length ? a.map(k => `<button type="button" data-s="${k}">${app.screens[k].t}</button>`).join('') : 'Main navigation'; $('.dt dl').innerHTML = `<dt>Comes from</dt><dd>${ch(fr)}</dd><dt>Goes to</dt><dd>${ch(to)}</dd>`; const st = { ...app.screens[s].st, screen: s }; m ? m.set(st) : m = keep(Engine.mount($('.dt .hst'), c.id, { state: st })); wire(); if (move && small.matches) $('.dt').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' }); };
  $('.case').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) pick(b.dataset.s, b.classList.contains('nd')); if ('o' in b.dataset) { jump = on; location.hash = c.id + '-screens'; } });
  const ro = new ResizeObserver(wire); ro.observe(box); keep(() => ro.disconnect()); document.fonts?.ready.then(() => svg.isConnected && wire()); pick(on);
}

/* ---------- the design system, live ---------- */
const HEAD = { ey: 'Black, white and one yellow. Square corners. The yellow only marks the next step.', chek: 'Round, soft and purple. Money is always the largest thing on the screen.', dollarcity: 'Dense but calm. Color is only for states, so an alert is easy to see.', customs: 'Three states for every procedure. The same color always means the same thing.', blockchain: 'Always dark, so the world stays bright. Panels live at the bottom, near the thumb.', darwoft: 'Quiet surfaces, one blue. It leaves the attention for the conversation.' };
const SPEC = {
  ey: () => `<div class="steps"><span class="on">Prepare</span><span class="on">Configure</span><span>Review</span></div><div class="bar" style="--w:66%"><i></i></div><div class="code"><b>form_start</b><br><b>contact_focus</b></div>`,
  chek: () => `<div class="cc sm" style="max-width:250px"><div><b>chek</b></div><div><code>•••• 4821</code></div></div>`,
  dollarcity: () => `<div class="tags">${U.tag('Not requested')}${U.tag('Downloading', 'warn')}${U.tag('Downloaded', 'ok')}${U.tag('Playing', 'a')}</div><p class="mut">The four states of a video.</p>`,
  customs: () => `<div class="pass"><header><span>DOC-715912</span>${U.tag('Approved', 'ok')}</header><footer style="border:0"><div class="bars"></div>Show this at the gate</footer></div>`,
  blockchain: () => `<div class="grid3">${[1, 2, 4].map(i => `<div class="pic m${i}"></div>`).join('')}</div><div class="dock" style="margin:0"><span>${I('map-trifold')}Flat</span><span class="on">${I('cube')}3D</span><span>${I('list')}Places</span></div>`,
  darwoft: () => `<div class="msg me" style="justify-self:end">Plan my day</div><ul class="trace"><li><i>${I('check')}</i>Read your calendar<small>Google Workspace</small></li><li><i>C</i>Read your open tasks<small>ClickUp</small></li></ul>`
};
function system(c) {
  const id = c.id, { btn, row, opt, fld, tag, kv, tabs } = U, TK = [['--a', 'Main'], ['--a-bg', 'Background'], ['--a-surf', 'Surface'], ['--a-ink', 'Text'], ['--a-mut', 'Second text'], ['--a-line', 'Line'], ['--ok', 'Good'], ['--warn', 'Careful'], ['--bad', 'Stop']];
  const used = [...new Set(Object.values(APPS[id].screens).map(s => s.v({ ...APPS[id].start, ...s.st })).join('').match(/data-i="[a-z-]+"/g) || [])].map(x => x.slice(8, -1)).slice(0, 18), n = Object.keys(APPS[id].screens).length;
  main.innerHTML = `<section class="case" aria-label="${c.name}, design system"><div class="sys"><p>${HEAD[id]} These same parts build the ${n} screens of this prototype.</p><div class="app" data-app="${id}">
  <div class="bx w"><h3>Color</h3><div class="cols">${TK.map(([k, t]) => `<span><i style="background:var(${k})" data-k="${k}"></i>${t}<code></code></span>`).join('')}</div></div>
  <div class="bx"><h3>Type</h3><span class="big">Schibsted</span><h3>Title, 21</h3><p>Text, 14. Geist for reading.</p><small>Detail, 12.5</small></div>
  <div class="bx"><h3>Actions</h3><div class="btns">${btn('Main', 'x', 'p')}${btn('Second', 'x')}</div><div class="btns">${btn('Danger', 'x', 'bad')}${btn('Text', 'x', 't')}</div></div>
  <div class="bx"><h3>Fields</h3>${fld('Complete', 'Ready', 'ok')}${fld('Now', 'In focus', 'now')}${fld('Problem', 'Says what to fix', 'err')}</div>
  <div class="bx"><h3>Choices</h3>${opt('Selected', 'With its reason', 1, 'x')}${opt('Available', '', 0, 'x')}${tabs([['One', 'x'], ['Two', 'x']], 'One')}</div>
  <div class="bx"><h3>States</h3><div class="tags">${tag('Neutral')}${tag('Good', 'ok')}${tag('Careful', 'warn')}${tag('Stop', 'bad')}${tag('New', 'a')}</div><div class="stat ok">${I('check')}<span>It worked<small>And what happens next.</small></span></div><div class="stat bad">${I('warning')}<span>It stopped<small>And why.</small></span></div></div>
  <div class="bx"><h3>Content</h3>${row({ i: 'folder', t: 'One item', s: 'One detail', a: 'x' })}${kv([['Label', 'Value'], ['Label', 'Value']])}</div>
  <div class="bx"><h3>Only in ${c.name}</h3>${SPEC[id]()}</div>
  <div class="bx w" style="grid-column:1/-1"><h3>Icons</h3><div class="ios">${used.map(i => `<i class="ic">${I(i)}</i>`).join('')}</div></div></div></div></section>`;
  const A = $('.sys .app'); $$('button', A).forEach(b => { b.tabIndex = -1; }); A.querySelectorAll('.bx').forEach(b => b.inert = true);
  const hex = v => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = v; x.fillRect(0, 0, 1, 1); return '#' + [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join(''); };
  const read = () => $$('[data-k]', A).forEach(i => i.parentNode.querySelector('code').textContent = hex(getComputedStyle(i).backgroundColor)); read(); const mo = new MutationObserver(read); mo.observe(root, { attributes: true }); keep(() => mo.disconnect());
}

/* ---------- pages ---------- */
function home() {
  main.innerHTML = `<div class="home"><h1>I design products and measure how people use them.</h1><div class="grid">${CASES.map(c => `<a class="pj ${APPS[c.id].dev === 'phone' ? 'ph' : ''}" href="#${c.id}" style="--t:${c.tint[0]};--ac:${c.tint[0]}"><span class="pv"><span class="host" data-h="${c.id}" aria-hidden="true"></span></span><span class="cp"><b>${c.name}</b><span>${c.role.split(',')[0]}</span></span></a>`).join('')}</div></div>`;
  $$('[data-h]').forEach((h, i) => { const go = () => h.isConnected && keep(Engine.showcase(h, h.dataset.h, APPS[h.dataset.h].mini, { mini: true, loop: true })); i ? setTimeout(go, i * 90) : go(); });
}
const work = () => { const M = METHOD, A = [ART.path([['Talk to groups', 'chats', 'What hurts'], ['Run a survey', 'clipboard-text', 'How common it is'], ['Watch the work', 'eye', 'What really happens'], ['Test', 'cursor-click', 'Can they do it?']]) + `<div class="ev">${M[0].tools.slice(0, 2).map((t, n) => `<span ${an(n + 4)}>${t}</span>`).join('')}</div>`, ART.meet(), ART.tools(M[2].tools, M[2].ic), ART.git(M[3].tools), ART.flow([['Branch', 'git-branch', 'My change'], ['Approval', 'check', 'Engineering'], ['QA', 'bug', 'Does it break?'], ['Staging', 'flask', 'Almost real'], ['Production', 'rocket-launch', 'With people']]), ART.loop(['Grow adoption', 'Collect feedback', 'Get the data', 'Improve'])]; story(M.map((m, i) => ({ k: m.k, ic: m.ic, h: m.h, p: m.p, html: A[i], more: i === 1 ? ['Tools for data', m.tools] : null })), 'How I work'); };
function about() {
  const X = [['Senior product designer', 'Darwoft', 'October to December 2026'], ['Senior UX and product strategist', 'Globant: Ernst & Young, Blockchains Inc.', '2023 to 2026'], ['Product designer', 'Applaudo Studios: DollarCity, Chek, Customs El Salvador', '2021 to 2025'], ['Product designer', 'Taxsynapse: three government products in Argentina', '2021 to 2022']];
  main.innerHTML = `<div class="pg"><h1>I find where people stop, design the change, and measure again.</h1><div class="ab"><div><p>I have worked 6 years in fintech, enterprise, retail and government products.</p><p>I am Guatemalan and I live in Córdoba, Argentina. I work remotely, in Spanish and in English.</p><h2 style="margin-top:28px">Contact</h2><div class="mail"><code>fedemon16i@gmail.com</code><button type="button" class="btn f" data-copy>${I('copy')}Copy</button></div><p class="mail" style="margin-top:12px"><a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">LinkedIn${I('arrow-up-right')}</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">GitHub${I('arrow-up-right')}</a></p></div><div><h2>Experience</h2><ul class="xp">${X.map(([a, b, c]) => `<li><b>${a}</b><small>${c}</small><small>${b}</small></li>`).join('')}</ul></div></div></div>`;
  $('[data-copy]').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); b.innerHTML = I('check') + 'Copied'; } catch (x) { getSelection().selectAllChildren($('.mail code')); b.textContent = 'Selected. Copy it.'; } });
}

/* ---------- shell ---------- */
let cur = null;
const tools = () => `<button type="button" class="ib" data-sound aria-pressed="${Sound.on}" aria-label="Sound">${I(Sound.on ? 'speaker-high' : 'speaker-slash')}</button><button type="button" class="ib" data-theme-b aria-label="${dark() ? 'Use light mode' : 'Use dark mode'}">${I(dark() ? 'sun' : 'moon')}</button>`;
function shell(id, v) {
  const L = cur ? VIEWS.map(([k, t, i]) => [cur.id + (k && '-' + k), t, i, k === v]) : PAGES.map(([k, t, i]) => [k, t, i, k === id]);
  top.innerHTML = (cur ? `<a class="ib" href="#home" aria-label="All projects">${I('arrow-left')}</a><span class="me">${cur.name}</span>` : `<a class="me" href="#home">Federico Monroy</a>`) + `<nav aria-label="Main">${L.map(([h, t, , on]) => `<a href="#${h}" ${on ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` + (cur ? `<a class="ib" href="#${CASES[(CASES.indexOf(cur) + 1) % CASES.length].id}" aria-label="Next project: ${CASES[(CASES.indexOf(cur) + 1) % CASES.length].name}">${I('skip-forward')}</a>` : '') + tools();
  bar.innerHTML = L.map(([h, t, i, on]) => `<a href="#${h}" ${on ? 'aria-current="page"' : ''}><i>${I(i)}</i>${t}</a>`).join('');
}
function route(first) {
  const [id, v = ''] = (location.hash.slice(1) || 'home').split('-'); if (id === 'main') return; wipe(); dlg.open && dlg.close(); dlg.onclick = null;
  cur = CASES.find(c => c.id === id) || null; root.style.setProperty('--ac', cur ? cur.tint[0] : ''); root.style.setProperty('--ac-on', cur ? cur.tint[1] : ''); if (!cur) { root.style.removeProperty('--ac'); root.style.removeProperty('--ac-on'); }
  shell(PAGES.some(p => p[0] === id) ? id : cur ? id : 'home', v); scrollTo(0, 0);
  if (cur) (({ features, screens, flow, system })[v] || (c => story(c.stages.map((s, i) => ({ ...s, k: STAGES[i][0], ic: STAGES[i][1], html: ART[s.art[0]](...s.art.slice(1), ...(s.art[0] === 'screens' ? [c.id] : [])), meta: i ? '' : `<div class="meta"><b>${c.role}</b><span>${c.by}</span><span>${c.when}</span></div>` })), c.name)))(cur);
  else (({ work, about })[id] || home)();
  if (!first) main.focus({ preventScroll: true });
}
top.addEventListener('click', e => { if (e.target.closest('[data-theme-b]')) { root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (x) {} } else if (e.target.closest('[data-sound]')) Sound.toggle(); else return; const [id, v = ''] = (location.hash.slice(1) || 'home').split('-'); shell(id, v); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('keydown', e => { if (onKey && !dlg.open && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest('input') && onKey(e.key)) e.preventDefault(); });
addEventListener('hashchange', () => route()); route(true);
})();
