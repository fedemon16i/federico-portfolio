/* 4.1 El hilo del código. Dibujo, palabras y tiempos de motion/customs-direccion-arte. */
{
  const D = CUSTOMS_DIBUJO, qr = n => D.qr.slice(0, Math.round(n * D.qr.length)).join('');
  const campos = [['Vehículo', 'Mazda CX-5'], ['Placa', 'P 985-722'], ['Aduana', 'San Bartolo']];
  const T = { ok: ['Un formulario.', 'Un código.', 'Una lectura.', 'El código|cruza primero.'], obs: ['Un formulario.', 'Un código.', 'Una lectura.', 'Un oficial|revisa.'] };
  let modo = 'ok', q;
  const nodo = (x, y, c = 's-p') => `<rect class="paper ${c} l1" x="${x - 5}" y="${y - 5}" width="10" height="10"/>`;

  function derecha(chico, f) { /* todo lo que está a la derecha del pase */
    const red = 'M1556 96L1629 132M1556 96L1629 204M1556 96L1629 276M1556 168L1629 132M1556 168L1629 204M1556 168L1629 276M1556 240L1629 132M1556 240L1629 204M1556 240L1629 276M1556 312L1629 132M1556 312L1629 204M1556 312L1629 276M1629 132L1702 204M1629 204L1702 204M1629 276L1702 204'.split(/(?=M)/);
    const uso = ['M1556 96L1629 132', 'M1556 168L1629 132', 'M1556 240L1629 276', 'M1556 312L1629 276'], fin = ['M1629 132L1702 204', 'M1629 276L1702 204'];
    const cy = chico ? 944 : 912;
    return `<g data-suelo><path class="nf s-i l1" d="M680 852H1824"/><path class="nf s-i lf" d="M680 852v12M780 852v6M880 852v6M980 852v6M1080 852v6M1180 852v12M1280 852v6M1380 852v6M1480 852v6M1580 852v6M1680 852v12M1780 852v6"/>
        ${[[680, '0 m', 'start'], [1180, '5 m', 'middle'], [1680, '10 m', 'middle']].map(([x, l, a]) => `<text class="tm" x="${x}" y="${864 + f * 1.05}" text-anchor="${a}">${l}</text>`).join('')}</g>
      <line data-carril class="s-i l1" stroke-dasharray="36 22.316" x1="680" x2="680" y1="${cy}" y2="${cy}"/>
      <g data-rev><path class="nf s-p l1" d="M1200 ${cy}L1272 ${cy + 72}H1630L1702 ${cy}"/>${nodo(1200, cy)}${nodo(1410, cy + 72)}${nodo(1702, cy)}<text class="tb" x="${chico ? 1272 : 1284}" y="${chico ? cy + 72 + f * 1.4 : 972}">Revisión con un oficial</text></g>
      <g data-puesto>${D.post}</g><g data-barrera>${D.barrier}</g><g data-auto>${D.vehicle}</g><g data-lector>${D.scanner}</g>
      <path class="nf s-p l1" data-hilo d="${chico ? 'M900 -6V600H1200V660' : 'M510 660V600H1200V660'}"/><g data-mods></g>
      <path class="nf s-p l1" data-sube d="M1230 696H1248V96"/>
      ${red.map(d => `<path class="nf s-g lf" data-red d="${d}"/>`).join('')}
      ${[96, 168, 240, 312].map((y, i) => `<path class="nf s-p l1" data-cuatro d="M1248 ${y}H1556"/><g data-dato>${nodo(1248, y)}<rect class="f-p" x="1550" y="${y - 6}" width="12" height="12"/><text class="tb" x="1264" y="${y - 10}">${['Documento', 'Vehículo', 'Placa', 'Aduana'][i]}</text></g>`).join('')}
      ${uso.map(d => `<path class="nf s-p l1" data-uso d="${d}"/>`).join('')}${fin.map(d => `<path class="nf s-p l1" data-fin d="${d}"/>`).join('')}
      <g data-medio>${nodo(1629, 132)}${nodo(1629, 204, 's-g')}${nodo(1629, 276)}</g><rect data-ult class="f-p" x="1696" y="198" width="12" height="12"/>
      <path class="nf s-v l1" data-baja d="M1702 204V558"/><g data-ok><circle class="f-v" cx="1702" cy="600" r="42"/><path class="nf l1" data-marca style="stroke:var(--fondo)" d="M1683 601L1697 615L1723 587"/></g>
      <text data-val class="f-v" x="1702" y="${chico ? 704 : 688}" text-anchor="middle" font-size="${chico ? 46 : Math.max(28, 24 / 13 * f)}" font-weight="500" letter-spacing="-.02em" style="fill:var(--valido)">Validado</text>`;
  }

  const obj = pieza('p-customs', {
    dur: 21.4, fin: 16,
    armar(w, esc) {
      const chico = w < 820; let h;
      if (!chico) {
        const k = 1920 / w, f = Math.max(16, 13 * k);
        h = `<svg viewBox="60 40 1800 980" style="--k:${k}" aria-hidden="true"><text data-tit x="88" y="186" font-size="144" font-weight="600" letter-spacing="-.05em"></text><text data-tit x="88" y="330" font-size="144" font-weight="600" letter-spacing="-.05em"></text>
          <g id="cu-der">${derecha(false, f)}</g>
          <g data-pase><path class="paper s-i l1" data-borde d="M96 660H355A9 9 0 0 0 373 660H656V1008H373A9 9 0 0 0 355 1008H96Z"/><path class="nf s-i lf" stroke-dasharray="6 6" d="M364 675V996"/>
            <text class="tb" x="114" y="694">Pase de ingreso</text>${campos.map(([a, b], i) => `<path class="nf s-g lf" d="M114 ${732 + i * 92}H346"/><text class="tm" x="114" y="${754 + i * 92}">${a}</text><text x="114" y="${790 + i * 92}" font-size="28" font-weight="500" letter-spacing="-.02em">${b}</text>`).join('')}</g>
          <path data-qr class="f-i" transform="translate(384 708) scale(12)"/>
          <text class="tm" x="96" y="428">Formulario</text>${campos.map(([a], i) => { const y = 444 + i * 60, x = [474, 438, 402][i]; return `<rect class="nf s-g lf" x="96" y="${y}" width="268" height="48"/><text class="tb" x="114" y="${y + 24 + f * .35}">${a}</text><path class="nf s-p lf" data-campo d="M352 ${y + 24}H${x}V660"/><rect class="f-p" data-cm x="340" y="${y + 18}" width="12" height="12"/>`; }).join('')}</svg>`;
      } else {
        const k = 780 / w, e = .68;
        h = `<svg viewBox="0 0 780 1366" style="--k:${k}" aria-hidden="true"><text data-tit x="-4" y="84" font-size="104" font-weight="600" letter-spacing="-.05em"></text><text data-tit x="-4" y="186" font-size="104" font-weight="600" letter-spacing="-.05em"></text>
          <g data-pase><path class="paper s-i l1" data-borde d="M1 240H381A12 12 0 0 0 405 240H779V620H405A12 12 0 0 0 381 620H1Z"/><path class="nf s-i lf" stroke-dasharray="8 8" d="M393 262V602"/>
            ${campos.map(([a, b], i) => `<path class="nf s-g lf" d="M28 ${268 + i * 114}H366"/><text class="tm" x="28" y="${302 + i * 114}">${a}</text><text x="28" y="${350 + i * 114}" font-size="44" font-weight="500" letter-spacing="-.02em">${b}</text>`).join('')}</g>
          <path data-qr class="f-i" transform="translate(445 283) scale(14)"/>
          <g id="cu-der" transform="translate(-462 624) scale(${e})" style="--k:${k / e}">${derecha(true, 13 * k / e)}</g></svg>`;
      }
      esc.innerHTML = h;
      const a = s => $(`[data-${s}]`, esc), aa = s => $$(`[data-${s}]`, esc), hilo = a('hilo');
      q = { chico, tit: aa('tit'), pase: a('pase'), borde: a('borde'), qr: a('qr'), campo: aa('campo'), cm: aa('cm'), suelo: a('suelo'), sl: $$('path', a('suelo')), st: $$('text', a('suelo')), carril: a('carril'), rev: $('path', a('rev')), revN: [...a('rev').children].slice(1), puesto: $$('path', a('puesto')), bar: a('barrera'), barL: $$('#barrier > path', esc), brazo: $('#barrier-arm', esc), auto: $('#vehicle', esc), ruedas: $$('.wheel', esc), lector: a('lector'), mini: a('mini'), hilo, L: hilo.getTotalLength(), mods: a('mods'), sube: a('sube'), red: aa('red'), cuatro: aa('cuatro'), dato: aa('dato'), uso: aa('uso'), fin: aa('fin'), medio: a('medio'), ult: a('ult'), baja: a('baja'), ok: a('ok'), marca: a('marca'), val: a('val') };
      q.ang = q.ruedas.map(r => r.getAttribute('transform')); q.resto = [...$('#barrier', esc).children].filter(e => e.tagName !== 'path' && e.id !== 'barrier-arm').concat($$('#barrier > path.paper', esc));
      /* módulos del hilo, con el ritmo del dibujo aprobado */
      q.pas = [0, 78, 114, 126, 162, 222, 234, 246, 306, 366, 378, 450, 486, 522, 534];
      q.mods.innerHTML = q.pas.map(() => '<rect class="f-p" width="12" height="12"/>').join('') + '<rect class="f-p" width="12" height="12"/>'; q.m = [...q.mods.children]; q.viaja = q.m.pop();
    },
    dibujar(t) {
      if (!q) return; const ok = modo === 'ok', c = q.chico;
      const it = t < 4.4 ? 0 : t < 10.8 ? 1 : t < 14 ? 2 : 3, li = T[modo][it].split('|'); q.tit.forEach((e, i) => { const s = li[i] || ''; if (e.textContent !== s) e.textContent = s; const ini = [0, 4.4, 10.8, 14][it]; e.style.clipPath = ''; abrir(e, p(t, ini + i * .12, .8, 'llegada')); });
      /* formulario y pase */
      q.cm.forEach((e, i) => ver(e, t > .3 + i * .4)); q.campo.forEach((e, i) => trazar(e, p(t, .9 + i * .2, .8)));
      const pz = c ? 0 : 1.6; [...q.pase.children].forEach((e, i) => i ? abrir(e, p(t, pz + .7 + i * .06, .6, 'llegada')) : trazar(e, p(t, pz, 1.6)));
      q.qr.setAttribute('d', qr(p(t, pz + 1.2, 1.4, 'dato')));
      /* puesto */
      trazar(q.sl[0], p(t, 3, 1.4)); abrir(q.sl[1], p(t, 3, 1.4)); q.st.forEach((e, i) => ver(e, t > 3.2 + i * .5));
      const cx = mix(680, 1824, p(t, 3.4, 1.4)); q.carril.setAttribute('x2', cx); ver(q.carril, cx > 681);
      q.puesto.forEach((e, i) => trazar(e, p(t, 3.4 + i * .12, 1.2))); q.barL.forEach((e, i) => { e.classList.contains('paper') ? 0 : trazar(e, p(t, 3.8 + i * .12, 1)); });
      ver(q.brazo, t > 4.4); q.resto.forEach(e => ver(e, t > 4.2)); ver(q.lector, t > 4.2);
      /* vehículo y barrera */
      const [b0, v0] = ok ? [15, 16] : [17.4, 18.2], sale = p(t, v0, 2.6, 'recorrido'), x = mix(c ? 200 : 96, 680, p(t, 4.6, 2.8, 'recorrido')) + sale * 1240;
      q.auto.setAttribute('transform', `translate(${x} 852)`); ver(q.auto, t > 4.6); q.ruedas.forEach((r, i) => r.setAttribute('transform', `${q.ang[i]} rotate(${x * 1.64})`));
      q.brazo.setAttribute('transform', `translate(1434 747) rotate(${-84 * p(t, b0, 1.2, 'recorrido')})`);
      /* hilo y módulos: velocidad constante */
      trazar(q.hilo, p(t, 7.2, 1.4));
      const f = 480 * Math.max(0, t - 8.4); q.m.forEach((e, i) => { const s = f - q.pas[i]; const si = s > 0 && s < q.L; ver(e, si); if (si) { const o = q.hilo.getPointAtLength(s); e.setAttribute('x', o.x - 6); e.setAttribute('y', o.y - 6); } });
      q.mini.setAttribute('d', qr(p(t, 9.8, 1, 'dato')));
      /* lectura */
      trazar(q.sube, p(t, 10.8, .8)); q.cuatro.forEach((e, i) => trazar(e, p(t, 11.2 + (3 - i) * .12, 1))); q.dato.forEach((e, i) => { ver(e.children[0], t > 11.2 + (3 - i) * .12); ver(e.children[1], t > 12.1 + (3 - i) * .12); abrir(e.children[2], p(t, 11.4 + (3 - i) * .12, .8, 'llegada')); });
      q.red.forEach((e, i) => trazar(e, p(t, 12.4 + i * .03, .6))); q.uso.forEach((e, i) => trazar(e, p(t, 12.9 + i * .06, .5))); q.fin.forEach(e => trazar(e, p(t, 13.4, .5)));
      ver(q.medio, t > 13); ver(q.ult, t > 13.8);
      /* salida A: validado. El verde vive solo acá. */
      const g = ok && t >= 14; q.ult.setAttribute('class', g ? 'f-v' : 'f-p');
      trazar(q.baja, g ? p(t, 14, .6) : 0); ver(q.ok, g && t > 14.5); trazar(q.marca, g ? p(t, 14.6, .4) : 0); ver(q.val, g); abrir(q.val, p(t, 14.7, .8, 'llegada'));
      /* salida B: revisión. Mismo grosor, mismo carril de llegada. */
      const r = !ok; trazar(q.rev, r ? p(t, 14, 1.2) : 0); q.revN.forEach((e, i) => ver(e, r && t > 14 + [0, .6, 1.1, .7][i]));
      const RL = 566, u = p(t, 15.2, 1, 'recorrido') * .565 + p(t, 16.7, .7, 'recorrido') * .435, si = r && t > 15.2 && t < 17.5; ver(q.viaja, si); if (si) { const o = q.rev.getPointAtLength(u * q.rev.getTotalLength()); q.viaja.setAttribute('x', o.x - 6); q.viaja.setAttribute('y', o.y - 6); }
    }
  });
  $$('#p-customs .opcion input').forEach(i => i.onchange = () => {
    modo = i.value; $('#nota-fin').textContent = modo === 'ok' ? 'El verde aparece solo cuando todo está validado.' : 'Una observación no es un error: un oficial la revisa y el vehículo sigue.';
    if (quieto) { obj.o.fin = modo === 'ok' ? 16 : 17; obj.estatico(); } else { obj.ir(13.6); obj.parar = null; obj.play(); }
  });
}
