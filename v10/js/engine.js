/* The prototype engine. One app = a set of screens. The same app feeds the previews, the showcase and the "Try" tab.
   Actions live in data-a: "go id", "set key value", "tog key". Several are joined with ";". */
window.APPS = {};
window.still = matchMedia('(prefers-reduced-motion:reduce)');

const Engine = (() => {
  const apply = (s, act) => {
    const n = { ...s };
    for (const part of act.split(';')) {
      const [op, k, ...v] = part.trim().split(' ');
      if (op === 'go') n.screen = k;
      if (op === 'set') n[k] = v.join(' ');
      if (op === 'tog') n[k] = !n[k];
    }
    return n;
  };

  // Update a live tree from new markup, node by node, so CSS transitions run.
  function morph(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; }
    if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
    if (a.nodeType !== 1) return;
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    const x = [...a.childNodes], y = [...b.childNodes];
    y.forEach((n, i) => x[i] ? morph(x[i], n) : a.append(n));
    x.slice(y.length).forEach(n => n.remove());
  }
  const parse = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content; };

  /* host: element to fill. live: run timers, clicks and 3D. near: closer on a phone, for a small stage. onAct: told about every action the visitor does.
     force: 'phone' or 'web', to see the same screens in the other frame. min: the height of a web screen in a small host.
     quiet: the empty space around the frame. born: the frame is drawn, and then its parts (js/birth.js). */
  function mount(host, id, { live = false, near = false, state, onChange, onAct, force = '', min = 0, quiet = null, born = true, delay = 0 } = {}) {
    const app = APPS[id];
    let s = { ...app.start, ...state }, timer = 0, dead = false;
    host.innerHTML = `<div class="dev"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i><b>${app.url || app.name}</b></div><div class="app" data-app="${id}"><div class="bg"></div></div></div>`;
    const dev = host.firstChild, box = dev.children[1], bg = box.firstChild;
    let cur = null, seen = false, ready = 0;

    const def = () => app.screens[s.screen];
    const kind = () => force || (def().dev === 'any' ? (s.dev || app.dev) : def().dev || app.dev);

    function fit() {
      if (dead) return;
      const Q = 2 * (quiet ?? (innerWidth > 900 ? 26 : 9)), W = host.clientWidth - Q, H = host.clientHeight - Q; if (W < 9 || H < 9) return;
      const d = kind(); dev.dataset.dev = d; dev.classList.toggle('cen', force === 'web' && (def().dev || app.dev) === 'phone'); // a phone screen on the web: one centered column
      dev.classList.toggle('notch', d === 'phone' && (def().dev || app.dev) === 'web'); // a web screen on the phone: room for the camera
      let w, h, k;
      const low = (live === true || near) && innerWidth <= 900; // on a small screen the prototype gets shorter, so its text stays readable
      if (d === 'phone') { w = 320; h = 36 + (low ? Math.max(430, Math.min(640, (H - 4) / Math.min(1.12, (W - 4) / 322) - 38)) : 640); k = Math.min(1.12, (H - 4) / (h + 2), (W - 4) / (w + 2)); }
      else { const mn = min || (near && innerWidth <= 900 ? 370 : low ? 440 : app.minH || 540); k = Math.min(1, H / mn); w = Math.min(1060, W / k); h = Math.min(696, H / k); }
      dev.style.width = w + 'px'; dev.style.height = h + 'px'; dev.style.setProperty('--k', k);
    }

    function render(back) {
      clearTimeout(timer);
      const d = def(), html = d.v(s); let fresh = false, was = null; dev.querySelector('.chrome b').textContent = d.url || app.url || app.name;
      if (cur && cur.dataset.s === s.screen) {
        const f = document.createElement('div'); f.append(parse(html));
        const x = [...cur.childNodes], y = [...f.childNodes];
        y.forEach((n, i) => x[i] ? morph(x[i], n) : cur.append(n)); x.slice(y.length).forEach(n => n.remove());
      } else {
        const old = cur; if (old) was = Birth.memo(box, old); cur = document.createElement('div');
        cur.className = 'scr'; cur.dataset.s = s.screen; cur.append(parse(html)); box.append(cur); fresh = true; old?.remove();
        cur.dataset.bg = d.bg || '';
      }
      if (d.bg) {
        bg.className = 'bg on b-' + d.bg; bg.dataset.m = d.bg;
        if (live && window.WORLD) WORLD.show(bg, d.bg, s, x => { step(x); onAct && onAct(x); });
      } else { bg.className = 'bg'; if (live && window.WORLD) WORLD.hide(bg); }
      if (still.matches || !live) cur.querySelectorAll('svg').forEach(v => { if (v.querySelector('animateMotion')) { v.pauseAnimations(); v.setCurrentTime(9); } });
      cur.querySelectorAll('video').forEach(v => { v.muted = true; if (v.now && v.now !== v.poster) v.load(); v.now = v.poster; // another clip in the same place
        const run = v.dataset.run ? v.dataset.run === '1' : !still.matches; if (live && run) v.play().catch(() => {}); else v.pause(); });
      fit(); if (fresh && born) ready = performance.now() + Birth.screen(dev, cur, { was, first: !seen, delay: seen ? 0 : delay, lines: !d.bg }); seen ||= fresh;
      if (live && live !== 'watch' && d.auto) timer = setTimeout(() => step(d.auto[1]), d.auto[0]);
      onChange && onChange(s, d);
    }
    function step(act) { if (dead) return; const from = s.screen; s = apply(s, act); if (s.screen === '_back') s.screen = from; render(/^go back-/.test(act)); }

    if (live && live !== 'watch') box.addEventListener('click', e => {
      const t = e.target.closest('[data-a]'); if (!t || t.closest('[inert]')) return;
      if (t.dataset.hold && e.detail) return; // a pointer has to hold; a keyboard can press
      act(t);
    });
    function act(t) {
      const back = t.classList.contains('back'), a = t.dataset.a;
      s = apply(s, a); render(back); Sound.tick(); onAct && onAct(a);
      if (!dev.contains(document.activeElement)) { cur.tabIndex = -1; cur.focus({ preventScroll: true }); }
    }
    if (live && live !== 'watch') box.addEventListener('pointerdown', e => {
      const t = e.target.closest('[data-hold]'); if (!t) return; const t0 = performance.now(); let raf;
      const tick = () => { const p = Math.min(1, (performance.now() - t0) / 550); t.style.setProperty('--p', p * 100 + '%'); if (p < 1) raf = requestAnimationFrame(tick); else { off(); act(t); } };
      const off = () => { cancelAnimationFrame(raf); t.style.setProperty('--p', '0%'); removeEventListener('pointerup', off); removeEventListener('pointercancel', off); };
      addEventListener('pointerup', off); addEventListener('pointercancel', off); tick();
    });
    if (live) box.addEventListener('input', e => { const t = e.target; if (t.dataset.k) { s = { ...s, [t.dataset.k]: +t.value }; render(); } });
    if (live === 'watch' || !live) box.inert = true;
    const ro = new ResizeObserver(fit); ro.observe(host);
    render();
    return { box, dev, host, app, get wait() { return Math.max(0, ready - performance.now()); }, get state() { return s; }, set(n, back) { s = { ...app.start, ...n }; render(back); }, find: a => cur.querySelector(`[data-a="${a}"]`) || cur.querySelector(a.startsWith('.') ? a : '[data-none]'), cur: () => cur, press: act,
      stop() { dead = true; clearTimeout(timer); ro.disconnect(); if (live && window.WORLD) WORLD.hide(bg); host.innerHTML = ''; } };
  }

  // Turns a show (a list of taps) into the state at each step.
  function states(app, show) {
    let s = { ...app.start }; const out = [];
    show.forEach((x, i) => { if (i && show[i - 1].tap && !x.fresh) s = apply(s, show[i - 1].act || show[i - 1].tap); s = { ...s, ...x.st }; out.push(s); });
    return out;
  }

  // Finds a target on the screen, brings it into view and says where it is.
  function spot(m, host, sel) {
    const t = m.find(sel); if (!t) return null;
    const sc = t.closest('.sc'); if (sc) { const a = t.getBoundingClientRect(), b = sc.getBoundingClientRect(), k = b.height / sc.offsetHeight || 1; if (a.bottom > b.bottom - 6 || a.top < b.top) sc.scrollTop += (a.top - b.top) / k - sc.offsetHeight / 2 + t.offsetHeight / 2; }
    const r = t.getBoundingClientRect(), h = host.getBoundingClientRect(), z = h.width / host.offsetWidth || 1, box = [(r.left - h.left) / z, (r.top - h.top) / z, r.width / z, r.height / z]; // z: the camera may be near
    return { t, box, x: box[0] + box[2] * (r.width > 120 ? .62 : .5), y: box[1] + box[3] * .55 };
  }
  const pointer = host => { const c = document.createElement('i'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.3 1.5L9.6 19z"/></svg><u></u>'; host.append(c); return c; };

  /* The camera. The visitor asks for the next step, and the view goes near the part that matters.
     It never shows what is outside the frame, and it goes back to the whole screen between two steps. */
  function lens(host) {
    host.innerHTML = '<div class="lensv"><div class="lens"></div></div>'; const v = host.firstChild, el = v.firstChild;
    const set = (x, y, z) => { el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); el.style.setProperty('--zz', z); el.dataset.near = z > 1.02 ? 1 : ''; };
    return { el, get near() { return !!el.dataset.near; }, whole() { set(0, 0, 1); },
      to([x, y, w, h], max = 1.5) { const W = v.clientWidth, H = v.clientHeight, z = Math.max(1, Math.min(max, W * .88 / w, H * .8 / h)), c = (a, b, L) => Math.min(0, Math.max(L - L * z, L / 2 - (a + b / 2) * z)); set(c(x, w, W), c(y, h, H), z); } };
  }
  /* The bar under the frame. The same for a real capture and for a screen rebuilt in code. */
  const BAR = '<div class="gbar"><div class="seg" aria-hidden="true"></div><p aria-live="polite"></p><button type="button" class="gb" data-gp aria-label="The step before"></button><button type="button" class="gz" data-gz aria-pressed="false">Whole screen</button><button type="button" class="gn" data-gn></button></div>';
  function bar(host, { prev, next, zoom }) {
    host.insertAdjacentHTML('beforeend', BAR); const g = host.lastChild, q = k => g.querySelector(`[data-${k}]`); q('gp').innerHTML = I('arrow-left');
    g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; 'gp' in b.dataset ? prev() : 'gz' in b.dataset ? zoom() : next(); });
    return { g, say(t, n, N, over, label, back) { g.querySelector('p').innerHTML = KEY(t); g.querySelector('.seg').innerHTML = Array.from({ length: N }, (_, k) => `<i class="${k < n ? 'was' : k === n && !over ? 'now' : ''}"></i>`).join(''); q('gp').disabled = !back; q('gn').innerHTML = label + I('arrow-right'); }, zoom(near, can) { const b = q('gz'); b.textContent = near ? 'Whole screen' : 'Go near'; b.disabled = !can; } };
  }

  /* The guide of the Try path, for the screens rebuilt in code. One line says what this is, and Next does the step.
     The screen is also live: the part with the line around it does the same thing.
     The visitor can leave the steps and explore. Then Continue brings them back. */
  function guide(host, id, show, { onStep, onEnd, force, last = 'Continue' } = {}) {
    const app = APPS[id], list = states(app, show); let i = 0, t = 0, zt = 0, look = 0, lost = false, over = false, dead = false; const L = lens(host), B = bar(host, { prev: () => prev(), next: () => next(), zoom: () => { clearTimeout(zt); if (L.near) { L.whole(); aim(); } else { A.hide(); near(); } B.zoom(L.near, !!show[i].tap); } }), A = Aside(L.el.parentNode);
    const taps = show.filter(s => s.tap).length;
    const say = () => { const done = over ? taps : show.slice(0, i).filter(s => s.tap).length, before = show.slice(0, i).some(s => s.tap);
      B.say(lost ? 'You are looking around. Continue goes back to the steps.' : show[i].say, done, taps, over, over ? last : lost ? 'Continue' : 'Next', !lost && before); onStep && onStep(i, show[i], { lost, over }); };
    /* the 3D screens stay whole: the world has its own camera */
    const near = () => { if (dead || !m || lost || over || !show[i].tap || m.cur().dataset.bg) return; const p = spot(m, L.el, show[i].tap); p && L.to(p.box, innerWidth > 900 ? 1.35 : 1.7); };
    const key = t => (t.match(/\*([^*]+)\*/) || [])[1];
    const aim = () => { clearTimeout(zt); L.whole(); A.hide(); if (!m) return; B.zoom(false, !!show[i].tap && !lost && !over && !m.cur().dataset.bg); if (lost || m.dev.dataset.dev !== 'phone') return; const w = m.wait; zt = setTimeout(() => { if (dead || !m) return; const p = show[i].tap && spot(m, L.el, show[i].tap); A.show({ dev: m.dev, y: () => p ? p.y : m.dev.getBoundingClientRect().top - L.el.getBoundingClientRect().top + 90, key: key(show[i].say) }); }, w + 60); };
    const glow = () => { if (dead || !m) return; cancelAnimationFrame(look); look = requestAnimationFrame(() => { m.host.querySelectorAll('.hint').forEach(x => x.classList.remove('hint')); if (lost || over || !show[i].tap) return; const e = spot(m, L.el, show[i].tap)?.t; if (e) { e.style.setProperty('--hd', Math.max(0, m.wait) + 'ms'); e.classList.add('hint'); } }); };
    function enter(n) {
      clearTimeout(t); i = n; const x = show[i]; lost = false; over = i === show.length - 1 && !x.tap; say(); glow(); aim();
      if (!x.tap && !over) t = setTimeout(() => { if (show[i + 1].st) m.set(list[i + 1]); enter(i + 1); }, x.d || 2600);
    }
    function did(a) {
      const x = show[i]; if (over || lost) return;
      if (x.tap && a === (x.act || x.tap)) { if (i === show.length - 1) { over = true; return say(); } if (show[i + 1].st) m.set(list[i + 1]); return enter(i + 1); }
      setTimeout(() => { if (dead || over || lost || !show[i].tap || m.find(show[i].tap)) return; lost = true; clearTimeout(t); aim(); say(); }, 500);
    }
    function next() {
      if (over) return onEnd && onEnd(); if (lost) { m.set(list[i]); return enter(i); }
      const q = show[i].tap && m.find(show[i].tap); if (q) return m.press(q);
      clearTimeout(t); if (i === show.length - 1) { over = true; return say(); } if (show[i].tap || show[i + 1].st) m.set(list[i + 1]); enter(i + 1);
    }
    const prev = () => { let k = i - 1; while (k > 0 && !show[k].tap) k--; if (k >= 0) { m.set(list[k], true); enter(k); } };
    let m = null; m = mount(L.el, id, { live: true, state: list[0], onChange: glow, onAct: did, force });
    L.el.classList.add('gd'); const c = pointer(L.el); enter(0);
    return { m, aim, get step() { return i; }, next, prev, get over() { return over; },
      show() { const p = !lost && !over && show[i].tap && spot(m, L.el, show[i].tap); if (!p) return; const at = i;
        c.className = 'cur on' + (m.dev.dataset.dev === 'web' && innerWidth > 900 ? '' : ' touch'); c.style.transform = `translate(${p.x}px,${p.y}px)`;
        setTimeout(() => { if (dead || at !== i) return; c.classList.add('hit'); p.t.classList.add('press'); }, still.matches ? 0 : 800);
        setTimeout(() => { if (dead || at !== i) return; c.className = 'cur'; const q = m.find(show[i].tap); q && m.press(q); }, still.matches ? 0 : 1100); },
      again() { m.set(list[0]); enter(0); },
      refresh() { m.set(m.state); }, stop() { dead = true; clearTimeout(t); clearTimeout(zt); A.stop(); m.stop(); host.innerHTML = ''; } };
  }

  /* The showcase. A cursor travels, clicks, and the screen answers. */
  function showcase(host, id, show, { onStep, loop = false, mini = 0, wait = 0 } = {}) {
    const app = APPS[id], list = states(app, show), m = mount(host, id, { live: mini ? false : 'watch', state: list[0], min: mini, quiet: mini ? 0 : null, delay: wait });
    const cur = pointer(host);
    let i = 0, playing = false, timers = [];
    const later = (f, ms) => timers.push(setTimeout(f, ms)), clear = () => { timers.forEach(clearTimeout); timers = []; };
    const at = sel => spot(m, host, sel);
    function to(n, auto) {
      clear(); const back = n < i; i = Math.max(0, Math.min(show.length - 1, n));
      m.set(list[i], back); cur.className = 'cur ' + (m.dev.dataset.dev === 'web' && innerWidth > 900 ? '' : 'touch') + (cur.dataset.on ? ' on' : '');
      onStep && onStep(i, show[i], playing);
      if (auto) run();
    }
    function run() {
      const x = show[i], d = mini ? (x.d || 1500) : (x.d || 1500 + x.say.length * 38);
      if (x.tap) {
        later(() => { const p = at(x.tap); if (p && !still.matches) { cur.dataset.on = 1; cur.classList.add('on'); cur.style.transform = `translate(${p.x}px,${p.y}px)`; } }, mini ? 350 : Math.min(900, d * .3));
        later(() => { const p = at(x.tap); if (p) { p.t.classList.add('press'); if (p.t.dataset.hold) { p.t.style.transition = '--p .3s'; p.t.style.setProperty('--p', '100%'); } cur.classList.add('hit'); mini || Sound.tick(); setTimeout(() => cur.classList.remove('hit'), 380); } }, d - 330);
      }
      later(() => { if (i < show.length - 1) to(i + 1, true); else if (loop) to(0, true); else { playing = false; onStep && onStep(i, show[i], false, true); } }, d);
    }
    return { m, get i() { return i; }, get playing() { return playing; },
      play() { if (playing) return; playing = true; if (i === show.length - 1) to(0, true); else { onStep && onStep(i, show[i], true); run(); } },
      pause() { playing = false; clear(); onStep && onStep(i, show[i], false); },
      to(n) { const p = playing; to(n, p); }, stop() { clear(); m.stop(); } };
  }
  return { mount, showcase, guide, lens, bar };
})();

