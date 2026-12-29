/* Figura humana de perfil. Unidades en centímetros: una persona adulta mide unos 172.
   No tiene cara: la postura cuenta la acción. Brazos y piernas se resuelven desde la mano y el pie. */
const FIGURA = (() => {
  const PASO = 58;
  /* dos huesos: devuelve codo o rodilla, y el extremo que de verdad se alcanza */
  const dos = (ax, ay, bx, by, l1, l2, s) => {
    let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1; const m = (l1 + l2) * .998;
    if (d > m) { dx *= m / d; dy *= m / d; d = m; }
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    return [ax + dx / d * a - s * dy / d * h, ay + dy / d * a + s * dx / d * h, ax + dx, ay + dy];
  };
  const tramo = (P, x1, y1, r1, x2, y2, r2) => { const a = Math.atan2(y2 - y1, x2 - x1), q = Math.PI / 2; P.moveTo(x1 + r1 * Math.cos(a + q), y1 + r1 * Math.sin(a + q)); P.arc(x1, y1, r1, a + q, a - q); P.arc(x2, y2, r2, a - q, a + q); P.closePath(); };
  const CABEZA = new Path2D('M-5 3C-9-3-10-10-8.500-15C-6.500-21 1-23.500 6-20.500C9-18.500 9.600-15.500 9.300-12.800L11.400-8.800L9.500-7.800L9.600-4.600L8.700-1.300C7.500 1 4.500 1 2.500-.2L2.500 4Z');
  const PELO = {
    corto: new Path2D('M9.200-16.500C5.500-14.500 1.800-15 .8-10.500C-.5-7-3-5-4.800-1C-10-5-11-11-9.300-16.300C-6.500-23.500 3.500-25.500 8.600-20.200Z'),
    rodete: new Path2D('M9.200-16.500C5-14 .5-13 -1.500-8.500C-3-5.500-4-4-5.200-2C-9.500-6-10.800-11-9.300-16.300C-6.500-23.500 3.500-25.500 8.600-20.200ZM-8-17A5 5 0 1 0-16-14A5 5 0 1 0-8-17Z'),
    melena: new Path2D('M9.200-16.500C5.500-13.500 3-12 2-7.500C1-3 .8 1 -1.500 5L-10.500 4.500C-12-3-12.500-11-9.800-16.500C-6.500-23.700 3.500-25.500 8.600-20.200Z')
  };
  const TORSO = new Path2D('M-9.500 5C-11.500-9-9.500-18-11-34C-11.800-46-8-53-2.500-55.500L4.500-55.500C9.500-52 11.500-45 11.800-37C12-27 9.500-13 10.500 5Z');
  const ABRIGO = new Path2D('M-12 27C-12.500 8-9.800-14-11.200-34C-12-46-8-53-2.500-55.500L4.500-55.500C9.500-52 11.700-45 12-37C12.300-22 11-4 14 27Z');
  const ZAPATO = new Path2D('M-5.500-4C-7 2-7.200 5-6.800 8L16.500 8C17.800 4.500 14.500 2 10 1L4.500-4.500Z');

  function dibujar(cx, C, lw, X, Y, dir, P, L, parte) {
    const e = L.e || 1, w = lw / e;
    cx.save(); cx.translate(X, Y); cx.scale(dir * e, e); cx.lineJoin = 'round';
    /* Unión limpia: primero el borde de todas las partes, después el relleno. Lo oscuro lleva una luz del color del fondo. */
    const pinta = (pa, col) => { cx.strokeStyle = col === 'fondo' ? C.tinta : C.fondo; cx.lineWidth = 2 * w; cx.stroke(pa); cx.fillStyle = C[col]; cx.fill(pa); };
    const hx = P.hx || 0, hy = -87 + (P.hy || 0), le = P.lean || 0, sx = hx + 53 * Math.sin(le), sy = hy - 53 * Math.cos(le);
    const pierna = i => {
      const [fx, fy, a] = P.pies[i], [kx, ky, ax, ay] = dos(hx + (i ? -1.5 : 1), hy, fx, -8 - fy, 43, 41, -1);
      cx.save(); cx.translate(ax, ay); cx.rotate(a); pinta(ZAPATO, L.zapato || 'tinta'); cx.restore();
      const q = new Path2D(); tramo(q, hx, hy, 9.5, kx, ky, 6.600); tramo(q, kx, ky, 6.600, ax, ay - 1, 4.600); pinta(q, L.pantalon);
    };
    const brazo = i => {
      const [mx, my] = P.manos[i], ox = sx + (i ? 2 : -1), oy = sy + 5, [cxo, cy, ax, ay] = dos(ox, oy, mx, my, 30, 27, 1), a = Math.atan2(ay - cy, ax - cxo) + (P.muneca || 0);
      let q = new Path2D(); tramo(q, ax, ay, 2.900, ax + 7 * Math.cos(a), ay + 7 * Math.sin(a), 2.500); if (L.corta) tramo(q, cxo, cy, 3.800, ax, ay, 2.900); pinta(q, 'fondo');
      q = new Path2D(); tramo(q, ox, oy, 6, L.corta ? mix(ox, cxo, .8) : cxo, L.corta ? mix(oy, cy, .8) : cy, 5); if (!L.corta) tramo(q, cxo, cy, 5, ax, ay, 3.900); pinta(q, L.ropa);
    };
    if (parte === 'mano') { brazo(0); cx.restore(); return; }
    brazo(1); if (!P.bajo) { pierna(1); pierna(0); }
    const c = new Path2D(); tramo(c, sx + .5, sy, 4.400, sx + 2.500, sy - 9, 4); pinta(c, 'fondo');
    cx.save(); cx.translate(hx, hy); cx.rotate(le); pinta(L.abrigo ? ABRIGO : TORSO, L.ropa);
    cx.restore();
    cx.save(); cx.translate(sx + 2.500, sy - 9); cx.rotate(P.cabeza || 0); pinta(CABEZA, 'fondo'); cx.fillStyle = C.tinta; cx.fill(PELO[L.pelo || 'corto']); cx.restore();
    if (P.bajo) { pierna(1); pierna(0); }
    brazo(0); cx.restore();
  }

  /* Caminar sale de la distancia, no del tiempo: el pie apoyado nunca resbala. k va de 0 (quieto) a 1 (andando) */
  function andar(s, k = 1) {
    const n = Math.floor(s / PASO + .5), u = s / PASO + .5 - n, v = u - .1 * Math.sin(2 * Math.PI * u);
    const ap = u < .15 ? -.28 * (1 - u / .15) : u > .7 ? .6 * (u - .7) / .3 : 0, vu = mix(.6, -.28, u);
    const alza = a => a > 0 ? Math.sin(a) * 14 : Math.sin(-a) * 5;
    const quieta = 1 - k, A = [n * PASO - s, alza(ap) * k, ap * k], B = [mix((n - 1) * PASO, (n + 1) * PASO, v) - s, (alza(vu) + 7 * Math.sin(Math.PI * u)) * k, vu * k];
    const pies = n % 2 ? [B, A] : [A, B]; pies[0][0] += 6 * quieta; pies[1][0] -= 7 * quieta;
    const g = (pies[1][0] - pies[0][0]) / PASO * .42 * k, lean = .05 * k, m = a => [53 * Math.sin(lean) + 52 * Math.sin(a) + 3, -135 + 52 * Math.cos(a)];
    return { hy: -4 + 5 * Math.cos(Math.PI * u) ** 2 * k, lean, pies, manos: [m(g), m(-g)] };
  }
  const quieta = o => ({ hy: -4, pies: [[7, 0, 0], [-7, 0, 0]], manos: [[5, -84], [2, -84]], ...o });
  return { dibujar, andar, quieta, PASO };
})();
