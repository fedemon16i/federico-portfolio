/* The page: routes, home, and the four views of a case. Every view reads the same six apps and the story file. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), top = $('#top'), bar = $('#tabbar'), dlg = $('#dlg'), root = document.documentElement;
const VIEWS = [['', 'Story', 'book-open'], ['features', 'Features', 'play-circle'], ['screens', 'Screens', 'tree-structure'], ['system', 'System', 'palette']];
const PAGES = [['home', 'Projects', 'squares-four'], ['work', 'How I work', 'repeat'], ['about', 'About', 'user']];
let live = [], onKey = null, small = matchMedia('(max-width:900px)'), cur = null;
const keep = x => (live.push(x), x), wipe = () => { live.forEach(x => x.stop ? x.stop() : x()); live = []; onKey = null; };
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
const nextCase = c => CASES[(CASES.indexOf(c) + 1) % CASES.length];
const on2 = (h, t) => `<a class="btn go" href="#${h}">${t}${I('arrow-right')}</a>`;

/* The 3D engine arrives only when a Blockchain screen is really used. */
let world = null;
const need3D = id => { if (id !== 'blockchain' || window.WORLD) return Promise.resolve(false); return world ||= new Promise(r => { const s = document.createElement('script'); s.src = 'js/three.min.js'; s.onload = () => { try { window.WORLD = window.makeWorld(); } catch (e) { window.WORLD = null; } r(!!window.WORLD); }; s.onerror = () => r(false); document.head.append(s); }); };

/* A small still of a real screen, built when it comes into view. */
function stills(r, io = true) {
  const make = h => { if (h.done) return; h.done = 1; const st = JSON.parse(h.dataset.st), id = h.dataset.m; keep(Engine.mount(h, id, { state: { ...APPS[id].screens[st.screen].st, ...st } })); };
  const all = $$('[data-m]', r); if (!io) return all.forEach(make);
  const o = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { o.unobserve(x.target); make(x.target); } }), { rootMargin: '300px' }); all.forEach(h => o.observe(h)); keep(() => o.disconnect());
}

