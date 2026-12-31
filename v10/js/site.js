/* The page. An entry screen, an index of cases, About and CV. The page of a case is in js/cases.js (CasePage): story, product and detail. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), top = $('#top'), bar = $('#tabbar'), root = document.documentElement;
const PATHS = [['story', 'Story', 'book-open'], ['product', 'Product', 'hand-tap'], ['detail', 'Detail', 'list-checks']];
const OLD = { features: 'product', try: 'product', screens: 'product', ui: 'product', system: 'product', flow: 'product' }; // links to the previous versions still open
let live = [], cur = null, path = 'story';
/* The internal tool is its own project. Its screens, its flows and its drawings are the ones of js/app-darwoft.js; this only gives them a page. */
{
  const d = CASES.find(c => c.id === 'darwoft'), a = APPS.darwoft, up = t => t[0].toUpperCase() + t.slice(1);
  const feats = a.feats.filter(f => f.id.startsWith('tool-')).map(f => ({ ...f, main: f.side === 'after', t: up(f.t.replace(/^Internal tool(, before)?: /, '')), does: f.does.map(t => t.replace('A separate project, for', 'For')) }));
  APPS.tool = { ...a, name: 'Customer Intelligence', url: 'Customer Experience', start: { ...a.start, screen: 'desk' }, feats };
/* three drawings that only this story has, with the kit of js/app-customs.js */
  const { R, C, L, P, T, card, win, tick, mv, arm, man, S } = CB, G = R(0, 238, 400, 8, 'i');
  const PART = ['Orders', 'Transactions', 'Compliance', 'Follow-ups'], bars = (x, y, w, t) => [1, .6].map((k, i) => R(x, y + i * 10, w * k, 4, 'm', t + i * .08, 'gx')).join('');
  const goes = (x, y, t) => L(`M${x} ${y}h18`, t, .4) + P(`M${x + 15} ${y - 7}l11 7-11 7z`, 'i', t + .3);
  DRAW.tool = { ...DRAW.darwoft,
    't-parts': S('A support agent, and above, the four things of the work: orders, transactions, compliance tickets and follow-ups.', ...PART.map((t, k) => { const x = 6 + k * 97, d = .4 + k * .6; return card(x, 24, 92, 82, d, k === 2 ? 'a' : 'w', 5) + T(x + 46, 48, t, d + .15, (k === 2 ? 'oa' : 'tp') + ' xs b mid') + bars(x + 12, 64, 66, d + .25) + L(`M${x + 46} 114V136`, d + .3, .3); }), L('M52 136H343', 2.8, .6), G, man(200, 232, { s: 1.15, c: 'w', d: .1 }), arm('M181 196L158 186 146 162', 'w', .3), arm('M219 196L242 186 254 162', 'w', .3), T(16, 274, 'All of it, for one customer', 3, 'b')),
    't-prop': S('A designer proposes one window. The orders, the transactions, the compliance tickets and the follow-ups move next to the chat.', G, man(56, 232, { s: 1.25, c: 'a', d: .1 }), arm('M76 194L102 180 118 156', 'a', .3), win(136, 20, 246, 196, .3, 'Proposal'), R(148, 50, 100, 152, 'g', .5), T(160, 70, 'Chat', .6, 'tp s b'), R(160, 82, 66, 20, 'w', .8), R(174, 110, 66, 20, 'a', 1), R(160, 138, 54, 20, 'w', 1.2), ...PART.map((t, k) => mv(-190, 30 - k * 20, 1.6 + k * .5, .9, card(260, 50 + k * 39, 108, 30, 1.6 + k * .5, 'w', 3) + R(260, 50 + k * 39, 6, 30, k === 2 ? 'a' : 'i', 1.6 + k * .5) + T(276, 69 + k * 39, t, 1.6 + k * .5, 'tp xs b'), 'fi2')), T(16, 274, 'A proposal: next to the chat', 3.8, 'b')),
    't-comp': S('Three steps in one line. A transaction in doubt becomes a compliance ticket, and the ticket becomes a follow-up. The customer reads the answer in the chat.', ...[['Transaction', 'In doubt'], ['Compliance', 'A ticket'], ['Follow-up', 'With an owner']].map(([t, x], k) => { const X = 14 + k * 130, d = .3 + k * 1.2; return card(X, 40, 100, 96, d, k === 1 ? 'a' : 'w', 5) + T(X + 50, 64, t, d + .15, (k === 1 ? 'oa' : 'tp') + ' xs b mid') + bars(X + 14, 78, 72, d + .25) + T(X + 50, 122, x, d + .4, (k === 1 ? 'oa' : 'tp') + ' xs mid') + (k < 2 ? goes(X + 104, 88, d + .7) : ''); }), L('M324 144V196H262', 3.6, .6), P('M266 189l-11 7 11 7z', 'i', 4), card(44, 176, 206, 40, 4.1, 'w', 5), C(66, 196, 8, 'a', 4.3), T(84, 201, 'The answer, in the chat', 4.4, 'tp xs b'), G, T(16, 274, 'The customer knows what happens', 4.8, 'b')) };
  FLOWS.tool = feats.map((f, i) => ({ ...f, feat: i }));
  CASES.push({ ...d, id: 'tool', go: 'tool', name: 'Customer Intelligence', kind: 'Customer support', role: ['Senior product designer', 'Darwoft, for a fast-growing fintech, name withheld', 'Early October 2026, three months'], plate: '#3a4fc4', on: '#ffffff', ink2: ['#3345ad', '#aab7ff'], field: ['#8C97BE', '#5F6A94', '#171A1C'], film: ['#F4F2ED', '#5F6A94', '#4A5478'],
    story: [
      { d: 'd-two', ms: 6000, h: 'Several tools, *one customer*.', p: 'Agents worked in three programs: *BotMaker* for the WhatsApp chat, *Retool*, and an internal tool that began to replace both. It was still confusing.' },
      { d: 't-parts', ms: 6000, h: 'The work was *more than a chat*.', p: 'Orders, transactions, *compliance tickets* and follow-ups.' },
      { d: 't-prop', ms: 6400, h: 'I helped to *propose solutions*.', p: 'I joined for a short time: benchmarking, back and forth with the client, and interviews with the internal users. The proposal: one place for the chat and the solutions of each customer, *with the conversational AI inside*.' },
      { d: 'd-one', ms: 6000, h: 'So, *one place*.', p: 'The order, the transaction and the ticket, *beside the conversation*.' },
      { d: 't-comp', ms: 7000, h: 'A doubt goes *to compliance*.', p: 'The ticket begins in the transaction. Then it is *a follow-up*, until the customer has an answer.' }],
    /* the card: the problem, then the screen that answers it */
    card: { d: 'd-two', then: { seed: [14, 24, 372, 128], screen: 'desk' } },
    research: d.research.filter(x => x.d === 'd-two').map(x => ({ ...x, h: 'A person *in between*.' })),
    decisions: d.decisions.filter(x => x.now.screen === 'desk').map(x => ({ ...x, h: '*One place* for two tools' })),
    flow: { p: 'From the first message to *the answer*.', lanes: ['Chat', 'Person', 'Compliance', 'Follow-up'], n: [[0, 'The customer writes'], [1, 'Sees the order and the transaction'], [1, 'Answers, or opens a ticket'], [2, 'Receives the ticket, with the data'], [3, 'Has an owner and a state'], [0, 'The customer reads the answer']] },
    measured: { p: '*A proposal.* No results to show for this project.', rows: [] } });
}
/* the order of the cases: the last work first */
const LIST = ['ey', 'taxes', 'darwoft', 'tool', 'customs', 'chek', 'dollarcity', 'blockchain'].map(id => CASES.find(c => c.id === id)).filter(Boolean);
const keep = x => (live.push(x), x), wipe = () => { live.forEach(x => x.stop ? x.stop() : x()); live = []; };
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
const to = (c, p) => '#' + c.go + (p && p !== 'story' ? '-' + p : ''), nextCase = c => LIST[(LIST.indexOf(c) + 1) % LIST.length];
const DOWN = '<svg class="ico" viewBox="0 0 256 256" aria-hidden="true"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/></svg>';
/* the CV opens as a page (#cv). The PDF is that page, printed: see "print" in css/site.css */
const CVB = (c = '') => `<a class="btn ${c}" href="#cv">${DOWN}Download CV</a>`;
const PDF = (href, name, t, c = '') => `<a class="btn ${c}" href="../cv-draft/${href}" download="${name}">${DOWN}${t}</a>`;
const NEXT = t => t + I('arrow-right');

