{
  const SITE = '../';
  // Three depths over the same five projects. A step is [tab, headline, rows, scene, note].
  // A row is [label, text]; the row marked with 1 is the outcome and reads in bold.
  const RE = 'Anonymized recreation', EX = 'Recreated example';
  const LENS = [
    ['', 'Summary', 'What I did and what changed. One screen per project.'],
    ['decisions', 'Decisions', 'Why people struggled and what I chose, step by step.'],
    ['build', 'Build', 'States, events and tokens, for the people who ship it.'],
  ];
  const P = [
    { id: 'chek', name: 'Chek', skill: 'Product design', ground: '#ebe7f3', ac: '#5b2fb5', page: 'chek', play: 'chek-player',
      did: ['Onboarding up 15% on a virtual credit card', 'Why people left at the identity check', '11 events and one set of tokens'],
      v: [[
        ['Summary', 'A credit card people finish signing up for', [['Role', 'Lead UX with four designers, Applaudo Studios.'], ['Problem', '34% of people dropped at the identity check.'], ['Work', 'Moved the check inside the app, rebuilt the design system and mapped the events to measure it.'], ['Result', '+15% onboarding rate', 1]], 'identity'],
      ], [
        ['Identity', 'We sent people away at the worst moment', [['Signal', '34% of people dropped at the identity check.'], ['Why', 'It opened the credit bureau in another browser. It felt like leaving, so they left.'], ['Decision', 'Run the same check silently, inside the app.'], ['Result', '+15% onboarding rate', 1]], 'identity'],
        ['Credit', 'Teach credit at the moment of paying', [['Signal', '“I don’t know what I’m paying.”'], ['Why', 'Cutoff, due date and minimum were never explained where people decide.'], ['Decision', 'Answer each word on the card, and show what paying less costs.'], ['After', 'It grew into Corta y Clara, a public site by Banco Ripley', 1]], 'credit', EX],
      ], [
        ['Events', 'Every tap has a name before launch', [['Contract', 'One page_view and ten btn_click events, each with the element it came from.'], ['Why', 'If you decide what to measure later, you measure what is easy.'], ['Handoff', 'Sent to Pendo, so adoption and drop-offs are visible after launch.'], ['Result', '11 events mapped before launch', 1]], 'events', EX],
        ['Tokens', 'Decide once, see it everywhere', [['Contract', 'Color, radius and space are tokens. Components read from them.'], ['Why', 'Every feature drew its own buttons, inputs and cards.'], ['Limit', 'Feasibility checked with engineering, inside the existing stack.'], ['Result', '10+ features on one system', 1]], 'tokens'],
      ]] },
    { id: 'ey-fabric', name: 'EY Fabric', skill: 'Behavioral analytics', ground: '#eeeee9', ac: '#161616', page: 'ey-fabric', play: 'ey-pi-player',
      did: ['Exits on a key form down from 66% to 18%', 'Why people froze on one field', 'Tickets that bring their own evidence'],
      v: [[
        ['Summary', 'Found where people quit, and why', [['Role', 'Product strategist through Globant, and the only Pendo practitioner on the team.'], ['Problem', 'People left one form, and nobody could see it.'], ['Work', 'Instrumented a catalog of 300+ items, watched sessions, interviewed people and ranked the fixes.'], ['Result', 'Exits at that step went from 66% to 18%', 1]], 'funnel', RE],
      ], [
        ['Funnel', 'It was not billing', [['Signal', 'After a migration, nobody could see where people dropped.'], ['Why', 'Without that, every team defends its own guess.'], ['Decision', 'Tag the whole journey first, and talk about screens later.'], ['Found', '66% left at Configure', 1]], 'funnel', RE],
        ['Why', 'A number says where, not why', [['Signal', 'Replays showed people frozen on “Contact person”.'], ['Why', 'The funnel finds the step. Only watching and asking explains it.'], ['Decision', 'Change nothing until three sources point to the same cause.'], ['Found', '8.2 seconds stuck on one field', 1]], 'replay', RE],
        ['Fixes', 'Four small fixes, each with a reason', [['Signal', 'Hard questions arrived cold, in the middle of the form.'], ['Why', 'The form was not too long. It was not explaining itself.'], ['Decision', 'Keep the form, and answer each doubt where it appears.'], ['Result', '66% to 18% exits at this step', 1]], 'fixes', RE],
        ['Agents', 'Finished is not the same as done', [['Signal', 'An agent marks a task as completed. Completed for whom?'], ['Why', 'Status says it stopped. It does not say it helped.'], ['Decision', 'Give each task a goal, and grade it against that goal.'], ['Status', 'Concept. It did not ship', 1]], 'agents', 'Concept, rebuilt from scratch'],
      ], [
        ['Tickets', 'A ticket should bring its own evidence', [['Input', 'Funnel, session replay and interviews.'], ['Contract', 'Each ticket says what we saw, what to change and what to watch after.'], ['Priority', 'P0 or P1 comes from evidence, not from opinions.'], ['Result', 'One ranked backlog across UX, product and accessibility', 1]], 'tickets', RE],
      ]] },
    { id: 'dollarcity', name: 'DollarCity', skill: 'Workflow redesign', ground: '#e4eee8', ac: '#0a7a43', page: 'dollarcity', play: 'dollarcity-player',
      did: ['Half the time to review a fraud case', 'Why reviewers asked for the same video twice', 'A video with four states'],
      v: [[
        ['Summary', 'Fraud review in half the time', [['Role', 'Product designer, Applaudo Studios.'], ['Problem', 'Reviewers juggled 3 to 4 tabs and waited on silent downloads.'], ['Work', 'Sat in on live shifts, logged 18 friction points and put the whole case in one panel.'], ['Result', '50% less time per task', 1]], 'waits', EX],
      ], [
        ['Waits', 'The time went into waiting, not judging', [['Signal', 'I sat with reviewers on live shifts and logged 18 friction points.'], ['Why', 'Four of them ate most of the clock, and none was about fraud.'], ['Decision', 'Add no features. Take the waits out.'], ['Result', '50% less time per task', 1]], 'waits', EX],
        ['Doubt', 'Silence makes people ask twice', [['Signal', 'Reviewers requested videos they already had.'], ['Why', 'A finished download looked exactly like a pending one.'], ['Decision', 'Give every video one of four states, always visible.'], ['Principle', 'If the system is quiet, people repeat', 1]], 'request', EX],
      ], [
        ['States', 'Four states, and no way to ask twice', [['Contract', 'A video is not requested, downloading, downloaded or playing. Never two at once.'], ['Edge case', 'Asking for a clip that is already on disk changes nothing, and says so.'], ['Feedback', 'A badge and a toast on every change, so nobody has to check.'], ['Result', 'From 0 visible states to 4', 1]], 'machine', EX],
      ]] },
    { id: 'blockchains', name: 'Blockchains', skill: '3D interaction', ground: '#e2ebee', ac: '#0b6f70', page: 'blockchain', play: 'blockchain-player',
      did: ['A prototype of a map you can own', 'Why a place needs depth', 'One finger, three meanings'],
      v: [[
        ['Summary', 'A map you can leave something in', [['Role', 'Product designer through Globant.'], ['Problem', 'Markers on flat maps never feel like something you made.'], ['Work', 'Took one loop, from placing a pin to visiting it, through Figma, Spline and Unity.'], ['Status', 'Working prototype. It was not released', 1]], 'depth'],
      ], [
        ['Depth', 'A pin on a flat map is not a place', [['Signal', 'Markers on flat maps never feel like something you made.'], ['Why', 'From above you read a map. From inside you can own a corner.'], ['Decision', 'Make the map a space you enter, not a picture you look at.'], ['Status', 'Unity prototype. It was not released', 1]], 'depth'],
        ['Gesture', 'How do you touch a place?', [['Signal', 'In 3D, one finger already has to move, turn and select.'], ['Why', 'If a tap also created things, exploring would leave a mess.'], ['Decision', 'Hold to create, then confirm the address.'], ['Detail', '0.55 seconds of hold', 1]], 'hold'],
      ], [
        ['Input', 'One finger, three meanings', [['Contract', 'Let go early and it is a tap. Move and you look around. Hold 0.55 seconds and it asks.'], ['Edge case', 'The sheet covers the tab bar, so no button can steal the next tap.'], ['Runtime', 'Unity, for interaction and device tests: long press, confirm, commit.'], ['Status', 'Prototype. It was not released', 1]], 'press', EX],
      ]] },
    { id: 'customs', name: 'Customs', full: 'Customs, El Salvador', skill: 'Service digitization', ground: '#e6ebf3', ac: '#1160c9', page: 'customs',
      did: ['An MVP that opened a $500K project', 'Why everyone had to call', 'PrimeNG mapped to business states'],
      v: [[
        ['Summary', 'From paper queues to one shared record', [['Role', 'Led five designers, Applaudo Studios.'], ['Problem', 'Stamps and folders lived at the gate. Screens lived in the office.'], ['Work', 'Turned five paper processes into an MVP, with PrimeNG adapted to the brand.'], ['Result', 'It opened a $500K full-scale project', 1]], 'circuit', EX],
      ], [
        ['Record', 'If someone has to call, the screen failed', [['Signal', 'Stamps and folders lived at the gate. Screens lived in the office.'], ['Why', 'The status got lost between them, so people called to find out.'], ['Decision', 'One file for four people, each with their own view.'], ['Result', 'One record, from request to gate', 1]], 'circuit', EX],
        ['Gate', 'A rejection is not a dead end', [['Signal', 'A blocked entry leaves two people looking at two screens.'], ['Why', 'If only one can see the reason, the other has to ask.'], ['Decision', 'Show both the same reason, and allow a second scan with a log.']], 'gate', EX],
      ], [
        ['Mapping', 'PrimeNG for behavior, tokens for meaning', [['Contract', 'Use the Prime component when it covers the interaction.'], ['Limit', 'A new variant needs a real business state behind it.'], ['Content', 'Every state says what happened, why and who moves next.'], ['Result', 'The same three components in every state', 1]], 'mapping', EX],
      ]] },
  ];

  const $ = id => document.getElementById(id), app = $('app');
  let p = -1, s = 0, d = 0, shown = '';
  const steps = i => P[i].v[d];

  $('list').innerHTML = P.map((x, i) => `<li><button type="button" data-p="${i}"><b>${x.skill}</b><span>${x.name}</span><span class="did"></span></button></li>`).join('');
  $('lens').innerHTML = LENS.map((l, i) => `<button type="button" data-d="${i}">${l[1]}</button>`).join('');
  $('projects').innerHTML = P.map((x, i) => `<button type="button" data-p="${i}">${x.name}</button>`).join('');

  const replay = el => { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); };
  // Runs one scene at a time. On home it plays by itself; inside a project it waits for you.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let live = null;
  function play(name) {
    if (live) { live.gone = true; live.stop && live.stop(); }
    const me = { gone: false }, box = document.createElement('div'); live = me;
    box.className = 'scene'; box.id = 'scene'; $('scene').replaceWith(box);
    const home = p < 0; box.inert = home;
    const sleep = ms => new Promise((ok, no) => setTimeout(() => me.gone ? no(new Error('gone')) : ok(), reduced ? 0 : ms));
    const sc = SCENES[name](box, { sleep, reduced }); me.stop = sc.stop;
    const run = async () => { if (home && sc.demo && !reduced) while (!me.gone) { await sc.demo(); await sleep(2600); } else if (!home && sc.intro) await sc.intro(); };
    run().catch(() => {});
  }
  function paintStage(i, j) {
    const step = steps(i)[j];
    // Same scene at another depth: the text changes, what you were playing with stays.
    const key = (p < 0 ? 'h' : 'c') + i + step[3]; if (key === shown) return; shown = key;
    $('stage').style.setProperty('--ground', P[i].ground);
    $('stage').style.setProperty('--ac', P[i].ac); $('note').textContent = step[4] || '';
    play(step[3]); replay($('stage'));
  }
  const mark = (nav, i) => [...nav.children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const hint = i => { [...$('list').children].forEach((li, k) => li.classList.toggle('on', k === i)); paintStage(i, 0); };

  function render(i, j, focus) {
    const was = p; p = i; s = j;
    [...$('lens').children].forEach((b, k) => b.setAttribute('aria-pressed', k === d));
    // The selector lives next to the name on home, and in the header inside a project.
    const lens = $('lens'), held = lens.contains(document.activeElement);
    if (i < 0) $('pick').prepend(lens); else document.querySelector('.brand').after(lens);
    if (held) lens.children[d].focus({ preventScroll: true });
    $('depth').textContent = LENS[d][2]; $('list').querySelectorAll('.did').forEach((e, k) => { e.textContent = P[k].did[d]; });
    app.classList.toggle('is-home', i < 0); $('home').hidden = i >= 0; $('case').hidden = i < 0;
    if (i < 0) { hint(was >= 0 ? was : Math.max([...$('list').children].findIndex(l => l.classList.contains('on')), 0)); if (focus && was >= 0) $('list').children[was].firstChild.focus({ preventScroll: true }); return; }
    const x = P[i], step = steps(i)[j];
    $('kicker').innerHTML = `<b>${x.full || x.name}</b> &nbsp;${x.skill}`;
    $('title').textContent = step[1]; 
    $('why').innerHTML = step[2].map(([l, t, res]) => `<div${res ? ' class="res"' : ''}><dt>${l}</dt><dd>${t}</dd></div>`).join('');
    $('case').classList.toggle('one', steps(i).length < 2);
    $('tabs').innerHTML = steps(i).length > 1 ? steps(i).map((t, k) => `<button type="button" data-s="${k}">${t[0]}</button>`).join('') : '';
    if (was !== i) {
      const link = (f, t) => `<a href="${SITE}projects/${f}.html" target="_blank" rel="noopener">${t}</a>`;
      $('more').innerHTML = (x.play ? link(x.play, 'Full prototype') : '') + link(x.page, 'Full case');
    }
    mark($('tabs'), j); mark($('projects'), i);
    // Phones: one way forward. It names the next step, then the next project.
    const all = steps(i), nx = all[j + 1];
    $('prog').innerHTML = `<span class="sr">Step ${j + 1} of ${all.length}</span>` + all.map((_, k) => `<i${k <= j ? ' class="on"' : ''}></i>`).join('');
    $('after-t').innerHTML = nx ? `<small>Next</small>${nx[0]}` : `<small>Next project</small>${P[(i + 1) % P.length].name}`;
    $('before').disabled = !i && !j;
    paintStage(i, j); replay($('case'));
    if (focus) $('title').focus({ preventScroll: true });
  }
  function go(i, j = 0, focus) {
    render(i, j, focus);
    try { history.pushState(null, '', '#' + [i < 0 ? 'home' : P[i].id, LENS[d][0], j ? j + 1 : ''].filter(Boolean).join('-')); } catch (e) {}
  }
  // #chek, #chek-decisions, #chek-decisions-2, #home-build: every view can be sent as a link.
  function route() {
    const h = location.hash.slice(1), i = P.findIndex(x => h === x.id || h.startsWith(x.id + '-'));
    d = Math.max(LENS.findIndex(l => l[0] && h.includes('-' + l[0])), 0);
    const j = i < 0 ? 0 : (parseInt((h.match(/-(\d+)$/) || [])[1], 10) || 1) - 1;
    render(i, i < 0 ? 0 : Math.min(j, steps(i).length - 1));
  }
  // Next and previous run through every step, then on to the next project.
  const move = by => {
    if (steps(p)[s + by]) return go(p, s + by);
    const n = (p + by + P.length) % P.length; go(n, by > 0 ? 0 : steps(n).length - 1);
  };

  let timer;
  $('list').addEventListener('pointerover', e => { const b = e.target.closest('[data-p]'); if (b && e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(hint, 70, +b.dataset.p); } });
  $('list').addEventListener('pointerleave', () => clearTimeout(timer));
  $('list').addEventListener('focusin', e => hint(+e.target.dataset.p));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-p],[data-s],[data-d],[data-home]'); if (!b) return;
    clearTimeout(timer);
    if ('home' in b.dataset) { e.preventDefault(); go(-1, 0, true); }
    else if (b.dataset.d) { d = +b.dataset.d; go(p); }
    else if (b.dataset.s) { go(p, +b.dataset.s); $('tabs').children[s].focus({ preventScroll: true }); }
    else go(+b.dataset.p, 0, b.closest('#list') !== null);
  });
  $('stage').addEventListener('click', e => p < 0 && e.isTrusted && go(Math.max([...$('list').children].findIndex(l => l.classList.contains('on')), 0), 0, true));
  $('next').addEventListener('click', () => move(1));
  $('prev').addEventListener('click', () => move(-1));
  $('after').addEventListener('click', () => move(1));
  $('before').addEventListener('click', () => move(-1));
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input')) return;
    if (p < 0) {
      const by = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!by) return;
      const bs = [...$('list').querySelectorAll('button')], at = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[at < 0 ? 0 : (at + by + bs.length) % bs.length].focus(); return;
    }
    if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowDown') { e.preventDefault(); go((p + 1) % P.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); go((p - 1 + P.length) % P.length); }
    else if (e.key === 'Escape') go(-1, 0, true);
  });
  let x0 = null;
  $('copy').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  $('copy').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (p >= 0 && Math.abs(dx) > 45) move(dx < 0 ? 1 : -1); });
  addEventListener('popstate', route);
  route();
}
