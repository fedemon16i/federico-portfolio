/* 3.2 Una toma continua, dibujada. La cámara está alta y de frente: el piso sube hacia el fondo y las personas se ven enteras.
   Baja del plano de la tienda a una caja y vuelve. Todo sale de t: el último cuadro es igual al primero. */
{
  const DUR = 16, cv = $('#p-video canvas'), cx = cv.getContext('2d'), F = FIGURA; let W = 0, H = 0, R = 1, C = {};
  const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  /* mueble: rectángulo con cuatro estantes y productos apoyados */
  const mueble = (x, piso, w, h, niveles, rnd) => { const c = [], paso = (h - 10) / niveles; for (let n = 0; n < niveles; n++) { const base = piso - 8 - n * paso; let a = x + 5; for (;;) { const b = 9 + rnd() * 17, al = paso * (.35 + rnd() * .45); if (a + b > x + w - 4) break; if (rnd() > .12) c.push([a, base - al, b - 2, al, rnd()]); a += b; } } return { x, y: piso - h, w, h, paso, niveles, piso, c }; };
  const rnd = azar(77), fondo = Array.from({ length: 7 }, (_, i) => mueble(230 + i * 214, 390, 196, 188, 4, rnd)), frente = [mueble(375, 762, 110, 196, 4, rnd), mueble(1245, 762, 110, 196, 4, rnd)];

  /* caja: cinta, lector y productos */
  const LEC = 955, BASE = 609, CARGA = 832, falta = 3, PARA = 8.95, SIGUE = 10.9, V = 14 * 63 / (DUR - SIGUE + PARA), cinta = t => Math.min(t, PARA) + Math.max(0, t - SIGUE);
  const items = [[30, 26], [15, 30], [22, 28], [28, 30]], pasa = i => 5 + i * 1.15, carga = i => pasa(i) - (LEC - CARGA) / V, enCinta = (i, t) => LEC + (cinta(t) - pasa(i)) * V;
  const CLI = 778, SUELO = 716, BOLSA = [1058, 572];

  const linea = (x1, y1, x2, y2) => { cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); };
  const PZ = { cliente: { ropa: 'fondo', pantalon: 'tinta', abrigo: 0 }, cajera: { ropa: 'dato', pantalon: 'tinta', pelo: 'rodete', corta: 1, e: .97 }, alcanza: { ropa: 'fondo', pantalon: 'dato', pelo: 'melena', abrigo: 1, e: .95 }, carro: { ropa: 'dato', pantalon: 'tinta' }, agachado: { ropa: 'fondo', pantalon: 'tinta' }, otro: { ropa: 'dato', pantalon: 'tinta', pelo: 'melena', abrigo: 1, e: .96 }, cajero: { ropa: 'dato', pantalon: 'tinta', corta: 1 } };

  /* El cliente: llega, apoya cuatro productos, deja la canasta, toma la bolsa y se va */
  function cliente(t) {
    const S = 6 * F.PASO, v0 = S / 2.4, T0 = 11.9, S2 = 9 * F.PASO, v1 = S2 / (DUR - T0 - .3); let pos, k;
    if (t < T0) { const f = 2.75 - .7; pos = t < f ? v0 * t : t < 2.75 ? v0 * f + v0 * ((t - f) - (t - f) ** 2 / 1.4) : S; k = t < f ? 1 : Math.max(0, 1 - (t - f) / .7); }
    else { const u = t - T0; pos = S + (u < .6 ? v1 * u * u / 1.2 : v1 * (u - .3)); k = Math.min(1, u / .6); }
    const X = CLI - S + pos, P = F.andar(pos, k), can = [6, -84], pone = [CLI + 0 - X - 30, 624 - SUELO];
    let bolsa = null, canasta = null, item = null;
    if (t < T0) {
      const b = p(t, 7.2, .7, 'recorrido') * (1 - p(t, 8, .7, 'recorrido')), c = t < 7.9 ? 1 : 0;
      P.manos[0] = [mix(can[0], pone[0], b), mix(can[1], pone[1], b)]; if (c) canasta = P.manos[0];
      let m = t > 2.2 ? [12, -98] : null, w = 0;
      items.forEach(([, h], i) => { const a = carga(i), u = p(t, a - .5, .5, 'recorrido') * (1 - p(t, a + .06, .45, 'recorrido')); if (u > w) { w = u; const o = [CARGA - X, BASE - h * .6 - SUELO]; m = [mix(12, o[0], u), mix(-98, o[1], u) - 10 * Math.sin(Math.PI * u)]; if (t <= a) item = [i, X + m[0] + 4, SUELO + m[1] + h * .6]; } });
      if (m) { const u = t < 2.75 ? p(t, 2.2, .5) : 1 - p(t, 7.1, .6); P.manos[1] = P.manos[1].map((n, j) => mix(n, m[j], u)); }
      P.lean += .1 * w; P.cabeza = .06 + .16 * w * k0(t);
    } else {
      const g = X + 28, a = p(X, 975, 55, 'recorrido'), b = p(X, 1030, 60, 'recorrido');
      if (X < 1030) P.manos[0] = P.manos[0].map((n, j) => mix(n, [28, BOLSA[1] - SUELO][j], a)); else { P.manos[0] = [mix(28, 8, b), mix(BOLSA[1] - SUELO, -84, b)]; bolsa = [X + P.manos[0][0], SUELO + P.manos[0][1]]; }
    }
    return { X, P, bolsa, canasta: canasta && [X + canasta[0], SUELO + canasta[1]], item };
  }
  const k0 = t => t > 2 ? 1 : 0;

  function cajera(t) {
    let m = [978, 598], w = 0; items.forEach(([, h], i) => { if (t < pasa(i) - .7 || t > pasa(i) + .8) return; const u = p(t, pasa(i) - .6, .35) * (1 - p(t, pasa(i) + .3, .3)); if (u > w) { w = u; m = [mix(978, enCinta(i, t) + 3, u), mix(598, BASE - h * .62, u)]; } });
    const X = 996, e = PZ.cajera.e; return [X, 676, -1, F.quieta({ lean: .2 + .04 * w, cabeza: .16 + .12 * w, manos: [[(X - m[0]) / e, (m[1] - 676) / e], [16, -84]] })];
  }

  function dibujar(t) {
    if (!W) return;
    const acerca = p(t, 2.4, 2.4, 'recorrido') * (1 - p(t, 11.4, 2.600, 'recorrido')), an = W / H <= 1.2, lat = Math.sin(t / DUR * Math.PI * 2);
    /* cámara: un avance lento que nunca se detiene, y un acercamiento */
    const v0 = an ? 760 : 1500, vw = mix(v0, an ? 384 : 760, acerca) * (1 - .03 * lat), z = W / vw, px = 1 / z;
    const mx = mix(an ? 880 : 960, an ? 942 : 985, acerca) + (an ? 6 : 14) * lat, my = mix(an ? 490 : 482, an ? 574 : 603, acerca);
    cx.setTransform(R, 0, 0, R, 0, 0); cx.fillStyle = C.fondo; cx.fillRect(0, 0, W, H);
    cx.setTransform(R * z, 0, 0, R * z, R * (W / 2 - mx * z), R * (H / 2 - my * z));
    const fina = c => { cx.lineWidth = .75 * px; cx.strokeStyle = c; }, uno = c => { cx.lineWidth = px; cx.strokeStyle = c; }, caja = (x, y, w, h) => { cx.fillStyle = C.fondo; cx.fillRect(x, y, w, h); cx.strokeRect(x, y, w, h); };
    const gente = (X, Y, d, P, L, parte) => F.dibujar(cx, C, px, X, Y, d, P, L, parte);
    /* pared y piso */
    fina(C.linea); linea(0, 166, 1920, 166); for (let x = 0; x <= 1920; x += 60) linea(x, 390, x, 1000); for (let y = 390; y <= 1000; y += 45) linea(0, y, 1920, y);
    uno(C.tinta); linea(0, 390, 1920, 390);
    const pone = m => { uno(C.tinta); caja(m.x, m.y, m.w, m.h); fina(C.tinta); for (let n = 0; n < m.niveles; n++) linea(m.x, m.piso - 8 - n * m.paso, m.x + m.w, m.piso - 8 - n * m.paso); cx.beginPath(); for (const k of m.c) cx.rect(k[0], k[1], k[2], k[3]); cx.stroke(); cx.fillStyle = C.tinta; for (const k of m.c) if (k[4] > .9) cx.fillRect(k[0], k[1], k[2], k[3]); };
    fondo.forEach(pone); if (z > .6) { cx.font = '400 16px "IBM Plex Mono",monospace'; cx.fillStyle = C.tinta; fondo.forEach((m, i) => cx.fillText(i + 1, m.x, m.y - 10)); }

    /* la gente del fondo: una alcanza, uno empuja un carro, uno se agacha */
    const q = (1 - Math.cos(t / DUR * Math.PI * 4)) / 2, r = (1 - Math.cos(t / DUR * Math.PI * 6)) / 2;
    gente(590, 408, 1, F.quieta({ hy: -4 - 5 * q, lean: .02 + .05 * q, cabeza: .1 - .34 * q, pies: [[7, 6 * q, .42 * q], [-8, 4 * q, .3 * q]], manos: [[mix(16, 29, q), mix(-92, -180, q)], [4, -84]] }), PZ.alcanza);
    gente(1262, 408, -1, F.quieta({ bajo: 1, hx: -15, hy: 47, lean: .38, cabeza: -.1 - .1 * r, pies: [[10, 0, 0], [-8, 6, .6]], manos: [[mix(30, 38, r), mix(-56, -44, r)], [22, -46]] }), PZ.agachado);
    if (!an) { const X = 1800 - 1640 * t / DUR, Y = 424, P = F.andar(1640 * t / DUR); P.lean = .12; P.cabeza = .04; P.manos = [[37, -99], [35, -99]];
      const g = X - 42; gente(X, Y, -1, P, PZ.carro); uno(C.tinta); cx.fillStyle = C.fondo; cx.beginPath(); cx.moveTo(g + 6, Y - 99); cx.lineTo(g, Y - 88); cx.lineTo(g - 62, Y - 82); cx.lineTo(g - 54, Y - 44); cx.lineTo(g - 2, Y - 42); cx.closePath(); cx.fill(); cx.stroke();
      fina(C.tinta); for (let k = 1; k < 5; k++) linea(g - k * 12.4, Y - 88 + k * 1.2, g - 2 - k * 10.4, Y - 42 - k * .4); linea(g - .6, Y - 73, g - 59, Y - 69); linea(g - 1.3, Y - 58, g - 56.500, Y - 57);
      uno(C.tinta); cx.beginPath(); cx.moveTo(g - 2, Y - 42); cx.lineTo(g + 2, Y - 14); cx.lineTo(g - 54, Y - 14); cx.stroke(); for (const k of [g, g - 50]) { cx.beginPath(); cx.arc(k, Y - 6, 6, 0, 7); cx.fill(); cx.stroke(); } }

    /* mostradores: primero quien atiende, después el mueble */
    const mostrador = (x, w) => {
      uno(C.tinta); caja(x, 590, w, 30); caja(x, 620, w, 80); fina(C.tinta); cx.strokeRect(x + 12, 595, w - 127, 20);
      const d = (cinta(t) * V) % 14; for (let a = x + 12 + d; a < x + w - 115; a += 14) linea(a, 595, a, 615); linea(x, 688, x + w, 688); linea(x + w - 110, 620, x + w - 110, 688);
      uno(C.tinta); linea(x + w - 27, 600, x + w - 27, 566); caja(x + w - 49, 536, 44, 30); fina(C.tinta); for (let k = 0; k < 3; k++) linea(x + w - 43, 544 + k * 7, x + w - [15, 21, 27][k], 544 + k * 7);
    };
    gente(1624, 676, -1, F.quieta({ lean: .16, cabeza: .14, manos: [[mix(18, 32, r), mix(-86, -74, r)], [14, -84]] }), PZ.cajero); mostrador(1430, 330);
    gente(1624, 676, -1, F.quieta({ lean: .16, cabeza: .14, manos: [[mix(18, 32, r), mix(-86, -74, r)], [14, -84]] }), PZ.cajero, 'mano');
    gente(1404, SUELO, 1, F.quieta({ lean: .05, cabeza: .1, manos: [[mix(36, 46, q), -122], [10, -86]] }), PZ.otro);
    const K = cajera(t); gente(...K, PZ.cajera); mostrador(800, 330);

    /* recibo */
    const ax = an ? 1030 : 1142, ay = an ? 388 : 486, fu = an ? 13 : 7.500, mide = () => { cx.font = `500 ${fu}px "IBM Plex Mono",monospace`; };
    fina(C.tinta); if (an) linea(1103, 504, 1103, 536); else linea(1125, 551, 1142, 551); uno(C.tinta); caja(ax, ay, 94, 116);
    fina(C.tinta); linea(ax + 8, ay + 23, ax + 86, ay + 23);
    if (z > (an ? .75 : 1.45)) { mide(); cx.fillStyle = C.tinta; cx.fillText('Receipt', ax + 8, ay + 16);
      items.forEach((_, i) => { if (t < pasa(i)) return; const y = ay + 40 + i * 21; if (i === falta) { const u = p(t, pasa(i) + .3, .6); cx.setLineDash([3, 3]); fina(C.tinta); linea(ax + 8, y - 4, ax + 8 + 78 * u, y - 4); cx.setLineDash([]); } else { cx.save(); cx.beginPath(); cx.rect(ax + 8, y - 14, 80 * p(t, pasa(i), .5), 20); cx.clip(); cx.fillText('Product ' + 'ABCD'[i], ax + 8, y); cx.restore(); } }); }

    /* pila de canastas: la del cliente cae justo sobre la de arriba */
    const canasta = (x, y) => { uno(C.tinta); cx.fillStyle = C.fondo; cx.beginPath(); cx.moveTo(x - 24, y + 16); cx.lineTo(x + 24, y + 16); cx.lineTo(x + 19, y + 40); cx.lineTo(x - 19, y + 40); cx.closePath(); cx.fill(); cx.stroke(); fina(C.tinta); linea(x - 22, y + 24, x + 22, y + 24); linea(x - 20.500, y + 32, x + 20.500, y + 32); uno(C.tinta); cx.beginPath(); cx.moveTo(x - 20, y + 16); cx.lineTo(x - 6, y); cx.lineTo(x + 6, y); cx.lineTo(x + 20, y + 16); cx.stroke(); };
    for (let k = 5; k >= 0; k--) canasta(CLI - 30, 624 + k * 9);

    /* productos: caja, botella, lata y paquete */
    const cl = cliente(t);
    const producto = (i, x, b) => { const [w, h] = items[i]; uno(C.tinta); cx.fillStyle = C.fondo; cx.beginPath();
      if (i === 1) { cx.moveTo(x - 3, b - h); cx.lineTo(x + 3, b - h); cx.lineTo(x + 3, b - h + 8); cx.lineTo(x + w / 2, b - h + 15); cx.lineTo(x + w / 2, b); cx.lineTo(x - w / 2, b); cx.lineTo(x - w / 2, b - h + 15); cx.lineTo(x - 3, b - h + 8); cx.closePath(); } else cx.rect(x - w / 2, b - h, w, h);
      cx.fill(); cx.stroke(); fina(C.tinta); if (i === 0) linea(x, b - h, x, b - h + 7); if (i === 2) { linea(x - w / 2, b - h + 4, x + w / 2, b - h + 4); linea(x - w / 2, b - 4, x + w / 2, b - 4); } if (i === 3) linea(x - w / 2, b - h + 7, x + w / 2, b - h + 7);
      if (z > 1 || an && z > .7) { cx.fillStyle = C.tinta; cx.font = '500 9px "IBM Plex Mono",monospace'; cx.fillText('ABCD'[i], x - 2.700, b - 7); } };
    items.forEach((_, i) => { if (t < carga(i)) return; const x = enCinta(i, t); if (x < BOLSA[0]) producto(i, x, BASE); });
    if (cl.item) producto(...cl.item);
    /* bolsa: espera al final de la cinta y se va con el cliente */
    const bolsa = (x, y) => { uno(C.tinta); cx.beginPath(); cx.moveTo(x - 8, y + 6); cx.lineTo(x - 6, y); cx.lineTo(x + 6, y); cx.lineTo(x + 8, y + 6); cx.stroke(); caja(x - 21, y + 6, 42, 37); fina(C.tinta); linea(x - 21, y + 12, x + 21, y + 12); };
    if (!cl.bolsa) bolsa(...BOLSA);
    /* lector */
    const leyendo = items.some((_, i) => i !== falta && Math.abs(t - pasa(i)) < .16); uno(C.tinta); caja(LEC - 7, 597, 14, 16); uno(leyendo ? C.acento : C.tinta); if (leyendo) { cx.fillStyle = C.acento; cx.fillRect(LEC - 7, 597, 14, 16); cx.fillRect(LEC - 1.500, 566, 3, 32); } linea(LEC, 597, LEC, 566);
    gente(...K, PZ.cajera, 'mano');
    /* el cliente va por delante del mostrador */
    if (cl.canasta) canasta(...cl.canasta); gente(cl.X, SUELO, 1, cl.P, PZ.cliente); if (cl.canasta) { gente(cl.X, SUELO, 1, cl.P, PZ.cliente, 'mano'); } if (cl.bolsa) { bolsa(...cl.bolsa); gente(cl.X, SUELO, 1, cl.P, PZ.cliente, 'mano'); }
    frente.forEach(pone);

    /* la marca sobre el producto sin registro */
    const m = pasa(falta) + .5; if (t > m && t < 11.9) {
      const u = p(t, m, .8, 'llegada'), sal = p(t, 11.4, .4, 'salida'), rx = enCinta(falta, t), ry = 594, k = mix(120, 46, u) / 2, e = 11;
      uno(C.tinta); if (!sal) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { cx.beginPath(); cx.moveTo(rx + a * k, ry + b * (k - e)); cx.lineTo(rx + a * k, ry + b * k); cx.lineTo(rx + a * (k - e), ry + b * k); cx.stroke(); }
      const X = (rx - k - mx) * z + W / 2, Y = (ry + k - my) * z + H / 2, ancho = 94; cx.setTransform(R, 0, 0, R, 0, 0);
      cx.save(); cx.beginPath(); cx.rect(X + ancho * sal, Y + 8, ancho * p(t, m + .4, .6), 28); cx.clip(); cx.fillStyle = C.acento; cx.fillRect(X, Y + 8, ancho, 28); cx.fillStyle = '#171A1C'; cx.font = '500 13px "IBM Plex Mono",monospace'; cx.fillText('No record', X + 12, Y + 27); cx.restore();
    }
    /* datos de la toma */
    cx.setTransform(R, 0, 0, R, 0, 0); cx.font = '400 13px "IBM Plex Mono",monospace'; const etq = (s, x, y) => { const w = cx.measureText(s).width; cx.fillStyle = C.fondo; cx.fillRect(x - 6, y - 15, w + 12, 21); cx.fillStyle = C.tinta; cx.fillText(s, x, y); return w; };
    const cu = Math.floor((t % 1) * 24), s2 = n => String(n).padStart(2, '0'); etq(`Camera 2  00:${s2(Math.floor(t))}:${s2(cu)}`, 18, 28);
    const xy = `x ${mx.toFixed(0)}  y ${my.toFixed(0)}  ×${coma(v0 / vw)}`; etq(xy, W - 18 - cx.measureText(xy).width, H - 14);
    cx.strokeStyle = C.tinta; cx.lineWidth = 1; for (const [a, b, i, j] of [[W - 12, 12, -1, 1], [12, H - 12, 1, -1]]) { cx.beginPath(); cx.moveTo(a, b + j * 16); cx.lineTo(a, b); cx.lineTo(a + i * 16, b); cx.stroke(); }
  }

  const leer = () => { const v = document.createElement('i'); cv.parentNode.append(v); for (const n of ['fondo', 'tinta', 'linea', 'dato', 'acento']) { v.style.color = `var(--${n})`; C[n] = getComputedStyle(v).color; } v.remove(); };
  const pz = pieza('p-video', { dur: DUR, fin: 10, retirar: false,
    armar(w) { W = w; H = Math.round(w > 700 ? w * 9 / 16 * .84 : w * 1.12); R = Math.min(2, devicePixelRatio || 1); cv.width = W * R; cv.height = H * R; cv.style.width = '100%'; cv.style.height = H + 'px'; leer(); },
    dibujar });
  addEventListener('tema', () => { leer(); pz.pintar(); }); document.fonts?.ready.then(() => pz.w && pz.pintar());
}