/* ---------- the story: one scene at a time ---------- */
const INIT = {
  swap(z) { const w = $('[data-swap]', z), B = $$('[data-sw]', w); let t; const set = v => { w.dataset.on = v; B.forEach(b => b.setAttribute('aria-pressed', b.dataset.sw === v)); };
    w.addEventListener('click', e => { const b = e.target.closest('[data-sw]'); if (b) { clearTimeout(t); set(b.dataset.sw); } }); if (still.matches) set('1'); else { set('0'); t = setTimeout(() => set('1'), 3400); } return () => clearTimeout(t); },
  pins(z) { const box = $('[data-pins]', z), B = $$('[data-pin]', z); let t; const set = v => { box.innerHTML = VID(v) + '<em>Placeholder clip</em>'; const x = $('video', box); x.muted = true; still.matches || x.play().catch(() => {}); box.classList.remove('go'); void box.offsetWidth; box.classList.add('go'); B.forEach(b => b.setAttribute('aria-pressed', b.dataset.pin === v)); };
    z.addEventListener('click', e => { const b = e.target.closest('[data-pin]'); if (b) set(b.dataset.pin); }); set('dive'); return () => clearTimeout(t); }
};
function story(c) {
  const S = c.scenes, N = S.length;
  main.innerHTML = `<section class="case story" aria-label="${c.name}, the story"><div class="chap">${CHAPTERS.map(([t, s], k) => `<button type="button" data-c="${k}"><span class="dk">${t}</span><span class="mo">${s}</span><span class="sgs">${S.map((x, i) => x.c === k ? `<i data-k="${i}"><u></u></i>` : '').join('')}</span></button>`).join('')}</div><div class="stage" data-case="${c.id}"></div><div class="tx"><h2></h2><p></p><div class="meta"></div><div class="tools"></div></div><div class="ctl"><button type="button" class="btn" data-p>Back</button><button type="button" class="btn pr" data-n></button><button type="button" class="btn q" data-play></button></div></section>`;
  const stage = $('.stage'), box = $('.story'); let i = -1, t = 0, off = null, sc = null, playing = !still.matches, left = 0, t0 = 0;
  const label = () => { $('[data-play]').innerHTML = I(playing ? 'pause' : 'play') + (playing ? 'Pause' : 'Play'); box.classList.toggle('run', playing); };
  const arm = ms => { clearTimeout(t); left = ms; t0 = performance.now(); if (playing) t = setTimeout(() => i < N - 1 ? go(i + 1) : stop(), ms); };
  const stop = () => { playing = false; clearTimeout(t); left -= performance.now() - t0; sc?.pause(); label(); };
  const start = () => { playing = true; label(); if (sc) sc.play(); else if (left <= 60) go(i === N - 1 ? 0 : i + 1); else arm(left); };
  function go(n) {
    n = Math.max(0, Math.min(N - 1, n)); clearTimeout(t); off?.(); sc?.stop(); sc = off = null; const s = S[n], back = n < i; i = n;
    stage.className = 'stage' + (s.full ? ' full' : '') + (s.clip ? ' clip' : '');
    stage.innerHTML = `<div class="z ${back ? 'bk' : ''}">${s.clip ? '<div class="hst"></div><p class="cap2" aria-live="off"></p>' : scene(s)}</div>`;
    $('.tx h2').textContent = s.h; $('.tx>p').textContent = s.p; $('.tx').classList.remove('in'); void stage.offsetWidth; $('.tx').classList.add('in');
    $('.tx .meta').innerHTML = i ? '' : `<b>${c.role}</b><span>${c.by}</span><span>${c.when}</span>`;
    $('.tx .tools').innerHTML = (s.tools || []).map(([k, n]) => `<span>${logo(k)}${n}</span>`).join('');
    $$('.chap button').forEach((b, k) => k === s.c ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    const secs = s.clip ? s.clip[1]().reduce((a, x) => a + (x.d || 1500 + x.say.length * 38), 0) + 900 : s.d;
    $$('.sgs i').forEach(x => { x.className = +x.dataset.k < i ? 'was' : +x.dataset.k === i ? 'now' : ''; x.style.setProperty('--d', secs + 'ms'); });
    $('[data-p]').disabled = !i; const nx = S[i + 1]; $('[data-n]').innerHTML = nx ? 'Next' + I('arrow-right') : (innerWidth < 760 ? 'Features' : 'See the features') + I('arrow-right');
    if (s.clip) { const cap = $('.cap2', stage); let done = 0; sc = Engine.showcase($('.hst', stage), s.clip[0], s.clip[1](), { onStep: (k, x, on, end) => { cap.textContent = x.say; if (end && playing && !done) { done = 1; arm(900); } } }); cap.textContent = s.clip[1]()[0].say; if (playing) sc.play(); left = 0;
      const me = sc; need3D(c.id).then(ok => { if (ok && sc === me) me.to(me.i); }); }
    else { stills(stage, false); $$('video', stage).forEach(v => { v.muted = true; still.matches || v.play().catch(() => {}); }); off = s.init ? INIT[s.init](stage.firstChild) : count(stage); arm(s.d); }
    label();
  }
  const count = z => { const b = $('[data-count]', z); if (!b || still.matches) return null; let raf, a = performance.now() + 1100; const f = x => { const k = Math.max(0, Math.min(1, (x - a) / 3600)); b.textContent = (k * 8.2).toFixed(1); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); };
  const next = () => i < N - 1 ? go(i + 1) : location.hash = c.id + '-features';
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.stage')) return; const d = b.dataset; if (d.c) go(S.findIndex(x => x.c === +d.c)); if ('p' in d) go(i - 1); if ('n' in d) next(); if ('play' in d) playing ? stop() : start(); });
  stage.addEventListener('click', e => { if (e.target.closest('[data-sw],[data-pin]') && playing) stop(); });
  let x0 = null; stage.addEventListener('pointerdown', e => x0 = [e.clientX, e.clientY]); stage.addEventListener('pointerup', e => { if (!x0) return; const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1)); });
  onKey = k => { if (k === 'ArrowRight') { go(i + 1); return true; } if (k === 'ArrowLeft') { go(i - 1); return true; } };
  keep(() => { clearTimeout(t); off?.(); sc?.stop(); }); go(0);
}

