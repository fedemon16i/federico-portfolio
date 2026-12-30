/* The only 3D of the page: the city and the places of Blockchain 3D. Three.js r128 (MIT). All geometry is made here.
   It is drawn like an architect's model: matte card, thin edges, one light, one accent. The points of the map come from js/app-blockchain.js (BCP): each one is a solid token with an icon.
   There are no photos here. A real photo is only in the viewer of a story, and it never shows a person. A ".us" part in the screen says where the map goes,
   so the map can live inside the interface and open from there. */
window.WORLD = null;
/* Three.js r128 (April 2021), from cdnjs, with a fixed version and its hash. It loads only when somebody opens the map.
   The answer is true when the map has just become ready. Without it, the page shows a drawing in the place of the map. */
window.loadWorld = (wait => () => window.WORLD ? Promise.resolve(false) : wait ||= new Promise(r => {
  const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.crossOrigin = 'anonymous';
  s.integrity = 'sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKXnVYdf3hU4JjM8uEhxf9nD1/ey98U3t2vZ0qQ==';
  s.onload = () => { try { window.WORLD = window.makeWorld(); } catch (e) { window.WORLD = null; } r(!!window.WORLD); }; s.onerror = () => r(false); document.head.append(s);
}))();
window.makeWorld = () => {
  if (!window.THREE) return null;
  const T = THREE; let R;
  let host = null, mode = '', st = {}, act = null, raf = 0, last = 0, clock = 0, dirty = 2, playT = 0, area = null, goalA = null, hostW = 0, hostH = 0, ox = 0;
  try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: !!window.SNAP }); } catch (e) { return null; }
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.NoToneMapping;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.domElement.setAttribute('aria-hidden', 'true');
  const C = c => new T.Color(c).convertSRGBToLinear(), V = (x, y, z) => new T.Vector3(x, y, z);
  const M = (c, o) => new T.MeshStandardMaterial({ color: C(c), roughness: 1, metalness: 0, ...o });
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const add = (g, geo, mat, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const rr = (w, h, r) => { const s = new T.Shape(), a = -w / 2, b = -h / 2; s.moveTo(a + r, b); s.lineTo(a + w - r, b); s.quadraticCurveTo(a + w, b, a + w, b + r); s.lineTo(a + w, b + h - r); s.quadraticCurveTo(a + w, b + h, a + w - r, b + h); s.lineTo(a + r, b + h); s.quadraticCurveTo(a, b + h, a, b + h - r); s.lineTo(a, b + r); s.quadraticCurveTo(a, b, a + r, b); return s; };
  const slab = (w, d, t, r) => { const g = new T.ExtrudeGeometry(rr(w, d, r), { depth: t, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 8 }); g.rotateX(-Math.PI / 2); return g; };

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 120), hemi = new T.HemisphereLight(0xffffff, 0xd9d6ce, .6), sun = new T.DirectionalLight(0xffffff, .7);
  sun.position.set(9, 15, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 45 }); sun.shadow.normalBias = .04; sun.shadow.radius = 1;
  scene.add(hemi, sun);

  /* Buildings: instanced boxes. The windows are drawn in the shader, from world position. */
  const night = { value: 0 }, bmat = M('#ffffff');
  bmat.onBeforeCompile = s => {
    s.uniforms.night = night;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(instanceMatrix*vec4(position,1.)).xyz;vN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vN2;uniform float night;float hs(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat w=0.;vec2 q=vec2(0.);if(abs(vN2.y)<.5){q=vec2((abs(vN2.x)>.5?vP.z:vP.x)*5.,vP.y*4.4);vec2 f=fract(q);w=step(.26,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.8);diffuseColor.rgb*=mix(1.,.86,w);}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.9,.74)*w*night*step(.74,hs(floor(q)))*.42;');
  };
  /* thin edges, only in the pavilions. The city has none: its volumes are read by light and shade */
  const edge = new T.LineBasicMaterial({ color: C('#171A1C'), transparent: true, opacity: .42 });
  const edges = (g, box) => { const v = []; box.forEach(([x, y, z, w, h, d]) => { const p = i => [x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2]; [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => v.push(...p(a), ...p(b))); }); const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.add(new T.LineSegments(q, edge)); };
  /* a tree is a sphere on a rod, all of them the same color */
  const trees = (g, list) => {
    const rod = new T.InstancedMesh(new T.CylinderGeometry(.012, .012, .5, 6), M('#5b6468'), list.length), ball = new T.InstancedMesh(new T.SphereGeometry(.26, 24, 16), M('#6f9080'), list.length), m = new T.Matrix4(), q = new T.Quaternion();
    list.forEach(([x, y, z, s], i) => { m.compose(V(x, y + .25 * s, z), q, V(1, s, 1)); rod.setMatrixAt(i, m); m.compose(V(x, y + .62 * s, z), q, V(s, s, s)); ball.setMatrixAt(i, m); });
    ball.castShadow = ball.receiveShadow = rod.castShadow = true; g.add(rod, ball);
  };

  const city = new T.Group(); scene.add(city);
  const CELL = 2.3;
  (() => {
    add(city, slab(23, 23, .3, .04), '#8fa3aa', 0, -.36, 0).castShadow = false;
    const box = [], tr = [], N = 4;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      const x = i * CELL, z = j * CELL, park = (i === -2 && j >= -1 && j <= 1) || (i === 2 && j === 3), plaza = i === 0 && j === 1;
      add(city, slab(1.8, 1.8, .05, .02), park ? '#a9c0ac' : plaza ? '#f4f2ed' : '#d5d6d0', x, 0, z).castShadow = false;
      if (park) { for (let k = 0; k < 6; k++) tr.push([x - .55 + (k % 3) * .55, .05, z - .3 + (k > 2) * .6, .8 + rnd() * .3]); continue; }
      if (plaza) { tr.push([x - .6, .05, z - .6, .8], [x + .6, .05, z + .6, .8]); continue; }
      const near = 1 - Math.min(1, Math.hypot(i - .5, j + 1.5) / 5), low = j >= 0 && i > -2 ? .16 : j >= 0 ? .4 : 1, n = rnd() > (low < .3 ? 1 : .55) ? 1 : 2;
      if (n === 1) { const h = 1 + near * 3.8 * (.5 + rnd()) * low; box.push([x, h / 2, z, 1.4, h, 1.4]); if (h > 2) box.push([x, h + .35, z, .9, .7, .9], [x + .2, h + .8, z, .25, .3, .25]); }
      else for (let k = 0; k < 4; k++) { const h = .42 + rnd() * (.8 + near * 2.2) * low, a = x + (k % 2 ? .4 : -.4), b = z + (k > 1 ? .4 : -.4); box.push([a, h / 2, b, .7, h, .7]); }
      if (rnd() > .5) tr.push([x + .84, .05, z + .84, .55]);
    }
    const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), bmat, box.length), m = new T.Matrix4(), q = new T.Quaternion();
    box.forEach(([x, y, z, w, h, d], i) => { m.compose(V(x, y + .05, z), q, V(w, h, d)); im.setMatrixAt(i, m); im.setColorAt(i, C(['#f4f2ed', '#e3e0d7', '#c4d3d6', '#f4f2ed', '#a9bcc4', '#e3e0d7', '#5d7780'][(i * 5 + (i >> 2)) % 7])); });
    im.castShadow = im.receiveShadow = true; city.add(im); trees(city, tr);
  })();

  /* The point of interest: a pin and the post that stands on it. */
  const P = V(.5 * CELL, .04, .5 * CELL), poi = new T.Group(); poi.position.copy(P); city.add(poi);
  const spotOf = s => P.set((+s.px || .5) * CELL, .04, (+s.pz || .5) * CELL);
  const pinMat = M('#22d4c8'), pin = new T.Group(); poi.add(pin);
  const flag = (g, mat, h = 1, w = .2) => { add(g, new T.CylinderGeometry(.014, .014, h, 8), '#171A1C', 0, h / 2, 0); add(g, new T.BoxGeometry(w, w, w), mat, 0, h + w / 2, 0); };
  flag(pin, pinMat);
  const rings = [0].map(() => { const r = new T.Mesh(new T.RingGeometry(.43, .455, 64), new T.MeshBasicMaterial({ color: C('#17313F'), transparent: true, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = .03; poi.add(r); return r; });
  const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return { c, x: c.getContext('2d'), t }; };
  const flatPlane = (w, h, r) => { const g = new T.ShapeGeometry(rr(w, h, r), 10), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; };
  const post = new T.Group(); post.position.y = 2.15; poi.add(post);
  const pt = canvasTex(400, 520), postMat = new T.MeshBasicMaterial({ map: pt.t, toneMapped: false });
  const back = add(post, new T.BoxGeometry(1.8, 2.32, .05), '#171A1C', 0, 0, -.04); post.add(new T.Mesh(flatPlane(1.74, 2.26, .01), postMat)); add(post, new T.CylinderGeometry(.018, .018, 1.2, 8), '#171A1C', 0, -1.6, -.04);

  /* an icon of the site, drawn on a canvas */
  const PATHS = {}, glyph = (x, name, cx, cy, size, color) => { const ds = PATHS[name] ||= [...ico(name).matchAll(/ d="([^"]+)"/g)].map(m => new Path2D(m[1])); x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(size / 256, size / 256); x.fillStyle = color; ds.forEach(d => x.fill(d)); x.restore(); };
  /* what people left: a token on a rod, with the color and the icon of its kind */
  const TOK = {}, tokMat = k => TOK[k] ||= (() => { const c = canvasTex(128, 128), [, i, bg, fg] = BCK[k]; c.x.fillStyle = bg; c.x.fillRect(0, 0, 128, 128); glyph(c.x, i, 64, 64, 84, fg); c.t.needsUpdate = true; return [new T.MeshBasicMaterial({ map: c.t, toneMapped: false }), M(bg)]; })();
  const stands = BCP.map((p, n) => { const g = new T.Group(), h = p.go ? 1.7 : 1.15 + (n % 3) * .3, [face, body] = tokMat(p.k), head = new T.Group(); g.position.set(p.at[0] * CELL, .04, p.at[1] * CELL); add(g, new T.CylinderGeometry(.022, .022, h, 8), '#171A1C', 0, h / 2, 0); head.position.y = h + .38; g.add(head);
    add(head, new T.BoxGeometry(.8, .8, .16), '#171A1C', 0, 0, -.02); add(head, new T.BoxGeometry(.74, .74, .16), body, 0, 0, .01); const f = new T.Mesh(new T.PlaneGeometry(.74, .74), face); f.position.z = .096; head.add(f); city.add(g); return { p, n, g, head, h, z: 1 }; });
  const here = new T.Mesh(new T.RingGeometry(.4, .47, 48), new T.MeshBasicMaterial({ color: C('#22d4c8') })); here.rotation.x = -Math.PI / 2; here.position.y = .06; city.add(here);
  let postKey = '';
  function drawPost(s) {
    const p = BCP.find(q => q.ph === (+s.ph || 7)) || BCP[2], col = COLS[+s.col || 0], ink = +s.col === 3 ? '#F4F2ED' : '#171A1C', frame = s.look === 'frame', key = [p.n, s.look, s.col].join(); if (key === postKey) return; postKey = key; const { x, t } = pt;
    x.fillStyle = frame ? '#F4F2ED' : col; x.fillRect(0, 0, 400, 520); if (frame) { x.fillStyle = col; x.fillRect(28, 28, 344, 350); }
    glyph(x, BCK[p.k][1], 200, frame ? 203 : 210, 190, ink); x.fillStyle = frame ? '#171A1C' : ink; x.font = '700 34px Sora,sans-serif'; x.textAlign = 'center';
    const w = p.n.split(' '), L = ['']; w.forEach(k => { const n = L.length - 1; if (x.measureText(L[n] + ' ' + k).width > 340) L.push(k); else L[n] = (L[n] + ' ' + k).trim(); }); L.slice(0, 2).forEach((q, i) => x.fillText(q, 200, 436 + i * 42 - (L.length > 1 ? 10 : 0))); x.textAlign = 'left'; t.needsUpdate = true;
  }
  const COLS = ['#22d4c8', '#e05c4a', '#F4F2ED', '#17313F'];

  /* Two places. Each one is a world with six screens. */
  const place = new T.Group(); scene.add(place);
  const park = new T.Group(), museum = new T.Group(); place.add(park, museum);
  const island = (g, top, side) => { add(g, new T.BoxGeometry(14, .24, 13), top, 0, -.14, 0); add(g, new T.BoxGeometry(13.4, .5, 12.4), side, 0, -.51, 0); edges(g, [[0, -.14, 0, 14, .24, 13]]); };
  const terrain = [], build = [];
  island(park, '#dfe3da', '#c9c5ba'); island(museum, '#f1efe9', '#c9c5ba');
  { const pool = add(park, new T.BoxGeometry(5.2, .03, 1.7), '#a9bcc4', -3.6, 0, 4.6); pool.castShadow = false; edges(park, [[-3.6, 0, 4.6, 5.2, .03, 1.7]]);
    [['#17313F', -1.3, 1.3], ['#fbfaf7', 0, .6], ['#fbfaf7', 1.3, 1.3], ['#a9bcc4', 0, 2.3]].forEach(([c, x, z]) => add(park, new T.BoxGeometry(.62, .03, 1.5), c, x, .01, z));
    const tr = []; for (let i = 0; i < 9; i++) tr.push([-6.2 + i * 1.55, 0, -5.8, 1.9 + (i % 3) * .25]); for (let i = 0; i < 5; i++) tr.push([6.3, 0, -4 + i * 1.9, 1.7 + (i % 2) * .3]);
    const tg = new T.Group(); park.add(tg); trees(tg, tr); build.push(tg);
    const card = '#fbfaf7', roof = [[0, 2.75, -4, 6.4, .1, 2.6]]; roof.forEach(([x, y, z, w, h, d]) => add(tg, new T.BoxGeometry(w, h, d), card, x, y, z)); edges(tg, roof); [-3, -1, 1, 3].forEach(x => [-2.9, -5.1].forEach(z => add(tg, new T.CylinderGeometry(.03, .03, 2.7, 10), '#171A1C', x, 1.35, z)));
    /* the museum: a pavilion with a flat roof */
    const mg = new T.Group(); museum.add(mg); build.push(mg);
    const vol = [[0, .09, -4.1, 10, .18, 4], [0, 3.3, -4.1, 10.4, .16, 4.4], [-2.2, 1.7, -5, 4.4, 3.04, .14], [3.4, 1.7, -4.1, .14, 3.04, 3]]; vol.forEach(([x, y, z, w, h, d], i) => add(mg, new T.BoxGeometry(w, h, d), i === 2 ? '#9fb0b8' : card, x, y, z)); edges(mg, vol);
    for (let i = 0; i < 7; i++) add(mg, new T.CylinderGeometry(.035, .035, 3.04, 10), '#171A1C', -4.8 + i * 1.6, 1.7, -2.3);
    const obj = [[0, .3, .9, 1.2, .6, 1.2], [0, .95, .9, .7, .7, .7]]; add(mg, new T.BoxGeometry(1.2, .6, 1.2), card, 0, .3, .9); add(mg, new T.BoxGeometry(.7, .7, .7), '#17313F', 0, .95, .9); edges(mg, obj);
    const tr2 = []; for (let i = 0; i < 6; i++) tr2.push([6.2, 0, -4.4 + i * 1.7, 1.7]); trees(mg, tr2); }

  const SC = ['Feed', 'Reel', 'Routine', 'Media', 'About', 'Pin'], AT = [[-4.2, .9], [-2.6, -1.2], [0, -2], [2.6, -1.2], [4.2, .9], [0, 3.4]];
  const panels = SC.map((n, i) => { const g = new T.Group(), k = canvasTex(300, 400), pinn = n === 'Pin'; g.position.set(AT[i][0], 0, AT[i][1]); g.rotation.y = -AT[i][0] * .157; place.add(g);
    if (pinn) { const a = new T.Group(); flag(a, M('#22d4c8'), 1.3, .28); g.add(a); g.pin = a; }
    else { add(g, new T.BoxGeometry(1.66, 2.18, .05), '#171A1C', 0, 1.62, -.04); const f = new T.Mesh(flatPlane(1.6, 2.12, .01), new T.MeshBasicMaterial({ map: k.t, toneMapped: false })); f.position.y = 1.62; g.add(f); add(g, new T.CylinderGeometry(.018, .018, .56, 8), '#171A1C', 0, .27, -.04); add(g, new T.BoxGeometry(.7, .03, .4), '#171A1C', 0, .02, -.04); }
    return Object.assign(k, { n, g }); });
  function draw(p, t) {
    if (p.n === 'Pin') return; const { x, n } = p, m = place.visible && museum.visible;
    x.fillStyle = '#171A1C'; x.fillRect(0, 0, 300, 400); x.fillStyle = '#f0f5f4'; x.font = '600 24px Sora,sans-serif';
    const box = (p, a, b, w, h) => { const [, i, c, f] = BCK[p.k]; x.fillStyle = c; x.fillRect(a, b, w, h); glyph(x, i, a + w / 2, b + h / 2, Math.min(w, h) * .6, f); };
    if (n === 'Feed') { x.save(); x.beginPath(); x.rect(0, 58, 300, 342); x.clip(); const o = (t * 26) % 98; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) box(BCP[(r * 3 + c + Math.floor(t * 26 / 98) * 3) % 8], 6 + c * 98, 60 + r * 98 - o, 92, 92); x.restore(); x.fillStyle = '#f0f5f4'; x.fillText('Feed', 16, 38); }
    if (n === 'Reel') { box(BCP[m ? 3 : 2], 0, 0, 300, 400); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, 330, 300, 70); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(16, 380, 268, 5); x.fillStyle = '#fff'; x.fillRect(16, 380, 268 * ((t % 7) / 7), 5); x.fillText('Reel', 16, 362); }
    if (n === 'Routine') { x.fillText('Routine', 16, 38); ['Warm up', 'Stretching', 'Cool down'].forEach((q, i) => { const y = 64 + i * 108, k = Math.max(0, Math.min(1, (t % 6) / 2 - i)); x.fillStyle = '#222b2a'; x.fillRect(14, y, 272, 94); x.fillStyle = '#f0f5f4'; x.fillText(q, 30, y + 40); x.fillStyle = '#3a4645'; x.fillRect(30, y + 62, 240, 8); x.fillStyle = '#22d4c8'; x.fillRect(30, y + 62, 240 * k, 8); }); }
    if (n === 'Media') { const i = Math.floor(t / 1.6) % 6; box(BCP[i + 2], 0, 0, 300, 330); for (let c = 0; c < 6; c++) { x.fillStyle = c === i ? '#22d4c8' : '#3a4645'; x.beginPath(); x.arc(80 + c * 28, 366, 7, 0, 7); x.fill(); } }
    if (n === 'About') { box(BCP[m ? 1 : 0], 0, 0, 300, 150); x.fillStyle = '#f0f5f4'; x.fillText('About', 16, 192); x.fillStyle = '#4b5857'; [260, 240, 262, 180].forEach((w, i) => x.fillRect(16, 216 + i * 26, w * (t ? Math.min(1, Math.max(0, (t % 5) * 1.4 - i * .5)) : 1), 10)); x.fillStyle = '#22d4c8'; x.fillRect(16, 338, 268, 42); }
    p.t.needsUpdate = true;
  }
  panels.forEach(p => draw(p, 0));
  const sel = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.95, 2.5, .3)), new T.LineBasicMaterial({ color: C('#22d4c8') })); place.add(sel);
  const gz = new T.Group(); [[1, 0, 0, '#17313F'], [0, 1, 0, '#22d4c8'], [0, 0, 1, '#A6A7A2']].forEach(([x, y, z, c]) => gz.add(new T.ArrowHelper(V(x, y, z), V(0, 0, 0), 1.2, C(c), .28, .16))); place.add(gz);
  const grid = new T.GridHelper(40, 40, C('#A6A7A2'), C('#c9c6bd')); grid.position.y = -1.7; place.add(grid);

  /* Camera: an orbit that eases to the target of each mode. */
  const VIEW = { city: [V(1.6, .4, 2), 22, .84, .62], pin: [V(P.x, .5, P.z), 10, .95, .5], post: [V(P.x, 1.7, P.z), 10.4, 1.14, .4], place: [V(0, .3, 0), 19, 1.12, .25], unity: [V(0, .6, 0), 17, 1.1, .35] };
  const o = { t: V(0, 1, 0), r: 30, phi: .7, th: 1.2 }, u = { th: 0, phi: 0, z: 1 }, picked = () => mode === 'city' && st.screen !== 'shell' && st.pt !== undefined && st.pt !== '' ? stands[+st.pt] : null;
  const dark = () => { const a = document.documentElement.dataset.theme; return a ? a === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
  function light() {
    const n = mode === 'unity' ? !!st.night !== dark() : dark(), bg = n ? '#171A1C' : '#F4F2ED'; night.value = n ? 1 : 0;
    scene.background = new T.Color(bg); /* the clear color is not encoded, so it stays as it is */ scene.fog = mode === 'unity' ? null : new T.Fog(C(bg), 20, 46); edge.color = C(n ? '#F4F2ED' : '#171A1C'); edge.opacity = n ? .14 : .18;
    hemi.intensity = n ? .24 : .46; hemi.color = C(n ? '#c9d6dc' : '#ffffff'); sun.intensity = n ? .3 : .74; rings.forEach(r => r.material.color = C(n ? '#F4F2ED' : '#17313F'));
  }
  function goal() {
    const v = VIEW[mode] || VIEW.city; let [t, r, phi, th] = v;
    if (mode === 'unity') { const i = playing(); if (i > -1) { const p = panels[i].g; t = V(p.position.x, 1.5, p.position.z); r = 6.2; phi = 1.35; th = p.rotation.y; } }
    if (mode === 'city' && st.screen !== 'shell') { const p = picked(); if (p) { t = V(p.g.position.x, p.h * .6 + .9, p.g.position.z); r = 11; } r *= .8 ** (+st.zm || 0); th += (+st.rt || 0) * Math.PI / 4; if (st.up) phi = .06; }
    if (mode === 'city' && st.screen === 'shell') { r = 21; phi = .92; }
    r *= u.z; const a = goalA ? goalA[2] / goalA[3] : 1; return [t, r * (a > 1 ? (mode === 'unity' ? .95 : .8) : 1), phi, th];
  }
  const playing = () => st.play ? Math.floor(playT / 2.4) % 6 : SC.indexOf(st.sel);
  /* where the map goes: the part ".us" of the screen, or all of it. From one screen to the next one, the window opens or closes */
  const lens = () => { cam.aspect = area[2] / area[3]; cam.fov = cam.aspect < 1 ? 42 : 34; if (Math.abs(ox) > .5) cam.setViewOffset(area[2], area[3], ox, 0, area[2], area[3]); else cam.clearViewOffset(); cam.updateProjectionMatrix(); };
  function size() { if (!host) return; const w = host.offsetWidth, h = host.offsetHeight; if (!w || !h) return; const same = w === hostW && h === hostH && area; if (!same) { hostW = w; hostH = h; R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.setSize(w, h, false); } const s = host.parentNode.querySelector('.scr:last-child .us'); goalA = s ? [s.offsetLeft, h - s.offsetTop - s.offsetHeight, s.offsetWidth, s.offsetHeight] : [0, 0, w, h]; if (!same || still.matches) area = [...goalA]; lens(); dirty = 2; }
  let acc = 0;
  function frame(t) {
    raf = 0; if (!host) return; if (!area) { size(); if (!area) return kick(); } const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const calm = still.matches; if (!calm) clock += dt; if (st.play) playT += dt;
    const [gt, gr, gp, gth] = goal(), k = calm ? 1 : 1 - Math.exp(-dt * (picked() || mode === 'city' ? 2.6 : 1.5));
    const panel = hostW > 640 && host.parentNode.querySelector('.scr:last-child .sheet') ? 165 : 0; let mv = 0; area = area.map((v, i) => { const d = goalA[i] - v; if (Math.abs(d) > .6) { mv = 1; return calm ? goalA[i] : v + d * (1 - Math.exp(-dt * 5)); } return goalA[i]; }); if (Math.abs(panel - ox) > .6) { mv = 1; ox = calm ? panel : ox + (panel - ox) * (1 - Math.exp(-dt * 4)); } else ox = panel; if (mv) { lens(); dirty = 2; }
    o.t.lerp(gt, k); o.r += (gr - o.r) * k; o.phi += (gp + u.phi - o.phi) * k; const sway = calm || drag ? 0 : Math.sin(clock * .09) * (mode === 'city' || mode === 'place' ? .22 : .05); o.th += (gth + u.th + sway - o.th) * k;
    cam.position.set(o.t.x + o.r * Math.sin(o.phi) * Math.sin(o.th), o.t.y + o.r * Math.cos(o.phi), o.t.z + o.r * Math.sin(o.phi) * Math.cos(o.th)); cam.lookAt(o.t);
    if (city.visible) {
      const own = mode !== 'city' || !!st.done, pk = picked(); stands.forEach(x => { x.head.rotation.y = o.th; const on = mode === 'city' ? !st.k || st.k === x.p.k : mode === 'pin', z = !on ? .001 : x === pk ? 1.45 : x.n === over ? 1.25 : 1; x.z += (z - x.z) * (calm ? 1 : 1 - Math.exp(-dt * 9)); x.head.scale.setScalar(x.z); x.g.visible = x.z > .02; });
      here.visible = !!pk; if (pk) here.position.set(pk.g.position.x, .06, pk.g.position.z); poi.visible = own; pin.visible = own && mode !== 'post' || st.look === 'icon'; rings[0].visible = mode !== 'city'; label();
      rings.forEach((r, i) => { const f = calm ? .5 : (clock * .22) % 1; r.scale.setScalar(.6 + f * 1.6); r.material.opacity = 1 - f; });
      const up = mode === 'post' && st.look !== 'icon'; post.scale.setScalar(post.scale.x + ((up ? 1 : .001) - post.scale.x) * (calm ? 1 : 1 - Math.exp(-dt * 7))); post.visible = post.scale.x > .01; post.rotation.y = o.th; post.position.y = 2.2;
    } else {
      const i = mode === 'unity' ? playing() : -1; acc += dt;
      panels.forEach((p, j) => p.g.visible = !st['x' + p.n] && !(window.SNAP && SNAP.clean)); build.forEach((b, j) => b.visible = !st['x' + (j ? 'Building' : 'Trees')]);
      if (acc > .09 && !calm) { acc = 0; mode === 'unity' ? i > -1 && draw(panels[i], clock) : panels.forEach((p, j) => (j + Math.floor(clock * 10)) % 3 === 0 && draw(p, clock)); }
      gz.visible = grid.visible = mode === 'unity'; sel.visible = mode === 'unity' && i > -1; if (i > -1) { const g = panels[i].g; sel.position.set(g.position.x, i === 5 ? .8 : 1.62, g.position.z - (i === 5 ? 0 : .06)); sel.scale.set(i === 5 ? .5 : 1, i === 5 ? .7 : 1, i === 5 ? 3 : 1); sel.rotation.y = g.rotation.y; gz.position.set(g.position.x, .05, g.position.z + .3); } else gz.position.set(0, .05, 0);
    }
    R.setScissorTest(false); if (area[2] < hostW - 1 || area[3] < hostH - 1) { R.setClearColor(scene.background, 1); R.clear(); } R.setViewport(...area); R.setScissor(...area); R.setScissorTest(true);
    R.render(scene, cam); if (dirty) dirty--; if ((!calm || dirty) && !document.hidden) kick();
  }
  const kick = () => { if (!raf && host) raf = requestAnimationFrame(frame); };
  const ro = new ResizeObserver(() => { size(); kick(); });
  let drag = null, over = -1, pinch = 0; const el = R.domElement, fingers = new Map(), tip = document.createElement('div'); tip.className = 'wtip'; tip.hidden = true;
  /* the name of the point under the cursor, or of the chosen one */
  function label() { const x = mode === 'city' && (stands[over] || picked()); tip.hidden = !x || x.z < .5 || st.screen === 'shell' && over < 0; if (tip.hidden) return; const v = V(x.g.position.x, x.h + 1.05, x.g.position.z).project(cam); tip.textContent = x.p.n; const a = area[0] + (v.x + 1) / 2 * area[2], b = hostH - area[1] - (v.y + 1) / 2 * area[3]; tip.style.transform = `translate(${a.toFixed(0)}px,${b.toFixed(0)}px) translate(-50%,-100%)`; }
  const ray = new T.Raycaster(), aim = e => { const b = el.getBoundingClientRect(), k = b.width / el.offsetWidth || 1, x = (e.clientX - b.left) / k, y = el.offsetHeight - (e.clientY - b.top) / k; ray.setFromCamera(new T.Vector2((x - area[0]) / area[2] * 2 - 1, (y - area[1]) / area[3] * 2 - 1), cam); };
  const point = () => { const h = stands.filter(x => x.g.visible && x.z > .5).map(x => [x, ray.intersectObject(x.g, true)[0]?.distance]).filter(x => x[1]).sort((a, b) => a[1] - b[1])[0]; return h && h[0]; };
  const near = f => { u.z = Math.max(.45, Math.min(1.5, u.z * f)); dirty = 2; kick(); };
  el.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey && !el.closest('dialog')) return; e.preventDefault(); near(1 + Math.max(-.2, Math.min(.2, e.deltaY * .002))); }, { passive: false });
  el.addEventListener('pointerleave', () => { over = -1; dirty = 2; kick(); }); el.addEventListener('pointercancel', e => { fingers.delete(e.pointerId); drag = null; pinch = 0; });
  el.addEventListener('pointerdown', e => { fingers.set(e.pointerId, e); if (fingers.size > 1) { drag = null; pinch = 0; return; } drag = { x: e.clientX, y: e.clientY, m: 0 }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (fingers.has(e.pointerId)) fingers.set(e.pointerId, e); if (fingers.size > 1) { const [a, b] = [...fingers.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) near(pinch / d); pinch = d; return; }
    if (!drag) { if (mode === 'city' && e.pointerType === 'mouse' && area) { aim(e); const p = point(), n = p ? p.n : -1; if (n !== over) { over = n; el.style.cursor = p ? 'pointer' : ''; dirty = 3; kick(); } } return; } const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.m += Math.abs(dx) + Math.abs(dy); u.th -= dx * .008; u.phi = Math.max(-.55, Math.min(.35, u.phi - dy * .005)); dirty = 2; kick(); });
  el.addEventListener('pointerup', e => {
    fingers.delete(e.pointerId); pinch = 0; const tap = drag && drag.m < 6; drag = null; if (!tap || !act || !area) return; aim(e);
    if (mode === 'city') { const h = point(), ph = st.screen === 'pcity'; if (h) return act('set pt ' + h.n + (ph ? '' : ';go city')); if (st.screen === 'shell') act('set pt ;go city'); return; }
    if (mode === 'pin' && st.screen === 'hold') { const q = ray.ray.intersectPlane(new T.Plane(V(0, 1, 0), 0), V(0, 0, 0)), c = v => Math.max(-3.5, Math.min(3.5, Math.floor(v / CELL) + .5)); return q && act('set px ' + c(q.x) + ';set pz ' + c(q.z)); }
    if (mode === 'post' && ray.intersectObject(post, true).length && st.screen === 'live') return act('go reel');
    if (place.visible) { const h = panels.find(p => p.g.visible && ray.intersectObject(p.g, true).length); if (h) act(mode === 'unity' ? 'set play ;set sel ' + h.n : 'set sel ' + h.n + ';go ' + ({ Routine: 'routine', About: 'about', Reel: 'reel' }[h.n] || 'feed')); }
  });
  document.addEventListener('visibilitychange', kick); new MutationObserver(() => { light(); dirty = 2; kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  return {
    show(h, m, s, a) {
      act = a; const fresh = host !== h, was = mode, wasPlace = place.visible; st = s;
      if (!s.play) playT = 0; if (fresh) { host = h; ro.disconnect(); h.append(el, tip); ro.observe(h); area = null; }
      mode = m; over = -1; tip.hidden = true; spotOf(s); poi.position.copy(P); VIEW.pin[0].set(P.x, .5, P.z); VIEW.post[0].set(P.x, 1.7, P.z); city.visible = !['place', 'unity'].includes(m); place.visible = !city.visible; museum.visible = s.place === 'museum'; park.visible = !museum.visible;
      pinMat.color = C(COLS[+s.col || 0]); drawPost(s);
      if (was !== m) { u.th = u.phi = 0; u.z = 1; }
      if (wasPlace !== place.visible || !was) { const [t, r, p, th] = goal(); o.t.copy(t); o.r = r * (still.matches ? 1 : 1.25); o.phi = p; o.th = th; }
      light(); size(); kick();
    },
    hide(h) { if (host === h) { host = null; el.remove(); tip.remove(); ro.disconnect(); mode = ''; } },
    snap(m, s, t, r, phi, th) { VIEW[m] = [V(...t), r, phi, th]; mode = ''; this.show(host, m, s, null); const g = goal(); o.t.copy(g[0]); o.r = g[1]; o.phi = g[2]; o.th = g[3]; }
  };
};