/* The caption, the same one in every place: the name on the left, a measure on the right. No numbers. */
const CPT = (t, m = '') => `<div class="cpt"><span>${t}</span><span>${m}</span></div>`;
/* the flat color behind the screens of a case, its shadow, and the ink on it */
const FILM = c => `--pf:${c.film[0]};--ps:${c.film[1]};--pl2:${c.film[2]};`;
const FIELD = c => `${FILM(c)}--kt:light-dark(${c.ink2});--fd:${c.field[0]};--fs:${c.field[1]};--fi:${c.field[2]};--pl:${c.plate};--on:${c.on}`;
/* Lines keep one weight and words keep one size, whatever the size of the drawing. */
const draws = z => { const f = () => $$('.dr', z).forEach(v => { const k = Math.min(v.clientWidth / 400, v.clientHeight / 300); if (!k) return; v.style.setProperty('--k', k); v.style.setProperty('--ts', Math.min(1.06, Math.max(.62, 1.3 / k))); }); const ro = new ResizeObserver(f); ro.observe(z); f(); return () => ro.disconnect(); };

/* ---------- motion that repeats: the entry and the index. One button holds it, and with reduced motion it never starts ---------- */
let held = false, movers = [];
const mover = m => (movers.push(m), keep(() => { m.stop(); movers = movers.filter(x => x !== m); }), m);
const settle = e => e.getAnimations({ subtree: true }).forEach(a => { try { a.finish(); } catch (x) { a.cancel(); } });
const HOLD = () => `<button type="button" class="ib" data-hold aria-label="${held ? 'Play' : 'Pause'} the animations">${I(held ? 'play' : 'pause')}</button>`;

