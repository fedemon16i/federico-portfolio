/* The page. One home, and four paths that are the same in every case: Story, Try it, UI, Detail.
   A path is always one screen: a summary, one thing to look at, and one Next. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), top = $('#top'), bar = $('#tabbar'), root = document.documentElement;
const PATHS = [['story', 'Story', 'book-open', 'The short version, in pictures'], ['try', 'Try it', 'hand-tap', 'Use the screens yourself'], ['ui', 'UI', 'palette', 'Screens, parts and map'], ['detail', 'Detail', 'list-checks', 'Research, decisions, numbers']];
const OLD = { features: 'try', screens: 'ui', system: 'ui-system', flow: 'ui-map' }; // links to the previous version still open
const small = matchMedia('(max-width:900px)'), smooth = () => still.matches ? 'auto' : 'smooth';
let live = [], onKey = null, cur = null, path = 'story';
const keep = x => (live.push(x), x), wipe = () => { live.forEach(x => x.stop ? x.stop() : x()); live = []; onKey = null; };
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
const to = (c, p) => '#' + c.go + (p && p !== 'story' ? '-' + p : ''), nextCase = c => CASES[(CASES.indexOf(c) + 1) % CASES.length];
/* where a path ends, and what comes next */
const AFTER = { story: c => [to(c, 'try'), 'Try it yourself'], try: c => [to(c, 'ui'), 'See the UI'], ui: c => [to(c, 'detail'), 'See the detail'], detail: c => [to(nextCase(c)), 'Next: ' + nextCase(c).name.replace(' El Salvador', '')] };

/* The 3D engine arrives only when a Blockchain screen is really used. */
let world = null;
const need3D = id => { if (id !== 'blockchain' || window.WORLD) return Promise.resolve(false); return world ||= new Promise(r => { const s = document.createElement('script'); s.src = 'js/three.min.js'; s.onload = () => { try { window.WORLD = window.makeWorld(); } catch (e) { window.WORLD = null; } r(!!window.WORLD); }; s.onerror = () => r(false); document.head.append(s); }); };
const stills = r => $$('[data-m]', r).map(h => { const st = JSON.parse(h.dataset.st), id = h.dataset.m; return Engine.mount(h, id, { state: { ...APPS[id].screens[st.screen].st, ...st } }); });
const NEXT = t => t + I('arrow-right');

