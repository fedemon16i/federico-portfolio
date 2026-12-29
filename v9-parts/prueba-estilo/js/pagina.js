/* Portada, barra, tema y retícula */
{
  $('#heroCols').innerHTML = Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}">${i + 1}</i>`).join(''); $('#columnas').innerHTML = '<i></i>'.repeat(12);

  /* Las medidas del nombre salen de la letra real, no de una estimación */
  const h1 = $('#nombre'), sv = $('#medidas'), ctx = document.createElement('canvas').getContext('2d'); let ini = 0;
  function medir() {
    const cs = getComputedStyle(h1), f = parseFloat(cs.fontSize), base = sv.getBoundingClientRect(), sp = $$('span', h1), r = sp.map(s => s.getBoundingClientRect());
    ctx.font = `600 ${f}px Archivo`; const alto = s => ctx.measureText(s).actualBoundingBoxAscent, M = ctx.measureText('M'), asc = M.fontBoundingBoxAscent, des = M.fontBoundingBoxDescent;
    const lh = parseFloat(cs.lineHeight), w = base.width, mg = parseFloat(getComputedStyle(h1.parentNode).paddingLeft), una = Math.abs(r[0].top - r[1].top) < 2;
    const filas = una ? [r[1]] : r; let o = '';
    filas.forEach((q, i) => {
      const b = q.top - base.top + .06 * f + (lh - asc - des) / 2 + asc;
      [['Alto de mayúscula', b - alto('H')], ['Alto de x', b - alto('x')], ['Línea base', b]].forEach(([n, y]) => { o += `<path pathLength="1" d="M0 ${y.toFixed(2)}H${w}"/>`; if (una && w > 1250) o += `<rect class="fondo" x="${w - mg - 140}" y="${y - 18}" width="142" height="16"/><text x="${w - mg}" y="${y - 6}" text-anchor="end">${n}</text>`; });
      if (i < filas.length - 1) return;
      /* el punto del nombre es un módulo, y de él sale el hilo hacia los seis casos */
      const m = Math.round(f / 8), mx = q.right - base.left - .05 * f + 2, sq = $$('#heroCasos i').map(e => e.getBoundingClientRect()).map(e => [e.left - base.left + 6, e.top - base.top]);
      const cx = mx + m / 2, l = sq.length - 1; let d;
      if (innerWidth >= 900) { const y = sq[0][1] - 40; d = `M${cx} ${b}V${y}M${sq[0][0]} ${y}H${Math.max(cx, sq[l][0])}` + sq.map(([x, z]) => `M${x} ${y}V${z}`).join(''); }
      else { const y = sq[0][1] - 24; d = `M${cx} ${b}V${y}M${cx} ${y}H${sq[0][0]}M${sq[0][0]} ${y}V${sq[l][1]}`; }
      o += d.split(/(?=M)/).map(v => `<path class="hilo" pathLength="1" d="${v}"/>`).join('') + `<rect class="mod" x="${mx}" y="${b - m}" width="${m}" height="${m}"/>`;
    });
    sv.innerHTML = o;
    if (quieto || ini) return;
    ini = 1; let n = 0;
    $$('path', sv).forEach((e, i) => {
      const h = e.classList.contains('hilo'), k = h ? n++ : 0;
      e.animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: h ? (k < 2 ? 700 : 400) : 1600, delay: h ? (k < 2 ? 1900 + k * 600 : 3000 + k * 120) : 500 + i * 120, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
    });
    $$('text,rect', sv).forEach(e => e.animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1900 }));
  }
  document.fonts?.load('600 144px Archivo').catch(() => {}).then(() => document.fonts.ready).then(() => { medir(); new ResizeObserver(medir).observe($('.hero')); });

  /* La escala dice la medida real en esta pantalla */
  const escala = () => $$('.escala li').forEach(l => { const s = getComputedStyle(l.children[1]); l.children[0].textContent = `${Math.round(parseFloat(s.fontSize))} px / ${s.fontWeight}`; }); escala(); addEventListener('resize', escala);

  const anc = $('#ancho'), mues = $('#ejeMuestra'); const eje = () => { mues.style.fontStretch = anc.value + '%'; $('#ejeValor').textContent = anc.value; }; anc.oninput = eje; eje();

  /* Barra: el módulo recorre las secciones */
  const sec = $$('[data-n]'), av = $('#avance'), don = $('#donde'); let pend = 0;
  const mira = () => { pend = 0; const d = document.documentElement, u = Math.min(1, scrollY / Math.max(1, d.scrollHeight - innerHeight)); av.style.left = `calc(${u * 100}% - ${u * 8}px)`; let s = sec[0]; for (const e of sec) if (e.getBoundingClientRect().top < innerHeight * .4) s = e; if (don.dataset.k !== s.id) { don.dataset.k = s.id; don.innerHTML = '<span></span> '; don.firstChild.textContent = s.dataset.n; don.append(s.dataset.nombre); } };
  addEventListener('scroll', () => pend ||= requestAnimationFrame(mira), { passive: true }); addEventListener('resize', mira); mira();

  /* Entrada de cada caso: primero la línea, después el nombre */
  if (!quieto) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('espera'); e.target.classList.add('lista'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.caso,.pie').forEach(s => { s.classList.add('espera'); io.observe(s); }); }

  /* Tema: manda el dispositivo; el botón es la excepción */
  const raiz = document.documentElement, osc = matchMedia('(prefers-color-scheme:dark)'), avisa = () => dispatchEvent(new Event('tema'));
  $('#tema').onclick = () => { const a = raiz.dataset.theme || (osc.matches ? 'dark' : 'light'), n = a === 'dark' ? 'light' : 'dark'; raiz.dataset.theme = n; try { n === (osc.matches ? 'dark' : 'light') ? localStorage.removeItem('prueba-tema') : localStorage.setItem('prueba-tema', n); } catch (e) {} };
  osc.addEventListener('change', avisa); new MutationObserver(avisa).observe(raiz, { attributes: true, attributeFilter: ['data-theme'] });
  $('#reticula').onclick = e => { const c = $('#columnas'); c.hidden = !c.hidden; e.currentTarget.setAttribute('aria-pressed', !c.hidden); };
}
