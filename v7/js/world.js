/* The only 3D of the page: the city and the places of Blockchain 3D. Three.js r128 (MIT). All geometry is made here. */
window.WORLD = null;
window.makeWorld = () => {
  if (!window.THREE) return null;
  const T = THREE; let R;
  let host = null, mode = '', st = {}, act = null, raf = 0, last = 0, clock = 0, dirty = 2, playT = 0, area = null;
  try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: !!window.SNAP }); } catch (e) { return null; }
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .9;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.domElement.setAttribute('aria-hidden', 'true');
  const C = c => new T.Color(c).convertSRGBToLinear(), V = (x, y, z) => new T.Vector3(x, y, z);
  const M = (c, o) => new T.MeshStandardMaterial({ color: C(c), roughness: .85, ...o });
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const add = (g, geo, mat, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const rr = (w, h, r) => { const s = new T.Shape(), a = -w / 2, b = -h / 2; s.moveTo(a + r, b); s.lineTo(a + w - r, b); s.quadraticCurveTo(a + w, b, a + w, b + r); s.lineTo(a + w, b + h - r); s.quadraticCurveTo(a + w, b + h, a + w - r, b + h); s.lineTo(a + r, b + h); s.quadraticCurveTo(a, b + h, a, b + h - r); s.lineTo(a, b + r); s.quadraticCurveTo(a, b, a + r, b); return s; };
  const slab = (w, d, t, r) => { const g = new T.ExtrudeGeometry(rr(w, d, r), { depth: t, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 8 }); g.rotateX(-Math.PI / 2); return g; };

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 120), hemi = new T.HemisphereLight(0xffffff, 0x8899a0, .75), sun = new T.DirectionalLight(0xfff0dc, 1.55);
  sun.position.set(9, 15, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 45 }); sun.shadow.normalBias = .04; sun.shadow.radius = 3;
  scene.add(hemi, sun);

  /* Buildings: instanced boxes. The windows are drawn in the shader, from world position. */
  const night = { value: 0 }, bmat = M('#ffffff', { roughness: .7 });
  bmat.onBeforeCompile = s => {
    s.uniforms.night = night;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(instanceMatrix*vec4(position,1.)).xyz;vN2=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vN2;uniform float night;float hs(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat w=0.;vec2 q=vec2(0.);if(abs(vN2.y)<.5){q=vec2((abs(vN2.x)>.5?vP.z:vP.x)*5.,vP.y*4.4);vec2 f=fract(q);w=step(.26,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.8);diffuseColor.rgb*=mix(1.,.5,w*(1.-night*.4));}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.72,.36)*w*night*step(.62,hs(floor(q)))*1.1;');
  };
  const trees = (g, list) => {
    const trunk = new T.InstancedMesh(new T.CylinderGeometry(.035, .06, .5, 6), M('#6a5140'), list.length), blob = new T.InstancedMesh(new T.IcosahedronGeometry(.34, 1), M('#ffffff', { flatShading: true }), list.length * 3), m = new T.Matrix4(), q = new T.Quaternion();
    list.forEach(([x, y, z, s], i) => {
      m.compose(V(x, y + .22 * s, z), q, V(s, s, s)); trunk.setMatrixAt(i, m);
      [[0, .72, 0, 1], [.2, .56, .1, .72], [-.17, .55, -.12, .66]].forEach(([a, b, c, k], j) => { m.compose(V(x + a * s, y + b * s, z + c * s), q, V(s * k, s * k * 1.08, s * k)); blob.setMatrixAt(i * 3 + j, m); blob.setColorAt(i * 3 + j, C(['#5f9a6b', '#76ad6f', '#4d8763'][(i + j) % 3])); });
    });
    trunk.castShadow = blob.castShadow = blob.receiveShadow = true; g.add(trunk, blob);
  };

  const city = new T.Group(); scene.add(city);
  const cars = [], CELL = 2.3;
  (() => {
    add(city, slab(23, 23, .3, 1.2), '#7f8d92', 0, -.36, 0).castShadow = false;
    const box = [], tr = [], N = 4;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      const x = i * CELL, z = j * CELL, park = (i === -2 && j >= -1 && j <= 1) || (i === 2 && j === 3), plaza = i === 0 && j === 1;
      add(city, slab(1.8, 1.8, .05, .16), park ? '#a9c79c' : plaza ? '#e6dfd2' : '#d9dcd5', x, 0, z).castShadow = false;
      if (park) { for (let k = 0; k < 6; k++) tr.push([x - .65 + rnd() * 1.3, .05, z - .65 + rnd() * 1.3, .7 + rnd() * .5]); continue; }
      if (plaza) { tr.push([x - .6, .05, z - .6, .8], [x + .6, .05, z + .6, .8]); continue; }
      const near = 1 - Math.min(1, Math.hypot(i - .5, j + 1.5) / 5), low = j >= 0 && i > -2 ? .16 : j >= 0 ? .4 : 1, n = rnd() > (low < .3 ? 1 : .55) ? 1 : 2;
      if (n === 1) { const h = 1 + near * 3.8 * (.5 + rnd()) * low; box.push([x, h / 2, z, 1.4, h, 1.4]); if (h > 2) box.push([x, h + .35, z, .9, .7, .9], [x + .2, h + .8, z, .25, .3, .25]); }
      else for (let k = 0; k < 4; k++) { const h = .42 + rnd() * (.8 + near * 2.2) * low, a = x + (k % 2 ? .4 : -.4), b = z + (k > 1 ? .4 : -.4); box.push([a, h / 2, b, .7, h, .7]); }
      if (rnd() > .5) tr.push([x + .84, .05, z + .84, .55]);
    }
    const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), bmat, box.length), m = new T.Matrix4(), q = new T.Quaternion();
    box.forEach(([x, y, z, w, h, d], i) => { m.compose(V(x, y + .05, z), q, V(w, h, d)); im.setMatrixAt(i, m); im.setColorAt(i, C(['#f1e9db', '#d98f72', '#e9ddc8', '#8fb0b5', '#f4f1ea', '#c9d3d2', '#e3b98f'][(i * 5 + (i >> 2)) % 7])); });
    im.castShadow = im.receiveShadow = true; city.add(im); trees(city, tr);
    const cg = slab(.17, .34, .1, .05);
    for (let i = 0; i < 16; i++) { const o = add(city, cg, ['#22d4c8', '#33393c', '#f2f2f0', '#e05c4a'][i % 4], 0, .02, 0), ax = i % 2, lane = (Math.floor(rnd() * 8) - 4 + .5) * CELL; cars.push({ o, ax, lane: lane + (i % 4 < 2 ? .12 : -.12), d: i % 4 < 2 ? 1 : -1, t: rnd() * 20, v: .7 + rnd() * .7 }); if (!ax) o.rotation.y = Math.PI / 2; }
  })();

  /* The point of interest: a pin and the post that stands on it. */
  const P = V(.5 * CELL, .04, .5 * CELL), poi = new T.Group(); poi.position.copy(P); city.add(poi);
  const pinMat = M('#22d4c8', { roughness: .4 }), pin = new T.Group(); poi.add(pin);
  add(pin, new T.SphereGeometry(.24, 28, 20), pinMat, 0, .78, 0); add(pin, new T.ConeGeometry(.18, .62, 28), pinMat, 0, .36, 0).rotation.x = Math.PI; add(pin, new T.SphereGeometry(.1, 20, 14), '#ffffff', 0, .8, .17);
  const rings = [0, 1].map(() => { const r = new T.Mesh(new T.RingGeometry(.4, .46, 48), new T.MeshBasicMaterial({ color: C('#22d4c8'), transparent: true, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = .03; poi.add(r); return r; });
  const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return { c, x: c.getContext('2d'), t }; };
  const flatPlane = (w, h, r) => { const g = new T.ShapeGeometry(rr(w, h, r), 10), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; };
  const post = new T.Group(); post.position.y = 2.15; poi.add(post);
  const pt = canvasTex(400, 520), postMat = new T.MeshBasicMaterial({ map: pt.t, toneMapped: false });
  const back = add(post, new T.ExtrudeGeometry(rr(1.86, 2.38, .17), { depth: .07, bevelEnabled: false, curveSegments: 10 }), '#0f1615', 0, 0, -.09); post.add(new T.Mesh(flatPlane(1.74, 2.26, .13), postMat));

  const IMG = [1, 2, 3, 4, 5, 6, 'dive', 'party', 'dinner'].map(i => { const m = new Image(); m.onload = () => { postKey = ''; panels.forEach(p => draw(p, 0)); kick(); }; if (!window.SNAP) m.src = i > 0 ? 'img/m' + i + '.webp' : 'media/' + i + '.webp'; return m; });
  /* The real clips (js/credits.js). Each one loads when it is first shown, and plays only with motion on. */
  const CLIP = {}, clip = n => { if (still.matches || window.SNAP || +n < 7) return IMG[n - 1]; const v = CLIP[n] ||= (() => { const v = document.createElement('video'), f = ['dive', 'party', 'dinner'][n - 7]; v.muted = v.loop = v.playsInline = true; ['mp4', 'webm'].forEach(e => { const q = document.createElement('source'); q.src = 'media/' + f + '.' + e; q.type = 'video/' + e; v.append(q); }); return v; })(); if (v.paused) v.play().catch(() => {}); return v.readyState > 1 ? v : IMG[n - 1]; };
  const hush = () => Object.values(CLIP).forEach(v => v.pause());
  const cover = (x, im, a, b, w, h, k = 1) => { const iw = im.videoWidth || im.naturalWidth, ih = im.videoHeight || im.naturalHeight; if (!iw) { x.fillStyle = '#2f6f69'; x.fillRect(a, b, w, h); return; } const s = Math.max(w / iw, h / ih) * k, u = w / s, v = h / s; x.drawImage(im, (iw - u) / 2, (ih - v) / 2, u, v, a, b, w, h); };
  const tri = (x, a, b, r) => { x.beginPath(); x.moveTo(a - r * .6, b - r); x.lineTo(a + r, b); x.lineTo(a - r * .6, b + r); x.fill(); };
  let postKey = '';
  function drawPost(s) {
    const key = s.ph + s.look + s.col; if (key === postKey) return; postKey = key; const { x, t } = pt, reel = s.look === 'reel';
    x.fillStyle = '#fff'; x.fillRect(0, 0, 400, 520); cover(x, clip(+s.ph || 7), reel ? 0 : 0, reel ? 0 : 62, 400, reel ? 520 : 380);
    x.font = '600 22px Sora,sans-serif';
    if (reel) { if (+s.ph < 7) { x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.arc(200, 260, 56, 0, 7); x.fill(); x.fillStyle = '#fff'; tri(x, 206, 260, 24); } x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(24, 490, 352, 6); x.fillStyle = '#fff'; x.fillRect(24, 490, 130, 6); }
    else { x.fillStyle = COLS[+s.col || 0]; x.beginPath(); x.arc(36, 31, 17, 0, 7); x.fill(); x.fillStyle = '#161a1a'; x.fillText('My place', 64, 38); x.beginPath(); const h = (a, b, r) => { x.moveTo(a, b + r); x.bezierCurveTo(a - 2.2 * r, b - r * .6, a - r, b - 1.9 * r, a, b - r * .7); x.bezierCurveTo(a + r, b - 1.9 * r, a + 2.2 * r, b - r * .6, a, b + r); }; h(38, 482, 14); x.fill(); x.fillStyle = '#c4cac9'; x.fillRect(74, 472, 210, 12); }
    t.needsUpdate = true;
  }
  const COLS = ['#22d4c8', '#e05c4a', '#f4c842', '#a08cff'];

  /* Two places. Each one is a world with six screens. */
  const place = new T.Group(); scene.add(place);
  const park = new T.Group(), museum = new T.Group(); place.add(park, museum);
  const island = (g, top, side) => { add(g, new T.CylinderGeometry(7, 6.7, .5, 72), top, 0, -.27, 0); add(g, new T.CylinderGeometry(6.7, 5.4, 1.1, 72), side, 0, -1.05, 0); };
  const terrain = [], build = [];
  island(park, '#93bd84', '#8b7460'); island(museum, '#e4dfd4', '#a39b8e');
  { const pond = add(park, new T.CylinderGeometry(1.5, 1.5, .04, 48), M('#4fa9b8', { roughness: .15, metalness: .1 }), -3.6, .0, 3.2); pond.scale.x = 1.5; pond.castShadow = false;
    add(park, new T.TorusGeometry(4.55, .42, 2, 90), '#e6dcc6', 0, -.03, 0).rotation.x = -Math.PI / 2;
    [['#e05c4a', -1.3, 1.3], ['#f4c842', 0, .6], ['#5a78d1', 1.3, 1.3], ['#f3f0ea', 0, 2.3]].forEach(([c, x, z]) => add(park, slab(.62, 1.5, .04, .08), c, x, 0, z));
    const tr = []; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283 + rnd() * .1, r = 5.6 + rnd() * .9; if (Math.sin(a) < .72 && Math.hypot(Math.cos(a) * r + 3.6, Math.sin(a) * r - 3.2) > 2.4) tr.push([Math.cos(a) * r, 0, Math.sin(a) * r, 1.1 + rnd() * 1.1]); }
    const tg = new T.Group(); park.add(tg); trees(tg, tr); build.push(tg);
    const wood = M('#b98a5e'); [-1.7, 1.7].forEach(x => [-3.2, -4.7].forEach(z => add(tg, new T.BoxGeometry(.14, 2.5, .14), wood, x, 1.25, z))); for (let i = 0; i < 9; i++) add(tg, new T.BoxGeometry(.1, .14, 2.1), wood, -1.9 + i * .475, 2.56, -3.95); [-3.2, -4.7].forEach(z => add(tg, new T.BoxGeometry(4.2, .14, .14), wood, 0, 2.45, z));
    const mg = new T.Group(); museum.add(mg); build.push(mg); const st = M('#f5f1e8');
    add(mg, slab(8.4, 2.6, .18, .1), st, 0, 0, -4.2); add(mg, slab(7.8, 2.2, .18, .1), st, 0, .2, -4.2);
    for (let i = 0; i < 7; i++) { add(mg, new T.CylinderGeometry(.2, .24, 2.9, 24), st, -3.3 + i * 1.1, 1.85, -3.5); add(mg, new T.BoxGeometry(.56, .14, .56), st, -3.3 + i * 1.1, 3.34, -3.5); }
    add(mg, new T.BoxGeometry(7.6, .5, 2.2), st, 0, 3.66, -4.2); add(mg, new T.BoxGeometry(7.1, 2.9, .2), M('#d9705f'), 0, 1.85, -5.1);
    const ped = new T.Shape([[-3.9, 0], [3.9, 0], [0, 1.15]].map(p => new T.Vector2(...p))); add(mg, new T.ExtrudeGeometry(ped, { depth: 2.1, bevelEnabled: false }), st, 0, 3.91, -5.25);
    add(mg, slab(1.5, 1.5, .5, .1), '#33302c', 0, 0, .9); add(mg, slab(.9, .9, .3, .06), '#7a4f32', 0, .56, .9);
    const pts = []; for (let i = 0; i < 16; i++) { const k = i / 15; pts.push(new T.Vector2(.07 + Math.pow(k, 2.6) * .85, k * 1.5)); } const horn = add(mg, new T.LatheGeometry(pts, 48), M('#d9a441', { side: T.DoubleSide, roughness: .28, metalness: .55 }), 0, 1.15, .7); horn.rotation.x = .75;
    const tr2 = []; for (let i = 0; i < 9; i++) { const a = .3 + i * .32; if (i !== 4 && i !== 3 && i !== 5) tr2.push([Math.cos(a) * 6, 0, Math.sin(a) * 6, 1.1]); } trees(mg, tr2); }

  const SC = ['Feed', 'Reel', 'Routine', 'Media', 'About', 'Pin'], AT = [[-4.2, .9], [-2.6, -1.2], [0, -2], [2.6, -1.2], [4.2, .9], [0, 3.4]];
  const panels = SC.map((n, i) => { const g = new T.Group(), k = canvasTex(300, 400), pinn = n === 'Pin'; g.position.set(AT[i][0], 0, AT[i][1]); g.rotation.y = -AT[i][0] * .157; place.add(g);
    if (pinn) { const a = new T.Group(), mt = M('#e05c4a', { roughness: .4 }); add(a, new T.SphereGeometry(.34, 28, 20), mt, 0, 1.15, 0); add(a, new T.ConeGeometry(.26, .9, 28), mt, 0, .5, 0).rotation.x = Math.PI; add(a, new T.SphereGeometry(.14, 20, 14), '#ffffff', 0, 1.18, .25); g.add(a); g.pin = a; }
    else { add(g, new T.ExtrudeGeometry(rr(1.72, 2.24, .14), { depth: .08, bevelEnabled: false, curveSegments: 8 }), '#141b1b', 0, 1.62, -.1); const f = new T.Mesh(flatPlane(1.6, 2.12, .1), new T.MeshBasicMaterial({ map: k.t, toneMapped: false })); f.position.y = 1.62; g.add(f); add(g, new T.CylinderGeometry(.04, .04, .6, 10), '#141b1b', 0, .28, -.05); add(g, new T.CylinderGeometry(.3, .34, .07, 28), '#141b1b', 0, .03, -.05); }
    return Object.assign(k, { n, g }); });
  function draw(p, t) {
    if (p.n === 'Pin') return; const { x, n } = p, m = place.visible && museum.visible;
    x.fillStyle = '#111716'; x.fillRect(0, 0, 300, 400); x.fillStyle = '#f0f5f4'; x.font = '600 24px Sora,sans-serif';
    if (n === 'Feed') { x.save(); x.beginPath(); x.rect(0, 58, 300, 342); x.clip(); const o = (t * 26) % 98; for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) cover(x, IMG[(r * 2 + c + Math.floor(t * 26 / 98) * 2) % 9], 6 + c * 98, 60 + r * 98 - o, 92, 92); x.restore(); x.fillText('Feed', 16, 38); }
    if (n === 'Reel') { cover(x, t ? clip(m ? 8 : +st.ph > 6 ? +st.ph : 7) : IMG[m ? 7 : 6], 0, 0, 300, 400); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, 330, 300, 70); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(16, 380, 268, 5); x.fillStyle = '#fff'; x.fillRect(16, 380, 268 * ((t % 7) / 7), 5); if (!t) { x.beginPath(); x.arc(150, 200, 40, 0, 7); x.fill(); x.fillStyle = '#111716'; tri(x, 155, 200, 18); } x.fillStyle = '#fff'; x.fillText('Reel', 16, 362); }
    if (n === 'Routine') { x.fillText('Routine', 16, 38); ['Warm up', 'Stretching', 'Cool down'].forEach((q, i) => { const y = 64 + i * 108, k = Math.max(0, Math.min(1, (t % 6) / 2 - i)); x.fillStyle = '#222b2a'; x.fillRect(14, y, 272, 94); x.fillStyle = '#f0f5f4'; x.fillText(q, 30, y + 40); x.fillStyle = '#3a4645'; x.fillRect(30, y + 62, 240, 8); x.fillStyle = '#22d4c8'; x.fillRect(30, y + 62, 240 * k, 8); }); }
    if (n === 'Media') { const i = Math.floor(t / 1.6) % 6; cover(x, IMG[i], 0, 0, 300, 330); for (let c = 0; c < 6; c++) { x.fillStyle = c === i ? '#22d4c8' : '#3a4645'; x.beginPath(); x.arc(80 + c * 28, 366, 7, 0, 7); x.fill(); } }
    if (n === 'About') { cover(x, IMG[m ? 5 : 0], 0, 0, 300, 150); x.fillText('About', 16, 192); x.fillStyle = '#4b5857'; [260, 240, 262, 180].forEach((w, i) => x.fillRect(16, 216 + i * 26, w * (t ? Math.min(1, Math.max(0, (t % 5) * 1.4 - i * .5)) : 1), 10)); x.fillStyle = '#22d4c8'; x.fillRect(16, 338, 268, 42); }
    p.t.needsUpdate = true;
  }
  panels.forEach(p => draw(p, 0));
  const sel = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.95, 2.5, .3)), new T.LineBasicMaterial({ color: C('#22d4c8') })); place.add(sel);
  const gz = new T.Group(); [[1, 0, 0, '#ff5b52'], [0, 1, 0, '#7fd13b'], [0, 0, 1, '#4d8dff']].forEach(([x, y, z, c]) => gz.add(new T.ArrowHelper(V(x, y, z), V(0, 0, 0), 1.2, C(c), .28, .16))); place.add(gz);
  const grid = new T.GridHelper(40, 40, C('#6a6a6a'), C('#565656')); grid.position.y = -1.7; place.add(grid);

  /* Camera: an orbit that eases to the target of each mode. */
  const VIEW = { city: [V(0, .6, 0), 21, .92, .7], pin: [V(P.x, -.2, P.z), 9, .95, .5], post: [V(P.x, .6, P.z), 10, 1.12, .4], place: [V(0, .3, 0), 19, 1.12, .25], unity: [V(0, .6, 0), 17, 1.1, .35] };
  let vt = 0; const o = { t: V(0, 1, 0), r: 30, phi: .7, th: 1.2 }, u = { th: 0, phi: 0 };
  const skies = {}, sky = n => skies[n] ||= (() => { const k = canvasTex(4, 256), g = k.x.createLinearGradient(0, 0, 0, 256); (n ? ['#08111f', '#152a42', '#3b4a63', '#6f5f6c'] : ['#7fb4d3', '#b5d5df', '#efe3cf', '#f6dcc0']).forEach((c, i) => g.addColorStop(i / 3 * .85, c)); k.x.fillStyle = g; k.x.fillRect(0, 0, 4, 256); return k.t; })();
  const dark = () => { const a = document.documentElement.dataset.theme; return a ? a === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
  function light() {
    const n = (mode === 'unity' ? !!st.night : dark()), u3 = mode === 'unity'; night.value = n ? 1 : 0; const bg = u3 ? (n ? '#26282b' : '#4a4e52') : n ? '#2a3a50' : '#dfe3dc';
    scene.background = u3 ? C(bg) : sky(n); scene.fog = u3 ? null : new T.Fog(C(bg), 22, 60); hemi.intensity = n ? .34 : .72; hemi.color = C(n ? '#86a6cc' : '#ffffff'); sun.intensity = n ? .5 : 1.5; sun.color = C(n ? '#9fc0ff' : '#ffefd8');
  }
  function goal() {
    const v = VIEW[mode] || VIEW.city; let [t, r, phi, th] = v;
    if (mode === 'unity') { const i = playing(); if (i > -1) { const p = panels[i].g; t = V(p.position.x, 1.5, p.position.z); r = 6.2; phi = 1.35; th = p.rotation.y; } }
    const a = R.domElement.clientWidth / R.domElement.clientHeight; return [t, r * (a > 1 ? (mode === 'unity' ? .95 : .8) : 1), phi, th];
  }
  const playing = () => st.play ? Math.floor(playT / 2.4) % 6 : SC.indexOf(st.sel);
  function size() { if (!host) return; const w = host.offsetWidth, h = host.offsetHeight; if (!w || !h) return; R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.setSize(w, h, false); const s = mode === 'unity' && host.parentNode.querySelector('.scr:last-child .us'); area = s ? [s.offsetLeft, h - s.offsetTop - s.offsetHeight, s.offsetWidth, s.offsetHeight] : [0, 0, w, h]; cam.aspect = area[2] / area[3]; cam.fov = cam.aspect < 1 ? 42 : 34; cam.updateProjectionMatrix(); dirty = 2; }
  let acc = 0;
  function frame(t) {
    raf = 0; if (!host) return; if (!area) { size(); if (!area) return kick(); } const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const calm = still.matches; if (!calm) clock += dt; if (st.play) playT += dt;
    const [gt, gr, gp, gth] = goal(), k = calm ? 1 : 1 - Math.exp(-dt * 2.6);
    o.t.lerp(gt, k); o.r += (gr - o.r) * k; o.phi += (gp + u.phi - o.phi) * k; const sway = calm || drag ? 0 : Math.sin(clock * .16) * (mode === 'city' || mode === 'place' ? .3 : .08); o.th += (gth + u.th + sway - o.th) * k;
    cam.position.set(o.t.x + o.r * Math.sin(o.phi) * Math.sin(o.th), o.t.y + o.r * Math.cos(o.phi), o.t.z + o.r * Math.sin(o.phi) * Math.cos(o.th)); cam.lookAt(o.t);
    if (city.visible) {
      cars.forEach(c => { const p = ((c.t + clock * c.v * c.d) % 20 + 20) % 20 - 10; c.ax ? c.o.position.set(c.lane, .02, p) : c.o.position.set(p, .02, c.lane); });
      rings.forEach((r, i) => { const f = calm ? .5 : (clock * .55 + i * .5) % 1; r.scale.setScalar(.6 + f * 2.2); r.material.opacity = (1 - f) * .9; });
      const up = mode === 'post' && st.look !== 'icon'; post.scale.setScalar(post.scale.x + ((up ? 1 : .001) - post.scale.x) * (calm ? 1 : 1 - Math.exp(-dt * 7))); post.visible = post.scale.x > .01; post.rotation.y = o.th; post.position.y = 2.35 + (calm ? 0 : Math.sin(clock * 1.6) * .05); if (up && post.visible && +st.ph > 6 && !calm && clock - vt > .07) { vt = clock; postKey = ''; drawPost(st); } pin.position.y = calm ? 0 : Math.abs(Math.sin(clock * 1.8)) * (mode === 'pin' ? .12 : 0);
    } else {
      const i = mode === 'unity' ? playing() : -1; acc += dt; panels[5].g.pin.position.y = calm ? 0 : Math.abs(Math.sin(clock * 2)) * .18;
      panels.forEach((p, j) => p.g.visible = !st['x' + p.n] && !(window.SNAP && SNAP.clean)); build.forEach((b, j) => b.visible = !st['x' + (j ? 'Building' : 'Trees')]);
      if (acc > .09 && !calm) { acc = 0; mode === 'unity' ? i > -1 && draw(panels[i], clock) : panels.forEach((p, j) => (j + Math.floor(clock * 10)) % 3 === 0 && draw(p, clock)); }
      gz.visible = grid.visible = mode === 'unity'; sel.visible = mode === 'unity' && i > -1; if (i > -1) { const g = panels[i].g; sel.position.set(g.position.x, i === 5 ? .8 : 1.62, g.position.z - (i === 5 ? 0 : .06)); sel.scale.set(i === 5 ? .5 : 1, i === 5 ? .7 : 1, i === 5 ? 3 : 1); sel.rotation.y = g.rotation.y; gz.position.set(g.position.x, .05, g.position.z + .3); } else gz.position.set(0, .05, 0);
    }
    if (mode === 'unity') { R.setScissorTest(false); R.setClearColor(0x2b2b2b); R.setViewport(...area); R.setScissor(...area); R.setScissorTest(true); } else { R.setScissorTest(false); R.setViewport(0, 0, area[2], area[3]); }
    R.render(scene, cam); if (dirty) dirty--; if ((!calm || dirty) && !document.hidden) kick();
  }
  const kick = () => { if (!raf && host) raf = requestAnimationFrame(frame); };
  const ro = new ResizeObserver(() => { size(); kick(); });
  let drag = null; const el = R.domElement;
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, m: 0 }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.m += Math.abs(dx) + Math.abs(dy); u.th -= dx * .008; u.phi = Math.max(-.55, Math.min(.35, u.phi - dy * .005)); dirty = 2; kick(); });
  el.addEventListener('pointerup', e => {
    const tap = drag && drag.m < 6; drag = null; if (!tap || !act) return; const b = el.getBoundingClientRect(), k = b.width / el.offsetWidth, x = (e.clientX - b.left) / k, y = el.offsetHeight - (e.clientY - b.top) / k, ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((x - area[0]) / area[2] * 2 - 1, (y - area[1]) / area[3] * 2 - 1), cam);
    if (mode === 'post' && ray.intersectObject(post, true).length && st.screen === 'live') return act('go reel');
    if (place.visible) { const h = panels.find(p => p.g.visible && ray.intersectObject(p.g, true).length); if (h) act(mode === 'unity' ? 'set play ;set sel ' + h.n : 'set sel ' + h.n + ';go ' + ({ Routine: 'routine', About: 'about', Reel: 'reel' }[h.n] || 'feed')); }
  });
  document.addEventListener('visibilitychange', kick); new MutationObserver(() => { light(); dirty = 2; kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  return {
    show(h, m, s, a) {
      act = a; const fresh = host !== h, was = mode, wasPlace = place.visible; st = s;
      if (!s.play) playT = 0; if (fresh) { host = h; ro.disconnect(); h.append(el); ro.observe(h); }
      mode = m; hush(); city.visible = !['place', 'unity'].includes(m); place.visible = !city.visible; museum.visible = s.place === 'museum'; park.visible = !museum.visible;
      pinMat.color = C(COLS[+s.col || 0]); rings.forEach(r => r.material.color = C(COLS[+s.col || 0])); drawPost(s);
      if (was !== m) { u.th = u.phi = 0; }
      if (wasPlace !== place.visible || !was) { const [t, r, p, th] = goal(); o.t.copy(t); o.r = r * (still.matches ? 1 : 1.6); o.phi = p; o.th = th; }
      light(); size(); kick();
    },
    hide(h) { if (host === h) { host = null; el.remove(); ro.disconnect(); hush(); mode = ''; } },
    snap(m, s, t, r, phi, th) { VIEW[m] = [V(...t), r, phi, th]; mode = ''; this.show(host, m, s, null); const g = goal(); o.t.copy(g[0]); o.r = g[1]; o.phi = g[2]; o.th = g[3]; }
  };
};