/* ---------- what every path shares ---------- */
const SUM = c => `<div class="sum"><dl>${['Problem', 'My role', 'Result'].map((t, i) => `<div class="${i === 2 ? 'res' : ''}"><dt>${t}</dt><dd>${c.sum[i]}</dd></div>`).join('')}</dl><button type="button" class="mo" data-sum aria-expanded="false" aria-label="Problem and role">${I('caret-down')}</button></div>`;
const frame = (c, p, name, inner) => { main.innerHTML = `<section class="case ${p}" aria-label="${c.name}, ${name}"><h1 class="vh">${c.name}. ${name}</h1>${SUM(c)}${inner}</section>`; const s = $('.sum'); s.addEventListener('click', e => { if (e.target.closest('[data-sum]')) sumOpen(!s.classList.contains('open')); }); return $('.case'); };
const sumOpen = v => { $('.sum').classList.toggle('open', v); $('[data-sum]').setAttribute('aria-expanded', v); };
const CTL = (x = '') => `<div class="ctl"><button type="button" class="btn" data-p>Back</button><button type="button" class="btn pr" data-n>${NEXT('Next')}</button>${x}</div>`;
/* An index: a list on a wide screen, one menu on a phone. */
const INDEX = (groups, label) => { let k = 0; return `<div class="ix dk" role="group" aria-label="${label}">${groups.map(([g, a]) => `${g ? `<h2>${g}</h2>` : ''}${a.map(t => `<button type="button" data-i="${k++}">${t}</button>`).join('')}`).join('')}</div><label class="pick mo"><span class="vh">${label}</span><select id="pick-${label.toLowerCase().replace(/\W+/g, '-')}">${(k = 0, groups.map(([g, a]) => { const o = a.map(t => `<option value="${k++}">${t}</option>`).join(''); return g ? `<optgroup label="${g}">${o}</optgroup>` : o; }).join(''))}</select>${I('caret-down')}</label>`; };
const mark = (n, N, c, p) => { $$('.ix [data-i]').forEach(b => { const o = +b.dataset.i === n; b.classList.toggle('on', o); o ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }); const l = $('.ix .on'), x = $('.ix'); if (l && x.scrollHeight > x.clientHeight) x.scrollTop = Math.max(0, l.offsetTop - x.offsetTop - x.clientHeight / 2); const s = $('.pick select'); if (s) s.value = n; if (!p) return; $('[data-p]').disabled = !n; const e = n === N - 1 && AFTER[p](c); $('[data-n]').innerHTML = NEXT(e ? e[1] : 'Next'); };
/* Like in Figma: on a phone, a circle shows where the finger is. */
const finger = s => { let f = null; const mv = e => { if (f) { const r = s.getBoundingClientRect(); f.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`; } }, up = () => { const x = f; f = null; if (x) { x.classList.add('off'); setTimeout(() => x.remove(), 260); } };
  s.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; up(); f = document.createElement('i'); f.className = 'fing'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<u></u>'; s.append(f); mv(e); }, true); s.addEventListener('pointermove', mv, true); addEventListener('pointerup', up); addEventListener('pointercancel', up); keep(() => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }); };

/* ---------- Story and Detail: one page at a time ---------- */
const INIT = {
  pins(z) { const box = $('[data-pins]', z), B = $$('[data-pin]', z); const set = v => { box.innerHTML = VID(v); $('.crd')?.replaceWith(credit(v)); const x = $('video', box); x.muted = true; still.matches || x.play().catch(() => {}); box.classList.remove('go'); void box.offsetWidth; box.classList.add('go'); B.forEach(b => b.setAttribute('aria-pressed', b.dataset.pin === v)); };
    z.addEventListener('click', e => { const b = e.target.closest('[data-pin]'); if (b) set(b.dataset.pin); }); set('dive'); return null; }
};
/* Who made the photo or the clip on the screen. The full list is in #credits. */
const credit = k => { const a = document.createElement('a'), c = CREDITS[k]; a.className = 'crd'; a.href = '#credits'; a.textContent = `${c.clip ? 'Clip' : 'Photo'}: ${c.by}, ${c.lic}`; return a; };
const count = z => { const b = $('[data-count]', z); if (!b || still.matches) return null; let raf, a = performance.now() + 700; const f = x => { const k = Math.max(0, Math.min(1, (x - a) / 2600)); b.textContent = (k * 8.2).toFixed(1); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); };

/* A schematic: who does each step, in order. Lanes are rows on a wide screen and columns on a phone. */
const SCH = f => { const per = f.pairs ? 3 : 0, N = per ? f.n.length / per : f.n.length; return `<div class="sch" style="--L:${f.lanes.length};--N:${N}"><svg aria-hidden="true"></svg>${f.lanes.map((l, k) => `<b class="ln" style="--l:${k + 1}">${l}</b>`).join('')}<ol>${f.n.map(([l, t, w], k) => `<li class="a ${w ? 'hot' : ''}" style="--l:${l + 1};--k:${(per ? Math.floor(k / per) : k) + 1};--i:${k * 2}">${t}${w ? `<small>${w}</small>` : ''}</li>`).join('')}</ol></div>`; };
function wire(f, box) {
  const svg = $('svg', box), N = $$('li', box), per = f.pairs ? 3 : 0;
  const draw = () => { const B = box.getBoundingClientRect(), R = N.map(e => ({ x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight })), tall = getComputedStyle(box).getPropertyValue('--tall').trim() === '1' !== !!per; svg.setAttribute('width', B.width); svg.setAttribute('height', B.height);
    const line = (p, q) => { const cx = p.x + p.w / 2, cy = p.y + p.h / 2, X = q.x + q.w / 2, Y = q.y + q.h / 2; if (Math.abs(cy - Y) < 6) { const r = X > cx; return `M${r ? p.x + p.w : p.x} ${cy}H${r ? q.x : q.x + q.w}`; } if (Math.abs(cx - X) < 6) { const d = Y > cy; return `M${cx} ${d ? p.y + p.h : p.y}V${d ? q.y : q.y + q.h}`; } if (tall) { const r = X > cx; return `M${r ? p.x + p.w : p.x} ${cy}H${X - (r ? 12 : -12)}Q${X} ${cy} ${X} ${cy + 12}V${q.y}`; } const d = Y > cy; return `M${p.x + p.w} ${cy}H${X - 12}Q${X} ${cy} ${X} ${cy + (d ? 12 : -12)}V${d ? q.y : q.y + q.h}`; };
    const P = []; for (let k = 0; k < N.length - 1; k++) if (!per || (k + 1) % per) P.push(line(R[k], R[k + 1])); let back = '';
    if (f.back) { const [a, b] = f.back, p = R[a], q = R[b]; back = tall ? `M${p.x + p.w * .7} ${p.y}V${q.y + q.h * .8 + 8}Q${p.x + p.w * .7} ${q.y + q.h * .8} ${p.x + p.w * .7 - 8} ${q.y + q.h * .8}H${q.x + q.w}` : `M${p.x} ${p.y + p.h * .72}H${q.x + q.w * .3 + 12}Q${q.x + q.w * .3} ${p.y + p.h * .72} ${q.x + q.w * .3} ${p.y + p.h * .72 - 12}V${q.y + q.h}`; }
    svg.innerHTML = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1l6 3-6 3"/></marker></defs>${P.map(d => `<path marker-end="url(#ah)" d="${d}"/>`).join('')}${back ? `<path class="bk" marker-end="url(#ah)" d="${back}"/>` : ''}`; };
  const ro = new ResizeObserver(draw); ro.observe(box); document.fonts?.ready.then(() => box.isConnected && draw()); return () => ro.disconnect();
}
const MEA = m => `<ul class="mea">${m.rows.map(([t, s, v, ok, w], k) => ok === 1 ? `<li class="a ok" style="--i:${k * 2}"><span><b>${t}</b><small>${s}</small></span><em>${v}</em></li>` : `<li class="a" style="--i:${k * 2}"><span><b>${t}</b><small>${s}</small></span><em>${ok || w || 'To be confirmed'}</em></li>`).join('')}</ul>`;

function deck(c, p) {
  const S = p === 'story' ? c.story.map((x, i) => ({ ...x, c: i })) : [...c.research.map(x => ({ ...x, c: 0 })), ...c.decisions.map((x, i) => ({ ...x, c: 1, dec: i + 1 })), { ...c.flow, c: 2, flow: c.flow }, { ...c.measured, c: 3, mea: c.measured }];
  const CH = p === 'story' ? STORY : DETAIL, N = S.length;
  const box = frame(c, 'deck ' + p, p === 'story' ? 'The story' : 'The detail', `<div class="chap">${CH.map(([t, s], k) => `<button type="button" data-c="${k}"><span class="dk">${t}</span><span class="mo">${s}</span><span class="sgs">${S.map((x, i) => x.c === k ? `<i data-k="${i}"><u></u></i>` : '').join('')}</span></button>`).join('')}</div><div class="stage" data-case="${c.id}"></div><div class="tx"></div>${CTL(`<button type="button" class="btn" data-play></button>`)}`);
  const stage = $('.stage'), tx = $('.tx'); let i = -1, t = 0, off = [], playing = false, cover = p === 'story';
  const clean = () => { clearTimeout(t); off.forEach(f => f && (f.stop ? f.stop() : f())); off = []; };
  const buttons = () => { const b = $('[data-play]'), n = $('[data-n]'), back = $('[data-p]'), e = i === N - 1 && AFTER[p](c), play = cover && !still.matches;
    back.hidden = cover; back.disabled = !i; b.hidden = !(play || playing); b.className = 'btn ' + (play ? 'pr' : 'q'); b.innerHTML = play ? I('play') + 'Play the story' : 'Pause'; n.className = 'btn ' + (play ? '' : 'pr'); n.innerHTML = NEXT(e ? e[1] : 'Next'); box.classList.toggle('run', playing); box.classList.toggle('cover', cover); };
  function go(n, o = {}) {
    n = Math.max(0, Math.min(N - 1, n)); clean(); const s = S[n], back = n < i, r = DRAW[c.id][s.d]; i = n; cover = !!o.cover; if (small.matches && !cover) sumOpen(false);
    stage.className = 'stage' + (r?.full ? ' full' : '') + (s.dec ? ' plate' : '') + (cover ? ' rest' : '') + (s.flow || s.mea ? ' sheet1' : '');
    stage.innerHTML = s.dec ? `<div class="hst"></div>${s.was ? '<div class="sws"><button type="button" data-w="0">Before</button><button type="button" data-w="1">After</button></div>' : ''}` : `<div class="z ${back ? 'bk' : ''}">${s.flow ? SCH(s.flow) : s.mea ? MEA(s.mea) : scene(r)}</div>`; if (r?.by || r?.init === 'pins') stage.append(credit(r.by || 'dive'));
    tx.innerHTML = `<h2>${s.h}${s.dec ? '' : '.'.slice(/[.?]$/.test(s.h) ? 1 : 0)}</h2>${s.dec ? `<dl class="dec"><div><dt>What I saw</dt><dd>${s.saw}</dd></div><div><dt>What I chose</dt><dd>${s.chose}</dd></div><div class="tbc"><dt>What I discarded, and its cost</dt><dd>To be confirmed</dd></div></dl>` : `<p>${s.p}</p>`}${s.note ? `<p class="nt">${s.note}</p>` : ''}${s.tools ? `<div class="tools">${s.tools.map(([k, n]) => `<span>${logo(k)}${n}</span>`).join('')}</div>` : ''}`;
    tx.classList.remove('in'); void stage.offsetWidth; tx.classList.add('in');
    $$('.chap button').forEach((b, k) => k === s.c ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    const ms = s.ms || 5000; $$('.sgs i').forEach(x => { x.className = +x.dataset.k < i ? 'was' : +x.dataset.k === i && !cover ? 'now' : ''; x.style.setProperty('--d', ms + 'ms'); });
    if (s.dec) { const m = Engine.mount($('.hst', stage), c.id, { near: true, state: { ...APPS[c.id].screens[(s.was || s.now).screen].st, ...(s.was && !still.matches ? s.was : s.now) } }), B = $$('[data-w]', stage); let w; off.push(m, () => clearTimeout(w));
      const set = v => { clearTimeout(w); const x = v ? s.now : s.was; m.set({ ...APPS[c.id].screens[x.screen].st, ...x }, !v); B.forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === +v)); };
      if (s.was) { if (still.matches) set(1); else { B[0].setAttribute('aria-pressed', true); B[1].setAttribute('aria-pressed', false); w = setTimeout(() => set(1), 2200); } B.forEach(b => b.addEventListener('click', () => set(+b.dataset.w))); } }
    else { off.push(...stills(stage)); if (!cover) $$('video', stage).forEach(v => { v.muted = true; still.matches || v.play().catch(() => {}); }); if (s.flow) off.push(wire(s.flow, $('.sch', stage))); else if (r?.init) off.push(INIT[r.init](stage.firstChild)); else if (!cover) off.push(count(stage)); }
    if (playing) t = setTimeout(() => { if (i < N - 1) go(i + 1); else { playing = false; buttons(); } }, ms);
    buttons();
  }
  const halt = () => { if (playing) { playing = false; clearTimeout(t); buttons(); } };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('pin' in d) return halt();
    if (d.c) { halt(); go(S.findIndex(x => x.c === +d.c)); } if ('p' in d) { halt(); go(i - 1); } if ('n' in d) { halt(); if (i === N - 1) location.hash = AFTER[p](c)[0]; else go(i + 1); }
    if ('play' in d) { if (playing) halt(); else { playing = true; go(0); $('[data-play]').focus({ preventScroll: true }); } } });
  let x0 = null; stage.addEventListener('pointerdown', e => x0 = [e.clientX, e.clientY]); stage.addEventListener('pointerup', e => { if (!x0) return; const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { halt(); go(i + (dx < 0 ? 1 : -1)); } });
  onKey = k => { if (k === 'ArrowRight' || k === 'ArrowLeft') { halt(); go(i + (k === 'ArrowRight' ? 1 : -1)); return true; } };
  keep(clean); if (cover && innerHeight > 740) sumOpen(true); go(0, { cover });
}