/* Off until the visitor turns it on. */
const Sound = (() => {
  let ctx = null;
  return { get on() { return !!ctx; },
    toggle() { if (ctx) { ctx.close(); ctx = null; } else { try { ctx = new AudioContext(); ctx.resume().catch(() => {}); this.tick(); } catch (e) { ctx = null; } } return !!ctx; },
    tick() { if (!ctx) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(1250, t); o.frequency.exponentialRampToValueAtTime(420, t + .05); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.0008, t + .08); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .09); } };
})();

/* Small builders shared by every app. */
const I = n => window.ico(n);
/* A silent clip. Without motion, the poster stays. run: 1 plays, 0 is paused, nothing means automatic. */
const VID = (n, c = '', run = '') => `<video class="vid ${c}" ${run === '' ? '' : `data-run="${run}"`} muted loop playsinline preload="none" poster="media/${n}.webp" aria-hidden="true"><source src="media/${n}.mp4" type="video/mp4"><source src="media/${n}.webm" type="video/webm"></video>`;
const U = {
  btn: (t, a, c = '') => `<button type="button" class="b ${c}" data-a="${a}">${t}</button>`,
  row: ({ i, t, s = '', r = '', a, c = '' }) => `<${a ? 'button type="button"' : 'div'} class="row ${c}" ${a ? `data-a="${a}"` : ''}>${i ? `<i class="ic">${i.length < 3 ? i : I(i)}</i>` : ''}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${r ? `<em>${r}</em>` : ''}${a ? I('caret-right') : ''}</${a ? 'button' : 'div'}>`,
  opt: (t, s, on, a) => `<button type="button" class="opt ${on ? 'on' : ''}" aria-pressed="${!!on}" data-a="${a}"><i></i><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`,
  fld: (l, v, c = '', h = '') => `<div class="fld ${c}"><label>${l}</label><p>${v}</p>${h ? `<small>${h}</small>` : ''}</div>`,
  kv: a => `<dl class="kv">${a.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
  tag: (t, c = '') => `<span class="tag ${c}">${t}</span>`,
  tabs: (a, on) => `<div class="tabs">${a.map(([t, act]) => `<button type="button" data-a="${act}" class="${t === on ? 'on' : ''}" aria-pressed="${t === on}">${t}</button>`).join('')}</div>`,
  top: (t, back, r = '') => `<div class="ptop">${back ? `<button type="button" class="back" aria-label="Back" data-a="${back}">${I('arrow-left')}</button>` : '<s></s>'}<b>${t}</b>${r || '<s></s>'}</div>`
};