/* ---------- the entry ---------- */
/* Four ideas, one after the other. A word that stays moves to its new place; the others are wiped. *word* carries the state. */
const SAY = [
  { w: ['Finding', '*problems*'], l: 'Drop-off', ms: 4200 },
  { w: ['Finding and', '*solutioning*', 'problems'], l: 'The step, solved', ms: 3800 },
  { w: ['Design,', '*measuring*'], l: 'The same step, measured', ms: 3600 },
  { w: ['Behavioral', '*analytics*'], l: 'What people do', ms: 4400 }];
const DOES = ['Senior Product Designer', 'UX Research', 'Product Analytics', 'Design Systems'];
const LINE = a => a.map(l => `<span class="ln">${l.split(' ').map(w => { const k = w.startsWith('*'), t = w.replace(/\*/g, ''); return `<span class="w ${k ? 'k' : ''}" data-w="${t}">${t}</span>`; }).join(' ')}</span>`).join('');
/* The figure: a flow of five steps on a drawing sheet. Step 2 is where people leave. The next states show the fix, the measure and the trace. Only the labels that the state needs are drawn. */
const NODE = k => 57 + 74 * k;
const BOX = k => `<g class="bx${k === 1 ? ' s2' : ''}"><rect x="${28 + 74 * k}" y="120" width="58" height="64"/><text x="${34 + 74 * k}" y="134">${String(k + 1).padStart(2, '0')}</text></g>`;
const FIG5 = `<div class="fg bp" data-s="0" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet"><defs><pattern id="bpg" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7"/></pattern></defs><rect class="sheet" x="8" y="8" width="384" height="284"/><rect class="grid" x="8" y="8" width="384" height="284" fill="url(#bpg)"/><text class="ttl" x="20" y="280">FLOW</text><text class="ttl" x="380" y="280" text-anchor="end">FIG. 01</text><g class="base">${[0, 1, 2, 3, 4].map(k => `<line class="cn" x1="${86 + 74 * k}" y1="152" x2="${102 + 74 * k}" y2="152"/>`).slice(0, 4).join('')}${[0, 1, 2, 3, 4].map(BOX).join('')}</g><g class="leak"><path class="ln bad" d="M${NODE(1)} 184V236"/><circle class="bad" cx="${NODE(1)}" cy="236" r="3"/><text class="bad" x="${NODE(1) + 10}" y="240">−45 pts</text><text x="${NODE(1) + 10}" y="252">exit at Configure</text></g><g class="fix"><path class="ln ok" d="M${NODE(1)} 118V96"/><text class="ok" x="${NODE(1) + 6}" y="92">Redesigned step</text></g><g class="meas"><path class="ln hair" d="M102 240H160M102 236V244M160 236V244"/><text x="102" y="256">Measured, same step</text></g><g class="trace"><polyline class="ln ok" points="${[0, 1, 2, 3, 4].map(k => `${NODE(k)},${[160, 150, 142, 136, 132][k]}`).join(' ')}"/>${[0, 1, 2, 3, 4].map(k => `<circle class="ok" cx="${NODE(k)}" cy="${[160, 150, 142, 136, 132][k]}" r="3"/>`).join('')}</g></svg><span class="fg-l"><i></i><b></b></span></div>`;
function home() {
  main.innerHTML = `<section class="hm" aria-label="Federico Monroy"><div class="hm-t"><h1><span class="vh">Finding problems. Finding and solutioning problems. Design, measuring. Behavioral analytics.</span><span class="wd" aria-hidden="true"></span></h1><ul class="sks">${DOES.map(t => `<li>${t}</li>`).join('')}</ul><nav class="go3" aria-label="Start"><a class="btn pr" href="#story">Story</a><a class="btn" href="#about">About</a>${CVB()}</nav></div>${FIG5}</section>`;
  cases(true, 'h2');
  const W = $('.wd'), F = $('.fg'), lab = $('.fg-l b'); let at = -1, t = 0;
  function say(n) {
    const s = SAY[n], old = new Map($$('.w', W).map(e => [e.dataset.w, e.getBoundingClientRect()])), gone = W.cloneNode(true); at = n; W.innerHTML = LINE(s.w); W.dataset.s = F.dataset.s = n; lab.textContent = s.l;
    const now = $$('.w', W), keepW = new Set(now.map(e => e.dataset.w));
    if (old.size) { gone.className = 'wd bye'; $$('.w', gone).forEach(e => keepW.has(e.dataset.w) ? e.style.visibility = 'hidden' : Birth.run(e, [{ clipPath: 'inset(-10% -5% -25% -5%)' }, { clipPath: 'inset(-10% -5% -25% 105%)' }], 0, 380, Birth.SA, 'forwards')); W.after(gone); setTimeout(() => gone.remove(), 400); }
    now.forEach((e, k) => { const o = old.get(e.dataset.w), r = e.getBoundingClientRect(); if (o) Birth.run(e, [{ transform: `translate(${o.left - r.left}px,${o.top - r.top}px)` }, { transform: 'none' }], 0, 800, Birth.RE); else Birth.run(e, [{ clipPath: 'inset(-10% 105% -25% -5%)' }, { clipPath: 'inset(-10% -5% -25% -5%)' }], (old.size ? 320 : 100) + k * 130, 800, Birth.LL); });
  }
  if (still.matches) { W.classList.add('all'); W.innerHTML = SAY.slice(1).map(s => LINE([s.w.join(' ')])).join(''); F.dataset.s = 2; lab.textContent = SAY[2].l; return; }
  const next = () => { say((at + 1) % SAY.length); t = setTimeout(next, SAY[at].ms); };
  mover({ hold() { clearTimeout(t); settle($('.hm')); }, play() { t = setTimeout(next, 500); }, stop() { clearTimeout(t); } });
  if (held) { say(0); settle($('.hm')); } else next();
}

