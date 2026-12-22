{
  const SITE = '../';
  // Each step: tab, headline, [signal, why, decision], [label, result], scene, note
  const RE = 'Anonymized recreation', EX = 'Recreated example';
  const P = [
    { id: 'chek', name: 'Chek', skill: 'Product design', did: 'Onboarding up 15% on a virtual credit card', ground: '#ebe7f3', ac: '#5b2fb5', page: 'chek', play: 'chek-player', steps: [
      ['Identity', 'We sent people away at the worst moment',
        ['34% of people dropped at the identity check.', 'It opened the credit bureau in another browser. It felt like leaving, so they left.', 'Run the same check silently, inside the app.'], ['Result', '+15% onboarding rate'], 'identity'],
      ['Credit', 'Teach credit at the moment of paying',
        ['“I don’t know what I’m paying.”', 'Cutoff, due date and minimum were never explained where people decide.', 'Answer each word on the card, and show what paying less costs.'], ['After', 'It grew into Corta y Clara, a public site by Banco Ripley'], 'credit', EX],
      ['System', 'Decide once, see it everywhere',
        ['Every feature drew its own buttons, inputs and cards.', 'A team of four cannot stay consistent from memory.', 'Set color, radius and space once, and build everything from them.'], ['Result', '10+ features on one system'], 'tokens'],
      ['Events', 'Choose the questions before launch',
        ['Without events, a launch only gives you opinions.', 'If you decide what to measure later, you measure what is easy.', 'Name every event on the card screen and send it to Pendo from day one.'], ['Result', '11 events mapped before launch'], 'events', EX],
    ] },
    { id: 'ey-fabric', name: 'EY Fabric', skill: 'Behavioral analytics', did: 'Exits on a key form down from 66% to 18%', ground: '#eeeee9', ac: '#161616', page: 'ey-fabric', play: 'ey-pi-player', steps: [
      ['Funnel', 'It was not billing',
        ['After a migration, nobody could see where people dropped.', 'Without that, every team defends its own guess.', 'Tag the whole journey first, and talk about screens later.'], ['Found', '66% left at Configure'], 'funnel', RE],
      ['Why', 'A number says where, not why',
        ['Replays showed people frozen on “Contact person”.', 'The funnel finds the step. Only watching and asking explains it.', 'Change nothing until three sources point to the same cause.'], ['Found', '8.2 seconds stuck on one field'], 'replay', RE],
      ['Fixes', 'Four small fixes, each with a reason',
        ['Hard questions arrived cold, in the middle of the form.', 'The form was not too long. It was not explaining itself.', 'Keep the form, and answer each doubt where it appears.'], ['Result', '66% to 18% exits at this step'], 'fixes', RE],
      ['Listings', 'The problem started one step before',
        ['73% of the items had thin or missing descriptions.', 'Publishers got an empty form, so buyers got an empty page.', 'Guide the person who writes, to help the person who reads.'], ['Result', '+48 points in average quality score'], 'publisher', RE],
      ['Agents', 'Finished is not the same as done',
        ['An agent marks a task as completed. Completed for whom?', 'Status says it stopped. It does not say it helped.', 'Give each task a goal, and grade it against that goal.'], ['Status', 'Concept. It did not ship'], 'agents', 'Concept, rebuilt from scratch'],
    ] },
    { id: 'dollarcity', name: 'DollarCity', skill: 'Workflow redesign', did: 'Half the time to review a fraud case', ground: '#e4eee8', ac: '#0a7a43', page: 'dollarcity', play: 'dollarcity-player', steps: [
      ['Waits', 'The time went into waiting, not judging',
        ['I sat with reviewers on live shifts and logged 18 friction points.', 'Four of them ate most of the clock, and none was about fraud.', 'Add no features. Take the waits out.'], ['Result', '50% less time per task'], 'waits', EX],
      ['Doubt', 'Silence makes people ask twice',
        ['Reviewers requested videos they already had.', 'A finished download looked exactly like a pending one.', 'Give every video one of four states, always visible.'], ['Principle', 'If the system is quiet, people repeat'], 'request', EX],
      ['Roles', 'Four people, four ways to be done',
        ['Reviewers, auditors, seniors and directives shared one screen.', 'Each one finishes a different job, so one default fails three of them.', 'Same product, but each role lands where its work starts.'], null, 'roles', EX],
    ] },
    { id: 'blockchains', name: 'Blockchains', skill: '3D interaction', did: 'A prototype of a map you can own', ground: '#e2ebee', ac: '#0b6f70', page: 'blockchain', play: 'blockchain-player', steps: [
      ['Depth', 'A pin on a flat map is not a place',
        ['Markers on flat maps never feel like something you made.', 'From above you read a map. From inside you can own a corner.', 'Make the map a space you enter, not a picture you look at.'], ['Status', 'Unity prototype. It was not released'], 'depth'],
      ['Gesture', 'How do you touch a place?',
        ['In 3D, one finger already has to move, turn and select.', 'If a tap also created things, exploring would leave a mess.', 'Hold to create, then confirm the address.'], ['Detail', '0.55 seconds of hold'], 'hold'],
      ['Interface', 'The interface has to step aside',
        ['Panels, titles and the city fought for the same screen.', 'While you edit, any other button can steal your next tap.', 'One sheet at the bottom, and the city stays alive behind it.'], null, 'sheet'],
    ] },
    { id: 'customs', name: 'Customs', full: 'Customs, El Salvador', skill: 'Service digitization', did: 'From paper queues to one shared record', ground: '#e6ebf3', ac: '#1160c9', page: 'customs', steps: [
      ['Record', 'If someone has to call, the screen failed',
        ['Stamps and folders lived at the gate. Screens lived in the office.', 'The status got lost between them, so people called to find out.', 'One file for four people, each with their own view.'], ['Result', 'One record, from request to gate'], 'circuit', EX],
      ['Gate', 'A rejection is not a dead end',
        ['A blocked entry leaves two people looking at two screens.', 'If only one can see the reason, the other has to ask.', 'Show both the same reason, and allow a second scan with a log.'], null, 'gate', EX],
      ['States', 'A state has to say what comes next',
        ['A label like “Observed” means nothing by itself.', 'The next shift reads the screen, not your memory.', 'Every state says what happened, why, and who moves next.'], null, 'states', EX],
    ] },
  ];

  const $ = id => document.getElementById(id), app = $('app');
  let p = -1, s = 0, shown = '';

  $('list').innerHTML = P.map((x, i) => `<li><button type="button" data-p="${i}"><b>${x.skill}</b><span>${x.name}</span><span>${x.did}</span></button></li>`).join('');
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
    const key = (p < 0 ? 'h' : 'c') + i + '-' + j; if (key === shown) return; shown = key;
    const step = P[i].steps[j];
    $('stage').style.setProperty('--ground', P[i].ground);
    $('stage').style.setProperty('--ac', P[i].ac); $('note').textContent = step[5] || '';
    play(step[4]); replay($('stage'));
  }
  const mark = (nav, i) => [...nav.children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const hint = i => { [...$('list').children].forEach((li, k) => li.classList.toggle('on', k === i)); paintStage(i, 0); };

  function render(i, j, focus) {
    const was = p; p = i; s = j;
    app.classList.toggle('is-home', i < 0); $('home').hidden = i >= 0; $('case').hidden = i < 0;
    if (i < 0) { hint(Math.max(was, 0)); if (focus && was >= 0) $('list').children[was].firstChild.focus({ preventScroll: true }); return; }
    const x = P[i], step = x.steps[j];
    $('kicker').innerHTML = `<b>${x.full || x.name}</b> &nbsp;${x.skill}`;
    $('title').textContent = step[1]; 
    $('why').innerHTML = ['Signal', 'Why', 'Decision'].map((l, k) => `<div><dt>${l}</dt><dd>${step[2][k]}</dd></div>`).join('') + (step[3] ? `<div class="res"><dt>${step[3][0]}</dt><dd>${step[3][1]}</dd></div>` : '');
    if (was !== i) {
      $('tabs').innerHTML = x.steps.map((t, k) => `<button type="button" data-s="${k}">${t[0]}</button>`).join('');
      const link = (f, t) => `<a href="${SITE}projects/${f}.html" target="_blank" rel="noopener">${t}</a>`;
      $('more').innerHTML = (x.play ? link(x.play, 'Full prototype') : '') + link(x.page, 'Full case');
    }
    mark($('tabs'), j); mark($('projects'), i);
    paintStage(i, j); replay($('case'));
    if (focus) $('title').focus({ preventScroll: true });
  }
  function go(i, j = 0, focus) {
    render(i, j, focus);
    try { history.pushState(null, '', i < 0 ? '#home' : '#' + P[i].id + (j ? '-' + (j + 1) : '')); } catch (e) {}
  }
  function route() {
    const h = location.hash.slice(1), i = P.findIndex(x => h === x.id || h.startsWith(x.id + '-'));
    const j = i < 0 ? 0 : (parseInt(h.slice(P[i].id.length + 1), 10) || 1) - 1;
    render(i, i < 0 ? 0 : Math.min(Math.max(j, 0), P[i].steps.length - 1));
  }
  // Next and previous run through every step, then on to the next project.
  const move = d => {
    if (P[p].steps[s + d]) return go(p, s + d);
    const n = (p + d + P.length) % P.length; go(n, d > 0 ? 0 : P[n].steps.length - 1);
  };

  let timer;
  $('list').addEventListener('pointerover', e => { const b = e.target.closest('[data-p]'); if (b && e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(hint, 70, +b.dataset.p); } });
  $('list').addEventListener('pointerleave', () => clearTimeout(timer));
  $('list').addEventListener('focusin', e => hint(+e.target.dataset.p));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-p],[data-s],[data-home]'); if (!b) return;
    clearTimeout(timer);
    if ('home' in b.dataset) { e.preventDefault(); go(-1, 0, true); }
    else if (b.dataset.s) go(p, +b.dataset.s);
    else go(+b.dataset.p, 0, b.closest('#list') !== null);
  });
  $('stage').addEventListener('click', () => p < 0 && go(Math.max([...$('list').children].findIndex(l => l.classList.contains('on')), 0), 0, true));
  $('next').addEventListener('click', () => move(1));
  $('prev').addEventListener('click', () => move(-1));
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input')) return;
    if (p < 0) {
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
      const bs = [...$('list').querySelectorAll('button')], at = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[at < 0 ? 0 : (at + d + bs.length) % bs.length].focus(); return;
    }
    if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowDown') { e.preventDefault(); go((p + 1) % P.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); go((p - 1 + P.length) % P.length); }
    else if (e.key === 'Escape') go(-1, 0, true);
  });
  let x0 = null;
  $('copy').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  $('copy').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (p >= 0 && Math.abs(d) > 45) move(d < 0 ? 1 : -1); });
  addEventListener('popstate', route);
  route();
}
