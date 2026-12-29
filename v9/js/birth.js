/* The birth of a screen. A screen is never a picture that slides in: the motion makes it.
   1 the frame is drawn   2 its parts are drawn as lines   3 each part fills, in order   4 the lines leave, the shadow lands, and it stays still.
   When a step changes the screen, only the parts that changed are built again. The same for a screen in code and for a real capture. */
window.KEY = s => String(s).replace(/\*([^*]+)\*/g, '<b class="key">$1</b>').replace(/to be confirmed/gi, m => `<span class="tbc">${m}</span>`);
window.PLAIN = s => String(s).replace(/\*/g, '');
window.Birth = (() => {
  const LL = 'cubic-bezier(.16,1,.3,1)', TR = 'cubic-bezier(.65,0,.35,1)', RE = 'cubic-bezier(.45,0,.15,1)', SA = 'cubic-bezier(.7,0,.84,0)';
  const run = (el, f, delay, duration, easing, fill = 'backwards') => el.animate(f, { delay, duration, easing, fill });
  const wipe = (el, d, ms = 480) => run(el, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], d, ms, LL);
  const trace = (p, d, ms, out) => { run(p, [{ strokeDashoffset: 1.002 }, { strokeDashoffset: 0 }], d, ms, TR); if (out) run(p, [{ strokeDashoffset: 0 }, { strokeDashoffset: -1.002 }], out, 320, SA, 'forwards'); };
  const sheet = (w, h, z, html, c = '') => { const t = document.createElement('div'); t.innerHTML = `<svg class="bl ${c}" aria-hidden="true" viewBox="0 0 ${w} ${h}" style="--lw:${1 / z}px" preserveAspectRatio="none">${html}</svg>`; return t.firstChild; };
  const P = d => `<path pathLength="1" d="${d}"/>`, box = ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`;

  /* the parts of a live screen, in reading order: a surface first, then what is on it */
  function parts(scr, A, z) {
    const out = [], H = A.height / z, W = A.width / z;
    const walk = (el, n) => { if (/^(SCRIPT|STYLE|svg|BR)$/i.test(el.nodeName) && n < 1) return; const b = el.getBoundingClientRect(), r = [(b.left - A.left) / z, (b.top - A.top) / z, b.width / z, b.height / z];
      const kids = [...el.children].filter(k => !/^(BR|SCRIPT)$/.test(k.nodeName)); if (!b.width && !b.height) { kids.forEach(k => walk(k, n + 1)); return; }
      if (r[1] >= H || r[1] + r[3] <= 0 || r[0] >= W || r[2] < 6 || r[3] < 5) return;
      const s = getComputedStyle(el), solid = !/, 0\)$|transparent/.test(s.backgroundColor) || s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) > 0, text = [...el.childNodes].some(k => k.nodeType === 3 && k.data.trim());
      const small = r[3] < (r[2] > 260 ? 74 : 60), open = kids.length && !text && !small && n < 9 && !(solid && r[3] < 96);
      if (!open || solid && n && r[3] < H * .92) out.push({ el, r, solid }); if (open) kids.forEach(k => walk(k, n + 1)); };
    [...scr.children].forEach(k => walk(k, 0)); return out;
  }
  const name = p => p.el.nodeName + p.r.map(Math.round).join() + p.el.textContent.slice(0, 90) + (p.el.className?.baseVal ?? p.el.className);
  const clear = app => { app.querySelectorAll(':scope>.bl,:scope>.prt').forEach(x => x.remove()); };
  const memo = (app, scr) => { const A = app.getBoundingClientRect(), z = A.width / app.offsetWidth || 1; return A.width ? new Set(parts(scr, A, z).map(name)) : null; };

  /* the frame: outline, bar, then the color of the product */
  function frame(dev, d, z) {
    const w = dev.clientWidth, h = dev.clientHeight, s = sheet(w, h, z, P(`M12 .5H${w - 12}Q${w - .5} .5 ${w - .5} 12V${h - 12}Q${w - .5} ${h - .5} ${w - 12} ${h - .5}H12Q.5 ${h - .5} .5 ${h - 12}V12Q.5 .5 12 .5`) + P(`M0 36H${w}`), 'fr'), c = dev.firstElementChild, app = dev.querySelector('.app');
    dev.append(s); [...s.children].forEach((p, k) => trace(p, d + k * 260, k ? 420 : 760));
    run(dev, [{ backgroundColor: 'transparent', borderColor: 'transparent' }, { backgroundColor: 'transparent', borderColor: 'transparent' }], 0, d + 60, 'linear', 'none');
    run(c, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], d + 300, 420, LL); run(app, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], d + 420, 520, RE);
    setTimeout(() => s.remove(), d + 1100); return d + 620;
  }
  const land = (dev, d) => dev.closest('.pv,.hst') && run(dev, [{ boxShadow: '0 0 0 0 var(--fs)' }, { boxShadow: 'var(--sx) var(--sx) 0 0 var(--fs)' }], d, 420, LL);

  /* a screen in code. was: the parts of the screen before. Returns how long it takes, in ms */
  function screen(dev, scr, { was = null, first = false, delay = 0, lines = true } = {}) {
    const app = dev.querySelector('.app'); clear(app); if (still.matches || !dev.offsetWidth || document.hidden) return 0;
    const A = app.getBoundingClientRect(), z = A.width / app.offsetWidth || 1; let t0 = first ? frame(dev, delay, z) : delay;
    let L = parts(scr, A, z); if (was) L = L.filter(p => !was.has(name(p))); if (!L.length) return t0;
    const n = L.length, step = Math.min(first ? 75 : 55, (first ? 850 : 480) / n), draw = first ? 380 : 260;
    if (lines) { const s = sheet(app.offsetWidth, app.offsetHeight, z, L.map(({ r: [x, y, w, h], solid }) => P(solid ? box([Math.max(.5, x + .5), y + .5, w - 1, h - 1]) : `M${x} ${y + h}h${w}`)).join('')); app.append(s);
      [...s.children].forEach((p, k) => trace(p, t0 + k * step, draw, t0 + k * step + draw + 260)); setTimeout(() => s.remove(), t0 + n * step + draw + 640); }
    L.forEach((p, k) => wipe(p.el, t0 + k * step + draw * .55));
    const end = t0 + n * step + draw + 420; if (first) land(dev, end - 420); return end;
  }
  /* a real capture: its blocks were found in the image (js/parts.js). At the end the capture itself is there, whole */
  function capture(dev, k, z, { first = true, delay = 0 } = {}) {
    const app = dev.querySelector('.app'), img = app.querySelector('img'), [bg, L] = PARTS[k], [W, H] = CAPSIZE[k]; clear(app); if (still.matches || !dev.offsetWidth || document.hidden) return 0;
    const dk = parseInt(bg.slice(1, 3), 16) < 110; app.style.background = bg; app.style.setProperty('--bi', dk ? '#F4F2ED' : '#171A1C');
    const t0 = first ? frame(dev, delay, 1) : delay, n = L.length, step = Math.min(70, 800 / n), draw = 340, s = sheet(W, H, z, L.map(r => P(box(r))).join('')); app.append(s);
    [...s.children].forEach((p, i) => trace(p, t0 + i * step, draw, t0 + i * step + draw + 240));
    const D = L.map(([x, y, w, h], i) => { const e = document.createElement('i'); e.className = 'prt'; e.style.cssText = `left:${x / W * 100}%;top:${y / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%;background-image:url(img/ui/${k}.webp);background-size:${W / w * 100}% ${H / h * 100}%;background-position:${W > w ? x / (W - w) * 100 : 0}% ${H > h ? y / (H - h) * 100 : 0}%`; app.append(e); wipe(e, t0 + i * step + draw * .55); return e; });
    const end = t0 + n * step + draw + 240; run(img, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], end, 380, RE); setTimeout(() => { D.forEach(e => e.remove()); s.remove(); }, end + 440); if (first) land(dev, end); return end + 380;
  }
  /* a drawing becomes a screen: the color of the case grows from one part of the drawing until it fills the stage */
  function grow(host, svg, seed) {
    const h = host.getBoundingClientRect(), m = svg.getScreenCTM(), a = [m.a * seed[0] + m.e, m.d * seed[1] + m.f, m.a * seed[2], m.d * seed[3]];
    const x = a[0] - h.left, y = a[1] - h.top; svg.classList.add('gone');
    run(host, [{ clipPath: `inset(${y}px ${Math.max(0, h.width - x - a[2])}px ${Math.max(0, h.height - y - a[3])}px ${x}px)`, offset: 0 }, { clipPath: `inset(${y}px ${Math.max(0, h.width - x - a[2])}px ${Math.max(0, h.height - y - a[3])}px ${x}px)`, offset: .22 }, { clipPath: 'inset(0px 0px 0px 0px)', offset: 1 }], 0, 1050, RE); return 780;
  }
  return { screen, capture, grow, memo, wipe, run, trace, LL, TR, RE };
})();

/* The margin. Next to a phone there is room: the key word goes there, tied by one line to the part it talks about.
   For a real capture, that part is also shown larger. Nothing here crosses the screen. */
window.Aside = host => { const el = document.createElement('div'); el.className = 'asd'; el.setAttribute('aria-hidden', 'true'); host.append(el); let last = null, tm = 0, at = 0;
  const put = (now) => { if (!last) return; const { dev, y, key, crop, delay = 0 } = last, W = host.clientWidth, H = host.clientHeight, a = dev.getBoundingClientRect(), b = host.getBoundingClientRect(), R = a.right - b.left, room = W - R; if (room < 230) { el.innerHTML = ''; return; }
    const top = a.top - b.top, Y = Math.max(28, Math.min(H - 28, y())), x0 = R + 14, x1 = R + Math.min(84, room * .16), w = Math.min(W - x1 - 28, 470), k = key ? KEY(key[0].toUpperCase() + key.slice(1)) : '';
    let html = '', ch = 0; if (crop) { const [bx, by, bw, bh] = crop.box, [CW, CHH] = CAPSIZE[crop.k], q = Math.min(1.12 * (crop.k[0] === 'c' ? .95 : 1.05), w / bw, (H - 120) / bh); ch = bh * q; html = `<i class="crp" style="width:${bw * q}px;height:${ch}px;background-image:url(img/ui/${crop.k}.webp);background-size:${CW * q}px ${CHH * q}px;background-position:${-bx * q}px ${-by * q}px"></i>`; }
    el.innerHTML = `<svg width="${W}" height="${H}"><path pathLength="1" d="M${x0} ${Y}H${x1}"/><rect x="${x0 - 4}" y="${Y - 4}" width="8" height="8"/></svg><div style="left:${x1 + 12}px;width:${w}px">${k ? `<p>${k}</p>` : ''}${html}</div>`;
    const d = el.lastChild, h = d.offsetHeight, ph = k ? d.firstChild.offsetHeight : 0, want = Y - (crop ? ph + 10 + ch / 2 : ph / 2); d.style.top = Math.max(12, Math.min(H - h - 16, want)) + 'px';
    if (still.matches || !now) return; const [ln, sq] = el.querySelector('svg').children; Birth.wipe(sq, delay, 260); Birth.trace(ln, delay + 120, 420); [...d.children].forEach((c, i) => Birth.wipe(c, delay + 420 + i * 200, 620)); };
  let w0 = host.clientWidth + 'x' + host.clientHeight; const ro = new ResizeObserver(() => { const w = host.clientWidth + 'x' + host.clientHeight; if (w === w0) return; w0 = w; clearTimeout(tm); tm = setTimeout(() => { if (last && at > performance.now()) { last.delay = Math.max(0, at - performance.now() - 420); put(true); } else put(false); }, 60); }); ro.observe(host);
  return { show(o) { last = o; at = performance.now() + (o.delay || 0) + 420; put(true); }, hide() { last = null; el.innerHTML = ''; }, stop() { ro.disconnect(); el.remove(); } }; };