/* ---------- Try it: the same flow on a phone or on the web, with Next inside the frame ---------- */
function tryit(c) {
  const F = c.tries.map(k => APPS[c.id].feats[k]), N = F.length; let g = null, f = 0;
  const box = frame(c, 'tri1', 'Try it', `<div class="tx">${INDEX([['', F.map(x => x.t)]], 'What to try')}<ul class="does dk"></ul><div class="sw3 dv" role="group" aria-label="See it on">${[['phone', 'Phone', 'device-mobile'], ['web', 'Web', 'monitor']].map(([k, t, i]) => `<button type="button" data-f="${k}" aria-label="${t}">${I(i)}<span>${t}</span></button>`).join('')}</div></div><div class="stage plate"><div class="hst live"></div></div><div class="ctl"><button type="button" class="btn" data-s>Show me</button><a class="btn" href="${AFTER.try(c)[0]}">${NEXT(AFTER.try(c)[1])}</a><button type="button" class="ib" data-snd></button></div>`);
  const host = $('.hst'); let dev = APPS[c.id].dev === 'phone' ? 'phone' : 'web';
  const snd = () => { const b = $('[data-snd]'); b.innerHTML = I(Sound.on ? 'speaker-high' : 'speaker-slash'); b.setAttribute('aria-label', Sound.on ? 'Turn the sound off' : 'Turn the sound on'); };
  const paint = (i, x, { lost, over }) => { const b = $('.ctl [data-s]'); b.textContent = lost || over ? 'Start again' : 'Show me'; b.disabled = !lost && !over && !x.tap; box.classList.toggle('done', over); };
  /* The same flow in two frames. Inside the frame: one line about the screen, and Next. At the end, Continue opens the next flow. */
  function open(n) { f = n; g?.stop(); g = Engine.guide(host, c.id, F[n].show, { onStep: paint, force: dev, last: n < N - 1 ? 'Continue' : 'See the UI', onEnd: () => { if (f === N - 1) location.hash = AFTER.try(c)[0]; else { open(f + 1); $('.gn', host).focus({ preventScroll: true }); } } });
    $('.does').innerHTML = F[n].does.map(d => `<li>${d}</li>`).join(''); mark(n); $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === dev)); }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; const d = b.dataset; if (d.i) open(+d.i); if (d.f && d.f !== dev) { dev = d.f; open(f); } if ('s' in d) b.textContent === 'Start again' ? g.again() : g.show(); if ('snd' in d) { Sound.toggle(); snd(); } });
  $('.pick select').addEventListener('change', e => open(+e.target.value));
  finger($('.stage')); snd(); keep(() => g?.stop()); open(0); need3D(c.id).then(ok => { if (ok && host.isConnected) g.refresh(); });
}

