/* Live screens: a small state, render and morph engine. No dependencies. */
(() => {
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPRING = 'cubic-bezier(.34,1.32,.64,1)';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- sound: off until the visitor presses the sound button ---------- */
  let ac = null, out = null;
  const sound = {
    on: false,
    toggle() {
      this.on = !this.on;
      if (this.on && !ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { this.on = false; return; }
        ac = new AC(); out = ac.createGain(); out.gain.value = .16; out.connect(ac.destination);
      }
      if (ac) this.on ? ac.resume() : ac.suspend();
      this.play('ok');
    },
    tone(f, at, len, type = 'sine', vol = .5) {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
      o.type = type; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(g).connect(out); o.start(t); o.stop(t + len);
    },
    play(kind) {
      if (!this.on || !ac) return;
      if (kind === 'click') this.tone(1500, 0, .035, 'triangle', .3);
      if (kind === 'ok') { this.tone(587, 0, .13); this.tone(880, .09, .18); }
      if (kind === 'bad') this.tone(196, 0, .2, 'triangle', .5);
      if (kind === 'whoosh') {
        const n = ac.sampleRate * .28, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
        for (let k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * Math.sin(Math.PI * k / n) ** 2;
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = buf;
        f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(300, ac.currentTime);
        f.frequency.exponentialRampToValueAtTime(1800, ac.currentTime + .26);
        s.connect(f).connect(out); s.start();
      }
    }
  };

  /* ---------- templating helpers ---------- */
  const b = (act, label, o = {}) =>
    `<button type="button" class="b ${o.c || ''}" data-a="${act}"${o.v !== undefined ? ` data-v="${esc(o.v)}"` : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.dis ? ' disabled' : ''}${o.on !== undefined ? ` aria-pressed="${!!o.on}"` : ''}${o.label ? ` aria-label="${esc(o.label)}"` : ''}>${label}</button>`;
  const seg = (act, opts, cur, label) =>
    `<div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([v, t]) => b(act, t, { v, on: String(v) === String(cur) })).join('')}</div>`;
  const inp = (path, val, label, o = {}) =>
    `<label class="f ${o.bad ? 'bad' : ''}"><span>${label}</span><input data-i="${path}" value="${esc(val)}" placeholder="${esc(o.ph || '')}" autocomplete="off" ${o.bad ? 'aria-invalid="true"' : ''}>${o.bad ? `<em class="err">${o.bad}</em>` : o.hint ? `<em>${o.hint}</em>` : ''}</label>`;
  const tip = t => `<button type="button" class="tip" data-tip="${esc(t)}" aria-label="${esc(t)}">?</button>`;
  const badge = (t, k = '') => `<span class="badge ${k}">${t}</span>`;
  const spin = t => `<div class="load"><i class="spin"></i>${t}</div>`;
  const skel = n => `<div class="skels" aria-label="Loading">${'<i></i>'.repeat(n)}</div>`;
  const empty = (t, btn = '') => `<div class="empty"><p>${t}</p>${btn}</div>`;
  const count = (n, pre = '', suf = '') => `<b class="num" data-count="${n}" data-pre="${pre}" data-suf="${suf}">${pre}${n}${suf}</b>`;
  const P = {
    play: 'M7 4.5v15l12-7.5z', pause: 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z', check: 'M4.5 12.5l5 5L19.5 7', x: 'M6 6l12 12M18 6L6 18',
    pin: 'M12 21s7-6.2 7-11.5A7 7 0 005 9.500C5 14.800 12 21 12 21z', search: 'M10.500 4a6.500 6.500 0 110 13 6.500 6.500 0 010-13zM15.500 15.500L20 20', down: 'M12 4v11m-5-5l5 5 5-5M5 20h14', plus: 'M12 5v14M5 12h14',
    left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9a3 3 0 110 6 3 3 0 010-6z', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3'
  };
  const ic = (n, fill) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;

  /* ---------- morph: keep live nodes so CSS transitions and focus survive ---------- */
  function countTo(el, to, instant) {
    const pre = el.dataset.pre, suf = el.dataset.suf, from = el._n ?? 0; el._n = to;
    if (instant || reduced() || from === to) { el.textContent = pre + to + suf; return; }
    const t0 = performance.now(), run = ++el._run || (el._run = 1);
    (function f(t) {
      if (el._run !== run) return;
      const p = Math.max(0, Math.min(1, (t - t0) / 700)), e = 1 - (1 - p) ** 3;
      el.textContent = pre + Math.round(from + (to - from) * e) + suf;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  function morph(a, z) {
    if (z.hasAttribute('data-keep') && a.getAttribute('data-keep') === z.getAttribute('data-keep')) return;
    for (const { name } of [...a.attributes]) if (!z.hasAttribute(name)) a.removeAttribute(name);
    for (const { name, value } of [...z.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    if (a.matches('input,textarea,select')) {
      if (a.type === 'checkbox') a.checked = z.checked; else if (a.value !== z.value) a.value = z.value;
      if (!a.matches('select')) return;
    }
    if (a.hasAttribute('data-count')) return;
    const keyed = new Map(), used = new Set();
    for (const c of a.children) if (c.dataset && c.dataset.k) keyed.set(c.dataset.k, c);
    let cur = a.firstChild;
    for (const n of [...z.childNodes]) {
      const key = n.dataset && n.dataset.k; let m = null;
      if (key) { m = keyed.get(key); if (m && m.nodeName !== n.nodeName) m = null; }
      else {
        m = cur;
        while (m && ((m.dataset && m.dataset.k) || used.has(m))) m = m.nextSibling;
        if (m && (m.nodeName !== n.nodeName || (m.classList && n.classList && m.classList[0] !== n.classList[0]))) m = null;
      }
      if (m) {
        used.add(m);
        if (m === cur) cur = cur.nextSibling; else a.insertBefore(m, cur);
        if (m.nodeType === 1) morph(m, n); else if (m.data !== n.data) m.data = n.data;
      } else { a.insertBefore(n, cur); used.add(n); }
      while (cur && used.has(cur)) cur = cur.nextSibling;
    }
    for (const c of [...a.childNodes]) if (!used.has(c)) c.remove();
  }

  /* ---------- instances ---------- */
  const defs = {}, clone = o => JSON.parse(JSON.stringify(o));
  const def = (id, d) => { defs[id] = d; };

  function mount(host, { id, screen, demo = false, init, onchange } = {}) {
    const D = defs[id], KEY = 'v3:' + id;
    let s = clone(D.state), pending = 0, gen = 0;
    if (!demo) try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o) for (const k in s) if (k in o) s[k] = o[k]; } catch { }
    if (init) init(s);
    host.classList.add('app', 'app-' + id);
    host.innerHTML = '<div class="view"></div><div class="toasts" role="status"></div>';
    const view = host.firstChild, toasts = host.lastChild;
    const I = {
      id, demo, host, screen, instant: false,
      get s() { return s; },
      save() { if (!demo && !pending) try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { } },
      after(ms, fn) {
        if (I.instant) { fn(); return; }
        const g = gen; pending++;
        setTimeout(() => { if (g !== gen) return; pending--; fn(); I.render(); }, ms);
      },
      loop(ms, fn) { if (!I.instant) { const g = gen, sc = I.screen; setTimeout(() => { if (g === gen && sc === I.screen && host.isConnected) { fn(); I.render(); } }, ms); } },
      toast(msg, kind = 'ok') {
        if (I.instant) return;
        const t = document.createElement('div'); t.className = 'toast ' + kind;
        t.innerHTML = ic(kind === 'bad' ? 'x' : 'check') + `<span>${msg}</span>`;
        toasts.replaceChildren(t); sound.play(kind === 'bad' ? 'bad' : 'ok');
        setTimeout(() => t.remove(), 3200);
      },
      go(sc) { I.screen = sc; I.render(); },
      act(name, v, el) {
        const f = D.acts[name]; if (!f) return;
        f(s, v, I, el); I.render();
      },
      set(path, val) {
        const ks = path.split('.'), last = ks.pop(); let o = s; for (const k of ks) o = o[k];
        o[last] = val; if (D.input) D.input(s, path, I); I.render();
      },
      reset(all) {
        gen++; pending = 0; const n = clone(D.state);
        if (all) s = n; else for (const k of (D.screens[I.screen].own || Object.keys(n))) s[k] = n[k];
        if (init && demo) init(s); toasts.replaceChildren(); I.render();
      },
      render() {
        const d = D.screens[I.screen], fl = new Map(), move = !I.instant && !reduced();
        if (move) for (const e of view.querySelectorAll('[data-f]')) fl.set(e.dataset.f, e.getBoundingClientRect());
        const t = document.createElement('div'); t.className = 'view'; if (view.hasAttribute('style')) t.setAttribute('style', view.getAttribute('style'));
        t.innerHTML = `<div class="scr scr-${I.screen}" data-k="${I.screen}">${d.render(s, I)}</div>`;
        const had = host.contains(document.activeElement);
        morph(view, t);
        for (const c of view.querySelectorAll('[data-count]')) if (c._n !== +c.dataset.count) countTo(c, +c.dataset.count, I.instant);
        if (move && fl.size) {
          const k = host.getBoundingClientRect().width / host.offsetWidth || 1;
          for (const e of view.querySelectorAll('[data-f]')) {
            const o = fl.get(e.dataset.f); if (!o) continue; const r = e.getBoundingClientRect();
            const x = (o.left - r.left) / k, y = (o.top - r.top) / k;
            if (Math.abs(x) + Math.abs(y) > 2) e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 380, easing: SPRING });
          }
        }
        if (had && !host.contains(document.activeElement)) { const n = host.closest('[tabindex="-1"],[role=tabpanel]'); n && n.focus({ preventScroll: true }); }
        I.save(); onchange && onchange(I);
      },
      done() { const d = D.screens[I.screen]; return d.done ? !!d.done(s) : false; },
      destroy() { gen++; host.replaceChildren(); }
    };

    /* events */
    host.addEventListener('click', e => {
      const t = e.target.closest('[data-a]'); if (!t || t.disabled) return;
      if (host._drag) return;
      sound.play('click'); I.act(t.dataset.a, t.dataset.v, t);
    });
    host.addEventListener('input', e => { const p = e.target.dataset.i; if (p) I.set(p, e.target.type === 'range' ? +e.target.value : e.target.value); });
    host.addEventListener('submit', e => e.preventDefault());
    let g = null;
    host.addEventListener('pointerdown', e => {
      if (demo || e.button) return;
      const el = e.target.closest('[data-hold],[data-drag],[data-pan],[data-swipe]'); if (!el) return;
      const d = el.dataset;
      g = { el, x: e.clientX, y: e.clientY, kind: d.hold ? 'hold' : d.drag ? 'drag' : d.pan ? 'pan' : 'swipe', px: e.clientX, py: e.clientY };
      if (g.kind === 'hold') I.act(d.hold, 'down', e);
      if (g.kind === 'drag' && e.target.closest('button')) g = null;
    });
    addEventListener('pointermove', e => {
      if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) { host._drag = true; }
      if (g.kind === 'drag') { g.el.style.transform = `translate(${dx}px,${dy}px)`; g.el.classList.add('dragging'); }
      if (g.kind === 'pan') { I.act(g.el.dataset.pan, { dx: e.clientX - g.px, dy: e.clientY - g.py }); g.px = e.clientX; g.py = e.clientY; }
      if (g.kind === 'swipe' && g.el.dataset.follow) g.el.style.translate = `${dx * .5}px 0`;
    });
    const end = e => {
      if (!g) return; const o = g; g = null; const dx = e.clientX - o.x;
      setTimeout(() => { host._drag = false; });
      if (o.kind === 'hold') I.act(o.el.dataset.hold, 'up');
      if (o.kind === 'swipe') { o.el.style.translate = ''; if (Math.abs(dx) > 36) I.act(o.el.dataset.swipe, dx < 0 ? 'next' : 'prev'); }
      if (o.kind === 'drag') {
        o.el.style.pointerEvents = 'none'; const at = document.elementFromPoint(e.clientX, e.clientY);
        o.el.style.pointerEvents = ''; o.el.classList.remove('dragging');
        const z = at && at.closest('[data-drop]');
        o.el.style.transform = '';
        if (z && host.contains(z)) I.act(o.el.dataset.drag, { item: o.el.dataset.id, to: z.dataset.drop });
      }
    };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    host.addEventListener('contextmenu', e => { if (e.target.closest('[data-hold]')) e.preventDefault(); });
    host.addEventListener('keydown', e => {
      const h = e.target.closest('[data-hold]');
      if (h && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) I.act(h.dataset.hold, 'down'); return; }
      const ks = D.screens[I.screen].keys;
      if (!ks || e.target.matches('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ' && e.target.matches('button')) return;
      const m = ks[e.key]; if (m) { e.preventDefault(); I.act(m[0], m[1]); }
    });
    host.addEventListener('keyup', e => { const h = e.target.closest('[data-hold]'); if (h && (e.key === ' ' || e.key === 'Enter')) I.act(h.dataset.hold, 'up'); });
    I.render(); return I;
  }

  /* ---------- shell: the product with a tab per screen ---------- */
  function shell(root) {
    const id = root.dataset.shell, D = defs[id], names = Object.keys(D.screens);
    let seen = {}; try { seen = JSON.parse(sessionStorage.getItem('v3:done:' + id)) || {}; } catch { }
    const start = names.includes(location.hash.slice(5)) && location.hash.startsWith('#try-') ? location.hash.slice(5) : names[0];
    root.innerHTML = `<div class="tabs" role="tablist" aria-label="Live screens" aria-orientation="vertical">${names.map(n =>
      `<button type="button" role="tab" id="t-${n}" aria-controls="panel" data-s="${n}"><i class="tick">${ic('check')}</i><span>${D.screens[n].name}</span></button>`).join('')}</div>
      <div class="panel" role="tabpanel" id="panel" tabindex="-1">
        <div class="hint"><p><b>Try it</b> <span class="h"></span></p><button type="button" class="reset">Reset screen</button></div>
        <div class="frame ${D.device}"><div class="host"></div></div>
        <p class="note"></p>
        <div class="pager"><button type="button" class="prev">${ic('left')}<span></span></button><button type="button" class="next"><span></span>${ic('right')}</button></div>
      </div>`;
    const tabs = [...root.querySelectorAll('[role=tab]')], q = c => root.querySelector(c);
    const sync = I => {
      const n = I.screen, k = names.indexOf(n), d = D.screens[n];
      if (I.done() && !seen[n]) { seen[n] = 1; try { sessionStorage.setItem('v3:done:' + id, JSON.stringify(seen)); } catch { } }
      tabs.forEach(t => {
        const on = t.dataset.s === n; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        t.classList.toggle('seen', !!seen[t.dataset.s]);
        if (on && root._s !== n && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollTo({ left: t.offsetLeft - 24, behavior: reduced() ? 'auto' : 'smooth' });
      });
      root._s = n; q('.panel').setAttribute('aria-labelledby', 't-' + n);
      if (q('.h').innerHTML !== d.try) q('.h').innerHTML = d.try;
      q('.note').innerHTML = d.note || '';
      const pr = names[k - 1], nx = names[k + 1];
      q('.prev').hidden = !pr; q('.next').hidden = !nx;
      if (pr) q('.prev span').textContent = D.screens[pr].name; if (nx) q('.next span').textContent = D.screens[nx].name;
    };
    const I = mount(q('.host'), { id, screen: start, onchange: sync });
    q('.tabs').addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) I.go(t.dataset.s); });
    q('.tabs').addEventListener('keydown', e => {
      const k = names.indexOf(I.screen), m = { ArrowDown: k + 1, ArrowRight: k + 1, ArrowUp: k - 1, ArrowLeft: k - 1, Home: 0, End: names.length - 1 }[e.key];
      if (m === undefined) return; e.preventDefault(); const n = (m + names.length) % names.length; I.go(names[n]); tabs[n].focus();
    });
    q('.reset').addEventListener('click', () => I.reset());
    q('.prev').addEventListener('click', () => I.go(names[names.indexOf(I.screen) - 1]));
    q('.next').addEventListener('click', () => I.go(names[names.indexOf(I.screen) + 1]));
    return I;
  }

  window.V3 = { def, defs, mount, shell, sound, reduced, esc, b, seg, inp, tip, badge, spin, skel, empty, count, ic };
})();