/* ---------- features ---------- */
function features(c) {
  const F = APPS[c.id].feats; let sc = null, f = 0, try_ = null, g = '';
  main.innerHTML = `<section class="case" aria-label="${c.name}, features"><div class="ft"><div class="fl" role="group" aria-label="Features">${F.map((x, i) => `${x.g && x.g !== g ? `<h3>${g = x.g}</h3>` : ''}<button type="button" data-f="${i}"><b>${x.t}</b><ul class="does">${x.does.map(d => `<li>${I('check')}<span>${d}</span></li>`).join('')}</ul></button>`).join('')}</div><div class="pl"><div class="hst plate"></div><p class="say"></p><div class="seg"></div><div class="ctl"><button type="button" class="btn" data-p>Back</button><button type="button" class="btn pr" data-play></button><button type="button" class="btn" data-n>Next</button></div><div class="ctl sec"><button type="button" class="btn q" data-t>${I('hand-tap')}Try it yourself</button><button type="button" class="btn q" data-snd aria-pressed="${Sound.on}">${Sound.on ? 'Sound on' : 'Sound off'}</button>${on2(c.id + '-screens', 'All screens')}</div></div></div></section>`;
  const host = $('.hst'), say = $('.say'), seg = $('.seg'), pl = $('[data-play]');
  const paint = (i, x, on, end) => { say.textContent = x.say; $$('i', seg).forEach((s, k) => s.className = k < i ? 'was' : k === i ? 'now' : ''); pl.innerHTML = I(on ? 'pause' : 'play') + (on ? 'Pause' : end ? 'Watch again' : 'Play'); $('[data-p]').disabled = !i; $('[data-n]').disabled = i === F[f].show.length - 1; };
  function open(n) {
    f = n; try_?.stop(); try_ = null; host.classList.remove('live'); sc?.stop(); $$('[data-f]').forEach((b, k) => { b.classList.toggle('on', k === n); b.setAttribute('aria-pressed', k === n); });
    const b = $(`[data-f="${n}"]`); if (small.matches) b.parentNode.scrollTo({ left: b.offsetLeft - 40, behavior: still.matches ? 'auto' : 'smooth' });
    seg.innerHTML = F[n].show.map(() => '<i></i>').join(''); $('[data-t]').hidden = false;
    sc = Engine.showcase(host, c.id, F[n].show, { onStep: paint }); paint(0, F[n].show[0], false); if (!still.matches) sc.play();
  }
  $('.case').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; const d = b.dataset;
    if (d.f) return open(+d.f); if ('snd' in d) { b.textContent = Sound.toggle() ? 'Sound on' : 'Sound off'; b.setAttribute('aria-pressed', Sound.on); return; }
    if ('t' in d) { const s = sc.m.state; sc.stop(); try_ = Engine.mount(host, c.id, { live: true, state: s }); host.classList.add('live'); say.textContent = 'Your turn. Tap the buttons on the screen.'; seg.innerHTML = ''; pl.innerHTML = I('play') + 'Watch it again'; b.hidden = true; $('[data-p]').disabled = $('[data-n]').disabled = true; return; }
    if (try_) return open(f);
    if ('play' in d) sc.playing ? sc.pause() : sc.play(); if ('p' in d) sc.to(sc.i - 1); if ('n' in d) sc.to(sc.i + 1);
  });
  keep(() => { sc?.stop(); try_?.stop(); }); open(0);
  need3D(c.id).then(ok => { if (ok && host.isConnected) open(f); });
}