/* ---------- UI: the screens, the parts, the map ---------- */
const UI = [['', 'Screens'], ['system', 'System'], ['map', 'Map']];
const SW = (c, v) => `<nav class="sw3" aria-label="UI">${UI.map(([k, t]) => `<a href="${to(c, 'ui')}${k && '-' + k}" ${k === v ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const groups = app => { const G = new Map(); for (const [id, s] of Object.entries(app.screens)) { G.has(s.g) || G.set(s.g, []); G.get(s.g).push(id); } return G; };
let jump = null;
function screens(c) {
  const app = APPS[c.id], G = groups(app), ids = [...G.values()].flat(), N = ids.length, st = s => ({ ...app.screens[s].st, screen: s });
  const box = frame(c, 'ui1', 'The screens', `<div class="tx">${SW(c, '')}${INDEX([...G].map(([g, a]) => [g, a.map(s => app.screens[s].t)]), 'Screen')}</div><div class="stage plate"><div class="hst live"></div></div>${CTL()}`);
  let at = 0; const paint = s => { at = ids.indexOf(s.screen); mark(at, N, c, 'ui'); if (at === N - 1) $('[data-n]').innerHTML = NEXT('The system'); };
  const m = keep(Engine.mount($('.hst'), c.id, { live: true, state: st(jump || app.start.screen), onChange: paint })); jump = null;
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; if (b.dataset.i) m.set(st(ids[b.dataset.i])); if ('p' in b.dataset && at) m.set(st(ids[at - 1]), true); if ('n' in b.dataset) at === N - 1 ? location.hash = to(c, 'ui') + '-system' : m.set(st(ids[at + 1])); });
  $('.pick select').addEventListener('change', e => m.set(st(ids[e.target.value])));
  finger($('.stage')); need3D(c.id).then(ok => { if (ok && m.host.isConnected) m.set(m.state); });
}