/* ---------- the index: one grid. A card has a film of the case, one result, one word for the role, and two ways in ---------- */
/* [name, what it is, result, role]. Only what Federico confirmed. */
const CARD = {
  darwoft: ['Second Brain audit', 'Darwoft', 'A fast-growing fintech client: *conversational AI audit* and internal tools.', 'Designer'],
  tool: ['Customer Intelligence', 'Darwoft', 'The same client: *solutions proposed* for orders, tickets and chat, together.', 'Designer'],
  chek: ['Chek', 'Digital credit card', '*About 20% better* over 3 months (product team result)', 'Lead'],
  dollarcity: ['DollarCity', 'Store investigations', '*One screen* per case, and less work time', 'Lead'],
  customs: ['Customs El Salvador', 'Import procedures', '*5 procedures*, from paper to digital', 'Lead'],
  ey: ['EY Fabric', 'Technology catalog', '*About 45 points* lower exit at Configure', 'Strategist'],
  taxes: ['EY Taxes', 'Tax forms, hypothetical', '*One editor* for K1, K2 and KYC, reconstructed', 'Strategist'],
  blockchain: ['Blockchain 3D', '3D map prototype', '*Validated* by the client, never released', 'Designer']
};
/* the scene of a card: the first one of the story with a screen */
const SHOW = c => c.card || c.story.find(s => s.then);
/* is the screen of this card a phone? A capture says it with its size */
const PHONE = c => { const t = SHOW(c).then; if (t.cap) return CAPSIZE[t.cap][1] > CAPSIZE[t.cap][0]; const a = APPS[c.id], d = a.screens[t.screen].dev; return (d && d !== 'any' ? d : a.dev) === 'phone'; };
/* The film of a card: the drawing of the problem, then the screen that answers it grows from it. And again. */
function film(c, h, wait) {
  const x = SHOW(c); let m = null, d = null, t = 0, on = false;
  const clean = () => { clearTimeout(t); m?.stop(); m = null; d?.(); d = null; h.innerHTML = ''; h.classList.remove('film'); };
  const screen = delay => { const f = document.createElement('span'); f.className = 'fdl'; f.innerHTML = '<span class="host"></span>'; h.append(f); h.classList.remove('film'); m = x.then.cap ? Shot(f.firstChild, x.then.cap, { pad: 0, delay }) : Engine.mount(f.firstChild, c.id, { min: 500, quiet: 0, delay, state: { ...APPS[c.id].screens[x.then.screen].st, ...x.then } }); return f; };
  const TZ = DRAW[c.id].teaser, hold = TZ ? 13000 : 3500; /* a teaser tells the story first, about 13 seconds */
  const go = () => { clean(); h.classList.add('film'); h.innerHTML = `<span class="z">${scene(TZ || DRAW[c.id][x.d])}</span>`; d = draws(h.firstChild); t = setTimeout(() => { const f = screen(780); Birth.grow(f, $('.dr', h), x.then.seed); t = setTimeout(go, 5600); }, hold); };
  return { start() { if (on) return; on = true; clean(); if (still.matches || held) screen(0); else t = setTimeout(go, wait); }, hold() { if (!on) return; clean(); screen(0); settle(h); }, play() { if (on) go(); }, stop() { on = false; clean(); } };
}
function cases(after = false, h = 'h1') {
  const html = `<section class="ixg" aria-labelledby="ix-t"><${h} id="ix-t">Cases</${h}><ul>${LIST.map(c => { const [n, k, r, o] = CARD[c.id]; return `<li class="cd ${PHONE(c) ? 'ph' : ''}" style="${FIELD(c)}"><span class="pv" aria-hidden="true" inert></span><header><h2>${n}</h2><span>${o}</span></header><p class="cd-k${k === 'Darwoft' ? ' co' : ''}">${k}</p><p class="cd-r">${KEY(r)}</p><nav aria-label="${n}"><a href="${to(c)}" aria-label="${n}, Story">Story</a><a href="${to(c, 'product')}" aria-label="${n}, See the case">See the case${I('arrow-right')}</a></nav></li>`; }).join('')}</ul></section>`;
  if (after) main.insertAdjacentHTML('beforeend', html); else main.innerHTML = html;
  const V =$$('.pv').map((h, k) => mover(film(LIST[k], h, 300 + k * 650)));
  /* a film runs only while it is on the screen */
  const see = new IntersectionObserver(E => E.forEach(e => { const v = V[$$('.pv').indexOf(e.target)]; if (v) e.isIntersecting ? v.start() : v.stop(); }), { rootMargin: '40px' }); $$('.pv').forEach(h => see.observe(h)); keep(() => see.disconnect());
}
const HD = (n, h, x = '') => `<header class="hd1"><div class="cpt"><span><i class="sqr"></i>${n}</span><span>Federico Monroy</span></div><h1>${KEY(h)}</h1>${x}</header>`;
const LINKS = `<a class="btn" href="https://www.linkedin.com/in/federico-monroy-1b6b2ba0/" target="_blank" rel="noopener">${I('linkedin-logo')}LinkedIn</a><a class="btn" href="https://github.com/fedemon16i" target="_blank" rel="noopener">${I('github-logo')}GitHub</a>`;
function work() {
  main.innerHTML = `<div class="pg">${HD('How I work', 'Six steps. Then, *again*.')}<ol class="wk">${METHOD.map(([k, h, p, i, L]) => `<li>${I(i)}<h2>${k}</h2><p><b>${PLAIN(h)}</b><br>${KEY(p)}</p><div class="tools">${L.map(([l, t]) => `<span>${logo(l)}${t}</span>`).join('')}</div></li>`).join('')}</ol><p class="ctl"><a class="btn pr" href="${to(LIST[0], 'detail')}">${NEXT('See it in a case')}</a></p></div>`;
}
/* short facts, each one with its icon */
const FACTS = `<ul class="fcs">${[['map-pin', 'Córdoba, Argentina'], ['identification-badge', 'Guatemalan'], ['globe', 'Remote'], ['translate', 'Spanish and English'], ['briefcase', 'Fintech, enterprise, retail, government']].map(([i, t]) => `<li>${I(i)}${t}</li>`).join('')}</ul>`;
const SEC = (t, x) => `<section class="sec"><h2>${t}</h2><div>${x}</div></section>`;
/* What I use, and how. [method, how, tools] */
const USE = [
  ['UX research', 'I talk to the people who do the work, and I watch them do it: interviews, contextual inquiry and usability tests. The problems found are ordered *by severity*.', [['maze', 'Maze'], ['useberry', 'Useberry'], ['qualtrics', 'Qualtrics']]],
  ['Behavioral analytics', '*Tagging first.* I name the parts of a screen, so the tool can report what people do. The funnel locates the step. The session replays locate the field.', [['pendo', 'Pendo'], ['googleanalytics', 'Google Analytics']]],
  ['Measuring', 'The events are defined *before the launch*. After the release, I read the same metric on the same step. When a cause is not ruled out, I say so.', [['pendo', 'Pendo'], ['qualtrics', 'Qualtrics']]],
  ['Design systems', '*One set of parts* and the same words on every screen. I extend the system that a team already has, or I own it, as in the tax platform at EY.', [['figma', 'Figma'], ['', 'PrimeNG'], ['', 'Ant Design']]],
  ['AI engineering', 'I use Claude Code *every day*, and I direct agents for work with many steps. My prototypes are in code.', [['anthropic', 'Claude Code'], ['openai', 'Codex'], ['cursor', 'Cursor']]],
  ['Handing over', 'I ship design work *as branches* that engineers can compare with the current version, and I hand over the Figma files.', [['github', 'GitHub'], ['figma', 'Figma']]]];