/* ---------- every screen: the sitemap first, then the live screen ---------- */
const groups = app => { const G = new Map(); for (const [id, s] of Object.entries(app.screens)) { G.has(s.g) || G.set(s.g, []); G.get(s.g).push(id); } return G; };
const mode = (c, f) => `<div class="mode"><nav aria-label="Ways to see the screens"><a href="#${c.id}-screens" ${f ? '' : 'aria-current="page"'}>${I('tree-structure')}Sitemap</a><a href="#${c.id}-flow" ${f ? 'aria-current="page"' : ''}>${I('path')}Flow</a></nav><p>${f ? 'Pick a screen to see where it comes from and where it goes.' : 'Every screen of the product. Tap one to open it.'}</p></div>`;
const web = (app, s) => { const d = app.screens[s].dev || app.dev; return d === 'web' || d === 'free'; };
let jump = null;
function screens(c) {
  const app = APPS[c.id], G = groups(app), ids = [...G.values()].flat(), first = jump || app.start.screen, st = s => ({ ...app.screens[s].st, screen: s });
  main.innerHTML = `<section class="tall" aria-label="${c.name}, all screens">${mode(c)}<div class="smap"><div class="rt"><b>${c.name}</b><small>${ids.length} screens</small></div>${[...G].map(([g, a]) => `<section><h3>${g}</h3><div>${a.map(s => `<button type="button" data-s="${s}" class="${web(app, s) ? 'w' : ''}"><span class="th" data-m="${c.id}" data-st='${JSON.stringify(st(s))}'></span><b>${app.screens[s].t}</b></button>`).join('')}</div></section>`).join('')}</div><div class="viewer" id="viewer"><header><div><small data-g></small><h2 data-c></h2></div><button type="button" class="btn" data-up>${I('arrow-up')}Sitemap</button></header><div class="hst live plate"></div><div class="ctl"><button type="button" class="btn" data-p>Back</button><button type="button" class="btn pr" data-n>Next screen${I('arrow-right')}</button></div><p class="end">${on2(c.id + '-system', 'See the design system')}</p></div></section>`;
  let at = first; const V = $('.viewer');
  const paint = s => { at = s.screen; $$('.smap [data-s]').forEach(b => { const o = b.dataset.s === at; b.classList.toggle('on', o); o ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }); $('[data-c]').textContent = app.screens[at].t; $('[data-g]').textContent = `${app.screens[at].g}, ${ids.indexOf(at) + 1} of ${ids.length}`; };
  const m = keep(Engine.mount($('.viewer .hst'), c.id, { live: true, state: st(first), onChange: paint })), step = k => m.set(st(ids[(ids.indexOf(at) + k + ids.length) % ids.length]), k < 0);
  const to = e => e.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' });
  $('.tall').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; if (b.dataset.s) { m.set(st(b.dataset.s)); to(V); } if ('p' in b.dataset) step(-1); if ('n' in b.dataset) step(1); if ('up' in b.dataset) to($('.tall')); });
  stills($('.smap')); if (jump) { jump = null; requestAnimationFrame(() => V.scrollIntoView({ block: 'start' })); }
  need3D(c.id).then(ok => { if (ok && m.host.isConnected) m.set(m.state); });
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
/* On a phone the flow is a list of steps, in order, each one with its next screens. */
function flowPhone(c) {
  const app = APPS[c.id], G = groups(app), E = links(app); let n = 0;
  main.innerHTML = `<section class="tall" aria-label="${c.name}, full flow">${mode(c, 1)}<div class="fp">${[...G].map(([g, a]) => `<section><h3>${g}</h3><ol>${a.map(s => `<li id="fs-${s}"><button type="button" class="${web(app, s) ? 'w' : ''}" data-s="${s}" aria-label="Open ${app.screens[s].t}"><span class="th" data-m="${c.id}" data-st='${JSON.stringify({ ...app.screens[s].st, screen: s })}'></span></button><div><small>${++n}</small><b>${app.screens[s].t}</b>${E[s].length ? `<p>${E[s].map(k => `<button type="button" data-j="${k}">${I('arrow-bend-down-right')}${app.screens[k].t}</button>`).join('')}</p>` : '<small>End of this path</small>'}</div></li>`).join('')}</ol></section>`).join('')}</div><p class="end">${on2(c.id + '-system', 'See the design system')}</p></section>`;
  stills($('.fp')); const re = () => route(true); small.addEventListener('change', re); keep(() => small.removeEventListener('change', re));
  $('.fp').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { jump = b.dataset.s; location.hash = c.id + '-screens'; } if (b.dataset.j) { const l = $('#fs-' + b.dataset.j); l.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' }); l.classList.remove('hit'); void l.offsetWidth; l.classList.add('hit'); $('button', l).focus({ preventScroll: true }); } });
}
function flow(c) {
  if (small.matches) return flowPhone(c);
  const app = APPS[c.id], G = groups(app), E = links(app); let on = app.start.screen, m = null;
  main.innerHTML = `<section class="case" aria-label="${c.name}, full flow">${mode(c, 1)}<div class="fw"><div class="lanes"><div class="in"><svg class="e" aria-hidden="true"></svg>${[...G].map(([g, a]) => `<div class="lane"><h3>${g}</h3>${a.map(s => `<button type="button" class="nd" data-s="${s}">${app.screens[s].t}</button>`).join('')}</div>`).join('')}</div></div><aside class="dt"><h2 aria-live="polite"></h2><div class="hst"></div><dl></dl><button type="button" class="btn pr" data-o>${I('hand-tap')}Open this screen</button></aside></div></section>`;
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
  const ro = new ResizeObserver(wire); ro.observe(box); keep(() => ro.disconnect()); const re = () => route(true); small.addEventListener('change', re); keep(() => small.removeEventListener('change', re)); document.fonts?.ready.then(() => svg.isConnected && wire()); pick(on);
}

/* ---------- the design system: every component, in the colors of this product ---------- */
const DSID = { blockchain: 'blockchains' };
const HEAD = { ey: 'One yellow for the next step, and one color for each category of the catalog. The type is Overpass, a free relative of the one EY uses.', chek: 'Clean screens and a purple bar. The amount is always the largest thing.', dollarcity: 'Dense but calm, in the way of Ant Design: the type of the device, small corners, thin lines. Color is only for states, so an alert is easy to see.', customs: 'Three states for every procedure. The same color always means the same thing.', blockchain: 'The world fills the screen, and the controls float over it as glass. The type is wide and round.', darwoft: 'Conversational AI, made as a second brain for a whole company. Rose marks what you can press. Marigold is the assistant.' };
const OWN = { chek: ['paycard', 'summary'], customs: ['pass'], dollarcity: ['video'], blockchain: ['media'], ey: ['checklist'], darwoft: [] };
function system(c) {
  const id = c.id, D = DS.C.filter(x => x[1] !== 'One product' || OWN[c.id].includes(x[0])), ds = DSID[id] || id, TK = [['--accent', 'Main'], ['--bg', 'Background'], ['--surface', 'Surface'], ['--ink', 'Text'], ['--ink-2', 'Second text'], ['--line', 'Line'], ['--tint', 'Soft'], ['--ok', 'Good'], ['--warn', 'Careful'], ['--bad', 'Stop'], ['--info', 'Note']];
  const gs = [...new Set(D.map(x => x[1]))], VERB = { Act: 'Act', Enter: 'Enter data', Move: 'Move around', Read: 'Read', Tell: 'Tell what happens', Hold: 'Hold a decision', 'One product': 'Made for one product' }; let u = 0; const K = KIT(id, c.name);
  const used = [...new Set(Object.values(APPS[id].screens).map(s => s.v({ ...APPS[id].start, ...s.st })).join('').match(/data-i="[a-z-]+"/g) || [])].map(x => x.slice(8, -1));
  main.innerHTML = `<section class="tall sys" aria-label="${c.name}, design system"><header class="sh"><h1>The ${c.name} system.</h1><p>${HEAD[id]}</p><p>${K.n} parts that belong to this case, with their states, and ${D.filter(x => x[1] !== 'One product').length} that all the cases share. The texts and numbers inside are sample data.</p><nav aria-label="Groups"><button type="button" class="chip" data-to="g0">Foundations</button><button type="button" class="chip" data-to="gk">Only in ${c.name}</button>${gs.map((g, k) => `<button type="button" class="chip" data-to="g${k + 1}">${VERB[g] || g}</button>`).join('')}</nav></header>
  <div data-ds="${ds}" class="dsb"><section id="g0"><h2>Foundations</h2><div class="dg"><article class="w2"><h3>Color</h3><div class="cols">${TK.map(([k, t]) => `<span><i style="background:var(${k})" data-k="${k}"></i>${t}<code></code></span>`).join('')}</div></article><article><h3>Type</h3><p class="t1">Title</p><p class="fnm"></p><p class="t2">$1,000,000</p><p>Text for reading, 16.</p><p class="t3">A detail, 14.</p></article><article><h3>Corners and space</h3><div class="rad"><i style="border-radius:var(--r-s)"></i><i style="border-radius:var(--r-m)"></i><i style="border-radius:var(--r-l)"></i><i style="border-radius:var(--r-pill)"></i></div><div class="spc">${[1, 2, 3, 4, 5, 6].map(k => `<i style="width:var(--s${k})"></i>`).join('')}</div></article><article><h3>Motion</h3><div class="mot"><i></i></div><p class="t3">Things that grow bounce a little.</p></article><article class="w2"><h3>Icons in use</h3><div class="ios">${used.map(i => I(i)).join('')}</div></article></div></section>
  <section id="gk"><h2>Only in ${c.name}</h2><div class="dg">${K.html}</div></section><section class="shh"><h2>Shared by all the cases</h2><p>The same parts, dressed with the colors, the type and the corners of ${c.name}.</p></section>
  ${gs.map((g, k) => `<section id="g${k + 1}"><h2>${VERB[g] || g}</h2><div class="dg">${D.filter(x => x[1] === g).map(x => `<article class="${OWN[id].includes(x[0]) ? 'mine' : ''} ${['table', 'field', 'log', 'appbar'].includes(x[0]) ? 'w2' : ''}"><h3>${x[2]}${OWN[id].includes(x[0]) ? `<em>Key in ${c.name}</em>` : ''}</h3><p class="t3">${x[3]}</p><div class="sp">${x[6].replace(/\$(?=[a-z])/g, 'd' + (++u) + '-')}</div><p class="t3 ru">${x[5]}</p></article>`).join('')}</div></section>`).join('')}</div><p class="end">${on2(nextCase(c).id, 'Next case: ' + nextCase(c).name)}</p></section>`;
  kitOn($('#gk')); const A = $('.dsb'), hex = v => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = v; x.fillRect(0, 0, 1, 1); return '#' + [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join(''); };
  $$('[data-k]', A).forEach(i => i.parentNode.querySelector('code').textContent = hex(getComputedStyle(i).backgroundColor)); $('.fnm', A).textContent = getComputedStyle($('.fnm', A)).fontFamily.split(',').slice(0, 1)[0].replace(/["']/g, '').replace('-apple-system', 'The system font of the device, with Roboto'); $$('form', A).forEach(f => f.addEventListener('submit', e => f.method === 'dialog' || e.preventDefault())); $$('a[href]', A).forEach(a => a.addEventListener('click', e => e.preventDefault()));
  $('.sh').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) $('#' + b.dataset.to).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' }); });
}

/* ---------- pages ---------- */
function home() {
  main.innerHTML = `<div class="home"><h1>I find where people <u style="--u:#e05c4a">stop</u>, <u style="--u:#22d4c8">fix</u> it, and <u style="--u:#9b6cff">measure</u> again.</h1><div class="grid">${CASES.map(c => `<a class="pj ${APPS[c.id].dev === 'phone' ? 'ph' : ''}" href="#${c.id}" style="--pl:${c.plate};--on:${c.on};--ac:${c.plate}"><span class="pv"><span class="host" data-h="${c.id}" aria-hidden="true"></span></span><span class="cp"><b>${c.name}</b><span>${c.line}</span></span></a>`).join('')}</div></div>`;
  $$('[data-h]').forEach((h, i) => { const go = () => h.isConnected && keep(Engine.showcase(h, h.dataset.h, APPS[h.dataset.h].mini, { mini: true, loop: true })); i ? setTimeout(go, i * 90) : go(); });
}
function work() {
  main.innerHTML = `<div class="pg"><h1>Six steps. Then I start again.</h1><ol class="wk">${METHOD.map(([k, h, p, i, L], n) => `<li style="--pl:${CASES[n].plate};--on:${CASES[n].on}"><header>${I(i)}<span>${n + 1}. ${k}</span></header><h2>${h}</h2><p>${p}</p><div class="tools">${L.map(([l, t]) => `<span>${logo(l)}${t}</span>`).join('')}</div></li>`).join('')}</ol><p class="end">${on2('ey', 'See it in a case: EY Fabric')}</p></div>`;
}
function about() {
  const X = [['Senior product designer', 'Darwoft', 'October to December 2026'], ['Senior UX and product strategist', 'Globant: Ernst & Young, Blockchains Inc.', '2023 to 2026'], ['Product designer', 'Applaudo Studios: DollarCity, Chek, Customs El Salvador', '2021 to 2025'], ['Product designer', 'Taxsynapse: three government products in Argentina', '2021 to 2022']];
  main.innerHTML = `<div class="pg"><h1>I find where people stop, design the change, and measure again.</h1><div class="ab"><div><p>I have worked 6 years in fintech, enterprise, retail and government products.</p><p>I am Guatemalan and I live in Córdoba, Argentina. I work remotely, in Spanish and in English.</p><h2 style="margin-top:28px">Contact</h2><div class="mail"><code>fedemon16i@gmail.com</code><button type="button" class="btn f" data-copy>${I('copy')}Copy</button></div><p class="mail" style="margin-top:12px"><a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">LinkedIn${I('arrow-up-right')}</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">GitHub${I('arrow-up-right')}</a></p></div><div><h2>Experience</h2><ul class="xp">${X.map(([a, b, c]) => `<li><b>${a}</b><small>${c}</small><small>${b}</small></li>`).join('')}</ul></div></div></div>`;
  $('[data-copy]').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); b.innerHTML = I('check') + 'Copied'; } catch (x) { getSelection().selectAllChildren($('.mail code')); b.textContent = 'Selected. Copy it.'; } });
}

