/* Chek wallet. Recreated card hub with sample data. */
(() => {
  const { b, seg, inp, badge, spin, empty, ic, esc } = V3;
  const EV = [['hub_open', 'Hub opened'], ['card_start', 'Card requested'], ['id_start', 'Identity started'], ['id_fail', 'Identity failed'], ['id_retry', 'Identity retried'], ['id_ok', 'Identity verified'], ['card_ready', 'Card issued'], ['card_view', 'Card details shown'], ['card_pause', 'Card paused'], ['pay_ok', 'Payment sent'], ['pay_fail', 'Payment failed']];
  const log = (s, k) => { if (!s.ev.seen.includes(k)) s.ev.seen.push(k); s.ev.list.unshift({ k, n: s.ev.list.length + 1 }); s.ev.list = s.ev.list.slice(0, 30); };
  const top = (t, back) => `<header class="bar">${back ? b('go', ic('left'), { v: back, label: 'Back', c: 'round gh' }) : ''}<strong>${t}</strong></header>`;
  const card = (s, o = {}) => `<button type="button" class="vc ${s.card.flip ? 'flip' : ''} ${s.card.off ? 'off' : ''} ${o.ghost ? 'ghost' : ''}" data-a="flip" aria-label="${s.card.flip ? 'Show the front of the card' : 'Show the back of the card'}"><span class="face fr"><i class="chip"></i><b>Chek</b><em>•••• 4821</em><small>Sample user</small></span><span class="face bk" aria-hidden="${!s.card.flip}"><i class="mag"></i><em>${s.card.show ? '0000 0000 0000 4821' : '•••• •••• •••• 4821'}</em><small>Valid until 12/28</small></span></button>`;

  V3.def('chek', {
    device: 'phone',
    state: {
      home: { peek: true }, old: { n: 0, fail: false }, id: { st: 'intro', side: 0, tries: 0 }, req: { st: 'offer', ok: false }, card: { flip: false, show: false, off: false },
      pay: { amt: '', st: 'form', tries: 0, who: 'Sample shop' }, ev: { seen: [], list: [] }, fun: { step: null, fix: false }, sys: { hue: 0, rad: 1, den: 1 }
    },
    screens: {
      home: {
        name: 'Card hub', try: 'Hide the balance, then ask for the card.', own: ['home'], done: s => !s.home.peek,
        render: s => `${top('Chek')}<div class="pad stack"><div class="bal"><span>Available</span><b>${s.home.peek ? '$2,840' : '••••••'}</b>${b('peek', ic('eye'), { c: 'round gh', on: !s.home.peek, label: 'Hide balance' })}</div>
          <button type="button" class="promo" data-a="go" data-v="${s.req.ok ? 'card' : 'request'}"><b>${s.req.ok ? 'Your card is ready' : 'Get your virtual card'}</b><span>${s.req.ok ? 'See the details' : 'Use it as soon as it is issued'}</span>${ic('right')}</button>
          <div class="quick">${b('go', 'Pay', { v: 'pay' })}${b('go', 'Verify', { v: 'identity' })}${b('go', 'Card', { v: 'card' })}</div><h3>Movements</h3><ul class="list"><li class="line row"><b>Sample shop</b><span class="sp"></span>−$12.40</li>${s.pay.st === 'ok' ? `<li class="line row pop"><b>${esc(s.pay.who)}</b><span class="sp"></span>−$${esc(s.pay.amt)}</li>` : ''}</ul></div>`
      },
      friction: {
        name: 'Before: the silent exit', try: 'Try to pass the identity check in the old path.', own: ['old'], done: s => s.old.fail,
        note: 'Funnel and usability tests pointed at identity verification. The screens here are a simplified reconstruction of that finding.',
        render: s => `${top('Create your account')}<div class="pad stack fill">${s.old.fail ? `<div class="blank"><p>Verification not completed.</p></div>${b('oldgo', 'OK')}<p class="mut">No reason and no way to fix it. This is what a silent exit feels like.</p>` : `<h3>Identity verification</h3><p>Upload your document.</p><div class="drop0"></div>${s.old.n ? spin('') : b('oldtry', 'Continue', { c: 'pri' })}`}</div>`
      },
      identity: {
        name: 'Verify identity', try: 'Take the photo. The first one fails on purpose, so you can retry.', own: ['id'], done: s => s.id.st === 'ok',
        note: 'The simplified path is described in the sources. The exact screens are an approximation.',
        render: s => {
          const v = s.id;
          return `${top('Verify it’s you', 'home')}<div class="prog"><i style="transform:scaleX(${{ intro: .15, cam: .4, check: .65, fail: .4, ok: 1 }[v.st]})"></i></div><div class="pad stack fill">${{
            intro: `<h3>You need your ID card</h3><p>Find good light and put it on a dark surface.</p><div class="idc"></div>${b('idgo', 'Open the camera', { c: 'pri' })}`,
            cam: `<h3>Fit the card in the frame</h3><div class="finder cam ${v.tries ? 'sharp' : 'blur'}"><div class="idc"></div></div>${b('shot', 'Take the photo', { c: 'pri' })}`,
            check: `<h3>Checking the photo</h3><div class="finder cam ${v.tries > 1 ? 'sharp' : 'blur'}"><div class="idc"></div><i class="beam"></i></div>${spin('Reading the document')}`,
            fail: `<h3>The photo is blurry</h3><p>We could not read the document number. Hold the phone still and try again. You keep your place.</p><div class="finder cam blur"><div class="idc"></div></div>${b('retry', 'Try again', { c: 'pri' })}`,
            ok: `<div class="center stack pop"><i class="big-ok">${ic('check')}</i><h3>It’s you</h3><p>You can ask for the card now.</p>${b('go', 'Get the card', { v: 'request', c: 'pri' })}</div>`
          }[v.st]}</div>`;
        }
      },
      request: {
        name: 'Get the card', try: 'Ask for the card. If identity is missing, it sends you there.', own: ['req'], done: s => s.req.ok,
        render: s => {
          const r = s.req, idok = s.id.st === 'ok';
          return `${top('Virtual card', 'home')}<div class="pad stack fill center">${card(s, { ghost: !r.ok })}${r.st === 'need' ? `<div class="stack pop"><h3>One step first</h3><p>We need to check your identity before issuing a card.</p>${b('go', 'Verify now', { v: 'identity', c: 'pri' })}${b('skip', 'Skip it in this demo', { c: 'gh' })}</div>` : r.st === 'load' ? spin('Issuing your card') : r.ok ? `<div class="stack pop"><h3>Card ready</h3><p>You can pay online with it now.</p>${b('go', 'See the card', { v: 'card', c: 'pri' })}</div>` : `<h3>A card that lives in the app</h3><p>No plastic and no waiting for the post.</p>${b('ask', 'Get my card', { c: 'pri' })}${idok ? badge('Identity verified', 'ok') : ''}`}</div>`;
        }
      },
      card: {
        name: 'Use the card', try: 'Tap the card to turn it, show the number and pause it.', own: ['card'], done: s => s.card.flip || s.card.off,
        note: 'Card controls are an approximation. The number is made up.',
        render: s => `${top('My card', 'home')}<div class="pad stack fill">${s.req.ok ? `${card(s)}<ul class="list"><li class="line row"><b>Show the number</b><span class="sp"></span>${b('show', `<i></i>`, { c: 'sw2', on: s.card.show, label: 'Show the number' })}</li><li class="line row"><b>Pause the card</b><span class="sp"></span>${b('pause', `<i></i>`, { c: 'sw2', on: s.card.off, label: 'Pause the card' })}</li></ul>${s.card.off ? '<p class="msg warn pop">Paused. Payments will be declined until you turn it back on.</p>' : ''}` : empty('You have no card yet.', b('skip', 'Issue a sample card', { c: 'pri' }))}</div>`
      },
      pay: {
        name: 'Pay', try: 'Enter an amount and slide to pay. Pause the card first to see it fail.', own: ['pay'], done: s => s.pay.st === 'ok',
        render: s => {
          const p = s.pay, n = +p.amt, ok = n > 0 && n <= 2840;
          return `${top('Pay', 'home')}<div class="pad stack fill">${p.st === 'form' ? `<div class="row"><b>${p.who}</b><span class="sp"></span>${s.card.off ? badge('Card paused', 'warn') : badge('Card active', 'ok')}</div>${inp('pay.amt', p.amt, 'Amount in dollars', { ph: '0', bad: p.amt && !ok ? (n > 2840 ? 'That is more than you have available.' : 'Write a number above zero.') : '' })}<div class="quick">${[10, 25, 40].map(x => b('amt', '$' + x, { v: x, on: n === x })).join('')}</div>
          <label class="slide ${ok ? '' : 'dis'}"><span>${ok ? 'Slide to pay' : 'Enter an amount'}</span><input type="range" min="0" max="100" value="0" data-i="pay.slide" ${ok ? '' : 'disabled'} aria-label="Slide to pay"></label>${b('paygo', 'Pay without sliding', { c: 'gh', dis: !ok })}` : p.st === 'load' ? spin('Sending') : p.st === 'ok' ? `<div class="center stack pop"><i class="big-ok">${ic('check')}</i><h3>$${esc(p.amt)} sent</h3><p>To ${p.who}</p>${b('payre', 'Pay again')}</div>` : `<div class="center stack pop"><i class="big-ok no">${ic('x')}</i><h3>Payment declined</h3><p>Your card is paused. Turn it on and we will try again.</p>${b('unpause', 'Turn on and retry', { c: 'pri' })}${b('payre', 'Change the amount', { c: 'gh' })}</div>`}</div>`;
        }
      },
      events: {
        name: 'The 11 events', try: 'Use the wallet, then come back. Each action you took lights an event.', own: ['ev'], done: s => s.ev.seen.length > 2,
        note: '11 hub events were instrumented in Pendo before launch. The event names here are samples, not the real taxonomy.',
        render: s => `${top('Event log')}<div class="pad stack"><p><b>${s.ev.seen.length}</b> of 11 events seen in this visit</p><div class="evs">${EV.map(([k, t]) => `<span class="ev ${s.ev.seen.includes(k) ? 'on' : ''}">${t}</span>`).join('')}</div>${s.ev.list.length ? `<ol class="stream">${s.ev.list.slice(0, 5).map(e => `<li data-k="e${e.n}" data-f="e${e.n}" class="pop"><code>${e.k}</code><span class="mut">#${e.n}</span></li>`).join('')}</ol>` : empty('No events yet.')}${b('sim', 'Run a sample visit', { c: s.ev.list.length ? 'gh' : 'pri' })}</div>`
      },
      funnel: {
        name: 'Find the cliff', try: 'Tap the step where the line falls, then apply the fix.', own: ['fun'], done: s => s.fun.fix,
        note: 'The curve shows the shape of the problem, not measured values. The measured result is +15% onboarding.',
        render: s => {
          const f = s.fun.fix;
          return `${top('Onboarding funnel')}<div class="pad stack"><svg class="fun ${f ? 'fix' : ''}" viewBox="0 0 300 150" role="img" aria-label="${f ? 'The line stays high through identity verification' : 'The line falls at identity verification'}"><path class="was" d="M10 30C70 32 90 34 120 40S150 112 180 116S250 122 290 124"/><path class="now" d="M10 30C70 32 90 34 120 38S150 46 180 50S250 58 290 60"/><path class="gate" d="M150 12v130"/></svg>
          <div class="opts three">${['Start', 'Identity', 'Card'].map((t, k) => b('fs', t, { v: k, on: s.fun.step === k, c: 'opt' })).join('')}</div>${s.fun.step === null ? '<p class="mut">Which step loses people?</p>' : s.fun.step === 1 ? `<div class="pop stack"><p>Yes. People reached identity verification and left without a word.</p>${b('ffix', f ? 'Show the old path' : 'Simplify the path', { c: 'pri' })}</div>` : '<p class="pop">The line is steady there. Look further along.</p>'}</div>`;
        }
      },
      system: {
        name: 'Design system', try: 'Change one token and every component follows.', own: ['sys'], done: s => s.sys.hue > 0 || s.sys.rad !== 1,
        note: 'The real system covered more than 10 features. These components are new drawings.',
        render: s => `${top('Tokens')}<div class="pad stack"><div class="row sw" role="group" aria-label="Main colour">${['Violet', 'Blue', 'Green', 'Pink'].map((t, k) => b('hue', `<i class="h${k}"></i>`, { v: k, on: s.sys.hue === k, label: t })).join('')}</div>${seg('rad', [['0', 'Square'], ['1', 'Soft'], ['2', 'Round']], s.sys.rad, 'Corners')}
          <div class="tiles h${s.sys.hue} r${s.sys.rad}">${['<u class="tb">Button</u>', '<u class="ti">Input</u>', '<u class="tc">Tag</u>', '<u class="tt"></u>', '<u class="tk"></u>', '<u class="tg"><i></i><i></i><i></i></u>', '<u class="tp"><i></i></u>', '<u class="ta">!</u>', '<u class="tl"><i></i><i></i></u>'].map(t => `<span>${t}</span>`).join('')}</div></div>`
      }
    },
    input(s, p, I) { if (p === 'pay.slide' && s.pay.slide >= 92) { s.pay.slide = 0; V3.defs.chek.acts.paygo(s, 0, I); } },
    acts: {
      go(s, v, I) { if (I.screen === 'home' && v === 'request') { log(s, 'hub_open'); } if (v === 'card' && s.req.ok) log(s, 'card_view'); I.go(v); },
      peek(s) { s.home.peek = !s.home.peek; log(s, 'hub_open'); },
      oldtry(s, v, I) { s.old.n = 1; I.after(900, () => { s.old = { n: 0, fail: true }; }); }, oldgo(s) { s.old = { n: 0, fail: false }; },
      idgo(s) { s.id.st = 'cam'; log(s, 'id_start'); }, shot(s, v, I) { s.id.tries++; s.id.st = 'check'; I.after(1000, () => { if (s.id.tries < 2) { s.id.st = 'fail'; log(s, 'id_fail'); I.toast('Photo not readable', 'bad'); } else { s.id.st = 'ok'; log(s, 'id_ok'); I.toast('Identity verified'); } }); },
      retry(s) { s.id.st = 'cam'; log(s, 'id_retry'); },
      ask(s, v, I) { log(s, 'card_start'); if (s.id.st !== 'ok') { s.req.st = 'need'; return; } s.req.st = 'load'; I.after(1000, () => { s.req = { st: 'ready', ok: true }; log(s, 'card_ready'); I.toast('Card issued'); }); },
      skip(s, v, I) { s.id.st = 'ok'; s.req = { st: 'ready', ok: true }; log(s, 'card_ready'); I.toast('Sample card issued'); },
      flip(s) { if (s.req.ok) { s.card.flip = !s.card.flip; log(s, 'card_view'); } }, show(s) { s.card.show = !s.card.show; s.card.flip = s.card.show; log(s, 'card_view'); }, pause(s, v, I) { s.card.off = !s.card.off; log(s, 'card_pause'); I.toast(s.card.off ? 'Card paused' : 'Card active'); },
      amt(s, v) { s.pay.amt = v; }, payre(s) { s.pay.st = 'form'; s.pay.amt = ''; },
      paygo(s, v, I) { s.pay.st = 'load'; I.after(900, () => { if (s.card.off) { s.pay.st = 'bad'; log(s, 'pay_fail'); I.toast('Payment declined', 'bad'); } else { s.pay.st = 'ok'; log(s, 'pay_ok'); I.toast('Payment sent'); } }); }, unpause(s, v, I) { s.card.off = false; V3.defs.chek.acts.paygo(s, 0, I); },
      sim(s, v, I) { const L = EV.map(e => e[0]); let n = 0; const t = () => { log(s, L[n++]); if (n < L.length) I.after(200, t); }; t(); },
      fs(s, v) { s.fun.step = +v; }, ffix(s) { s.fun.fix = !s.fun.fix; }, hue(s, v) { s.sys.hue = +v; }, rad(s, v) { s.sys.rad = +v; }
    },
    show: [
      { screen: 'identity', dur: 6, line: 'When the photo fails, the screen says why', cues: [[.5, 'click', '[data-a=idgo]'], [1.2, 'click', '[data-a=shot]', 1.2], [3, 'click', '[data-a=retry]'], [3.7, 'click', '[data-a=shot]', 1.2]] },
      { screen: 'request', dur: 4.6, line: 'The card arrives once identity is checked', init: s => { s.id.st = 'ok'; }, cues: [[.7, 'click', '[data-a=ask]', 1.1], [3, 'click', '[data-a=flip]', 1.35]] },
      { screen: 'events', dur: 4, line: '11 events, instrumented before launch', cues: [[.6, 'click', '[data-a=sim]', 1.1]] }],
    reel: 1
  });
})();
