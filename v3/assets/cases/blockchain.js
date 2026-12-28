/* Blockchain 3D. A new isometric city, drawn in SVG. Sample places. */
(() => {
  const { b, seg, inp, badge, spin, skel, empty, ic, esc } = V3;
  const W = 34, H = 17, R = [[2, 3, 1, 0, 4, 2, 1], [1, 5, 2, 0, 2, 3, 2], [0, 0, 0, 0, 0, 0, 0], [3, 1, 2, 0, 1, 4, 2], [2, 4, 1, 0, 2, 1, 3], [1, 2, 3, 0, 3, 2, 1], [2, 1, 2, 0, 1, 2, 2]];
  const iso = (x, y, z = 0) => [180 + (x - y) * W / 2 * 1.35, 70 + (x + y) * H / 2 * 1.35 - z * 9];
  const pt = a => a.map(p => p.map(v => v.toFixed(1)).join()).join(' ');
  const cityOf = kind => {
    let o = '';
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const h = R[y][x], g = h ? .1 : 0, A = z => [iso(x + g, y + g, z), iso(x + 1 - g, y + g, z), iso(x + 1 - g, y + 1 - g, z), iso(x + g, y + 1 - g, z)];
      const t = A(h), f = A(0);
      if (!h) { o += `<polygon class="st" points="${pt(t)}"/>`; continue; }
      o += `<polygon class="fl" points="${pt([t[3], t[2], f[2], f[3]])}"/><polygon class="fr" points="${pt([t[1], t[2], f[2], f[1]])}"/><polygon class="ft" points="${pt(t)}"/>`;
    }
    return `<g class="city ${kind || ''}" data-keep="${kind || 'full'}">${o}</g>`;
  };
  const CITY = cityOf();
  const PL = [{ n: 'Cafe row', d: 'A row of cafes on the main street', x: 1.5, y: 2.5, c: 0 }, { n: 'Megaton Outdoor', d: 'Outdoor screen at the crossing', x: 3.5, y: 4.5, c: 1 }, { n: 'Workout, yoga', d: 'Open class in the square', x: 5.5, y: 2.5, c: 2 }];
  const pin = (x, y, c, o = {}) => { const p = iso(x, y); return `<g class="pin c${c} ${o.sel ? 'sel' : ''} ${o.k ? 'pop' : ''}" ${o.act ? `data-a="${o.act}" data-v="${o.v}" role="button" tabindex="0" aria-label="${o.label}"` : ''} data-k="p${o.v ?? 'x'}" style="transform:translate(${p[0]}px,${p[1]}px)"><ellipse rx="7" ry="3.500" class="sh"/><g class="hd">${o.shape === 'card' ? '<rect x="-13" y="-40" width="26" height="24" rx="5"/><path d="M0 -4v-14" class="stk"/>' : o.shape === 'cube' ? '<path d="M0 -40l13 7v14l-13 7-13-7v-14z"/><path d="M-13 -33l13 7 13-7M0 -26v14" class="ln"/>' : '<path d="M0 0c-9-11-13-17-13-23a13 13 0 0126 0c0 6-4 12-13 23z"/><circle cy="-23" r="5" class="ey"/>'}</g></g>`; };
  const map = (s, inner, o = {}) => `<div class="map ${o.c || ''}" ${o.pan ? 'data-pan="pan"' : ''} ${o.hold ? `data-hold="hold" tabindex="0" role="button" aria-label="Street. Hold to drop a pin"` : ''}><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" ${o.pan || o.hold ? '' : 'aria-hidden="true"'}><g class="cam" style="transform:translate(${o.pan ? s.map.x : 0}px,${o.pan ? s.map.y : 0}px) scale(${o.pan ? s.map.z : 1})">${o.city || CITY}${inner}</g></svg></div>`;
  const tabbar = '<nav class="tabbar" aria-hidden="true"><i></i><i></i><i></i></nav>';
  const minePos = [3.5, 1.5];
  const sheet = (h, c = '') => `<div class="sheet ${c}">${h}</div>`;

  V3.def('blockchain', {
    device: 'phone',
    state: {
      on: { i: 0 }, map: { x: 0, y: 0, z: 1, sel: null }, hold: { st: 'idle', msg: '' }, mine: { placed: false, c: 0, shape: 'pin', name: 'My place' },
      media: { st: 'empty', pick: null, live: false }, vis: { p: 0, open: false, play: false, t: 0 }, list: { sel: 0, big: false, q: '' }, dr: { cover: true, msg: '' }, type: { on: true }, tool: { t: 'figma' }
    },
    screens: {
      onboard: {
        name: 'Onboarding', try: 'Swipe the cards, or use the buttons.', own: ['on'], done: s => s.on.i === 2,
        render: s => {
          const C = [['Move around the city', 'Drag to look around. Use the buttons to get closer.'], ['Content lives in a place', 'What you publish stays at a real location.'], ['Own a spot', 'Hold the street to drop your first pin.']], k = s.on.i;
          return `${map(s, k > 0 ? pin(3.5, 2.5, 0, { k: 1 }) : '', { c: 'z' + k })}${sheet(`<div class="swipe" data-swipe="on" data-follow="1"><div data-k="c${k}" class="pop"><h3>${C[k][0]}</h3><p>${C[k][1]}</p></div></div><div class="dotsn" aria-hidden="true">${C.map((_, n) => `<i class="${n === k ? 'on' : ''}"></i>`).join('')}</div><div class="row">${b('on', 'Back', { v: 'prev', c: 'gh', dis: !k })}${k < 2 ? b('on', 'Next', { v: 'next', c: 'pri' }) : b('go', 'Open the map', { v: 'map', c: 'pri' })}</div>`)}`;
        }
      },
      map: {
        name: 'City map', try: 'Drag the map, zoom in and tap a pin.', own: ['map'], done: s => s.map.sel !== null,
        keys: { '+': ['zoom', '1'], '-': ['zoom', '-1'] },
        note: 'New isometric drawing. The prototype used a Spline city and a Unity runtime.',
        render: s => `${map(s, PL.map((p, k) => pin(p.x, p.y, p.c, { act: 'pin', v: k, sel: s.map.sel === k, label: p.n })).join('') + (s.mine.placed ? pin(...minePos, s.mine.c, { act: 'pin', v: 9, shape: s.mine.shape, label: 'My place', sel: s.map.sel === 9 }) : ''), { pan: 1 })}
          <div class="zoom">${b('zoom', '+', { v: 1, label: 'Zoom in' })}${b('zoom', '−', { v: -1, label: 'Zoom out' })}</div>
          ${s.map.sel !== null ? sheet((p => `<h3>${p.n}</h3><p>${p.d}</p><div class="row">${b('go', s.map.sel === 9 ? 'Add media' : 'Visit', { v: s.map.sel === 9 ? 'media' : 'visitor', c: 'pri' })}${b('unpin', 'Close', { c: 'gh' })}</div>`)(PL[s.map.sel] || { n: 'My place', d: 'The pin you dropped' }), 'pop') : tabbar}`
      },
      place: {
        name: 'Hold to drop a pin', try: 'Press and hold the city for half a second, then confirm.', own: ['hold', 'mine'], done: s => s.mine.placed,
        note: 'The prototype waited 0.55 seconds before it accepted a hold. This one does too.',
        render: s => {
          const h = s.hold, p = iso(...minePos), show = h.st === 'confirm' || h.st === 'done';
          return `${map(s, `<g style="transform:translate(${p[0]}px,${p[1]}px)"><circle r="26" class="ring ${h.st}"/></g>` + (show ? pin(...minePos, s.mine.c, { k: 1 }) : ''), { hold: h.st !== 'confirm' && h.st !== 'done' })}
          ${sheet(h.st === 'confirm' ? `<div class="pop"><h3>Drop the pin here?</h3><p>Main street, at the crossing</p><div class="row">${b('place', 'Confirm address', { c: 'pri' })}${b('unplace', 'Move it', { c: 'gh' })}</div></div>` : h.st === 'done' ? `<div class="pop"><h3>Place created</h3><p>It now shows on the city map and in the list.</p><div class="row">${b('go', 'Style the pin', { v: 'style', c: 'pri' })}${b('unplace', 'Start over', { c: 'gh' })}</div></div>` : `<h3>${h.st === 'down' ? 'Keep holding' : 'Hold the street'}</h3><p class="${h.msg ? 'err' : ''}">${h.msg || 'A short tap does nothing, so a pin never lands by accident.'}</p>`)}`;
        }
      },
      style: {
        name: 'Style the pin', try: 'Change the colour and the shape. The map updates at once.', own: ['mine'], done: s => s.mine.c > 0 || s.mine.shape !== 'pin',
        note: 'The sources say the pin was styled. The exact options here are an approximation.',
        render: s => `${map(s, pin(...minePos, s.mine.c, { shape: s.mine.shape }), { c: 'z2' })}${sheet(`<div class="stack"><div class="row sw" role="group" aria-label="Colour">${['Teal', 'Amber', 'Coral', 'Violet'].map((t, k) => b('col', `<i class="c${k}"></i>`, { v: k, on: s.mine.c === k, label: t })).join('')}</div>${seg('shape', [['pin', 'Pin'], ['card', 'Image'], ['cube', '3D']], s.mine.shape, 'Shape')}${inp('mine.name', s.mine.name, 'Place name')}${b('go', 'Add media', { v: 'media', c: 'pri' })}</div>`)}`
      },
      media: {
        name: 'Publish media', try: 'Pick a source, choose an item and publish it.', own: ['media'], done: s => s.media.live,
        render: s => {
          const m = s.media;
          const body = m.st === 'empty' ? empty('No media at this place yet.', b('src', 'Add media', { c: 'pri' })) :
            m.st === 'source' ? `<h3>Choose a source</h3><div class="opts pop">${b('gal', 'Photo gallery', { c: 'opt' })}${b('gal', 'Camera', { c: 'opt', v: 'cam' })}</div>${b('mreset', 'Cancel', { c: 'gh' })}` :
              m.st === 'denied' ? empty('The camera is blocked. Allow it in settings, or pick from the gallery.', b('gal', 'Open the gallery', { c: 'pri' })) :
                m.st === 'load' ? skel(3) : m.st === 'gallery' ? `<h3>Gallery</h3><div class="gal">${[0, 1, 2, 3, 4, 5].map(k => b('pick', `<i class="g${k}"></i>`, { v: k, on: m.pick === k, label: 'Sample image ' + (k + 1) })).join('')}</div>${b('pub', 'Publish here', { c: 'pri', dis: m.pick === null })}` :
                  m.st === 'send' ? spin('Publishing') : `<div class="pop"><div class="shot"><i class="g${m.pick}"></i></div><h3>Live at ${esc(s.mine.name)}</h3><div class="row">${b('go', 'See it as a visitor', { v: 'visitor', c: 'pri' })}${b('mreset', 'Remove', { c: 'gh' })}</div></div>`;
          return `<header class="bar"><strong>${esc(s.mine.name)}</strong></header><div class="pad stack fill">${body}</div>`;
        }
      },
      visitor: {
        name: 'Visit as someone else', try: 'Walk the street with the arrows until the pin wakes up, then tap it.', own: ['vis'], done: s => s.vis.play, keys: { ArrowLeft: ['walk', '-1'], ArrowRight: ['walk', '1'] },
        render: s => {
          const v = s.vis, near = v.p >= 4, p = iso(.5 + v.p * .8, 2.5);
          return `${map(s, `${pin(4.7, 2.1, s.mine.c, { shape: s.mine.shape, sel: near, act: near ? 'watch' : '', v: 9, label: 'Open the place' })}<g class="me" data-k="me" style="transform:translate(${p[0]}px,${p[1]}px)"><ellipse rx="8" ry="4" class="sh"/><circle cy="-11" r="8"/></g>`)}
          ${sheet(v.open ? `<div class="pop"><div class="shot ${v.play ? 'playing' : ''}"><i class="g${s.media.pick ?? 0}"></i>${b('mplay', ic(v.play ? 'pause' : 'play', 1), { label: v.play ? 'Pause' : 'Play', c: 'round' })}</div><div class="row"><h3>${esc(s.mine.name)}</h3><span class="sp"></span>${b('leave', 'Close', { c: 'gh' })}</div></div>` : `<h3>${near ? 'Something is here' : 'Walk down the street'}</h3><p>${near ? 'Tap the pin to open what the owner left.' : 'Pins wake up when you get close.'}</p><div class="row">${b('walk', ic('left') + 'Back', { v: -1, dis: !v.p })}${near ? b('watch', 'Open the pin', { c: 'pri' }) : b('walk', 'Walk' + ic('right'), { v: 1, c: 'pri' })}</div>`)}`;
        }
      },
      list: {
        name: 'List and map together', try: 'Pick a place in the list and watch the map. Then pick a pin.', own: ['list'], done: s => s.list.sel > 0,
        note: 'Approximation. The sources describe pins and places, not this exact list.',
        render: s => {
          const l = s.list, q = PL.map((p, k) => [p, k]).filter(([p]) => p.n.toLowerCase().includes(l.q.toLowerCase())), c = PL[l.sel], p = iso(c.x, c.y);
          return `<div class="map sync"><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice"><g class="cam" style="transform:translate(${180 - p[0] * 1.35}px,${150 - p[1] * 1.35}px) scale(1.35)">${CITY}${q.map(([p, k]) => pin(p.x, p.y, p.c, { act: 'lsel', v: k, sel: l.sel === k, label: p.n })).join('')}</g></svg></div>
          ${sheet(`${inp('list.q', l.q, 'Find a place')}<ul class="list">${q.map(([p, k]) => `<li data-k="l${k}" data-f="l${k}">${b('lsel', `<i class="c${p.c}"></i><b>${p.n}</b>`, { v: k, on: l.sel === k, c: 'opt' })}</li>`).join('') || empty('No place by that name.', b('lclear', 'Show all'))}</ul>`)}`;
        }
      },
      drawer: {
        name: 'Rule: the drawer owns the bottom', try: 'Turn the rule off and press the tab under Save. Then turn it on.', own: ['dr'], done: s => s.dr.msg === 'saved',
        render: s => `${map(s, pin(...minePos, 1), {})}<div class="sheet"><div class="stack">${seg('cover', [['0', 'Rule off'], ['1', 'Rule on']], s.dr.cover ? 1 : 0, 'Drawer covers the tab bar')}<h3>Pin settings</h3><p class="${s.dr.msg === 'lost' ? 'err' : ''}">${s.dr.msg === 'lost' ? 'The tab bar took the tap. Your changes are gone.' : s.dr.msg === 'saved' ? 'Saved.' : 'The sheet covers the tab bar while you edit a pin.'}</p>${b('dsave', 'Save', { c: 'pri' })}</div></div>${s.dr.cover ? '' : `<nav class="tabbar live">${['Map', 'Feed', 'Me'].map(t => b('dlost', t)).join('')}</nav>`}`
      },
      type: {
        name: 'Rule: type over terrain', try: 'Switch the surface behind the headline.', own: ['type'], done: s => !s.type.on,
        render: s => `${map(s, pin(1.5, 2.5, 0) + pin(5.5, 2.5, 2), { c: 'z1' })}<div class="over ${s.type.on ? 'solid' : ''}"><h3>Cafe row</h3><p>Three places on this street</p></div>${sheet(`${seg('tsw', [['0', 'Straight on the city'], ['1', 'On a surface']], s.type.on ? 1 : 0, 'Headline surface')}<p>${s.type.on ? 'The city stays alive under the text and the text stays readable.' : 'The buildings compete with the headline.'}</p>`)}`
      },
      tools: {
        name: 'Figma, Spline, Unity', try: 'Step the same street through the three tools.', own: ['tool'], done: s => s.tool.t === 'unity',
        render: s => {
          const t = s.tool.t, X = { figma: ['Screens and flows', 'Flat frames to agree on the interface and the order of steps.'], spline: ['The city in 3D', 'Massing and light, to set the spatial language.'], unity: ['The loop you can hold', 'A runtime prototype: hold, confirm, commit.'] }[t];
          return `${map(s, t === 'figma' ? '' : pin(...minePos, 0, { k: 1 }), { c: 'tool-' + t })}${sheet(`${seg('tool', [['figma', 'Figma'], ['spline', 'Spline'], ['unity', 'Unity']], t, 'Tool')}<div data-k="${t}" class="pop"><h3>${X[0]}</h3><p>${X[1]}</p></div>`)}`;
        }
      }
    },
    acts: {
      go(s, v, I) { I.go(v); }, on(s, v) { s.on.i = Math.max(0, Math.min(2, s.on.i + (v === 'next' ? 1 : -1))); },
      pan(s, v) { const L = 130 * s.map.z; s.map.x = Math.max(-L, Math.min(L, s.map.x + v.dx)); s.map.y = Math.max(-L, Math.min(L, s.map.y + v.dy)); },
      zoom(s, v) { const o = s.map.z, z = Math.max(1, Math.min(2.2, o + v * .4)); s.map.x = 180 - (180 - s.map.x) * z / o; s.map.y = 150 - (150 - s.map.y) * z / o; s.map.z = z; if (z === 1) { s.map.x = s.map.y = 0; } },
      pin(s, v) { s.map.sel = +v; }, unpin(s) { s.map.sel = null; },
      hold(s, v, I) {
        const h = s.hold; if (h.st === 'confirm' || h.st === 'done') return;
        if (v === 'down') { h.st = 'down'; h.msg = ''; const id = I._h = (I._h || 0) + 1; I.after(550, () => { if (s.hold.st === 'down' && I._h === id) { s.hold.st = 'confirm'; V3.sound.play('ok'); } }); }
        else if (h.st === 'down') { I._h++; h.st = 'idle'; h.msg = 'Too short. Hold for half a second.'; }
      },
      place(s, v, I) { s.hold.st = 'done'; s.mine.placed = true; I.toast('Address confirmed'); }, unplace(s) { s.hold = { st: 'idle', msg: '' }; s.mine.placed = false; },
      col(s, v) { s.mine.c = +v; }, shape(s, v) { s.mine.shape = v; },
      src(s) { s.media.st = 'source'; }, gal(s, v, I) { if (v === 'cam') { s.media.st = 'denied'; return; } s.media.st = 'load'; I.after(500, () => { s.media.st = 'gallery'; }); },
      pick(s, v) { s.media.pick = +v; }, pub(s, v, I) { s.media.st = 'send'; I.after(900, () => { s.media.st = 'live'; s.media.live = true; I.toast('Published at this place'); }); }, mreset(s) { s.media = { st: 'empty', pick: null, live: false }; },
      walk(s, v) { s.vis.p = Math.max(0, Math.min(4, s.vis.p + +v)); }, watch(s) { s.vis.open = true; }, mplay(s) { s.vis.play = !s.vis.play; }, leave(s) { s.vis.open = false; s.vis.play = false; },
      lsel(s, v) { s.list.sel = +v; }, lclear(s) { s.list.q = ''; },
      cover(s, v) { s.dr = { cover: v === '1', msg: '' }; }, dsave(s, v, I) { s.dr.msg = 'saved'; I.toast('Pin saved'); }, dlost(s, v, I) { s.dr.msg = 'lost'; I.toast('Changes lost', 'bad'); },
      tsw(s, v) { s.type.on = v === '1'; }, tool(s, v) { s.tool.t = v; }
    },
    show: [
      { screen: 'place', dur: 4.6, line: 'Hold the street and a place is yours', cues: [[.8, 'press', '.ring', 1.3], [.9, 'do', 'hold', 'down'], [1.5, 'do', 'holdend', ''], [2.9, 'click', '[data-a=place]', 1.1]] },
      { screen: 'media', dur: 4.6, line: 'Leave something there', cues: [[.6, 'click', '[data-a=src]'], [1.3, 'click', '[data-a=gal]'], [2.3, 'click', '[data-a=pick][data-v="4"]', 1.25], [3, 'click', '[data-a=pub]']] },
      { screen: 'visitor', dur: 4.6, line: 'A visitor walks past and finds it', cues: [[.5, 'click', '[data-a=walk][data-v="1"]'], [.9, 'click', '[data-a=walk][data-v="1"]'], [1.3, 'click', '[data-a=walk][data-v="1"]'], [1.7, 'click', '[data-a=walk][data-v="1"]'], [2.6, 'click', '[data-a=watch]', 1.15], [3.5, 'click', '[data-a=mplay]', 1.2]] }],
    reel: 0
  });
  V3.defs.blockchain.acts.holdend = s => { if (s.hold.st === 'down') s.hold.st = 'confirm'; };
})();
