/* The page. One home, and four paths that are the same in every case: Story, Try it, UI, Detail.
   A case opens with a short film: an animation, with its own frame and label. Then the product is the show: the real flows, on the main stage.
   Two rules keep them apart. A film never has a device frame or a capture. A screen always has them, and it says Product. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), top = $('#top'), bar = $('#tabbar'), root = document.documentElement;
const PATHS = [['story', 'Story', 'book-open', 'An animation, then the product'], ['try', 'Try it', 'hand-tap', 'Step by step'], ['ui', 'UI', 'palette', 'Screens, system, map'], ['detail', 'Detail', 'list-checks', 'Research, decisions, numbers']];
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
const stills = r => $$('[data-m]', r).map(h => { const st = JSON.parse(h.dataset.st), id = h.dataset.m; return Engine.mount(h, id, { state: { ...APPS[id].screens[st.screen].st, ...st }, born: false }); });
const NEXT = t => t + I('arrow-right'), SI = ['warning', 'user', 'trend-up'];

/* ---------- what every path shares ---------- */
const SUM = c => `<div class="sum"><dl>${['Problem', 'My role', 'Result'].map((t, i) => `<div class="${i === 2 ? 'res' : ''}"><dt>${I(SI[i])}${t}</dt><dd>${KEY(c.sum[i])}</dd></div>`).join('')}</dl><button type="button" class="mo" data-sum aria-expanded="false" aria-label="Problem and role">${I('caret-down')}</button></div>`;
const frame = (c, p, name, inner, under) => { if (under) { under.insertAdjacentHTML('beforeend', `<section class="case ${p} show" id="product" aria-label="${c.name}, the product">${inner}</section>`); return under.lastChild; } main.innerHTML = `<section class="case ${p}" aria-label="${c.name}, ${name}"><h1 class="vh">${c.name}. ${name}</h1>${SUM(c)}${inner}</section>`; const s = $('.sum'); Read.terms(s); s.addEventListener('click', e => { if (e.target.closest('[data-sum]')) sumOpen(!s.classList.contains('open')); }); return $('.case'); };
const sumOpen = v => { $('.sum').classList.toggle('open', v); $('[data-sum]').setAttribute('aria-expanded', v); };
const CTL = (x = '') => `<div class="ctl"><button type="button" class="btn" data-p>Back</button><button type="button" class="btn pr" data-n>${NEXT('Next')}</button>${x}</div>`;
/* An index: a list on a wide screen, one menu on a phone. */
const INDEX = (groups, label) => { let k = 0; return `<div class="ix dk" role="group" aria-label="${label}">${groups.map(([g, a]) => `${g ? `<h2>${g}</h2>` : ''}${a.map(t => `<button type="button" data-i="${k++}">${t}</button>`).join('')}`).join('')}</div><label class="pick mo"><span class="vh">${label}</span><select id="pick-${label.toLowerCase().replace(/\W+/g, '-')}">${(k = 0, groups.map(([g, a]) => { const o = a.map(t => `<option value="${k++}">${t}</option>`).join(''); return g ? `<optgroup label="${g}">${o}</optgroup>` : o; }).join(''))}</select>${I('caret-down')}</label>`; };
const mark = (n, N, c, p) => { $$('.ix [data-i]').forEach(b => { const o = +b.dataset.i === n; b.classList.toggle('on', o); o ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }); const l = $('.ix .on'), x = $('.ix'); if (l && x.scrollHeight > x.clientHeight) x.scrollTop = Math.max(0, l.offsetTop - x.offsetTop - x.clientHeight / 2); const s = $('.pick select'); if (s) s.value = n; if (!p) return; $('[data-p]').disabled = !n; const e = n === N - 1 && AFTER[p](c); $('[data-n]').innerHTML = NEXT(e ? e[1] : 'Next'); };
/* Like in Figma: on a phone, a circle shows where the finger is. */
const finger = s => { let f = null; const mv = e => { if (f) { const r = s.getBoundingClientRect(); f.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`; } }, up = () => { const x = f; f = null; if (x) { x.classList.add('off'); setTimeout(() => x.remove(), 260); } };
  s.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; up(); f = document.createElement('i'); f.className = 'fing'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<u></u>'; s.append(f); mv(e); }, true); s.addEventListener('pointermove', mv, true); addEventListener('pointerup', up); addEventListener('pointercancel', up); keep(() => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }); };

/* The caption, the same one in every place: "01 / Name" on the left, a measure on the right. */
const two = n => String(n).padStart(2, '0');
const CPT = (n, t, m = '', c = '') => `<div class="cpt ${c}"><span>${two(n)} / ${t}</span><span>${m}</span></div>`;
const RULE = `<div class="rule" aria-hidden="true">${'<i></i>'.repeat(12)}</div>`;
/* the flat color behind the screens of a case, its shadow, and the ink on it */
const FILM = c => `--pf:${c.film[0]};--ps:${c.film[1]};--pl2:${c.film[2]};`;
const FIELD = c => `${FILM(c)}--kt:light-dark(${c.ink2});--fd:${c.field[0]};--fs:${c.field[1]};--fi:${c.field[2]};--pl:${c.plate};--on:${c.on}`;
const REAL = k => `Product / real capture<span class="dk"> / ${CAPSIZE[k].join(' × ')}</span>`, CODE = id => id === 'blockchain' ? 'Product / live 3D, rebuilt' : 'Product / rebuilt in code<span class="dk">, not a capture</span>';
/* The marker of a flow, and the name that its frame has when it goes to Figma. */
const FIG = '<div class="cpt fig"><span><i></i><span>Ready for review in Figma</span></span><code class="dk" translate="no"></code></div>';
/* Lines keep one weight and words keep one size, whatever the size of the drawing. */
const draws = z => { const f = () => $$('.dr', z).forEach(v => { const k = Math.min(v.clientWidth / 400, v.clientHeight / 300); if (!k) return; v.style.setProperty('--k', k); v.style.setProperty('--ts', Math.min(1.06, Math.max(.62, 1.3 / k))); }); const ro = new ResizeObserver(f); ro.observe(z); f(); return () => ro.disconnect(); };

/* ---------- Story and Detail: one page at a time ---------- */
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
  const film = p === 'story', S = film ? c.story.map((x, i) => ({ ...x, c: i })) : [...c.research.map(x => ({ ...x, c: 0 })), ...c.decisions.map((x, i) => ({ ...x, c: 1, dec: i + 1 })), { ...c.flow, c: 2, flow: c.flow }, { ...c.measured, c: 3, mea: c.measured }];
  const CH = p === 'story' ? STORY : DETAIL, N = S.length;
  const box = frame(c, 'deck ' + p, p === 'story' ? 'The story' : 'The detail', `<div class="chap">${CH.map(([t, s], k) => `<button type="button" data-c="${k}"><span class="dk">${t}</span><span class="mo">${s}</span><span class="sgs">${S.map((x, i) => x.c === k ? `<i data-k="${i}"><u></u></i>` : '').join('')}</span></button>`).join('')}${film ? `<button type="button" class="go" data-prod><span>The product${I('caret-down')}</span></button>` : ''}</div><div class="stage"></div><div class="tx"></div>${CTL(`<button type="button" class="btn" data-play></button>`)}`);
  const $ = (q, r = box) => r.querySelector(q), $$ = (q, r = box) => [...r.querySelectorAll(q)], stage = $('.stage'), tx = $('.tx'); let i = -1, t = 0, off = [], playing = false, cover = p === 'story';
  const clean = () => { clearTimeout(t); off.forEach(f => f && (f.stop ? f.stop() : f())); off = []; };
  const buttons = () => { const b = $('[data-play]'), n = $('[data-n]'), back = $('[data-p]'), e = i === N - 1 && (film ? [0, 'See the product'] : AFTER[p](c)), play = cover && !still.matches;
    back.hidden = cover; back.disabled = !i; b.hidden = !(play || playing); b.className = 'btn ' + (play ? 'pr' : 'q'); b.innerHTML = play ? I('play') + 'Play' : 'Pause'; n.className = 'btn ' + (play ? '' : 'pr'); n.innerHTML = NEXT(e ? e[1] : 'Next'); box.classList.toggle('run', playing); box.classList.toggle('cover', cover); };
  function go(n, o = {}) {
    n = Math.max(0, Math.min(N - 1, n)); clean(); const s = S[n], back = n < i, r = DRAW[c.id][s.d]; i = n; cover = !!o.cover; if (small.matches && !cover) sumOpen(false);
    const draw = !s.dec && !s.flow && !s.mea; stage.className = 'stage' + (s.flow || s.mea ? ' sheet1' : '') + (draw ? ' film' : ''); const shot = s.dec && s.now.cap;
    stage.innerHTML = (draw ? `<div class="cpt"><span><i class="rec"></i>${film ? 'Story' : 'Detail'} / animation</span><span>${film ? 'Scene' : 'Note'} ${film ? i + 1 : i + 1} of ${film ? N : c.research.length}</span></div>` : '') + (draw ? '' : CPT(s.c + 1, CH[s.c][0], s.dec ? (s.was ? '' : shot ? REAL(shot) : CODE(c.id)) : s.flow ? s.flow.n.length + ' steps' : s.mea ? s.mea.rows.length + ' rows' : '')) + (s.dec ? `<div class="hst"></div>${s.was ? '<div class="sws"><button type="button" data-w="0">Before</button><button type="button" data-w="1">After</button></div>' : ''}` : `<div class="fld1"><div class="z">${s.flow ? SCH(s.flow) : s.mea ? MEA(s.mea) : scene(r)}</div></div>${draw ? '<div class="perf" aria-hidden="true"></div>' : ''}`);
    tx.innerHTML = `<h2${s.hi ? ' class="hi"' : ''}>${KEY(s.h)}${s.dec ? '' : '.'.slice(/[.?]\*?$/.test(s.h) ? 1 : 0)}</h2>${s.dec ? `<dl class="dec"><div><dt>${I('eye')}What I saw</dt><dd>${KEY(s.saw)}</dd></div><div><dt>${I('check')}What I chose</dt><dd>${KEY(s.chose)}</dd></div></dl>${Read.more('What I discarded, and its cost', KEY(s.disc ? s.disc + ' Its cost: to be confirmed' : 'to be confirmed'))}` : `<p>${KEY(s.p)}</p>`}${s.note ? Read.info(s.note[1], s.note[0]) : ''}${s.tools ? `<div class="tools">${s.tools.map(([k, n]) => `<span>${logo(k)}${n}</span>`).join('')}</div>` : ''}`;
    Read.hide(); Read.terms(tx); tx.classList.remove('in'); void stage.offsetWidth; tx.classList.add('in');
    $$('.chap button').forEach((b, k) => k === s.c ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    const ms = s.ms || 5000; $$('.sgs i').forEach(x => { x.className = +x.dataset.k < i ? 'was' : +x.dataset.k === i && !cover ? 'now' : ''; x.style.setProperty('--d', ms + 'ms'); });
    if (s.dec) { const h = $('.hst', stage), B = $$('[data-w]', stage), cap = $('.cpt > :last-child', stage); let w, m = null, sh = null; const as = Aside(h), wide = k => s.now.box && k[0] !== 'd' && h.clientWidth > 700; off.push(() => { m?.stop(); sh?.stop(); as.stop(); clearTimeout(w); });
      const set = v => { clearTimeout(w); const x = v ? s.now : s.was; B.forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === +v)); cap.innerHTML = x.cap ? REAL(x.cap) : CODE(c.id);
        if (x.cap) { m?.stop(); m = null; sh ||= Shot(h, x.cap, { box: x.box, left: wide(x.cap) }); sh.d.style.setProperty('--hd', sh.wait + 'ms'); if (wide(x.cap)) as.show({ dev: sh.d, y: () => { const r = sh.rect(); return r[1] + r[3] / 2; }, crop: { k: x.cap, box: x.box }, delay: sh.wait + 60 }); return; } sh?.stop(); sh = null; const st = { ...APPS[c.id].screens[x.screen].st, ...x }; m ? m.set(st, !v) : m = Engine.mount(h, c.id, { near: true, state: st }); };
      if (s.was) { set(still.matches ? 1 : 0); if (!still.matches) w = setTimeout(() => set(1), 3600); B.forEach(b => b.addEventListener('click', () => set(+b.dataset.w))); } else set(1); }
    else off.push(draws(stage), s.flow && wire(s.flow, $('.sch', stage)));
    if (playing) t = setTimeout(() => { if (i < N - 1) go(i + 1); else { playing = false; buttons(); film && product(); } }, ms);
    buttons();
  }
  const product = () => { $('.chap').ownerDocument.getElementById('product').scrollIntoView({ behavior: smooth(), block: 'start' }); };
  const halt = () => { if (playing) { playing = false; clearTimeout(t); buttons(); } };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; 
    if (d.c) { halt(); go(S.findIndex(x => x.c === +d.c)); } if ('p' in d) { halt(); go(i - 1); } if ('n' in d) { halt(); if (i === N - 1) film ? product() : location.hash = AFTER[p](c)[0]; else go(i + 1); } if ('prod' in d) { halt(); product(); }
    if ('play' in d) { if (playing) halt(); else { playing = true; go(0); $('[data-play]').focus({ preventScroll: true }); } } });
  let x0 = null; stage.addEventListener('pointerdown', e => x0 = [e.clientX, e.clientY]); stage.addEventListener('pointerup', e => { if (!x0) return; const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { halt(); go(i + (dx < 0 ? 1 : -1)); } });
  onKey = k => { if (k === 'ArrowRight' || k === 'ArrowLeft') { const P = film && document.getElementById('product'); if (P && P.getBoundingClientRect().top < innerHeight / 2) { P.querySelector(k === 'ArrowRight' ? '.gn' : '.gb').click(); return true; } halt(); go(i + (k === 'ArrowRight' ? 1 : -1)); return true; } };
  keep(clean); if (cover && innerHeight > 740) sumOpen(true); go(0, { cover }); if (film) tryit(c, box.parentNode); if (film) { const away = new IntersectionObserver(E => { if (playing && !E.at(-1).isIntersecting) halt(); }); away.observe(stage); keep(() => away.disconnect()); }
}

/* ---------- Try it: one flow at a time. A real capture when there is one. If not, the screens rebuilt in code, and it says so. ---------- */
/* under: the page of the story. There the product comes after the film, and it is built when it arrives. */
function tryit(c, under) {
  const F = FLOWS[c.id].map(f => 'feat' in f ? { ...APPS[c.id].feats[f.feat], ...f } : f), N = F.length, real = f => !!f.steps; let g = null, f = 0;
  const G = []; F.forEach(x => { const n = real(x) ? 'Real captures' : c.id === 'blockchain' ? 'Live 3D, rebuilt in code' : 'Rebuilt in code'; G.at(-1)?.[0] === n ? G.at(-1)[1].push(x.t) : G.push([n, [x.t]]); });
  const box = frame(c, 'tri1', 'Try it', `${under ? `<header class="ph1"><h2><b class="key">The product</b></h2><p>${N} flows. Tap the screen, or press Next</p></header>` : ''}<div class="tx">${INDEX(G, 'What to try')}<div class="sw3 dv" role="group" aria-label="See it on">${[['phone', 'Phone', 'device-mobile'], ['web', 'Web', 'monitor']].map(([k, t, i]) => `<button type="button" data-f="${k}" aria-label="${t}">${I(i)}<span>${t}</span></button>`).join('')}</div></div><div class="stage">${CPT(1, '')}<div class="hst live"></div>${FIG}</div><div class="ctl"><button type="button" class="btn" data-s>Show me</button><a class="btn" href="${AFTER.try(c)[0]}">${NEXT(AFTER.try(c)[1])}</a><button type="button" class="ib" data-snd></button></div>`, under);
  const $ = (q, r = box) => r.querySelector(q), $$ = (q, r = box) => [...r.querySelectorAll(q)], host = $('.hst'), stage = $('.stage'), cap = $$('.stage > .cpt:not(.fig) > span'), code = $('.fig code'); let dev = APPS[c.id].dev === 'phone' ? 'phone' : 'web';
  const snd = () => { const b = $('[data-snd]'); b.innerHTML = I(Sound.on ? 'speaker-high' : 'speaker-slash'); b.setAttribute('aria-label', Sound.on ? 'Turn the sound off' : 'Turn the sound on'); };
  const paint = (i, x, { lost, over }) => { const b = $('.ctl [data-s]'), y = F[f]; b.textContent = lost || over ? 'Start again' : 'Show me'; b.disabled = !lost && !over && !x.tap && !x.img; box.classList.toggle('done', over);
    cap[1].innerHTML = real(y) ? REAL(x.img) : CODE(c.id); const nm = `${c.go}/${y.id}/${two(i + 1)}${x.img ? '-' + x.img.slice(3) : ''}`; code.textContent = nm; stage.dataset.frame = nm; };
  /* At the end of a flow, Continue opens the next one. */
  function open(n) { f = n; g?.stop(); const x = F[n], o = { onStep: paint, last: n < N - 1 ? 'Continue' : 'See the UI', onEnd: () => { if (f === N - 1) location.hash = AFTER.try(c)[0]; else { open(f + 1); $('.gn', host).focus({ preventScroll: true }); } } };
    cap[0].textContent = two(n + 1) + ' / ' + x.t; box.classList.toggle('capt', real(x)); g = real(x) ? Tour(host, x, o) : Engine.guide(host, c.id, x.show, { ...o, force: dev });
    mark(n); $$('[data-f]').forEach(b => { b.disabled = real(x); b.setAttribute('aria-pressed', !real(x) && b.dataset.f === dev); }); }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; const d = b.dataset; if (d.i) open(+d.i); if (d.f && d.f !== dev) { dev = d.f; open(f); } if ('s' in d) b.textContent === 'Start again' ? g.again() : g.show(); if ('snd' in d) { Sound.toggle(); snd(); } });
  $('.pick select').addEventListener('change', e => open(+e.target.value));
  finger(stage); snd(); keep(() => g?.stop());
  const start = () => { if (under && !still.matches) Birth.wipe(host, 0, 700); open(0); need3D(c.id).then(ok => { if (ok && host.isConnected) g.refresh(); }); };
  if (!under) return start(); mark(0); const see = new IntersectionObserver(E => { if (E.some(e => e.isIntersecting)) { see.disconnect(); start(); } }, { threshold: .3 }); see.observe(stage); keep(() => see.disconnect());
}

/* ---------- UI: the screens, the parts, the map ---------- */
const UI = [['', 'Screens'], ['system', 'System'], ['map', 'Map']];
const SW = (c, v) => `<nav class="sw3" aria-label="UI">${UI.map(([k, t]) => `<a href="${to(c, 'ui')}${k && '-' + k}" ${k === v ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const groups = app => { const G = new Map(); for (const [id, s] of Object.entries(app.screens)) { G.has(s.g) || G.set(s.g, []); G.get(s.g).push(id); } return G; };
let jump = null;
function screens(c) {
  const app = APPS[c.id], G = groups(app), ids = [...G.values()].flat(), caps = CAPS(c.id), K = caps.length, N = K + ids.length, st = s => ({ ...app.screens[s].st, screen: s });
  const box = frame(c, 'ui1', 'The screens', `<div class="tx">${SW(c, '')}${INDEX([...(K ? [['Real captures', caps.map(k => CAPNAME[k])]] : []), ...[...G].map(([g, a]) => ['Rebuilt in code: ' + g, a.map(s => app.screens[s].t)])], 'Screen')}</div><div class="stage">${CPT(1, '')}<div class="hst live"></div>${FIG}</div>${CTL()}`);
  let at = 0, m = null, sh = null; const host = $('.hst'), cap = $$('.stage > .cpt:not(.fig) > span');
  const say = () => { const k = caps[at], s = ids[at - K]; cap[0].textContent = two(at + 1) + ' / ' + (k ? CAPNAME[k] : app.screens[s].t); cap[1].innerHTML = k ? REAL(k) : CODE(c.id); $('.fig code').textContent = $('.stage').dataset.frame = `${c.go}/screens/${two(at + 1)}-${k ? k.slice(3) : s}`; mark(at, N, c, 'ui'); if (at === N - 1) $('[data-n]').innerHTML = NEXT('The system'); };
  const open = (n, back) => { at = n; if (n < K) { m?.stop(); m = null; sh?.stop(); sh = Shot(host, caps[n], { scroll: small.matches }); return say(); }
    sh?.stop(); sh = null; const x = st(ids[n - K]); if (m) return m.set(x, back); m = Engine.mount(host, c.id, { live: true, state: x, onChange: s => { at = K + ids.indexOf(s.screen); say(); } }); };
  keep(() => { m?.stop(); sh?.stop(); });
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.hst')) return; if (b.dataset.i) open(+b.dataset.i); if ('p' in b.dataset && at) open(at - 1, true); if ('n' in b.dataset) at === N - 1 ? location.hash = to(c, 'ui') + '-system' : open(at + 1); });
  $('.pick select').addEventListener('change', e => open(+e.target.value)); open(jump ? K + ids.indexOf(jump) : 0); jump = null;
  finger($('.stage')); need3D(c.id).then(ok => { if (ok && host.isConnected && m) m.set(m.state); });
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
  const box = frame(c, 'map1', 'The map of screens', `<div class="tx">${SW(c, 'map')}<div class="dt dk"><div class="hst"></div><h2 aria-live="polite"></h2><dl></dl>${Read.info('Screens rebuilt in code. The lines are read from the prototype.', 'How to read it')}</div></div><div class="stage lanes" tabindex="0" aria-label="Map of screens"><div class="in"><svg class="e dk" aria-hidden="true"></svg>${[...G].map(([g, a]) => `<div class="lane"><h3>${g}</h3>${a.map(s => `<button type="button" class="nd" data-s="${s}">${app.screens[s].t}</button>`).join('')}</div>`).join('')}</div></div><div class="ctl"><button type="button" class="btn dk" data-o>Open this screen</button><button type="button" class="btn mo" data-g="-1">Back</button><button type="button" class="btn pr" data-n>${NEXT('See the detail')}</button></div>`);
  const inn = $('.lanes .in'), svg = $('svg.e'), L = $('.lanes'), lanes = $$('.lane'), st = s => ({ ...app.screens[s].st, screen: s });
  const m = small.matches ? null : keep(Engine.mount($('.dt .hst'), c.id, { state: st(on), quiet: 10 }));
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
    ['Corners and space', 'Four corners and six steps of space.', () => `<div class="rad">${['s', 'm', 'l', 'pill'].map(k => `<i style="border-radius:var(--r-${k})"></i>`).join('')}</div><div class="spc">${[1, 2, 3, 4, 5, 6].map(k => `<i style="width:calc(var(--s${k})*3)"></i>`).join('')}</div>`], ['Motion', 'A square travels one path and stops. It never goes past its place. With reduced motion, nothing moves.', () => '<div class="mot"><i></i></div>'], ['Icons', 'Phosphor, one weight. These are the ones that the product uses.', () => `<div class="ios">${used().map(i => I(i)).join('')}</div>`]];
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
const tag = h => h.parentNode.querySelector('.tg');
/* What a preview shows. in: it is on the screen for the first time. play: a pointer is on it. */
const VIEW = {
  /* a drawing of the problem, and then the screen that answers it grows from it */
  story: (c, h) => { let m = null, d = null, t = 0; const x = c.story.find(s => s.then), phone = APPS[c.id].dev === 'phone', make = delay => { const f = document.createElement('span'); f.className = 'fdl'; f.innerHTML = '<span class="host"></span>'; h.append(f); tag(h).textContent = x.then.cap ? 'Product / real capture' : 'Product / rebuilt in code'; h.classList.remove('film'); m = x.then.cap ? Shot(f.firstChild, x.then.cap, { pad: 0, delay }) : Engine.mount(f.firstChild, c.id, { min: 500, quiet: 0, delay, state: { ...APPS[c.id].screens[x.then.screen].st, ...x.then } }); return f; };
    const clean = () => { clearTimeout(t); m?.stop(); m = null; d?.(); d = null; h.innerHTML = ''; h.classList.remove('film'); }, go = () => { clean(); if (still.matches) return void make(0); tag(h).textContent = 'Story / animation'; h.classList.add('film'); h.innerHTML = `<span class="z">${scene(DRAW[c.id][x.d])}</span>`; d = draws(h.firstChild); t = setTimeout(() => { const svg = $('.dr', h), f = make(780); Birth.grow(f, svg, x.then.seed); }, 3300); };
    return { in: go, play: () => m && !m.wait && go(), rest() {}, stop: clean }; },
  try: (c, h) => { let s = null; tag(h).textContent = 'Product / rebuilt in code'; h.innerHTML = '<span class="fdl"><span class="host"></span></span>'; return { in() { s = Engine.showcase($('.host', h), c.id, APPS[c.id].mini, { mini: 500 }); }, play: () => s?.play(), rest: () => s?.pause(), stop: () => s?.stop() }; },
  ui: (c, h) => { let m = null; tag(h).textContent = 'Product / type, color, parts'; h.innerHTML = `<div class="spec" data-ds="${DSID[c.id] || c.id}"><b>Aa</b><div>${['--accent', '--accent-2', '--ink', '--tint', '--ok', '--bad'].map(k => `<i style="background:var(${k})"></i>`).join('')}</div><span class="host"></span></div>`; return { in() { m = Engine.mount($('.host', h), c.id, { min: 500, quiet: 0, state: APPS[c.id].mini[0].st }); }, stop: () => m?.stop() }; },
  detail: (c, h) => { tag(h).textContent = 'Detail / what was measured'; h.innerHTML = `<span class="fact">${c.measured.rows.map(([t, , v, ok, w]) => `<span class="${ok === 1 ? 'ok' : ''}"><i></i>${t}<em>${ok === 1 ? v : ok || w || 'To be confirmed'}</em></span>`).join('')}</span>`; return { in() { $$('.fact>span', h).forEach((e, k) => still.matches || Birth.wipe(e, k * 160, 700)); }, stop() {} }; }
};
/* One thread: it leaves the last word and goes down the index, from case to case. */
function thread() {
  const box = $('.home'), svg = $('.hilo'), draw = () => { if (!svg.isConnected) return; const b = box.getBoundingClientRect(), p = $('.end').getBoundingClientRect(), R = $$('.cx .sqr').map(e => { const r = e.getBoundingClientRect(); return [r.top - b.top, r.bottom - b.top]; }), x = p.left + p.width / 2 - b.left, X = $('.cx .sqr').getBoundingClientRect().left - b.left + 6, Y = $('.cxh').getBoundingClientRect().top - b.top - 13;
    const L = [`M${x} ${p.bottom - b.top}V${Y}`, `M${x} ${Y}H${X}`, `M${X} ${Y}V${R[0][0]}`, ...R.slice(1).map((r, k) => `M${X} ${R[k][1]}V${r[0]}`)];
    svg.innerHTML = L.map((d, k) => `<path pathLength="1" style="--d:${k < 3 ? 1.7 + k * .4 : 2.6 + k * .1}s;--w:${k < 2 ? .5 : .25}s" d="${d}"/>`).join(''); };
  draw(); let n = 0; const ro = new ResizeObserver(() => { if (n++) { draw(); svg.classList.add('rest'); } }); ro.observe(box); document.fonts?.ready.then(draw); return () => ro.disconnect();
}
/* The summary of a case, in a panel: what a person needs before they choose a path. */
const quick = c => Read.panel(`<button type="button" class="ib" data-x aria-label="Close">${I('x')}</button><h2 id="qv-t"><i class="sqr"></i>${c.name}</h2><p class="qv-k">${c.kind}</p><p class="qv-r"><b class="key">${c.res[0]}</b> ${c.res[1]}</p><dl><div><dt>${I('warning')}Problem</dt><dd>${KEY(c.sum[0])}</dd></div><div><dt>${I('user')}My role</dt><dd><b>${c.role[0]}</b><br>${c.role[1]}<br>${c.role[2]}</dd></div><div><dt>${I('trend-up')}Result</dt><dd>${KEY(c.sum[2])}</dd></div></dl><nav aria-label="${c.name}, four paths">${PATHS.map(([k, t, i, d]) => `<a href="${to(c, k)}">${I(i)}<b>${t}</b><small>${d}</small></a>`).join('')}</nav>`, FIELD(c));
/* The index. One row per case: the name, one result, the role, four paths. On a wide screen, a preview of the row that is chosen. */
const ROW = (c, k) => `<li class="cx" data-k="${k}" style="${FIELD(c)}"><a class="cx-n"><i class="sqr"></i><b>${c.name}</b><small>${c.kind}</small></a><p class="cx-r"><b class="key">${c.res[0]}</b> <span>${c.res[1]}</span>${c.res[2] ? Read.info(c.res[2]) : ''}</p><p class="cx-o">${c.role[0]}<small>${c.role[2]}</small></p><nav class="cx-p" aria-label="${c.name}">${PATHS.map(([p, t, i]) => `<a href="${to(c, p)}" data-p="${p}" aria-label="${c.name}, ${t}">${I(i)}<span>${t}</span></a>`).join('')}</nav><button type="button" class="cx-q" data-q aria-label="Summary of ${c.name}">${I('plus')}</button></li>`;
function home(p) {
  if (!$('.home')) { const u = (w, d, c = '') => `<u class="${c}" style="--d:${d}">${w}</u>`, t = (w, d) => `<span style="--d:${d}">${w}</span>`;
    main.innerHTML = `<div class="home"><svg class="hilo" aria-hidden="true"></svg><header class="hero"><div class="cols12" aria-hidden="true">${Array.from({ length: 12 }, (_, k) => `<i style="--i:${k}">${two(k + 1)}</i>`).join('')}</div><h1><span class="ln">${t('I locate the', .1)} <span style="--d:.3">${u('drop-off', .3)},</span></span> <span class="ln">${u('fix', .6)} ${t('the step, and', .75)}</span> <span class="ln">${u('measure', .9, 'ok')} ${t('again', 1.1)}<i class="end" style="--d:1.3"></i></span></h1><p>Senior product designer. UX research, product analytics, design systems. <span>Remote, in Spanish and English</span></p></header>
    <section class="ixh" aria-label="Six cases"><div><div class="cxh"><b>Case</b><b>Result</b><b>My role</b><nav aria-label="What a case opens">${PATHS.map(([k, t, , d]) => `<a href="#${k}" data-k="${k}" data-tip="${d}">${t}</a>`).join('')}</nav></div><ol>${CASES.map(ROW).join('')}</ol></div><aside class="cx-v dk" aria-hidden="true"><span class="cpt"></span><span class="pv"></span><span class="tg"></span></aside></section></div>`; shown = null; }
  $$('.cxh a').forEach(a => a.dataset.k === p ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (shown === p) return; const fresh = !shown; shown = p; live.forEach(x => x.stop ? x.stop() : x()); live = []; keep(thread());
  const R = $$('.cx'), V = $('.cx-v'), h = $('.pv', V); let v = null, on = -1, t = 0;
  R.forEach((r, k) => { $('.cx-n', r).href = to(CASES[k], p); $$('.cx-p a', r).forEach(a => a.classList.toggle('on', a.dataset.p === p)); });
  /* the preview: one at a time, and only where there is room for it */
  const view = k => { if (k === on || !V.offsetParent) return; on = k; v?.stop(); h.innerHTML = ''; h.className = 'pv'; const c = CASES[k]; V.style.cssText = FIELD(c); V.classList.toggle('ph', APPS[c.id].dev === 'phone'); $('.cpt', V).innerHTML = `<span><i class="sqr"></i>${c.name}</span><span>${PATHS.find(x => x[0] === p)[1]}</span>`; R.forEach((r, i) => r.classList.toggle('on', i === k)); v = VIEW[p](c, h); v.in(); };
  const soon = (k, ms) => { clearTimeout(t); t = setTimeout(() => view(k), still.matches ? 0 : ms); };
  R.forEach((r, k) => { r.onpointerenter = e => e.pointerType === 'mouse' && soon(k, 160); r.onpointerleave = () => clearTimeout(t); r.onfocusin = () => soon(k, 160); });
  $('.cx-v').onclick = () => { location.hash = to(CASES[Math.max(0, on)], p); };
  main.onclick = e => { const b = e.target.closest('[data-q]'); if (b) quick(CASES[+b.closest('.cx').dataset.k]); };
  const ro = new ResizeObserver(() => { if (on < 0) soon(0, fresh ? 1500 : 60); }); ro.observe(V); keep(() => { ro.disconnect(); clearTimeout(t); v?.stop(); });
}
const HD = (n, h, x = '') => `<header class="hd1">${RULE}<div class="cpt"><span><i class="sqr"></i>${n}</span><span>Federico Monroy</span></div><h1 class="${h.length > 34 ? 'sm' : ''}">${KEY(h)}</h1>${x}</header>`;
const LINKS = `<a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">${I('linkedin-logo')}LinkedIn</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">${I('github-logo')}GitHub</a>`;
function work() {
  main.innerHTML = `<div class="pg">${HD('How I work', 'Six steps. Then, *again*.')}<ol class="wk">${METHOD.map(([k, h, p, i, L]) => `<li>${I(i)}<h2>${k}</h2><p><b>${PLAIN(h)}</b><br>${KEY(p)}</p><div class="tools">${L.map(([l, t]) => `<span>${logo(l)}${t}</span>`).join('')}</div></li>`).join('')}</ol><p class="ctl"><a class="btn pr" href="${to(CASES[0], 'detail')}">${NEXT('See it in a case')}</a></p></div>`;
}
/* short facts, each one with its icon */
const FACTS = `<ul class="fcs">${[['map-pin', 'Córdoba, Argentina'], ['identification-badge', 'Guatemalan'], ['globe', 'Remote'], ['translate', 'Spanish and English'], ['briefcase', 'Fintech, enterprise, retail, government']].map(([i, t]) => `<li>${I(i)}${t}</li>`).join('')}</ul>`;
const SEC = (n, t, x) => `<section class="sec"><h2><b>${two(n)} /</b> ${t}</h2><div>${x}</div></section>`;
function about() {
  const X = [['Senior product designer', 'Darwoft', 'October to December 2026'], ['Senior UX and product strategist', 'Globant: Ernst & Young, Blockchains Inc.', '2023 to 2026'], ['Lead product designer', 'Applaudo Studios: DollarCity, Chek, Customs El Salvador', '2021 to 2025'], ['Product designer', 'Taxsynapse: three government products in Argentina', '2021 to 2022']];
  main.innerHTML = `<div class="pg">${HD('About', 'Senior product designer.', '<p class="lead">I use <b class="key">product analytics and user research</b> to locate drop-off, and I measure the same step after the release.</p>' + FACTS)}${SEC(1, 'Contact', `${MAIL}<p class="mail" style="margin-top:10px">${LINKS}<a class="btn" href="#work">${I('repeat')}How I work</a><a class="btn" href="#credits">${I('image')}Media credits</a></p>`)}${SEC(2, 'Experience', `<ul class="xp">${X.map(([a, b, c]) => `<li><b>${a}</b><small>${c}</small><small>${b}</small></li>`).join('')}</ul>`)}</div>`;
  copyOn();
}

/* ---------- CV: only facts that Federico confirmed. What is still open is not here. ---------- */
const JOBS = [
  ['Senior Product Designer', 'Darwoft', 'October 2026 to December 31, 2026', 'Remote', [['Fintech company, name withheld', 'brain', '*UX audit* of an internal AI platform', [
    'Led a UX audit of an internal conversational AI platform for employees. It is a guided assistant for tickets, development work and daily tasks, connected to Slack, Notion, Google Workspace, ClickUp, GitHub and BigQuery.',
    'Designed the integration model for internal tools: a WhatsApp chat and the company’s own app, with the operations customers rely on.',
    'Worked on the internal tool that handles customer support cases, and planned credit products for a digital bank.',
    'Drove the unification of design systems across these products.']]]],
  ['Senior UX and Product Strategist', 'Globant', 'September 2023 to October 10, 2026', 'Hybrid', [
    ['Ernst & Young, EY Fabric. October 2024 to October 2026', 'ey', 'Exit rate down *about 45 points*, in Pendo', [
      'Began with end-to-end research on internal developer assets, and UI audits on key consumption journeys.',
      'Sole Pendo practitioner on the XDA team. Instrumented a shared catalog end to end.',
      'Designed from measured findings, shipped UI with Figma Make, Replit and Factory.ai, and measured again in Pendo: the exit rate at the Configure step fell by about 45 percentage points.',
      'Tax platform: worked on a new AI-powered platform for EY’s Tax practice, with a multidisciplinary team. I owned the design system and the requirements.',
      'Set up Qualtrics and Pendo for funnels, usage and feedback during a platform migration.']],
    ['Blockchains Inc., a 3D map you can visit. September 2023 to September 2024', 'blockchain', 'A 3D map, *validated* by the client', [
      'Took mobile-first experiences to desktop, and prototyped a 2D and 3D map feature. The client tested it and validated it.',
      'Designed how to place a point of interest in a live 3D city, publish media, and connect the owner with the visitor. Figma, Spline, Unity and Three.js.']]]],
  ['Lead Product Designer, external consultant', 'Applaudo Studios', 'September 2021 to July 2025', 'Remote', [
    ['DollarCity and Dollarama, store surveillance', 'dollarcity', '*4 roles*, one screen per case', ['Redesigned the work of telemarketers and fraud reviewers, with contextual inquiry and usability tests. Defined 4 user roles: reviewer, senior, auditor and directive. Put the video, the receipt and the status of a case on one screen.']],
    ['Chek (Banco Ripley), digital wallet', 'chek', '*About 20%* better onboarding, my approximate figure', ['Led the design of the virtual credit card launch. Built the event funnels, with 11 events instrumented before the launch, and extended the design system. Onboarding improved by about 20%, by my own approximate figure.']],
    ['General Directorate of Customs, El Salvador', 'customs', '*5 procedures*, from paper to digital', ['Took 5 manual procedures to digital: one form, one approval and one pass that the officer scans at the border. Led the design team, and applied the PrimeNG design system in Figma.']],
    ['Forecast, workforce platform', '', '*Workforce modules*, inside an existing design system', ['Designed workforce modules inside an established design system.']]]],
  ['Product Designer', 'Taxsynapse', 'March 2021 to October 2022', 'Remote', [['Government products in Buenos Aires, Jujuy and Misiones', '', '*3 government SaaS products*, one design system', ['Led the design of 3 government SaaS products, with one design system and usability tests against public-sector standards.']]]]
];
const RES = [['About 45 points', 'lower exit rate at the Configure step, in Pendo', 'ey-detail', 'EY Fabric'], ['About 20%', 'better onboarding, my approximate figure', 'chek-detail', 'Chek'], ['4 roles', 'in one tool: reviewer, auditor, senior, directive', 'dollarcity-detail', 'DollarCity'], ['5 procedures', 'of customs, from paper to digital', 'customs-detail', 'Customs']];
/* [logo or nothing, name, tooltip] */
const SKILL = [
  ['Product design', 'pencil-simple', [['', 'UX strategy'], ['', 'Usability testing'], ['', 'Journey mapping'], ['', 'Prototyping'], ['figma', 'Figma'], ['', 'Design systems and tokens'], ['', 'Ant Design'], ['', 'PrimeNG'], ['', 'Asking for and reviewing feedback'], ['', 'Stakeholder alignment'], ['', 'Design leadership']]],
  ['Behavioral analytics', 'chart-bar', [['pendo', 'Pendo instrumentation', 'I connect raw analytics to a defined design system and component library.'], ['qualtrics', 'Qualtrics'], ['maze', 'Maze'], ['useberry', 'Useberry'], ['', 'Funnel analysis'], ['', 'Session replays']]],
  ['Engineering and AI tools', 'code', [['anthropic', 'Claude Code every day'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['github', 'Git and GitHub', 'Branches, commits and pull requests.'], ['', 'AI agents', 'And orchestration of agents for work with many steps.'], ['', 'HTML, CSS and JavaScript'], ['figma', 'Figma Make'], ['', 'Replit'], ['', 'Factory.ai'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['3D and spatial interfaces', 'cube', [['spline', 'Spline'], ['unity', 'Unity'], ['', 'Three.js']]]];
const MAIL = `<div class="mail"><code>fedemon16i@gmail.com</code><button type="button" class="btn" data-copy>${I('copy')}<span>Copy</span></button></div>`;
const copyOn = () => $('[data-copy]').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); b.lastChild.textContent = 'Copied'; } catch (x) { getSelection().selectAllChildren($('.mail code')); b.lastChild.textContent = 'Selected. Copy it.'; } });
function cv() {
  const hue = k => { const c = CASES.find(x => x.go === k); return c ? ` style="${FIELD(c)}"` : ''; };
  main.innerHTML = `<article class="pg cv">${HD('CV', 'Federico Monroy', `<p class="lead"><b>Senior Product Designer.</b> I locate <b class="key">drop-off</b> with analytics and research, redesign the step, and measure it again <b class="key">after the release</b>.</p><ul class="fcs">${[['map-pin', 'Córdoba, Argentina'], ['globe', 'Remote'], ['translate', 'Spanish: native. English: C2'], ['briefcase', 'Open to remote and LATAM contractor roles'], ['target', 'UX strategy, behavioral analytics, design systems']].map(([i, t]) => `<li>${I(i)}<span>${t}</span></li>`).join('')}</ul><div class="mail">${MAIL}${LINKS}</div>`)}
  ${SEC(1, 'Selected results', `<ul class="rs">${RES.map(([b, s, h, n]) => `<li${hue(h.split('-')[0])}><a href="#${h}"><small><i class="sqr"></i>${n}</small><span><b>${b}</b>${s}</span></a></li>`).join('')}</ul>`)}
  ${SEC(2, 'Experience', `<button type="button" class="btn all" data-all aria-expanded="false">${I('plus')}<span>Open all the details</span></button><ol class="jb">${JOBS.map(([r, co, d, w, L]) => `<li><header><h3>${r}</h3><p>${co}</p><small>${I('calendar-blank')}${d}</small><small>${I('globe')}${w}</small></header><div>${L.map(([cl, k, sh, B]) => `<section${hue(k)}><h4>${k ? '<i class="sqr"></i>' : '<i class="sqr no"></i>'}${cl}</h4><p>${KEY(sh)}</p>${Read.more('What I did', `<ul>${B.map(x => `<li>${x}</li>`).join('')}</ul>${k ? `<a class="btn" href="#${k}">${NEXT('See the case')}</a>` : ''}`)}</section>`).join('')}</div></li>`).join('')}</ol>`)}
  ${SEC(3, 'Skills', `<dl class="sk">${SKILL.map(([a, i, L]) => `<dt>${I(i)}${a}</dt><dd><ul class="chs">${L.map(([l, t, tip]) => `<li>${l ? logo(l) : ''}<span>${t}</span>${tip ? Read.info(tip) : ''}</li>`).join('')}</ul></dd>`).join('')}</dl>`)}
  ${SEC(4, 'Education', `<dl class="sk"><dt>${I('graduation-cap')}Bachelor’s Degree in Industrial Design</dt><dd>National University of Córdoba, 2020</dd><dt>${I('books')}Interaction Design Foundation</dt><dd><ul class="chs">${['UX Design', 'Design Thinking', 'HCI', 'User Research Methods'].map(t => `<li><span>${t}</span></li>`).join('')}</ul></dd><dt>${I('books')}Other programs</dt><dd><ul class="chs">${['HAZ! Product Design Program', 'Uxcel UX/UI Foundations', 'Design Labs Advanced UX'].map(t => `<li><span>${t}</span></li>`).join('')}</ul></dd></dl>`)}
  ${SEC(5, 'PDF', '<p class="mut">The PDF version is sent in the chat, not from this page.</p>')}</article>`;
  copyOn(); $('[data-all]').addEventListener('click', e => { const b = e.currentTarget, o = b.getAttribute('aria-expanded') !== 'true'; $$('.jb details').forEach(d => d.open = o); b.setAttribute('aria-expanded', o); b.innerHTML = I(o ? 'x' : 'plus') + `<span>${o ? 'Close' : 'Open'} all the details</span>`; });
}
/* The only real photos and clips are inside the places of the Blockchain map. */
function credits() {
  main.innerHTML = `<div class="pg">${HD('Media credits', 'Three clips, *three photos*.', '<p class="lead">Real, and made by <b class="key">other people</b>. Only in the Blockchain 3D case.</p><p class="mut">Clips: cut, cropped and muted. Photos: made smaller.</p>')}<ul class="crs">${Object.entries(CREDITS).map(([k, c], n) => `<li><img src="${k}.webp" alt="${c.what}" loading="lazy"><div>${CPT(n + 1, c.what, c.clip ? 'Clip' : 'Photo')}<span>By ${c.by}</span><small>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.lic === 'Unsplash' ? 'Unsplash License' : c.lic}</a>` : c.lic}, <a href="${c.src}" target="_blank" rel="noopener">source</a></small></div></li>`).join('')}</ul></div>`;
}

/* ---------- shell ---------- */
function shell(page) {
  const was = document.activeElement?.closest('.tabbar,.top nav,.topl,.cxh') && document.activeElement.dataset.k, tabs = PATHS.map(([k, t, i]) => ({ k, t, i, h: cur ? to(cur, k) : '#' + k, on: page ? false : k === path })).concat({ k: 'cv', t: 'CV', i: 'identification-card', h: '#cv', on: page === cv });
  const nav = label => `<nav aria-label="${label}">${tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}>${x.t}</a>`).join('')}</nav>`;
  top.innerHTML = (cur ? `<a class="me" href="#${path}" aria-label="All cases. You are in ${cur.name}">${I('arrow-left')}<i class="sqr"></i><span>${cur.name}</span></a>${nav('Paths')}` : page ? `<a class="me" href="#story" aria-label="All cases">${I('arrow-left')}<span>Federico Monroy</span></a>${nav('Paths')}` : '<a class="me" href="#story">Federico Monroy</a><span class="topl"><a class="btn q dk" href="#cv" data-k="cv">CV</a><a class="btn q" href="#about">About<span class="dk">and contact</span></a></span>') + `<button type="button" class="ib" data-theme-b aria-label="${dark() ? 'Use light mode' : 'Use dark mode'}">${I(dark() ? 'sun' : 'moon')}</button>`;
  bar.innerHTML = tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}>${I(x.i)}${x.t}</a>`).join('');
  return was && ($$(`[data-k="${was}"]`).find(e => e.offsetParent));
}
function route(first) {
  let [id, v = '', sub = ''] = (location.hash.slice(1) || 'story').split('-'); if (id === 'main') return; if (id === 'darwoft') id = 'brain'; if (OLD[v]) [v, sub = ''] = OLD[v].split('-');
  cur = CASES.find(c => c.go === id) || null; const page = !cur && ({ about, work, cv, credits })[id]; if (cur) path = PATHS.some(p => p[0] === v) ? v : 'story'; else if (!page) path = PATHS.some(p => p[0] === id) ? id : 'story';
  Read.close(); main.onclick = null; const stay = !cur && !page && $('.home'); if (!stay) { wipe(); shown = null; }
  document.body.style.cssText = cur ? FIELD(cur) : '';
  const f = shell(page); if (!stay) scrollTo(0, 0);
  if (page) { page(); Read.terms(main); } else if (!cur) home(path); else if (path === 'try') tryit(cur); else if (path === 'ui') (sub === 'system' ? system : sub === 'map' ? map : screens)(cur); else deck(cur, path);
  if (first !== true) (f || main).focus({ preventScroll: true });
}
top.addEventListener('click', e => { if (!e.target.closest('[data-theme-b]')) return; root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (x) {} const b = $('[data-theme-b]'); b.innerHTML = I(dark() ? 'sun' : 'moon'); b.setAttribute('aria-label', dark() ? 'Use light mode' : 'Use dark mode'); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('keydown', e => { if (onKey && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest('input,select') && onKey(e.key)) e.preventDefault(); });
addEventListener('hashchange', () => route()); route(true);
})();