function about() {
  const X = [['Senior Product Designer', 'Darwoft, for a fast-growing fintech client: conversational AI audit (Second Brain) and internal tools', 'FinTech', 'Oct 2026, three months'], ['Senior UX and Product Strategist', 'Globant: Ernst & Young, Blockchains Inc.', 'Enterprise, 3D maps', '2023 to 2026'], ['Lead Product Designer', 'Applaudo Studios: DollarCity, Chek, Customs El Salvador, Forecast', 'Retail, FinTech, government, workforce', '2021 to 2025'], ['Product Designer', 'Taxsynapse', 'Government', '2021 to 2022']];
  main.innerHTML = `<div class="pg ab">${HD('About', 'I find where people stop, and I work on that step.', `<p class="lead">I use product analytics and user research to locate the drop-off, I design the step again, and I measure it after the release.</p>${FACTS}<div class="mail">${CVB('pr')}${MAIL}${LINKS}</div>`)}
  ${SEC('What I use, and how', `<ul class="use">${USE.map(([t, p, L]) => `<li><h3>${t}</h3><p>${KEY(p)}</p><div class="tools">${L.map(([l, n]) => `<span>${l ? logo(l) : ''}${n}</span>`).join('')}</div></li>`).join('')}</ul><p class="lk2"><a href="#work">How I work${I('arrow-right')}</a></p>`)}
  ${SEC('CV, in short', `<ul class="xs">${X.map(([a, b, s, d]) => `<li><b>${a}</b><span>${b}</span><span>${s}</span><small>${d.replace(/to be confirmed/, '<span class="tbc">to be confirmed</span>')}</small></li>`).join('')}</ul><p class="lk2"><a href="#cv">Read the CV${I('arrow-right')}</a><a href="#credits">Media credits${I('arrow-right')}</a></p>`)}</div>`;
  copyOn();
}

