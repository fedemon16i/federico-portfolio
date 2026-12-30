/* The stepper. UI.open(host, 'case/flow') draws one flow; UI.index(host) draws the list. No dependencies.
   A step: n name, say caption (*key word*, [[term|definition]]), cap (real capture) or v() (reconstructed screen),
   box [x, y, w, h] the place to press on a capture, crop [x, y, w, h] the readable part of a web capture on a phone,
   dev 'phone' | 'web', was 1 (the product before), bg the view of the 3D world (city, pin, post, place, unity) and st its state, vals [[label, value, tone]], tr [[on screen, in English]], more { t, rows }, note. */
(() => {
  const I = UI.icon, root = document.documentElement, $ = (e, s) => e.querySelector(s), two = n => String(n).padStart(2, '0'), base = UI.base;
  const real = s => !!s.cap, dev = (f, s) => s.dev || f.dev;
  const fmt = t => t.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, a, b) => `<button type="button" class="term" data-tip="${b.replace(/"/g, '&quot;')}">${a}</button>`).replace(/\*([^*]+)\*/g, '<span class="key">$1</span>');
  const plain = t => t.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/\*/g, '');
  const mark = (s, f) => `<span>${real(s) ? 'Real capture' : f.cs === 'brain' ? 'Reconstructed, qualitative' : 'Reconstructed'}</span>`, calm = matchMedia('(prefers-reduced-motion:reduce)');
  const reals = f => f.steps.filter(real).length;
  let paused = false, redraw = () => {}, world = null; UI.still = { get matches() { return paused || calm.matches; } };
  /* the 3D world loads once, when a step needs it. Without WebGL the still picture stays */
  const need3D = () => world ||= new Promise(ok => { if (location.protocol === 'file:') return ok(null); /* the browser blocks the photos as textures there: the still pictures stay */ const add = (n, then) => { const s = document.createElement('script'); s.src = base + n; s.onload = then; s.onerror = () => ok(null); document.head.append(s); }; add('three.min.js', () => add('world.js', () => { try { ok(window.WORLD = window.makeWorld()); } catch (_) { ok(null); } })); });

  /* theme */
  const theme = () => { const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches, b = $(document, '#theme'); if (b) { b.innerHTML = I(dark ? 'sun' : 'moon'); b.setAttribute('aria-pressed', dark); } return dark; };
  document.addEventListener('click', e => { if (e.target.closest('#theme')) { root.dataset.theme = theme() ? 'light' : 'dark'; try { localStorage.setItem('fm-theme', root.dataset.theme); } catch (_) {} theme(); redraw(); } });
  theme();

  /* tooltips: hover, focus or press. Escape closes */
  const tip = Object.assign(document.createElement('div'), { id: 'tip', hidden: true }); tip.setAttribute('role', 'tooltip'); document.body.append(tip); let who = null;
  const show = b => { who?.removeAttribute('aria-describedby'); who = b; if (!b) { tip.hidden = true; return; } tip.textContent = b.dataset.tip; tip.hidden = false; b.setAttribute('aria-describedby', 'tip'); const r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left)) + 'px'; tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px'; };
  const near = e => e.target.closest?.('[data-tip]');
  document.addEventListener('pointerover', e => e.pointerType === 'mouse' && show(near(e))); document.addEventListener('focusin', e => show(near(e))); document.addEventListener('click', e => show(near(e))); document.addEventListener('scroll', () => show(null), { passive: true, capture: true });
  document.addEventListener('keydown', e => e.key === 'Escape' && show(null));

  /* one frame: a capture or a reconstructed screen, sized to the room it has */
  const frame = (f, s, { w, h, narrow, side, last, whole }) => {
    const d = document.createElement(side ? 'button' : 'div'), kind = dev(f, s), phone = kind === 'phone'; if (side) d.type = 'button';
    d.className = 'dev' + (side ? ' side' : ''); d.dataset.dev = kind; d.innerHTML = `<div class="chrome" aria-hidden="true"><span>${s.n}</span></div><div class="clip"></div>`;
    const c = $(d, '.clip'), bar = side ? 0 : 31, bw = phone ? 390 : 1280;
    if (real(s)) {
      const [W, H] = UI.caps[s.cap], cr = narrow && !phone && !whole && s.crop || [0, 0, W, H];
      const z = narrow ? Math.min((w - 2) / cr[2], phone ? bw / W : 9) : Math.min((w - 2) / W, (h - bar - 2) / H, bw / W * (phone ? 1 : 1.1));
      c.style.cssText = `width:${cr[2] * z}px;height:${cr[3] * z}px`;
      c.innerHTML = `<img src="${base}img/${s.cap}.webp" width="${W}" height="${H}" alt="${side ? '' : `${s.n}. Real capture. ${plain(s.say)}`}" style="left:${-cr[0] * z}px;top:${-cr[1] * z}px;width:${W * z}px;height:${H * z}px">`;
      if (s.box && !side) { const b = document.createElement(last ? 'i' : 'button'); if (!last) { b.type = 'button'; b.dataset.next = ''; b.setAttribute('aria-label', 'Press here to go to the next step'); } b.className = 'hot'; const [x, y, bx, by] = s.box; b.style.cssText = `left:${(x - cr[0]) * z}px;top:${(y - cr[1]) * z}px;width:${bx * z}px;height:${by * z}px`; c.append(b); }
      return d;
    }
    let html = s.v(); if (side) html = html.replace(/<button type="button"( data-next| data-play aria-label="[^"]*")?/g, '<span').replace(/<\/button>/g, '</span>');
    const scr = document.createElement('div'); scr.className = `scr ${phone ? 'phone' : ''} ${!phone && !narrow ? 'wide' : ''}`; scr.dataset.c = f.cs; if (s.role) scr.dataset.role = s.role; scr.innerHTML = html; c.append(scr);
    if (s.bg) { let q = $(scr, '.k-3d'); if (!q) { q = document.createElement('div'); q.className = 'k-3d'; scr.prepend(q); } q.innerHTML = `<img src="${base}img/w-${s.shot || s.bg}-${theme() ? 'dark' : 'light'}.webp" alt="">`; if (!side) need3D().then(W => W && q.isConnected && W.show(q, s.bg, { ph: 7, col: 0, look: 'reel', ...s.st }, () => {})); }
    if (side || UI.still.matches) scr.querySelectorAll('video').forEach(v => { if (side) v.outerHTML = `<img src="${v.poster}" alt="">`; else { v.autoplay = false; const b = $(scr, '[data-play]'); if (b) { b.innerHTML = I('play'); b.setAttribute('aria-label', 'Play the video'); } } });
    if (narrow) { const n = Math.min(w - 2, phone ? 390 : 620); scr.style.cssText = `width:${n}px;min-height:${phone ? 600 : 420}px`; c.style.width = n + 'px'; return d; }
    const bh = phone ? 844 : 800, z = Math.min((w - 2) / bw, (h - bar - 2) / bh, 1); c.style.cssText = `width:${bw * z}px;height:${bh * z}px`; scr.style.cssText = `width:${bw}px;height:${bh}px;transform:scale(${z});transform-origin:0 0`; return d;
  };

  UI.open = (host, id) => {
    const f = UI.flows[id], C = UI.caseList.find(c => c.id === f.cs), k = C.flows.indexOf(id), N = f.steps.length, next = UI.flows[C.flows[k + 1]];
    let i = Math.min(N, Math.max(1, +location.hash.slice(1) || 1)) - 1, whole = false;
    host.dataset.case = f.cs; host.classList.add('flow');
    host.innerHTML = `<div class="hd"><p class="cap">${C.name}${f.g ? ` / ${f.g}` : ''} / ${k + 1} of ${C.flows.length}</p><h1>${f.t}</h1><p class="does">${fmt(f.does)}</p></div>
      <div class="body"><div class="words"></div><section class="stage" aria-label="Screen"><div class="row cap"></div><div class="field"></div></section></div><p class="vh" role="status"></p><dialog aria-labelledby="dlg-t"></dialog>`;
    const words = $(host, '.words'), row = $(host, '.stage .row'), field = $(host, '.field'), dlg = $(host, 'dialog'), live = $(host, '[role=status]');

    const stage = (dir = 0) => {
      const s = f.steps[i], phone = dev(f, s) === 'phone', W = field.clientWidth - 56, narrow = innerWidth < 1000, last = i === N - 1;
      row.innerHTML = `<span>${two(i + 1)} / <b>${s.n}</b>${s.was ? ', before' : ''}</span>${mark(s, f)}`; field.innerHTML = '';
      field.style.setProperty('--dir', dir); field.classList.toggle('come', !!dir); if (dir) { field.classList.remove('come'); void field.offsetWidth; field.classList.add('come'); }
      if (narrow) {
        field.append(frame(f, s, { w: field.clientWidth - 36, narrow, last, whole }));
        if (real(s) && !phone && s.crop) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm crop'; b.textContent = whole ? 'Read the detail' : 'Whole screen'; b.onclick = () => { whole = !whole; stage(); }; field.append(b); field.style.paddingBottom = '72px'; } else field.style.paddingBottom = '';
        return;
      }
      field.style.paddingBottom = ''; const H = field.clientHeight - 56, sides = phone && W >= 700, sw = Math.min(200, (W - 340) / 2 - 40);
      const near = j => {  const box = document.createElement('div'); box.className = 'sd'; box.style.width = sw + 'px'; const t = f.steps[j]; if (!t) return box; const b = frame(f, t, { w: sw, h: H * .7, side: 1 }); b.setAttribute('aria-label', `Go to step ${j + 1}: ${t.n}`); b.onclick = () => go(j); box.innerHTML = `<span>${two(j + 1)} / ${t.n}</span>`; box.append(b); return box; };
      if (sides) field.append(near(i - 1)); field.append(frame(f, s, { w: phone ? 392 : W, h: H, last })); if (sides) field.append(near(i + 1));
    };
    const text = () => {
      const s = f.steps[i], last = i === N - 1, list = (rows, c) => rows?.length ? `<dl class="vals ${c}">${rows.map(([a, b, t = 'ink']) => c ? `<div><dt lang="es">${a}</dt><dd>${b}</dd></div>` : `<div><dt>${fmt(a)}</dt><dd class="t-${t}">${b}</dd></div>`).join('')}</dl>` : '';
      words.innerHTML = `<h2 class="say">${fmt(s.say)}</h2>${list(s.vals, '')}${s.tr ? `<div><h3>In English</h3>${list(s.tr, 'tr')}</div>` : ''}${s.note ? `<p class="cap">${fmt(s.note)}</p>` : ''}${s.bg && !calm.matches ? `<button type="button" class="btn sm" data-calm>${I(paused ? 'play' : 'pause')}<span>${paused ? 'Move the map' : 'Hold the map still'}</span></button>` : ''}${s.more ? `<button type="button" class="btn sm" data-more aria-haspopup="dialog">${I('plus')}${s.more.t}</button>` : ''}
        <ol class="steps" aria-label="Steps">${f.steps.map((t, j) => `<li><button type="button" data-go="${j}" ${j === i ? 'aria-current="step"' : ''}><i>${two(j + 1)}</i><span>${t.n}</span><small>${t.was ? 'Before' : ''}</small></button></li>`).join('')}</ol>
        <div class="ctl"><button type="button" class="btn" data-back ${i ? '' : 'disabled'}>${I('arrow-left')}Back</button>${last ? `<a class="btn pr" data-fwd href="${next ? next.slug + '.html' : '../../index.html'}">${next ? 'Next flow: ' + (next.short || next.t) : 'All the flows'}${I('arrow-right')}</a>` : `<button type="button" class="btn pr" data-fwd>Next ${i + 1}/${N}${I('arrow-right')}</button>`}</div>`;
    };
    const go = (j, focus = 1) => { if (j < 0 || j >= N || j === i) return; const dir = j > i ? 1 : -1, y = innerWidth < 1000; i = j; whole = false; text(); stage(dir); history.replaceState(null, '', '#' + (i + 1)); live.textContent = `Step ${i + 1} of ${N}. ${plain(f.steps[i].say)}`; if (focus) (focus === 2 && $(field, '[data-next]') || $(words, '[data-fwd]')).focus({ preventScroll: true }); if (y) { const t = $(words, '.say').getBoundingClientRect().top; if (t < 0 || t > innerHeight * .5) scrollBy({ top: t - 16, behavior: 'instant' }); } };
    host.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if ('play' in b.dataset) { const v = $(field, 'video'), on = v.paused; on ? v.play() : v.pause(); b.innerHTML = I(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? 'Pause the video' : 'Play the video'); } else if ('calm' in b.dataset) { paused = !paused; text(); stage(); } else if ('next' in b.dataset) go(i + 1, 2); else if ('fwd' in b.dataset) go(i + 1); else if ('back' in b.dataset) go(i - 1); else if (b.dataset.go) go(+b.dataset.go);
      else if ('more' in b.dataset) { const m = f.steps[i].more; dlg.innerHTML = `<button type="button" class="ib" data-close aria-label="Close"><span aria-hidden="true">✕</span></button><div><h2 id="dlg-t">${m.t}</h2><ol>${m.rows.map((t, n) => `<li><i>${two(n + 1)}</i><span>${fmt(t)}</span></li>`).join('')}</ol></div>`; dlg.showModal(); } else if ('close' in b.dataset) dlg.close();
    });
    dlg.addEventListener('click', e => e.target === dlg && dlg.close());
    addEventListener('keydown', e => { if (dlg.open || e.altKey || e.metaKey || e.ctrlKey) return; if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    text(); stage(); redraw = () => stage(); let w0 = innerWidth, h0 = innerHeight; addEventListener('resize', () => { if (innerWidth !== w0 || (innerWidth >= 1000 && innerHeight !== h0)) { w0 = innerWidth; h0 = innerHeight; stage(); } });
    document.title = `${f.t}, ${C.name}. UI flows`;
    return { go, get step() { return i; }, steps: N };
  };

  UI.index = host => {
    const F = Object.values(UI.flows), steps = F.flatMap(f => f.steps), r = steps.filter(real).length;
    $(host, '.sum').innerHTML = [['Cases', UI.caseList.length], ['Flows', F.length], ['Real captures', r], ['Reconstructed', steps.length - r]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $(host, '#list').innerHTML = UI.caseList.map(c => { let g = ''; return `<section class="cs" data-case="${c.id}" aria-labelledby="c-${c.id}"><div><h2 id="c-${c.id}">${c.name}</h2><p>${c.kind}</p><p class="cap">${c.flows.length} flows, ${c.flows.reduce((n, k) => n + UI.flows[k].steps.length, 0)} screens</p>${c.note ? `<p class="cap">${c.note}</p>` : ''}</div><ul>${c.flows.map((k, n) => { const f = UI.flows[k], a = reals(f), hd = f.g && f.g !== g ? `<li class="gr">${g = f.g}</li>` : ''; return `${hd}<li><a href="flows/${k}.html"><i>${two(n + 1)}</i><span><b>${f.t}</b><small>${plain(f.does)}</small></span><span class="n"><b>${f.steps.length}</b> screens${a ? `, <b>${a}</b> real` : ''}</span>${I('caret-right')}</a></li>`; }).join('')}</ul></section>`; }).join('');
  };
})();
