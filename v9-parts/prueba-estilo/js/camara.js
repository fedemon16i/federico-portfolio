/* 3.2 Una toma continua, dibujada. La cámara baja del plano de la tienda a una caja y vuelve.
   Todo sale de t: el último cuadro es igual al primero. */
{
  const DUR = 14, cv = $('#p-video canvas'), cx = cv.getContext('2d'); let W = 0, H = 0, R = 1, C = {};
  const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const rnd = azar(77), estantes = [];
  for (let i = 0; i < 7; i++) { const x = 220 + i * 210, cajas = []; for (const l of [0, 1]) { let y = 150; while (y < 560) { const a = 12 + rnd() * 26; if (y + a < 566) cajas.push([x + l * 36 + 4, y, 26, a - 4, rnd()]); y += a; } } estantes.push([x, 140, 70, 432, cajas]); }
  const cajas = [420, 840, 1260].map(x => [x, 700, 230, 74]);
  /* gente: recorrido, desfase */
  const gente = [
    [[1720, 960], [1720, 620], [1035, 620], [1035, 250], [1035, 640], [790, 640], [790, 812], [1100, 812], [1100, 960]],
    [[395, 140], [395, 620], [600, 620], [600, 380], [600, 620], [395, 620], [395, 140]],
    [[1245, 560], [1245, 200], [1455, 100], [1455, 600], [1245, 620], [1245, 560]]];
  const largo = r => { let L = [0]; for (let i = 1; i < r.length; i++) L.push(L[i - 1] + Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1])); return L; };
  const rl = gente.map(largo), en = (r, L, s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [mix(r[i - 1][0], r[i][0], u), mix(r[i - 1][1], r[i][1], u), Math.atan2(r[i][1] - r[i - 1][1], r[i][0] - r[i - 1][0])]; };
  const items = [[0, 30, 26], [1, 22, 34], [2, 34, 22], [3, 26, 30]], LEC = 955, falta = 3, V = 14 * 48 / 10.75, cinta = t => Math.min(t, 8.95) + Math.max(0, t - 12.2);
  const pasa = i => 5 + i * 1.15; /* cuándo cruza cada producto */

  const linea = (x1, y1, x2, y2) => { cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); };
  function dibujar(t) {
    if (!W) return;
    const acerca = p(t, 2.4, 2.4, 'recorrido') * (1 - p(t, 10.8, 2.6, 'recorrido')), ancha = W / H;
    /* cámara: un avance lento que nunca se detiene, y un acercamiento */
    const v0 = ancha > 1.2 ? 1900 : 1150, vw = mix(v0, ancha > 1.2 ? 760 : 290, acerca) * (1 - .04 * Math.sin(t / DUR * Math.PI * 2)), z = W / vw;
    const mx = mix(960, ancha > 1.2 ? 1010 : 953, acerca) + 24 * Math.sin(t / DUR * Math.PI * 2), my = mix(520, 704, acerca);
    const px = 1 / z;
    cx.setTransform(R, 0, 0, R, 0, 0); cx.fillStyle = C.fondo; cx.fillRect(0, 0, W, H);
    cx.setTransform(R * z, 0, 0, R * z, R * (W / 2 - mx * z), R * (H / 2 - my * z));
    const fina = c => { cx.lineWidth = .75 * px; cx.strokeStyle = c; }, uno = c => { cx.lineWidth = px; cx.strokeStyle = c; };
    /* piso */
    fina(C.linea); for (let x = 60; x <= 1860; x += 60) linea(x, 80, x, 900); for (let y = 80; y <= 900; y += 60) linea(60, y, 1860, y);
    uno(C.tinta); cx.beginPath(); cx.moveTo(1040, 900); cx.lineTo(60, 900); cx.lineTo(60, 80); cx.lineTo(1860, 80); cx.lineTo(1860, 900); cx.lineTo(1780, 900); cx.moveTo(1660, 900); cx.lineTo(1160, 900); cx.stroke();
    /* estantes */
    for (const [x, y, w, h, c] of estantes) { cx.fillStyle = C.fondo; cx.fillRect(x, y, w, h); uno(C.tinta); cx.strokeRect(x, y, w, h); fina(C.tinta); linea(x + w / 2, y, x + w / 2, y + h); cx.beginPath(); for (const k of c) cx.rect(k[0], k[1], k[2], k[3]); cx.stroke(); cx.fillStyle = C.tinta; for (const k of c) if (k[4] > .84) cx.fillRect(k[0], k[1], k[2], k[3]); }
    /* cajas */
    cajas.forEach(([x, y, w, h], i) => {
      cx.fillStyle = C.fondo; cx.fillRect(x, y, w, h); uno(C.tinta); cx.strokeRect(x, y, w, h); fina(C.tinta); cx.strokeRect(x + 6, y + 8, w - 84, h - 16);
      /* cinta: marcas a velocidad constante */
      const d = (cinta(t) * V) % 14; for (let a = x + 6 + d; a < x + w - 78; a += 14) linea(a, y + 8, a, y + h - 8);
      cx.strokeRect(x + w - 70, y + 12, 26, h - 24); cx.strokeRect(x + w - 36, y + 12, 28, 34);
      if (i !== 1) { persona(x + w - 40, y - 34, Math.PI / 2, 1); }
    });
    persona(1030, 666, Math.PI / 2 + .08 * Math.sin(t * 1.8), 1);
    /* recibo de la caja 2 */
    const an = ancha <= 1.2, ax = an ? 846 : 1088, ay = an ? 572 : 700, fu = an ? 10 : 7.5;
    fina(C.tinta); an ? linea(ax + 46, 688, ax + 46, 700) : linea(1070, 729, ax, 729); cx.fillStyle = C.fondo; cx.fillRect(ax, ay, 92, 116); uno(C.tinta); cx.strokeRect(ax, ay, 92, 116);
    if (z > 1) { cx.fillStyle = C.tinta; cx.font = `500 ${fu}px "IBM Plex Mono",monospace`; cx.fillText('Recibo', ax + 8, ay + 14); fina(C.tinta); linea(ax + 8, ay + 20, ax + 84, ay + 20);
      let f = 0; items.forEach((_, i) => { if (t < pasa(i)) return; const y = ay + 34 + i * 18; if (i === falta) { const u = p(t, pasa(i) + .3, .6); cx.strokeStyle = C.tinta; cx.setLineDash([3, 3]); linea(ax + 8, y - 3, ax + 8 + 76 * u, y - 3); cx.setLineDash([]); } else { const u = p(t, pasa(i), .5); cx.save(); cx.beginPath(); cx.rect(ax + 8, y - 10, 76 * u, 14); cx.clip(); cx.fillText('Producto ' + 'ABCD'[i], ax + 8, y); cx.restore(); } }); }
    /* productos sobre la cinta */
    items.forEach(([, w, h], i) => {
      const x = LEC + (cinta(t) - pasa(i)) * V; if (x < 856 || x > 1000) return;
      const y = 737; cx.fillStyle = C.fondo; cx.fillRect(x - w / 2, y - h / 2, w, h); uno(C.tinta); cx.strokeRect(x - w / 2, y - h / 2, w, h); fina(C.tinta); linea(x - w / 2, y, x + w / 2, y);
      if (z > 1) { cx.fillStyle = C.tinta; cx.font = '500 7.500px "IBM Plex Mono",monospace'; cx.fillText('ABCD'[i], x - w / 2 + 3, y - 3); }
    });
    /* lector */
    const leyendo = items.some((_, i) => i !== falta && Math.abs(t - pasa(i)) < .16); uno(leyendo ? C.acento : C.tinta); linea(LEC, 704, LEC, 770); if (leyendo) { cx.fillStyle = C.acento; cx.fillRect(LEC - 2, 704, 4, 66); }
    /* clientes */
    gente.forEach((r, i) => { const L = rl[i], T = L[L.length - 1], s = i ? t / DUR * T : cliente(t) * T, [x, y, a] = en(r, L, s);
      cx.fillStyle = C.dato; for (let k = 1; k < 9; k++) { const o = s - k * 26; if (o < 0) break; const [a1, b1] = en(r, L, o); cx.fillRect(a1 - 2, b1 - 2, 4, 4); } persona(x, y, a, 0); });
    /* la marca sobre el producto sin registro: queda como punto cuando la cámara vuelve */
    const m = pasa(falta) + .5; if (t > m && t < 12.4) {
      const u = p(t, m, .8, 'llegada'), rx = LEC + 31, ry = 737, lado = mix(120, 48, u) + (acerca < 1 ? (1 - acerca) * 40 : 0), q = lado / 2, e = 12;
      cx.lineWidth = px; cx.strokeStyle = C.tinta; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { cx.beginPath(); cx.moveTo(rx + a * q, ry + b * (q - e)); cx.lineTo(rx + a * q, ry + b * q); cx.lineTo(rx + a * (q - e), ry + b * q); cx.stroke(); }
      const X = (rx - q - mx) * z + W / 2, Y = (ry + q - my) * z + H / 2; cx.setTransform(R, 0, 0, R, 0, 0);
      const tx = 'Sin registro', ancho = 16 + 12 + 8 + 96; cx.save(); cx.beginPath(); cx.rect(X, Y + 8, ancho * p(t, m + .4, .6), 28); cx.clip(); cx.fillStyle = C.acento; cx.fillRect(X, Y + 8, 12 + 100 + 8, 28); cx.fillStyle = '#171A1C'; cx.font = '500 13px "IBM Plex Mono",monospace'; cx.fillText(tx, X + 10, Y + 27); cx.restore();
    }
    /* datos de la toma */
    cx.setTransform(R, 0, 0, R, 0, 0); cx.font = '400 13px "IBM Plex Mono",monospace'; const etq = (s, x, y) => { const w = cx.measureText(s).width; cx.fillStyle = C.fondo; cx.fillRect(x - 6, y - 15, w + 12, 21); cx.fillStyle = C.tinta; cx.fillText(s, x, y); return w; };
    const cu = Math.floor((t % 1) * 24), s2 = n => String(n).padStart(2, '0'); etq(`Cámara 2  00:${s2(Math.floor(t))}:${s2(cu)}`, 18, 28);
    const xy = `x ${mx.toFixed(0)}  y ${my.toFixed(0)}  ×${coma(v0 / vw)}`; etq(xy, W - 18 - cx.measureText(xy).width, H - 14);
    cx.fillStyle = C.tinta; uno(C.tinta); cx.lineWidth = 1; for (const [a, b, i, j] of [[12, 12, 1, 1], [W - 12, 12, -1, 1], [W - 12, H - 12, -1, -1], [12, H - 12, 1, -1]]) { if (i > 0 && j > 0 || i < 0 && j < 0) continue; cx.beginPath(); cx.moveTo(a, b + j * 16); cx.lineTo(a, b); cx.lineTo(a + i * 16, b); cx.stroke(); }
  }
  /* el cliente entra, llega a la caja, espera y sale */
  const cliente = t => { const L = rl[0], T = L[L.length - 1], caja = L[6] / T; return mix(caja * p(t, 0, 4.6, 'recorrido') + .055 * p(t, 5, 4.6, 'dato'), 1, p(t, 10.6, 3.2, 'recorrido')); };
  function persona(x, y, a, tipo) { cx.save(); cx.translate(x, y); cx.rotate(a); cx.fillStyle = C.fondo; cx.beginPath(); cx.ellipse(0, 0, 7, 21, 0, 0, 7); if (tipo) { cx.fillStyle = C.tinta; cx.moveTo(2, 18); cx.lineTo(22, 12); cx.moveTo(2, -18); cx.lineTo(22, -10); } cx.fill(); cx.stroke(); cx.fillStyle = C.fondo; cx.beginPath(); cx.arc(1, 0, 10, 0, 7); cx.fill(); cx.stroke(); cx.restore(); }

  const leer = () => { const s = getComputedStyle(cv), v = document.createElement('i'); cv.parentNode.append(v); for (const n of ['fondo', 'tinta', 'linea', 'dato', 'acento']) { v.style.color = `var(--${n})`; C[n] = getComputedStyle(v).color; } v.remove(); };
  const pz = pieza('p-video', { dur: DUR, fin: 10, retirar: false,
    armar(w) { W = w; H = Math.round(w > 700 ? w * 9 / 16 * .84 : w * 1.12); R = Math.min(2, devicePixelRatio || 1); cv.width = W * R; cv.height = H * R; cv.style.width = '100%'; cv.style.height = H + 'px'; leer(); },
    dibujar });
  addEventListener('tema', () => { leer(); pz.pintar(); }); document.fonts?.ready.then(() => pz.w && pz.pintar());
}