/* ---------- CV: the published resume and the v3 CV. Only confirmed facts; a figure without a source says "to be confirmed" ---------- */
/* [company, role, dates, context, projects]. A project: [name, dates, case, what I did] */
const JOBS = [
  ['Darwoft', 'Senior Product Designer', 'Early Oct 2026, three months', 'Remote. For a fast-growing fintech client, name withheld. Two projects.', [
    ['Second Brain audit', 'Conversational AI', 'brain', [
      'Led the UX audit of the conversational AI that employees use for their work and their tickets: concepts, perceptions and usability.',
      'Turned the findings into inputs for consistency, and proposed a step-by-step path to one design system.']],
    ['Customer Intelligence', 'Customer support', 'tool', [
      'Helped to propose solutions for the tools of the people who serve the customer: orders, transactions, compliance tickets and follow-ups, together with a chat.',
      'Designed the integration model: a WhatsApp chat and the company’s own app.',
      'Worked on credit products for a digital bank.']]]],
  ['Globant', 'Senior UX and Product Strategist', 'Sep 2023 to Oct 2026', 'Hybrid. Two clients.', [
    ['EY Fabric, for Ernst & Young', 'Oct 2023 to Oct 2026', 'ey', [
      'Began with end-to-end research on internal developer assets, and UI audits on key consumption journeys.',
      'Instrumented a shared catalog in Pendo, end to end, and linked its use to product and engineering priorities.',
      'Designed from measured findings, shipped UI with Figma Make, Replit and Factory.ai, and measured again: the exit rate at the Configure step fell by *about 45 percentage points*.',
      'Set up Qualtrics and Pendo for funnels, usage and feedback during a platform migration.',
      'Tax platform: owned the design system and the requirements of a new AI platform.']],
    ['3D map, for Blockchains Inc.', 'Sep 2023 to Sep 2024', 'blockchain', [
      'Took mobile-first experiences to desktop, and prototyped a 2D and 3D map feature. The client tested it with users and validated it. It was never released.',
      'Designed how to place a point of interest in a live 3D city, publish media, and connect the owner with the visitor. Figma, Spline and Unity.']]]],
  ['Applaudo Studios', 'Lead Product Designer', 'Sep 2021 to Jul 2025', 'Remote, external consultant. Four products.', [
    ['DollarCity and Dollarama', 'Retail', 'dollarcity', [
      'Redesigned the work of telemarketers and fraud reviewers, with contextual inquiry and usability tests.',
      'Defined *4 user roles*, and put the video, the receipt and the status of a case on one screen.',
      'Time saved: to be confirmed.']],
    ['Chek, for Banco Ripley', 'FinTech', 'chek', [
      'Led the design team on the launch of the virtual credit card, and extended the design system.',
      'Built the event funnels, with *11 events* defined before the launch.',
      'Onboarding: *about 20% better* over 3 months (product team result).']],
    ['Customs El Salvador', 'Government', 'customs', [
      'Took *5 manual procedures* to digital: one form, one approval and one pass that the officer scans at the border.',
      'Led the design team, and applied the PrimeNG design system in Figma.',
      'Value of the expansion after the first version: to be confirmed.']],
    ['Forecast', 'Workforce', '', ['Designed workforce modules inside an established design system.']]]],
  ['Taxsynapse', 'Product Designer', 'Mar 2021 to Oct 2022', 'Remote.', [
    ['Government software', 'Buenos Aires, Jujuy, Misiones', '', ['Led the design of the products, with one design system and usability tests against public-sector standards.']]]]
];
const RES = [['About 45 points', 'lower exit rate at the Configure step, in Pendo', 'ey-detail', 'EY Fabric'], ['About 20%', 'better onboarding over 3 months (product team result)', 'chek-detail', 'Chek'], ['4 roles', 'in one tool: reviewer, auditor, senior, directive', 'dollarcity-detail', 'DollarCity'], ['5 procedures', 'of customs, from paper to digital', 'customs-detail', 'Customs']];
/* [logo or nothing, name, tooltip] */
const SKILL = [
  ['Product design', 'pencil-simple', [['', 'UX strategy'], ['', 'Usability testing'], ['', 'Journey mapping'], ['', 'Prototyping'], ['figma', 'Figma'], ['', 'Design systems and tokens'], ['', 'Ant Design'], ['', 'PrimeNG'], ['', 'Asking for and reviewing feedback'], ['', 'Stakeholder alignment'], ['', 'Design leadership']]],
  ['Behavioral analytics', 'chart-bar', [['pendo', 'Pendo instrumentation', 'I connect raw analytics to a defined design system and component library.'], ['qualtrics', 'Qualtrics'], ['maze', 'Maze'], ['useberry', 'Useberry'], ['', 'Funnel analysis'], ['', 'Session replays']]],
  ['Engineering and AI tools', 'code', [['anthropic', 'Claude Code every day'], ['openai', 'Codex'], ['cursor', 'Cursor'], ['github', 'Git and GitHub', 'Branches, commits and pull requests.'], ['', 'AI agents', 'And orchestration of agents for work with many steps.'], ['', 'HTML, CSS and JavaScript'], ['figma', 'Figma Make'], ['', 'Replit'], ['', 'Factory.ai'], ['vercel', 'v0'], ['bolt', 'Bolt']]],
  ['3D and spatial interfaces', 'cube', [['spline', 'Spline'], ['unity', 'Unity'], ['', 'Three.js']]]];
