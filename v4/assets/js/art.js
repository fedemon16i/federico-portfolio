/* The illustrated stories. Every scene is one SVG of 640 by 520. A group made with k('1-3', …) is on stage from beat 1 to beat 3.
   stage.js only changes the beat; CSS moves things. So each beat also reads as a still picture when motion is off. */
{
  const INK = '#17151a', PAPER = '#ffffff', F = "font-family=\"'Funnel Sans',system-ui,sans-serif\"";
  const T = (x, y, s, t, o = {}) => `<text x="${x}" y="${y}" font-size="${s}" fill="${o.c || INK}" font-weight="${o.w || 500}" text-anchor="${o.a || 'start'}" ${F}>${t}</text>`;
  const R = (x, y, w, h, r, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const L = (d, c, w, more = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const at = (x, y, s, o = '') => `<g transform="translate(${x} ${y}) ${o}">${s}</g>`;
  const ic = (n, x, y, s, c = INK) => `<path transform="translate(${x} ${y}) scale(${s / 256})" fill="${c}" d="${ICONS[n]}"/>`;
  // k: on stage during these beats. x, y, s, r: where it comes from. d: delay in seconds.
  const k = (when, s, o = {}) => { const [a, b = a] = when.split('-'); return `<g class="k" data-in="${a}" data-out="${b}" style="--x:${o.x || 0}px;--y:${o.y === undefined ? 22 : o.y}px;--s:${o.s || 1};--r:${o.r || 0}deg;--d:${o.d || 0}s">${s}</g>`; };
  // m: a group that changes place between beats. pos is { beat: transform }.
  const m = (pos, s) => `<g class="m" data-pos='${JSON.stringify(pos)}'>${s}</g>`;

  /* ---- people. Origin at the feet, facing right ---- */
  const HAIR = {
    short: c => `<path d="M-24 0C-31-34-6-42 8-37 24-38 29-20 23-7 18-16 8-19-6-17-16-15-18-8-18 0Z" fill="${c}"/>`,
    bun: c => `<circle cx="-14" cy="-36" r="13" fill="${c}"/><path d="M-24 6C-32-34-4-40 8-35 24-35 27-18 22-6 14-18 0-20-12-14-17-10-18-2-18 8Z" fill="${c}"/>`,
    long: c => `<path d="M-25 26C-34-6-30-38 4-37 26-36 28-16 22-5 14-17 0-19-10-13-16-6-13 14-14 30Z" fill="${c}"/>`,
    curly: c => `<g fill="${c}"><circle cx="-18" cy="-16" r="13"/><circle cx="-9" cy="-28" r="14"/><circle cx="8" cy="-30" r="13"/><circle cx="19" cy="-19" r="9"/><circle cx="-21" cy="-2" r="9"/></g>`,
    cap: (c, b) => `<path d="M-25-8C-27-38 23-41 25-11Z" fill="${c}"/><path d="M-25-12H26Q42-9 40-3 34-5 22-4H-25Z" fill="${b || INK}"/><circle cx="8" cy="-25" r="5" fill="#ffd34d"/>`
  };
  const head = p => `<rect x="-9" y="12" width="17" height="26" rx="8" fill="${p.skin}"/><rect x="-9" y="18" width="17" height="11" fill="#000" opacity=".13"/>
    <rect x="-21" y="-27" width="43" height="52" rx="20.500" fill="${p.skin}"/>${p.beard ? `<path d="M-19-1C-15 8-6 6 2 5 10 3 16 4 22 1V9C21 21 12 27 1 27-13 27-20 16-20 5Z" fill="${p.hair}"/><path d="M5 12q5 3 10 0" stroke="${p.skin}" stroke-width="2.500" fill="none" stroke-linecap="round"/>` : `<path class="mouth" d="${p.sad ? 'M5 14q5-5 10 0' : 'M4 10q6 6 11 0'}" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`}
    <circle cx="3" cy="-4" r="2.600" fill="${INK}"/><circle cx="15" cy="-4" r="2.600" fill="${INK}"/><circle cx="-18" cy="1" r="5" fill="${p.skin}"/>${HAIR[p.cut || 'short'](p.hair, p.band)}`;
  const shoe = (x, y) => `<path d="M${x - 11} ${y}v-9q0-5 6-5h8q4 7 16 8 5 1 5 6Z" fill="${INK}"/>`;
  const arm = (d, p, hx, hy, w = 19) => `${L(d, p.top2 || p.top, w)}<circle cx="${hx}" cy="${hy}" r="9.500" fill="${p.skin}"/>`;
  const POSE = { // [path, hand x, hand y] of the back arm and of the front arm
    rest: [['M14-190Q26-160 20-116', 20, -108], ['M-14-190Q-28-158-20-116', -20, -108]],
    phone: [['M14-190Q20-146 44-152', 52, -154], ['M-14-190Q-18-140 36-146', 44, -148]],
    up: [['M14-190Q50-206 58-248', 59, -257], ['M-14-190Q-28-158-20-116', -20, -108]],
    point: [['M14-190Q44-176 82-190', 91, -193], ['M-14-190Q-28-158-20-116', -20, -108]],
    think: [['M14-190Q48-160 20-208', 17, -214], ['M-14-190Q-10-140 26-152', 32, -154]]
  };
  const stand = (p, pose = 'rest', prop = '') => { const [b, f] = POSE[pose]; return `<g>${arm(b[0], p, b[1], b[2])}${L('M-11-100L-13-10', p.leg, 25)}${L('M11-100L14-10', p.leg, 25)}${shoe(-13, 0)}${shoe(14, 0)}
    <path d="M-31-186Q-31-207-10-207H10Q31-207 31-186L28-92Q28-86 22-86H-22Q-28-86-28-92Z" fill="${p.top}"/>${p.badge ? `<path d="M8-176h15v10q0 8-7.500 11Q8-158 8-166Z" fill="#ffd34d"/>` : ''}${at(0, -240, head(p))}${prop}${arm(f[0], p, f[1], f[2])}</g>`; };
  // Someone at a desk with a laptop.
  const sit = (p, typing = true, screen = '#dfe3ea') => `<g>${R(-26, -84, 58, 10, 5, INK)}${L('M4-76V-6M-16-4H24', INK, 7)}
    ${L('M4-98H62L70-10', p.leg, 25)}${shoe(70, 0)}<path d="M-30-180Q-28-203-8-203H8Q28-202 27-180L26-86H-26Z" fill="${p.top}"/>${at(4, -236, head(p))}
    ${R(66, -120, 176, 10, 5, INK)}${L('M88-112V-2M222-112V-2', INK, 7)}${R(110, -128, 82, 8, 4, '#8c8a93')}<path d="M186-124L206-184" stroke="#8c8a93" stroke-width="8" stroke-linecap="round"/><path d="M180-126L199-182" stroke="${screen}" stroke-width="4" stroke-linecap="round"/>
    <g class="${typing ? 'type' : ''}">${arm('M4-178Q14-128 62-126L104-134', p, 112, -135)}</g><g class="${typing ? 'type late' : ''}">${arm('M-2-176Q4-122 58-120L120-133', p, 129, -134)}</g></g>`;
  const FM = { skin: '#c98f63', hair: '#241a16', cut: 'short', beard: true, top: '#17151a', top2: '#2c2930', leg: '#5b6472' };
  const lens = at(92, -196, `<g>${L('M0 0L-22 26', INK, 9)}<circle cx="16" cy="-18" r="25" fill="#fff" fill-opacity=".45" stroke="${INK}" stroke-width="7"/><path d="M4-26q6-9 16-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="8" fill="#000" opacity=".12"/>`;
  const chip = (x, y, t, bg, c = INK, s = 20) => { const w = t.length * s * .54 + 26; return R(x, y, w, s + 16, (s + 16) / 2, bg) + T(x + w / 2, y + s + 2, s, t, { a: 'middle', c, w: 600 }); };
  const cursor = `<path d="M0 0L0 27 7 21 12 32 18 29 13 19 22 18Z" fill="#fff" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>`;
  const wrap = (label, body) => `<svg viewBox="0 0 640 520" role="img" aria-label="${label}">${body}</svg>`;

  /* ================= EY Fabric ================= */
  const Y = '#ffe600', D = '#1b1a17', D2 = '#2b2924', D3 = '#45423a', LT = '#f2f0ec';
  const parcel = (t, n, dead) => `${R(-52, -66, 104, 66, 8, dead ? '#cfccba' : Y, `stroke="${INK}" stroke-width="3.500"`)}<path d="M-12-66v20l12-7 12 7v-20z" fill="${INK}" opacity="${dead ? .25 : 1}"/>${T(0, -13, 20, t, { a: 'middle', w: 700 })}`;
  const machine = `${R(268, 96, 36, 60, 6, D2)}${R(316, 70, 36, 90, 6, D2)}<g class="puff"><circle cx="286" cy="80" r="12" fill="#fff"/></g><g class="puff late"><circle cx="334" cy="52" r="15" fill="#fff"/></g>
    ${R(244, 146, 236, 262, 18, D)}${R(262, 166, 200, 128, 10, '#0e0d0c')}${T(276, 194, 20, 'EY Fabric', { c: LT, w: 700 })}
    ${[0, 1, 2, 3, 4, 5].map(i => R(276 + i % 3 * 60, 208 + (i / 3 | 0) * 38, 52, 30, 5, i === 1 ? Y : D3, `class="blink" style="--i:${i}"`)).join('')}
    ${R(262, 312, 90, 14, 7, D3)}<circle cx="446" cy="319" r="8" fill="${Y}" class="blink"/>${R(372, 350, 108, 58, 0, '#0e0d0c')}`;
  const belt = `${R(368, 402, 300, 18, 9, INK)}${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${388 + i * 50}" cy="411" r="5" fill="#8c8a93"/>`).join('')}${L('M400 420V470M560 420V470', INK, 8)}`;
  const tagc = (x, y, t, d) => k('2', `${R(x, y, t.length * 11.2 + 40, 32, 16, Y)}${ic('tag', x + 9, y + 7, 18)}${T(x + 32, y + 22, 18, t, { w: 700 })}`, { s: .3, y: 0, d });
  const bars = [['Catalog', 440], ['Item', 380], ['Configure', 316], ['Checkout', 150]];
  const ey = wrap('Illustration. EY teams use an internal platform like a factory. Federico tags its interface, finds the step where people leave, and then lets anyone ask the data.', `
    <rect x="0" y="470" width="640" height="50" fill="${INK}" opacity=".07"/>
    ${k('0-1', machine + belt, { y: 0 })}
    ${k('0', `<g class="ride"><g>${at(430, 402, parcel('License'))}</g></g><g class="ride" style="--i:1"><g>${at(430, 402, parcel('Offering'))}</g></g><g class="ride" style="--i:2"><g>${at(430, 402, parcel('Deploy'))}</g></g>`, { y: 0 })}
    ${k('0', shadow(110, 470, 90) + at(50, 470, sit({ skin: '#e3ae87', hair: '#6d3b23', cut: 'bun', top: '#4f7fd1', leg: '#2d3440' }, true, Y), 'scale(.84)'), { x: -40, y: 0 })}
    ${k('1', at(432, 402, parcel('License', '', 1)) + at(546, 402, parcel('Offering', '', 1)) + at(490, 336, parcel('Deploy', '', 1), 'rotate(-4)'), { y: -30 })}
    ${k('1', `<circle cx="548" cy="208" r="58" fill="#fff" stroke="${INK}" stroke-width="4"/>${ic('eye-slash', 514, 174, 68)}<path d="M516 256l-10 26 30-18z" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M518 252l18 10" stroke="#fff" stroke-width="8"/>`, { s: .5, y: 0, d: .35 })}
    ${k('1', shadow(130, 470, 44) + at(130, 470, stand(FM, 'think'), 'scale(1.18)'), { x: -60, y: 0, d: .1 })}
    ${k('2', `${R(40, 44, 560, 372, 16, D)}<path d="M40 88H600" stroke="${D3}" stroke-width="2"/>${T(60, 74, 22, 'EY Fabric', { c: LT, w: 700 })}${R(330, 56, 190, 22, 11, D2)}
      ${[0, 1, 2, 3].map(i => R(60, 112 + i * 34, 96, 14, 7, D3)).join('')}${[0, 1, 2, 3, 4, 5].map(i => { const x = 186 + i % 3 * 134, y = 108 + (i / 3 | 0) * 122; return R(x, y, 120, 108, 10, D2) + R(x + 12, y + 14, 34, 34, 8, D3) + R(x + 12, y + 62, 90, 10, 5, D3) + R(x + 12, y + 80, 60, 10, 5, D3); }).join('')}${R(186, 362, 254, 34, 8, D2)}${R(454, 362, 120, 34, 8, Y)}${T(514, 386, 20, 'Request', { a: 'middle', w: 700 })}`, { y: 30 })}
    ${tagc(350, 30, 'search', .5)}${tagc(74, 130, 'filter', 1)}${tagc(196, 150, 'item card', 1.5)}${tagc(200, 346, 'contact person', 2)}${tagc(474, 330, 'request', 2.5)}
    ${k('2', `<g class="tour">${cursor}</g>`, { y: 0, d: .2 })}
    ${k('3', bars.map(([t, w], i) => { const y = 66 + i * 92, hot = i === 2; return `<g class="k" data-in="3" data-out="3" style="--y:-26px;--x:0px;--s:1;--r:0deg;--d:${i * .22}s">${R(320 - w / 2 + 40, y, w, 66, 12, hot ? '#ff5a4d' : D)}${T(360, y + 41, 24, t, { a: 'middle', c: hot ? INK : LT, w: 700 })}</g>`; }).join(''), { y: 0 })}
    ${k('3', [0, 1, 2, 3, 4].map(i => `<circle class="leak" style="--i:${i}" cx="516" cy="${268 + i * 9}" r="8" fill="#ff5a4d" stroke="${INK}" stroke-width="2.500"/>`).join(''), { y: 0, d: .9 })}
    ${k('3', at(84, 470, stand(FM, 'point'), 'scale(1.05)') + shadow(84, 470, 40), { x: -50, y: 0, d: .2 })}
    ${k('3', T(620, 504, 18, 'Schematic, not to scale', { a: 'end' }), { y: 0 })}
    ${k('4', `${R(96, 26, 448, 178, 18, D)}<path d="M300 200l20 26 20-26z" fill="${D}"/>${R(120, 48, 300, 40, 20, Y)}${T(140, 75, 21, 'Where do people leave?', { w: 700 })}${ic('robot', 122, 108, 34, Y)}${T(168, 130, 20, 'At Configure, on one field:', { c: LT })}${T(168, 158, 20, '“Contact person”.', { c: LT, w: 700 })}${R(168, 174, 150, 10, 5, '#ff5a4d')}${R(324, 174, 60, 10, 5, D3)}`, { s: .8, y: 0, d: .3 })}
    ${k('4', shadow(150, 480, 42) + at(150, 480, stand({ skin: '#8d5a3b', hair: '#1c1412', cut: 'curly', top: '#4f7fd1', leg: '#2d3440' }, 'point'), 'scale(.9)') + T(150, 508, 20, 'Product', { a: 'middle', w: 700 }), { x: -60, y: 0 })}
    ${k('4', shadow(490, 480, 42) + at(490, 480, stand({ skin: '#f0c4a0', hair: '#c4552d', cut: 'long', top: '#ff8f6b', leg: '#5a3a2e' }, 'point'), 'scale(-.9 .9)') + T(490, 508, 20, 'Design', { a: 'middle', w: 700 }), { x: 60, y: 0 })}
    ${k('4', shadow(320, 480, 42) + at(320, 480, stand(FM, 'rest'), 'scale(.9)') + T(320, 508, 20, 'Federico', { a: 'middle', w: 700 }), { y: 40, d: .15 })}`);

  /* ================= Chek ================= */
  const P = '#6b21a8', P2 = '#3a1766', P3 = '#8a5cf0';
  const kcard = (w = 220) => { const h = w * .63, id = 'kc' + Math.random().toString(36).slice(2, 7), u = w / 220; return `<defs><clipPath id="${id}" style="visibility:visible"><rect style="visibility:visible" width="${w}" height="${h}" rx="${14 * u}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="#33204f"/><g transform="scale(${u})"><path d="M0 0H26V139H0zM26 60L86 0H124L52 72 119 139H81L26 84Z" fill="#6c3fc0"/><text x="150" y="34" font-size="25" font-weight="800" fill="#fff" font-family="'Funnel Display',sans-serif">che<tspan fill="#ffc531">K</tspan></text><text x="170" y="50" font-size="11" fill="#fff" ${F}>Crédito</text><circle cx="180" cy="114" r="12" fill="#e8402c"/><circle cx="195" cy="114" r="12" fill="#ffb02e" fill-opacity=".9"/></g></g>`; };
  const phone = (w, h, title, body, bar = P) => `${R(-8, -8, w + 16, h + 16, 32, INK)}${R(0, 0, w, h, 25, '#fff')}<path d="M0 25Q0 0 25 0H${w - 25}Q${w} 0 ${w} 25V62H0Z" fill="${bar}"/>${R(w / 2 - 30, 7, 60, 12, 6, INK)}${T(16, 50, 20, title, { c: '#fff', w: 700 })}${body}`;
  const mini = (n, a, b) => `${R(0, 0, 172, 168, 18, '#fff', `stroke="${P2}" stroke-width="3"`)}<circle cx="34" cy="36" r="20" fill="#eee3ff"/>${ic(n, 22, 24, 24, P)}${T(14, 82, 20, a, { w: 700 })}${b}`;
  const line = (y, a, b, c = INK) => T(14, y, 17, a, { c: '#5f5870' }) + T(158, y, 17, b, { a: 'end', w: 700, c });
  const chek = wrap('Illustration. A person activates a credit card in a phone app, uses it, and pays by holding the phone near a terminal.', `
    <circle cx="430" cy="250" r="210" fill="#fff" opacity=".5"/><rect y="470" width="640" height="50" fill="${P2}" opacity=".1"/>
    ${k('0-1', shadow(140, 470, 46) + m({ 0: 'translate(0px,0px)', 1: 'translate(-40px,0px)' }, k('0', at(150, 470, stand({ skin: '#e3ae87', hair: '#2c1a13', cut: 'long', top: '#ffc531', leg: '#46307a' }, 'phone', at(44, -178, R(0, 0, 18, 32, 4, INK))), 'scale(1.3)'), { y: 0 }) + k('1', at(150, 470, stand({ skin: '#e3ae87', hair: '#2c1a13', cut: 'long', top: '#ffc531', leg: '#46307a', sad: 1 }, 'rest'), 'scale(-1.3 1.3)'), { y: 0 })), { x: -40, y: 0 })}
    ${k('2', shadow(140, 470, 46) + at(140, 470, stand({ skin: '#e3ae87', hair: '#2c1a13', cut: 'long', top: '#ffc531', leg: '#46307a' }, 'up'), 'scale(1.3)'), { x: -60, y: 0 })}
    ${m({ 0: 'translate(330px,46px)', 1: 'translate(330px,46px)', 2: 'translate(330px,46px)', 3: 'translate(212px,46px)', 4: 'translate(110px,60px) rotate(9deg)' }, `<g>${phone(216, 412, 'My card', '')}
      ${k('0', T(16, 100, 22, 'Your card is', { w: 700 }) + T(16, 126, 22, 'almost ready', { w: 700 }) + `<g opacity=".45">${at(14, 146, kcard(188))}</g>` + R(14, 340, 188, 46, 12, P) + T(108, 370, 21, 'Activate card', { a: 'middle', c: '#fff', w: 700 }), { y: 0 })}
      ${k('1', T(16, 100, 22, 'One step left', { w: 700 }) + `<g opacity=".25">${at(14, 146, kcard(188))}</g>`, { y: 0 })}
      ${k('2', T(16, 100, 22, 'Verifying it is you', { w: 700 }) + R(14, 116, 188, 10, 5, '#eadffb') + `<rect class="fillbar" x="14" y="116" width="188" height="10" rx="5" fill="${P}"/>` + at(14, 146, kcard(188)) + k('2', `<circle cx="108" cy="322" r="28" fill="#1f7a43"/>${ic('check', 90, 304, 36, '#fff')}${T(108, 384, 22, 'Card active', { a: 'middle', w: 700 })}`, { s: .3, y: 0, d: 1.5 }), { y: 0 })}
      ${k('3', at(14, 78, kcard(188)) + T(16, 232, 26, '$2,840', { w: 700 }) + T(16, 256, 18, 'available', { c: '#5f5870' }) + ['eye-slash', 'credit-card', 'lock-key', 'plus'].map((n, i) => `<circle cx="${34 + i * 49}" cy="300" r="20" fill="#eee3ff"/>${ic(n, 23 + i * 49, 289, 22, P)}`).join('') + R(14, 340, 188, 46, 12, P) + T(108, 370, 21, 'Pay', { a: 'middle', c: '#fff', w: 700 }), { y: 0 })}
      ${k('4', T(108, 98, 18, 'Hold your phone near', { a: 'middle' }) + T(108, 120, 18, 'the terminal to pay', { a: 'middle' }) + T(108, 158, 28, '00:50', { a: 'middle', w: 700, c: P }) + `<circle cx="108" cy="250" r="78" fill="#e4e0ea"/>` + at(14, 194, kcard(188)) + R(20, 350, 176, 38, 19, '#fff', `stroke="${P}" stroke-width="2"`) + T(108, 376, 18, 'Change card', { a: 'middle', c: P, w: 700 }), { y: 0 })}</g>`)}
    ${k('1', `<g class="drift">${R(196, 176, 230, 218, 12, '#fff', `stroke="${INK}" stroke-width="3" stroke-dasharray="9 7"`)}${R(196, 176, 230, 38, 12, '#c9c6cf')}${T(212, 202, 18, 'External page')}${T(212, 246, 20, 'National ID', { w: 600 })}${R(212, 256, 198, 32, 4, '#efeef1')}${T(212, 318, 20, 'Serial number', { w: 600 })}${R(212, 328, 198, 32, 4, '#efeef1')}</g>`, { x: 130, y: 0, s: .8 })}
    ${k('3', at(18, 60, mini('receipt', 'Statements', line(114, 'August', 'Paid') + line(142, 'July', 'Paid'))), { x: 140, y: 40, s: .5, d: .1 })}
    ${k('3', at(18, 262, mini('identification-card', 'Card data', line(114, 'Number', '4821') + line(142, 'Expires', '12/28'))), { x: 140, y: -40, s: .5, d: .25 })}
    ${k('3', at(452, 60, mini('credit-card', 'Pay the card', line(114, 'Full', 'No interest', '#1f7a43') + line(142, 'Minimum', 'Interest', '#a34d00'))), { x: -140, y: 40, s: .5, d: .4 })}
    ${k('3', at(452, 262, mini('shield-check', 'Security', line(114, 'Block', 'Can undo') + line(142, 'Stolen', 'New card'))), { x: -140, y: -40, s: .5, d: .55 })}
    ${k('4', `${at(430, 190, `<g transform="rotate(-6)">${R(0, 0, 150, 250, 20, P2)}${R(18, 20, 114, 74, 8, '#dff5e4')}${T(75, 54, 20, 'Approved', { a: 'middle', w: 700, c: '#14572f' })}${ic('check', 62, 60, 26, '#14572f')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(22 + i % 3 * 38, 112 + (i / 3 | 0) * 32, 30, 22, 6, '#6c3fc0')).join('')}${R(22, 212, 106, 22, 6, '#1f7a43')}</g>`)}`, { x: 80, y: 0 })}
    ${k('4', `<g fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"><path class="wave" d="M352 172q28 34 14 76"/><path class="wave" style="--i:1" d="M378 156q40 50 18 108"/><path class="wave" style="--i:2" d="M404 140q52 66 24 140"/></g>`, { y: 0, d: .4 })}`);

  /* ================= Customs ================= */
  const B = '#0b63cf', G = '#1f8a4c';
  const barc = (w, h) => { let x = 0, s = '', i = 0; const W = [3, 2, 5, 2, 3, 6, 2, 4, 2, 3, 5, 3, 2]; while (x < w - 6) { const a = W[i++ % 13]; s += `<rect x="${x}" width="${a}" height="${h}" fill="${INK}"/>`; x += a + W[(i * 5) % 13] - .5; } return s; };
  const rec = (y, a, b) => T(18, y, 18, a, { c: '#5b6377' }) + T(222, y, 19, b, { a: 'end', w: 700 });
  const pass = (tag, c, extra = '') => `${R(0, 0, 240, 240, 16, '#fff')}${T(18, 34, 19, 'Vehicle pass', { w: 700 })}${R(18, 48, 118, 28, 14, c === G ? '#dff3e6' : '#e3eefc')}${T(77, 68, 18, tag, { a: 'middle', c, w: 700 })}<g transform="translate(18 90)">${barc(204, 40)}</g>${extra}${rec(162, 'Vehicle', 'Mazda CX-5')}${rec(192, 'Plate', 'P 985-722')}${rec(222, 'Office', 'San Bartolo')}`;
  const driver = { skin: '#c98f63', hair: '#2b1c16', cut: 'curly', top: '#17706e', leg: '#33363f' }, officer = { skin: '#a56b45', hair: '#2f4f86', band: '#1d2f52', cut: 'cap', top: '#2f4f86', leg: '#1d2f52', badge: 1 };
  const car = `${shadow(100, 2, 112)}<path d="M6-24Q2-62 30-66L58-104Q64-112 76-112H128Q140-112 147-103L172-68 196-62Q210-58 208-24Z" fill="#17706e"/><path d="M66-68L82-96H104V-68ZM112-68V-96H126L144-68Z" fill="#d6f0ee"/>${at(124, -80, `<g transform="scale(.62)">${head(driver)}</g>`)}<path d="M104-68H146L144-60H60Z" fill="#17706e"/><rect x="190" y="-52" width="16" height="10" rx="4" fill="#ffe08a"/><g class="wheel"><circle cx="52" cy="-20" r="21" fill="${INK}"/><circle cx="52" cy="-20" r="9" fill="#c9c6cf"/></g><g class="wheel"><circle cx="162" cy="-20" r="21" fill="${INK}"/><circle cx="162" cy="-20" r="9" fill="#c9c6cf"/></g>`;
  const customs = wrap('Illustration. A person fills in a form at home, drives to the border with a pass on the phone, an officer scans it, both see the same record, and the barrier opens.', `
    ${k('0', `${R(40, 60, 170, 150, 12, '#ffc9bd')}<path d="M125 60V210M40 135H210" stroke="#fff" stroke-width="8"/><circle cx="170" cy="98" r="18" fill="#fff"/><rect y="470" width="640" height="50" fill="#a5341f" opacity=".16"/>${at(50, 470, sit(driver, true, B), 'scale(1.06)')}`, { x: -30, y: 0 })}
    ${k('0', `${R(326, 50, 282, 350, 16, '#fff')}${R(326, 50, 282, 48, 16, B)}${R(326, 80, 282, 18, 0, B)}${T(346, 82, 22, 'New request', { c: '#fff', w: 700 })}
      ${[['Vehicle', 'Mazda CX-5'], ['Plate', 'P 985-722'], ['Office', 'San Bartolo']].map(([a, b], i) => `${T(346, 132 + i * 76, 18, a, { w: 600 })}${R(346, 142 + i * 76, 242, 40, 7, '#f1f4f9', 'stroke="#aab4c4" stroke-width="2"')}<g class="typed" style="--i:${i}">${T(360, 169 + i * 76, 21, b, { w: 600 })}</g>`).join('')}${k('0', R(346, 366, 242, 1, 0, '#fff') + '', {})}`, { x: 40, y: 0, d: .1 })}
    ${k('0', `${R(346, 352, 242, 36, 8, B)}${T(467, 377, 20, 'Send', { a: 'middle', c: '#fff', w: 700 })}`, { y: 10, d: 2.6 })}
    ${k('1', `<circle cx="400" cy="250" r="190" fill="#fff" opacity=".5"/><rect y="470" width="640" height="50" fill="#a5341f" opacity=".16"/>${shadow(140, 470, 46)}${at(140, 470, stand(driver, 'phone', at(44, -178, R(0, 0, 18, 32, 4, INK))), 'scale(1.3)')}`, { x: -40, y: 0 })}
    ${k('1', at(276, 40, `${R(-10, -10, 268, 420, 36, INK)}${R(0, 0, 248, 400, 27, '#eef3fa')}${R(94, 8, 60, 12, 6, INK)}${T(16, 56, 22, 'My pass', { w: 700 })}${at(4, 74, pass('Enabled', G))}${T(124, 356, 19, 'Show it at the gate', { a: 'middle' })}`), { y: 60, s: .7, d: .15 })}
    ${k('2-2', '<g></g>')}
    ${k('2', `<path d="M0 300Q120 210 250 280T520 240T640 270V400H0Z" fill="#ffb9a8"/>`, { y: 0 })}${k('4', `<path d="M0 300Q120 210 250 280T520 240T640 270V400H0Z" fill="#ffb9a8"/>`, { y: 0 })}
    ${['2', '4'].map(b => k(b, `<rect y="396" width="640" height="124" fill="#4a4650"/><path d="M0 460H640" stroke="#fff" stroke-width="6" stroke-dasharray="44 30"/>${R(424, 150, 176, 250, 10, '#fff')}${R(408, 132, 208, 28, 8, '#2f4f86')}${T(512, 153, 20, 'Customs', { a: 'middle', c: '#fff', w: 700 })}${R(444, 186, 136, 110, 8, '#cfe3fb')}<g>${at(508, 408, `<g transform="scale(.86)">${stand(officer, 'rest').replace(/<path d="M(-11|11)-100.*?\/>/g, '')}</g>`)}</g>${R(424, 296, 176, 104, 0, '#fff')}${R(424, 296, 176, 12, 0, '#dfe5ee')}`, { y: 0 })).join('')}
    ${k('2', `${R(398, 300, 18, 100, 5, '#ffd34d')}<g>${R(230, 306, 180, 14, 7, '#fff')}${[0, 1, 2].map(i => R(244 + i * 56, 306, 26, 14, 0, '#e05c4a')).join('')}</g>`, { y: 0 })}
    ${k('4', `${R(398, 300, 18, 100, 5, '#ffd34d')}<g class="lift">${R(230, 306, 180, 14, 7, '#fff')}${[0, 1, 2].map(i => R(244 + i * 56, 306, 26, 14, 0, '#e05c4a')).join('')}</g>`, { y: 0 })}
    ${k('2', at(8, 446, car), { x: -240, y: 0 })}
    ${k('2', `<path class="beam" d="M424 262L196 330 210 352Z" fill="#ff3b2f" opacity=".5"/>${at(424, 262, `<g transform="rotate(-18)">${R(-26, -12, 44, 22, 6, INK)}${R(-4, 4, 14, 30, 5, INK)}</g>`)}${at(182, 316, `<g transform="rotate(-10)">${R(0, 0, 30, 50, 6, INK)}${R(3, 5, 24, 40, 3, '#fff')}<g transform="translate(6 16)">${barc(18, 16)}</g></g>`)}`, { y: 0, d: .9 })}
    ${k('4', `<g class="drive">${at(8, 446, car)}</g>`, { y: 0 })}
    ${k('4', `${R(36, 40, 352, 92, 18, INK)}${T(60, 100, 52, '50+', { c: '#fff', w: 700 })}${T(170, 80, 21, 'processes went', { c: '#fff' })}${T(170, 107, 21, 'from paper to digital', { c: '#fff' })}`, { y: -40, d: .8 })}
    ${k('3', `<path d="M250 190H390" stroke="${B}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round" class="flow"/>`, { y: 0, d: .5 })}
    ${k('3', at(26, 40, `${R(-10, -10, 276, 300, 24, INK)}${R(0, 0, 256, 280, 15, '#eef3fa')}${T(14, 26, 18, 'Officer’s tablet', { w: 600 })}${at(8, 34, pass('Approved', G))}`) + shadow(150, 500, 42) + at(150, 506, `<g transform="scale(.62)">${stand(officer, 'rest')}</g>`), { x: -60, y: 0 })}
    ${k('3', at(380, 40, `${R(-10, -10, 268, 300, 34, INK)}${R(0, 0, 248, 280, 25, '#eef3fa')}${T(18, 26, 18, 'Driver’s phone', { w: 600 })}${at(4, 34, pass('Approved', G))}`) + shadow(500, 500, 42) + at(500, 506, `<g transform="scale(-.62 .62)">${stand(driver, 'rest')}</g>`), { x: 60, y: 0, d: .15 })}`);

  /* ================= Darwoft ================= */
  const K = '#b3246f', K2 = '#ffd3ea', user = { skin: '#8d5a3b', hair: '#1c1412', cut: 'long', top: '#ff9d5c', leg: '#3a3340' };
  const app = `${R(0, 0, 410, 330, 18, '#fff', `stroke="${INK}" stroke-width="3"`)}${R(1.5, 1.5, 96, 327, 17, '#f5f0f3')}<circle cx="49" cy="34" r="14" fill="${K}"/>`;
  const opts = ['Skills', 'Routines', 'Connections', 'Action', 'Action', 'Action', 'Action', 'Action', 'Action'];
  const mark = (n, x, y, d) => k('2', `<circle cx="${x}" cy="${y}" r="19" fill="${K}" stroke="#fff" stroke-width="4"/>${T(x, y + 7, 21, n, { a: 'middle', c: '#fff', w: 700 })}`, { s: .2, y: 0, d });
  const old = [ // three tools that do not look related
    `${R(0, 0, 180, 150, 0, '#d9d9d9', 'stroke="#777" stroke-width="2"')}${R(0, 0, 180, 26, 0, '#3b5a8c')}${T(8, 19, 17, 'TOOL 1', { c: '#fff', w: 700 })}${[0, 1, 2].map(i => R(8, 38 + i * 26, 164, 20, 0, '#fff', 'stroke="#999"')).join('')}${R(8, 122, 60, 20, 0, '#8bbf5a')}`,
    `${R(0, 0, 180, 150, 4, '#101410')}${T(12, 28, 18, '> tool_2', { c: '#53e07a' })}${[0, 1, 2, 3].map(i => R(12, 44 + i * 22, [130, 90, 150, 70][i], 9, 0, '#53e07a', 'opacity=".55"')).join('')}`,
    `${R(0, 0, 180, 150, 26, '#fff3d6', 'stroke="#e0a100" stroke-width="4"')}${T(90, 34, 20, 'Tool 3', { a: 'middle', c: '#a06a00', w: 700 })}${R(24, 48, 60, 40, 20, '#ff8f6b')}${R(96, 48, 60, 40, 20, '#6bc7ff')}${R(24, 98, 132, 30, 15, '#e0a100')}`];
  const neu = t => `${R(0, 0, 180, 150, 14, '#fff', `stroke="${INK}" stroke-width="3"`)}<circle cx="24" cy="26" r="9" fill="${K}"/>${T(42, 33, 19, t, { w: 700 })}${[0, 1].map(i => R(16, 50 + i * 26, 148, 18, 6, '#f5f0f3')).join('')}${R(16, 110, 84, 26, 8, K)}`;
  const darwoft = wrap('Illustration. Federico audits a conversational app, writes notes on it, and brings three internal tools with different looks into one system.', `
    <rect y="470" width="640" height="50" fill="${K}" opacity=".1"/>
    ${k('0-2', m({ 0: 'translate(30px,60px)', 1: 'translate(30px,60px)', 2: 'translate(16px,40px)' }, app), { y: 30 })}
    ${k('0', at(30, 60, `${T(118, 100, 26, 'How can I help?', { w: 700 })}${R(116, 124, 270, 52, 26, '#f5f0f3', `stroke="${K}" stroke-width="2.500"`)}<g class="typed">${T(138, 157, 20, 'Ask anything', {})}</g><circle cx="362" cy="150" r="17" fill="${K}"/>${ic('arrow-right', 352, 140, 20, '#fff')}${[0, 1, 2].map(i => R(22, 74 + i * 40, 54, 12, 6, '#d9cdd4')).join('')}`), { y: 0, d: .2 })}
    ${k('0', `<g>${[['users-three', 512, 70], ['receipt', 582, 170], ['chat-circle-dots', 482, 300], ['stack', 592, 60]].map(([n, x, y], i) => `<path d="M440 200L${x} ${y}" stroke="${K}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" class="flow"/><circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="${INK}" stroke-width="3" class="bob" style="--i:${i}"/><g class="bob" style="--i:${i}">${ic(n, x - 17, y - 17, 34, K)}</g>`).join('')}</g>`, { x: -40, y: 0, s: .8, d: .5 })}
    ${k('0-1', shadow(564, 480, 42) + k('0', at(564, 480, stand(user, 'phone'), 'scale(-.88 .88)'), { y: 0 }) + k('1', at(564, 480, stand({ ...user, sad: 1 }, 'think'), 'scale(-.88 .88)'), { y: 0 }), { x: 40, y: 0 })}
    ${k('1', at(30, 60, `${T(118, 48, 24, 'Home', { w: 700 })}${opts.map((t, i) => at(114 + i % 2 * 144, 66 + (i / 2 | 0) * 50, `<g class="k" data-in="1" data-out="1" style="--x:0px;--y:14px;--s:.6;--r:0deg;--d:${.15 + i * .13}s">${R(0, 0, 134, 40, 10, i < 3 ? K2 : '#f0ecef')}${T(67, 27, 19, t, { a: 'middle', w: 600 })}</g>`)).join('')}`), { y: 0 })}
    ${k('1', [[470, 96, 64], [566, 130, 48], [512, 190, 40]].map(([x, y, s], i) => `<g class="bob" style="--i:${i}">${T(x, y, s, '?', { a: 'middle', c: K, w: 700 })}</g>`).join(''), { s: .5, y: 0, d: .9 })}
    ${k('2', at(16, 40, `${T(118, 48, 24, 'Home', { w: 700 })}${opts.map((t, i) => at(114 + i % 2 * 144, 66 + (i / 2 | 0) * 50, `${R(0, 0, 134, 40, 10, i < 3 ? K2 : '#f0ecef')}${T(67, 27, 19, t, { a: 'middle', w: 600 })}`)).join('')}`), { y: 0 })}
    ${mark(1, 212, 74, .3)}${mark(2, 262, 122, .8)}${mark(3, 408, 214, 1.3)}${mark(4, 262, 298, 1.8)}
    ${k('2', `<g>${R(268, 330, 356, 164, 12, '#fff8b8', `stroke="${INK}" stroke-width="3"`)}${['Who is this home for?', 'What do I set up first?', 'Why is this action here?', 'Is this the right concept?'].map((t, i) => k('2', `<circle cx="292" cy="${356 + i * 36}" r="12" fill="${K}"/>${T(292, 362 + i * 36, 17, i + 1, { a: 'middle', c: '#fff', w: 700 })}${T(314, 363 + i * 36, 21, t, { w: 600 })}`, { x: 14, y: 0, d: .4 + i * .5 })).join('')}</g>`, { y: 40, d: .2 })}
    ${k('2', shadow(520, 326, 0) + at(500, 318, `<g transform="scale(1.02)">${`<g>${stand(FM, 'point', '')}</g>`}</g>`, 'scale(-1 1)') , { x: 60, y: 0 })}
    ${k('2', at(388, 118, `<circle r="34" fill="#fff" fill-opacity=".35" stroke="${INK}" stroke-width="7"/>${L('M24 24L40 42', INK, 10)}`), { x: 50, y: 0, d: .2 })}
    ${k('3', `${at(40, 70, old[0], 'rotate(-7)')}${at(236, 40, old[1], 'rotate(4)')}${at(424, 90, old[2], 'rotate(9)')}${T(316, 292, 23, 'Three tools, three looks', { a: 'middle', w: 700 })}`, { y: -40, s: .9 })}
    ${k('3', shadow(150, 490, 40) + at(150, 490, `<g transform="scale(.8)">${stand({ skin: '#f0c4a0', hair: '#4a2c1b', cut: 'short', top: '#4f7fd1', leg: '#2d3440', sad: 1 }, 'think')}</g>`) + shadow(480, 490, 40) + at(480, 490, `<g transform="scale(-.8 .8)">${stand(user, 'think')}</g>`), { y: 30 })}
    ${k('4', `${at(26, 50, neu('Tool 1'))}${at(230, 50, neu('Tool 2'))}${at(434, 50, neu('Tool 3'))}`, { y: -30, s: .92 })}
    ${k('4', `<path d="M116 200V236H524V200M320 200V262" stroke="${K}" stroke-width="4" fill="none"/>${R(110, 262, 420, 62, 31, '#fff', `stroke="${INK}" stroke-width="3"`)}<circle cx="142" cy="293" r="14" fill="${K}"/>${T(168, 300, 21, 'One system, in one conversation')}<circle cx="500" cy="293" r="18" fill="${K}"/>${ic('arrow-right', 489, 282, 22, '#fff')}`, { y: 30, d: .4 })}
    ${k('4', shadow(320, 506, 40) + at(320, 506, `<g transform="scale(.66)">${stand(FM, 'up')}</g>`) + shadow(170, 506, 34) + at(170, 506, `<g transform="scale(.66)">${stand(user, 'rest')}</g>`) + shadow(470, 506, 34) + at(470, 506, `<g transform="scale(-.66 .66)">${stand({ skin: '#f0c4a0', hair: '#4a2c1b', cut: 'short', top: '#4f7fd1', leg: '#2d3440' }, 'rest')}</g>`), { y: 40, d: .6 })}`);

  /* ================= working with agents ================= */
  const bot = `<g class="bob">${R(-46, -150, 92, 76, 22, '#22d4c8', `stroke="${INK}" stroke-width="4"`)}${R(-32, -134, 64, 40, 14, INK)}<circle cx="-13" cy="-114" r="6" fill="#ffe600"/><circle cx="13" cy="-114" r="6" fill="#ffe600"/>${L('M0-150V-172', INK, 5)}<circle cx="0" cy="-178" r="8" fill="#ff8fcb" stroke="${INK}" stroke-width="4"/>${R(-34, -68, 68, 50, 16, '#22d4c8', `stroke="${INK}" stroke-width="4"`)}${L('M-34-52L-56-30M34-52L58-66', INK, 9)}</g>`;
  const agents = `<rect y="470" width="640" height="50" fill="${INK}" opacity=".08"/>${shadow(190, 470, 130)}${at(80, 470, sit(FM, true, '#22d4c8'), 'scale(1.25)')}${shadow(500, 470, 52)}${at(500, 470, bot, 'scale(1.35)')}
    ${[['device-mobile', '#ff8fcb', 380], ['swap', '#ffe600', 470], ['shield-check', '#ffffff', 560]].map(([n, c, x], i) => `<g class="bob" style="--i:${i + 1}">${R(x - 36, 74, 72, 72, 18, c, `stroke="${INK}" stroke-width="4"`)}${ic(n, x - 21, 89, 42)}</g>`).join('')}`;

  window.ART = { agents, ey, chek, customs, darwoft, stand, sit, FM, wrap, at };
}