/* Which screen leads to which one, read from the prototype itself. */
function links(app) {
  const E = {}; for (const [id, s] of Object.entries(app.screens)) {
    const set = new Set(), scan = t => { for (const m of t.matchAll(/\bgo ([a-z0-9]+)/g)) if (app.screens[m[1]] && m[1] !== id) set.add(m[1]); };
    scan(s.v.toString()); s.auto && scan(s.auto[1]);
    const d = document.createElement('div'); d.innerHTML = s.v({ ...app.start, ...s.st, screen: id }); $$('[data-a]', d).forEach(b => b.closest('nav,.sidebar,.dock,.tabs') || b.classList.contains('back') || scan(b.dataset.a));
    $$('.back', d).forEach(b => { const x = b.dataset.a.slice(3); set.delete(x); }); E[id] = [...set];
  } return E;
}
function map(c) {
  const app = APPS[c.id], G = groups(app), E = links(app); let on = app.start.screen;
  const box = frame(c, 'map1', 'The map of screens', `<div class="tx">${SW(c, 'map')}<div class="dt dk"><div class="hst"></div><h2 aria-live="polite"></h2><dl></dl></div></div><div class="stage lanes" tabindex="0" aria-label="Map of screens"><div class="in"><svg class="e dk" aria-hidden="true"></svg>${[...G].map(([g, a]) => `<div class="lane"><h3>${g}</h3>${a.map(s => `<button type="button" class="nd" data-s="${s}">${app.screens[s].t}</button>`).join('')}</div>`).join('')}</div></div><div class="ctl"><button type="button" class="btn dk" data-o>Open this screen</button><button type="button" class="btn mo" data-g="-1">Back</button><button type="button" class="btn pr" data-n>${NEXT('See the detail')}</button></div>`);
  const inn = $('.lanes .in'), svg = $('svg.e'), L = $('.lanes'), lanes = $$('.lane'), st = s => ({ ...app.screens[s].st, screen: s });
  const m = small.matches ? null : keep(Engine.mount($('.dt .hst'), c.id, { state: st(on) }));
  const draw = () => { if (small.matches) return; const r = e => ({ x: e.offsetLeft + e.offsetParent.offsetLeft * (e.offsetParent !== inn), y: e.offsetTop + e.offsetParent.offsetTop * (e.offsetParent !== inn), w: e.offsetWidth, h: e.offsetHeight }); let cold = '', hot = '';
    svg.setAttribute('width', inn.scrollWidth); svg.setAttribute('height', inn.scrollHeight);
    for (const a in E) for (const b of E[a]) { const p = r($(`.nd[data-s="${a}"]`, inn)), q = r($(`.nd[data-s="${b}"]`, inn)), h = a === on || b === on; let d;
      if (Math.abs(p.x - q.x) < 20) { const dn = q.y > p.y, gap = dn ? q.y - p.y - p.h : p.y - q.y - q.h; if (gap < 40) { const x = p.x + p.w / 2; d = `M${x} ${dn ? p.y + p.h : p.y}V${dn ? q.y : q.y + q.h}`; } else { const x = p.x + p.w, k = Math.min(28, 10 + gap * .06); d = `M${x} ${p.y + p.h / 2}C${x + k} ${p.y + p.h / 2} ${x + k} ${q.y + q.h / 2} ${x} ${q.y + q.h / 2}`; } }
      else { const R = q.x > p.x, x = R ? p.x + p.w : p.x, X = R ? q.x : q.x + q.w, k = (X - x) / 2; d = `M${x} ${p.y + p.h / 2}C${x + k} ${p.y + p.h / 2} ${X - k} ${q.y + q.h / 2} ${X} ${q.y + q.h / 2}`; }
      h ? hot += `<path class="hot" marker-end="url(#ae)" d="${d}"/>` : cold += `<path d="${d}"/>`; }
    svg.innerHTML = '<defs><marker id="ae" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1l6 3-6 3" style="stroke:var(--ink);stroke-width:1.6"/></marker></defs>' + cold + hot; };
  const names = a => a.length ? a.map(k => app.screens[k].t).join(', ') : 'The main menu';
  const pick = s => { on = s; const go = E[s], fr = Object.keys(E).filter(k => E[k].includes(s)); $$('.nd').forEach(b => { const k = b.dataset.s; b.className = 'nd' + (k === s ? ' on' : go.includes(k) ? ' to' : fr.includes(k) ? ' fr' : ''); b.setAttribute('aria-pressed', k === s); }); $('.dt h2').textContent = app.screens[s].t; $('.dt dl').innerHTML = `<dt>Comes from</dt><dd>${names(fr)}</dd><dt>Goes to</dt><dd>${names(go)}</dd>`; m?.set(st(s)); draw(); };
  const show = () => { jump = on; location.hash = to(c, 'ui'); };
  /* on a phone, one group of screens at a time */
  const k = () => Math.round(L.scrollLeft / (lanes[1]?.offsetLeft - lanes[0].offsetLeft || 1)), foot = () => { if (!small.matches) return; const n = k(); $('[data-g]').disabled = !n; $('[data-n]').innerHTML = NEXT(n >= lanes.length - 1 ? 'See the detail' : 'Next'); };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { if (small.matches) { on = b.dataset.s; show(); } else pick(b.dataset.s); } if ('o' in b.dataset) show(); const n = k(), mv = x => L.scrollTo({ left: lanes[x].offsetLeft - lanes[0].offsetLeft, behavior: smooth() }); if ('g' in b.dataset && n) mv(n - 1); if ('n' in b.dataset) small.matches && n < lanes.length - 1 ? mv(n + 1) : location.hash = AFTER.ui(c)[0]; });
  L.addEventListener('scroll', foot, { passive: true }); const ro = new ResizeObserver(draw); ro.observe(inn); keep(() => ro.disconnect()); const re = () => route(true); small.addEventListener('change', re); keep(() => small.removeEventListener('change', re)); document.fonts?.ready.then(() => svg.isConnected && draw()); pick(on); foot();
}

/* The design system: one part at a time, in the colors and the type of the case. */
const DSID = { blockchain: 'blockchains' };
const HEAD = { ey: 'Overpass, a free relative of the type EY uses.', chek: 'DM Sans. The amount is always the largest thing.', dollarcity: 'The type of the device, in the way of Ant Design.', customs: 'Inter, as in the PrimeNG parts of the project.', blockchain: 'Sora, wide and round.', darwoft: 'Bricolage Grotesque for titles, Hanken Grotesk for reading.' };
const KITS = ['button', 'option', 'field', 'choice', 'segmented', 'stepper', 'table', 'tag', 'message', 'dialog']; // every case already has its own version of these
const OWN = { chek: ['paycard', 'summary'], customs: ['pass'], dollarcity: ['video'], blockchain: ['media'], ey: ['checklist'], darwoft: [] };
function system(c) {
  const id = c.id, D = DS.C.filter(x => x[1] === 'One product' ? OWN[id].includes(x[0]) : !KITS.includes(x[0])), K = document.createElement('div'); K.innerHTML = KIT(id, c.name).html;
  const TK = [['--accent', 'Main'], ['--bg', 'Background'], ['--surface', 'Surface'], ['--ink', 'Text'], ['--ink-2', 'Second text'], ['--line', 'Line'], ['--tint', 'Soft'], ['--ok', 'Good'], ['--warn', 'Careful'], ['--bad', 'Stop'], ['--info', 'Note']];
  const used = () => [...new Set(Object.values(APPS[id].screens).map(s => s.v({ ...APPS[id].start, ...s.st })).join('').match(/data-i="[a-z-]+"/g) || [])].map(x => x.slice(8, -1));
  const base = [['Color', 'The same roles in every case. Each case brings its own values.', () => `<div class="cols">${TK.map(([k, t]) => `<span><i style="background:var(${k})" data-k="${k}"></i>${t}<code></code></span>`).join('')}</div>`], ['Type', HEAD[id], () => `<p class="t1">${c.name}</p><p class="t2">$1,000,000</p><p>Text for reading, 16.</p><p class="t3">A detail, 14.</p>`],
    ['Corners and space', 'Four corners and six steps of space.', () => `<div class="rad">${['s', 'm', 'l', 'pill'].map(k => `<i style="border-radius:var(--r-${k})"></i>`).join('')}</div><div class="spc">${[1, 2, 3, 4, 5, 6].map(k => `<i style="width:calc(var(--s${k})*3)"></i>`).join('')}</div>`], ['Motion', 'Things that grow bounce a little. With reduced motion, nothing moves.', () => '<div class="mot"><i></i></div>'], ['Icons', 'Phosphor, one weight. These are the ones that the product uses.', () => `<div class="ios">${used().map(i => I(i)).join('')}</div>`]];
  const own = [...K.children].map(a => [$('h3', a).textContent, a]), sh = D.map(x => [x[2], x]);
  const P = [...base.map(x => [x[0], () => `<article><h3>${x[0]}</h3><p class="t3">${x[1]}</p>${x[2]()}</article>`]), ...own.map(([t, a]) => [t, () => a.outerHTML]), ...sh.map(([t, x], k) => [t, () => `<article><h3>${x[2]}</h3><p class="t3">${x[3]}</p><div class="sp">${x[6].replace(/\$(?=[a-z])/g, 'd' + k + '-')}</div><p class="t3 ru">${x[5]}</p></article>`])], N = P.length;
  const box = frame(c, 'sys1', 'The design system', `<div class="tx">${SW(c, 'system')}${INDEX([['Shared tokens', base.map(x => x[0])], ['Only in ' + c.name, own.map(x => x[0])], ['Shared parts', sh.map(x => x[0])]], 'Part')}</div><div class="stage dsb" tabindex="0" role="region" aria-label="The part" data-ds="${DSID[id] || id}"></div>${CTL()}`), A = $('.dsb'); let at = 0;
  const hex = v => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = v; x.fillRect(0, 0, 1, 1); return '#' + [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join(''); };
  function open(n) { at = n; A.innerHTML = P[n][1](); A.scrollTop = 0; mark(n, N, c, 'ui'); if (n === N - 1) $('[data-n]').innerHTML = NEXT('The map'); const a = A.firstChild; $$('[data-k]', a).forEach(i => i.parentNode.querySelector('code').textContent = hex(getComputedStyle(i).backgroundColor)); $$('form', a).forEach(f => f.addEventListener('submit', e => f.method === 'dialog' || e.preventDefault())); $$('a[href]', a).forEach(l => l.addEventListener('click', e => e.preventDefault())); if (a.dataset.kit) kitOn(a); }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.dsb')) return; if (b.dataset.i) open(+b.dataset.i); if ('p' in b.dataset && at) open(at - 1); if ('n' in b.dataset) at === N - 1 ? location.hash = to(c, 'ui') + '-map' : open(at + 1); });
  $('.pick select').addEventListener('change', e => open(+e.target.value)); open(0);
}

