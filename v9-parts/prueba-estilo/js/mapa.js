/* 5.1 Mapa plano con seis puntos, y el visor con las fotos y videos reales. */
const W = 'https://commons.wikimedia.org/wiki/File:', CC = 'https://creativecommons.org/licenses/';
const LUGARES = [
  { n: 'Buceo', video: 'dive', w: 432, h: 768, alt: 'Buceo en un arrecife', autor: 'VisitUSVI', lic: 'CC BY 3.0', licu: CC + 'by/3.0/', fuente: 'Wikimedia Commons', url: W + 'Dive_into_the_United_States_Virgin_Islands.webm', cambio: 'Recortado a unos 6 s y a formato vertical', en: [214, 188], ch: [440, 150] },
  { n: 'Cardumen', foto: 'ph-cardumen', w: 640, h: 760, alt: 'Un buzo junto a un cardumen amarillo', autor: 'Sebastian Pena Lambarri', lic: 'Licencia Unsplash', licu: 'https://unsplash.com/license', fuente: 'Unsplash', url: 'https://unsplash.com/@sebaspenalambarri', cambio: 'Tamaño reducido', en: [330, 470], ch: [470, 480], },
  { n: 'Baile en el salón', video: 'party', w: 432, h: 768, alt: 'Gente que baila en un salón', autor: 'Sdkb', lic: 'CC BY-SA 4.0', licu: CC + 'by-sa/4.0/', fuente: 'Wikimedia Commons', url: W + 'Lindy_Hop_dancing_at_Mobtown_Ballroom,_October_2024.webm', cambio: 'Primeros 6,4 s, formato vertical, un poco más claro', en: [598, 252], ch: [610, 290] },
  { n: 'Confeti', foto: 'ph-confeti', w: 640, h: 760, alt: 'Confeti sobre el público de un concierto', autor: 'Pablo Heimplatz', lic: 'Licencia Unsplash', licu: 'https://unsplash.com/license', fuente: 'Unsplash', url: 'https://unsplash.com/@pabloheimplatz', cambio: 'Tamaño reducido', en: [742, 512], ch: [690, 560] },
  { n: 'Cena con fuego', video: 'dinner', w: 432, h: 768, alt: 'Un queso flameado en la mesa de un restaurante', autor: 'Victorgrigas', lic: 'CC BY-SA 3.0', licu: CC + 'by-sa/3.0/', fuente: 'Wikimedia Commons', url: W + 'Saganaki_at_the_Parthenon_Restaurant_in_Chicago.MOV.webm', cambio: 'Recortado a 9 s y a formato vertical', en: [934, 176], ch: [830, 170] },
  { n: 'Mesa larga', foto: 'ph-mesa', w: 640, h: 760, alt: 'Una mesa larga con flores y copas', autor: 'CHUTTERSNAP', lic: 'Licencia Unsplash', licu: 'https://unsplash.com/license', fuente: 'Unsplash', url: 'https://unsplash.com/@chuttersnap', cambio: 'Tamaño reducido', en: [1050, 420], ch: [880, 420] }];
{
  /* Calles inventadas: una trama girada, un río y un parque. Siempre las mismas. */
  let s = 4177; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, ang = -.24, rio = x => 372 + 70 * Math.sin(x / 210) - x * .11;
  const gira = (x, y) => [600 + x * Math.cos(ang) - y * Math.sin(ang), 320 + x * Math.sin(ang) + y * Math.cos(ang)];
  let manz = '', lote = '', parque = '';
  for (let i = -9; i < 9; i++) for (let j = -7; j < 7; j++) {
    const x = i * 88 + (j % 2 ? 0 : 0), y = j * 66, w = 74, h = 52, pt = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(q => gira(...q)), c = gira(x + w / 2, y + h / 2);
    if (Math.abs(c[1] - rio(c[0])) < 58) continue; const poly = 'M' + pt.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
    if (i >= 1 && i <= 2 && j >= 0 && j <= 1) { parque += poly; continue; }
    manz += poly; let a = 0; while (a < w - 14) { const b = 12 + rnd() * 22, e = Math.min(w - 5, a + b), f = rnd() > .5 ? h - 5 : h / 2 - 2; const r = [[x + a + 5, y + 5], [x + e, y + 5], [x + e, y + f], [x + a + 5, y + f]].map(q => gira(...q)); if (rnd() > .22) lote += 'M' + r.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z'; a = e; }
  }
  const orilla = d => { let r = ''; for (let x = -20; x <= 1220; x += 20) r += `${r ? 'L' : 'M'}${x} ${(rio(x) + d).toFixed(1)}`; return r; };
  let g, foco = -1;
  const pz = pieza('p-mapa', {
    dur: 15.4, fin: 15.4, retirar: false, 
    armar(w, esc) {
      const ch = w < 700, vb = ch ? [400, 20, 520, 640] : [0, 0, 1200, 640], k = vb[2] / w, P = LUGARES.map(l => ch ? l.ch : l.en);
      const cols = []; for (let i = 0; i <= 12; i++) cols.push(vb[0] + vb[2] * i / 12);
      esc.innerHTML = `<svg viewBox="${vb.join(' ')}" style="--k:${k}" aria-hidden="true"><g data-todo><path class="nf s-g lf" d="${lote}"/><path class="nf s-i lf" d="${manz}"/><path class="nf s-g lf" d="${parque}"/>
        <path class="paper" d="${orilla(-34)}${orilla(34).slice(1).split('L').reverse().map(v => 'L' + v).join('')}Z"/>${[-34, -24, -14, 14, 24, 34].map(d => `<path class="nf ${Math.abs(d) === 34 ? 's-i l1' : 's-g lf'}" d="${orilla(d)}"/>`).join('')}</g>
        ${cols.slice(1, -1).map(x => `<path class="s-i lf" d="M${x} ${vb[1]}v${8 * k}"/>`).join('')}<path class="nf s-p l1" data-x/><path class="nf s-p l1" data-y/><path class="s-i l1" data-f/></svg>
        <output class="mono" style="position:absolute;left:0;bottom:0;background:var(--fondo);padding:4px 8px 0 0"></output>` +
        LUGARES.map((l, i) => `<button type="button" class="punto${P[i][0] > vb[0] + vb[2] * .62 ? ' izq' : ''}" style="left:${(P[i][0] - vb[0]) / vb[2] * 100}%;top:${(P[i][1] - vb[1]) / vb[3] * 100}%" aria-label="Abrir ${l.n}, ${l.video ? 'video' : 'foto'}"><span>${l.n}</span></button>`).join('');
      const b = $$('.punto', esc); b.forEach((e, i) => { e.onclick = () => abrirVisor(i, e); e.onpointerenter = e.onfocus = () => { foco = i; pz.pintar(); }; e.onpointerleave = e.onblur = () => { foco = -1; pz.pintar(); }; });
      g = { b, P, vb, todo: $('[data-todo]', esc), f: $('[data-f]', esc), x: $('[data-x]', esc), y: $('[data-y]', esc), o: $('output', esc) };
    },
    dibujar(t, est) {
      if (!g) return; const [x0, y0, w, h] = g.vb, u = est ? 1 : p(t, 0, 2);
      abrir(g.todo, u); const fx = x0 + w * u; g.f.setAttribute('d', `M${fx} ${y0}V${y0 + h}`); ver(g.f, u > 0 && u < 1);
      /* la mira recorre los puntos, uno por vez */
      let c = [x0, y0 + h], on = -1; g.P.forEach((q, i) => { const a = 2.2 + i * 2.1, v = p(t, a, 1.1, 'recorrido'); c = c.map((n, j) => mix(n, q[j], v)); if (v === 1) on = i; });
      if (foco >= 0) { c = g.P[foco]; on = foco; }
      const hay = (t > 2.2 || foco >= 0) && !(est && foco < 0);
      g.x.setAttribute('d', `M${x0} ${c[1]}H${x0 + w}`); g.y.setAttribute('d', `M${c[0]} ${y0}V${y0 + h}`); ver(g.x, hay); ver(g.y, hay);
      g.o.textContent = hay ? `x ${String(Math.round(c[0])).padStart(4, '0')}  y ${String(Math.round(c[1])).padStart(4, '0')}` : `x ${String(Math.round(est ? 0 : fx)).padStart(4, '0')}  y 0000`;
      g.b.forEach((e, i) => { const v = est || foco === i ? 1 : p(t, 2 * (g.P[i][0] - x0) / w * .8 + .2, .2, 'llegada'); e.style.setProperty('--v', v); e.classList.toggle('on', i === on); const l = est ? 1 : i === on ? (foco === i ? 1 : p(t, 3.3 + i * 2.1, .5)) : 0; e.firstChild.style.setProperty('--v', l); });
    }
  });

  /* Visor */
  const V = $('#visor'), M = $('#v-media'); let cual = 0, origen, raf;
  const li = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`, enl = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  function mostrar(i) {
    cual = (i + LUGARES.length) % LUGARES.length; const l = LUGARES[cual]; cancelAnimationFrame(raf); $('video', M)?.pause(); V.scrollTop = 0;
    $('#v-ley').textContent = `5.${cual + 2} / ${l.video ? 'Video' : 'Foto'}`; $('#v-dim').textContent = `${l.w} × ${l.h}`; $('#v-titulo').textContent = l.n; V.style.setProperty('--prop', l.w / l.h);
    $('#v-datos').innerHTML = li('Muestra', l.alt) + li('Autor', l.autor) + li('Licencia', enl(l.lic, l.licu)) + li('Fuente', enl(l.fuente, l.url)) + li('Cambios', l.cambio);
    const caja = $('#v-mando'); caja.innerHTML = '';
    if (l.foto) { M.innerHTML = `<img src="media/${l.foto}.webp" width="${l.w}" height="${l.h}" alt="${l.alt}">`; return; }
    M.innerHTML = `<video poster="media/${l.video}.webp" width="${l.w}" height="${l.h}" muted loop playsinline aria-label="${l.alt}"><source src="media/${l.video}.mp4" type="video/mp4"><source src="media/${l.video}.webm" type="video/webm"></video>`;
    const v = $('video', M); v.muted = true; const c = mando(caja, l.n);
    const b = () => { c.play.innerHTML = v.paused ? ICO.play : ICO.pausa; c.play.setAttribute('aria-label', v.paused ? 'Reproducir' : 'Pausar'); }; b(); v.onplay = v.onpause = b;
    const andar = () => v.play().catch(() => {});
    c.play.onclick = () => v.paused ? andar() : v.pause(); c.otra.onclick = () => { v.currentTime = 0; andar(); }; c.rango.oninput = () => { v.pause(); if (v.duration) v.currentTime = c.rango.value / 1000 * v.duration; };
    const reloj = () => { if (v.duration) { if (!v.paused) c.rango.value = v.currentTime / v.duration * 1000; c.hora.textContent = `${coma(v.currentTime)} / ${coma(v.duration)} s`; } raf = requestAnimationFrame(reloj); }; reloj();
    if (!quieto) andar();
  }
  window.abrirVisor = (i, b) => { origen = b; const r = b.getBoundingClientRect(); V.style.setProperty('--ox', r.left + 14 + 'px'); V.style.setProperty('--oy', r.top + 14 + 'px'); pz.pausa(); mostrar(i); V.showModal(); document.documentElement.style.overflow = 'hidden'; };
  V.addEventListener('close', () => { cancelAnimationFrame(raf); M.innerHTML = ''; document.documentElement.style.overflow = ''; origen?.focus(); foco = -1; pz.pintar(); });
  $('#v-cerrar').onclick = () => V.close(); $('#v-ant').onclick = () => mostrar(cual - 1); $('#v-sig').onclick = () => mostrar(cual + 1);
  V.addEventListener('keydown', e => { if (e.target.type === 'range') return; if (e.key === 'ArrowRight') mostrar(cual + 1); if (e.key === 'ArrowLeft') mostrar(cual - 1); });
  $('#listaCreditos').innerHTML = LUGARES.map((l, i) => `<li><span class="mono">5.${i + 2}</span><span>${l.alt}, ${l.video ? 'video' : 'foto'}</span><span>${l.autor}, ${enl(l.fuente, l.url)}</span><span>${enl(l.lic, l.licu)}. ${l.cambio}.</span></li>`).join('');
}
