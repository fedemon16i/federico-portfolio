/* The kit of the reconstructed screens. Every helper returns a string of HTML.
   The last argument `hot` marks the one place to press in a screen: it becomes a real button that goes to the next step.
   Everything else is drawn, not interactive, so a screen never offers a control that does nothing. */
UI.caseList = []; UI.flows = {};
UI.case = (id, o) => { UI.caseList.push({ id, ...o, flows: [] }); };
UI.flow = (cs, id, o) => { const k = `${cs}/${id}`; UI.flows[k] = { id: k, cs, slug: id, ...o }; UI.caseList.find(c => c.id === cs).flows.push(k); };
window.K = (() => {
  const I = UI.icon, tag0 = (hot, t = 'div') => hot ? ['button type="button" data-next', 'button'] : [t, t];
  const box = (cls, inner, hot, t) => { const [a, b] = tag0(hot, t); return `<${a} class="${cls}">${inner}</${b}>`; };
  /* a store camera, drawn: shelves, the counter and the register. No people */
  const CAM = `<svg class="cam" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#4A5559" d="M0 0h320v180H0z"/><path fill="#6B777A" d="M0 96 320 60v120H0z"/><path fill="#343D41" d="M0 18 150 6v60L0 90z"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => `<path fill="${['#DDA23F', '#C98D69', '#A9C3CF', '#D9D3C4', '#AE5038'][(r * 3 + c * 2) % 5]}" d="M${6 + c * 24} ${(24 - c * 2) + r * (22 - c)}h16v${13 - c * .6}h-16z"/>`).join('')).join('')}<path fill="#D9D3C4" d="M150 100 296 80l24 30v70H190z"/><path fill="#A89F8B" d="M190 140 320 118v62H198z"/><path fill="#17313F" d="M214 72h40v32h-40z"/><path fill="#A9C3CF" d="M219 77h30v18h-30z"/><path fill="#0B1D27" d="M206 104h56l6 12h-56z"/></svg>`;
  /* the scanner at the border reads the pass on the phone. state: wait, read, bad, ok */
  const MACHINE = q => { const C = { wait: '#A9C3CF', read: '#FFE08A', bad: '#E05C4A', ok: '#4BAA91' }[q], T = { wait: 'Show your pass', read: 'Reading', bad: 'Stop', ok: 'You can go' }[q], N = { wait: 'Gate 2', read: 'SV-240821-0068', bad: 'Document to correct', ok: 'P 985-722' }[q];
    return `<svg class="ma" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The scanner at the gate. Its screen says: ${T}, ${N}."><path fill="#C9BFA9" d="M0 500h1280v120H0z"/><path fill="#B5A98F" d="M0 560h1280v4H0z"/>
    <g><path fill="#A2674A" d="M60 520h330l40 24H100z"/><path fill="#AE5038" d="M-60 500V400l70-14 60-72h150l66 76 92 18v92z"/><path fill="#17313F" d="M88 330h58v54H40zM158 330h56l46 54H158z"/><circle cx="70" cy="500" r="40" fill="#171A1C"/><circle cx="70" cy="500" r="17" fill="#D9D3C4"/><circle cx="310" cy="500" r="40" fill="#171A1C"/><circle cx="310" cy="500" r="17" fill="#D9D3C4"/></g>
    <path fill="#A2977D" d="M500 548h330l60 34H560z"/><path fill="#0B1D27" d="M780 84l44 -24v464l-44 30z"/><path fill="#3E5F6B" d="M500 84l44-24h280l-44 24z"/><path fill="#17313F" d="M500 84h280v470H500z"/>
    <path fill="#F4F2ED" d="M524 108h232v116H524z"/><path fill="${C}" d="M524 108h232v14H524z"/><text x="640" y="172" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="700" font-size="30" letter-spacing="-.8" fill="#171A1C">${T}</text><text x="640" y="203" text-anchor="middle" font-family="Archivo,sans-serif" font-size="19" fill="#474C4F">${N}</text>
    <path fill="#0B1D27" d="M524 246h232v236H524z"/><path fill="#24424F" d="M524 246h232l-26 24H550z"/>
    ${q === 'wait' ? '' : `<g transform="rotate(-4 640 392)"><rect x="586" y="300" width="108" height="196" rx="13" fill="#F4F2ED"/><rect x="592" y="306" width="96" height="184" rx="8" fill="#fff"/><text x="602" y="332" font-family="Archivo,sans-serif" font-weight="700" font-size="13" fill="#171A1C">Boarding pass</text><path fill="#17313F" d="M602 344h60v7h-60zM602 358h40v7h-40z"/>${[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3].reduce(([o, x], w) => [o + `<path fill="#171A1C" d="M${x} 384h${w * 1.7}v62h-${w * 1.7}z"/>`, x + w * 1.7 + 3], ['', 602])[0]}</g>`}
    <path fill="${C}" opacity=".5" d="M560 270h160l26 140H534z"/><path fill="${C}" d="M534 407h212v6H534z"/><path fill="${C}" d="M500 516h280v14H500z"/>
    <g><path fill="#0B1D27" d="M900 340h62v214h-62z"/><path fill="#3E5F6B" d="M900 340l16-12h62l-16 12zM962 340l16-12v210l-16 16z"/><g transform="rotate(${q === 'ok' ? -58 : 0} 930 372)">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path fill="${i % 2 ? '#E05C4A' : '#F4F2ED'}" d="M${930 + i * 60} 360h60v24h-60z"/>`).join('')}</g><circle cx="930" cy="372" r="17" fill="${C}"/></g></svg>`; };
  const K = {
    I,
    /* shells: a rail for the web, a bar for the phone. nav: 'icon:Label,icon:Label' */
    app: (name, nav, on, who, ...x) => `<div class="k-app"><div class="k-side"><b>${name}</b>${nav ? `<nav>${nav.split(',').map(n => n.split(':')).map(([i, t]) => `<span class="${t === on ? 'on' : ''}">${I(i)}${t}</span>`).join('')}</nav>` : ''}${who ? `<small>${who}</small>` : ''}</div>${K.m(...x)}</div>`,
    top: (t, back = 1) => `<div class="k-bar">${back ? I('arrow-left') : ''}<b>${t}</b></div>`,
    hd: (t, s = '', right = '') => `<div class="k-hd"><div>${K.h(t)}${s ? K.p(s) : ''}</div>${right}</div>`, hs: t => `<h4 class="k-h s" style="margin:0">${t}</h4>`,
    m: (...x) => `<div class="k-m">${x.join('')}</div>`, h: t => `<h3 class="k-h">${t}</h3>`, p: t => `<p class="k-p">${t}</p>`,
    g: (...x) => `<div class="k-g">${x.join('')}</div>`, two: (a, b, c = '') => `<div class="k-2 ${c}">${a}${b}</div>`, cols: (n, ...x) => `<div class="k-${n}">${x.join('')}</div>`,
    foot: (...x) => `<div class="k-foot">${x.join('')}</div>`,
    /* parts */
    btn: (t, c = '', hot) => box('k-btn ' + c, t, hot, 'span'),
    f: (l, v, { c = '', s = '', er = '', icon = '' } = {}, hot) => box('k-f', `<span>${l}</span><em class="${c}">${v}${icon ? I(icon) : ''}</em>${er ? `<small class="er">${er}</small>` : ''}${s ? `<small>${s}</small>` : ''}`, hot),
    r: (icon, t, s = '', right = '', c = '', hot) => box('k-r ' + c, `<i class="k-i">${icon.length < 3 ? icon : I(icon)}</i><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${right ? `<em>${right}</em>` : hot ? I('caret-right') : ''}`, hot),
    l: (...x) => `<div class="k-l">${x.join('')}</div>`,
    c: (inner, c = '', hot) => box('k-c ' + c, inner, hot),
    t: (t, c = 'none') => `<span class="k-t ${c}">${t}</span>`,
    msg: (c, icon, t, s = '') => `<div class="k-msg ${c}">${I(icon)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`,
    kv: o => `<dl class="k-kv">${Object.entries(o).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
    seg: (items, on, hotI) => `<div class="k-seg">${items.map((t, i) => i === hotI ? `<button type="button" data-next>${t}</button>` : `<span class="${i === on ? 'on' : ''}">${t}</span>`).join('')}</div>`,
    st: (items, n) => `<ol class="k-st">${items.map((t, i) => `<li class="${i < n ? 'was' : i === n ? 'on' : ''}">${i < n ? I('check') : i + 1}<span>${t}</span></li>`).join('')}</ol>`,
    pg: (w, c = '') => `<span class="k-pg ${c}" style="--w:${w}%"><i></i></span>`, lb: (a, b) => `<div class="k-lb"><span>${a}</span><span>${b}</span></div>`,
    ck: (on, o = '') => `<i class="k-ck ${on ? 'on' : ''} ${o}"></i>`,
    chk: (on, t, s = '', c = '', hot, o = '') => box('k-r ' + c, `${K.ck(on, o)}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>`, hot),
    vid: (icon, time = '', w = 0, c = '') => `<div class="k-vid ${c}" style="--w:${w}%">${time === 'No state' ? '' : CAM}<i class="k-play">${I(icon)}</i>${time ? `<small>${time}</small>` : ''}<u></u></div>`,
    /* a table: columns as CSS widths, a row of heads, then rows. A row can be { on, hot, c: [cells] } */
    tb: (cols, head, ...rows) => `<div class="k-tb" style="--c:${cols}"><div>${head.map(x => `<span>${x}</span>`).join('')}</div>${rows.map(q => { const { on, hot, c: cs } = Array.isArray(q) ? { c: q } : q; return box(on ? 'on' : '', cs.map((x, i) => `<span data-h="${head[i] || ''}">${x}</span>`).join(''), hot); }).join('')}</div>`,
    sv: n => `<span class="k-sv s${n}"><i>${[1, 2, 3, 4].map(k => `<u class="${k <= n ? 'on' : ''}"></u>`).join('')}</i>${['', 'Cosmetic', 'Minor', 'Major', 'Blocker'][n]}</span>`,
    gate: (state, t, s, btn = '') => `<div class="k-gate">${MACHINE(state)}<div class="k-foot"><p>${t}<small>${s}</small></p>${btn}</div></div>`,
    log: rows => `<ul class="k-log">${rows.map(([t, h, c = '']) => `<li class="${c}"><span>${t}</span><time>${h}</time></li>`).join('')}</ul>`,
    mid: (icon, t, s = '', more = '', c = '') => `<div class="k-mid"><i class="k-i ${c}">${I(icon)}</i>${K.h(t)}${s ? K.p(s) : ''}${more}</div>`
  };
  return K;
})();