/* ---------- home: choose how to look, then choose a case ---------- */
let shown = null;
const VIEW = {
  story: (c, h) => { h.innerHTML = `<div class="stage rest ${DRAW[c.id][c.story[0].d].full ? 'full' : ''}" data-case="${c.id}"><div class="fit"><div class="z">${scene(DRAW[c.id][c.story[0].d])}</div></div></div>`; const f = $('.fit', h), fit = () => { const W = h.clientWidth, k = W / (W < 300 ? 400 : 620); f.style.cssText = `width:${W / k}px;height:${h.clientHeight / k}px;transform:scale(${k})`; }; const ro = new ResizeObserver(fit); ro.observe(h); fit(); const v = $('video', h); return { play() { v && v.play().catch(() => {}); h.firstChild.classList.remove('rest'); }, rest() { v && v.pause(); h.firstChild.classList.add('rest'); }, stop() { ro.disconnect(); } }; },
  try: (c, h) => { h.innerHTML = '<div class="host"></div>'; const s = Engine.showcase(h.firstChild, c.id, APPS[c.id].mini, { mini: true }); return { play: () => s.play(), rest: () => s.pause(), stop: () => s.stop() }; },
  ui: (c, h) => { h.innerHTML = `<div class="spec" data-ds="${DSID[c.id] || c.id}"><b>Aa</b><div>${['--accent', '--accent-2', '--ink', '--tint', '--ok', '--bad'].map(k => `<i style="background:var(${k})"></i>`).join('')}</div><div class="host"></div></div>`; const m = Engine.mount($('.host', h), c.id, { state: APPS[c.id].mini[0].st }); return { stop: () => m.stop() }; },
  detail: (c, h) => { h.innerHTML = `<div class="fact"><b>${c.big[0]}</b><span>${c.big[1]}</span></div>`; return { stop() {} }; }
};
function home(p) {
  const fresh = !$('.home');
  if (fresh) { main.innerHTML = `<div class="home"><header><h1>I find where people <u style="--u:#e05c4a">stop</u>, <u style="--u:#22d4c8">fix</u> it, and <u style="--u:#9b6cff">measure</u> again.</h1><p>Senior product designer, remote.<span class="dk"> In Spanish and in English.</span></p></header><nav class="how dk" aria-label="How do you want to see the work?">${PATHS.map(([k, t, , d]) => `<a href="#${k}" data-k="${k}"><b>${t}</b><span>${d}</span></a>`).join('')}</nav><p class="say1 mo" aria-live="polite"></p><div class="grid">${CASES.map(c => `<a class="pj ${APPS[c.id].dev === 'phone' ? 'ph' : ''}" data-id="${c.id}" style="--pl:${c.plate};--on:${c.on}"><span class="pv" aria-hidden="true"></span><span class="cp"><b>${c.name}</b><span>${c.kind}</span></span></a>`).join('')}</div></div>`; shown = null; }
  $$('.how a').forEach(a => a.dataset.k === p ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); const P = PATHS.find(x => x[0] === p); $('.say1').textContent = P[3] + '.';
  if (shown === p) return; shown = p; live.forEach(x => x.stop ? x.stop() : x()); live = []; let one = null;
  const V = $$('.pj').map((a, i) => { const c = CASES[i]; a.href = to(c, p); a.dataset.view = p; const v = keep(VIEW[p](c, $('.pv', a))); let t; a.onpointerenter = e => { if (e.pointerType !== 'mouse' || still.matches) return; clearTimeout(t); one && one !== v && one.rest?.(); one = v; v.play?.(); }; a.onpointerleave = e => { if (e.pointerType === 'mouse') t = setTimeout(() => v.rest?.(), 70); }; a.onfocus = () => { if (!still.matches && a.matches(':focus-visible')) v.play?.(); }; a.onblur = () => v.rest?.(); keep(() => clearTimeout(t)); return v; });
  /* on a phone nobody hovers: each preview moves once, one after the other */
  if (small.matches && !still.matches && V[0].play) { let k = 0, t; const turn = () => { V[k - 1]?.rest(); if (k === V.length) return; V[k++].play(); t = setTimeout(turn, 3200); }; t = setTimeout(turn, 700); keep(() => clearTimeout(t)); }
}
function work() {
  main.innerHTML = `<div class="pg"><h1>Six steps. Then I start again.</h1><ol class="wk">${METHOD.map(([k, h, p, , L], n) => `<li style="--pl:${CASES[n].plate};--on:${CASES[n].on}"><i>${n + 1}</i><div><h2>${k}</h2><p>${h} ${p}</p><div class="tools">${L.map(([l, t]) => `<span>${logo(l)}${t}</span>`).join('')}</div></div></li>`).join('')}</ol><p class="ctl"><a class="btn pr" href="${to(CASES[0], 'detail')}">${NEXT('See it in a case')}</a></p></div>`;
}
function about() {
  const X = [['Senior product designer', 'Darwoft', 'October to December 2026'], ['Senior UX and product strategist', 'Globant: Ernst & Young, Blockchains Inc.', '2023 to 2026'], ['Product designer', 'Applaudo Studios: DollarCity, Chek, Customs El Salvador', '2021 to 2025'], ['Product designer', 'Taxsynapse: three government products in Argentina', '2021 to 2022']];
  main.innerHTML = `<div class="pg"><h1>I find where people stop, design the change, and measure again.</h1><div class="ab"><div><p>I have worked 6 years in fintech, enterprise, retail and government products. I am Guatemalan, I live in Córdoba, Argentina, and I work remotely in Spanish and in English.</p>${MAIL}<p class="mail"><a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">GitHub</a><a class="btn" href="#work">How I work</a><a class="btn" href="#credits">Photo credits</a></p></div><ul class="xp" aria-label="Experience">${X.map(([a, b, c]) => `<li><b>${a}</b><small>${c}</small><small>${b}</small></li>`).join('')}</ul></div></div>`;
  copyOn();
}

