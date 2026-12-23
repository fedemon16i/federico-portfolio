/* Interactive scenes for v2. Each one explains a decision, not a screen.
   scene(el, api) -> { demo, stop }. api.sleep rejects once the scene is gone. */
const SCENES = {};
{
  const seg = (items, on = 0) => `<div class="seg" role="group">${items.map((t, i) => `<button type="button" data-k="${i}" aria-pressed="${i === on}">${t}</button>`).join('')}</div>`;
  const press = (box, i) => box.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === i));
  const onSeg = (box, fn) => box.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { press(box, +b.dataset.k); fn(+b.dataset.k); } });
  const money = n => '$' + n.toLocaleString('en-US');
  const again = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

  /* ---------- EY Fabric ---------- */
  SCENES.funnel = (el, { sleep }) => {
    const steps = ['Catalog', 'Service', 'Configure', 'Billing'];
    el.innerHTML = `<div class="s funnel"><p class="q">Three people start a request. Where do they leave?</p>
      <div class="lanes">${steps.map((t, i) => `<button type="button" data-k="${i}">${t}</button>`).join('')}
      <i class="dot" style="--at:0"></i><i class="dot" style="--at:0"></i><i class="dot" style="--at:0"></i></div>
      <p class="say" aria-live="polite">Pick a step.</p></div>`;
    const lanes = el.querySelector('.lanes'), dots = [...el.querySelectorAll('.dot')], say = el.querySelector('.say');
    let busy = false;
    const run = async guess => {
      if (busy) return; busy = true;
      lanes.classList.remove('done'); press(lanes, guess); say.textContent = 'Watching…';
      dots.forEach(d => { d.className = 'dot'; d.style.setProperty('--at', 0); });
      await sleep(350);
      for (const at of [1, 2]) { for (const d of dots) { d.style.setProperty('--at', at); await sleep(140); } await sleep(500); }
      dots[0].classList.add('out'); await sleep(260); dots[1].classList.add('out'); await sleep(300);
      dots[2].style.setProperty('--at', 3); lanes.classList.add('done'); await sleep(300);
      say.innerHTML = (guess === 2 ? 'Right. ' : guess === 3 ? 'The natural guess, but no. ' : 'Not there. ') + '<b>66% left at Configure</b>, before they ever saw billing.';
      busy = false;
    };
    onSeg(lanes, i => run(i).catch(() => {}));
    return { demo: async () => { await sleep(900); await run(3); } };
  };

  SCENES.replay = (el, { sleep }) => {
    el.innerHTML = `<div class="s replay">${seg(['Funnel', 'Replay', 'Interviews'], -1)}
      <div class="card ev"><p class="muted">Three sources, one answer. Open each one.</p></div>
      <dl class="found"><div><dt>Where</dt><dd></dd></div><div><dt>How</dt><dd></dd></div><div><dt>Why</dt><dd></dd></div></dl></div>`;
    const ev = el.querySelector('.ev'), dd = el.querySelectorAll('dd'); let run = 0;
    const open = async i => {
      const me = ++run; again(ev, 'pop');
      if (i === 0) { ev.innerHTML = `<b>Configure</b><div class="bar bad" style="--w:66%"></div><p>66% of people left at this step</p>`; dd[0].textContent = 'At Configure'; }
      if (i === 2) { ev.innerHTML = `<blockquote>“Labels don’t match how we buy.”</blockquote><p class="muted">Interview, anonymized</p>`; dd[2].textContent = 'They did not know what it asked for'; }
      if (i === 1) {
        ev.innerHTML = `<b>Contact person</b><div class="input"><i class="caret"></i><span>Search by name or email</span></div><p><b class="clock">0.0 s</b> without typing</p>`;
        const c = ev.querySelector('.clock');
        for (let t = 0; t <= 8.2; t += .2) { if (me !== run) return; c.textContent = t.toFixed(1) + ' s'; await sleep(38); }
        c.textContent = '8.2 s'; dd[1].textContent = 'Stuck 8.2 s on one field';
      }
    };
    onSeg(el.querySelector('.seg'), i => open(i).catch(() => {}));
    return {};
  };

  SCENES.fixes = el => {
    const F = [['Checklist', 'People met the required fields cold.'], ['Clear label', 'They could not tell whose name it wanted.'], ['Hint', 'The old warning said the same on every step, so nobody read it.'], ['Progress', 'They could not see how much was left.']];
    el.innerHTML = `<div class="s fixes"><div class="card form">
        <p class="fx x0"><b>Before you start</b> Service, admin, billing code</p>
        <div><b>Contact person<span class="fx x1">: who runs this workspace</span></b><div class="input"><span>Search by name or email</span></div></div>
        <p class="old">Please ensure all details are reviewed before submission.</p>
        <p class="fx x2">Active account only. Search by email or alias.</p>
        <div class="fx x3"><div class="bar" style="--w:65%"></div>Step 2 of 3</div></div>
      <div class="chips">${F.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="false">${f[0]}</button>`).join('')}</div>
      <p class="say" aria-live="polite">Turn the fixes on, one by one.</p></div>`;
    const form = el.querySelector('.form'), say = el.querySelector('.say'), on = new Set();
    el.querySelector('.chips').addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if (!b) return; const i = +b.dataset.f, add = !on.has(i);
      on[add ? 'add' : 'delete'](i); b.setAttribute('aria-pressed', add); form.classList.toggle('f' + i, add);
      say.innerHTML = on.size === 4 ? 'All four together: exits here went from <b>66% to 18%</b>.' : add ? F[i][1] : on.size + ' of 4 on.';
    });
    return {};
  };

  SCENES.agents = el => {
    const R = [['Categorize a new item', 'Right category, first try', 'Met', 1], ['Fill the request form', 'No human edits needed', 'One field missing', 0], ['Flag a risky request', 'Ask a person if risk is high', 'Escalated', 1], ['Suggest similar items', 'Fewer duplicates', 'Ignored 3 times', 0]];
    el.innerHTML = `<div class="s agents">${seg(['Status', 'Against its goal'])}<ul class="rows"></ul><p class="say" aria-live="polite"></p></div>`;
    const ul = el.querySelector('.rows'), say = el.querySelector('.say');
    const paint = k => {
      ul.innerHTML = R.map(r => `<li><div><b>${r[0]}</b>${k ? `<span>Goal: ${r[1].toLowerCase()}</span>` : ''}</div><em class="${k ? (r[3] ? 'ok' : 'no') : ''}">${k ? r[2] : 'Finished'}</em></li>`).join('');
      say.textContent = k ? 'Same four tasks. Two of them did not do their job.' : 'Four green lights. Would you trust them?';
    };
    onSeg(el.querySelector('.seg'), paint); paint(0); return {};
  };

  /* ---------- Chek ---------- */
  SCENES.identity = (el, { sleep }) => {
    el.innerHTML = `<div class="s identity">${seg(['Before', 'After'])}<div class="dev"><div class="app-s"></div><div class="ext"></div></div><p class="say" aria-live="polite"></p></div>`;
    const dev = el.querySelector('.dev'), a = el.querySelector('.app-s'), x = el.querySelector('.ext'), say = el.querySelector('.say'), sg = el.querySelector('.seg');
    let after = 0, run = 0;
    const head = '<header>cheK</header>';
    const start = k => {
      after = k; run++; dev.className = 'dev';
      a.innerHTML = head + `<b>Confirm your identity</b><p>One step before your card is active.</p><button type="button" class="btn" data-a="go">Continue</button>`;
      x.innerHTML = `<header>External browser</header><b>Credit bureau verification</b><p>You are on another site now.</p><button type="button" class="btn line" data-a="close">Close</button><button type="button" class="btn line" data-a="stay">Go on</button>`;
      say.textContent = 'You want the card. Press Continue.';
    };
    const act = async w => {
      const me = run;
      if (w === 'go' && !after) { dev.classList.add('gone'); say.textContent = 'You just left Chek. What do you do?'; }
      if (w === 'close') { dev.classList.remove('gone'); a.innerHTML = head + '<b>Card not active</b><p>The request stops here.</p><button type="button" class="btn line" data-a="again">Start over</button>'; say.innerHTML = '<b>34% dropped right here.</b> The step was the problem, not the person.'; }
      if (w === 'stay') say.textContent = 'You kept going. A third of the people did not.';
      if (w === 'again') start(after);
      if (w === 'go' && after) {
        a.innerHTML = head + '<b>Checking your identity</b><div class="bar run"></div><p>You are still in Chek.</p>'; say.textContent = 'Same check, now silent.';
        await sleep(1900); if (me !== run) return;
        a.innerHTML = head + '<b>Your card is active</b><p>You never left the app.</p><button type="button" class="btn line" data-a="again">Start over</button>'; dev.classList.add('ok'); say.innerHTML = 'Onboarding went up <b>15%</b>.';
      }
    };
    onSeg(sg, start); dev.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a).catch(() => {}); });
    start(0);
    return { demo: async () => { press(sg, 0); start(0); await sleep(1500); await act('go'); await sleep(2100); await act('close'); await sleep(2600); press(sg, 1); start(1); await sleep(1200); await act('go'); await sleep(900); } };
  };

  SCENES.credit = el => {
    const T = [['Cutoff', 'What you buy after the cutoff day goes to the next bill.'], ['Due date', 'The last day to pay this bill.'], ['Minimum', 'It keeps the card in order. The rest starts to cost you.']], FULL = 1000000;
    el.innerHTML = `<div class="s credit"><div class="card"><p class="muted">You owe ${money(FULL)}. How much do you pay?</p>
        <output></output><input type="range" min="50000" max="${FULL}" step="50000" value="50000" aria-label="Amount to pay">
        <div class="split"><i></i></div><p class="tell" aria-live="polite"></p></div>
      <div class="chips">${T.map((t, i) => `<button type="button" data-k="${i}" aria-pressed="false">${t[0]}?</button>`).join('')}</div>
      <p class="say" aria-live="polite">Drag it, or ask about a word.</p></div>`;
    const r = el.querySelector('input'), $ = s => el.querySelector(s);
    const paint = () => { const v = +r.value, left = FULL - v; $('output').textContent = money(v); $('.split i').style.width = v / FULL * 100 + '%'; $('.split').classList.toggle('full', !left); $('.tell').innerHTML = left ? `Interest applies on <b>${money(left)}</b>` : '<b>No interest.</b> You owe nothing.'; };
    r.addEventListener('input', paint); onSeg($('.chips'), i => { $('.say').textContent = T[i][1]; }); paint();
    return {};
  };

  SCENES.tokens = el => {
    const C = ['#5b2fb5', '#0a7a5c', '#b3402a'], S = ['Tight', 'Open'];
    el.innerHTML = `<div class="s tokens"><div class="kit card"><div class="mini"><span>Available</span><b>$2,840</b></div><div class="input"><span>Amount</span></div><div class="row"><span class="chip on">This month</span><span class="chip">Last</span></div><div class="row"><span class="b1">Pay</span><span class="b2">Details</span></div></div>
      <div class="ctl"><div class="sw" role="group" aria-label="Color">${C.map((c, i) => `<button type="button" data-k="${i}" style="--c:${c}" aria-label="Color ${i + 1}" aria-pressed="${!i}"></button>`).join('')}</div>
      <label>Radius <input type="range" min="0" max="22" value="10"></label>${seg(S, 1)}</div>
      <p class="say">Change one value. Everything that uses it follows.</p></div>`;
    const k = el.querySelector('.kit'), set = (n, v) => k.style.setProperty(n, v);
    onSeg(el.querySelector('.sw'), i => set('--c', C[i])); onSeg(el.querySelector('.seg'), i => set('--g', i ? '.75em' : '.35em'));
    el.querySelector('input').addEventListener('input', e => set('--r', e.target.value + 'px')); return {};
  };

  SCENES.events = (el, { sleep }) => {
    const hit = new Set(['page']);
    const b = (id, t) => `<button type="button" data-e="${id}">${t}</button>`;
    el.innerHTML = `<div class="s events"><div class="two"><div class="card hub"><div class="t">${b('back', '←')}<span>Credit card</span></div><div class="cc">cheK</div>
        <div class="four">${b('show data', 'Show')}${b('pay card', 'Pay')}${b('block card', 'Block')}${b('more actions', 'More')}</div>
        ${b('available credit', 'Available <i>$1,000,000</i>')}${b('all movements', 'All movements')}
        <div class="half">${b('next bill', 'Bill <i>5 Sep</i>')}${b('due date', 'Due <i>25 Sep</i>')}</div>${b('upcoming dates', 'Upcoming dates')}</div>
      <div class="log"><p><b class="n">1</b> of 11 events</p><ol aria-live="polite"><li><span>page_view</span>card home</li></ol></div></div>
      <p class="say">Tap the card. Every touch answers a question we wrote before launch.</p></div>`;
    const ol = el.querySelector('ol');
    el.querySelector('.hub').addEventListener('click', e => {
      const t = e.target.closest('[data-e]'); if (!t) return; hit.add(t.dataset.e); t.classList.add('hit');
      el.querySelector('.n').textContent = hit.size; ol.insertAdjacentHTML('afterbegin', `<li><span>btn_click</span>${t.dataset.e}</li>`); while (ol.children.length > 5) ol.lastChild.remove();
      if (hit.size === 11) el.querySelector('.say').textContent = 'That is the whole list. Nothing on this screen is a mystery after launch.';
    });
    return { demo: async () => { for (const n of ['due date', 'pay card', 'all movements', 'back']) { await sleep(1500); el.querySelector(`[data-e="${n}"]`).click(); } } };
  };

  /* ---------- DollarCity ---------- */
  SCENES.waits = (el, { sleep }) => {
    const W = [['Filters', 'Filters reset every session', '+8 min before the first video'], ['Tabs', 'Video, data and notes live apart', '3 to 4 tabs per case'], ['Repeats', 'A finished clip looks like a pending one', '+5 min lost to asking twice'], ['Silence', 'No progress, no message', '0 states while it downloads']];
    el.innerHTML = `<div class="s waits"><div class="card demo-w"></div><p class="cost" aria-live="polite"></p>${seg(W.map(w => w[0]))}</div>`;
    const d = el.querySelector('.demo-w'), cost = el.querySelector('.cost'), sg = el.querySelector('.seg'); let run = 0;
    const show = async i => {
      const me = ++run, live = () => me === run; press(sg, i); cost.innerHTML = `<b>${W[i][2]}</b>${W[i][1]}`; again(d, 'pop');
      if (i === 0) {
        d.innerHTML = '<div class="flt"><span>Store</span><b></b></div><div class="flt"><span>Terminal</span><b></b></div><div class="flt"><span>Date</span><b></b></div><p class="muted">New session</p>';
        const f = d.querySelectorAll('.flt b'), v = ['Store 42', 'POS 3', 'Jul 15'], m = d.querySelector('p');
        for (let n = 0; n < 3; n++) { m.textContent = 'Session ' + (n + 1); for (let j = 0; j < 3; j++) for (let c = 1; c <= v[j].length; c++) { if (!live()) return; f[j].textContent = v[j].slice(0, c); await sleep(45); } await sleep(700); if (!live()) return; if (n < 2) { f.forEach(x => x.textContent = ''); m.textContent = 'Session closed. Filters gone.'; await sleep(900); if (!live()) return; } }
      }
      if (i === 1) {
        d.innerHTML = '<div class="win w0"><b>Transactions</b>TX-8821, $47.50</div><div class="win w1"><b>Video</b>CAM-042, 14:22</div><div class="win w2"><b>Notes</b>Flagged, pending</div>';
        for (let n = 0; n < 9; n++) { if (!live()) return; d.dataset.top = n % 3; await sleep(750); }
      }
      if (i === 2) {
        d.innerHTML = '<div class="clip"><b>Store 42, POS 3</b><span>Requested</span></div><div class="clip"><b>Store 42, POS 3</b><span>Requested</span></div><p class="muted">Which one is already on your disk?</p>';
        await sleep(2000); if (!live()) return; d.querySelector('p').textContent = 'The first one. So it gets requested again.'; d.querySelector('.clip').insertAdjacentHTML('afterend', '<div class="clip pop"><b>Store 42, POS 3</b><span>Requested</span></div>');
      }
      if (i === 3) {
        d.innerHTML = '<div class="clip"><b>VID-4421</b><span>Downloading…</span></div><p class="big">Working?</p>';
        for (const t of ['Stuck?', 'Finished?', 'Should I ask again?']) { await sleep(1100); if (!live()) return; d.querySelector('.big').textContent = t; }
      }
    };
    onSeg(sg, i => show(i).catch(() => {})); show(0).catch(() => {});
    return { demo: async () => { for (const i of [0, 1, 2, 3]) { show(i).catch(() => {}); await sleep(i ? 3400 : 5200); } } };
  };

  SCENES.request = (el, { sleep }) => {
    el.innerHTML = `<div class="s request"><div class="two">
      <div class="card old-r"><p class="muted">Before</p><b>VID-4421, Store 42</b><div class="st">Requested</div><button type="button" class="btn line">Request video</button></div>
      <div class="card new-r"><p class="muted">After</p><b>VID-4421, Store 42</b><div class="st"><span>Not requested</span><div class="bar" style="--w:0%"></div></div><button type="button" class="btn">Request video</button></div></div>
      <p class="say" aria-live="polite">Request the same video on both sides.</p></div>`;
    const say = el.querySelector('.say'), ob = el.querySelector('.old-r button'), nb = el.querySelector('.new-r button'), st = el.querySelector('.new-r span'), bar = el.querySelector('.new-r .bar'); let n = 0, k = 0;
    ob.addEventListener('click', () => { n++; say.innerHTML = n === 1 ? 'Did it work? Nothing changed.' : `<b>${n} requests</b> for the same video. The reviewer did nothing wrong.`; });
    nb.addEventListener('click', async () => {
      try {
        if (k === 0) { k = 1; nb.disabled = true; nb.textContent = 'Keep working'; for (let p = 0; p <= 100; p += 4) { st.textContent = `Downloading ${p}%`; bar.style.setProperty('--w', p + '%'); await sleep(70); } st.textContent = 'Ready to play'; nb.textContent = 'Play'; nb.disabled = false; k = 2; say.textContent = 'Not requested, downloading, ready, playing. No need to ask twice.'; }
        else if (k === 2) { st.textContent = 'Playing'; nb.textContent = 'Start over'; k = 3; }
        else { k = 0; st.textContent = 'Not requested'; bar.style.setProperty('--w', '0%'); nb.textContent = 'Request video'; }
      } catch (e) {}
    }); return {};
  };

  /* ---------- Blockchains: a small city drawn on canvas ---------- */
  const city = (cv, o) => {
    const c = cv.getContext('2d'), still = o.reduced; let W = 0, H = 0, raf = 0, dead = false, seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const cam = { yaw: .62, tilt: o.tilt ?? 1, to: o.tilt ?? 1, spin: !still }, pins = [], B = [], S = 100;
    for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) {
      if (x === 1 && (y === 0 || y === 1)) continue; const cx = x * S, cy = y * S, tall = Math.max(0, 1 - Math.hypot(x + 1, y + 1) / 5);
      if (rnd() < .45) { const hw = 17; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.push([cx + dx * 18, cy + dy * 18, hw - 2, hw - 2, 18 + rnd() * 50 + tall * 70 * rnd()]); }
      else B.push([cx, cy, 34, 34, 20 + rnd() * 34 + tall * 130 * rnd()]);
    }
    const P = (x, y, z) => {
      const a = cam.yaw, t = cam.tilt * 1.02, X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a), Z = z * cam.tilt;
      const v = Y * Math.cos(t) + Z * Math.sin(t), d = -Y * Math.sin(t) + Z * Math.cos(t), D = 1150, k = D / (D - d) * Math.max(W / 720, H / 560) * (o.zoom || 1);
      return [W / 2 + X * k, H * (o.cy || .52) - v * k * (1) * 1, k, d];
    };
    const poly = (pts, f) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = f; c.fill(); };
    const quad = (x0, y0, x1, y1, f) => poly([P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0)], f);
    const draw = () => {
      c.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); c.clearRect(0, 0, W, H);
      const E = 450; quad(-E, -E, E, E, '#d6e0e3');
      for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) { const g = x === 1 && (y === 0 || y === 1); quad(x * S - 41, y * S - 41, x * S + 41, y * S + (g && !y ? 59 : 41), g ? '#c9dccb' : '#e6edef'); }
      const sh = 34 * cam.tilt; B.forEach(b => quad(b[0] - b[2] + sh * .4, b[1] - b[3] - sh * .5 * Math.min(1, b[4] / 90), b[0] + b[2] + sh * .5, b[1] + b[3] - sh * .3, 'rgba(60,85,95,.12)'));
      const all = B.map(b => ({ b, d: P(b[0], b[1], 0)[3] })).sort((m, n) => m.d - n.d);
      for (const { b } of all) {
        const [x, y, w, h, z] = b, cs = [[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]], lo = cs.map(q => P(q[0], q[1], 0)), hi = cs.map(q => P(q[0], q[1], z));
        const n = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        if (cam.tilt > .02) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, fy = n[i][0] * Math.sin(cam.yaw) + n[i][1] * Math.cos(cam.yaw); if (fy < 0) { const l = n[i][0] * Math.cos(cam.yaw) - n[i][1] * Math.sin(cam.yaw), s = 196 + Math.round(l * 16); poly([lo[i], lo[j], hi[j], hi[i]], `rgb(${s},${s + 11},${s + 15})`); } }
        poly(hi, '#fbfdfd'); c.strokeStyle = 'rgba(90,115,125,.22)'; c.lineWidth = .75; c.stroke();
      }
      pins.forEach(pin); // always on top: a pin you cannot find is not a place
    };
    const pin = p => {
      const g = P(p.x, p.y, 0), k = g[2] * (p.s ?? 1), up = 46 * k * cam.tilt + 9 * k; c.fillStyle = 'rgba(30,50,60,.22)'; c.beginPath(); c.ellipse(g[0], g[1], 9 * k, 9 * k * (1 - cam.tilt * .5), 0, 0, 7); c.fill();
      c.strokeStyle = '#0b6f70'; c.lineWidth = 2.5 * k; c.beginPath(); c.moveTo(g[0], g[1]); c.lineTo(g[0], g[1] - up); c.stroke();
      c.fillStyle = '#0b6f70'; c.beginPath(); c.arc(g[0], g[1] - up, 12 * k, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(g[0], g[1] - up, 4.5 * k, 0, 7); c.fill(); p.at = [g[0], g[1] - up, 12 * k];
    };
    const tick = () => { if (dead) return; if (cam.spin) cam.yaw += .0011; cam.tilt += (cam.to - cam.tilt) * (still ? 1 : .09); pins.forEach(p => { if (p.s < 1) p.s = Math.min(1, p.s + .07); }); draw(); raf = requestAnimationFrame(tick); };
    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * devicePixelRatio; cv.height = H * devicePixelRatio; if (W) draw(); };
    const ro = new ResizeObserver(size); ro.observe(cv); size(); tick();
    const street = (px, py) => { let best, m = 1e9; for (let i = -4; i < 4; i++) for (let j = -7; j <= 7; j++) for (const q of [[i * S + 50, j * 50], [j * 50, i * S + 50]]) { const a = P(q[0], q[1], 0), d = Math.hypot(a[0] - px, a[1] - py); if (d < m) { m = d; best = q; } } return best; };
    return { cam, pins, P, street, stop: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); } };
  };
  const drag = (cv, m, more = {}) => {
    let x = null; cv.addEventListener('pointerdown', e => { x = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) {} m.cam.spin = false; more.down && more.down(e); });
    cv.addEventListener('pointermove', e => { if (x === null) return; const d = e.clientX - x; if (more.move && more.move(e, d)) return; m.cam.yaw += d * .006; x = e.clientX; });
    const up = e => { if (x === null) return; x = null; more.up && more.up(e); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  };

  SCENES.depth = (el, { sleep, reduced }) => {
    el.innerHTML = `<canvas class="city" role="img" aria-label="A white model of a city with one pin. It tilts from a flat map to a 3D space."></canvas>
      <div class="over"><p class="say" aria-live="polite"></p><label class="pill"><span>Flat</span><input type="range" min="0" max="100" value="0" aria-label="Tilt the map"><span>Space</span></label></div>`;
    const r = el.querySelector('input'), say = el.querySelector('.say'), m = city(el.querySelector('canvas'), { tilt: 0, reduced }); m.pins.push({ x: 100, y: 50, s: 1 });
    const set = v => { m.cam.to = v / 100; const t = v < 30 ? 'From above it is a pin on a map.' : v < 75 ? 'The street appears.' : 'Now it is a corner you can own.'; if (say.textContent !== t) say.textContent = t; };
    r.addEventListener('input', () => { touched = true; set(+r.value); }); drag(el.querySelector('canvas'), m); let touched = false; set(0);
    const demo = async () => { await sleep(700); if (touched) return; for (let i = 1; i <= 50; i++) { if (touched) return; r.value = i * 2; set(i * 2); await sleep(36); } await sleep(4500); if (touched) return; };
    return { demo: async () => { r.value = 0; set(0); await demo(); }, intro: demo, stop: m.stop };
  };

  SCENES.hold = (el, { sleep, reduced }) => {
    el.innerHTML = `<canvas class="city" role="img" aria-label="A 3D city. Hold on a street to place a pin."></canvas><i class="ring"></i>
      <div class="ask card" hidden><b></b><p>Is this the place?</p><button type="button" class="btn" data-y="1">Yes</button><button type="button" class="btn line" data-y="0">No</button></div>
      <div class="over"><p class="say" aria-live="polite">Tap or drag to look around. Hold on a street to leave a pin.</p><button type="button" class="pill go">Place one for me</button></div>`;
    const cv = el.querySelector('canvas'), ring = el.querySelector('.ring'), ask = el.querySelector('.ask'), say = el.querySelector('.say'), m = city(cv, { tilt: 1, reduced });
    let t, at, spot, t0; const names = ['Oak', 'Pine', 'Elm', 'Cedar'];
    const confirm = (px, py) => { spot = m.street(px, py); ring.className = 'ring'; ask.hidden = false; m.cam.spin = false; const g = m.P(spot[0], spot[1], 0), w = el.clientWidth; ask.style.left = Math.min(Math.max(g[0], 90), w - 90) + 'px'; ask.style.top = Math.min(Math.max(g[1] - 12, 118), el.clientHeight - 20) + 'px'; ask.querySelector('b').textContent = `${1800 + Math.abs(spot[0]) % 97} ${names[Math.abs(spot[1] / 50 | 0) % 4]} Ave`; say.textContent = 'It asks first, because a place is hard to undo.'; if (el.closest('.is-home')) return; ask.querySelector('button').focus({ preventScroll: true }); };
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    drag(cv, m, {
      down: e => { ask.hidden = true; at = pos(e); t0 = performance.now(); ring.style.left = at[0] + 'px'; ring.style.top = at[1] + 'px'; again(ring, 'on'); t = setTimeout(() => { t = null; confirm(...at); }, 550); },
      move: (e, d) => { const q = pos(e); if (t && Math.hypot(q[0] - at[0], q[1] - at[1]) > 7) { clearTimeout(t); t = null; ring.className = 'ring'; say.textContent = 'You moved, so you are exploring. No pin.'; } return !!t; },
      up: () => { if (t) { clearTimeout(t); t = null; ring.className = 'ring'; say.innerHTML = `<b>${((performance.now() - t0) / 1000).toFixed(2)} s.</b> Too short. A tap never leaves a pin by accident.`; } }
    });
    ask.addEventListener('click', e => { const b = e.target.closest('[data-y]'); if (!b) return; ask.hidden = true; if (+b.dataset.y) { m.pins.push({ x: spot[0], y: spot[1], s: reduced ? 1 : .1 }); say.textContent = 'Now it is your place. The pin belongs to the street, not to the screen.'; } else say.textContent = 'Nothing was saved. Try another street.'; });
    el.querySelector('.go').addEventListener('click', () => confirm(el.clientWidth * .5, el.clientHeight * .55));
    cv.addEventListener('contextmenu', e => e.preventDefault());
    return { stop: () => { clearTimeout(t); m.stop(); } };
  };

  /* ---------- Customs ---------- */
  SCENES.circuit = (el, { sleep }) => {
    const A = [['Importer', 'Starts the request', 'Request sent'], ['Broker', 'Builds the file', 'File complete'], ['Driver', 'Shows the pass', 'Pass ready'], ['Officer', 'Scans and decides', 'Cleared']];
    el.innerHTML = `<div class="s circuit">${seg(['Paper', 'One record'])}<ol class="path">${A.map(a => `<li><b>${a[0]}</b><span>${a[1]}</span><em></em></li>`).join('')}<i class="doc" aria-hidden="true"></i></ol>
      <div class="foot"><p class="say" aria-live="polite"></p><button type="button" class="btn">Pass it on</button></div></div>`;
    const li = [...el.querySelectorAll('li')], p = el.querySelector('.path'), say = el.querySelector('.say'), b = el.querySelector('.btn'), sg = el.querySelector('.seg'); let k = 0, at = 0;
    const paint = () => {
      p.className = 'path ' + (k ? 'rec' : 'pap'); p.style.setProperty('--at', at); b.textContent = at === 3 ? 'Start over' : 'Pass it on';
      li.forEach((l, i) => { l.className = i === at ? 'now' : ''; l.lastChild.textContent = k ? (i <= at ? A[i][2] : 'Can see it') : i === at ? 'Has the folder' : i < at ? 'Has to call' : 'Waiting'; });
      say.textContent = k ? (at === 3 ? 'Everyone knows it is cleared. Nobody called.' : 'All four see the same status, whoever has it.') : at ? 'The folder moved. Whoever let it go no longer knows what happened.' : 'Only one person can see the folder.';
    };
    b.addEventListener('click', () => { at = (at + 1) % 4; paint(); }); onSeg(sg, i => { k = i; at = 0; paint(); }); paint();
    return { demo: async () => { for (const m of [0, 1]) { k = m; press(sg, m); at = 0; paint(); for (let i = 0; i < 3; i++) { await sleep(1400); at++; paint(); } await sleep(2200); } } };
  };

  SCENES.gate = el => {
    const S = [['Pass ready', 'Show it to the officer.', 'Waiting to scan', 'Point at the driver’s pass.', '', 'Scan pass', 'The driver has the pass. You are the officer.'],
      ['Entry blocked', 'Open incident on the transport document.', 'Entry blocked', 'Open incident on the transport document.', 'no', 'Review and scan again', 'Both read the same reason, at the same moment.'],
      ['Approved', 'You can go through.', 'Vehicle cleared', 'Identity and document verified.', 'ok', 'Start over', 'The first scan stays in the log, so the next shift can read it.']];
    el.innerHTML = `<div class="s gate"><div class="two"><div class="card dv"><p class="muted">Driver</p><b></b><p class="r"></p></div><div class="card of"><p class="muted">Officer</p><b></b><p class="r"></p><button type="button" class="btn"></button></div></div><ol class="lg" aria-label="Log"></ol><p class="say" aria-live="polite"></p></div>`;
    let i = 0; const $ = s => el.querySelector(s), L = ['09:39  Pass presented', '09:42  Scan 1, blocked', '09:47  Scan 2, approved'];
    const paint = () => { const s = S[i]; $('.dv b').textContent = s[0]; $('.dv .r').textContent = s[1]; $('.of b').textContent = s[2]; $('.of .r').textContent = s[3]; el.querySelectorAll('.card').forEach(c => { c.classList.remove('no', 'ok'); if (s[4]) c.classList.add(s[4]); again(c, 'pop'); }); $('.btn').textContent = s[5]; $('.say').textContent = s[6]; $('.lg').innerHTML = L.slice(0, i + 1).map(t => `<li>${t}</li>`).join(''); };
    $('.btn').addEventListener('click', () => { i = (i + 1) % 3; paint(); }); paint(); return {};
  };

  /* ---------- Build: the same decisions, as something you can implement ---------- */
  SCENES.tickets = (el, { sleep }) => {
    const T = [
      ['Checklist', 'P0', 'UX', 'No checklist before Configure', '66% leave at this step. They enter without knowing what it requires.', 'Show the required items before the form opens.', 'Exits at Configure'],
      ['Publishers', 'P0', 'Product', 'No onboarding for publishers', '73% of items have thin or missing descriptions.', 'Guide the title and the description while they write.', 'Average item quality'],
      ['Fields', 'P1', 'Accessibility', 'Required fields poorly announced', 'Errors arrive late. Focus and labels have gaps on billing.', 'Tie each label and error to its field.', 'Keyboard and screen reader pass']];
    el.innerHTML = `<div class="s tickets">${seg(T.map(t => t[0]))}<div class="card"></div></div>`;
    const c = el.querySelector('.card'), sg = el.querySelector('.seg');
    const paint = i => { const t = T[i]; press(sg, i); again(c, 'pop'); c.innerHTML = `<p class="meta"><b class="pr ${t[1]}">${t[1]}</b><span>${t[2]}</span></p><h2>${t[3]}</h2><dl class="spec"><div><dt>We saw</dt><dd>${t[4]}</dd></div><div><dt>Change</dt><dd>${t[5]}</dd></div><div><dt>Watch</dt><dd>${t[6]}</dd></div></dl>`; };
    onSeg(sg, paint); paint(0);
    return { demo: async () => { for (let i = 0; i < 3; i++) { paint(i); await sleep(2600); } } };
  };

  SCENES.machine = (el, { sleep }) => {
    const N = ['Not requested', 'Downloading', 'Downloaded', 'Playing'], E = ['Request', 'Download ends', 'Play', 'Stop'];
    // state -> event -> next state, or the reason it is ignored
    const M = [
      [1, 'Nothing is downloading yet.', 'There is no clip to play yet.', 'Nothing is playing.'],
      ['Already on its way. No second request.', 2, 'Wait for the download. The badge will tell you.', 'Nothing is playing.'],
      ['Already on disk. No second request.', 'It already ended.', 3, 'Nothing is playing.'],
      ['Already on disk. No second request.', 'It already ended.', 'It is already playing.', 2]];
    el.innerHTML = `<div class="s machine"><ol class="nodes">${N.map(n => `<li>${n}</li>`).join('')}</ol>
      <div class="card"><p class="muted">VID-4421, Store 42</p><b class="now-s"></b><p class="say" aria-live="polite"></p></div>
      <div class="chips">${E.map((e, i) => `<button type="button" data-ev="${i}">${e}</button>`).join('')}</div></div>`;
    const li = el.querySelectorAll('.nodes li'), say = el.querySelector('.say'), c = el.querySelector('.card'); let at = 0;
    const paint = () => { li.forEach((l, i) => l.classList.toggle('on', i === at)); el.querySelector('.now-s').textContent = N[at]; };
    const send = i => {
      const r = M[at][i], from = N[at];
      if (typeof r === 'number') { at = r; paint(); say.innerHTML = `${E[i]}: ${from.toLowerCase()} to <b>${N[at].toLowerCase()}</b>.`; again(c, 'pop'); }
      else { say.innerHTML = `<b>${E[i]} ignored.</b> ${r}`; again(c, 'shake'); }
    };
    el.querySelector('.chips').addEventListener('click', e => { const b = e.target.closest('[data-ev]'); if (b) send(+b.dataset.ev); });
    paint(); say.textContent = 'Send any event, even the wrong one.';
    return { demo: async () => { at = 0; paint(); say.textContent = 'Send any event, even the wrong one.'; for (const i of [0, 0, 1, 0, 2]) { await sleep(1900); send(i); } } };
  };

  SCENES.press = (el, { sleep }) => {
    const HOLD = 550, R = ['Tap', 'Look around', 'Ask for the address'];
    el.innerHTML = `<div class="s press"><button type="button" class="card pad"><span>Press here</span><b class="n">0.00 s</b><i class="track"><i></i></i></button>
      <ol class="nodes three">${R.map(r => `<li>${r}</li>`).join('')}</ol>
      <pre class="card code" aria-label="Unity prototype, simplified"><span>if (LongPressOnGround(0.55f))</span>\n<span>  PromptConfirmAddress();</span></pre><p class="say" aria-live="polite">Tap, drag or hold the card.</p></div>`;
    const pad = el.querySelector('.pad'), n = el.querySelector('.n'), bar = el.querySelector('.track i'), li = el.querySelectorAll('.nodes li'), code = el.querySelectorAll('.code span'), say = el.querySelector('.say');
    let t0 = 0, raf = 0, x = 0, y = 0;
    const show = ms => { n.textContent = (ms / 1000).toFixed(2) + ' s'; bar.style.transform = `scaleX(${Math.min(ms / HOLD, 1)})`; };
    const end = (k, text) => { cancelAnimationFrame(raf); t0 = 0; li.forEach((l, i) => l.classList.toggle('on', i === k)); code.forEach(c => c.classList.toggle('on', k === 2)); pad.classList.remove('down'); if (text) say.textContent = text; };
    const tick = () => { if (!t0) return; const ms = performance.now() - t0; show(Math.min(ms, HOLD)); if (ms >= HOLD) return end(2, 'Held long enough. It asks before it creates anything.'); raf = requestAnimationFrame(tick); };
    const down = () => { end(-1); t0 = performance.now(); pad.classList.add('down'); tick(); };
    const up = () => { if (t0) end(0, 'Too short to create. It only selects.'); };
    const move = () => { if (t0) end(1, 'You moved, so the camera turns. Nothing is created.'); };
    pad.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; try { pad.setPointerCapture(e.pointerId); } catch (_) {} down(); });
    pad.addEventListener('pointermove', e => { if (t0 && Math.hypot(e.clientX - x, e.clientY - y) > 7) move(); });
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', () => t0 && end(-1));
    pad.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) down(); });
    pad.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(); });
    pad.addEventListener('blur', () => t0 && end(-1)); pad.addEventListener('contextmenu', e => e.preventDefault());
    return { stop: () => cancelAnimationFrame(raf), demo: async () => { await sleep(1000); down(); await sleep(190); up(); await sleep(2300); down(); await sleep(260); move(); await sleep(2300); down(); await sleep(1200); } };
  };

  SCENES.mapping = (el, { sleep }) => {
    const S = [['Approved', 'success', '#0B8A4A', 'The vehicle is cleared.', 'Identity and document match.', 'The driver goes through.'],
      ['Observed', 'warning', '#A15C00', 'The file needs a correction.', 'A detail does not match the document.', 'The broker fixes it and sends it again.'],
      ['Rejected', 'danger', '#D92727', 'The entry is blocked.', 'Open incident on the transport document.', 'The officer reviews it with the driver.']];
    el.innerHTML = `<div class="s mapping">${seg(S.map(s => s[0]))}<div class="card"></div><dl class="spec flat"><div><dt>Component</dt><dd>Tag, Message, Toast</dd></div><div><dt>Token</dt><dd class="tk"></dd></div></dl></div>`;
    const c = el.querySelector('.card'), sg = el.querySelector('.seg'), tk = el.querySelector('.tk');
    const paint = i => { const s = S[i]; press(sg, i); el.firstChild.style.setProperty('--t', s[2]); again(c, 'pop'); c.innerHTML = `<b class="tag">${s[0]}</b><dl class="spec"><div><dt>What</dt><dd>${s[3]}</dd></div><div><dt>Why</dt><dd>${s[4]}</dd></div><div><dt>Next</dt><dd>${s[5]}</dd></div></dl>`; tk.innerHTML = `<i></i>${s[1]} <span class="muted">${s[2]}</span>`; };
    onSeg(sg, paint); paint(1);
    return { demo: async () => { for (const i of [0, 1, 2]) { paint(i); await sleep(2300); } } };
  };
}
