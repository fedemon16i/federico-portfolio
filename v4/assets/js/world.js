/* The two 3D moments of the page: the opening board and the Blockchain world. Three.js r128, all geometry made here. */
window.WORLD = (() => {
  if (!window.THREE) return null;
  try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return null; } catch (e) { return null; }
  const T3 = THREE, still = matchMedia('(prefers-reduced-motion:reduce)');
  const lin = c => new T3.Color(c).convertSRGBToLinear(), mat = (c, o) => new T3.MeshStandardMaterial({ color: lin(c), roughness: .82, metalness: 0, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T3.Mesh(g, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  const box = (w, h, d, c, x, y, z) => mesh(new T3.BoxGeometry(w, h, d), c, x, y, z);
  const cyl = (r, R, h, c, x, y, z, n = 28) => mesh(new T3.CylinderGeometry(r, R, h, n), c, x, y, z);
  const ball = (r, c, x, y, z) => mesh(new T3.SphereGeometry(r, 26, 18), c, x, y, z);
  const rr = (w, h, r) => { const s = new T3.Shape(), a = -w / 2, b = -h / 2; s.moveTo(a + r, b); s.lineTo(a + w - r, b); s.quadraticCurveTo(a + w, b, a + w, b + r); s.lineTo(a + w, b + h - r); s.quadraticCurveTo(a + w, b + h, a + w - r, b + h); s.lineTo(a + r, b + h); s.quadraticCurveTo(a, b + h, a, b + h - r); s.lineTo(a, b + r); s.quadraticCurveTo(a, b, a + r, b); return s; };
  // A rounded plate. Standing: thickness on z. Lying: call flat().
  const plate = (w, h, t, r, c) => { const g = new T3.ExtrudeGeometry(rr(w - .06, h - .06, r), { depth: t, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -t / 2); return mesh(g, c); };
  const flat = (w, d, t, r, c, x = 0, y = 0, z = 0) => { const p = plate(w, d, t, r, c); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); return p; };
  const group = (...a) => { const g = new T3.Group(); a.forEach(x => g.add(x)); return g; };
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; t.anisotropy = 4; return t; };
  const pin = (s = 1, c = '#d8232a') => { const g = group(mesh(new T3.ConeGeometry(.2, .55, 24), c, 0, .28, 0), ball(.26, c, 0, .66, 0), ball(.11, '#ffffff', 0, .7, .19)); g.children[0].rotation.x = Math.PI; g.scale.setScalar(s); return g; };
  function person(top, hair, skin, beard) {
    const g = new T3.Group(), body = group(cyl(.15, .2, .44, top, 0, .5, 0), ball(.15, top, 0, .72, 0));
    const hd = group(ball(.18, skin, 0, 0, 0), mesh(new T3.SphereGeometry(.195, 24, 14, 0, 6.3, 0, 1.25), hair, 0, .03, -.035)); hd.position.y = 1.0;
    if (beard) { const b = mesh(new T3.SphereGeometry(.19, 24, 12, 0, 6.3, 1.95, 1.2), hair, 0, 0, .008); hd.add(b); }
    hd.add(ball(.02, '#17151a', -.06, .02, .175), ball(.02, '#17151a', .06, .02, .175));
    const L = cyl(.065, .065, .32, '#4b5160', -.085, .16, 0), R = cyl(.065, .065, .32, '#4b5160', .085, .16, 0);
    const a = cyl(.05, .05, .36, top, -.23, .56, 0), b = cyl(.05, .05, .36, top, .23, .56, 0); a.rotation.z = -.25; b.rotation.z = .25;
    g.add(body, hd, L, R, a, b); g.arms = [a, b]; return g;
  }
  function stage(host, o = {}) {
    const r = new T3.WebGLRenderer({ antialias: true, alpha: !!o.alpha, powerPreference: 'low-power' });
    r.outputEncoding = T3.sRGBEncoding; r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFSoftShadowMap; r.domElement.setAttribute('aria-hidden', 'true'); host.prepend(r.domElement);
    const scene = new T3.Scene(), hemi = new T3.HemisphereLight('#ffffff', lin(o.ground || '#cfc8d8'), .62), sun = new T3.DirectionalLight('#fff3e2', .68);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0012; sun.shadow.normalBias = .03; scene.add(hemi, sun, sun.target);
    return { r, scene, sun, hemi };
  }
  // Draw only while the canvas is on screen and the tab is visible.
  function loop(el, frame) {
    let on = false, raf = 0, last = 0;
    const go = t => { raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; frame(dt); if (on && !document.hidden && !still.matches) raf = requestAnimationFrame(go); };
    const kick = () => { if (!raf && on) raf = requestAnimationFrame(go); };
    new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; kick(); }, { rootMargin: '80px' }).observe(el); document.addEventListener('visibilitychange', kick); still.addEventListener('change', kick);
    return kick;
  }

  /* ================= opening board ================= */
  const COL = { ey: '#ffe600', chek: '#7a3be0', customs: '#e05c4a', blockchain: '#22d4c8', darwoft: '#ff8fcb' };
  const cardTex = () => tex(640, 404, x => { x.fillStyle = '#33204f'; x.fillRect(0, 0, 640, 404); x.scale(2.9, 2.9); x.fillStyle = '#7a4bd6'; x.fill(new Path2D('M0 0H26V139H0zM26 60L86 0H124L52 72 119 139H81L26 84Z')); x.font = '800 27px "Funnel Display",sans-serif'; x.fillStyle = '#fff'; x.fillText('che', 144, 34); x.fillStyle = '#ffc531'; x.fillText('K', 144 + x.measureText('che').width, 34); x.fillStyle = '#e8402c'; x.beginPath(); x.arc(178, 112, 12, 0, 7); x.fill(); x.fillStyle = '#ffb02ee0'; x.beginPath(); x.arc(193, 112, 12, 0, 7); x.fill(); });
  const OBJ = {
    ey() { const D = '#22211d', g = group(box(1.1, .95, .8, D, -.12, .5, -.2), cyl(.1, .1, .5, D, -.5, 1.2, -.35), cyl(.1, .1, .75, D, -.2, 1.3, -.35)); for (let i = 0; i < 6; i++) g.add(box(.24, .18, .03, i === 1 ? '#ffffff' : '#ffe600', -.42 + i % 3 * .3, .74 - (i / 3 | 0) * .27, .21)); g.add(box(1.5, .1, .34, D, .1, .14, .56)); g.boxes = [0, 1, 2].map(i => { const b = group(box(.26, .26, .26, '#ffffff', 0, 0, 0), box(.06, .27, .27, D, 0, 0, 0)); b.position.set(0, .33, .56); g.add(b); return b; }); g.tick = t => g.boxes.forEach((b, i) => { b.position.x = -.5 + ((t * .28 + i / 3) % 1) * 1.25; }); g.tick(.1); return g; },
    chek() { const f = new T3.MeshStandardMaterial({ map: cardTex(), roughness: .5 }), c = mesh(new T3.BoxGeometry(1.45, .915, .045), [0, 0, 0, 0, 1, 1].map((a, i) => i > 3 ? f : mat('#33204f'))); c.position.y = .95; const g = group(c, cyl(.42, .5, .16, '#4c1b9c', 0, .14, 0), cyl(.05, .05, .3, '#4c1b9c', 0, .36, 0)); g.tick = t => { c.rotation.y = .55 + Math.sin(t * .9) * .5; c.position.y = .98 + Math.sin(t * 1.4) * .05; }; g.tick(0); return g; },
    customs() { const car = group(box(.86, .2, .42, '#17706e', 0, .2, 0), box(.46, .2, .37, '#bfe6e3', -.04, .4, 0)); [[-.26, .2], [.26, .2], [-.26, -.2], [.26, -.2]].forEach(([x, z]) => { const w = cyl(.1, .1, .08, '#17151a', x, .11, z); w.rotation.x = Math.PI / 2; car.add(w); }); const arm = new T3.Group(); for (let i = 0; i < 6; i++) arm.add(box(.2, .06, .06, i % 2 ? '#e05c4a' : '#ffffff', -.1 - i * .2, 0, 0)); arm.position.set(.42, .48, .18); const g = group(box(.5, .8, .5, '#ffffff', .62, .46, -.36), box(.64, .1, .64, '#2f4f86', .62, .9, -.36), box(.3, .28, .02, '#9fc6f5', .62, .58, -.1), box(1.86, .02, .62, '#4a4650', 0, .075, .44), box(.1, .46, .1, '#ffd34d', .44, .3, .16), arm, car); car.position.set(-.4, 0, .46); g.tick = t => { const p = t % 6 / 6, k = Math.min(1, Math.max(0, (p - .3) * 6)) * (p < .85 ? 1 : (1 - p) / .15); arm.rotation.z = -k * 1.15; car.position.x = -.45 + Math.min(1, Math.max(0, (p - .45) * 3)) * .85 * (p < .85 ? 1 : (1 - p) / .15); }; g.tick(0); return g; },
    blockchain() { const g = new T3.Group(), H = [.3, .72, .42, .95, .24, .55, .38, .66, .3]; g.add(flat(1.6, 1.6, .04, .1, '#e8f4ef', 0, .09, 0)); H.forEach((h, i) => { if (i !== 4) g.add(box(.36, h, .36, '#ffffff', -.5 + i % 3 * .5, .1 + h / 2, -.5 + (i / 3 | 0) * .5)); }); const p = pin(.95); p.position.y = .12; g.add(p); g.tick = t => { p.position.y = .14 + Math.abs(Math.sin(t * 1.6)) * .22; }; g.tick(.4); return g; },
    darwoft() { const a = plate(1.15, .8, .08, .12, '#ffffff'), b = plate(1.15, .8, .08, .12, '#b3246f'), line = (w, y, c) => { const l = plate(w, .09, .03, .03, c); l.position.set(-.42 + w / 2, y, .07); return l; }; a.add(line(.55, .2, '#b3246f'), line(.8, .02, '#e8d9e2'), line(.68, -.16, '#e8d9e2')); b.add(line(.4, .2, '#ffffff'), line(.8, .02, '#d768a2')); const g = group(a, b); g.rotation.y = .5; g.tick = t => { const k = .5 + Math.sin(t * .9) * .5; a.position.set(.08, .72, .2); b.position.set(-.1 - k * .3, .9 + k * .16, -.12 - k * .12); b.rotation.z = k * .14; }; g.tick(1); return g; }
  };
  function board(host, onPick) {
    const { r, scene, sun } = stage(host, { alpha: true }), cam = new T3.OrthographicCamera(-5, 5, 4, -4, .1, 60), ids = Object.keys(COL), tiles = [], hits = [];
    const floor = new T3.Mesh(new T3.PlaneGeometry(40, 40), new T3.ShadowMaterial({ opacity: .2 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.32; floor.receiveShadow = true; scene.add(floor);
    ids.forEach(id => { const o = OBJ[id](), t = group(flat(2.14, 2.14, .26, .32, COL[id], 0, -.1, 0), o); t.userData = { id, o, lift: 0, v: 0, up: 0 }; t.traverse(x => { x.userData.tile = t; }); scene.add(t); tiles.push(t); hits.push(t); });
    const me = person('#4b4658', '#33241d', '#c98f63', true); me.scale.setScalar(1.05); scene.add(me);
    const WIDE = [[-3.6, 1.2], [-1.2, -1.2], [0, 2.4], [1.2, -3.6], [2.4, 0]], TALL = [[-2.4, 0], [0, -2.4], [0, 0], [0, 2.4], [2.4, 0]];
    const seat = i => { const p = tiles[i].position; return new T3.Vector3(p.x + .86, .04, p.z - .02); };
    let at = 0, from = 0, hop = 1, wait = 1.4, t = 0, mx = 0, my = 0, w = 0, h = 0, hover = null, order = [0, 1, 2, 4, 3];
    const size = () => { w = host.clientWidth; h = host.clientHeight; if (!w || !h) return; const tall = w / h < 1.15; (tall ? TALL : WIDE).forEach(([x, z], i) => tiles[i].position.set(x, 0, z)); order = tall ? [0, 1, 2, 4, 3] : [0, 1, 3, 4, 2]; const vw = tall ? 6.7 : 9.9, vh = tall ? 7.6 : 6.5, k = Math.max(vw / w, vh / h); cam.left = -w * k / 2; cam.right = w * k / 2; cam.top = h * k / 2; cam.bottom = -h * k / 2; cam.updateProjectionMatrix(); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.setSize(w, h, false); me.position.copy(seat(at)); draw(0); };
    sun.position.set(-5, 9, 4); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 26 });
    function draw(dt) {
      t += dt; cam.position.set(9 + mx * 1.1, 9 - my * .7, 9 - mx * 1.1); cam.lookAt(0, .25, 0);
      tiles.forEach(x => { const u = x.userData; u.o.tick(t); u.up = u === hover ? .22 : 0; u.v += ((u.up - u.lift) * 130 - u.v * 13) * dt; u.lift += u.v * dt; x.position.y = u.lift; });
      if (dt) { wait -= dt; if (hop >= 1 && wait < 0) { from = at; at = order[(order.indexOf(at) + 1) % order.length]; hop = 0; } }
      if (hop < 1) { hop = Math.min(1, hop + dt * 1.5); const a = seat(from), b = seat(at); me.position.lerpVectors(a, b, hop); me.position.y += Math.sin(hop * Math.PI) * 1.25; me.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); me.arms[0].rotation.z = -.25 - Math.sin(hop * Math.PI) * 2; me.arms[1].rotation.z = .25 + Math.sin(hop * Math.PI) * 2; if (hop === 1) { tiles[at].userData.v = -1.5; wait = 1.9; } }
      else { me.position.y = .04 + tiles[at].userData.lift; me.rotation.y += (.78 - me.rotation.y) * Math.min(1, dt * 6); if (!dt) me.rotation.y = .78; }
      r.render(scene, cam);
    }
    const kick = loop(host, draw), ray = new T3.Raycaster(), v = new T3.Vector2();
    const pick = e => { const b = r.domElement.getBoundingClientRect(); v.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(v, cam); const x = ray.intersectObjects(hits, true)[0]; return x && x.object.userData.tile.userData; };
    r.domElement.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = r.domElement.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - .5; my = (e.clientY - b.top) / b.height - .5; hover = pick(e) || null; r.domElement.style.cursor = hover ? 'pointer' : ''; });
    r.domElement.addEventListener('pointerleave', () => setTimeout(() => { hover = null; }, 70));
    r.domElement.addEventListener('click', e => { const u = pick(e); if (u) onPick(u.id); });
    new ResizeObserver(size).observe(host); size();
    return { hover(id) { hover = id ? tiles.find(x => x.userData.id === id).userData : null; kick(); } };
  }

  /* ================= Blockchain world: a room, a map, a city, a place ================= */
  function world(host, img) {
    const { r, scene, sun, hemi } = stage(host, { ground: '#e6b8b0' }), cam = new T3.PerspectiveCamera(38, 1.23, .1, 120), ROOM = lin('#c9606b'), SKY = lin('#a9e2ec');
    scene.background = ROOM.clone(); sun.position.set(-7, 14, 8); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    /* the map: 12 by 8, drawn once, and the city stands on the same streets */
    const W = 12, H = 8, shore = z => -3.5 + Math.sin(z * .8 + 1) * .55, parks = [[1, 1], [4, 3], [5, 3], [2, 5]], lots = [];
    const mapTex = tex(1536, 1024, x => {
      const S = 128, X = a => (a + W / 2) * S, Z = a => (a + H / 2) * S; x.fillStyle = '#f1f0e6'; x.fillRect(0, 0, 1536, 1024);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 7; j++) { const a = -3.6 + i * 1.2, b = -4 + j * 1.15, park = parks.some(p => p[0] === i && p[1] === j); x.fillStyle = park ? '#bfe3a2' : '#e4e2d6'; x.fillRect(X(a) + 13, Z(b) + 13, 1.2 * S - 26, 1.15 * S - 26); if (!park) lots.push([a, b]); }
      x.strokeStyle = '#ffffff'; x.lineWidth = 20; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(X(-3.6 + i * 1.2), 0); x.lineTo(X(-3.6 + i * 1.2), 1024); x.stroke(); } for (let j = 0; j < 8; j++) { x.beginPath(); x.moveTo(0, Z(-4 + j * 1.15)); x.lineTo(1536, Z(-4 + j * 1.15)); x.stroke(); }
      x.strokeStyle = '#ffd866'; x.lineWidth = 15; x.beginPath(); x.moveTo(X(-3.3), 0); x.bezierCurveTo(X(0), Z(-1), X(-1.5), Z(2), X(4), Z(4.2)); x.stroke();
      x.fillStyle = '#5cc0ee'; x.beginPath(); x.moveTo(0, 0); for (let z = -4; z <= 4.01; z += .1) x.lineTo(X(shore(z)), Z(z)); x.lineTo(0, 1024); x.fill(); x.strokeStyle = '#f7e6b8'; x.lineWidth = 16; x.beginPath(); for (let z = -4; z <= 4.01; z += .1) x.lineTo(X(shore(z)), Z(z)); x.stroke();
    });
    const ground = new T3.Mesh(new T3.PlaneGeometry(W, H), new T3.MeshStandardMaterial({ map: mapTex, roughness: .9 })); ground.rotation.x = -Math.PI / 2; ground.position.y = .101; ground.receiveShadow = true;
    const city = group(flat(W + .5, H + .5, .16, .35, '#17151a', 0, -.02, 0), ground);
    const B = []; lots.forEach(([a, b]) => { const n = rnd() < .5 ? 2 : 1, tall = Math.exp(-((a - .8) ** 2 + (b + .6) ** 2) / 5); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const w = (.86 / n) * (.8 + rnd() * .15), d = .36 * (.85 + rnd() * .2), h = .16 + rnd() * .38 + tall * 1.5 * rnd(), x = a + .17 + .86 / n * (i + .5), z = b + .16 + .42 * (j + .5); if (x - w / 2 > shore(z) + .25 && x < 5.8 && z < 3.85) B.push({ x, z, w, d, h, delay: Math.hypot(x - 1, z) * .1 }); } });
    const towers = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 1), mat('#ffffff', { roughness: .7 }), B.length), M = new T3.Matrix4(), Q = new T3.Quaternion(), V = new T3.Vector3(), S = new T3.Vector3(), C = new T3.Color(); towers.castShadow = towers.receiveShadow = true;
    B.forEach((b, i) => towers.setColorAt(i, C.set(['#ffffff', '#f3f1ee', '#dfe5ec', '#ffd9cf'][i % 4]).convertSRGBToLinear())); city.add(towers);
    const spring = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(9 * t);
    const grow = g => { B.forEach((b, i) => { const k = Math.max(.001, spring((g - b.delay) / 1.1)), h = b.h * k; M.compose(V.set(b.x, .1 + h / 2, b.z), Q, S.set(b.w, h, b.d)); towers.setMatrixAt(i, M); }); towers.instanceMatrix.needsUpdate = true; };
    const SPOT = new T3.Vector3(1.2, .1, .6), pins = [], addPin = (x, z, s, live) => { const p = pin(s); p.position.set(x, .1, z); p.userData = { age: live ? 0 : 9, live }; city.add(p); pins.push(p); return p; };
    addPin(-2.1, 1.75, .8); addPin(3.6, -2.85, .8); addPin(2.4, 2.9, .8);
    const mine = addPin(SPOT.x, SPOT.z, 1.15, true); mine.visible = false;
    const ring = new T3.Mesh(new T3.RingGeometry(.34, .44, 40), new T3.MeshBasicMaterial({ color: lin('#d7ff00'), transparent: true })); ring.rotation.x = -Math.PI / 2; ring.position.copy(SPOT).setY(.13); city.add(ring);
    /* the room around the map, after the original screen: pink walls, a blue screen, a wooden desk and a stool */
    const room = group(box(60, .4, 40, '#b04d5a', 0, -8.4, 0), box(60, 34, .6, '#d9737b', 0, 6, -11), box(19, .7, 13, '#eeb27c', 0, -.62, .6), box(18.4, 7, 1, '#d99460', 0, -4.5, -4));
    const scr = plate(13, 7.4, .5, .7, '#3f57a5'); scr.position.set(-1.5, 7.4, -9.9); const face = plate(9.4, 5.6, .1, .5, '#79a6dc'); face.position.set(-1, 7.4, -9.5); room.add(scr, face, cyl(2.4, 2.4, .8, '#f0a3a6', 8.5, -3.4, 10.5, 40), cyl(1.6, 2, 5, '#c25762', 8.5, -6, 10.5, 40), box(3, 9, .5, '#e58d8f', 10.5, 7, -10.4), box(3, .5, .8, '#f6c0bd', 10.5, 9, -10), box(3, .5, .8, '#f6c0bd', 10.5, 6.4, -10));
    /* the place: another world inside the pin */
    const place = new T3.Group(); place.visible = false; place.position.y = 200;
    place.add(cyl(6, 5.2, .8, '#8fd06d', 0, -.4, 0, 60), cyl(5.2, 1.6, 2.6, '#a9764f', 0, -2.1, 0, 40), cyl(1.9, 1.9, .06, '#f2dfb0', 0, .02, .4, 40));
    [[-3.6, -2.2, 1.3], [-4.5, .6, 1], [3.9, -1.9, 1.35], [4.5, 1.1, .95], [-2, -4.2, 1.1], [1.8, -4.3, 1.25], [-3.3, 2.9, .8]].forEach(([x, z, s], i) => { const t = group(cyl(.12, .16, .9, '#8a5a3c', 0, .45, 0, 10), ball(.72, i % 2 ? '#3f9b5b' : '#57b56a', 0, 1.45, 0), ball(.5, i % 2 ? '#4fae69' : '#6cc67d', .35, 1.85, .1)); t.position.set(x, 0, z); t.scale.setScalar(s); place.add(t); });
    const mat1 = flat(1.1, 2.2, .05, .12, '#7a3be0', 0, .08, .5); mat1.rotation.z = Math.PI / 2; const yogi = person('#ff8fcb', '#3b2419', '#e3ae87'); yogi.position.set(0, .1, .5); yogi.scale.setScalar(1.7); yogi.children[2].rotation.x = yogi.children[3].rotation.x = -1.35; yogi.children[2].position.set(-.14, .1, .16); yogi.children[3].position.set(.14, .1, .16); yogi.children[0].position.y = yogi.children[1].position.y - 1 - .22; yogi.children[1].position.y = .78; yogi.arms.forEach((a, i) => { a.rotation.z = i ? 2.7 : -2.7; a.position.y = .75; a.position.x = i ? .16 : -.16; }); place.add(mat1, yogi);
    const pics = [], load = new T3.TextureLoader().load(img + 'bc-feed.webp', () => kick()); for (let i = 0; i < 6; i++) { const t = load.clone(); t.encoding = T3.sRGBEncoding; t.repeat.set(123 / 375, 119 / 812); t.offset.set((i % 3 * 125 + 1) / 375, 1 - (571 + (i / 3 | 0) * 123) / 812); pics.push(t); const p = group(plate(1.7, 1.7, .08, .12, '#ffffff'), new T3.Mesh(new T3.PlaneGeometry(1.5, 1.5), new T3.MeshBasicMaterial({ map: t }))); p.children[1].position.z = .08; const a = -1.25 + i * .5; p.position.set(Math.sin(a) * 4.7, 2.5 + (i % 2) * .75, -Math.cos(a) * 3.4); p.lookAt(0, 2.4, 9); p.userData.y = p.position.y; place.add(p); pics[i].panel = p; }
    load.image || new T3.ImageLoader().load(img + 'bc-feed.webp', im => { pics.forEach(t => { t.image = im; t.needsUpdate = true; }); kick(); });
    scene.add(city, room, place);
    const veil = host.querySelector('.veil');

    const SHOT = [ // camera position, target
      [[0, 11, 22], [0, 1.4, -2]], [[-5.5, 8.2, 11.2], [.2, -.2, .2]], [[3.6, 3.7, 6.4], [1.1, .5, .5]], [[0, 203.6, 10.6], [0, 201.6, 0]], [[-7.5, 10.4, 12.6], [1.2, -.6, .6]]];
    const pos = new T3.Vector3(), tgt = new T3.Vector3(), p1 = new T3.Vector3(), t1 = new T3.Vector3(), off = new T3.Vector3(); let beat = -1, g = 0, spin = 0, spinTo = 0, t = 0, here = 0, swap = 0, playing = false;
    const setPlace = v => { place.visible = v; city.visible = room.visible = !v; scene.background.copy(v ? SKY : ROOM); hemi.groundColor.copy(lin(v ? '#9fd08f' : '#d99a90')); sun.target.position.y = v ? 200 : 0; sun.position.y = v ? 214 : 14; };
    const aim = () => { const [a, b] = SHOT[beat], k = Math.max(1, 1.05 / cam.aspect); t1.fromArray(b); p1.fromArray(a).sub(t1).multiplyScalar(k); off.copy(p1).applyAxisAngle(V.set(0, 1, 0), spin); p1.copy(t1).add(off); };
    function frame(dt) {
      t += playing ? dt : dt * .35; spin += (spinTo - spin) * Math.min(1, dt * 6); aim(); const k = dt ? 1 - Math.exp(-dt * 2.3) : 1;
      if (swap > 0) { swap -= dt; if (swap <= .45 && place.visible !== (beat === 3)) { setPlace(beat === 3); pos.copy(p1); if (beat === 3) pos.z += 7, pos.y += 3; tgt.copy(t1); } }
      if (swap <= .45 || !dt) { pos.lerp(p1, k); tgt.lerp(t1, k); } else { V.copy(mine.position).setY(.9); if (beat === 3) { pos.lerp(V, k * .9); tgt.lerp(V, k * 2); } }
      cam.position.copy(pos); cam.lookAt(tgt);
      const want = beat >= 1 ? 3 : 0; if (g !== want) { g = dt ? (want > g ? Math.min(3, g + dt) : Math.max(0, g - dt * 3)) : want; grow(g); }
      ring.visible = beat === 2; const q = (t * .8) % 1; ring.scale.setScalar(.6 + q * 2); ring.material.opacity = 1 - q;
      pins.forEach((p, i) => { p.visible = p.userData.live ? (p === mine ? beat >= 2 : beat >= 1) : true; if (p.userData.live && p.visible) { p.userData.age += dt || 9; const a = Math.max(0, p.userData.age - (p === mine ? .7 : 0)) * 1.4, f = a < .5 ? 1 - a * a * 4 : Math.abs(Math.sin((a - .5) * 7)) * Math.exp(-(a - .5) * 4) * .35; p.position.y = .1 + f * 5; } else if (p === mine) p.userData.age = 0; p.lookAt(cam.position.x, p.position.y, cam.position.z); });
      pics.forEach((x, i) => { x.panel.position.y = x.panel.userData.y + Math.sin(t * 1.1 + i) * .1; }); yogi.position.y = .1 + Math.sin(t * 1.6) * .03;
      r.render(scene, cam);
    }
    const kick = loop(host, frame), size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w) return; cam.aspect = w / h; cam.updateProjectionMatrix(); r.setPixelRatio(Math.min(1.75, devicePixelRatio)); r.setSize(w, h, false); if (beat >= 0) frame(0.0001); };
    grow(0);
    const api = {
      beat(n, cut) { const was = beat; beat = n; if (n !== 2 && n !== 4 && n !== 3) mine.userData.age = 0; aim(); const cross = (was === 3) !== (n === 3) && was >= 0; if (was < 0 || cut || still.matches) { setPlace(n === 3); pos.copy(p1); tgt.copy(t1); swap = 0; mine.userData.age = 9; frame(0); } else if (cross) { swap = 1.05; if (veil) { veil.classList.remove('go'); void veil.offsetWidth; veil.classList.add('go'); } } kick(); },
      play(v) { playing = v; },
      plant(x, z) { const p = addPin(x, z, .95, true); if (pins.length > 14) city.remove(pins.splice(4, 1)[0]); if (still.matches) { p.userData.age = 9; frame(0); } kick(); },
      turn(d) { spinTo = Math.max(-1.1, Math.min(1.1, spinTo + d)); if (still.matches) { spin = spinTo; frame(0); } kick(); },
      get beatNow() { return beat; }
    };
    let down = null, moved = 0; const el = r.domElement, ray = new T3.Raycaster(), v2 = new T3.Vector2(); el.style.touchAction = 'pan-y';
    el.addEventListener('pointerdown', e => { down = e.clientX; moved = 0; }); el.addEventListener('pointermove', e => { if (down === null) return; const d = e.clientX - down; down = e.clientX; moved += Math.abs(d); api.turn(-d * .006); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, () => { down = null; }));
    el.addEventListener('click', e => { if (moved > 6 || beat < 1 || beat === 3) return; const b = el.getBoundingClientRect(); v2.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(v2, cam); const h = ray.intersectObject(ground)[0]; if (h && h.point.x > shore(h.point.z)) { api.plant(h.point.x, h.point.z); host.dispatchEvent(new CustomEvent('planted')); } });
    new ResizeObserver(size).observe(host); size();
    return api;
  }
  return { board, world, still };
})();