/* ---------- CV: only facts that Federico confirmed. What is still open is not here. ---------- */
const JOBS = [
  ['Senior Product Designer', 'Darwoft', 'October 2026 to December 31, 2026', 'Remote', [['Fintech company, name withheld', 'brain', [
    'Led a UX audit of an internal conversational AI platform for employees. It is a guided assistant for tickets, development work and daily tasks, connected to Slack, Notion, Google Workspace, ClickUp, GitHub and BigQuery.',
    'Designed the integration model for internal tools: a WhatsApp chat and the company’s own app, with the operations customers rely on.',
    'Worked on the internal tool that handles customer support cases, and planned credit products for a digital bank.',
    'Drove the unification of design systems across these products.']]]],
  ['Senior UX and Product Strategist', 'Globant', 'September 2023 to October 10, 2026', 'Hybrid', [
    ['Ernst & Young, EY Fabric. October 2024 to October 2026', 'ey', [
      'Began with end-to-end research on 90+ internal developer assets, and UI audits on key consumption journeys.',
      'Sole Pendo practitioner on the XDA team. Instrumented a shared catalog of 300+ items end to end.',
      'Designed from measured findings, shipped UI with Figma Make, Replit and Factory.ai, and measured again in Pendo: the exit rate at the Configure step fell by about 45 percentage points.',
      'Average item quality score: more than 48 points higher after the changes.',
      'Tax platform: worked on a new AI-powered platform for EY’s Tax practice, with a multidisciplinary team. I owned the design system and the requirements.',
      'Set up Qualtrics and Pendo for funnels, usage and feedback during a platform migration.']],
    ['Blockchains Inc., a 3D map you can visit. September 2023 to September 2024', 'blockchain', [
      'Took mobile-first experiences to desktop, and prototyped a 2D and 3D map feature. The client tested it and validated it.',
      'Designed how to place a point of interest in a live 3D city, publish media, and connect the owner with the visitor. Figma, Spline, Unity and Three.js.']]]],
  ['Product Designer, external consultant', 'Applaudo Studios', 'September 2021 to July 2025', 'Remote', [
    ['DollarCity and Dollarama, store surveillance', 'dollarcity', ['Redesigned the work of telemarketers and fraud reviewers, with contextual inquiry and usability tests. Defined 4 user roles: reviewer, senior, auditor and directive.']],
    ['Chek (Banco Ripley), digital wallet', 'chek', ['Led 4 designers on the launch of the virtual credit card. Built the event funnels, with 11 events instrumented before the launch, and extended the design system across 10+ features.']],
    ['General Directorate of Customs, El Salvador', 'customs', ['Digitized 50+ manual processes into a first version that led to an expansion of about $500K. Managed 5 designers and applied the PrimeNG design system in Figma.']],
    ['Forecast, workforce platform', '', ['Designed workforce modules inside an established design system.']]]],
  ['Product Designer', 'Taxsynapse', 'March 2021 to October 2022', 'Remote', [['Government products in Buenos Aires, Jujuy and Misiones', '', ['Led the design of 3 government SaaS products, with one design system and usability tests against public-sector standards.']]]]
];
const RES = [['About 45 points', 'lower exit rate at the Configure step', 'ey-detail'], ['More than 48 points', 'higher average quality of an item', 'ey-detail'], ['50+ processes', 'from paper to digital, in customs', 'customs-detail'], ['About $500K', 'expansion after the first version', 'customs-detail']];
const SKILL = [['Product design', 'UX strategy, usability testing, journey mapping, prototyping, Figma, design systems and tokens, asking for and reviewing feedback, stakeholder alignment, design leadership.'], ['Behavioral analytics', 'Pendo instrumentation, Qualtrics, funnel analysis. I connect raw analytics to a defined design system and component library.'], ['Engineering and AI tools', 'Claude Code every day, Codex, Cursor. Git and GitHub: branches, commits and pull requests. AI agents for work with many steps. HTML, CSS and JavaScript. Figma Make, Replit, Factory.ai, v0, Bolt.'], ['3D and spatial interfaces', 'Spline, Unity, Three.js.']];
const MAIL = '<div class="mail"><code>fedemon16i@gmail.com</code><button type="button" class="btn" data-copy>Copy</button></div>';
const copyOn = () => $('[data-copy]').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); b.textContent = 'Copied'; } catch (x) { getSelection().selectAllChildren($('.mail code')); b.textContent = 'Selected. Copy it.'; } });
function cv() {
  main.innerHTML = `<article class="pg cvp"><header><h1>Federico Monroy</h1><p class="lead">Senior Product Designer. UX strategy, behavioral analytics, design systems.</p><p class="mut">Córdoba, Argentina. Remote. Spanish: native. English: C2.</p>${MAIL}<p class="mail"><a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">GitHub</a></p></header>
  <section class="sm"><h2>Summary</h2><p>6 years shipping products in fintech, enterprise, retail and government. I find where people drop off, with research and behavioral analytics. I design the change, and I measure again after the release. I work in code with product and engineering. Open to remote and LATAM contractor roles.</p></section>
  <section><h2 class="vh">Selected results</h2><ul class="rs">${RES.map(([b, s, h]) => `<li><a href="#${h}"><b>${b}</b><span>${s}</span></a></li>`).join('')}</ul></section>
  <div class="cvg"><section><h2>Experience</h2><ol class="jb">${JOBS.map(([r, co, d, w, L]) => `<li><header><h3>${r}</h3><p>${co}</p><small>${d}<br>${w}</small></header><div>${L.map(([cl, k, B]) => `<section><h4>${k ? `<a href="#${k}">${cl}</a>` : cl}</h4><ul>${B.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div></li>`).join('')}</ol></section>
  <aside><section><h2>Skills</h2><dl>${SKILL.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></section><section><h2>Education</h2><p>Bachelor’s Degree in Industrial Design. National University of Córdoba, 2020.</p></section><section><h2>Certifications</h2><p>Interaction Design Foundation: UX Design, Design Thinking, HCI, User Research Methods.</p><p>HAZ! Product Design Program. Uxcel UX/UI Foundations. Design Labs Advanced UX.</p></section><section class="pdf"><h2>${I('file-text')}PDF</h2><p>The PDF version has two pages. It is sent in the chat, not from this page.</p></section></aside></div></article>`;
  copyOn();
}
/* Everybody who made a photo or a clip of this page. */
function credits() {
  const E = Object.entries(CREDITS), thumb = k => `<img src="media/${k}.webp" alt="" loading="lazy">`;
  main.innerHTML = `<div class="pg"><h1>Photos and clips.</h1><p class="lead">They are real, and other people made them. They give context. Only the DollarCity store and the border bridge show places of the real projects. Clips were cut, cropped and muted. Photos were made smaller.</p><ul class="crs">${E.map(([k, c]) => `<li>${thumb(k)}<div><b>${c.what}</b><span>${c.clip ? 'Clip' : 'Photo'} by ${c.by}</span><small>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.lic === 'Unsplash' ? 'Unsplash License' : c.lic}</a>` : c.lic}, <a href="${c.src}" target="_blank" rel="noopener">source</a></small></div></li>`).join('')}</ul></div>`;
}

/* ---------- shell ---------- */
function shell(page) {
  const was = document.activeElement?.closest('.tabbar,.top nav,.topl,.how') && document.activeElement.dataset.k, tabs = PATHS.map(([k, t, i]) => ({ k, t, i, h: cur ? to(cur, k) : '#' + k, on: page ? false : k === path })).concat({ k: 'cv', t: 'CV', i: 'identification-card', h: '#cv', on: page === cv });
  const nav = label => `<nav aria-label="${label}">${tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}>${x.t}</a>`).join('')}</nav>`;
  top.innerHTML = (cur ? `<a class="me" href="#${path}" aria-label="All cases. You are in ${cur.name}">${I('arrow-left')}<span>${cur.name}</span></a>${nav('Paths')}` : page ? `<a class="me" href="#story" aria-label="All cases">${I('arrow-left')}<span>Federico Monroy</span></a>${nav('Paths')}` : '<a class="me" href="#story">Federico Monroy</a><span class="topl"><a class="btn q dk" href="#cv" data-k="cv">CV</a><a class="btn q" href="#about">About<span class="dk">and contact</span></a></span>') + `<button type="button" class="ib" data-theme-b aria-label="${dark() ? 'Use light mode' : 'Use dark mode'}">${I(dark() ? 'sun' : 'moon')}</button>`;
  bar.innerHTML = tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}><i>${I(x.i)}</i>${x.t}</a>`).join('');
  return was && ($$(`[data-k="${was}"]`).find(e => e.offsetParent));
}
function route(first) {
  let [id, v = '', sub = ''] = (location.hash.slice(1) || 'story').split('-'); if (id === 'main') return; if (id === 'darwoft') id = 'brain'; if (OLD[v]) [v, sub = ''] = OLD[v].split('-');
  cur = CASES.find(c => c.go === id) || null; const page = !cur && ({ about, work, cv, credits })[id]; if (cur) path = PATHS.some(p => p[0] === v) ? v : 'story'; else if (!page) path = PATHS.some(p => p[0] === id) ? id : 'story';
  const stay = !cur && !page && $('.home'); if (!stay) { wipe(); shown = null; }
  cur ? document.body.dataset.case = cur.id : delete document.body.dataset.case; document.body.style.cssText = cur ? `--pl:${cur.plate};--on:${cur.on}` : '';
  const f = shell(page); if (!stay) scrollTo(0, 0);
  if (page) page(); else if (!cur) home(path); else if (path === 'try') tryit(cur); else if (path === 'ui') (sub === 'system' ? system : sub === 'map' ? map : screens)(cur); else deck(cur, path);
  if (first !== true) (f || main).focus({ preventScroll: true });
}
top.addEventListener('click', e => { if (!e.target.closest('[data-theme-b]')) return; root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (x) {} const b = $('[data-theme-b]'); b.innerHTML = I(dark() ? 'sun' : 'moon'); b.setAttribute('aria-label', dark() ? 'Use light mode' : 'Use dark mode'); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('keydown', e => { if (onKey && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest('input,select') && onKey(e.key)) e.preventDefault(); });
addEventListener('hashchange', () => route()); route(true);
})();