/* ---------- shell ---------- */
function shell(id, v) {
  if (v === 'flow') v = 'screens';
  const L = cur ? VIEWS.map(([k, t, i]) => [cur.id + (k && '-' + k), t, i, k === v]) : PAGES.map(([k, t, i]) => [k, t, i, k === id]);
  top.innerHTML = (cur ? `<a class="me" href="#home">${I('arrow-left')}<span>${cur.name}</span></a>` : `<a class="me" href="#home">Federico Monroy</a>`) + `<nav aria-label="Main">${L.map(([h, t, , on]) => `<a href="#${h}" ${on ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><button type="button" class="ib" data-theme-b aria-label="${dark() ? 'Use light mode' : 'Use dark mode'}">${I(dark() ? 'sun' : 'moon')}</button>`;
  if (cur) $('.me', top).setAttribute('aria-label', 'All projects. You are in ' + cur.name);
  bar.innerHTML = L.map(([h, t, i, on]) => `<a href="#${h}" ${on ? 'aria-current="page"' : ''}><i>${I(i)}</i>${t}</a>`).join('');
}
function route(first) {
  const [id, v = ''] = (location.hash.slice(1) || 'home').split('-'); if (id === 'main') return; wipe(); dlg.open && dlg.close();
  cur = CASES.find(c => c.id === id) || null; for (const [k, x] of [['--ac', 'plate'], ['--ac-on', 'on'], ['--pl', 'plate']]) cur ? root.style.setProperty(k, cur[x]) : root.style.removeProperty(k);
  shell(cur || PAGES.some(p => p[0] === id) ? id : 'home', v); scrollTo(0, 0);
  if (cur) (({ features, screens, flow, system })[v] || story)(cur); else (({ work, about })[id] || home)();
  if (first !== true) main.focus({ preventScroll: true });
}
top.addEventListener('click', e => { if (!e.target.closest('[data-theme-b]')) return; root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (x) {} const [id, v = ''] = (location.hash.slice(1) || 'home').split('-'); shell(id, v); $('[data-theme-b]').focus(); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('keydown', e => { if (onKey && !dlg.open && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest('input') && onKey(e.key)) e.preventDefault(); });
addEventListener('hashchange', () => route()); route(true);
})();