const MAIL = `<div class="mail"><code>fedemon16i@gmail.com</code><button type="button" class="btn" data-copy>${I('copy')}<span>Copy</span></button></div>`;
const copyOn = () => $('[data-copy]').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('fedemon16i@gmail.com'); b.lastChild.textContent = 'Copied'; } catch (x) { getSelection().selectAllChildren($('.mail code,.cti a')); b.lastChild.textContent = 'Selected. Copy it.'; } });
function cv() {
  const hue = k => { const c = CASES.find(x => x.go === k); return c ? ` style="${FIELD(c)}"` : ''; };
  const did = t => KEY(t).replace('to be confirmed', '<span class="tbc">to be confirmed</span>');
  main.innerHTML = `<article class="pg cv"><header class="hd1"><div class="cpt"><span><i class="sqr"></i>CV</span><span>Senior Product Designer</span></div><h1>Federico Monroy</h1><div class="mail np">${PDF('v4/Federico_Monroy_CV.pdf', 'Federico_Monroy_CV.pdf', 'Download PDF', 'pr')}${PDF('v4/Federico_Monroy_CV_ATS.pdf', 'Federico_Monroy_CV_ATS.pdf', 'Download ATS version')}<button type="button" class="btn" data-copy>${I('copy')}<span>Copy the email</span></button></div><p class="lead">I locate <b class="key">drop-off</b> with analytics and research, redesign the step, and measure it again after the release. I ship design work <b class="key">as branches</b> that engineers can compare, and I hand over the Figma files.</p><ul class="cti">${[['mailto:fedemon16i@gmail.com', 'fedemon16i@gmail.com'], ['https://fedemon16i.github.io/federico-portfolio/', 'fedemon16i.github.io/federico-portfolio'], ['https://www.linkedin.com/in/federico-monroy-1b6b2ba0/', 'linkedin.com/in/federico-monroy-1b6b2ba0'], ['https://github.com/fedemon16i', 'github.com/fedemon16i']].map(([h, t]) => `<li><a href="${h}"${h[0] === 'h' ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul><ul class="fcs">${[['map-pin', 'Córdoba, Argentina'], ['translate', 'Spanish: native. English: C2'], ['briefcase', 'Open to remote and LATAM contractor roles']].map(([i, t]) => `<li>${I(i)}<span>${t}</span></li>`).join('')}</ul></header>
  ${SEC('Experience', `<ol class="em">${JOBS.map(([co, r, d, x, P]) => `<li><header><h3>${co}</h3><p><b>${r}</b>${x}</p><small>${did(d)}</small></header><ul class="pj">${P.map(([n, w, k, B]) => `<li><div><h4>${n}</h4><small>${w}</small>${k ? `<a class="np" href="#${k}-product" aria-label="See the case, ${n}">See the case${I('arrow-right')}</a>` : ''}</div><ul class="xr-d">${B.map(t => `<li>${did(t)}</li>`).join('')}</ul></li>`).join('')}</ul></li>`).join('')}</ol>`)}
  ${SEC('Selected results', `<ul class="rs">${RES.map(([b, s, h, n]) => `<li${hue(h.split('-')[0])}><a href="#${h}"><small>${n}</small><span><b>${b}</b>${s}</span></a></li>`).join('')}</ul>`)}
  ${SEC('Skills', `<dl class="sk">${SKILL.map(([a, i, L]) => `<dt>${I(i)}${a}</dt><dd><ul class="chs">${L.map(([l, t, tip]) => `<li>${l ? logo(l) : ''}<span>${t}</span>${tip ? Read.info(tip) : ''}</li>`).join('')}</ul></dd>`).join('')}</dl>`)}
  ${SEC('Education', `<dl class="sk"><dt>${I('graduation-cap')}Bachelor’s Degree in Industrial Design</dt><dd>National University of Córdoba, 2020</dd><dt>${I('books')}Interaction Design Foundation</dt><dd><ul class="chs">${['UX Design', 'Design Thinking', 'HCI', 'User Research Methods'].map(t => `<li><span>${t}</span></li>`).join('')}</ul></dd><dt>${I('books')}Other programs</dt><dd><ul class="chs">${['HAZ! Product Design Program', 'Uxcel UX/UI Foundations', 'Design Labs Advanced UX'].map(t => `<li><span>${t}</span></li>`).join('')}</ul></dd></dl>`)}</article>`;
  copyOn();
}
/* The only real photos and clips are inside the places of the Blockchain map. */
function credits() {
  main.innerHTML = `<div class="pg">${HD('Media credits', 'Three clips, *three photos*.', '<p class="lead">Real, and made by <b class="key">other people</b>. Only in the Blockchain 3D case.</p><p class="mut">Clips: cut, cropped and muted. Photos: made smaller.</p>')}<ul class="crs">${Object.entries(CREDITS).map(([k, c], n) => `<li><img src="${k}.webp" alt="${c.what}" loading="lazy"><div>${CPT(c.what, c.clip ? 'Clip' : 'Photo')}<span>By ${c.by}</span><small>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.lic === 'Unsplash' ? 'Unsplash License' : c.lic}</a>` : c.lic}, <a href="${c.src}" target="_blank" rel="noopener">source</a></small></div></li>`).join('')}</ul></div>`;
}

/* ---------- shell ---------- */
const PAGES = [['story', 'Story', 'book-open'], ['about', 'About', 'user'], ['cv', 'CV', 'identification-card']];
function shell(page) {
  const was = document.activeElement?.closest('.tabbar,.top nav') && document.activeElement.dataset.k, first = page === home;
  const tabs = cur ? PATHS.map(([k, t, i]) => ({ k, t, i, h: to(cur, k), on: k === path })).concat({ k: 'cv', t: 'CV', i: 'identification-card', h: '#cv' }) : PAGES.map(([k, t, i]) => ({ k, t, i, h: '#' + k, on: page === ({ story: cases, about, cv })[k] }));
  const nav = label => `<nav aria-label="${label}">${tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}>${x.t}</a>`).join('')}</nav>`;
  top.innerHTML = (cur ? `<a class="me" href="#story" aria-label="All cases. You are in ${cur.name}">${I('arrow-left')}<i class="sqr"></i><span>${cur.name}</span></a>${nav('Paths')}` : `<a class="me" href="#home" ${first ? 'aria-current="page"' : ''}><span>Federico Monroy</span></a>${first ? '' : nav('Pages')}`) + `<span class="top-r">${(first || page === cases) && !still.matches ? HOLD() : ''}<button type="button" class="ib" data-theme-b aria-label="${dark() ? 'Use light mode' : 'Use dark mode'}">${I(dark() ? 'sun' : 'moon')}</button></span>`;
  document.body.dataset.p = first ? 'home' : cur ? 'case' : 'page'; bar.setAttribute('aria-label', cur ? 'Paths' : 'Pages');
  bar.innerHTML = first ? '' : tabs.map(x => `<a href="${x.h}" data-k="${x.k}" ${x.on ? 'aria-current="page"' : ''}>${I(x.i)}${x.t}</a>`).join('');
  return was && ($$(`[data-k="${was}"]`).find(e => e.offsetParent));
}
function route(first) {
  let [id, v = ''] = (location.hash.slice(1) || 'home').split('-'); if (id === 'main') return; if (id === 'darwoft') id = 'brain'; v = OLD[v] || v;
  cur = CASES.find(c => c.go === id) || null; const page = !cur && (({ about, work, cv, credits })[id] || (id === 'story' || id === 'detail' || OLD[id] ? cases : home)); path = cur && PATHS.some(p => p[0] === v) ? v : 'story';
  Read.close(); wipe(); document.body.style.cssText = cur ? FIELD(cur) : '';
  const f = shell(page); scrollTo(0, 0);
  if (page) { page(); if (page !== home && page !== cases) Read.terms(main); } else keep(CasePage(main, cur, { path, next: nextCase(cur) }));
  if (first !== true) (f || main).focus({ preventScroll: true });
}
top.addEventListener('click', e => { const b = e.target.closest('[data-hold]'); if (!b) return; held = !held; movers.forEach(m => held ? m.hold() : m.play()); b.setAttribute('aria-label', (held ? 'Play' : 'Pause') + ' the animations'); b.innerHTML = I(held ? 'play' : 'pause'); });
top.addEventListener('click', e => { if (!e.target.closest('[data-theme-b]')) return; root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (x) {} const b = $('[data-theme-b]'); b.innerHTML = I(dark() ? 'sun' : 'moon'); b.setAttribute('aria-label', dark() ? 'Use light mode' : 'Use dark mode'); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('hashchange', () => route()); route(true);
})();
