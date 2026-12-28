/* Showcase player. Scenes reuse the live screens; everything is a function of one clock, so it can be scrubbed. */
(() => {
  const { ic, sound, reduced, esc } = V3;
  const TITLE = { ey: 'EY Fabric', blockchain: 'Blockchain 3D', customs: 'Customs ES', chek: 'Chek', dollarcity: 'DollarCity' };
  const TR = .7, clamp = (v, a = 0, z = 1) => Math.max(a, Math.min(z, v));
  const io = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, outE = t => 1 - (1 - t) ** 4;
  const back = t => 1 + 1.9 * (t - 1) ** 3 + .9 * (t - 1) ** 2;

  function player(root) {
    const ids = root.dataset.teaser.split(','), home = ids.length > 1, base = root.dataset.base || '';
    const scenes = ids.flatMap(id => home ? [{ id, ...V3.defs[id].show[V3.defs[id].reel] }] : V3.defs[id].show.map(x => ({ id, ...x })));
    let at = 0; for (const s of scenes) { s.t0 = at; at += s.dur; } const total = at;
    root.innerHTML = `<div class="screenbox"><div class="stagebox"><div class="layers" aria-hidden="true" inert></div><button type="button" class="hit" tabindex="-1" aria-hidden="true"></button></div><p class="cap ${home ? '' : 'vh'}"></p></div>
      <div class="ctrls"><button type="button" class="pp"></button><input type="range" class="scrub" min="0" max="${total.toFixed(1)}" step="0.1" value="0" aria-label="Position in the showcase">
      <span class="tm"></span>${home ? '<a class="opencase"></a>' : ''}</div>
      <div class="chaps" role="group" aria-label="Skip to">${scenes.map((s, k) => `<button type="button" data-j="${k}">${home ? TITLE[s.id] : V3.defs[s.id].screens[s.screen].name}</button>`).join('')}</div>`;
    const q = c => root.querySelector(c), layers = q('.layers'), box = q('.stagebox');
    let T = 0, playing = false, last = 0, cur = -1, vw = 0, vh = 0, dead = false;

    scenes.forEach((s, k) => {
      const l = document.createElement('div'); l.className = 'layer c-' + s.id; l.style.visibility = 'hidden';
      l.innerHTML = `<div class="word">${home ? TITLE[s.id] : esc(s.line)}</div><div class="camera"><div class="dev ${V3.defs[s.id].device}"><div class="host"></div></div><svg class="cur" viewBox="0 0 24 24"><path d="M5 3l14 8.500-6.300 1.300L9.800 19z"/></svg></div>`;
      layers.append(l); s.el = l; s.word = l.firstChild; s.cam = l.children[1]; s.dev = s.cam.firstChild; s.host = s.dev.firstChild; s.cur = s.cam.lastChild; s.k = k;
    });
    const size = () => {
      vw = box.clientWidth; vh = box.clientHeight; const small = vw < 640;
      for (const s of scenes) {
        const ph = V3.defs[s.id].device === 'phone'; s.w = ph ? 310 : small ? 350 : 780; s.h = ph ? 580 : small ? 470 : 480;
        s.cam.style.width = s.w + 'px'; s.cam.style.height = s.h + 'px';
        const top = s.top = small ? 84 : 0, availH = vh - top - (small ? 16 : 30), availW = small ? vw * .9 : ph ? vw * .5 : vw * .62;
        s.f = Math.min(availW / s.w, availH / s.h); s.cx = small ? vw / 2 : ph ? vw * .7 : vw * .645; s.cy = small ? top + availH / 2 : vh / 2;
        s.pts = {};
      }
    };
    const mountS = s => { if (!s.app) s.app = V3.mount(s.host, { id: s.id, screen: s.screen, demo: true, init: s.init }); s.fired = 0; };
    const resetS = s => { mountS(s); s.app.instant = true; s.app.reset(true); s.app.instant = false; s.fired = 0; s.pts = {}; s.scroll = 0; s.host.firstChild.style.transform = ''; };
    const find = (s, sel) => {
      const e = s.host.querySelector(sel === 'input' ? 'input,textarea' : sel); if (!e) return null;
      const v = s.host.firstChild, r = e.getBoundingClientRect(), c = v.getBoundingClientRect(), z = s.cam.getBoundingClientRect().width / s.w || 1;
      const x = (r.left + r.width / 2 - c.left) / z, y = (r.top + r.height / 2 - c.top) / z, max = Math.max(0, v.scrollHeight - s.h, v.firstElementChild.scrollHeight - s.h);
      if (y > s.scroll + s.h - 50 || y < s.scroll + 30) { s.scroll = clamp(y - s.h * .62, 0, max); v.style.transform = `translateY(${-s.scroll}px)`; }
      return [x, y - s.scroll];
    };
    const selOf = c => c[1] === 'click' || c[1] === 'press' ? c[2] : c[1] === 'type' ? c[4] : c[1] === 'slide' ? c[5] : null;
    const fire = (s, c, instant) => {
      const a = s.app; a.instant = instant;
      if (c[1] === 'click') { const e = s.host.querySelector(c[2]); if (e && !e.disabled) { if (!instant) sound.play('click'); a.act(e.dataset.a, e.dataset.v, e); } }
      if (c[1] === 'do') a.act(c[2], c[3]);
      if (c[1] === 'type') c._n = -1;
      a.instant = false;
    };
    const cont = (s, c, lt) => {
      if (c[1] === 'type') { const n = Math.min(c[3].length, Math.floor((lt - c[0]) * 22)); if (n >= 0 && c._n !== n) { c._n = n; s.app.set(c[2], c[3].slice(0, n)); } }
      if (c[1] === 'slide') { const p = io(clamp((lt - c[0]) / c[4])), v = Math.round(20 + (c[3] - 20) * p); if (c._v !== v) { c._v = v; s.app.set(c[2], v); } }
    };

    /* state of scene s at local time lt */
    function runScene(s, lt, instant) {
      while (s.fired < s.cues.length && s.cues[s.fired][0] <= lt) fire(s, s.cues[s.fired++], instant);
      for (let k = 0; k < s.fired; k++) { const c = s.cues[k]; if ((c[1] === 'type' && c._n < c[3].length) || (c[1] === 'slide' && c._v !== c[3])) cont(s, c, lt); }
      if (reduced()) { s.cues.forEach((c, k) => { const q = selOf(c); if (q && k < s.fired && !s.pts[k]) s.pts[k] = find(s, q) || [0, 0]; }); place(s, s.w / 2, s.h / 2, 1); s.cur.style.opacity = 0; return; }
      const home0 = [s.w * .78, s.h * .92]; let fx = s.w / 2, fy = s.h / 2, z = 1, px = home0[0], py = home0[1], press = 0;
      s.cues.forEach((c, k) => {
        const sel = selOf(c); if (!sel) return;
        const lead = Math.min(.55, k ? Math.max(.25, c[0] - s.cues[k - 1][0] - .05) : .5), a = c[0] - lead; if (lt < a) return;
        if (!s.pts[k]) { const p = find(s, sel); if (p) s.pts[k] = p; else return; }
        const [x, y] = s.pts[k], p = io(clamp((lt - a) / lead)); px += (x - px) * p; py += (y - py) * p;
        if (c[1] !== 'type' && c[1] !== 'slide') { const d = lt - c[0]; if (d > -.06 && d < .22) press = Math.sin(clamp((d + .06) / .28) * Math.PI); }
        if (c[1] === 'press') { if (lt > c[0] && lt < c[0] + .75) press = 1; }
        const zoom = typeof c[c.length - 1] === 'number' && c.length > 3 ? c[3] : null;
        if (zoom) { const g = io(clamp((lt - a) / .9)), zz = vw < 640 ? 1 + (zoom - 1) * .5 : zoom; const sh = Math.min(.6, (zz - 1) * 1.5), tx = s.w / 2 + (x - s.w / 2) * sh, ty = s.h / 2 + (y - s.h / 2) * sh; fx += (tx - fx) * g; fy += (ty - fy) * g; z += (zz - z) * g; }
      });
      s.cur.style.opacity = 1; s.cur.style.transform = `translate(${px - 5}px,${py - 3}px) scale(${1 - press * .22})`;
      place(s, fx, fy, z);
    }
    function place(s, fx, fy, z) { const k = s.f * z; s.camT = [s.cx - fx * k, vw < 640 ? Math.max(s.top, s.cy - fy * k) : s.cy - fy * k, k]; }

    function draw(instant) {
      const red = reduced(); let n = scenes.findIndex(s => T < s.t0 + s.dur); if (n < 0) n = scenes.length - 1;
      if (n !== cur) {
        const fwd = n === cur + 1 && !instant; if (cur >= 0 && fwd && playing) sound.play('whoosh');
        cur = n; if (!scenes[n].ready) resetS(scenes[n]); scenes[n].ready = false;
        q('.cap').textContent = scenes[n].line;
        root.querySelectorAll('.chaps button').forEach((b, k) => k === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
        const o = q('.opencase'); if (o) { o.href = `${base}cases/${{ ey: 'ey-fabric' }[scenes[n].id] || scenes[n].id}.html`; o.textContent = 'Open ' + TITLE[scenes[n].id]; }
        const nx = scenes[n + 1]; if (nx && !red) setTimeout(() => { if (!dead && cur === n && !nx.ready) { resetS(nx); nx.ready = true; } }, 500);
      }
      const S = scenes[n], lt = T - S.t0; runScene(S, lt, instant);
      const p = red || !n ? 1 : clamp(lt / TR), e = io(p);
      scenes.forEach((s, k) => {
        const out = k === n - 1 && p < 1; s.el.style.visibility = k === n || out ? 'visible' : 'hidden'; if (k !== n && !out) return;
        if (out && !s.camT) place(s, s.w / 2, s.h / 2, 1);
        const kind = n % 3; let [x, y, z] = s.camT || [0, 0, 1], lx = 0, ly = 0, ls = 1, o = 1, wx = 0;
        if (k === n) {
          s.el.style.zIndex = 2;
          if (kind === 0) { lx = (1 - e) * vw; x -= (1 - e) * vw * .35; }
          if (kind === 1) { ly = (1 - e) * vh; y -= (1 - e) * vh * .3; }
          if (kind === 2) { lx = -(1 - e) * vw; x += (1 - e) * vw * .35; }
          const g = red || !n ? 1 : outE(clamp((lt - (n ? .25 : 0)) / .8)); wx = (1 - g) * -60 - (red ? 0 : lt * 3); o = n ? 1 : 1;
          s.word.style.opacity = g;
          if (!n && !red) { const g0 = back(clamp(lt / .7)); y += (1 - g0) * 60; }
        } else {
          s.el.style.zIndex = 1; if (kind === 0) lx = -e * vw * .3; if (kind === 1) ls = 1 - e * .12; if (kind === 2) lx = e * vw * .3; o = 1 - e * .5;
        }
        s.el.style.transform = `translate3d(${lx}px,${ly}px,0) scale(${ls})`; s.el.style.opacity = o;
        s.cam.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`; s.word.style.transform = `translate3d(${wx}px,0,0)`;
      });
      const sc = q('.scrub'); if (document.activeElement !== sc || playing) sc.value = T; sc.style.setProperty('--p', T / total);
      sc.setAttribute('aria-valuetext', `${Math.floor(T)} of ${Math.round(total)} seconds, ${TITLE[S.id]}`); q('.ctrls>.tm').textContent = `${Math.floor(T)} / ${Math.round(total)} s`;
    }
    function seek(t, keep) {
      T = clamp(t, 0, total - .01); let n = scenes.findIndex(s => T < s.t0 + s.dur);
      scenes.forEach(s => { s.ready = false; }); resetS(scenes[n]); scenes[n].ready = true; cur = -1; draw(true); if (!keep) btn();
    }
    const btn = () => { const end = T >= total - .05, b = q('.pp'), t = playing ? 'Pause' : end ? 'Replay' : 'Play'; b.innerHTML = ic(playing ? 'pause' : 'play', 1) + `<span>${t}</span>`; root.classList.toggle('playing', playing); };
    function tick(now) {
      if (!playing) return; const dt = Math.min(.1, (now - last) / 1000); last = now; T += dt;
      if (T >= total - .02) { T = total - .02; draw(); playing = false; btn(); return; }
      draw(); requestAnimationFrame(tick);
    }
    const play = () => { if (playing) return; if (T >= total - .05) seek(0, 1); playing = true; last = performance.now(); btn(); requestAnimationFrame(tick); };
    const pause = () => { playing = false; btn(); };
    let user = false;

    size(); resetS(scenes[0]); scenes[0].ready = true;
    /* the resting frame is a finished screen, not an empty one */
    const still = () => { const f = scenes[0]; f.app.instant = true; T = Math.min(f.dur - .1, f.cues[f.cues.length - 1][0] + 1); f.app.instant = false; seek(T, 1); };
    still(); T = 0; let fresh = true; q('.scrub').value = 0; btn();
    const go = play, playF = () => { if (fresh) { fresh = false; seek(0, 1); } go(); };
    q('.pp').addEventListener('click', () => { sound.play('click'); user = true; playing ? pause() : playF(); });
    q('.hit').addEventListener('click', () => { user = true; playing ? pause() : playF(); });
    q('.scrub').addEventListener('input', e => { user = true; fresh = false; pause(); seek(+e.target.value); });
    q('.chaps').addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (!b) return; user = true; fresh = false; sound.play('whoosh'); const was = playing; pause(); seek(scenes[b.dataset.j].t0 + (reduced() ? scenes[b.dataset.j].dur - .1 : .01)); if (was || !reduced()) play(); });
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); user = true; fresh = false; const w = playing; pause(); seek(T + (e.key === 'ArrowRight' ? 1 : -1)); if (w) play(); }
      if (e.key === ' ' && !e.target.matches('button,a')) { e.preventDefault(); user = true; playing ? pause() : playF(); }
    });
    new ResizeObserver(() => { const w = vw, h = vh; if (box.clientWidth === w && box.clientHeight === h) return; size(); if (!playing) { const f = fresh; if (f) { still(); T = 0; q('.scrub').value = 0; btn(); } else seek(T); } }).observe(box);
    new IntersectionObserver(([e]) => {
      const auto = !reduced() && matchMedia('(min-width:768px) and (pointer:fine)').matches;
      if (e.intersectionRatio > .5 && auto && !user && T < total - .05) playF(); else if (e.intersectionRatio < .2 && playing) pause();
    }, { threshold: [0, .2, .5, .6] }).observe(box);
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
    root._player = { seek, play, pause, total, get T() { return T; }, get playing() { return playing; }, scenes }; root.classList.add('ready');
  }
  V3.player = player;
})();
