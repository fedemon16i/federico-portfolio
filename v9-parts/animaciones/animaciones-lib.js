/*
 * animaciones-lib.js
 * Seis movimientos para explicar cosas. Reglas y tiempos: motion.md
 *
 * Usa GSAP 3.13.0 (cdnjs). Si GSAP no carga, todo queda dibujado en su estado final.
 *
 * Estructura que espera:
 *   <div class="an-escena">            el cuadro
 *     <div class="an-camara">...</div> el contenido (es lo que se acerca)
 *   </div>
 *
 * Idea base: cada pieza nace en su estado final. GSAP solo la esconde y la vuelve a traer.
 * Cada módulo devuelve una línea de tiempo con .salida(), que la retira antes de repetir.
 */
(function (raiz) {
  'use strict';

  /* ---------- Tokens ---------- */

  const COLOR = { fondo: '#F4F2ED', tinta: '#171A1C', petroleo: '#17313F', gris: '#A6A7A2', verde: '#257F6A' };
  const LINEA = { fina: 0.75, media: 1, enfasis: 2 };
  const MODULO = 12;

  const CURVAS = {
    llegada: [0.16, 1, 0.3, 1],
    trazo: [0.65, 0, 0.35, 1],
    recorrido: [0.45, 0, 0.15, 1],
    dato: [0, 0, 1, 1],
    salida: [0.7, 0, 0.84, 0]
  };

  /* dur y espera en segundos. Misma tabla que motion.md. */
  const TIEMPOS = {
    zoom:       { dur: 1.2, curva: 'recorrido', espera: 0.4 },
    zoomVuelta: { dur: 1.2, curva: 'recorrido', espera: 1.8 },
    ancla:      { dur: 0.2, curva: 'llegada',   espera: 0 },
    guia:       { dur: 0.6, curva: 'trazo',     espera: 0.1 },
    texto:      { dur: 0.8, curva: 'llegada',   espera: 0 },
    trazo:      { dur: [0.5, 1.8], curva: 'trazo', espera: 0, escalon: 0.12, velocidad: 450 },
    dato:       { dur: [0.8, 3.2], curva: 'dato',  espera: 0.2, velocidad: 320 },
    posible:    { dur: 0.6, curva: 'trazo',     espera: 0, escalon: 0.03 },
    activa:     { dur: 0.5, curva: 'trazo',     espera: 0, escalon: 0.12 },
    nodo:       { dur: 0.2, curva: 'llegada',   espera: 0 },
    validado:   { dur: 0.4, curva: 'trazo',     espera: 0.2 },
    paso:       { dur: 0.8, curva: 'recorrido', espera: 0 },
    pasoLectura:{ dur: 3.2, curva: 'dato',      espera: 0 },
    final:      { dur: 2.4, curva: 'dato',      espera: 0 },
    salida:     { dur: 0.4, curva: 'salida',    espera: 0 },
    vuelta:     { dur: 0.4, curva: 'dato',      espera: 0 }
  };

  /* cubic-bezier como función, sin plugins */
  function bezier([x1, y1, x2, y2]) {
    const eje = (a, b, t) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let a = 0, b = 1, t = x;
      for (let i = 0; i < 22; i++) {
        if (eje(x1, x2, t) < x) a = t; else b = t;
        t = (a + b) / 2;
      }
      return eje(y1, y2, t);
    };
  }
  const EASE = Object.fromEntries(Object.entries(CURVAS).map(([k, v]) => [k, bezier(v)]));

  /* ---------- Utilidades ---------- */

  const NS = 'http://www.w3.org/2000/svg';
  const G = () => raiz.gsap;
  const consulta = raiz.matchMedia('(prefers-reduced-motion: reduce)');
  const quieto = () => !G() || consulta.matches;
  const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
  const nitido = v => Math.round(v) + 0.5;
  const t = (nombre, extra) => Object.assign({ duration: TIEMPOS[nombre].dur, ease: EASE[TIEMPOS[nombre].curva] }, extra);

  function svg(tag, attrs, padre) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (padre) padre.appendChild(el);
    return el;
  }

  function escenaDe(el) {
    const e = el.closest('.an-escena');
    if (!e) throw new Error('El elemento tiene que estar dentro de .an-escena');
    return e;
  }
  const camaraDe = e => e.querySelector('.an-camara');

  /* Capa de anotaciones: arriba de la cámara, en píxeles reales. No se escala con el zoom. */
  function capaDe(e) {
    let c = e.querySelector(':scope > .an-capa');
    if (!c) {
      c = document.createElement('div');
      c.className = 'an-capa';
      svg('svg', { 'aria-hidden': 'true' }, c);
      e.appendChild(c);
    }
    return c;
  }
  const lienzoDe = e => capaDe(e).firstChild;

  /* Caja de un elemento en coordenadas de la escena, con la cámara en reposo.
     Con una vista, devuelve dónde queda ese elemento durante el zoom. */
  function caja(el, vista) {
    const e = escenaDe(el), R = e.getBoundingClientRect(), r = el.getBoundingClientRect();
    const k = R.width / e.offsetWidth || 1;
    let x = (r.left - R.left) / k - e.clientLeft, y = (r.top - R.top) / k - e.clientTop;
    let w = r.width / k, h = r.height / k;
    const cam = camaraDe(e);
    if (cam && cam.contains(el)) {
      const m = new DOMMatrix(getComputedStyle(cam).transform);
      x = (x - m.e) / m.a; y = (y - m.f) / m.a; w /= m.a; h /= m.a;
    }
    if (vista) { x = x * vista.scale + vista.x; y = y * vista.scale + vista.y; w *= vista.scale; h *= vista.scale; }
    return { x, y, w, h };
  }

  /* Retícula: 12 columnas, o 4 en ancho de teléfono */
  function reticula(e) {
    const W = e.clientWidth, H = e.clientHeight, chica = W < 600;
    const cols = chica ? 4 : 12, margen = chica ? 24 : 48, medianil = chica ? 12 : 24;
    const col = (W - margen * 2 - medianil * (cols - 1)) / cols;
    return {
      W, H, cols, margen, medianil, chica,
      x: n => margen + (n - 1) * (col + medianil),
      ancho: n => n * col + (n - 1) * medianil,
      y: f => Math.round(f * H / MODULO) * MODULO
    };
  }

  /* Prepara un trazo para poder dibujarlo. Devuelve su largo con un píxel de margen. */
  function medir(p) {
    let L = p.getTotalLength();
    if (getComputedStyle(p).vectorEffect === 'non-scaling-stroke') {
      const m = p.getCTM(); // con ese efecto, los guiones se miden en píxeles de pantalla
      L *= Math.hypot(m.a, m.b);
    }
    L = Math.ceil(L) + 1;
    p.style.strokeDasharray = L + ' ' + (L + 2);
    p.style.strokeDashoffset = 0;
    return L;
  }
  const dibujar = (tl, p, L, vars, pos) => tl.fromTo(p, { strokeDashoffset: L + 1 }, Object.assign({ strokeDashoffset: 0 }, vars), pos);
  const retirar = (tl, p, L, pos) => tl.to(p, t('salida', { strokeDashoffset: -(L + 1) }), pos);
  const abrir = (tl, el, vars, pos) => tl.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, Object.assign({ clipPath: 'inset(0% 0% 0% 0%)' }, vars), pos);
  const cerrar = (tl, el, pos) => tl.to(el, t('salida', { clipPath: 'inset(0% 0% 0% 100%)' }), pos);
  const crecer = (tl, el, vars, pos) => tl.fromTo(el, { scale: 0, transformOrigin: '50% 50%' }, Object.assign({ scale: 1 }, vars), pos);
  const achicar = (tl, el, pos) => tl.to(el, t('salida', { scale: 0 }), pos);

  const cuadrado = (x, y, lado, attrs, padre) =>
    svg('rect', Object.assign({ x: x - lado / 2, y: y - lado / 2, width: lado, height: lado }, attrs), padre);

  /* ---------- 1. zoomTo ---------- */

  function vistaDe(el, o) {
    const e = escenaDe(el), W = e.clientWidth, H = e.clientHeight, b = caja(el);
    const scale = limitar(Math.min(W * 0.62 / b.w, H * 0.5 / b.h), 1, o.max || 2.6);
    // la vista nunca muestra nada fuera del cuadro
    return {
      scale,
      x: limitar(W / 2 - scale * (b.x + b.w / 2), W - scale * W, 0),
      y: limitar(H / 2 - scale * (b.y + b.h / 2), H - scale * H, 0)
    };
  }

  /* La pantalla se acerca a un elemento real y vuelve al cuadro completo.
     o.max      acercamiento máximo (2.6)
     o.durante  función (vista) que devuelve otra animación, para el momento de cerca.
     Con movimiento reducido no hay acercamiento: recibe null y se dibuja sobre el cuadro completo. */
  function zoomTo(el, o = {}) {
    if (quieto()) return o.durante ? o.durante(null) : (G() ? G().timeline() : null);
    const cam = camaraDe(escenaDe(el)), vista = vistaDe(el, o), tl = G().timeline();
    tl.to(cam, t('zoom', Object.assign({}, vista)), TIEMPOS.zoom.espera);
    const sub = o.durante && o.durante(vista);
    if (sub) tl.add(sub, '>');
    if (sub && sub.salida) tl.add(sub.salida(), '>' + TIEMPOS.zoomVuelta.espera);
    tl.to(cam, t('zoomVuelta', { x: 0, y: 0, scale: 1 }), sub ? '>' : '>' + TIEMPOS.zoomVuelta.espera);
    return tl;
  }

  /* ---------- 2. callout ---------- */

  /* Una línea fina va del elemento a un texto apoyado en la retícula, con número.
     o.col, o.ancho  columna donde empieza y cuántas ocupa (12, o 4 en teléfono)
     o.y             altura del texto, de 0 a 1
     o.n             número. Sin él, sigue la cuenta de la escena
     o.vista         la vista de un zoom, si la nota se muestra de cerca
     o.aire          distancia en px entre el elemento y la línea (0). Para textos, 8 o más
     o.franja        el texto ocupa todo el pie del cuadro y tapa lo de atrás. Útil en teléfono */
  function callout(el, texto, o = {}) {
    const e = escenaDe(el), capa = capaDe(e), g = reticula(e), b = caja(el, o.vista), aire = o.aire || 0;
    const nota = document.createElement('div');
    nota.className = 'an-nota';
    const num = document.createElement('span'), txt = document.createElement('span');
    num.className = 'an-num';
    num.textContent = String(o.n || capa.querySelectorAll('.an-nota').length + 1).padStart(2, '0');
    txt.textContent = texto;
    nota.append(num, txt);
    const col = o.col || (g.chica ? 1 : 10), x = o.franja ? 0 : g.x(col), y = g.y(o.y == null ? 0.2 : o.y);
    const w = o.franja ? g.W : g.ancho(o.ancho || (g.chica ? 4 : 3));
    nota.style.cssText = `left:${x}px;top:${y}px;width:${w}px`;
    if (o.franja) { nota.classList.add('an-franja'); nota.style.top = y + 1 + 'px'; nota.style.padding = `16px ${g.margen}px`; }
    capa.appendChild(nota);
    const h = nota.offsetHeight;

    // La línea termina subrayando el texto (de costado) o encabezándolo (cuando está abajo)
    let ax, ay, d;
    if (x >= b.x + b.w || x + w <= b.x) {
      const der = x >= b.x + b.w, ly = nitido(y + h + 8);
      const cerca = der ? x : x + w, lejos = der ? x + w : x;
      const orilla = Math.min(6, b.h / 2);
      ax = nitido(der ? b.x + b.w + aire : b.x - aire);
      ay = nitido(limitar(ly, b.y + orilla, b.y + b.h - orilla));
      d = Math.abs(ay - ly) < 2 ? `M${ax} ${ay}H${lejos}` : `M${ax} ${ay}H${nitido((ax + cerca) / 2)}V${ly}H${lejos}`;
    } else {
      const abajo = y > b.y + b.h / 2, ly = nitido(o.franja ? y : abajo ? y - 8 : y + h + 8);
      const orilla = Math.min(6, b.w / 2);
      ax = nitido(limitar(o.franja ? g.margen : x, b.x + orilla, b.x + b.w - orilla));
      ay = nitido(abajo ? b.y + b.h + aire : b.y - aire);
      d = `M${ax} ${ay}V${ly}` + (o.franja ? `M0 ${ly}` : '') + `H${x + w}`;
    }
    const lienzo = lienzoDe(e);
    const linea = svg('path', { d, fill: 'none', stroke: COLOR.petroleo, 'stroke-width': LINEA.media }, lienzo);
    const ancla = cuadrado(ax, ay, 7, { fill: COLOR.petroleo }, lienzo);
    const L = medir(linea);
    if (!G()) return null;

    const tl = G().timeline();
    crecer(tl, ancla, t('ancla'), 0);
    dibujar(tl, linea, L, t('guia'), TIEMPOS.guia.espera);
    abrir(tl, nota, t('texto'), '-=0.2');
    tl.salida = () => {
      const s = G().timeline();
      cerrar(s, nota, 0); retirar(s, linea, L, 0); achicar(s, ancla, 0);
      return s;
    };
    return tl;
  }

  /* ---------- 3. lineDraw ---------- */

  /* Dibuja una línea, una lista de líneas o todas las que haya dentro de un grupo.
     o.dur, o.escalon  para cambiar el tiempo y la separación entre piezas.
     No sirve para líneas punteadas: usa el guion para dibujar. */
  function lineDraw(path, o = {}) {
    let piezas = path instanceof Element ? [path] : Array.from(path);
    piezas = piezas.flatMap(p => p instanceof SVGGeometryElement ? [p] : Array.from(p.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse')));
    const trazos = piezas.filter(p => getComputedStyle(p).stroke !== 'none');
    const rellenos = piezas.filter(p => !trazos.includes(p));
    const largos = trazos.map(medir);
    if (!G()) return null;

    const T = TIEMPOS.trazo, paso = o.escalon == null ? T.escalon : o.escalon, tl = G().timeline();
    trazos.forEach((p, i) => dibujar(tl, p, largos[i],
      { duration: o.dur || limitar(largos[i] / T.velocidad, T.dur[0], T.dur[1]), ease: EASE.trazo }, i * paso));
    rellenos.forEach(p => tl.fromTo(p, { visibility: 'hidden' }, { visibility: 'visible', duration: 0.01 }, '>'));
    tl.salida = () => {
      const s = G().timeline();
      trazos.forEach((p, i) => retirar(s, p, largos[i], 0));
      if (rellenos.length) s.set(rellenos, { visibility: 'hidden' }, 0);
      return s;
    };
    return tl;
  }

  /* ---------- 4. thread ---------- */

  /* Camino en ángulo recto entre dos elementos. Si se enfrentan, va derecho. */
  function ruta(a, b) {
    const e = escenaDe(a), A = caja(a), B = caja(b);
    const comun = (p, l, q, m) => { // centro del tramo que comparten, o null
      const i = Math.max(p, q), f = Math.min(p + l, q + m);
      return f - i > MODULO ? nitido((i + f) / 2) : null;
    };
    const der = B.x >= A.x + A.w, izq = B.x + B.w <= A.x;
    let d;
    if (der || izq) {
      const x0 = nitido(der ? A.x + A.w : A.x), x1 = nitido(der ? B.x : B.x + B.w), y = comun(A.y, A.h, B.y, B.h);
      d = y ? `M${x0} ${y}H${x1}` : `M${x0} ${nitido(A.y + A.h / 2)}H${nitido((x0 + x1) / 2)}V${nitido(B.y + B.h / 2)}H${x1}`;
    } else {
      const baja = B.y >= A.y + A.h;
      const y0 = nitido(baja ? A.y + A.h : A.y), y1 = nitido(baja ? B.y : B.y + B.h), x = comun(A.x, A.w, B.x, B.w);
      d = x ? `M${x} ${y0}V${y1}` : `M${nitido(A.x + A.w / 2)} ${y0}V${nitido((y0 + y1) / 2)}H${nitido(B.x + B.w / 2)}V${y1}`;
    }
    return svg('path', { d, fill: 'none' }, lienzoDe(e));
  }

  /* Un módulo del QR viaja por una línea y deja el trazo hecho.
     path       un <path> de la capa, o el elemento de destino (el camino se calcula solo)
     o.modulos  módulos por lado del QR (21). El cuadrado que viaja mide lo mismo que uno de ellos. */
  function thread(qrEl, path, o = {}) {
    const p = path instanceof SVGPathElement ? path : ruta(qrEl, path);
    const g = p.parentNode, d = p.getAttribute('d'), L = p.getTotalLength();
    const lado = limitar(Math.round(caja(qrEl).w / (o.modulos || 21)), 6, 14);
    p.setAttribute('stroke', COLOR.gris);
    p.setAttribute('stroke-width', LINEA.fina);
    const Lb = medir(p);
    const huella = svg('path', { d, fill: 'none', stroke: COLOR.petroleo, 'stroke-width': LINEA.enfasis }, g);
    const Lh = medir(huella);
    const ini = p.getPointAtLength(0), fin = p.getPointAtLength(L);
    const puerto = { fill: COLOR.fondo, stroke: COLOR.petroleo, 'stroke-width': LINEA.media };
    const puertos = [ini, fin].map(q => cuadrado(q.x, q.y, lado, puerto, g));
    const modulo = cuadrado(fin.x, fin.y, lado, { fill: COLOR.petroleo }, g);
    if (!G()) return null;

    // Propiedad con setter: funciona también al saltar en el tiempo, sin callbacks
    const viaje = {
      v: 1,
      get p() { return this.v; },
      set p(v) {
        this.v = v;
        const q = p.getPointAtLength(L * v);
        modulo.setAttribute('x', q.x - lado / 2);
        modulo.setAttribute('y', q.y - lado / 2);
      }
    };
    const T = TIEMPOS.dato, dur = o.dur || limitar(L / T.velocidad, T.dur[0], T.dur[1]);
    const tl = G().timeline();
    dibujar(tl, p, Lb, t('posible'), 0);
    crecer(tl, puertos, t('nodo', { stagger: TIEMPOS.posible.dur - TIEMPOS.nodo.dur }), 0);
    crecer(tl, modulo, t('nodo'), '>');
    tl.addLabel('viaje', '>' + T.espera);
    tl.fromTo(viaje, { p: 0 }, { p: 1, duration: dur, ease: EASE.dato }, 'viaje');
    dibujar(tl, huella, Lh, { duration: dur, ease: EASE.dato }, 'viaje');
    tl.salida = () => {
      const s = G().timeline();
      retirar(s, huella, Lh, 0); retirar(s, p, Lb, 0); achicar(s, [modulo, ...puertos], 0);
      return s;
    };
    return tl;
  }

  /* ---------- 5. nodeNetwork ---------- */

  /* Nodos y conexiones: primero lo posible en gris, después lo activo en petróleo, y un solo nodo verde.
     Punto: { id, x, y, texto, a: [ids activos], posible: [ids sin usar], validado: true }
     x e y van de 0 a 1 dentro de los márgenes. o.escena es obligatorio. */
  function nodeNetwork(puntos, o = {}) {
    if (!o.escena) throw new Error('nodeNetwork necesita { escena }');
    const validados = puntos.filter(p => p.validado);
    if (validados.length > 1) throw new Error('Solo puede haber un nodo validado');
    const g = reticula(o.escena), lienzo = lienzoDe(o.escena), porId = {};
    const alto = g.chica ? 60 : 72;
    puntos.forEach(p => {
      porId[p.id] = Object.assign({ nivel: 0, activo: false }, p, {
        X: nitido(g.margen + p.x * (g.W - g.margen * 2)), Y: nitido(alto + p.y * (g.H - alto * 2))
      });
    });
    const nodos = Object.values(porId);
    const pares = clave => nodos.flatMap(n => (n[clave] || []).map(id => {
      if (!porId[id]) throw new Error('No existe el nodo ' + id);
      return [n, porId[id]];
    }));
    const activas = pares('a'), todas = activas.concat(pares('posible'));
    activas.forEach(([m, n]) => { m.activo = n.activo = true; });
    // nivel: el camino activo más largo hasta el nodo. El tope evita un ciclo infinito.
    for (let i = 0, cambia = true; cambia && i < nodos.length; i++) {
      cambia = false;
      activas.forEach(([m, n]) => { if (n.nivel < m.nivel + 1) { n.nivel = m.nivel + 1; cambia = true; } });
    }

    const linea = ([m, n], color, ancho) => {
      const p = svg('path', { d: `M${m.X} ${m.Y}L${n.X} ${n.Y}`, fill: 'none', stroke: color, 'stroke-width': ancho }, lienzo);
      return { p, L: medir(p), nivel: m.nivel };
    };
    const grises = todas.map(par => linea(par, COLOR.gris, LINEA.fina));
    const llenas = activas.map(par => linea(par, COLOR.petroleo, LINEA.media));
    const bases = nodos.map(n => cuadrado(n.X, n.Y, 9, { fill: COLOR.fondo, stroke: COLOR.gris, 'stroke-width': LINEA.media }, lienzo));
    const marcas = nodos.filter(n => n.activo && !n.validado).map(n => ({ n, r: cuadrado(n.X, n.Y, 11, { fill: COLOR.petroleo }, lienzo) }));
    const textos = nodos.filter(n => n.texto).map(n => {
      const fin = n.x > 0.8;
      const el = svg('text', { x: n.X + (fin ? 12 : -5), y: n.validado ? n.Y + 36 : n.Y - 14, 'text-anchor': fin ? 'end' : 'start', fill: COLOR.tinta, class: 'an-texto' }, lienzo);
      el.textContent = n.texto;
      return { n, el };
    });
    const V = nodos.find(n => n.validado);
    let verde, check, Lc;
    if (V) {
      verde = cuadrado(V.X, V.Y, 24, { fill: COLOR.verde }, lienzo);
      check = svg('path', { d: `M${V.X - 6} ${V.Y}l4.5 4.5l8 -9`, fill: 'none', stroke: COLOR.fondo, 'stroke-width': LINEA.enfasis }, lienzo);
      Lc = medir(check);
    }
    // La capa está oculta para lectores: la red se cuenta en una frase
    const frase = document.createElement('p');
    frase.className = 'an-lector';
    frase.textContent = o.descripcion || nodos.filter(n => n.texto).map(n => n.texto).join(', ');
    capaDe(o.escena).appendChild(frase);
    if (!G()) return null;

    const tl = G().timeline(), A = TIEMPOS.activa;
    const deNivel = (lista, k) => lista.filter(i => (i.n ? i.n.nivel : i.nivel) === k);
    crecer(tl, bases, t('nodo', { stagger: 0.04 }), 0);
    grises.forEach((c, i) => dibujar(tl, c.p, c.L, t('posible'), 0.2 + i * TIEMPOS.posible.escalon));
    const ultimo = Math.max(...nodos.map(n => n.nivel));
    for (let k = 0; k <= ultimo; k++) {
      tl.addLabel('n' + k, '>');
      deNivel(marcas, k).forEach((m, i) => crecer(tl, m.r, t('nodo'), 'n' + k + '+=' + i * A.escalon));
      deNivel(textos, k).filter(x => !x.n.validado).forEach((x, i) => abrir(tl, x.el, t('texto'), 'n' + k + '+=' + i * A.escalon));
      deNivel(llenas, k).forEach((c, i) => dibujar(tl, c.p, c.L, t('activa'), 'n' + k + '+=' + (0.2 + i * A.escalon / 2)));
    }
    if (V) {
      crecer(tl, verde, t('nodo'), '>' + TIEMPOS.validado.espera);
      dibujar(tl, check, Lc, t('validado'), '>');
      textos.filter(x => x.n.validado).forEach(x => abrir(tl, x.el, t('texto'), '<'));
    }
    tl.salida = () => {
      const s = G().timeline();
      grises.concat(llenas).forEach(c => retirar(s, c.p, c.L, 0));
      achicar(s, bases.concat(marcas.map(m => m.r), verde || []), 0);
      if (check) retirar(s, check, Lc, 0);
      textos.forEach(x => cerrar(s, x.el, 0));
      return s;
    };
    return tl;
  }

  /* ---------- 6. stepSwitch ---------- */

  /* Pasos numerados. Un clic en el elemento marcado (o en Siguiente) lleva al próximo. Nadie escribe nada.
     Paso: { el, titulo, texto, zoom: 1.5, foco }
     foco     la parte de el que se acerca y se marca. Sin él, es todo el elemento
     o.lista  elemento donde se arma la lista. Va fuera de la escena, así el zoom no la tapa
     Devuelve la recorrida automática, con .ir(i) y .siguiente() */
  function stepSwitch(pasos, o = {}) {
    if (!o.lista) throw new Error('stepSwitch necesita { lista }');
    const e = escenaDe(pasos[0].el), cam = camaraDe(e), lienzo = lienzoDe(e), lista = o.lista;
    if (e._anClics) e._anClics.abort();
    const { signal } = (e._anClics = new AbortController());
    const marco = svg('rect', { fill: 'none', stroke: COLOR.petroleo, 'stroke-width': LINEA.enfasis }, lienzo);
    const esquina = svg('rect', { width: MODULO, height: MODULO, fill: COLOR.petroleo }, lienzo);

    lista.replaceChildren();
    lista.classList.add('an-pasos');
    const ol = document.createElement('ol'), detalle = document.createElement('p'), sig = document.createElement('button');
    detalle.setAttribute('aria-live', 'polite');
    sig.type = 'button';
    sig.className = 'an-siguiente';
    const botones = pasos.map((p, i) => {
      const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('span');
      b.type = 'button';
      n.className = 'an-num';
      n.textContent = String(i + 1).padStart(2, '0');
      b.append(n, p.titulo);
      li.appendChild(b);
      ol.appendChild(li);
      b.addEventListener('click', () => usuario(i), { signal });
      return b;
    });
    lista.append(ol, detalle, sig);

    let actual = 0;
    function ir(i, seco) {
      actual = (i + pasos.length) % pasos.length;
      lista.dataset.paso = actual;
      const p = pasos[actual], foco = p.foco || p.el, sinMovimiento = quieto() || seco;
      const vista = p.zoom && !consulta.matches ? vistaDe(foco, { max: p.zoom }) : { x: 0, y: 0, scale: 1 };
      const b = caja(foco, vista), aire = p.foco ? MODULO : MODULO / 2;
      const m = { x: b.x - aire, y: b.y - aire, width: b.w + aire * 2, height: b.h + aire * 2 };
      const q = { x: m.x - 1, y: m.y - 1 };
      botones.forEach((x, k) => k === actual ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'));
      detalle.textContent = p.texto;
      sig.textContent = actual === pasos.length - 1 ? 'Volver al paso 1' : 'Siguiente';
      if (sinMovimiento) {
        if (G()) G().killTweensOf([cam, marco, esquina, detalle]);
        for (const k in m) marco.setAttribute(k, m[k]);
        for (const k in q) esquina.setAttribute(k, q[k]);
        if (G()) { G().set(cam, vista); G().set(detalle, { clearProps: 'clipPath' }); }
        else cam.style.transform = `translate(${vista.x}px,${vista.y}px) scale(${vista.scale})`;
        return;
      }
      const v = extra => t('paso', Object.assign({ overwrite: true }, extra));
      G().to(cam, v(vista));
      G().to(marco, v({ attr: m }));
      G().to(esquina, v({ attr: q }));
      G().fromTo(detalle, { clipPath: 'inset(0% 100% 0% 0%)' }, t('texto', { clipPath: 'inset(0% 0% 0% 0%)', overwrite: true }));
    }
    const siguiente = () => ir(actual + 1);
    function usuario(i) {
      e.dispatchEvent(new CustomEvent('an:usuario', { bubbles: true })); // la recorrida automática se detiene
      ir(i);
    }
    sig.addEventListener('click', () => usuario(actual + 1), { signal });
    pasos.forEach((p, i) => p.el.addEventListener('click', () => usuario(i === actual ? actual + 1 : i), { signal }));
    ir(+lista.dataset.paso || 0, true);

    if (!G()) return { ir, siguiente };
    const tl = G().timeline();
    pasos.forEach((p, i) => tl.call(ir, [i], 0.01 + i * TIEMPOS.pasoLectura.dur));
    tl.to({}, { duration: TIEMPOS.pasoLectura.dur }, (pasos.length - 1) * TIEMPOS.pasoLectura.dur);
    tl.esRecorrida = true; // no tiene salida: el último paso vuelve al primero
    return Object.assign(tl, { ir, siguiente });
  }

  /* ---------- Reproductor ---------- */

  /* Arma, repite y controla una o varias escenas.
     armar(escena)  devuelve una animación o una lista. Cada una puede ser [animación, posición].
     o.controles    elemento donde van Pausar y Repetir
     o.auto         false para que espere el primer clic */
  function reproductor(escenas, armar, o = {}) {
    escenas = escenas instanceof Element ? [escenas] : Array.from(escenas);
    let maestros = [], pausado = o.auto === false || consulta.matches, visible = !raiz.IntersectionObserver;
    let bJugar;
    const nombre = o.nombre ? ' ' + o.nombre : '';

    function pintar() {
      const corre = !pausado && visible;
      maestros.forEach(m => corre ? m.play() : m.pause());
      if (bJugar) {
        bJugar.textContent = pausado ? 'Reproducir' : 'Pausar';
        bJugar.setAttribute('aria-label', bJugar.textContent + nombre);
      }
    }

    function construir() {
      const tiempos = maestros.map(m => m.time()), eran = maestros.length;
      maestros.forEach(m => m.revert());
      maestros = [];
      const reducido = consulta.matches;
      escenas.filter(e => e.offsetWidth).forEach((e, i) => {
        const capa = e.querySelector(':scope > .an-capa');
        if (capa) capa.remove();
        if (G()) { G().killTweensOf(camaraDe(e)); G().set(camaraDe(e), { clearProps: 'transform' }); }
        let partes = armar(e);
        if (!G()) return;
        partes = (Array.isArray(partes) ? partes : [partes]).map(p => Array.isArray(p) ? p : [p, '>']).filter(p => p[0]);
        const m = G().timeline({
          paused: true, repeat: reducido ? 0 : -1, repeatDelay: TIEMPOS.vuelta.dur,
          onComplete: () => { if (maestros.every(x => x.progress() === 1)) { pausado = true; pintar(); } }
        });
        partes.forEach(([tl, pos]) => m.add(tl, pos));
        m.addLabel('final', '>');
        if (!reducido && !partes.some(p => p[0].esRecorrida)) {
          m.to({}, { duration: TIEMPOS.final.dur });
          m.addLabel('sale', '>');
          partes.forEach(([tl]) => { if (tl.salida) m.add(tl.salida(), 'sale'); });
        }
        if (reducido) m.seek('final');
        else if (eran) m.time(tiempos[i] || 0);
        maestros.push(m);
      });
      pintar();
    }

    const api = {
      reproducir() { pausado = false; maestros.forEach(m => { if (m.progress() === 1) m.restart(); }); pintar(); },
      pausar() { pausado = true; pintar(); },
      repetir() { pausado = false; maestros.forEach(m => m.restart()); pintar(); },
      irAlFinal() { pausado = true; maestros.forEach(m => m.seek('final')); pintar(); },
      get pausado() { return pausado; },
      get maestros() { return maestros; }
    };

    if (o.controles && G()) {
      o.controles.classList.add('an-controles');
      const boton = (txt, fn) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = txt;
        b.addEventListener('click', fn);
        o.controles.appendChild(b);
        return b;
      };
      bJugar = boton('Pausar', () => pausado ? api.reproducir() : api.pausar());
      boton('Repetir', api.repetir).setAttribute('aria-label', 'Repetir' + nombre);
    }

    construir();
    escenas.forEach(e => e.addEventListener('an:usuario', api.pausar));
    consulta.addEventListener('change', () => { pausado = consulta.matches || o.auto === false; construir(); });
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(construir);

    // Si cambia el ancho, se vuelve a medir y sigue por donde iba
    let anchos = escenas.map(e => e.offsetWidth).join(), espera;
    new ResizeObserver(() => {
      const ahora = escenas.map(e => e.offsetWidth).join();
      if (ahora === anchos) return;
      anchos = ahora;
      clearTimeout(espera);
      espera = setTimeout(construir, 150);
    }).observe(document.documentElement);

    // Fuera de la vista no gasta
    if (raiz.IntersectionObserver) {
      const vistas = new Set();
      const io = new IntersectionObserver(es => {
        es.forEach(x => x.isIntersecting ? vistas.add(x.target) : vistas.delete(x.target));
        visible = vistas.size > 0;
        pintar();
      });
      escenas.forEach(e => io.observe(e));
    }
    return api;
  }

  /* ---------- Estilos mínimos. La tipografía se hereda de la página. ---------- */

  const css = document.createElement('style');
  css.textContent = `
.an-escena{position:relative;overflow:hidden;background:${COLOR.fondo};color:${COLOR.tinta}}
.an-camara{position:absolute;inset:0;transform-origin:0 0}
.an-capa{position:absolute;inset:0;pointer-events:none}
.an-capa>svg{position:absolute;inset:0;width:100%;height:100%}
.an-nota{position:absolute;display:flex;gap:12px;font-size:14px;line-height:20px;font-weight:500}
.an-franja{bottom:0;background:${COLOR.fondo}}
.an-num{color:${COLOR.petroleo};font-variant-numeric:tabular-nums;flex:none}
.an-texto{font-size:14px;font-weight:500;paint-order:stroke;stroke:${COLOR.fondo};stroke-width:4px}
.an-lector{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.an-pasos ol{list-style:none;margin:0;padding:0}
.an-pasos button,.an-controles button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:left}
.an-pasos li button{display:flex;gap:12px;width:100%;min-height:44px;align-items:center;font-size:16px;line-height:20px;font-weight:500;border-top:1px solid ${COLOR.gris}}
.an-pasos li button[aria-current]{border-top:2px solid ${COLOR.petroleo};padding-bottom:0;font-weight:600}
.an-pasos p{margin:0;font-size:14px;line-height:20px}
.an-pasos .an-siguiente,.an-controles button{min-height:44px;font-size:14px;line-height:20px;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.an-pasos .an-siguiente:hover,.an-controles button:hover{text-decoration-thickness:2px}
.an-pasos button:focus-visible,.an-controles button:focus-visible{outline:2px solid ${COLOR.petroleo};outline-offset:2px}
.an-controles{display:flex;gap:24px}`;
  document.head.prepend(css);

  raiz.Animaciones = { zoomTo, callout, lineDraw, thread, nodeNetwork, stepSwitch, reproductor, ruta, reticula, COLOR, LINEA, CURVAS, TIEMPOS, EASE };
})(window);
