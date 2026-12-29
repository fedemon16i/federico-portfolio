/* 1 EY, 2 Chek, 3.1 tabla, 6 charla, 7 marcos */
{
  /* 1.1 La única cifra confirmada es la diferencia: unos 45 puntos. La forma de la curva es un esquema. */
  let g;
  pieza('p-ey', {
    dur: 11, fin: 9,
    armar(w, esc) {
      const h = Math.round(Math.min(600, Math.max(380, w * .44))), x0 = 44, x1 = w - 1, y0 = 48, y1 = h - 56, xa = mix(x0, x1, .27), xb = mix(x0, x1, .4);
      const niv = x => p(x, xa, xb - xa, 'trazo'), Y = u => mix(y0, y1, u);
      let d = ''; for (let i = 0; i <= 240; i++) { const x = mix(x0, x1, i / 240); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${Y(niv(x)).toFixed(1)}`; }
      const grande = Math.min(w * .235, h * .42, 230), nx = mix(xb, x1, w < 600 ? .1 : .12), ny = mix(y0, y1, .58);
      const letra = (x, y, l, dy, c = '') => `<g data-l><rect class="paper s-p l1" x="${x - 5}" y="${y - 5}" width="10" height="10"/><text class="tm" ${c} x="${x}" y="${y + dy}" text-anchor="middle">${l}</text></g>`;
      esc.innerHTML = `<svg viewBox="0 0 ${w} ${h}" height="${h}" aria-hidden="true"><defs><clipPath id="ey-c"><rect x="0" y="0" width="0" height="${h}"/></clipPath></defs>
        <text class="tm" x="${x0}" y="16">Difference, in percentage points</text>
        ${[0, 15, 30, 45].map(v => { const y = Y(v / 45); return `<path class="nf s-g lf" data-eje d="M${x0} ${y}H${x1}"/><text class="tm" x="${x0 - 12}" y="${y + 4}" text-anchor="end">${v ? '−' + v : 0}</text>`; }).join('')}
        <text data-num x="${nx}" y="${ny}" font-size="${grande}" font-weight="600" letter-spacing="-.05em"></text>
        <g clip-path="url(#ey-c)"><path class="f-a" d="${d}V${y0}H${x0}Z"/><path class="nf s-i lf" d="M${xa} ${y0}H${x1}"/>
          <text class="sobre" data-num x="${nx}" y="${ny}" font-size="${grande}" font-weight="600" letter-spacing="-.05em"></text>
          ${(w < 600 ? ['points less', 'drop-off at', 'Configure'] : ['points less drop-off', 'at Configure']).map((s, i) => `<text class="sobre tb" x="${nx + grande * .04}" y="${ny + 34 + i * 22}">${s}</text>`).join('')}
          <path class="nf s-i l1" d="${d}"/></g>
        <rect class="f-p" data-m width="12" height="12"/>
        ${letra(mix(x0, xa, .5), y0, 'A', 26)}${letra(xa, y0, 'B', w < 600 ? 26 : -14)}${letra(x1 - 24, y1, 'C', -14, 'style="fill:var(--sobre)"')}
        <text class="tm" x="${x0}" y="${h - 18}">Before</text><text class="tm" x="${xb}" y="${h - 18}">With the checklist</text></svg>`;
      g = { clip: $('#ey-c rect', esc), nums: $$('[data-num]', esc), m: $('[data-m]', esc), ejes: $$('[data-eje]', esc), l: $$('[data-l]', esc), x0, x1, xa, xb, Y, niv, w };
    },
    dibujar(t) {
      if (!g) return;
      g.ejes.forEach((e, i) => trazar(e, p(t, i * .12, .8)));
      let x = mix(g.x0, g.xa, p(t, .6, 1.6, 'recorrido'));
      x = mix(x, g.xb, p(t, 2.8, 2, 'recorrido')); x = mix(x, g.x1, p(t, 4.8, 1.6, 'recorrido'));
      const u = g.niv(x), n = Math.round(45 * u);
      g.clip.setAttribute('width', x);
      g.nums.forEach(e => { e.textContent = '≈' + n; ver(e, n > 0); });
      g.m.setAttribute('x', Math.min(x, g.x1) - (x > g.x1 - 12 ? 12 : 6)); g.m.setAttribute('y', g.Y(u) - 6); ver(g.m, t > .5);
      ver(g.l[0], x > (g.x0 + g.xa) / 2); ver(g.l[1], t > 2.6); ver(g.l[2], t > 6.2);
    }
  });
}
{
  /* 2.1 Cuatro pasos. Cada clic corre un paso. */
  const S = 1.6; let q, pieza2;
  const pasos = $$('#p-chek .notas li');
  pasos.forEach((li, i) => { li.firstElementChild.insertAdjacentHTML('beforeend', ICO.si); li.firstElementChild.onclick = () => {
    const ini = pieza2.t / S;
    if (quieto) { pieza2.pausa(); pieza2.ir((i + 1) * S); return; }
    if (i + 1 <= ini + .001) pieza2.ir(i * S);
    pieza2.parar = (i + 1) * S; pieza2.play();
  }; });
  pieza2 = pieza('p-chek', {
    dur: 4 * S, fin: 4 * S, repetir: false, retirar: false, primero: S,
    armar(w, esc) {
      const k = 800 / w, pts = [[30, 28], [70, 28], [22, 50], [50, 56], [78, 50], [34, 78], [66, 78]].map(([x, y]) => [502 + x, 181 + y]), red = [[0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [0, 2], [1, 4], [2, 5], [4, 6], [0, 1], [5, 6]];
      esc.innerHTML = `<svg viewBox="0 0 800 460" style="--k:${k}" aria-hidden="true">
        <rect class="nf s-i l1" x="24" y="${24 + 8 * k}" width="620" height="${408 - 8 * k}" rx="${12 * k}"/><text class="tm" x="24" y="${24}">Chek</text>
        <g data-otro><path class="nf s-g lf" d="M424 231H728"/><rect class="paper s-g l1" x="728" y="225" width="12" height="12"/><text class="tm" x="798" y="${231 - 14 * k}" text-anchor="end">Another site</text></g>
        <g data-id><path class="nf s-p l1" data-hilo d="M424 231H502"/><path class="nf s-i l1" data-esq d="M502 201V181H522"/><path class="nf s-i l1" data-esq d="M582 181H602V201"/><path class="nf s-i l1" data-esq d="M602 261V281H582"/><path class="nf s-i l1" data-esq d="M522 281H502V261"/>
          ${red.map(([a, b]) => `<path class="nf s-p lf" data-red d="M${pts[a]}L${pts[b]}"/>`).join('')}${pts.map(([x, y]) => `<rect class="f-p" data-pt x="${x - 4}" y="${y - 4}" width="8" height="8"/>`).join('')}
          <path class="nf s-a l1" data-lec d="M496 0H608"/><text class="tm" x="552" y="${281 + 22 * k}" text-anchor="middle">Identity</text></g>
        <g data-tar><path class="nf s-g lf" d="M84 104H424M84 98V110M424 98V110"/><text class="tm" x="254" y="${104 - 8 * k}" text-anchor="middle">85.6 mm</text>
          <rect class="paper s-g lf" x="84" y="124" width="340" height="214" rx="13"/>
          <clipPath id="ck-c"><rect x="84" y="124" width="0" height="214"/></clipPath><rect class="f-a" clip-path="url(#ck-c)" x="84" y="124" width="340" height="214" rx="13"/>
          <path class="nf s-i l1" data-bor d="M97 124H411A13 13 0 0 1 424 137V325A13 13 0 0 1 411 338H97A13 13 0 0 1 84 325V137A13 13 0 0 1 97 124Z"/>
          <g clip-path="url(#ck-c)"><text class="sobre" x="108" y="172" font-size="32" font-weight="600" letter-spacing="-.03em">Chek</text>${[0, 1, 2, 3].map(a => [0, 1, 2, 3].map(b => `<rect class="sobre" x="${108 + a * 62 + b * 12}" y="290" width="7" height="7"/>`).join('')).join('')}</g>
          <rect data-chip class="f-p" x="108" y="222" width="12" height="12"/></g>
        <g data-nfc>${[44, 70, 96].map(r => { const a = .62, x = 616, y = 231; return `<path class="nf s-a l1" data-onda d="M${x + r * Math.cos(a)} ${y - r * Math.sin(a)}A${r} ${r} 0 0 1 ${x + r * Math.cos(a)} ${y + r * Math.sin(a)}"/>`; }).join('')}
          <path class="nf s-i l1" data-term d="M738 165H786A8 8 0 0 1 794 173V289A8 8 0 0 1 786 297H738A8 8 0 0 1 730 289V173A8 8 0 0 1 738 165ZM742 181H782V215H742Z"/><text class="tm" data-tt x="798" y="${297 + 22 * k}" text-anchor="end">Ripley</text></g>
        <rect data-m class="f-p" width="12" height="12" y="225"/></svg>`;
      const a = s => $(`[data-${s}]`, esc), aa = s => $$(`[data-${s}]`, esc);
      q = { otro: a('otro'), ol: $('path', a('otro')), on: [...a('otro').children].slice(1), id: a('id'), hilo: a('hilo'), esq: aa('esq'), red: aa('red'), pt: aa('pt'), lec: a('lec'), tar: a('tar'), bor: a('bor'), rell: $('#ck-c rect', esc), chip: a('chip'), onda: aa('onda'), term: a('term'), tt: a('tt'), m: a('m') };
    },
    dibujar(t) {
      if (!q) return; const s = t / S;
      trazar(q.bor, p(s, .05, .8)); ver(q.chip, s > .8); q.chip.setAttribute('class', s > 2.2 ? 'sobre' : 'f-p');
      const r = p(s, 1.02, .22, 'salida'); trazar(q.ol, 1 - r); q.on.forEach(e => ver(e, r === 0));
      const fuera = s > 3.12; ver(q.id, s > 1.2 && !fuera);
      trazar(q.hilo, p(s, 1.22, .2)); q.esq.forEach((e, i) => trazar(e, p(s, 1.36 + i * .03, .2)));
      const l = p(s, 1.52, .34, 'dato'); q.lec.setAttribute('transform', `translate(0 ${mix(181, 281, l)})`); ver(q.lec, l > 0 && l < 1 && !fuera);
      q.pt.forEach(e => ver(e, l * 100 + 181 > +e.getAttribute('y') + 4 && !fuera)); q.red.forEach((e, i) => { trazar(e, fuera ? 0 : p(s, 1.66 + i * .012, .16)); });
      const v = p(s, 1.86, .13, 'dato'); q.m.setAttribute('x', mix(496, 418, v)); ver(q.m, v > 0 && s < 2.5);
      q.rell.setAttribute('width', 340 * p(s, 2.1, .7));
      q.tar.setAttribute('transform', `translate(${176 * p(s, 3.12, .4, 'recorrido')} 0)`);
      trazar(q.term, p(s, 3.1, .4)); ver(q.tt, s > 3.45);
      q.onda.forEach((e, i) => trazar(e, p(s, 3.52 + i * .1, .24)));
      pasos.forEach((li, i) => li.classList.toggle('hecho', s >= i + .99));
    }
  });
}
{
  /* 3.1 Problemas y gravedad: revisión de la herramienta vieja (design-opus/content/dollarcity.md, L2540-2544). */
  const filas = [
    [3, 'No sign that a video was downloading.', 'Four states, always in words.', 2],
    [3, 'Filters were lost on reload.', 'Filters stay the way you left them.', 4],
    [2, 'Video opened in another window.', 'Video, sale and status on one screen.', 1],
    [2, 'Status names were confusing.', 'Each status says what is happening.', 3],
    [1, 'The report was four clicks away.', '', 0]];
  const tb = $('#grav');
  tb.innerHTML = filas.map(([g, a, b]) => `<tr><td><span class="sev" role="img" aria-label="${g} of 3">${'<i class="x"></i>'.repeat(g)}</span></td><td><s>${a}</s></td><td><span class="resp${b ? '' : ' falta'}">${b || 'Answer to be confirmed.'}</span></td></tr>`).join('');
  const tr = [...tb.rows]; let dy = tr.map(() => 0);
  pieza('p-tabla', {
    dur: 13, fin: 11,
    armar() {
      const h = tr.map(r => r.offsetHeight), ord = filas.map((f, i) => [f[3], i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      let y = 0, ini = [], fin = 0; ord.forEach(i => { ini[i] = y; y += h[i]; });
      dy = h.map((v, i) => { const d = ini[i] - fin; fin += v; return d; });
    },
    dibujar(t) {
      tr.forEach((r, i) => {
        const m = p(t, 1.4 + i * .06, 1.2, 'recorrido'), a = 3.2 + i * 1.3, u = p(t, a, .6), v = p(t, a + .5, .8);
        r.style.transform = m < 1 ? `translateY(${dy[i] * (1 - m)}px)` : ''; r.style.clipPath = t < .9 ? `inset(0 ${(1 - p(t, filas[i][3] * .06, .6)) * 100}% 0 0)` : '';
        const hay = filas[i][2]; $('s', r).style.setProperty('--v', hay ? u : 0); $('.resp', r).style.setProperty('--v', v);
        $$('.sev .x', r).forEach((e, j) => e.style.setProperty('--v', hay ? p(t, a + .5 + j * .12, .4) : 0));
      });
    }
  });
}
{
  /* 6.1 Conversación de ejemplo, sin nombres ni datos de nadie. */
  const caja = $('#charla'), pregunta = 'Where do I start today?';
  caja.innerHTML = `<div class="bloque vos"><span class="quien">Person</span><p><span class="oculto">${pregunta}</span><span aria-hidden="true" data-preg>${[...pregunta].map(c => c === ' ' ? ' ' : `<i>${c}</i>`).join('')}</span></p></div>
    <div class="bloque"><span class="quien">Assistant, what it checked</span><ul><li>Yesterday's conversations</li><li>Tasks due today</li><li>What others need from you</li></ul></div>
    <div class="bloque"><span class="quien" data-quien>Assistant, answer</span><p data-resp>Start with the request someone else is waiting on. Then, what is due today. The rest can wait until tomorrow.</p></div>
    <div class="bloque"><div class="pide"><p>Should I tell that person you are on it?</p><div><button type="button" class="boton" aria-pressed="false">Yes, tell them</button><button type="button" class="boton" aria-pressed="false">No, thanks</button></div><p class="fin mono" role="status">Waiting for your answer.</p></div></div>
    <svg class="piensa" aria-hidden="true"></svg>`;
  const b = $$('.bloque', caja), li = $$('li', caja), r = $('[data-resp]', caja), sv = $('.piensa', caja), let_ = $$('[data-preg] i', caja), est_ = $('#estado');
  r.innerHTML = r.textContent.split(' ').map(w => `<i>${w}</i>`).join(' ');
  const pal = $$('i', r), bot = $$('.boton', caja);
  const elegir = i => { bot.forEach((x, j) => x.setAttribute('aria-pressed', i === j)); $('.fin', caja).textContent = i < 0 ? 'Waiting for your answer.' : i ? 'Fine, I will not write to anyone.' : 'Done. This is an example: nothing was sent.'; };
  bot.forEach((x, i) => x.onclick = () => elegir(i));
  const v = (e, u) => e.style.setProperty('--v', u); let g;
  const obj = pieza('p-chat', {
    dur: 12.8, fin: 12.8, repetir: false, retirar: false,
    armar() {
      /* las líneas salen de cada renglón, se juntan en un nodo y el nodo baja a la respuesta */
      const o = caja.getBoundingClientRect(), en = e => { const q = e.getBoundingClientRect(); return { x: q.left - o.left, d: q.right - o.left, y: q.top - o.top + q.height / 2, a: q.top - o.top }; };
      const L = li.map(en), Q = en($('[data-quien]', caja)), A = en(pal[0]), W = en($('ul', caja).parentNode).d, x0 = L[0].d + 10, nx = Math.min(W - 8, x0 + Math.max(34, (W - x0) * .8)), ny = L[1].y;
      const rg = document.createRange(); rg.selectNodeContents($('[data-quien]', caja)); const xq = rg.getBoundingClientRect().right - o.left + 12;
      sv.innerHTML = L.map(q => [-8, 8].map(d => `<path class="nf s-g lf" data-gris d="M${x0} ${q.y + d}H${x0 + 8}L${nx} ${ny}"/>`).join('')).join('') + L.map(q => `<path class="nf s-p l1" data-jun d="M${x0} ${q.y}H${x0 + 8}L${nx} ${ny}"/>`).join('')
        + `<path class="nf s-p l1" data-sale d="M${nx} ${ny}V${Q.y}H${xq}"/>` + L.map(() => '<rect class="f-p" data-mod width="8" height="8"/>').join('')
        + `<rect class="paper s-p l1" data-nodo x="${nx - 8}" y="${ny - 8}" width="16" height="16"/><rect class="f-p" data-lleno x="${nx - 8}" width="16"/>`
        + [0, 1, 2].map(i => `<rect class="paper s-p l1" data-duda x="${A.x + .5 + i * 16}" y="${A.y - 4}" width="8" height="8"/>`).join('') + `<path class="s-p l1" data-cur d="M${A.x + .5} ${A.y - 10}V${A.y + 10}"/>`;
      const n = s => $(`[data-${s}]`, sv), nn = s => $$(`[data-${s}]`, sv); g = { ny, gris: nn('gris'), jun: nn('jun'), sale: n('sale'), mod: nn('mod'), nodo: n('nodo'), lleno: n('lleno'), duda: nn('duda'), cur: n('cur') };
    },
    dibujar(t) {
      if (t < 1) elegir(-1);
      /* 1 escribe */
      v(b[0], p(t, .1, .5, 'llegada')); const n0 = p(t, .5, 1.4, 'dato') * let_.length; let_.forEach((e, i) => { e.classList.toggle('v', i < n0); e.classList.toggle('cur', t < 2.3 && i === Math.ceil(n0) - 1); });
      /* 2 mira */
      v(b[1], t > 2.3 ? 1 : 0); li.forEach((e, i) => v(e, p(t, 2.5 + i * .55, .6)));
      /* 3 junta */
      if (g) {
        g.gris.forEach((e, i) => trazar(e, p(t, 4.4 + i * .06, .8))); g.jun.forEach((e, i) => trazar(e, p(t, 4.5 + i * .1, .8)));
        let lleg = 0; g.mod.forEach((e, i) => { const u = p(t, 5.2 + i * .28, .7, 'recorrido'), si = u > 0 && u < 1; ver(e, si); if (u >= 1) lleg++; if (si) { const o = g.jun[i].getPointAtLength(u * g.jun[i].getTotalLength()); e.setAttribute('x', o.x - 4); e.setAttribute('y', o.y - 4); } });
        ver(g.nodo, t > 4.9); const h = 16 * lleg / 3; g.lleno.setAttribute('height', h); g.lleno.setAttribute('y', g.ny + 8 - h); ver(g.lleno, h > 0);
        trazar(g.sale, p(t, 6.6, .8));
        /* 4 piensa, y 5 una pausa: queda solo el cursor */
        const pi = t > 7.2 && t < 8.6, on = Math.floor((t - 7.2) / .2) % 3; g.duda.forEach((e, i) => { ver(e, pi); e.setAttribute('class', (i === on ? 'f-p' : 'paper') + ' s-p l1'); }); ver(g.cur, t >= 8.6 && t < 9.1);
      }
      /* 6 responde */
      v(b[2], t > 7 ? 1 : 0); const n = p(t, 9.1, 2.4, 'dato') * pal.length; pal.forEach((e, i) => e.classList.toggle('v', i < n));
      v(b[3], p(t, 11.7, .8)); b[3].style.visibility = t > 11.7 ? '' : 'hidden';
      est_.textContent = t < 2.3 ? 'Typing' : t < 4.4 ? `Reading ${Math.min(3, 1 + Math.floor((t - 2.3) / .6))} of 3` : t < 6.6 ? 'Gathering' : t < 8.6 ? 'Thinking' : t < 9.1 ? 'Pause' : t < 11.7 ? 'Answering' : 'Waiting for you';
    }
  });
  document.fonts?.ready.then(() => { if (obj.w) { obj.o.armar(obj.w, caja); obj.pintar(); } });
}
{
  /* 7 Marcos: la cámara se acerca, una línea sale del dato y termina en la letra de la nota. */
  const marco = (id, W, H, cerca, paradas) => {
    const lam = document.getElementById(id), img = $('img', lam), mar = $('.marco', lam), g = paradas.map((_, i) => { const e = document.createElement('i'); e.className = 'guia'; e.innerHTML = `<b>${'AB'[i]}</b>`; e.setAttribute('aria-hidden', 'true'); lam.append(e); return e; });
    let w = 0, s = 1, h = 0;
    const foco = ([x, y]) => { const z = cerca < 1.5 ? cerca : Math.max(cerca, .9 / s), f = (c, d, l) => Math.min(0, Math.max(l - d * s * z, l * .56 - c * s * z)); return [z, cerca < 1.5 ? w * (1 - z) / 2 : f(x, W, w), f(y, H, h)]; };
    pieza(id, {
      dur: 10.6, fin: 10.6, retirar: false,
      armar(a) { w = a; s = w / W; h = H * s; },
      dibujar(t, est) {
        if (!w) return;
        const todo = [1, 0, 0], A = foco(paradas[0]), B = foco(paradas[1]);
        let c = todo.map((v, i) => mix(v, A[i], p(t, .8, 1.2, 'recorrido')));
        c = c.map((v, i) => mix(v, B[i], p(t, 5, 1.2, 'recorrido'))); c = c.map((v, i) => mix(v, todo[i], p(t, 9.2, 1.2, 'recorrido')));
        if (est) c = todo;
        img.style.transform = `translate(${c[1]}px,${c[2]}px) scale(${c[0]})`;
        const ox = mar.offsetLeft + 1, oy = mar.offsetTop + mar.offsetHeight - 1 - h, der = mar.offsetLeft + mar.offsetWidth + 3;
        g.forEach((e, i) => {
          const [x, y] = paradas[i], X = Math.min(der - ox, c[1] + x * s * c[0]), Y = c[2] + y * s * c[0], a = i ? 6.2 : 2, u = est ? 1 : p(t, a, .6) * (1 - p(t, a + 2.7, .3, 'salida'));
          e.style.transform = `translate(${ox + X}px,${oy + Y}px)`; e.style.width = (der - ox - X) * u + 'px'; e.style.visibility = u > 0 ? '' : 'hidden'; e.firstChild.style.visibility = u > .98 ? '' : 'hidden';
        });
      }
    });
  };
  marco('p-tel', 537, 1061, 1.1, [[506, 783], [507, 999]]);
  marco('p-nav', 1440, 1024, 1.7, [[1075, 424], [1408, 554]]);
}
