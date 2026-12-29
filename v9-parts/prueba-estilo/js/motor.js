/* Motor único. Todas las piezas usan estas cinco curvas y este mismo mando.
   Cada pieza es una función de t: por eso se puede pausar, repetir y recorrer. */
const bez = (x1, y1, x2, y2) => {
  const c = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let lo = 0, hi = 1, u = x;
    for (let i = 0; i < 22; i++) { c(x1, x2, u) < x ? lo = u : hi = u; u = (lo + hi) / 2; }
    return c(y1, y2, u);
  };
};
const E = { llegada: bez(.16, 1, .3, 1), trazo: bez(.65, 0, .35, 1), recorrido: bez(.45, 0, .15, 1), salida: bez(.7, 0, .84, 0), dato: x => Math.min(1, Math.max(0, x)) };
/* p(t, inicio, duración, curva) → de 0 a 1 */
const p = (t, a, d, c = 'trazo') => E[c]((t - a) / d);
const mix = (a, b, u) => a + (b - a) * u;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const coma = n => n.toFixed(1).replace('.', ',');

const ICO = {
  play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.500L16 10L6 16.500z"/></svg>',
  pausa: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.500 4h3v12h-3zM11.500 4h3v12h-3z"/></svg>',
  otra: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.500 3v4.500H9M4.700 7.300A6.500 6.500 0 1 1 3.500 11"/></svg>',
  si: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8.500l3 3l6-7"/></svg>'
};

/* Dibuja una línea hasta la fracción u */
const largos = new WeakMap();
function trazar(el, u) {
  let L = largos.get(el);
  if (L === undefined) { L = el.getTotalLength() + .5; largos.set(el, L); el.style.strokeDasharray = L + ' ' + (L + 1); }
  el.style.visibility = u <= 0 ? 'hidden' : '';
  el.style.strokeDashoffset = L * (1 - u);
}
const ver = (el, si) => { el.style.visibility = si ? '' : 'hidden'; };
const abrir = (el, u) => { el.style.clipPath = u >= 1 ? '' : `inset(0 ${(1 - u) * 100}% 0 0)`; };

function mando(caja, nombre) {
  caja.innerHTML = `<button type="button" class="ico" data-play></button><button type="button" class="ico" data-otra aria-label="Repetir: ${nombre}">${ICO.otra}</button><input type="range" min="0" max="1000" value="0" step="1" aria-label="Momento de la animación: ${nombre}"><output></output>`;
  return { play: $('[data-play]', caja), otra: $('[data-otra]', caja), rango: $('input', caja), hora: $('output', caja) };
}

/* pieza(id, { dur, fin, dibujar(t, estático), armar(ancho), repetir, retirar }) */
function pieza(id, o) {
  const lam = document.getElementById(id), esc = $('.escena', lam), [n, nom] = lam.dataset.ley.split(' / ');
  const ley = document.createElement('p'); ley.className = 'leyenda';
  ley.innerHTML = '<span></span><span></span>'; ley.children[0].textContent = `${n} / ${nom}`;
  lam.prepend(ley);
  const m = document.createElement('div'); m.className = 'mando';
  ($('.marco', lam) || esc).after(m);
  const c = mando(m, nom), notas = $$('.notas li[data-t]', lam);
  const st = { lam, esc, t: 0, corre: false, parar: null, o };
  let visto = false, dentro = false, antes = 0, raf = 0, est = false;

  st.pintar = () => {
    o.dibujar(st.t, est);
    if (o.retirar !== false) {
      const s = est ? 0 : p(st.t, o.dur - .6, .6, 'salida');
      esc.style.clipPath = s > 0 ? `inset(0 0 0 ${s * 100}%)` : '';
    }
    let on = -1; notas.forEach((l, i) => { if (st.t >= +l.dataset.t) on = i; });
    notas.forEach((l, i) => l.classList.toggle('on', est || i === on));
    c.rango.value = st.t / o.dur * 1000;
    c.hora.textContent = `${coma(st.t)} / ${coma(o.dur)} s`;
  };
  const boton = () => { c.play.innerHTML = st.corre ? ICO.pausa : ICO.play; c.play.setAttribute('aria-label', (st.corre ? 'Pausar: ' : 'Reproducir: ') + nom); };
  const paso = ahora => {
    raf = 0; if (!st.corre || !dentro) return;
    st.t += Math.min(.05, (ahora - antes) / 1000); antes = ahora;
    if (st.parar !== null && st.t >= st.parar) { st.t = st.parar; st.corre = false; }
    else if (st.t >= o.dur) { if (o.repetir === false || quieto) { if (o.repetir === false) st.t = o.dur; else { st.t = o.fin; est = true; } st.corre = false; } else st.t = 0; }
    st.pintar(); boton(); seguir();
  };
  const seguir = () => { if (st.corre && dentro && !raf) { antes = performance.now(); raf = requestAnimationFrame(paso); } };
  st.play = () => { est = false; if (st.t >= o.dur) st.t = 0; st.corre = true; boton(); seguir(); };
  st.pausa = () => { st.corre = false; boton(); };
  st.ir = t => { est = false; st.t = t; st.pintar(); };
  st.estatico = () => { est = true; st.t = o.fin; st.corre = false; st.pintar(); boton(); };
  c.play.onclick = () => { if (st.corre) return st.pausa(); st.parar = null; if (est) st.t = 0; st.play(); };
  c.otra.onclick = () => { st.parar = null; st.ir(0); st.play(); };
  c.rango.oninput = () => { st.pausa(); st.parar = null; st.ir(c.rango.value / 1000 * o.dur); };

  const ro = new ResizeObserver(() => {
    const w = esc.clientWidth; if (!w || w === st.w) return; st.w = w;
    o.armar && o.armar(w, esc);
    ley.children[1].textContent = lam.dataset.dim || `${w} × ${esc.clientHeight}`;
    st.pintar();
  });
  quieto ? (est = true, st.t = o.fin) : 0;
  ro.observe(esc); boton();
  new IntersectionObserver(([e]) => {
    dentro = e.isIntersecting;
    if (dentro && !visto && !quieto) { visto = true; if (o.primero) st.parar = o.primero; st.play(); }
    seguir();
  }, { threshold: .15 }).observe(esc);
  return st;
}
